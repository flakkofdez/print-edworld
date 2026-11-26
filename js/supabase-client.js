/**
 * SUPABASE CLIENT & CLOUD SYNC ENGINE
 * Maneja la conexión con Supabase (PostgreSQL + Realtime + Storage),
 * con fallback transparente al almacenamiento local (LocalStorage).
 */

import { getLocalTrabajos, saveLocalTrabajos, getLocalPersonal, saveLocalPersonal } from './data.js';

const STORAGE_KEY_SUPABASE_CONFIG = 'villa5_supabase_config';

export class CloudSync {
    constructor() {
        this.supabase = null;
        this.config = this.loadConfig();
        this.isConnected = false;
        this.realtimeSubscription = null;
        this.onDataChangeCallback = null;

        if (this.config.url && this.config.anonKey) {
            this.initClient();
        }
    }

    loadConfig() {
        const raw = localStorage.getItem(STORAGE_KEY_SUPABASE_CONFIG);
        if (raw) {
            try {
                const parsed = JSON.parse(raw);
                if (parsed.url && parsed.anonKey) {
                    return {
                        url: parsed.url.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, ''),
                        anonKey: parsed.anonKey.trim()
                    };
                }
            } catch (e) { }
        }
        return {
            url: 'https://uzuxkyicvnqreoykxljs.supabase.co',
            anonKey: 'sb_publishable_O2z537KFHbpm6qLy-ctO3g_sQcJePrH'
        };
    }

    saveConfig(url, anonKey) {
        const cleanUrl = url.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
        this.config = { url: cleanUrl, anonKey: anonKey.trim() };
        localStorage.setItem(STORAGE_KEY_SUPABASE_CONFIG, JSON.stringify(this.config));
        return this.initClient();
    }

    async initClient() {
        if (!this.config.url || !this.config.anonKey) {
            this.isConnected = false;
            this.supabase = null;
            return false;
        }

        try {
            // Cargar Supabase desde el objeto global importado en index.html
            if (window.supabase && window.supabase.createClient) {
                this.supabase = window.supabase.createClient(this.config.url, this.config.anonKey);
                // Probar consulta rápida
                const { data, error } = await this.supabase.from('trabajos').select('id').limit(1);
                if (error && error.code !== 'PGRST116') {
                    console.warn('Supabase configurado pero arrojó error de consulta:', error.message);
                    this.isConnected = false;
                    return false;
                }
                this.isConnected = true;
                this.setupRealtime();
                return true;
            }
        } catch (e) {
            console.error('Error al inicializar Supabase:', e);
            this.isConnected = false;
            return false;
        }
        return false;
    }

    setupRealtime() {
        if (!this.supabase || !this.isConnected) return;

        try {
            if (this.realtimeSubscription) {
                this.supabase.removeChannel(this.realtimeSubscription);
            }

            this.realtimeSubscription = this.supabase
                .channel('public:trabajos')
                .on('postgres_changes', { event: '*', schema: 'public', table: 'trabajos' }, (payload) => {
                    console.log('Cambio en tiempo real recibido desde Supabase:', payload);
                    if (this.onDataChangeCallback) {
                        this.onDataChangeCallback();
                    }
                })
                .subscribe();
        } catch (e) {
            console.warn('No se pudo activar el canal de realtime:', e);
        }
    }

    onDataChange(callback) {
        this.onDataChangeCallback = callback;
    }

    // =========================================================================
    // CRUD DE TRABAJOS
    // =========================================================================

    async fetchTrabajos() {
        if (this.isConnected && this.supabase) {
            try {
                const { data, error } = await this.supabase
                    .from('trabajos')
                    .select('*')
                    .order('fecha', { ascending: false });

                if (!error && data) {
                    // Si la nube está vacía pero local tiene datos, podemos sincronizar
                    if (data.length === 0) {
                        const locales = getLocalTrabajos();
                        if (locales.length > 0) {
                            await this.syncLocalesHaciaNube(locales);
                            return locales;
                        }
                    }
                    saveLocalTrabajos(data);
                    return data;
                }
            } catch (e) {
                console.warn('Fallo al obtener trabajos de Supabase, usando respaldo local:', e);
            }
        }
        return getLocalTrabajos();
    }

    async guardarTrabajo(trabajo, usuarioActivo = 'Sistema') {
        const timestamp = new Date().toISOString();
        const payload = {
            ...trabajo,
            modificado_por: usuarioActivo,
            updated_at: timestamp
        };

        if (this.isConnected && this.supabase) {
            try {
                if (payload.id && !payload.id.startsWith('local-') && !payload.id.startsWith('trabajo-')) {
                    // Actualizar existente
                    const { data, error } = await this.supabase
                        .from('trabajos')
                        .update(payload)
                        .eq('id', payload.id)
                        .select();
                    if (!error && data && data.length > 0) return data[0];
                } else {
                    // Nuevo registro
                    const insertPayload = { ...payload };
                    if (insertPayload.id && (insertPayload.id.startsWith('local-') || insertPayload.id.startsWith('trabajo-'))) {
                        delete insertPayload.id; // Deja que Supabase asigne UUID válido
                    }
                    insertPayload.creado_por = usuarioActivo;
                    const { data, error } = await this.supabase
                        .from('trabajos')
                        .insert([insertPayload])
                        .select();
                    if (!error && data && data.length > 0) return data[0];
                }
            } catch (e) {
                console.error('Error guardando en Supabase, guardando en local:', e);
            }
        }

        // Respaldo / Modo Local
        const locales = getLocalTrabajos();
        if (payload.id) {
            const index = locales.findIndex(t => t.id === payload.id);
            if (index >= 0) {
                locales[index] = payload;
            } else {
                locales.unshift(payload);
            }
        } else {
            payload.id = 'local-' + Date.now();
            payload.creado_por = usuarioActivo;
            locales.unshift(payload);
        }
        saveLocalTrabajos(locales);
        return payload;
    }

    async eliminarTrabajo(id) {
        if (this.isConnected && this.supabase && !id.startsWith('local-') && !id.startsWith('trabajo-')) {
            try {
                const { error } = await this.supabase.from('trabajos').delete().eq('id', id);
                if (error) throw error;
            } catch (e) {
                console.error('Error eliminando en Supabase:', e);
            }
        }

        const locales = getLocalTrabajos().filter(t => t.id !== id);
        saveLocalTrabajos(locales);
        return true;
    }

    // =========================================================================
    // SUBIDA DE FOTOS Y ARCHIVOS
    // =========================================================================

    async subirFoto(file) {
        if (!file) return null;

        // Si Supabase está conectado, subir al bucket 'fotos-trabajos'
        if (this.isConnected && this.supabase) {
            try {
                const extension = file.name.split('.').pop() || 'jpg';
                const nombreArchivo = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${extension}`;
                const { data, error } = await this.supabase.storage
                    .from('fotos-trabajos')
                    .upload(nombreArchivo, file, { cacheControl: '3600', upsert: false });

                if (!error && data) {
                    const { data: publicData } = this.supabase.storage
                        .from('fotos-trabajos')
                        .getPublicUrl(nombreArchivo);

                    return {
                        nombre: file.name,
                        url: publicData.publicUrl,
                        tipo: file.type,
                        fecha: new Date().toISOString()
                    };
                }
            } catch (e) {
                console.warn('Error subiendo foto a Supabase Storage, usando data URI local:', e);
            }
        }

        // Fallback local: Convertir a DataURL (Base64) para previsualización inmediata
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                resolve({
                    nombre: file.name,
                    url: e.target.result,
                    tipo: file.type,
                    fecha: new Date().toISOString()
                });
            };
            reader.readAsDataURL(file);
        });
    }

    async syncLocalesHaciaNube(locales) {
        if (!this.isConnected || !this.supabase) return;
        try {
            const sanitized = locales.map(item => {
                const copy = { ...item };
                delete copy.id; // Permite que Supabase genere UUIDs limpios
                return copy;
            });
            await this.supabase.from('trabajos').insert(sanitized);
            console.log('Datos iniciales subidos a la nube Supabase exitosamente.');
        } catch (e) {
            console.warn('No se pudo subir copia inicial a la nube:', e);
        }
    }
}
