/**
 * CONTROL DE PRODUCCIÓN & DESPACHO - VILLA 5
 * Script consolidado autónomo compatible 100% con protocolo local (file:///) y servidores web.
 * No requiere compilación ni servidor local.
 */

(function () {
    'use strict';

    // =========================================================================
    // 1. CONSTANTES, ESTADOS Y CÓDIGOS DE COLOR (EXCEL VILLA 5)
    // =========================================================================
    const ESTADOS_PRODUCCION = {
        terminado: {
            id: 'terminado',
            label: 'TRABAJO TERMINADO',
            color: '#22c55e',
            bgClass: 'bg-green-100 text-green-900 border-green-300',
            rowClass: 'row-terminado',
            badgeClass: 'bg-green-600 text-white',
            kanbanHeader: 'bg-green-600 text-white'
        },
        en_produccion: {
            id: 'en_produccion',
            label: 'EN PRODUCCIÓN / TALLER',
            color: '#3b82f6',
            bgClass: 'bg-blue-100 text-blue-900 border-blue-300',
            rowClass: 'row-en_produccion',
            badgeClass: 'bg-blue-600 text-white',
            kanbanHeader: 'bg-blue-600 text-white'
        },
        diseno_metrado: {
            id: 'diseno_metrado',
            label: 'DISEÑO PARA METRADO',
            color: '#d946ef',
            bgClass: 'bg-pink-100 text-pink-900 border-pink-300',
            rowClass: 'row-diseno_metrado',
            badgeClass: 'bg-pink-500 text-white',
            kanbanHeader: 'bg-pink-500 text-white'
        },
        tercerizado: {
            id: 'tercerizado',
            label: 'TRABAJO TERCERIZADO',
            color: '#06b6d4',
            bgClass: 'bg-cyan-100 text-cyan-900 border-cyan-300',
            rowClass: 'row-tercerizado',
            badgeClass: 'bg-cyan-600 text-white',
            kanbanHeader: 'bg-cyan-600 text-white'
        },
        stand_by: {
            id: 'stand_by',
            label: 'STAND BY',
            color: '#f97316',
            bgClass: 'bg-orange-100 text-orange-900 border-orange-300',
            rowClass: 'row-stand_by',
            badgeClass: 'bg-orange-500 text-white',
            kanbanHeader: 'bg-orange-500 text-white'
        },
        cancelado: {
            id: 'cancelado',
            label: 'TRABAJO CANCELADO',
            color: '#ef4444',
            bgClass: 'bg-red-100 text-red-900 border-red-300',
            rowClass: 'row-cancelado',
            badgeClass: 'bg-red-600 text-white',
            kanbanHeader: 'bg-red-600 text-white'
        },
        pendiente: {
            id: 'pendiente',
            label: 'PENDIENTE / COLA',
            color: '#6b7280',
            bgClass: 'bg-gray-100 text-gray-900 border-gray-300',
            rowClass: 'row-pendiente',
            badgeClass: 'bg-gray-600 text-white',
            kanbanHeader: 'bg-gray-600 text-white'
        }
    };

    const ESTADOS_FACTURACION = {
        al_dia: { id: 'al_dia', label: 'Al día / Facturado' },
        pendiente_facturar: { id: 'pendiente_facturar', label: 'Pendiente x Facturar' },
        caja_chica: { id: 'caja_chica', label: 'Caja chica / Pend. Pago' }
    };

    const ESTADOS_DESPACHO = {
        pendiente: { id: 'pendiente', label: 'Por Despachar' },
        en_ruta: { id: 'en_ruta', label: 'En Ruta / Chofer' },
        entregado: { id: 'entregado', label: 'ENTREGADO' },
        entregado_incompleto: { id: 'entregado_incompleto', label: 'ENTREGADO INCOMPLETO' }
    };

    const PERSONAL_INICIAL = {
        vendedores: ['VANESA', 'KARLA', 'JESUS', 'HUGO', 'FABIOLA', 'JAIR'],
        tecnicos: ['CARLOS', 'GIANPIERE', 'JAVIER', 'YANET', 'ANGHELI', 'HUGO', 'FABIOLA', 'JAIR']
    };

    // Datos reales tomados de la foto del Excel
    const TRABAJOS_INICIALES = [
        {
            id: 'trabajo-001',
            fecha: '2026-10-19',
            vendedor: 'VANESA',
            cliente: 'ABRIL MONTECARLO SAN JUAN JESUS MARIA',
            factura: 'F-6439',
            facturacion_estado: 'al_dia',
            nro_guia: 'g-3451',
            fecha_entrega: '2026-11-13',
            servicio: 'CARTELES INTERNOS VARIOS - entregado',
            direccion: 'Sede Jesús María',
            responsable: 'GIAN / JAVIER',
            estado_produccion: 'terminado',
            despacho_responsable: 'JAIR',
            despacho_estado: 'entregado',
            observacion: 'Entregado conforme en recepción',
            archivos_fotos: []
        },
        {
            id: 'trabajo-002',
            fecha: '2026-10-19',
            vendedor: 'VANESA',
            cliente: 'ABRIL MONTECARLO SAN JUAN JESUS MARIA',
            factura: 'F-6440',
            facturacion_estado: 'al_dia',
            nro_guia: 'g-3452',
            fecha_entrega: '2026-11-02',
            servicio: 'CARTELES INFORMATIVOS - entregados',
            direccion: 'Sede Jesús María',
            responsable: 'CARLOS',
            estado_produccion: 'terminado',
            despacho_responsable: 'JAIR',
            despacho_estado: 'entregado',
            observacion: '',
            archivos_fotos: []
        },
        {
            id: 'trabajo-003',
            fecha: '2026-10-19',
            vendedor: 'VANESA',
            cliente: 'ABRIL ROBLE VALDEMOSSA VENEZUELA',
            factura: '',
            facturacion_estado: 'pendiente_facturar',
            nro_guia: 'G-3417',
            fecha_entrega: '2026-11-20',
            servicio: 'CARTELES INTERNOS VARIOS - oficina - carteles LO TIENE LUIS',
            direccion: 'Av. Venezuela / Valdemossa',
            responsable: 'LUIS',
            estado_produccion: 'terminado',
            despacho_responsable: 'JAIR',
            despacho_estado: 'entregado',
            observacion: 'Pendiente emitir factura formal a fin de mes',
            archivos_fotos: []
        },
        {
            id: 'trabajo-004',
            fecha: '2026-10-19',
            vendedor: 'VANESA',
            cliente: 'ABRIL ROBLE VALDEMOSSA VENEZUELA',
            factura: '',
            facturacion_estado: 'pendiente_facturar',
            nro_guia: 'G-3441',
            fecha_entrega: '2026-11-20',
            servicio: 'CARTELES INFORMATIVO',
            direccion: 'Av. Venezuela',
            responsable: 'GIAN',
            estado_produccion: 'terminado',
            despacho_responsable: 'JAIR',
            despacho_estado: 'entregado',
            observacion: '',
            archivos_fotos: []
        },
        {
            id: 'trabajo-005',
            fecha: '2026-11-02',
            vendedor: 'VANESA',
            cliente: 'MADRID 3 ALEX',
            factura: 'F-6413',
            facturacion_estado: 'al_dia',
            nro_guia: 'g-3449',
            fecha_entrega: '2026-11-06',
            servicio: 'VALES DE SALIDA - EXTERNO / CARTELES 3 40x60 formatos varios byn',
            direccion: 'DULANTO / CIPRIANO - PUEBLO LIBRE',
            responsable: 'JAVIER',
            estado_produccion: 'terminado',
            despacho_responsable: 'DULANTO',
            despacho_estado: 'entregado',
            observacion: '',
            archivos_fotos: []
        },
        {
            id: 'trabajo-006',
            fecha: '2026-10-27',
            vendedor: 'VANESA',
            cliente: 'INMOVISIONS HEBERT',
            factura: '',
            facturacion_estado: 'al_dia',
            nro_guia: '',
            fecha_entrega: null,
            servicio: 'ESCANOS - Proyecto suspendido',
            direccion: 'Obra central',
            responsable: 'GIAN',
            estado_produccion: 'cancelado',
            despacho_responsable: '',
            despacho_estado: 'pendiente',
            observacion: 'Cliente solicitó anular orden por cambio de planos',
            archivos_fotos: []
        },
        {
            id: 'trabajo-007',
            fecha: '2026-11-07',
            vendedor: 'VANESA',
            cliente: 'MARCAN AMPATO AMARILDO',
            factura: 'F-6412',
            facturacion_estado: 'al_dia',
            nro_guia: 'G-3447',
            fecha_entrega: '2026-11-12',
            servicio: 'VALES DE SALIDA 2 MILLARES / 1 SELLOS (PROVEEDOR EXTERNO)',
            direccion: 'AV. ANDRES ARAMBURU 608 - MIRAFLORES',
            responsable: 'PROVEEDOR GRÁFICO',
            estado_produccion: 'tercerizado',
            despacho_responsable: 'JAIR',
            despacho_estado: 'entregado',
            observacion: 'Trabajo tercerizado entregado a tiempo',
            archivos_fotos: []
        },
        {
            id: 'trabajo-008',
            fecha: '2026-11-07',
            vendedor: 'VANESA',
            cliente: 'IMAGINA ALISSON',
            factura: 'F-6419',
            facturacion_estado: 'al_dia',
            nro_guia: 'g-3453',
            fecha_entrega: '2026-11-09',
            servicio: '5 TAL FORMATOS IMPRESIÓN ALTA DEFINICIÓN',
            direccion: 'AV. ROOSEVELT NRO. 6258 BENAVIDES - MIRAFLORES',
            responsable: 'CARLOS',
            estado_produccion: 'terminado',
            despacho_responsable: 'JAIR',
            despacho_estado: 'entregado',
            observacion: '',
            archivos_fotos: []
        },
        {
            id: 'trabajo-009',
            fecha: '2026-11-06',
            vendedor: 'VANESA',
            cliente: 'CIRO ANGAMOS NERINA ASTURIAS',
            factura: 'F-6438',
            facturacion_estado: 'al_dia',
            nro_guia: 'g-3441',
            fecha_entrega: '2026-11-07',
            servicio: 'CARTEL INFORMATIVO ACRÍLICO + VINIL',
            direccion: 'Av. Angamos 1807 - Surquillo',
            responsable: 'JAVIER',
            estado_produccion: 'terminado',
            despacho_responsable: 'JAIR',
            despacho_estado: 'entregado',
            observacion: '',
            archivos_fotos: []
        },
        {
            id: 'trabajo-010',
            fecha: '2026-11-09',
            vendedor: 'KARLA',
            cliente: 'ESPARQ CONSTRUCTORES',
            factura: '',
            facturacion_estado: 'caja_chica',
            nro_guia: 'G-3450',
            fecha_entrega: '2026-11-15',
            servicio: '56 SEÑALES DE 20x30CM EN BASE CELTEX FOTOLUMINISCENTE',
            direccion: 'Envío a obra Arequipa (Agencia Flores)',
            responsable: 'GIAN / CARLOS',
            estado_produccion: 'terminado',
            despacho_responsable: 'JAIR',
            despacho_estado: 'entregado',
            observacion: 'Caja chica pagó el flete de la agencia',
            archivos_fotos: []
        },
        {
            id: 'trabajo-011',
            fecha: '2026-11-09',
            vendedor: 'VANESA',
            cliente: 'IMAGINA BENAVIDES NUEVA JESSICA',
            factura: '',
            facturacion_estado: 'pendiente_facturar',
            nro_guia: 'G-3445 (anulada) / G-3446',
            fecha_entrega: '2026-11-10',
            servicio: '4 CARTELES DE 1.50 X 0.60 VINIL + LAMINADO MATE + MDF DE 4MM / 12 STICKERS DE 50x50 LOGO',
            direccion: 'Av. Benavides 4500 - Surco',
            responsable: 'GIAN / JAVIER / CARLOS',
            estado_produccion: 'terminado',
            despacho_responsable: 'JAIR',
            despacho_estado: 'entregado_incompleto',
            observacion: 'Falta entregar 4 stickers adicionales por reimpresión',
            archivos_fotos: []
        }
    ];

    // Claves de LocalStorage
    const KEY_TRABAJOS = 'villa5_trabajos';
    const KEY_PERSONAL = 'villa5_personal';
    const KEY_USUARIO = 'villa5_usuario_activo';
    const KEY_SUPABASE = 'villa5_supabase_config';

    // Helper LocalStorage
    function obtenerTrabajosLocales() {
        try {
            const raw = localStorage.getItem(KEY_TRABAJOS);
            if (!raw) {
                localStorage.setItem(KEY_TRABAJOS, JSON.stringify(TRABAJOS_INICIALES));
                return TRABAJOS_INICIALES;
            }
            return JSON.parse(raw);
        } catch (e) {
            return TRABAJOS_INICIALES;
        }
    }

    function guardarTrabajosLocales(lista) {
        localStorage.setItem(KEY_TRABAJOS, JSON.stringify(lista));
    }

    function obtenerPersonalLocal() {
        return PERSONAL_INICIAL;
    }

    function guardarPersonalLocal(p) {
        localStorage.setItem(KEY_PERSONAL, JSON.stringify(p));
    }

    // =========================================================================
    // HELPERS GLOBALES DE FECHA Y SANITIZACIÓN PARA SUPABASE
    // =========================================================================
    function normalizarFechaISO(f) {
        if (!f) return null;
        if (typeof f !== 'string') {
            try { f = f.toISOString().split('T')[0]; } catch (e) { return null; }
        }
        f = f.trim();
        if (/^\d{4}-\d{2}-\d{2}/.test(f)) {
            return f.substring(0, 10);
        }
        const ddmmyyyy = f.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
        if (ddmmyyyy) {
            return `${ddmmyyyy[3]}-${ddmmyyyy[2].padStart(2, '0')}-${ddmmyyyy[1].padStart(2, '0')}`;
        }
        const ddmmyy = f.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2})$/);
        if (ddmmyy) {
            return `20${ddmmyy[3]}-${ddmmyy[2].padStart(2, '0')}-${ddmmyy[1].padStart(2, '0')}`;
        }
        const ddmm = f.match(/^(\d{1,2})\/(\d{1,2})$/);
        if (ddmm) {
            return `${new Date().getFullYear()}-${ddmm[2].padStart(2, '0')}-${ddmm[1].padStart(2, '0')}`;
        }
        return null;
    }

    function sanitizarTrabajoParaSupabase(t, usuario) {
        const item = { ...t };

        // Si el id es generado localmente o de prueba, lo eliminamos para que Supabase genere UUID
        if (!item.id || item.id.startsWith('local-') || item.id.startsWith('trabajo-') || item.id.startsWith('import-')) {
            delete item.id;
            if (!item.creado_por) item.creado_por = usuario || 'Sistema';
        }
        item.modificado_por = usuario || 'Sistema';
        item.updated_at = new Date().toISOString();

        // 1. FECHA (DATE): obligatorio YYYY-MM-DD
        const isoFecha = normalizarFechaISO(item.fecha);
        item.fecha = isoFecha || new Date().toISOString().split('T')[0];

        // 2. FECHA DE ENTREGA (DATE): ¡CRÍTICO! Si no tiene fecha, DEBE ser null, jamás ""
        if (!item.fecha_entrega || typeof item.fecha_entrega !== 'string' || !item.fecha_entrega.trim()) {
            item.fecha_entrega = null;
        } else {
            const isoEnt = normalizarFechaISO(item.fecha_entrega);
            item.fecha_entrega = isoEnt || null;
        }

        // 3. CAMPOS DE TEXTO
        item.cliente = (item.cliente || 'CLIENTE').toString().trim().toUpperCase();
        item.servicio = (item.servicio || 'SERVICIO').toString().trim();
        item.vendedor = (item.vendedor || 'VANESA').toString().trim().toUpperCase();
        item.factura = (item.factura || '').toString().trim().toUpperCase();
        item.nro_guia = (item.nro_guia || '').toString().trim().toUpperCase();
        item.direccion = (item.direccion || '').toString().trim();
        item.responsable = (item.responsable || '').toString().trim().toUpperCase();
        item.despacho_responsable = (item.despacho_responsable || '').toString().trim().toUpperCase();
        item.entrega_recibido_por = (item.entrega_recibido_por || '').toString().trim().toUpperCase();
        item.observacion = (item.observacion || '').toString().trim();

        // 4. CHECK CONSTRAINTS
        const estadosProdValidos = ['pendiente', 'diseno_metrado', 'en_produccion', 'tercerizado', 'stand_by', 'terminado', 'cancelado'];
        if (!estadosProdValidos.includes(item.estado_produccion)) {
            item.estado_produccion = 'en_produccion';
        }

        const estadosFactValidos = ['al_dia', 'pendiente_facturar', 'caja_chica'];
        if (!estadosFactValidos.includes(item.facturacion_estado)) {
            item.facturacion_estado = 'al_dia';
        }

        const estadosDespValidos = ['pendiente', 'en_ruta', 'entregado', 'entregado_incompleto'];
        if (!estadosDespValidos.includes(item.despacho_estado)) {
            item.despacho_estado = 'pendiente';
        }

        // 5. ARCHIVOS FOTOS (JSONB)
        if (!Array.isArray(item.archivos_fotos)) {
            item.archivos_fotos = [];
        }

        return item;
    }

    // =========================================================================
    // 2. MOTOR DE SINCRONIZACIÓN CLOUD & LOCAL
    // =========================================================================
    class SyncEngine {
        constructor() {
            this.supabase = null;
            this.isConnected = false;
            this.config = this.cargarConfig();
            this.onDataChangeCallback = null;
        }

        cargarConfig() {
            const DEFAULT_CONFIG = {
                url: 'https://uzuxkyicvnqreoykxljs.supabase.co',
                anonKey: 'sb_publishable_O2z537KFHbpm6qLy-ctO3g_sQcJePrH'
            };
            try {
                const raw = localStorage.getItem(KEY_SUPABASE);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed.url && parsed.anonKey) {
                        return {
                            url: this.sanitizarUrl(parsed.url),
                            anonKey: parsed.anonKey.trim()
                        };
                    }
                }
            } catch (e) { }
            return DEFAULT_CONFIG;
        }

        sanitizarUrl(url) {
            if (!url) return '';
            return url.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
        }

        async inicializar() {
            if (!this.config.url || !this.config.anonKey) {
                this.isConnected = false;
                return false;
            }
            try {
                if (window.supabase && window.supabase.createClient) {
                    this.supabase = window.supabase.createClient(this.config.url, this.config.anonKey);
                    const { data, error } = await this.supabase.from('trabajos').select('id').limit(1);
                    if (!error) {
                        this.isConnected = true;
                        this.activarRealtime();
                        return true;
                    }
                }
            } catch (e) {
                console.warn('Supabase no conectado:', e);
            }
            this.isConnected = false;
            return false;
        }

        activarRealtime() {
            if (!this.supabase || !this.isConnected) return;
            try {
                this.supabase
                    .channel('public:trabajos')
                    .on('postgres_changes', { event: '*', schema: 'public', table: 'trabajos' }, () => {
                        if (this.onDataChangeCallback) this.onDataChangeCallback();
                    })
                    .subscribe();

                if (!this.intervaloSync) {
                    this.intervaloSync = setInterval(() => {
                        if (this.isConnected && this.onDataChangeCallback) {
                            this.onDataChangeCallback();
                        }
                    }, 15000);
                }
            } catch (e) { }
        }

        async guardarConfig(url, key) {
            const cleanUrl = this.sanitizarUrl(url);
            this.config = { url: cleanUrl, anonKey: key.trim() };
            localStorage.setItem(KEY_SUPABASE, JSON.stringify(this.config));
            return await this.inicializar();
        }

        async obtenerTrabajos() {
            if (this.isConnected && this.supabase) {
                try {
                    const { data, error } = await this.supabase
                        .from('trabajos')
                        .select('*')
                        .order('fecha', { ascending: false });

                    if (error) {
                        console.error('Error al obtener trabajos de Supabase:', error);
                    } else if (data) {
                        // Supabase es la única fuente oficial: actualiza la caché local exactamente con lo que hay en la nube
                        guardarTrabajosLocales(data);
                        return data;
                    }
                } catch (e) {
                    console.warn('Error en obtenerTrabajos:', e);
                }
            }
            return obtenerTrabajosLocales();
        }

        async guardarTrabajo(trabajo, usuario) {
            const limpio = sanitizarTrabajoParaSupabase(trabajo, usuario);

            if (this.isConnected && this.supabase) {
                try {
                    if (limpio.id) {
                        const { data, error } = await this.supabase
                            .from('trabajos')
                            .update(limpio)
                            .eq('id', limpio.id)
                            .select();
                        if (error) {
                            console.error('Error al actualizar en Supabase:', error);
                            alert('Aviso al guardar en Supabase: ' + (error.message || JSON.stringify(error)));
                        } else if (data && data.length > 0) {
                            this.actualizarCacheLocal(data[0]);
                            return data[0];
                        }
                    } else {
                        const { data, error } = await this.supabase
                            .from('trabajos')
                            .insert([limpio])
                            .select();
                        if (error) {
                            console.error('Error al insertar en Supabase:', error);
                            alert('Aviso al guardar en Supabase: ' + (error.message || JSON.stringify(error)));
                        } else if (data && data.length > 0) {
                            this.actualizarCacheLocal(data[0]);
                            return data[0];
                        }
                    }
                } catch (e) {
                    console.error('Excepción guardando en Supabase:', e);
                }
            }

            // Fallback LocalStorage si la nube fallara
            const itemFallback = { ...limpio };
            if (!itemFallback.id) {
                itemFallback.id = 'local-' + Date.now();
            }
            this.actualizarCacheLocal(itemFallback);
            return itemFallback;
        }

        actualizarCacheLocal(item) {
            const locales = obtenerTrabajosLocales();
            const idx = locales.findIndex(t => t.id === item.id);
            if (idx >= 0) locales[idx] = item;
            else locales.unshift(item);
            guardarTrabajosLocales(locales);
        }

        async eliminarTrabajo(id) {
            if (this.isConnected && this.supabase) {
                try {
                    if (id && !id.startsWith('local-') && !id.startsWith('trabajo-') && !id.startsWith('import-')) {
                        const { error } = await this.supabase.from('trabajos').delete().eq('id', id);
                        if (error) console.error('Error borrando en Supabase por ID:', error);
                    }
                } catch (e) {
                    console.error('Excepción al eliminar en Supabase:', e);
                }
            }

            const locales = obtenerTrabajosLocales().filter(t => t.id !== id);
            guardarTrabajosLocales(locales);
            return true;
        }

        async subirFoto(file) {
            if (!file) return null;
            if (this.isConnected && this.supabase) {
                try {
                    const ext = file.name.split('.').pop() || 'jpg';
                    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;
                    const { data, error } = await this.supabase.storage
                        .from('fotos-trabajos')
                        .upload(fileName, file, { cacheControl: '3600', upsert: false });

                    if (!error && data) {
                        const { data: pub } = this.supabase.storage.from('fotos-trabajos').getPublicUrl(fileName);
                        return { nombre: file.name, url: pub.publicUrl, tipo: file.type };
                    }
                } catch (e) { }
            }

            // Local Data URI fallback
            return new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (e) => resolve({ nombre: file.name, url: e.target.result, tipo: file.type });
                reader.readAsDataURL(file);
            });
        }

        async autenticarUsuario(username, password) {
            const u = String(username || '').trim().toLowerCase();
            const p = String(password || '').trim();

            if (!u || !p) return null;

            // 1. Supabase tabla usuarios
            if (this.isConnected && this.supabase) {
                try {
                    const { data, error } = await this.supabase
                        .from('usuarios')
                        .select('id, username, password, nombre_completo, rol, activo')
                        .eq('username', u)
                        .eq('password', p)
                        .eq('activo', true)
                        .maybeSingle();

                    if (!error && data) {
                        return {
                            id: data.id,
                            username: data.username,
                            nombre_completo: data.nombre_completo,
                            rol: data.rol
                        };
                    }
                } catch (e) {
                    console.warn('Error consultando tabla usuarios en Supabase:', e);
                }
            }

            // 2. Cuentas locales de prueba (antes de configurar Supabase)
            const usuariosDemo = [
                { username: 'hugo', password: '123456', nombre_completo: 'Hugo', rol: 'admin' },
                { username: 'fabiola', password: '123456', nombre_completo: 'Fabiola', rol: 'admin' },
                { username: 'jair', password: '123456', nombre_completo: 'Jair', rol: 'admin' },
                { username: 'admin', password: 'admin123', nombre_completo: 'Administrador General', rol: 'admin' },
                { username: 'vanesa', password: '123456', nombre_completo: 'Vanesa', rol: 'vendedor' },
                { username: 'karla', password: '123456', nombre_completo: 'Karla', rol: 'vendedor' },
                { username: 'jesus', password: '123456', nombre_completo: 'Jesús', rol: 'vendedor' },
                { username: 'carlos', password: '123456', nombre_completo: 'Carlos', rol: 'produccion' },
                { username: 'gianpiere', password: '123456', nombre_completo: 'Gianpiere', rol: 'produccion' },
                { username: 'javier', password: '123456', nombre_completo: 'Javier', rol: 'produccion' },
                { username: 'yanet', password: '123456', nombre_completo: 'Yanet', rol: 'produccion' },
                { username: 'angheli', password: '123456', nombre_completo: 'Angheli', rol: 'produccion' }
            ];

            const match = usuariosDemo.find(user => user.username === u && user.password === p);
            if (match) {
                return {
                    username: match.username,
                    nombre_completo: match.nombre_completo,
                    rol: match.rol
                };
            }
            return null;
        }

        async subirIniciales(locales) {
            if (!this.isConnected || !this.supabase) return;
            try {
                const clean = locales.map(l => {
                    const c = sanitizarTrabajoParaSupabase(l, 'Sistema');
                    delete c.id;
                    return c;
                });
                const { data, error } = await this.supabase.from('trabajos').insert(clean).select();
                if (error) console.error('Error al subir iniciales a Supabase:', error);
            } catch (e) {
                console.error('Excepción en subirIniciales:', e);
            }
        }
    }

    // =========================================================================
    // 3. EXCEL EXPORT / IMPORT HELPER (SheetJS)
    // =========================================================================
    function formatearFechaGlobal(f) {
        if (!f) return '';
        if (/^\d{4}-\d{2}-\d{2}/.test(f)) {
            const [y, m, d] = f.substring(0, 10).split('-');
            return `${d}/${m}/${y}`;
        }
        return f;
    }

    function exportarExcel(trabajos) {
        if (!window.XLSX) {
            alert('Librería Excel no cargada aún. Verifica tu conexión a internet.');
            return;
        }
        const filas = trabajos.map(t => ({
            'FECHA': formatearFechaGlobal(t.fecha),
            'VENDEDOR': t.vendedor || '',
            'CLIENTE': t.cliente || '',
            'FACTURA': t.factura || '',
            'ESTADO FACTURACIÓN': ESTADOS_FACTURACION[t.facturacion_estado]?.label || t.facturacion_estado || '',
            'Nº DE GUIA': t.nro_guia || '',
            'FECHA A ENTREGAR TRABAJO': formatearFechaGlobal(t.fecha_entrega),
            'SERVICIO': t.servicio || '',
            'DIRECCION': t.direccion || '',
            'RESPONSABLE DEL TRABAJO': t.responsable || '',
            'ESTADO DEL TRABAJO EN PRODUCCIÓN': ESTADOS_PRODUCCION[t.estado_produccion]?.label || t.estado_produccion || '',
            'DESPACHADO POR': t.despacho_responsable || '',
            'ENTREGADO A / RECIBIDO POR': t.entrega_recibido_por || '',
            'ESTADO ENTREGA': ESTADOS_DESPACHO[t.despacho_estado]?.label || t.despacho_estado || '',
            'OBSERVACION': t.observacion || ''
        }));

        const ws = window.XLSX.utils.json_to_sheet(filas);
        const wb = window.XLSX.utils.book_new();
        window.XLSX.utils.book_append_sheet(wb, ws, 'CONTROL TRABAJOS');
        const hoy = new Date().toISOString().split('T')[0];
        window.XLSX.writeFile(wb, `Control_Trabajos_PRINT_EDWORLD_${hoy}.xlsx`);
    }

    function importarExcel(file) {
        return new Promise((resolve, reject) => {
            if (!window.XLSX) return reject(new Error('Librería XLSX no disponible.'));
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = new Uint8Array(e.target.result);
                    const wb = window.XLSX.read(data, { type: 'array' });
                    const ws = wb.Sheets[wb.SheetNames[0]];
                    const raw = window.XLSX.utils.sheet_to_json(ws, { header: 1 });
                    if (raw.length < 2) return resolve([]);

                    let hIndex = 0;
                    for (let i = 0; i < Math.min(raw.length, 10); i++) {
                        const txt = raw[i].join(' ').toUpperCase();
                        if (txt.includes('CLIENTE') || txt.includes('SERVICIO')) {
                            hIndex = i;
                            break;
                        }
                    }

                    const headers = raw[hIndex].map(h => String(h || '').trim().toUpperCase());
                    const out = [];

                    for (let i = hIndex + 1; i < raw.length; i++) {
                        const r = raw[i];
                        if (!r || r.length === 0) continue;

                        const val = (keys) => {
                            for (const k of keys) {
                                const idx = headers.findIndex(h => h.includes(k));
                                if (idx >= 0 && r[idx] !== undefined) return String(r[idx]).trim();
                            }
                            return '';
                        };

                        const cliente = val(['CLIENTE']);
                        const servicio = val(['SERVICIO', 'TRABAJO']);
                        if (!cliente && !servicio) continue;

                        let estado_produccion = 'en_produccion';
                        const estRaw = val(['ESTADO']).toUpperCase();
                        if (estRaw.includes('TERMINADO')) estado_produccion = 'terminado';
                        else if (estRaw.includes('CANCEL')) estado_produccion = 'cancelado';
                        else if (estRaw.includes('TERCER')) estado_produccion = 'tercerizado';
                        else if (estRaw.includes('METRADO') || estRaw.includes('DISEÑO')) estado_produccion = 'diseno_metrado';
                        else if (estRaw.includes('STAND')) estado_produccion = 'stand_by';

                        out.push({
                            id: 'import-' + Date.now() + '-' + i,
                            fecha: val(['FECHA']) || new Date().toISOString().split('T')[0],
                            vendedor: val(['VENDEDOR']) || 'VANESA',
                            cliente: cliente || 'Cliente Importado',
                            factura: val(['FACTURA']),
                            facturacion_estado: val(['FACTURA', 'PAGO']).toUpperCase().includes('PENDIENTE') ? 'pendiente_facturar' : 'al_dia',
                            nro_guia: val(['GUIA', 'GUÍA']),
                            fecha_entrega: val(['ENTREGA']),
                            servicio: servicio || 'Servicio General',
                            direccion: val(['DIRECCION', 'DIRECCIÓN', 'LUGAR']),
                            responsable: val(['RESPONSABLE']),
                            estado_produccion,
                            despacho_responsable: val(['DESPACHO']),
                            despacho_estado: 'pendiente',
                            observacion: val(['OBSERVACION', 'OBSERVACIÓN']),
                            archivos_fotos: []
                        });
                    }
                    resolve(out);
                } catch (err) {
                    reject(err);
                }
            };
            reader.readAsArrayBuffer(file);
        });
    }

    // =========================================================================
    // 4. CONTROLADOR PRINCIPAL DE LA INTERFAZ DE USUARIO
    // =========================================================================
    class App {
        constructor() {
            this.sync = new SyncEngine();
            this.trabajos = [];
            this.personal = obtenerPersonalLocal();
            this.usuarioSesion = this.cargarSesion();
            this.usuarioActivo = this.usuarioSesion ? this.usuarioSesion.nombre_completo.toUpperCase() : 'VISITANTE';
            this.vista = window.innerWidth < 768 ? 'tarjetas' : 'tabla';
            this.fotosTemporales = [];
            this.accionPendiente = null;
            this.guardandoPedido = false;

            // Filtros
            this.filtroTexto = '';
            this.filtroVendedor = '';
            this.filtroEstado = '';
            this.filtroFacturacion = '';

            this.init();
        }

        cargarSesion() {
            try {
                const raw = localStorage.getItem('villa5_sesion_usuario');
                return raw ? JSON.parse(raw) : null;
            } catch (e) {
                return null;
            }
        }

        async init() {
            this.dom = {
                // Autenticación / Login
                btnAbrirLogin: document.getElementById('btn-abrir-login'),
                usuarioSesionActiva: document.getElementById('usuario-sesion-activa'),
                labelUsuarioActivo: document.getElementById('label-usuario-activo'),
                labelUsuarioRol: document.getElementById('label-usuario-rol'),
                btnCerrarSesion: document.getElementById('btn-cerrar-sesion'),
                modalLogin: document.getElementById('modal-login'),
                formLogin: document.getElementById('form-login'),
                loginUsername: document.getElementById('login-username'),
                loginPassword: document.getElementById('login-password'),
                btnTogglePassword: document.getElementById('btn-toggle-password'),
                loginErrorBanner: document.getElementById('login-error-banner'),
                loginErrorMsg: document.getElementById('login-error-msg'),
                btnCerrarModalLogin: document.getElementById('btn-cerrar-modal-login'),

                badgeCloudStatus: document.getElementById('badge-cloud-status'),
                labelCloudStatus: document.getElementById('label-cloud-status'),
                btnNuevoPedido: document.getElementById('btn-nuevo-pedido'),
                btnExportarExcel: document.getElementById('btn-exportar-excel'),
                btnImportarExcelTrigger: document.getElementById('btn-importar-excel-trigger'),
                inputArchivoExcel: document.getElementById('input-archivo-excel'),
                btnAbrirConfig: document.getElementById('btn-abrir-config'),

                // KPIs
                kpiTotal: document.getElementById('kpi-total'),
                kpiProduccion: document.getElementById('kpi-produccion'),
                kpiFacturar: document.getElementById('kpi-facturar'),
                kpiDespacho: document.getElementById('kpi-despacho'),
                kpiTerminados: document.getElementById('kpi-terminados'),

                // Filtros
                inputBusqueda: document.getElementById('input-busqueda'),
                btnLimpiarBusqueda: document.getElementById('btn-limpiar-busqueda'),
                filtroVendedor: document.getElementById('filtro-vendedor'),
                filtroEstado: document.getElementById('filtro-estado'),
                filtroFacturacion: document.getElementById('filtro-facturacion'),

                // Vistas
                btnVistaTabla: document.getElementById('btn-vista-tabla'),
                btnVistaTarjetas: document.getElementById('btn-vista-tarjetas'),
                btnVistaKanban: document.getElementById('btn-vista-kanban'),
                contenedorTabla: document.getElementById('contenedor-vista-tabla'),
                tablaBody: document.getElementById('tabla-body'),
                tablaVacia: document.getElementById('tabla-vacia'),
                contenedorTarjetas: document.getElementById('contenedor-vista-tarjetas'),
                contenedorKanban: document.getElementById('contenedor-vista-kanban'),
                kanbanBoard: document.getElementById('kanban-board'),

                // Modal Pedido
                modalPedido: document.getElementById('modal-pedido'),
                modalTitulo: document.getElementById('modal-titulo'),
                formPedido: document.getElementById('form-pedido'),
                formId: document.getElementById('form-id'),
                formFecha: document.getElementById('form-fecha'),
                formFechaTexto: document.getElementById('form-fecha-texto'),
                formVendedor: document.getElementById('form-vendedor'),
                formFechaEntrega: document.getElementById('form-fecha-entrega'),
                formFechaEntregaTexto: document.getElementById('form-fecha-entrega-texto'),
                formCliente: document.getElementById('form-cliente'),
                formServicio: document.getElementById('form-servicio'),
                formFactura: document.getElementById('form-factura'),
                formFacturacionEstado: document.getElementById('form-facturacion-estado'),
                formGuia: document.getElementById('form-guia'),
                formDireccion: document.getElementById('form-direccion'),
                formEstadoProduccion: document.getElementById('form-estado-produccion'),
                formResponsable: document.getElementById('form-responsable'),
                formDespachoResponsable: document.getElementById('form-despacho-responsable'),
                formEntregaRecibido: document.getElementById('form-entrega-recibido'),
                formDespachoEstado: document.getElementById('form-despacho-estado'),
                formObservacion: document.getElementById('form-observacion'),
                inputSubirFoto: document.getElementById('input-subir-foto'),
                inputSubirFotoCamara: document.getElementById('input-subir-foto-camara'),
                inputSubirFotoGaleria: document.getElementById('input-subir-foto-galeria'),
                listaFotosPreview: document.getElementById('lista-fotos-preview'),
                btnCerrarModal: document.getElementById('btn-cerrar-modal'),
                btnCancelarModal: document.getElementById('btn-cancelar-modal'),
                btnGuardarPedido: document.getElementById('btn-guardar-pedido'),

                // Menú Móvil
                btnMenuMovil: document.getElementById('btn-menu-movil'),
                panelMenuMovil: document.getElementById('panel-menu-movil'),
                btnMovilExportarExcel: document.getElementById('btn-movil-exportar-excel'),
                btnMovilImportarExcel: document.getElementById('btn-movil-importar-excel'),
                btnMovilAbrirConfig: document.getElementById('btn-movil-abrir-config'),

                // Modal Config
                modalConfig: document.getElementById('modal-config'),
                btnCerrarConfig: document.getElementById('btn-cerrar-config'),
                badgeModalSupabase: document.getElementById('badge-modal-supabase'),
                configSupabaseUrl: document.getElementById('config-supabase-url'),
                configSupabaseKey: document.getElementById('config-supabase-key'),
                btnGuardarSupabase: document.getElementById('btn-guardar-supabase'),
                btnVerSql: document.getElementById('btn-ver-sql'),
                configVendedores: document.getElementById('config-vendedores'),
                configTecnicos: document.getElementById('config-tecnicos'),
                configDespacho: document.getElementById('config-despacho'),
                btnGuardarPersonal: document.getElementById('btn-guardar-personal'),
                btnRestaurarDatos: document.getElementById('btn-restaurar-datos'),

                // Visor Fotos
                modalVisorFotos: document.getElementById('modal-visor-fotos'),
                imgVisor: document.getElementById('img-visor'),
                labelVisorTitulo: document.getElementById('label-visor-titulo'),
                btnCerrarVisor: document.getElementById('btn-cerrar-visor')
            };

            this.bindEvents();
            this.poblarSelects();
            this.actualizarUIAuth();

            // Inicializar Supabase si tiene credenciales
            await this.sync.inicializar();
            this.actualizarUICloud();

            // Cargar trabajos
            await this.cargarTrabajos();

            // Escuchar cambios realtime
            this.sync.onDataChangeCallback = () => this.cargarTrabajos(true);

            this.cambiarVista(this.vista);
        }

        bindEvents() {
            // Autenticación / Login
            if (this.dom.btnAbrirLogin) {
                this.dom.btnAbrirLogin.addEventListener('click', () => this.abrirModalLogin());
            }
            if (this.dom.btnCerrarSesion) {
                this.dom.btnCerrarSesion.addEventListener('click', () => this.cerrarSesion());
            }
            if (this.dom.btnCerrarModalLogin) {
                this.dom.btnCerrarModalLogin.addEventListener('click', () => this.cerrarModalLogin());
            }
            if (this.dom.formLogin) {
                this.dom.formLogin.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    await this.procesarLogin();
                });
            }
            if (this.dom.btnTogglePassword) {
                this.dom.btnTogglePassword.addEventListener('click', () => {
                    const input = this.dom.loginPassword;
                    input.type = input.type === 'password' ? 'text' : 'password';
                });
            }

            // Nuevo Pedido Modal (requiere autenticación)
            this.dom.btnNuevoPedido.addEventListener('click', () => {
                this.verificarAutenticacion(() => this.abrirModalPedido());
            });
            this.dom.btnCerrarModal.addEventListener('click', () => this.cerrarModalPedido());
            this.dom.btnCancelarModal.addEventListener('click', () => this.cerrarModalPedido());

            // Envío del formulario de pedido (manejado vía submit del form para evitar doble disparo)
            this.dom.formPedido.addEventListener('submit', (e) => {
                e.preventDefault();
                this.verificarAutenticacion(() => this.guardarPedido());
            });

            // Sincronización y formateo interactivo de fechas en DD/MM/AAAA
            const vincularInputFecha = (inputTexto, inputDate) => {
                if (!inputTexto || !inputDate) return;

                inputDate.addEventListener('change', () => {
                    if (inputDate.value) {
                        const [y, m, d] = inputDate.value.split('-');
                        inputTexto.value = `${d}/${m}/${y}`;
                    }
                });

                inputTexto.addEventListener('input', (e) => {
                    let val = e.target.value.replace(/\D/g, '');
                    if (val.length > 8) val = val.substring(0, 8);
                    let res = '';
                    if (val.length > 4) {
                        res = `${val.substring(0, 2)}/${val.substring(2, 4)}/${val.substring(4)}`;
                    } else if (val.length > 2) {
                        res = `${val.substring(0, 2)}/${val.substring(2)}`;
                    } else {
                        res = val;
                    }
                    inputTexto.value = res;
                    if (res.length === 10) {
                        const iso = this.normalizarFechaISO(res);
                        if (iso) inputDate.value = iso;
                    }
                });
            };

            vincularInputFecha(this.dom.formFechaTexto, this.dom.formFecha);
            vincularInputFecha(this.dom.formFechaEntregaTexto, this.dom.formFechaEntrega);

            // Búsqueda y Filtros
            this.dom.inputBusqueda.addEventListener('input', (e) => {
                this.filtroTexto = e.target.value.toLowerCase().trim();
                this.dom.btnLimpiarBusqueda.classList.toggle('hidden', !this.filtroTexto);
                this.render();
            });

            this.dom.btnLimpiarBusqueda.addEventListener('click', () => {
                this.dom.inputBusqueda.value = '';
                this.filtroTexto = '';
                this.dom.btnLimpiarBusqueda.classList.add('hidden');
                this.render();
            });

            this.dom.filtroVendedor.addEventListener('change', (e) => {
                this.filtroVendedor = e.target.value;
                this.render();
            });

            this.dom.filtroEstado.addEventListener('change', (e) => {
                this.filtroEstado = e.target.value;
                this.render();
            });

            this.dom.filtroFacturacion.addEventListener('change', (e) => {
                this.filtroFacturacion = e.target.value;
                this.render();
            });

            // Cambio de Vistas
            this.dom.btnVistaTabla.addEventListener('click', () => this.cambiarVista('tabla'));
            this.dom.btnVistaTarjetas.addEventListener('click', () => this.cambiarVista('tarjetas'));
            this.dom.btnVistaKanban.addEventListener('click', () => this.cambiarVista('kanban'));

            // Excel
            this.dom.btnExportarExcel.addEventListener('click', () => {
                exportarExcel(this.filtrarTrabajos());
            });

            this.dom.btnImportarExcelTrigger.addEventListener('click', () => {
                this.verificarAutenticacion(() => this.dom.inputArchivoExcel.click());
            });

            this.dom.inputArchivoExcel.addEventListener('change', async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                try {
                    const importados = await importarExcel(file);
                    if (importados && importados.length > 0) {
                        if (confirm(`¿Deseas registrar ${importados.length} pedidos encontrados en el archivo Excel?`)) {
                            for (const item of importados) {
                                await this.sync.guardarTrabajo(item, this.usuarioActivo);
                            }
                            await this.cargarTrabajos();
                            this.toast(`¡Éxito! Se importaron ${importados.length} pedidos.`);
                        }
                    } else {
                        alert('No se detectaron filas válidas en el archivo seleccionado.');
                    }
                } catch (err) {
                    alert('Error al leer Excel: ' + err.message);
                }
                this.dom.inputArchivoExcel.value = '';
            });

            // Subida de Fotos (Cámara o Galería)
            const procesarArchivoFoto = async (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                this.toast('Cargando foto...');
                try {
                    const foto = await this.sync.subirFoto(file);
                    if (foto) {
                        this.fotosTemporales.push(foto);
                        this.renderFotosPreview();
                        this.toast('Foto adjuntada correctamente.');
                    }
                } catch (err) {
                    console.error('Error al subir foto:', err);
                    alert('No se pudo procesar la foto: ' + (err.message || 'Error desconocido'));
                }
                e.target.value = '';
            };

            if (this.dom.inputSubirFotoCamara) {
                this.dom.inputSubirFotoCamara.addEventListener('change', procesarArchivoFoto);
            }
            if (this.dom.inputSubirFotoGaleria) {
                this.dom.inputSubirFotoGaleria.addEventListener('change', procesarArchivoFoto);
            }
            if (this.dom.inputSubirFoto) {
                this.dom.inputSubirFoto.addEventListener('change', procesarArchivoFoto);
            }

            // Menú Móvil Desplegable
            if (this.dom.btnMenuMovil && this.dom.panelMenuMovil) {
                this.dom.btnMenuMovil.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.dom.panelMenuMovil.classList.toggle('hidden');
                    if (window.lucide) window.lucide.createIcons();
                });

                // Cerrar al hacer clic fuera
                document.addEventListener('click', (e) => {
                    if (this.dom.panelMenuMovil && !this.dom.panelMenuMovil.contains(e.target) && e.target !== this.dom.btnMenuMovil) {
                        this.dom.panelMenuMovil.classList.add('hidden');
                    }
                });
            }

            if (this.dom.btnMovilExportarExcel) {
                this.dom.btnMovilExportarExcel.addEventListener('click', () => {
                    if (this.dom.panelMenuMovil) this.dom.panelMenuMovil.classList.add('hidden');
                    this.dom.btnExportarExcel.click();
                });
            }
            if (this.dom.btnMovilImportarExcel) {
                this.dom.btnMovilImportarExcel.addEventListener('click', () => {
                    if (this.dom.panelMenuMovil) this.dom.panelMenuMovil.classList.add('hidden');
                    this.dom.btnImportarExcelTrigger.click();
                });
            }
            if (this.dom.btnMovilAbrirConfig) {
                this.dom.btnMovilAbrirConfig.addEventListener('click', () => {
                    if (this.dom.panelMenuMovil) this.dom.panelMenuMovil.classList.add('hidden');
                    this.abrirModalConfig();
                });
            }

            this.dom.btnCerrarVisor.addEventListener('click', () => {
                this.dom.modalVisorFotos.classList.add('hidden');
            });

            // Configuración
            this.dom.btnAbrirConfig.addEventListener('click', () => this.abrirModalConfig());
            this.dom.badgeCloudStatus.addEventListener('click', async () => {
                this.toast('Sincronizando con Supabase...');
                await this.cargarTrabajos();
                this.actualizarUICloud();
            });
            this.dom.btnCerrarConfig.addEventListener('click', () => this.cerrarModalConfig());
            this.dom.btnGuardarSupabase.addEventListener('click', () => this.guardarSupabaseConfig());
            this.dom.btnVerSql.addEventListener('click', () => window.open('supabase/schema.sql', '_blank'));
            this.dom.btnGuardarPersonal.addEventListener('click', () => this.guardarPersonalConfig());
            this.dom.btnRestaurarDatos.addEventListener('click', () => this.restaurarDatos());
        }

        async cargarTrabajos(silent = false) {
            this.trabajos = await this.sync.obtenerTrabajos();
            this.actualizarKPIs();
            this.render();
        }

        filtrarTrabajos() {
            // Helper para cálculo de fecha de hoy y rango semanal (Lunes a Domingo)
            const hoy = new Date();
            const anioHoy = hoy.getFullYear();
            const mesHoy = String(hoy.getMonth() + 1).padStart(2, '0');
            const diaHoy = String(hoy.getDate()).padStart(2, '0');
            const hoyStr = `${anioHoy}-${mesHoy}-${diaHoy}`;

            const dayOfWeek = hoy.getDay(); // 0: Dom, 1: Lun, 2: Mar...
            const diffLunes = (dayOfWeek === 0 ? -6 : 1) - dayOfWeek;
            const lunes = new Date(hoy);
            lunes.setDate(hoy.getDate() + diffLunes);
            lunes.setHours(0, 0, 0, 0);

            const domingo = new Date(lunes);
            domingo.setDate(lunes.getDate() + 6);
            domingo.setHours(23, 59, 59, 999);

            return this.trabajos.filter(t => {
                if (this.filtroTexto) {
                    const bolsa = `${t.cliente} ${t.servicio} ${t.factura} ${t.nro_guia} ${t.direccion} ${t.observacion} ${t.vendedor} ${t.responsable}`.toLowerCase();
                    if (!bolsa.includes(this.filtroTexto)) return false;
                }
                if (this.filtroVendedor && t.vendedor !== this.filtroVendedor) return false;
                if (this.filtroEstado && t.estado_produccion !== this.filtroEstado) return false;

                // Filtro Período: "este_dia", "esta_semana", o "" (Todo)
                if (this.filtroFacturacion === 'este_dia') {
                    const isoFecha = this.normalizarFechaISO(t.fecha);
                    const isoEntrega = this.normalizarFechaISO(t.fecha_entrega);
                    const coincideHoy = (isoFecha && isoFecha === hoyStr) || (isoEntrega && isoEntrega === hoyStr);
                    if (!coincideHoy) return false;
                } else if (this.filtroFacturacion === 'esta_semana') {
                    const dFecha = this.parseFechaADate(t.fecha);
                    const dEntrega = this.parseFechaADate(t.fecha_entrega);
                    const coincideSemana = (dFecha && dFecha >= lunes && dFecha <= domingo) ||
                                           (dEntrega && dEntrega >= lunes && dEntrega <= domingo);
                    if (!coincideSemana) return false;
                }

                return true;
            });
        }

        actualizarKPIs() {
            const total = this.trabajos.length;
            const enTaller = this.trabajos.filter(t => ['en_produccion', 'diseno_metrado', 'tercerizado'].includes(t.estado_produccion)).length;
            const facturar = this.trabajos.filter(t => t.facturacion_estado === 'pendiente_facturar').length;
            const despacho = this.trabajos.filter(t => ['pendiente', 'en_ruta'].includes(t.despacho_estado)).length;
            const terminados = this.trabajos.filter(t => t.estado_produccion === 'terminado').length;

            this.dom.kpiTotal.textContent = total;
            this.dom.kpiProduccion.textContent = enTaller;
            this.dom.kpiFacturar.textContent = facturar;
            this.dom.kpiDespacho.textContent = despacho;
            this.dom.kpiTerminados.textContent = terminados;
        }

        cambiarVista(nuevaVista) {
            this.vista = nuevaVista;

            const reset = (btn) => {
                btn.className = 'px-2.5 py-1 text-xs font-semibold rounded-md transition text-slate-600 hover:text-slate-900 flex items-center gap-1';
            };
            const active = (btn) => {
                btn.className = 'px-2.5 py-1 text-xs font-semibold rounded-md transition bg-white text-blue-700 shadow-xs flex items-center gap-1 font-bold';
            };

            reset(this.dom.btnVistaTabla);
            reset(this.dom.btnVistaTarjetas);
            reset(this.dom.btnVistaKanban);

            this.dom.contenedorTabla.classList.add('hidden');
            this.dom.contenedorTarjetas.classList.add('hidden');
            this.dom.contenedorKanban.classList.add('hidden');

            if (nuevaVista === 'tabla') {
                active(this.dom.btnVistaTabla);
                this.dom.contenedorTabla.classList.remove('hidden');
            } else if (nuevaVista === 'tarjetas') {
                active(this.dom.btnVistaTarjetas);
                this.dom.contenedorTarjetas.classList.remove('hidden');
            } else if (nuevaVista === 'kanban') {
                active(this.dom.btnVistaKanban);
                this.dom.contenedorKanban.classList.remove('hidden');
            }

            this.render();
        }

        render() {
            const filtrados = this.filtrarTrabajos();

            if (this.vista === 'tabla') this.renderTabla(filtrados);
            else if (this.vista === 'tarjetas') this.renderTarjetas(filtrados);
            else if (this.vista === 'kanban') this.renderKanban(filtrados);

            if (window.lucide) {
                window.lucide.createIcons();
            }
        }

        // =====================================================================
        // RENDER VISTA TABLA
        // =====================================================================
        renderTabla(items) {
            this.dom.tablaBody.innerHTML = '';
            this.dom.tablaVacia.classList.toggle('hidden', items.length > 0);

            items.forEach(t => {
                const tr = document.createElement('tr');
                tr.className = `border-b border-slate-200/60 transition-colors row-${t.estado_produccion || 'pendiente'}`;

                // Factura celda
                let factClass = '';
                if (t.facturacion_estado === 'pendiente_facturar') factClass = 'cell-fuchsia-glow rounded px-1.5 py-0.5 text-center';
                else if (t.facturacion_estado === 'caja_chica') factClass = 'cell-yellow-glow rounded px-1.5 py-0.5 text-center';

                const badgeFecha = this.formatearAlertaFecha(t.fecha_entrega);
                const numFotos = (t.archivos_fotos && t.archivos_fotos.length) || 0;

                const direccionHTML = t.direccion
                    ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.direccion)}" target="_blank" class="hover:text-blue-600 hover:underline inline-flex items-center gap-1" title="Abrir en Google Maps">
                         <i data-lucide="map-pin" class="w-3.5 h-3.5 text-slate-400 shrink-0"></i>
                         <span class="truncate max-w-[170px]">${this.escape(t.direccion)}</span>
                       </a>`
                    : `<span class="text-slate-300 italic">-</span>`;

                tr.innerHTML = `
                    <td class="py-2.5 px-3 font-semibold text-slate-700 whitespace-nowrap">${this.formatearFecha(t.fecha)}</td>
                    <td class="py-2.5 px-3 font-bold text-slate-800 uppercase">${this.escape(t.vendedor || '-')}</td>
                    <td class="py-2.5 px-4 font-bold text-slate-900">${this.escape(t.cliente)}</td>
                    <td class="py-2.5 px-3 text-center">
                        <span class="${factClass}">
                            ${this.escape(t.factura || (t.facturacion_estado === 'pendiente_facturar' ? 'X FACTURAR' : '-'))}
                        </span>
                    </td>
                    <td class="py-2.5 px-3 font-semibold text-slate-700 uppercase">${this.escape(t.nro_guia || '-')}</td>
                    <td class="py-2.5 px-3 whitespace-nowrap">
                        <div class="flex items-center gap-1.5">
                            <span class="font-semibold whitespace-nowrap">${this.formatearFecha(t.fecha_entrega)}</span>
                            ${badgeFecha}
                        </div>
                    </td>
                    <td class="py-2.5 px-4 font-semibold text-slate-800 break-words max-w-xs whitespace-normal">${this.escape(t.servicio)}</td>
                    <td class="py-2.5 px-4">${direccionHTML}</td>
                    <td class="py-2.5 px-3 font-semibold text-slate-700">${this.escape(t.responsable || '-')}</td>
                    <td class="py-2.5 px-3 text-center">
                        <select class="select-estado-fila text-[11px] font-bold rounded-lg px-2 py-1 border shadow-xs cursor-pointer ${ESTADOS_PRODUCCION[t.estado_produccion]?.bgClass || ''}" data-id="${t.id}">
                            ${this.generarOptionsEstado(t.estado_produccion)}
                        </select>
                    </td>
                    <td class="py-2.5 px-3">
                        <div class="flex flex-col text-[11px] gap-0.5">
                            ${t.despacho_responsable ? `<span class="font-bold text-slate-800 uppercase flex items-center gap-1"><i data-lucide="truck" class="w-3 h-3 text-slate-400 shrink-0"></i><span class="truncate max-w-[130px]">${this.escape(t.despacho_responsable)}</span></span>` : '<span class="text-slate-400 text-[10px] italic">Sin despacho</span>'}
                            ${t.entrega_recibido_por ? `<span class="text-slate-600 text-[10px] font-semibold flex items-center gap-1"><i data-lucide="user-check" class="w-3 h-3 text-emerald-500 shrink-0"></i><span class="truncate max-w-[130px]">Rec: ${this.escape(t.entrega_recibido_por)}</span></span>` : ''}
                            <span class="text-[10px] ${this.getDespachoColor(t.despacho_estado)} font-extrabold uppercase mt-0.5">${ESTADOS_DESPACHO[t.despacho_estado]?.label || t.despacho_estado}</span>
                        </div>
                    </td>
                    <td class="py-2.5 px-3 text-slate-600 text-xs italic break-words max-w-[200px] whitespace-normal">${this.escape(t.observacion || '-')}</td>
                    <td class="py-2.5 px-2 text-center">
                        ${numFotos > 0 
                            ? `<button class="btn-ver-fotos inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-full" data-id="${t.id}">
                                 <i data-lucide="image" class="w-3.5 h-3.5"></i> ${numFotos}
                               </button>` 
                            : '<span class="text-slate-300">-</span>'}
                    </td>
                    <td class="py-2.5 px-3 text-center">
                        <div class="flex items-center justify-center gap-1">
                            <button class="btn-edit p-1.5 text-slate-500 hover:text-blue-600 hover:bg-white rounded-lg transition" data-id="${t.id}" title="Editar">
                                <i data-lucide="edit-3" class="w-4 h-4"></i>
                            </button>
                            <button class="btn-dup p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-white rounded-lg transition" data-id="${t.id}" title="Duplicar">
                                <i data-lucide="copy" class="w-4 h-4"></i>
                            </button>
                            <button class="btn-del p-1.5 text-slate-400 hover:text-red-600 hover:bg-white rounded-lg transition" data-id="${t.id}" title="Eliminar">
                                <i data-lucide="trash-2" class="w-4 h-4"></i>
                            </button>
                        </div>
                    </td>
                `;

                this.dom.tablaBody.appendChild(tr);
            });

            // Bind listeners de la tabla
            this.dom.tablaBody.querySelectorAll('.select-estado-fila').forEach(sel => {
                sel.dataset.prevVal = sel.value;
                sel.addEventListener('change', async (e) => {
                    const id = e.target.dataset.id;
                    const nuevo = e.target.value;
                    const prev = e.target.dataset.prevVal;
                    if (!this.usuarioSesion) {
                        e.target.value = prev; // revertir selector visual
                        this.verificarAutenticacion(async () => {
                            e.target.value = nuevo;
                            e.target.dataset.prevVal = nuevo;
                            await this.actualizarEstado(id, nuevo);
                        });
                        return;
                    }
                    e.target.dataset.prevVal = nuevo;
                    await this.actualizarEstado(id, nuevo);
                });
            });

            this.dom.tablaBody.querySelectorAll('.btn-edit').forEach(btn => {
                btn.addEventListener('click', () => {
                    this.verificarAutenticacion(() => this.abrirModalPedido(btn.dataset.id));
                });
            });

            this.dom.tablaBody.querySelectorAll('.btn-dup').forEach(btn => {
                btn.addEventListener('click', () => {
                    this.verificarAutenticacion(() => this.duplicarTrabajo(btn.dataset.id));
                });
            });

            this.dom.tablaBody.querySelectorAll('.btn-del').forEach(btn => {
                btn.addEventListener('click', () => {
                    this.verificarAutenticacion(() => this.eliminarTrabajo(btn.dataset.id));
                });
            });

            this.dom.tablaBody.querySelectorAll('.btn-ver-fotos').forEach(btn => {
                btn.addEventListener('click', () => this.abrirVisorFotos(btn.dataset.id));
            });
        }

        // =====================================================================
        // RENDER VISTA TARJETAS (MÓVIL)
        // =====================================================================
        renderTarjetas(items) {
            this.dom.contenedorTarjetas.innerHTML = '';
            if (items.length === 0) {
                this.dom.contenedorTarjetas.innerHTML = `
                    <div class="col-span-full py-12 text-center text-slate-400 bg-white rounded-xl border border-slate-200">
                        <i data-lucide="inbox" class="w-12 h-12 mx-auto mb-2 text-slate-300 stroke-1"></i>
                        <p class="text-sm font-medium">No hay trabajos registrados con los filtros actuales</p>
                    </div>
                `;
                return;
            }

            items.forEach(t => {
                const info = ESTADOS_PRODUCCION[t.estado_produccion] || ESTADOS_PRODUCCION.pendiente;
                const card = document.createElement('div');
                card.className = 'touch-card bg-white rounded-2xl border border-slate-200 shadow-sm p-4 relative overflow-hidden flex flex-col justify-between';

                let factBadge = '';
                if (t.facturacion_estado === 'pendiente_facturar') {
                    factBadge = '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-fuchsia-600 text-white animate-pulse">Pend. Facturar</span>';
                } else if (t.facturacion_estado === 'caja_chica') {
                    factBadge = '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-yellow-300 text-yellow-950">Caja Chica</span>';
                }

                const numFotos = (t.archivos_fotos && t.archivos_fotos.length) || 0;

                card.innerHTML = `
                    <div class="absolute left-0 top-0 bottom-0 w-2.5" style="background-color: ${info.color}"></div>
                    <div class="pl-2">
                        <div class="flex items-start justify-between gap-2 mb-2">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="text-[11px] font-semibold text-slate-500">${this.fechaCorta(t.fecha)}</span>
                                <span class="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">${this.escape(t.vendedor)}</span>
                                ${factBadge}
                            </div>
                            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full text-white ${info.badgeClass}">
                                ${info.label}
                            </span>
                        </div>

                        <h4 class="font-bold text-slate-900 text-sm leading-snug mb-1 uppercase">${this.escape(t.cliente)}</h4>
                        <p class="text-xs text-slate-700 font-medium mb-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100">${this.escape(t.servicio)}</p>

                        <div class="grid grid-cols-2 gap-2 text-xs text-slate-600 mb-3 bg-slate-50/50 p-2 rounded-lg border border-slate-100">
                            <div>
                                <span class="text-[10px] text-slate-400 block font-semibold">FACTURA / GUÍA</span>
                                <span class="font-bold text-slate-800">${this.escape(t.factura || '-')} / ${this.escape(t.nro_guia || '-')}</span>
                            </div>
                            <div>
                                <span class="text-[10px] text-slate-400 block font-semibold">ENTREGA</span>
                                <div class="flex items-center gap-1">
                                    <span class="font-bold text-slate-800">${this.fechaCorta(t.fecha_entrega)}</span>
                                    ${this.formatearAlertaFecha(t.fecha_entrega)}
                                </div>
                            </div>
                        </div>

                        <div class="text-xs text-slate-600 space-y-1 mb-3">
                            ${t.direccion ? `
                                <div class="flex items-center gap-1.5">
                                    <i data-lucide="map-pin" class="w-3.5 h-3.5 text-slate-400 shrink-0"></i>
                                    <span class="truncate">${this.escape(t.direccion)}</span>
                                </div>
                            ` : ''}
                            <div class="flex items-center justify-between text-[11px]">
                                <span>Taller: <strong class="text-slate-800">${this.escape(t.responsable || 'Sin asignar')}</strong></span>
                                <span>Despacho: <strong class="text-slate-800">${this.escape(t.despacho_responsable || '-')}</strong></span>
                            </div>
                            ${t.entrega_recibido_por ? `
                                <div class="text-[11px] text-slate-500">
                                    Recibido por: <strong class="text-slate-700">${this.escape(t.entrega_recibido_por)}</strong>
                                </div>
                            ` : ''}
                        </div>

                        <div class="pt-2 border-t border-slate-100 flex items-center justify-between gap-1">
                            <div class="flex items-center gap-1">
                                ${t.direccion ? `
                                    <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.direccion)}" target="_blank" class="p-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-xs" title="Abrir Mapa">
                                        <i data-lucide="navigation" class="w-4 h-4"></i>
                                    </a>
                                ` : ''}
                                <button class="btn-ws p-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs" data-id="${t.id}" title="WhatsApp">
                                    <i data-lucide="share-2" class="w-4 h-4"></i>
                                </button>
                                ${numFotos > 0 ? `
                                    <button class="btn-ver-fotos p-2 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs flex items-center gap-1" data-id="${t.id}">
                                        <i data-lucide="image" class="w-4 h-4"></i>
                                        <span class="text-[10px] font-bold">${numFotos}</span>
                                    </button>
                                ` : ''}
                                <button class="btn-del-card p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg text-xs transition" data-id="${t.id}" title="Eliminar Pedido">
                                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                                </button>
                            </div>
                            <div class="flex items-center gap-1">
                                <button class="btn-edit px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold" data-id="${t.id}">
                                    Editar
                                </button>
                                <button class="btn-fast-status px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold" data-id="${t.id}">
                                    Estado
                                </button>
                            </div>
                        </div>
                    </div>
                `;

                this.dom.contenedorTarjetas.appendChild(card);
            });

            this.dom.contenedorTarjetas.querySelectorAll('.btn-edit').forEach(b => {
                b.addEventListener('click', () => {
                    this.verificarAutenticacion(() => this.abrirModalPedido(b.dataset.id));
                });
            });

            this.dom.contenedorTarjetas.querySelectorAll('.btn-fast-status').forEach(b => {
                b.addEventListener('click', () => {
                    this.verificarAutenticacion(() => this.menuRapidoEstado(b.dataset.id));
                });
            });

            this.dom.contenedorTarjetas.querySelectorAll('.btn-ws').forEach(b => {
                b.addEventListener('click', () => this.compartirWhatsApp(b.dataset.id));
            });

            this.dom.contenedorTarjetas.querySelectorAll('.btn-ver-fotos').forEach(b => {
                b.addEventListener('click', () => this.abrirVisorFotos(b.dataset.id));
            });

            this.dom.contenedorTarjetas.querySelectorAll('.btn-del-card').forEach(b => {
                b.addEventListener('click', () => {
                    this.verificarAutenticacion(() => this.eliminarTrabajo(b.dataset.id));
                });
            });
        }

        // =====================================================================
        // RENDER VISTA KANBAN
        // =====================================================================
        renderKanban(items) {
            this.dom.kanbanBoard.innerHTML = '';

            const cols = [
                { id: 'pendiente', titulo: 'PENDIENTE / COLA', headerClass: 'bg-gray-700' },
                { id: 'diseno_metrado', titulo: 'DISEÑO / METRADO', headerClass: 'bg-pink-600' },
                { id: 'en_produccion', titulo: 'EN PRODUCCIÓN / TALLER', headerClass: 'bg-blue-600' },
                { id: 'tercerizado', titulo: 'TERCERIZADO', headerClass: 'bg-cyan-600' },
                { id: 'stand_by', titulo: 'STAND BY', headerClass: 'bg-orange-500' },
                { id: 'terminado', titulo: 'TERMINADO', headerClass: 'bg-green-600' },
                { id: 'cancelado', titulo: 'CANCELADO', headerClass: 'bg-red-600' }
            ];

            cols.forEach(c => {
                const colItems = items.filter(t => (t.estado_produccion || 'pendiente') === c.id);
                const colDiv = document.createElement('div');
                colDiv.className = 'kanban-col bg-slate-100 rounded-2xl border border-slate-200 flex flex-col max-h-[78vh] overflow-hidden shadow-xs';

                colDiv.innerHTML = `
                    <div class="${c.headerClass} text-white px-3.5 py-2.5 font-bold text-xs flex items-center justify-between shadow-xs">
                        <span class="tracking-wide">${c.titulo}</span>
                        <span class="bg-black/25 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-full">${colItems.length}</span>
                    </div>
                    <div class="kanban-drop-zone p-2.5 overflow-y-auto space-y-2.5 flex-1 min-h-[220px]" data-estado="${c.id}"></div>
                `;

                const dropZone = colDiv.querySelector('.kanban-drop-zone');
                dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); });
                dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
                dropZone.addEventListener('drop', async (e) => {
                    e.preventDefault();
                    dropZone.classList.remove('drag-over');
                    const id = e.dataTransfer.getData('text/plain');
                    if (id) {
                        this.verificarAutenticacion(async () => {
                            await this.actualizarEstado(id, c.id);
                        });
                    }
                });

                colItems.forEach(t => {
                    const card = document.createElement('div');
                    card.className = 'bg-white p-3 rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition cursor-grab text-xs select-none';
                    card.draggable = true;
                    card.dataset.id = t.id;

                    card.addEventListener('dragstart', (e) => e.dataTransfer.setData('text/plain', t.id));
                    card.addEventListener('click', () => {
                        this.verificarAutenticacion(() => this.abrirModalPedido(t.id));
                    });

                    card.innerHTML = `
                        <div class="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                            <span class="font-bold text-slate-700 uppercase">${this.escape(t.vendedor)}</span>
                            <span>${this.fechaCorta(t.fecha)}</span>
                        </div>
                        <h5 class="font-bold text-slate-900 leading-snug mb-1.5 uppercase">${this.escape(t.cliente)}</h5>
                        <p class="text-slate-600 text-[11px] line-clamp-2 mb-2 bg-slate-50 p-1.5 rounded-lg">${this.escape(t.servicio)}</p>
                        <div class="flex items-center justify-between text-[10px] text-slate-500 pt-1.5 border-t border-slate-100">
                            <span>F: <strong class="text-slate-800">${this.escape(t.factura || '-')}</strong></span>
                            <span>Entrega: <strong class="text-slate-800">${this.fechaCorta(t.fecha_entrega)}</strong></span>
                        </div>
                    `;
                    dropZone.appendChild(card);
                });

                this.dom.kanbanBoard.appendChild(colDiv);
            });
        }

        // =====================================================================
        // MODAL DE PEDIDO (CREAR / EDITAR)
        // =====================================================================
        abrirModalPedido(id = null) {
            this.poblarSelectsFormulario();
            this.fotosTemporales = [];

            if (id) {
                const item = this.trabajos.find(t => t.id === id);
                if (!item) return;
                this.dom.modalTitulo.textContent = 'Editar Pedido de Trabajo';
                this.dom.formId.value = item.id;

                const fechaTexto = item.fecha ? this.formatearFecha(item.fecha) : '';
                const fechaISO = item.fecha ? (this.normalizarFechaISO(item.fecha) || '') : '';
                if (this.dom.formFechaTexto) this.dom.formFechaTexto.value = fechaTexto;
                this.dom.formFecha.value = fechaISO;

                this.dom.formVendedor.value = item.vendedor || 'VANESA';

                const entregaTexto = item.fecha_entrega ? this.formatearFecha(item.fecha_entrega) : '';
                const entregaISO = item.fecha_entrega ? (this.normalizarFechaISO(item.fecha_entrega) || '') : '';
                if (this.dom.formFechaEntregaTexto) this.dom.formFechaEntregaTexto.value = entregaTexto;
                this.dom.formFechaEntrega.value = entregaISO;

                this.dom.formCliente.value = item.cliente || '';
                this.dom.formServicio.value = item.servicio || '';
                this.dom.formFactura.value = item.factura || '';
                this.dom.formFacturacionEstado.value = item.facturacion_estado || 'al_dia';
                this.dom.formGuia.value = item.nro_guia || '';
                this.dom.formDireccion.value = item.direccion || '';
                this.dom.formEstadoProduccion.value = item.estado_produccion || 'en_produccion';
                this.dom.formResponsable.value = item.responsable || '';
                this.dom.formDespachoResponsable.value = item.despacho_responsable || '';
                if (this.dom.formEntregaRecibido) {
                    this.dom.formEntregaRecibido.value = item.entrega_recibido_por || '';
                }
                this.dom.formDespachoEstado.value = item.despacho_estado || 'pendiente';
                this.dom.formObservacion.value = item.observacion || '';
                this.fotosTemporales = Array.isArray(item.archivos_fotos) ? [...item.archivos_fotos] : [];
                this.actualizarEstiloTecPills();
            } else {
                this.dom.modalTitulo.textContent = 'Nuevo Pedido de Trabajo';
                this.dom.formPedido.reset();
                this.dom.formId.value = '';

                const hoy = new Date();
                const hoyDDMMYYYY = `${String(hoy.getDate()).padStart(2, '0')}/${String(hoy.getMonth() + 1).padStart(2, '0')}/${hoy.getFullYear()}`;
                const hoyISO = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`;

                if (this.dom.formFechaTexto) this.dom.formFechaTexto.value = hoyDDMMYYYY;
                this.dom.formFecha.value = hoyISO;
                if (this.dom.formFechaEntregaTexto) this.dom.formFechaEntregaTexto.value = '';
                this.dom.formFechaEntrega.value = '';

                this.dom.formVendedor.value = this.personal.vendedores.includes(this.usuarioActivo) ? this.usuarioActivo : 'VANESA';
                this.dom.formFacturacionEstado.value = 'al_dia';
                this.dom.formEstadoProduccion.value = 'en_produccion';
                this.dom.formResponsable.value = '';
                this.dom.formDespachoResponsable.value = '';
                if (this.dom.formEntregaRecibido) {
                    this.dom.formEntregaRecibido.value = '';
                }
                this.dom.formDespachoEstado.value = 'pendiente';
                this.actualizarEstiloTecPills();
            }

            this.renderFotosPreview();
            this.dom.modalPedido.classList.remove('hidden');
            setTimeout(() => this.dom.formCliente.focus(), 50);
        }

        cerrarModalPedido() {
            this.dom.modalPedido.classList.add('hidden');
            this.fotosTemporales = [];
            this.guardandoPedido = false;
            const btn = this.dom.btnGuardarPedido;
            if (btn) {
                btn.disabled = false;
                btn.classList.remove('opacity-70', 'cursor-not-allowed');
            }
        }

        renderFotosPreview() {
            this.dom.listaFotosPreview.innerHTML = '';
            this.fotosTemporales.forEach((foto, idx) => {
                const el = document.createElement('div');
                el.className = 'relative group aspect-square rounded-xl overflow-hidden border border-slate-200 bg-slate-100';
                el.innerHTML = `
                    <img src="${foto.url}" alt="Foto" class="w-full h-full object-cover">
                    <button type="button" class="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full opacity-80 hover:opacity-100 transition" data-idx="${idx}">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    </button>
                `;
                el.querySelector('button').addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.fotosTemporales.splice(idx, 1);
                    this.renderFotosPreview();
                });
                this.dom.listaFotosPreview.appendChild(el);
            });
            if (window.lucide) window.lucide.createIcons();
        }

        async guardarPedido() {
            if (this.guardandoPedido) return;

            const cliente = this.dom.formCliente.value.trim().toUpperCase();
            const servicio = this.dom.formServicio.value.trim();

            if (!cliente) {
                alert('Por favor ingresa el nombre del Cliente o Empresa.');
                this.dom.formCliente.focus();
                return;
            }

            if (!servicio) {
                alert('Por favor ingresa la descripción del Servicio o Trabajo.');
                this.dom.formServicio.focus();
                return;
            }

            this.guardandoPedido = true;
            const btn = this.dom.btnGuardarPedido;
            let textoOriginal = '';
            if (btn) {
                textoOriginal = btn.innerHTML;
                btn.disabled = true;
                btn.classList.add('opacity-70', 'cursor-not-allowed');
                btn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i><span>Guardando...</span>`;
                if (window.lucide) window.lucide.createIcons();
            }

            try {
                // Normalizar fechas a ISO (YYYY-MM-DD) para persistencia consistente
                const valFechaTexto = this.dom.formFechaTexto ? this.dom.formFechaTexto.value.trim() : '';
                const fechaNormalizada = this.normalizarFechaISO(valFechaTexto) || this.dom.formFecha.value || new Date().toISOString().split('T')[0];

                const valEntregaTexto = this.dom.formFechaEntregaTexto ? this.dom.formFechaEntregaTexto.value.trim() : '';
                const entregaNormalizada = valEntregaTexto 
                    ? (this.normalizarFechaISO(valEntregaTexto) || this.dom.formFechaEntrega.value || null) 
                    : (this.dom.formFechaEntrega.value || null);

                const payload = {
                    id: this.dom.formId.value || undefined,
                    fecha: fechaNormalizada,
                    vendedor: this.dom.formVendedor.value || 'VANESA',
                    cliente,
                    fecha_entrega: entregaNormalizada,
                    servicio,
                    factura: this.dom.formFactura.value.trim().toUpperCase(),
                    facturacion_estado: this.dom.formFacturacionEstado.value,
                    nro_guia: this.dom.formGuia.value.trim().toUpperCase(),
                    direccion: this.dom.formDireccion.value.trim(),
                    estado_produccion: this.dom.formEstadoProduccion.value,
                    responsable: this.dom.formResponsable.value.trim().toUpperCase(),
                    despacho_responsable: this.dom.formDespachoResponsable.value.trim().toUpperCase(),
                    entrega_recibido_por: this.dom.formEntregaRecibido ? this.dom.formEntregaRecibido.value.trim().toUpperCase() : '',
                    despacho_estado: this.dom.formDespachoEstado.value,
                    observacion: this.dom.formObservacion.value.trim(),
                    archivos_fotos: this.fotosTemporales
                };

                await this.sync.guardarTrabajo(payload, this.usuarioActivo);
                this.cerrarModalPedido();
                await this.cargarTrabajos();
                this.toast(`¡Pedido de ${cliente} guardado con éxito!`);
            } catch (err) {
                console.error('Error al guardar pedido:', err);
                alert('Error al guardar pedido: ' + (err.message || err));
            } finally {
                this.guardandoPedido = false;
                if (btn) {
                    btn.disabled = false;
                    btn.classList.remove('opacity-70', 'cursor-not-allowed');
                    if (textoOriginal) btn.innerHTML = textoOriginal;
                    if (window.lucide) window.lucide.createIcons();
                }
            }
        }

        async actualizarEstado(id, nuevoEstado) {
            const item = this.trabajos.find(t => t.id === id);
            if (!item) return;
            const updated = { ...item, estado_produccion: nuevoEstado };
            await this.sync.guardarTrabajo(updated, this.usuarioActivo);
            await this.cargarTrabajos();
            this.toast('Estado actualizado a: ' + (ESTADOS_PRODUCCION[nuevoEstado]?.label || nuevoEstado));
        }

        async duplicarTrabajo(id) {
            const item = this.trabajos.find(t => t.id === id);
            if (!item) return;

            const copia = {
                ...item,
                id: undefined,
                fecha: new Date().toISOString().split('T')[0],
                factura: '',
                nro_guia: '',
                facturacion_estado: 'al_dia',
                estado_produccion: 'en_produccion',
                despacho_estado: 'pendiente',
                observacion: `Copia de orden de ${item.cliente}`
            };

            await this.sync.guardarTrabajo(copia, this.usuarioActivo);
            await this.cargarTrabajos();
            this.toast('Trabajo duplicado exitosamente.');
        }

        async eliminarTrabajo(id) {
            const item = this.trabajos.find(t => t.id === id);
            if (!item) return;
            if (confirm(`¿Estás seguro de eliminar el pedido de "${item.cliente}"?`)) {
                await this.sync.eliminarTrabajo(id);
                await this.cargarTrabajos();
                this.toast('Trabajo eliminado exitosamente.');
            }
        }

        menuRapidoEstado(id) {
            const item = this.trabajos.find(t => t.id === id);
            if (!item) return;

            const opciones = [
                'terminado: TRABAJO TERMINADO (Verde)',
                'en_produccion: EN PRODUCCIÓN / TALLER (Azul)',
                'diseno_metrado: DISEÑO PARA METRADO (Rosado)',
                'tercerizado: TRABAJO TERCERIZADO (Celeste)',
                'stand_by: STAND BY (Naranja)',
                'cancelado: TRABAJO CANCELADO (Rojo)'
            ];

            const elegida = prompt(
                `Cambiar estado de "${item.cliente}":\n\n` +
                opciones.map((op, i) => `${i + 1}. ${op.split(':')[1]}`).join('\n') +
                '\n\nIngresa el número (1 al 6):'
            );

            const idx = parseInt(elegida) - 1;
            if (!isNaN(idx) && idx >= 0 && idx < opciones.length) {
                const estadoKey = opciones[idx].split(':')[0];
                this.actualizarEstado(id, estadoKey);
            }
        }

        compartirWhatsApp(id) {
            const item = this.trabajos.find(t => t.id === id);
            if (!item) return;
            const msg = 
                `*TRABAJO - PRINT-EDWORLD*\n` +
                `*Fecha Ingreso:* ${this.formatearFecha(item.fecha)}\n` +
                `*Cliente:* ${item.cliente}\n` +
                `*Servicio:* ${item.servicio}\n` +
                `*Estado:* ${ESTADOS_PRODUCCION[item.estado_produccion]?.label || item.estado_produccion}\n` +
                (item.fecha_entrega ? `*F. Entrega:* ${this.formatearFecha(item.fecha_entrega)}\n` : '') +
                (item.direccion ? `*Dirección:* ${item.direccion}\n` : '') +
                (item.factura ? `*Factura:* ${item.factura}\n` : '') +
                (item.nro_guia ? `*Guía:* ${item.nro_guia}\n` : '') +
                (item.observacion ? `*Obs:* ${item.observacion}\n` : '');

            window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
        }

        abrirVisorFotos(id) {
            const item = this.trabajos.find(t => t.id === id);
            if (!item || !item.archivos_fotos || item.archivos_fotos.length === 0) return;
            const primera = item.archivos_fotos[0];
            this.dom.imgVisor.src = primera.url;
            this.dom.labelVisorTitulo.textContent = `${item.cliente} - ${primera.nombre || 'Foto'}`;
            this.dom.modalVisorFotos.classList.remove('hidden');
        }

        // =====================================================================
        // AUTENTICACIÓN (LOGIN CON ID Y CONTRASEÑA EN SUPABASE)
        // =====================================================================
        verificarAutenticacion(callback) {
            if (this.usuarioSesion) {
                if (typeof callback === 'function') callback();
                return true;
            }
            this.accionPendiente = callback;
            this.abrirModalLogin();
            return false;
        }

        abrirModalLogin() {
            this.dom.loginErrorBanner.classList.add('hidden');
            this.dom.formLogin.reset();
            this.dom.modalLogin.classList.remove('hidden');
            setTimeout(() => this.dom.loginUsername.focus(), 60);
        }

        cerrarModalLogin() {
            this.dom.modalLogin.classList.add('hidden');
            this.accionPendiente = null;
        }

        async procesarLogin() {
            const u = this.dom.loginUsername.value.trim();
            const p = this.dom.loginPassword.value.trim();

            if (!u || !p) {
                this.mostrarErrorLogin('Por favor completa el ID y la Contraseña.');
                return;
            }

            const btnSubmit = document.getElementById('btn-submit-login');
            if (btnSubmit) {
                btnSubmit.disabled = true;
                btnSubmit.classList.add('opacity-70');
            }

            const usuario = await this.sync.autenticarUsuario(u, p);

            if (btnSubmit) {
                btnSubmit.disabled = false;
                btnSubmit.classList.remove('opacity-70');
            }

            if (usuario) {
                this.usuarioSesion = usuario;
                this.usuarioActivo = usuario.nombre_completo.toUpperCase();
                localStorage.setItem('villa5_sesion_usuario', JSON.stringify(usuario));
                this.actualizarUIAuth();
                this.dom.modalLogin.classList.add('hidden');
                this.toast(`¡Bienvenido, ${usuario.nombre_completo}!`);

                const accion = this.accionPendiente;
                this.accionPendiente = null;
                if (typeof accion === 'function') {
                    accion();
                }
            } else {
                this.mostrarErrorLogin('ID o contraseña incorrectos. Verifica en Supabase.');
            }
        }

        mostrarErrorLogin(msg) {
            this.dom.loginErrorMsg.textContent = msg;
            this.dom.loginErrorBanner.classList.remove('hidden');
        }

        cerrarSesion() {
            this.usuarioSesion = null;
            this.usuarioActivo = 'VISITANTE';
            localStorage.removeItem('villa5_sesion_usuario');
            this.actualizarUIAuth();
            this.toast('Sesión cerrada correctamente.');
        }

        actualizarUIAuth() {
            if (this.usuarioSesion) {
                this.dom.btnAbrirLogin.classList.add('hidden');
                this.dom.usuarioSesionActiva.classList.remove('hidden');
                this.dom.labelUsuarioActivo.textContent = this.usuarioSesion.nombre_completo.toUpperCase();
                this.dom.labelUsuarioRol.textContent = `(${this.usuarioSesion.rol})`;
            } else {
                this.dom.btnAbrirLogin.classList.remove('hidden');
                this.dom.usuarioSesionActiva.classList.add('hidden');
            }
            if (window.lucide) window.lucide.createIcons();
        }

        abrirModalConfig() {
            this.dom.configSupabaseUrl.value = this.sync.config.url || '';
            this.dom.configSupabaseKey.value = this.sync.config.anonKey || '';
            this.dom.configVendedores.value = this.personal.vendedores.join(', ');
            this.dom.configTecnicos.value = this.personal.tecnicos.join(', ');
            this.dom.configDespacho.value = this.personal.despacho.join(', ');
            this.actualizarUICloud();
            this.dom.modalConfig.classList.remove('hidden');
        }

        cerrarModalConfig() {
            this.dom.modalConfig.classList.add('hidden');
        }

        async guardarSupabaseConfig() {
            const url = this.dom.configSupabaseUrl.value.trim();
            const key = this.dom.configSupabaseKey.value.trim();

            const ok = await this.sync.guardarConfig(url, key);
            this.actualizarUICloud();

            if (ok) {
                alert('¡Conexión exitosa con Supabase! Base de datos sincronizada.');
                await this.cargarTrabajos();
                this.cerrarModalConfig();
            } else if (url && key) {
                alert('No se pudo conectar con Supabase. Revisa la URL y la Anon Key.');
            } else {
                alert('Modo local activado.');
            }
        }

        guardarPersonalConfig() {
            const parse = (val) => val.split(',').map(s => s.trim().toUpperCase()).filter(Boolean);
            this.personal = {
                vendedores: parse(this.dom.configVendedores.value),
                tecnicos: parse(this.dom.configTecnicos.value),
                despacho: parse(this.dom.configDespacho.value)
            };
            guardarPersonalLocal(this.personal);
            this.poblarSelects();
            this.toast('Lista de personal actualizada.');
            this.cerrarModalConfig();
        }

        async restaurarDatos() {
            if (confirm('¿Restaurar los datos originales del Excel?')) {
                guardarTrabajosLocales(TRABAJOS_INICIALES);
                await this.cargarTrabajos();
                this.toast('Datos iniciales restaurados.');
                this.cerrarModalConfig();
            }
        }

        actualizarUICloud() {
            if (this.sync.isConnected) {
                this.dom.badgeCloudStatus.className = 'inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-pointer shrink-0';
                this.dom.labelCloudStatus.innerHTML = '<span class="hidden sm:inline">🟢 Nube Supabase</span><span class="sm:hidden">🟢 Nube</span>';
                this.dom.badgeModalSupabase.className = 'text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800';
                this.dom.badgeModalSupabase.textContent = 'Conectado';
            } else {
                this.dom.badgeCloudStatus.className = 'inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold px-1.5 sm:px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 cursor-pointer shrink-0';
                this.dom.labelCloudStatus.innerHTML = '<span class="hidden sm:inline">🟡 Modo Local</span><span class="sm:hidden">🟡 Local</span>';
                this.dom.badgeModalSupabase.className = 'text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800';
                this.dom.badgeModalSupabase.textContent = 'Modo Local';
            }
        }

        poblarSelects() {
            const fV = this.dom.filtroVendedor;
            fV.innerHTML = '<option value="">Todos los Vendedores</option>';
            this.personal.vendedores.forEach(v => {
                fV.innerHTML += `<option value="${v}">${v}</option>`;
            });
        }

        poblarSelectsFormulario() {
            // Vendedores exclusivos: VANESA, KARLA, JESUS
            const selV = this.dom.formVendedor;
            selV.innerHTML = '';
            this.personal.vendedores.forEach(v => {
                selV.innerHTML += `<option value="${v}">${v}</option>`;
            });

            // Producción: Pills interactivos para selección múltiple o individual
            const containerPills = document.getElementById('contenedor-tecnicos-pills');
            const inputResp = this.dom.formResponsable;
            if (containerPills) {
                containerPills.innerHTML = '';
                this.personal.tecnicos.forEach(tec => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'btn-tec-pill px-2.5 py-1 rounded-lg border text-[11px] font-bold uppercase transition bg-white text-slate-700 border-slate-300 hover:bg-slate-100 cursor-pointer';
                    btn.textContent = tec;
                    btn.dataset.tec = tec;
                    btn.addEventListener('click', () => {
                        const actuales = inputResp.value.split('/').map(s => s.trim().toUpperCase()).filter(Boolean);
                        let nuevos = [];
                        if (actuales.includes(tec)) {
                            nuevos = actuales.filter(t => t !== tec);
                        } else {
                            nuevos = [...actuales, tec];
                        }
                        inputResp.value = nuevos.join(' / ');
                        this.actualizarEstiloTecPills();
                    });
                    containerPills.appendChild(btn);
                });
            }

            if (inputResp && !inputResp.dataset.bound) {
                inputResp.dataset.bound = 'true';
                inputResp.addEventListener('input', () => this.actualizarEstiloTecPills());
            }
        }

        actualizarEstiloTecPills() {
            const inputResp = this.dom.formResponsable;
            if (!inputResp) return;
            const seleccionados = inputResp.value.split('/').map(s => s.trim().toUpperCase()).filter(Boolean);
            document.querySelectorAll('.btn-tec-pill').forEach(btn => {
                const tec = btn.dataset.tec;
                if (seleccionados.includes(tec)) {
                    btn.className = 'btn-tec-pill px-2.5 py-1 rounded-lg border text-[11px] font-bold uppercase transition bg-blue-600 text-white border-blue-600 shadow-xs cursor-pointer';
                } else {
                    btn.className = 'btn-tec-pill px-2.5 py-1 rounded-lg border text-[11px] font-bold uppercase transition bg-white text-slate-700 border-slate-300 hover:bg-slate-100 cursor-pointer';
                }
            });
        }

        // =====================================================================
        // HELPERS DE FECHA (Formato DD/MM/AAAA)
        // =====================================================================
        normalizarFechaISO(f) {
            if (!f) return null;
            if (typeof f !== 'string') {
                try { f = f.toISOString().split('T')[0]; } catch (e) { return null; }
            }
            f = f.trim();
            if (/^\d{4}-\d{2}-\d{2}/.test(f)) {
                return f.substring(0, 10);
            }
            const ddmmyyyy = f.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
            if (ddmmyyyy) {
                return `${ddmmyyyy[3]}-${ddmmyyyy[2].padStart(2, '0')}-${ddmmyyyy[1].padStart(2, '0')}`;
            }
            const ddmmyy = f.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2})$/);
            if (ddmmyy) {
                return `20${ddmmyy[3]}-${ddmmyy[2].padStart(2, '0')}-${ddmmyy[1].padStart(2, '0')}`;
            }
            const ddmm = f.match(/^(\d{1,2})\/(\d{1,2})$/);
            if (ddmm) {
                return `${new Date().getFullYear()}-${ddmm[2].padStart(2, '0')}-${ddmm[1].padStart(2, '0')}`;
            }
            return null;
        }

        parseFechaADate(f) {
            const iso = this.normalizarFechaISO(f);
            if (!iso) return null;
            const [y, m, d] = iso.split('-').map(Number);
            return new Date(y, m - 1, d, 12, 0, 0);
        }

        formatearFecha(f) {
            if (!f) return '-';
            const iso = this.normalizarFechaISO(f);
            if (iso) {
                const [y, m, d] = iso.split('-');
                return `${d}/${m}/${y}`;
            }
            return f;
        }

        fechaCorta(f) {
            return this.formatearFecha(f);
        }

        formatearAlertaFecha(fe) {
            if (!fe) return '';
            try {
                const hoy = new Date();
                hoy.setHours(0, 0, 0, 0);
                const iso = this.normalizarFechaISO(fe);
                if (!iso) return '';
                const [y, m, d] = iso.split('-').map(Number);
                if (!y || !m || !d) return '';
                const diff = Math.round((new Date(y, m - 1, d) - hoy) / 86400000);
                if (diff < 0) return `<span class="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-red-600 text-white animate-pulse">VENCIDO</span>`;
                if (diff === 0) return `<span class="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-500 text-white">¡HOY!</span>`;
                if (diff <= 2) return `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700">En ${diff}d</span>`;
            } catch (e) { }
            return '';
        }

        generarOptionsEstado(actual) {
            return Object.keys(ESTADOS_PRODUCCION).map(k => {
                return `<option value="${k}" ${k === actual ? 'selected' : ''}>${ESTADOS_PRODUCCION[k].label}</option>`;
            }).join('');
        }

        getDespachoColor(e) {
            if (e === 'entregado') return 'text-green-700';
            if (e === 'entregado_incompleto') return 'text-purple-700';
            if (e === 'en_ruta') return 'text-amber-700';
            return 'text-slate-400';
        }

        escape(s) {
            if (!s) return '';
            return String(s)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#039;');
        }

        toast(msg) {
            const el = document.createElement('div');
            el.className = 'fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2 fade-in';
            el.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span> ${msg}`;
            document.body.appendChild(el);
            setTimeout(() => {
                el.style.opacity = '0';
                el.style.transition = 'opacity 0.3s ease';
                setTimeout(() => el.remove(), 300);
            }, 3000);
        }
    }

    // Inicializar al cargar el documento
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { window.villaApp = new App(); });
    } else {
        window.villaApp = new App();
    }
})();
