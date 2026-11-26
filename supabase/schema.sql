-- ==============================================================================
-- SCHEMA SUPABASE: SISTEMA DE CONTROL DE TRABAJOS - PRINT-EDWORLD
-- ==============================================================================
-- Copia y pega este script completo en el SQL Editor de tu proyecto Supabase y pulsa RUN.
-- Proyecto: https://uzuxkyicvnqreoykxljs.supabase.co

-- 1. Habilitar extensión para UUIDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Tabla de Usuarios y Contraseñas (Acceso de personal)
CREATE TABLE IF NOT EXISTS public.usuarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) UNIQUE NOT NULL,      -- ID en minúsculas (ej: hugo, fabiola, jair, vanesa, etc.)
    password VARCHAR(255) NOT NULL,            -- Contraseña (puedes cambiarla cuando quieras)
    nombre_completo VARCHAR(100) NOT NULL,     -- Nombre mostrado en la app
    rol VARCHAR(50) NOT NULL DEFAULT 'vendedor',-- 'admin', 'vendedor', 'produccion'
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insertar cuentas oficiales iniciales (clave por defecto: 123456 / admin123)
INSERT INTO public.usuarios (username, password, nombre_completo, rol)
VALUES 
    -- Administradores & Producción / Ventas
    ('hugo', '123456', 'Hugo', 'admin'),
    ('fabiola', '123456', 'Fabiola', 'admin'),
    ('jair', '123456', 'Jair', 'admin'),
    ('admin', 'admin123', 'Administrador General', 'admin'),
    
    -- Vendedores
    ('vanesa', '123456', 'Vanesa', 'vendedor'),
    ('karla', '123456', 'Karla', 'vendedor'),
    ('jesus', '123456', 'Jesús', 'vendedor'),
    
    -- Técnicos de Producción
    ('carlos', '123456', 'Carlos', 'produccion'),
    ('gianpiere', '123456', 'Gianpiere', 'produccion'),
    ('javier', '123456', 'Javier', 'produccion'),
    ('yanet', '123456', 'Yanet', 'produccion'),
    ('angheli', '123456', 'Angheli', 'produccion')
ON CONFLICT (username) DO NOTHING;

-- 3. Tabla principal de Trabajos / Pedidos
CREATE TABLE IF NOT EXISTS public.trabajos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    fecha DATE NOT NULL DEFAULT CURRENT_DATE,
    vendedor VARCHAR(100) NOT NULL,
    cliente VARCHAR(255) NOT NULL,
    factura VARCHAR(50) DEFAULT '',
    facturacion_estado VARCHAR(50) DEFAULT 'al_dia' CHECK (facturacion_estado IN ('al_dia', 'pendiente_facturar', 'caja_chica')),
    nro_guia VARCHAR(100) DEFAULT '',
    fecha_entrega DATE,
    fecha_entrega_texto VARCHAR(50),
    servicio TEXT NOT NULL,
    direccion TEXT DEFAULT '',
    responsable VARCHAR(255) DEFAULT '',
    estado_produccion VARCHAR(50) NOT NULL DEFAULT 'en_produccion' 
        CHECK (estado_produccion IN ('pendiente', 'diseno_metrado', 'en_produccion', 'tercerizado', 'stand_by', 'terminado', 'cancelado')),
    despacho_responsable VARCHAR(150) DEFAULT '',
    entrega_recibido_por VARCHAR(150) DEFAULT '',
    despacho_estado VARCHAR(50) DEFAULT 'pendiente' 
        CHECK (despacho_estado IN ('pendiente', 'en_ruta', 'entregado', 'entregado_incompleto')),
    observacion TEXT DEFAULT '',
    archivos_fotos JSONB DEFAULT '[]'::jsonb,
    creado_por VARCHAR(100) DEFAULT 'Sistema',
    modificado_por VARCHAR(100) DEFAULT 'Sistema',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Tabla de Configuración de Personal
CREATE TABLE IF NOT EXISTS public.config_personal (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tipo VARCHAR(50) NOT NULL CHECK (tipo IN ('vendedor', 'tecnico', 'despacho')),
    nombre VARCHAR(100) NOT NULL,
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Índices de rendimiento
CREATE INDEX IF NOT EXISTS idx_trabajos_fecha ON public.trabajos(fecha DESC);
CREATE INDEX IF NOT EXISTS idx_trabajos_cliente ON public.trabajos(cliente);
CREATE INDEX IF NOT EXISTS idx_trabajos_estado ON public.trabajos(estado_produccion);
CREATE INDEX IF NOT EXISTS idx_usuarios_username ON public.usuarios(username);

-- 6. Trigger para actualización de fecha automática
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_update_trabajos_timestamp ON public.trabajos;
CREATE TRIGGER trigger_update_trabajos_timestamp
BEFORE UPDATE ON public.trabajos
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- 7. Publicación Realtime para sincronización instantánea
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND tablename = 'trabajos') THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.trabajos;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND tablename = 'usuarios') THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.usuarios;
    END IF;
EXCEPTION WHEN OTHERS THEN NULL;
END $$;

-- 8. Conceder permisos de acceso a las tablas para los roles de Supabase (anon y authenticated)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO anon, authenticated;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON ROUTINES TO anon, authenticated;

-- 9. Políticas de Seguridad (RLS) - Permisos explícitos de lectura, inserción, actualización y borrado
ALTER TABLE public.trabajos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.config_personal ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Permitir todo para trabajos anon" ON public.trabajos;
DROP POLICY IF EXISTS "Permitir select trabajos anon" ON public.trabajos;
DROP POLICY IF EXISTS "Permitir insert trabajos anon" ON public.trabajos;
DROP POLICY IF EXISTS "Permitir update trabajos anon" ON public.trabajos;
DROP POLICY IF EXISTS "Permitir delete trabajos anon" ON public.trabajos;

CREATE POLICY "Permitir select trabajos anon" ON public.trabajos FOR SELECT USING (true);
CREATE POLICY "Permitir insert trabajos anon" ON public.trabajos FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir update trabajos anon" ON public.trabajos FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Permitir delete trabajos anon" ON public.trabajos FOR DELETE USING (true);

DROP POLICY IF EXISTS "Permitir todo para usuarios anon" ON public.usuarios;
CREATE POLICY "Permitir todo para usuarios anon" ON public.usuarios
    FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Permitir todo para config anon" ON public.config_personal;
CREATE POLICY "Permitir todo para config anon" ON public.config_personal
    FOR ALL USING (true) WITH CHECK (true);

-- 10. Bucket de almacenamiento para fotos de trabajos y guías firmadas
INSERT INTO storage.buckets (id, name, public) 
VALUES ('fotos-trabajos', 'fotos-trabajos', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Fotos acceso publico lecturas" ON storage.objects;
CREATE POLICY "Fotos acceso publico lecturas" ON storage.objects
    FOR SELECT USING (bucket_id = 'fotos-trabajos');

DROP POLICY IF EXISTS "Fotos acceso publico subida" ON storage.objects;
CREATE POLICY "Fotos acceso publico subida" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'fotos-trabajos');

DROP POLICY IF EXISTS "Fotos acceso publico borrado" ON storage.objects;
CREATE POLICY "Fotos acceso publico borrado" ON storage.objects
    FOR DELETE USING (bucket_id = 'fotos-trabajos');
