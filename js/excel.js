/**
 * EXCEL EXPORT & IMPORT MODULE (SheetJS)
 * Permite descargar la base de datos en formato Excel .xlsx idéntico a la plantilla original
 * y subir archivos Excel existentes para alimentar el sistema.
 */

import { ESTADOS_PRODUCCION, ESTADOS_FACTURACION, ESTADOS_DESPACHO } from './data.js';

export function exportarAExcel(trabajos) {
    if (!window.XLSX) {
        alert('Librería XLSX no cargada aún. Por favor verifica tu conexión a internet.');
        return;
    }

    // Estructurar filas con los mismos nombres de cabecera que el Excel original
    const filas = trabajos.map(t => {
        const prodLabel = ESTADOS_PRODUCCION[t.estado_produccion]?.label || t.estado_produccion || '';
        const factLabel = ESTADOS_FACTURACION[t.facturacion_estado]?.label || t.facturacion_estado || '';
        const despLabel = ESTADOS_DESPACHO[t.despacho_estado]?.label || t.despacho_estado || '';

        return {
            'FECHA': t.fecha || '',
            'VENDEDOR': t.vendedor || '',
            'CLIENTE': t.cliente || '',
            'FACTURA': t.factura || '',
            'ESTADO FACTURACIÓN': factLabel,
            'Nº DE GUIA': t.nro_guia || '',
            'FECHA A ENTREGAR TRABAJO': t.fecha_entrega || t.fecha_entrega_texto || '',
            'SERVICIO': t.servicio || '',
            'DIRECCION': t.direccion || '',
            'RESPONSABLE DEL TRABAJO': t.responsable || '',
            'ESTADO DEL TRABAJO EN PRODUCCIÓN': prodLabel,
            'DESPACHO': t.despacho_responsable || '',
            'ESTADO DESPACHO': despLabel,
            'OBSERVACION': t.observacion || '',
            'ADJUNTOS (CANT.)': (t.archivos_fotos && t.archivos_fotos.length) || 0
        };
    });

    const worksheet = window.XLSX.utils.json_to_sheet(filas);

    // Ajustar ancho de columnas
    worksheet['!cols'] = [
        { wch: 12 }, // FECHA
        { wch: 14 }, // VENDEDOR
        { wch: 32 }, // CLIENTE
        { wch: 12 }, // FACTURA
        { wch: 20 }, // ESTADO FACTURACION
        { wch: 14 }, // GUIA
        { wch: 16 }, // FECHA ENTREGA
        { wch: 45 }, // SERVICIO
        { wch: 35 }, // DIRECCION
        { wch: 22 }, // RESPONSABLE
        { wch: 26 }, // ESTADO PRODUCCION
        { wch: 14 }, // DESPACHO
        { wch: 18 }, // ESTADO DESPACHO
        { wch: 35 }, // OBSERVACION
        { wch: 10 }  // FOTOS
    ];

    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(workbook, worksheet, 'CONTROL DE TRABAJOS');

    const hoy = new Date().toISOString().split('T')[0];
    const nombreArchivo = `Control_Trabajos_Villa5_${hoy}.xlsx`;

    window.XLSX.writeFile(workbook, nombreArchivo);
}

export function importarDesdeExcel(file) {
    return new Promise((resolve, reject) => {
        if (!window.XLSX) {
            reject(new Error('Librería XLSX no disponible.'));
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = window.XLSX.read(data, { type: 'array' });
                const firstSheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[firstSheetName];
                const rawRows = window.XLSX.utils.sheet_to_json(worksheet, { header: 1 });

                if (rawRows.length < 2) {
                    resolve([]);
                    return;
                }

                // Encontrar la fila que contiene las cabeceras (ej. FECHA, VENDEDOR, CLIENTE)
                let headerRowIndex = -1;
                for (let i = 0; i < Math.min(rawRows.length, 10); i++) {
                    const rowText = rawRows[i].join(' ').toUpperCase();
                    if (rowText.includes('CLIENTE') || rowText.includes('SERVICIO') || rowText.includes('VENDEDOR')) {
                        headerRowIndex = i;
                        break;
                    }
                }

                if (headerRowIndex === -1) {
                    headerRowIndex = 0;
                }

                const headers = rawRows[headerRowIndex].map(h => String(h || '').trim().toUpperCase());
                const parsedJobs = [];

                for (let i = headerRowIndex + 1; i < rawRows.length; i++) {
                    const row = rawRows[i];
                    if (!row || row.length === 0 || !row.some(val => val !== null && val !== undefined && String(val).trim() !== '')) {
                        continue;
                    }

                    const getVal = (possibleColNames) => {
                        for (const name of possibleColNames) {
                            const idx = headers.findIndex(h => h.includes(name));
                            if (idx >= 0 && row[idx] !== undefined) {
                                return String(row[idx]).trim();
                            }
                        }
                        return '';
                    };

                    const cliente = getVal(['CLIENTE']);
                    const servicio = getVal(['SERVICIO', 'DESCRIPCION', 'TRABAJO']);
                    if (!cliente && !servicio) continue;

                    // Mapear estado de producción
                    const estadoProdRaw = getVal(['ESTADO DEL TRABAJO', 'ESTADO EN PRODUCCION', 'ESTADO']).toUpperCase();
                    let estado_produccion = 'en_produccion';
                    if (estadoProdRaw.includes('TERMINADO')) estado_produccion = 'terminado';
                    else if (estadoProdRaw.includes('CANCEL')) estado_produccion = 'cancelado';
                    else if (estadoProdRaw.includes('TERCERIZADO') || estadoProdRaw.includes('EXTERNO')) estado_produccion = 'tercerizado';
                    else if (estadoProdRaw.includes('METRADO') || estadoProdRaw.includes('DISEÑO')) estado_produccion = 'diseno_metrado';
                    else if (estadoProdRaw.includes('STAND')) estado_produccion = 'stand_by';
                    else if (estadoProdRaw.includes('PENDIENTE')) estado_produccion = 'pendiente';

                    // Mapear facturación
                    const factEstadoRaw = getVal(['ESTADO FACTURACIÓN', 'PAGO', 'CAJA']).toUpperCase();
                    let facturacion_estado = 'al_dia';
                    if (factEstadoRaw.includes('FACTURAR') || factEstadoRaw.includes('PENDIENTE')) facturacion_estado = 'pendiente_facturar';
                    else if (factEstadoRaw.includes('CAJA CHICA')) facturacion_estado = 'caja_chica';

                    parsedJobs.push({
                        id: 'importado-' + Date.now() + '-' + i,
                        fecha: getVal(['FECHA']) || new Date().toISOString().split('T')[0],
                        vendedor: getVal(['VENDEDOR']) || 'VANESA',
                        cliente: cliente || 'Cliente Importado',
                        factura: getVal(['FACTURA']),
                        facturacion_estado,
                        nro_guia: getVal(['GUIA', 'GUÍA']),
                        fecha_entrega: getVal(['ENTREGAR', 'ENTREGA', 'FECHA A ENTREGAR']),
                        servicio: servicio || 'Servicio General',
                        direccion: getVal(['DIRECCION', 'DIRECCIÓN', 'LUGAR', 'OBRA']),
                        responsable: getVal(['RESPONSABLE']),
                        estado_produccion,
                        despacho_responsable: getVal(['DESPACHO']),
                        despacho_estado: estadoProdRaw.includes('ENTREGADO') ? 'entregado' : 'pendiente',
                        observacion: getVal(['OBSERVACION', 'OBSERVACIÓN', 'NOTAS']),
                        archivos_fotos: []
                    });
                }

                resolve(parsedJobs);
            } catch (err) {
                reject(err);
            }
        };
        reader.onerror = (err) => reject(err);
        reader.readAsArrayBuffer(file);
    });
}
