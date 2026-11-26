# 🖨️ PRINT-EDWORLD | Sistema de Control de Producción, Facturación y Despacho

Aplicación web profesional para la imprenta **PRINT-EDWORLD**, optimizada para teléfonos móviles y computadoras. Permite llevar el control completo de órdenes de trabajo, seguimiento de producción, cobranzas y despachos con sincronización en tiempo real en Supabase.

---

## ⚡ Conexión a Supabase (Ya preconfigurada)

La aplicación ya está configurada con las credenciales de tu proyecto en Supabase:
- **Project URL:** `https://uzuxkyicvnqreoykxljs.supabase.co`
- **Anon Key:** `sb_publishable_O2z537KFHbpm6qLy-ctO3g_sQcJePrH`

---

## 📄 Código SQL para Supabase (SQL Editor)

Para que tu base de datos en Supabase cree automáticamente las tablas, columnas, políticas de seguridad (RLS), tiempo real y almacenamiento de fotos, sigue estos 3 pasos:

1. Entra a tu proyecto en **[Supabase](https://supabase.com)**.
2. En el menú de la izquierda, haz clic en el ícono **SQL Editor** (o pulsa `New Query`).
3. Copia y pega el siguiente script completo y haz clic en el botón verde **RUN**:

```sql
-- ==============================================================================
-- SCHEMA SUPABASE: SISTEMA DE CONTROL DE TRABAJOS - PRINT-EDWORLD
-- ==============================================================================

-- 1. Habilitar extensión para UUIDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Tabla de Usuarios y Contraseñas
CREATE TABLE IF NOT EXISTS public.usuarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) UNIQUE NOT NULL,      -- ID en minúsculas (ej: hugo, fabiola, jair, vanesa, etc.)
    password VARCHAR(255) NOT NULL,            -- Contraseña (puedes cambiarla cuando quieras)
    nombre_completo VARCHAR(100) NOT NULL,     -- Nombre mostrado en la app
    rol VARCHAR(50) NOT NULL DEFAULT 'vendedor',-- 'admin', 'vendedor', 'produccion'
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insertar cuentas iniciales de PRINT-EDWORLD
INSERT INTO public.usuarios (username, password, nombre_completo, rol)
VALUES 
    -- Administradores (Producción y Ventas)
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

-- 6. Trigger para actualización automática de updated_at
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

-- 7. Publicación Realtime para sincronización en vivo
ALTER PUBLICATION supabase_realtime ADD TABLE public.trabajos;
ALTER PUBLICATION supabase_realtime ADD TABLE public.usuarios;

-- 8. Políticas de Seguridad (RLS)
ALTER TABLE public.trabajos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.config_personal ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Permitir todo para trabajos anon" ON public.trabajos;
CREATE POLICY "Permitir todo para trabajos anon" ON public.trabajos
    FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Permitir lectura y login de usuarios anon" ON public.usuarios;
CREATE POLICY "Permitir lectura y login de usuarios anon" ON public.usuarios
    FOR SELECT USING (activo = true);

DROP POLICY IF EXISTS "Permitir actualizacion usuarios anon" ON public.usuarios;
CREATE POLICY "Permitir actualizacion usuarios anon" ON public.usuarios
    FOR UPDATE USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Permitir insercion usuarios anon" ON public.usuarios;
CREATE POLICY "Permitir insercion usuarios anon" ON public.usuarios
    FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Permitir todo para config anon" ON public.config_personal;
CREATE POLICY "Permitir todo para config anon" ON public.config_personal
    FOR ALL USING (true) WITH CHECK (true);

-- 9. Bucket para fotos de trabajos terminados y guías firmadas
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
```

---

## 👥 Cuentas de Acceso (ID y Contraseña)

| ID / Usuario | Contraseña Inicial | Nombre Completo | Roles y Funciones |
|---|---|---|---|
| **`hugo`** | `123456` | Hugo | **Administrador / Producción / Ventas** |
| **`fabiola`** | `123456` | Fabiola | **Administrador / Producción / Ventas** |
| **`jair`** | `123456` | Jair | **Administrador / Producción / Ventas** |
| **`admin`** | `admin123` | Administrador General | **Control Total** |
| **`vanesa`** | `123456` | Vanesa | Ventas / Vendedor |
| **`karla`** | `123456` | Karla | Ventas / Vendedor |
| **`jesus`** | `123456` | Jesús | Ventas / Vendedor |
| **`carlos`** | `123456` | Carlos | Producción / Taller |
| **`gianpiere`** | `123456` | Gianpiere | Producción / Taller |
| **`javier`** | `123456` | Javier | Producción / Taller |
| **`yanet`** | `123456` | Yanet | Producción / Taller |
| **`angheli`** | `123456` | Angheli | Producción / Taller |

*(Puedes cambiar las contraseñas en cualquier momento directamente en la tabla `usuarios` de Supabase).*

---

## 📋 Listas y Reglas del Formulario

- **Vendedores:** `VANESA`, `KARLA`, `JESUS`, `HUGO`, `FABIOLA`, `JAIR`.
- **Producción:** Botones de selección rápida para `CARLOS`, `GIANPIERE`, `JAVIER`, `YANET`, `ANGHELI`, `HUGO`, `FABIOLA`, `JAIR` (permite marcar varios a la vez para trabajos compartidos, ej. `CARLOS / GIANPIERE`).
- **Despacho y Entrega:**
  - `Despachado por / Chofer`: Texto libre (ej. *Jair, Chofer Alex, Agencia Flores, Movilidad propia*).
  - `Entregado a / Recibido por`: Texto libre (ej. *Ing. Marcos, Recepción Jesús María, Vigilancia*).
  - `Estado de Entrega`: Selector de estado (*Por Despachar*, *En Ruta*, *ENTREGADO*, *ENTREGADO INCOMPLETO*).

---

## 🌐 Cómo usar y publicar

- **Local:** Abre directamente el archivo **`index.html`** con doble clic en cualquier navegador.
- **En la Web (para celulares fuera del taller):** Arrastra esta carpeta a **[Netlify Drop](https://app.netlify.com/drop)** o súbela a **Vercel** para obtener un link `https://...` accesible desde cualquier parte.
