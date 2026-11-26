/**
 * DATA & STATE MANAGEMENT LOCAL ENGINE
 * Incluye datos reales iniciales tomados directamente de la hoja de control Excel,
 * catálogo de personal y persistencia en LocalStorage.
 */

// 1. Estados de Producción con sus colores idénticos al Excel
export const ESTADOS_PRODUCCION = {
    terminado: {
        id: 'terminado',
        label: 'TRABAJO TERMINADO',
        color: '#22c55e',
        bgClass: 'bg-green-100 text-green-900 border-green-300',
        rowClass: 'bg-green-500/15 hover:bg-green-500/25 border-l-4 border-l-green-600',
        badgeClass: 'bg-green-600 text-white',
        kanbanHeader: 'bg-green-600 text-white',
        excelFill: 'D9EAD3' // Verde suave
    },
    en_produccion: {
        id: 'en_produccion',
        label: 'EN PRODUCCIÓN / TALLER',
        color: '#3b82f6',
        bgClass: 'bg-blue-100 text-blue-900 border-blue-300',
        rowClass: 'bg-blue-500/10 hover:bg-blue-500/20 border-l-4 border-l-blue-600',
        badgeClass: 'bg-blue-600 text-white',
        kanbanHeader: 'bg-blue-600 text-white',
        excelFill: 'CFE2F3'
    },
    diseno_metrado: {
        id: 'diseno_metrado',
        label: 'DISEÑO PARA METRADO',
        color: '#d946ef',
        bgClass: 'bg-pink-100 text-pink-900 border-pink-300',
        rowClass: 'bg-pink-500/15 hover:bg-pink-500/25 border-l-4 border-l-pink-500',
        badgeClass: 'bg-pink-500 text-white',
        kanbanHeader: 'bg-pink-500 text-white',
        excelFill: 'F4CCCC'
    },
    tercerizado: {
        id: 'tercerizado',
        label: 'TRABAJO TERCERIZADO',
        color: '#06b6d4',
        bgClass: 'bg-cyan-100 text-cyan-900 border-cyan-300',
        rowClass: 'bg-cyan-500/15 hover:bg-cyan-500/25 border-l-4 border-l-cyan-600',
        badgeClass: 'bg-cyan-600 text-white',
        kanbanHeader: 'bg-cyan-600 text-white',
        excelFill: 'D0E0E3'
    },
    stand_by: {
        id: 'stand_by',
        label: 'STAND BY',
        color: '#f97316',
        bgClass: 'bg-orange-100 text-orange-900 border-orange-300',
        rowClass: 'bg-orange-500/15 hover:bg-orange-500/25 border-l-4 border-l-orange-500',
        badgeClass: 'bg-orange-500 text-white',
        kanbanHeader: 'bg-orange-500 text-white',
        excelFill: 'FCE5CD'
    },
    cancelado: {
        id: 'cancelado',
        label: 'TRABAJO CANCELADO',
        color: '#ef4444',
        bgClass: 'bg-red-100 text-red-900 border-red-300',
        rowClass: 'bg-red-500/15 hover:bg-red-500/25 border-l-4 border-l-red-600',
        badgeClass: 'bg-red-600 text-white',
        kanbanHeader: 'bg-red-600 text-white',
        excelFill: 'F8CECC'
    },
    pendiente: {
        id: 'pendiente',
        label: 'PENDIENTE / COLA',
        color: '#6b7280',
        bgClass: 'bg-gray-100 text-gray-900 border-gray-300',
        rowClass: 'bg-gray-50 hover:bg-gray-100 border-l-4 border-l-gray-400',
        badgeClass: 'bg-gray-600 text-white',
        kanbanHeader: 'bg-gray-600 text-white',
        excelFill: 'EFEFEF'
    }
};

// 2. Estados de Facturación y Pago
export const ESTADOS_FACTURACION = {
    al_dia: {
        id: 'al_dia',
        label: 'Al día / Facturado',
        badgeClass: 'bg-gray-100 text-gray-700 border border-gray-300'
    },
    pendiente_facturar: {
        id: 'pendiente_facturar',
        label: 'Pendiente x Facturar',
        badgeClass: 'bg-fuchsia-600 text-white font-bold animate-pulse',
        cellClass: 'bg-fuchsia-500 text-white font-bold'
    },
    caja_chica: {
        id: 'caja_chica',
        label: 'Caja chica / Pend. Pago',
        badgeClass: 'bg-yellow-400 text-yellow-950 font-bold',
        cellClass: 'bg-yellow-300 text-yellow-950 font-bold'
    }
};

// 3. Estados de Despacho
export const ESTADOS_DESPACHO = {
    pendiente: { id: 'pendiente', label: 'Por Despachar', badgeClass: 'bg-gray-100 text-gray-700' },
    en_ruta: { id: 'en_ruta', label: 'En Ruta / Chofer', badgeClass: 'bg-amber-100 text-amber-800 border-amber-300' },
    entregado: { id: 'entregado', label: 'ENTREGADO', badgeClass: 'bg-green-600 text-white font-bold' },
    entregado_incompleto: { id: 'entregado_incompleto', label: 'ENTREGADO INCOMPLETO', badgeClass: 'bg-purple-600 text-white font-bold' }
};

// 4. Personal inicial predeterminado
export const PERSONAL_INICIAL = {
    vendedores: ['VANESA', 'KARLA', 'JESUS', 'HUGO', 'FABIOLA', 'JAIR'],
    tecnicos: ['CARLOS', 'GIANPIERE', 'JAVIER', 'YANET', 'ANGHELI', 'HUGO', 'FABIOLA', 'JAIR']
};

// 5. Datos iniciales basados directamente en la hoja de cálculo del usuario
export const TRABAJOS_INICIALES = [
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
        fecha_entrega: '',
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
    },
    {
        id: 'trabajo-012',
        fecha: '2026-11-20',
        vendedor: 'KARLA',
        cliente: 'CENTRO MÉDICO SANTA BEATRIZ',
        factura: '',
        facturacion_estado: 'caja_chica',
        nro_guia: '',
        fecha_entrega: '2026-11-28',
        servicio: 'DIRECTORIO MÉDICO EN ACRÍLICO 3MM CON SEPARADORES DE ACERO',
        direccion: 'Jr. Manuel Segura 245 - Lince',
        responsable: 'GIAN',
        estado_produccion: 'en_produccion',
        despacho_responsable: 'JAIR',
        despacho_estado: 'pendiente',
        observacion: 'Diseño aprobado, cortando acrílico en láser',
        archivos_fotos: []
    },
    {
        id: 'trabajo-013',
        fecha: '2026-11-22',
        vendedor: 'VANESA',
        cliente: 'EDIFICIO HORIZONTE MIRAFLORES',
        factura: '',
        facturacion_estado: 'al_dia',
        nro_guia: '',
        fecha_entrega: '2026-11-30',
        servicio: 'LEVANTAMIENTO Y METRADO DE SEÑALÉTICA DE SEGURIDAD',
        direccion: 'Malecón de la Reserva 715',
        responsable: 'JAVIER',
        estado_produccion: 'diseno_metrado',
        despacho_responsable: '',
        despacho_estado: 'pendiente',
        observacion: 'Técnico fue a medir el día 23/11',
        archivos_fotos: []
    },
    {
        id: 'trabajo-014',
        fecha: '2026-11-24',
        vendedor: 'KARLA',
        cliente: 'RESTAURANTE EL TABLÓN',
        factura: 'F-6450',
        facturacion_estado: 'al_dia',
        nro_guia: '',
        fecha_entrega: '2026-12-05',
        servicio: 'LETRERO LUMINOSO BACKLIGHT CON CAJA METÁLICA 3.00 X 1.20',
        direccion: 'Av. Javier Prado Este 3200',
        responsable: 'CARLOS',
        estado_produccion: 'stand_by',
        despacho_responsable: '',
        despacho_estado: 'pendiente',
        observacion: 'Stand by: esperando confirmación de permiso municipal por parte del cliente',
        archivos_fotos: []
    }
];

// Helper de persistencia LocalStorage
const STORAGE_KEY_TRABAJOS = 'villa5_trabajos';
const STORAGE_KEY_PERSONAL = 'villa5_personal';
const STORAGE_KEY_USUARIO_ACTUAL = 'villa5_usuario_activo';

export function getLocalTrabajos() {
    const raw = localStorage.getItem(STORAGE_KEY_TRABAJOS);
    if (!raw) {
        localStorage.setItem(STORAGE_KEY_TRABAJOS, JSON.stringify(TRABAJOS_INICIALES));
        return TRABAJOS_INICIALES;
    }
    try {
        return JSON.parse(raw);
    } catch (e) {
        console.error('Error al leer LocalStorage, restaurando iniciales', e);
        return TRABAJOS_INICIALES;
    }
}

export function saveLocalTrabajos(trabajos) {
    localStorage.setItem(STORAGE_KEY_TRABAJOS, JSON.stringify(trabajos));
}

export function getLocalPersonal() {
    const raw = localStorage.getItem(STORAGE_KEY_PERSONAL);
    if (!raw) {
        localStorage.setItem(STORAGE_KEY_PERSONAL, JSON.stringify(PERSONAL_INICIAL));
        return PERSONAL_INICIAL;
    }
    try {
        return JSON.parse(raw);
    } catch (e) {
        return PERSONAL_INICIAL;
    }
}

export function saveLocalPersonal(personal) {
    localStorage.setItem(STORAGE_KEY_PERSONAL, JSON.stringify(personal));
}

export function getUsuarioActivo() {
    return localStorage.getItem(STORAGE_KEY_USUARIO_ACTUAL) || 'VANESA';
}

export function setUsuarioActivo(nombre) {
    localStorage.setItem(STORAGE_KEY_USUARIO_ACTUAL, nombre);
}
