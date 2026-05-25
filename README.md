# VehControl - Sistema de Registro de Vehículos

Aplicación web para registrar, editar, ver y eliminar vehículos con autenticación segura usando Supabase.

## 🚀 Características

- ✅ Autenticación de usuarios con correo y contraseña
- ✅ Registro de vehículos con datos completos (marca, modelo, año, cilindrada, matrícula, etc.)
- ✅ Validación de matrículas únicas (no puede haber dos vehículos con la misma placa)
- ✅ Edición de vehículos registrados
- ✅ Eliminación de vehículos con confirmación
- ✅ Vista de cards expandibles con todos los detalles
- ✅ Integración con NHTSA API para obtener marcas y modelos reales
- ✅ Interfaz responsiva y moderna

## 📋 Requisitos Previos

- Node.js 18+ instalado
- npm o yarn
- Una cuenta en [Supabase](https://supabase.com) (gratuita)
- Git (para clonar el repositorio)

## 🔧 Instalación y Configuración

### 1. Clonar el Repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd VehControl
```

### 2. Instalar Dependencias

Instala todas las dependencias del proyecto con npm:

```bash
npm install
```

### 3. Configurar Supabase

#### 3.1 Crear un Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Inicia sesión o crea una cuenta
3. Haz clic en "New Project"
4. Completa los datos:
   - **Name**: VehControl (o el nombre que prefieras)
   - **Database Password**: Guarda una contraseña segura
   - **Region**: Elige la región más cercana a ti
5. Espera a que se cree el proyecto (2-3 minutos)

#### 3.2 Obtener las Credenciales

1. En el dashboard de tu proyecto Supabase
2. Ve a **Settings** → **API**
3. Copia:
   - **Project URL**: Será tu `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key**: Será tu `NEXT_PUBLIC_SUPABASE_ANON_KEY`

#### 3.3 Crear la Tabla de Vehículos

1. En Supabase, ve a **SQL Editor**
2. Haz clic en "New Query"
3. Copia y ejecuta el siguiente SQL:

```sql
-- Crear tabla vehiculos
CREATE TABLE vehiculos (
  id BIGSERIAL PRIMARY KEY,
  usuario_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  marca TEXT NOT NULL,
  modelo TEXT NOT NULL,
  anio INTEGER NOT NULL,
  cilindrada INTEGER NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('0km', 'usado')),
  kilometraje INTEGER,
  matricula TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT unique_matricula UNIQUE(matricula)
);

-- Habilitar RLS (Row Level Security)
ALTER TABLE vehiculos ENABLE ROW LEVEL SECURITY;

-- Política: Los usuarios solo ven sus propios vehículos
CREATE POLICY "Usuarios ven solo sus vehículos"
  ON vehiculos FOR SELECT
  USING (auth.uid() = usuario_id);

-- Política: Los usuarios solo pueden insertar sus propios vehículos
CREATE POLICY "Usuarios pueden insertar sus vehículos"
  ON vehiculos FOR INSERT
  WITH CHECK (auth.uid() = usuario_id);

-- Política: Los usuarios solo pueden actualizar sus propios vehículos
CREATE POLICY "Usuarios pueden actualizar sus vehículos"
  ON vehiculos FOR UPDATE
  USING (auth.uid() = usuario_id)
  WITH CHECK (auth.uid() = usuario_id);

-- Política: Los usuarios solo pueden eliminar sus propios vehículos
CREATE POLICY "Usuarios pueden eliminar sus vehículos"
  ON vehiculos FOR DELETE
  USING (auth.uid() = usuario_id);
```

4. Haz clic en "Run" y verifica que no haya errores

#### 3.4 Habilitar Autenticación por Email

1. En Supabase, ve a **Authentication** → **Providers**
2. Verifica que **Email** esté habilitado (debería estarlo por defecto)
3. Ve a **Email Templates** y revisa que estén configuradas

### 4. Crear el Archivo `.env.local`

En la raíz del proyecto, crea un archivo llamado `.env.local` (sin extensión):

```bash
touch .env.local
```

O en Windows (PowerShell):

```powershell
New-Item -Path ".env.local" -ItemType File
```

Luego, abre el archivo y añade:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Reemplaza:
- `xxxxxxxxxxxx.supabase.co` con tu **Project URL** de Supabase
- `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` con tu **anon public key** de Supabase

**⚠️ IMPORTANTE**: No subas este archivo a GitHub. El `.gitignore` ya lo ignora, pero verifica que esté en la lista.

### 5. Ejecutar el Proyecto

Inicia el servidor de desarrollo:

```bash
npm run dev
```

El proyecto estará disponible en:
```
http://localhost:3000
```

## 📱 Uso de la Aplicación

### 1. Registrarse

1. Ve a `http://localhost:3000`
2. Haz clic en "Registrarse"
3. Ingresa tu correo y contraseña
4. Haz clic en "Crear Cuenta"
5. Serás redirigido al Dashboard

### 2. Registrar un Vehículo

1. Haz clic en el botón **"+ Registrar Vehículo"**
2. Completa el formulario:
   - **Marca**: Selecciona de la lista (NISSAN, AUDI, Toyota, etc.)
   - **Modelo**: Se carga automáticamente según la marca
   - **Año**: Se carga automáticamente según el modelo
   - **Cilindrada**: Ingresa la cilindrada en cc (ej: 1600, 2500)
   - **Matrícula**: Placa del vehículo en formato (ej: ABC-123, 123DEF)
   - **Tipo**: Selecciona "0km" (nuevo) o "Usado"
   - **Kilometraje**: Si seleccionas "Usado", ingresa los km actuales
3. Haz clic en **"Guardar"**

### 3. Ver Detalles de un Vehículo

1. En el Dashboard, haz clic en una tarjeta de vehículo
2. La tarjeta se expandirá mostrando todos los detalles
3. Verás botones **"Editar"** y **"Eliminar"**

### 4. Editar un Vehículo

1. En una tarjeta expandida, haz clic en **"Editar"**
2. Modifica los datos deseados
3. Haz clic en **"Actualizar"**

### 5. Eliminar un Vehículo

1. En una tarjeta expandida, haz clic en **"Eliminar"**
2. Confirma la eliminación en el diálogo
3. El vehículo será eliminado permanentemente

### 6. Cerrar Sesión

1. Haz clic en el botón **"Cerrar Sesión"** en la esquina superior derecha
2. Serás redirigido a la página de login

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── page.tsx              # Página de login
│   ├── dashboard/
│   │   └── page.tsx          # Dashboard principal
│   ├── api/
│   │   └── vehiculos/
│   │       ├── marcas/
│   │       ├── modelos/
│   │       └── anos/
│   └── layout.tsx
├── controllers/
│   ├── AuthController.ts     # Lógica de autenticación
│   └── VehiculoController.ts # Lógica de vehículos
├── models/
│   ├── Vehiculo.ts           # Clase abstracta
│   ├── VehiculoAgencia.ts    # Vehículos nuevos
│   ├── VehiculoUsado.ts      # Vehículos usados
│   └── VehiculoFactory.ts    # Factory pattern
├── views/
│   ├── LoginView.tsx         # Vista de login
│   └── DashboardView.tsx     # Vista del dashboard
└── utils/
    └── supabase/
        └── client.ts         # Cliente Supabase
```

## 🛠️ Scripts Disponibles

```bash
# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Iniciar servidor de producción
npm start

# Ejecutar linter
npm run lint
```

## 🐛 Solución de Problemas

### Error: "NEXT_PUBLIC_SUPABASE_URL is not defined"
- Verifica que el archivo `.env.local` exista en la raíz del proyecto
- Asegúrate de que contiene las variables correctas
- Reinicia el servidor de desarrollo (`npm run dev`)

### Error: "Matrícula ya está registrada"
- Cada vehículo debe tener una matrícula única
- Si intentas registrar un vehículo con una placa que ya existe, recibirás este error
- Verifica que la matrícula sea diferente

### El formulario no carga marcas o modelos
- Verifica tu conexión a internet
- Comprueba que la NHTSA API esté disponible
- Reinicia el servidor

### No puedo iniciar sesión
- Verifica que Supabase esté funcionando (ve a tu dashboard)
- Asegúrate de haber confirmado tu email (revisa tu bandeja de entrada)
- Verifica que las credenciales sean correctas

## 🔐 Variables de Entorno

El proyecto utiliza las siguientes variables de entorno (en `.env.local`):

| Variable | Descripción |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL de tu proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave pública de Supabase |

**Nota**: Las variables con prefijo `NEXT_PUBLIC_` son expuestas al cliente. Las otras son solo servidor.

## 📚 API Usadas

- **NHTSA VPIC API**: Para obtener marcas, modelos y años de vehículos reales
- **Supabase Auth**: Para autenticación de usuarios
- **Supabase Database**: Para almacenar datos de vehículos

## 📄 Licencia

Este proyecto está disponible bajo licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Haz un fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📧 Soporte

Si tienes preguntas o problemas, contacta al equipo de desarrollo.

---

**¡Gracias por usar VehControl!** 🚗
