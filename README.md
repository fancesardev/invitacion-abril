# Invitación 15 Años - Abril Coronel

Página de invitación interactiva con temática Rapunzel/Tangled, optimizada para celular.

## Cómo publicarla en Vercel (gratis) - Paso a paso

### Paso 1: Crear cuenta en GitHub

1. Andá a https://github.com/signup
2. Completá usuario, email y contraseña
3. Verificá el email (te llega un código)
4. En el plan, elegí "Free" (gratis)

### Paso 2: Subir el proyecto a GitHub

1. Ingresá a https://github.com/new
2. En "Repository name" escribí: `invitacion-abril`
3. Elegí "Private" (solo vos lo ves) o "Public" (todos lo ven)
4. Marcá la casilla "Add a README file"
5. Hacé clic en "Create repository"
6. Una vez creado, andá a la pestaña "Add file" → "Upload files"
7. Arrastrá TODOS los archivos que estaban dentro del ZIP (excepto node_modules)
8. Al final, hacé clic en "Commit changes"

### Paso 3: Crear cuenta en Vercel

1. Andá a https://vercel.com/signup
2. Hacé clic en "Continue with GitHub" (usá la misma cuenta de GitHub)
3. Autorizá a Vercel a acceder a tu GitHub

### Paso 4: Importar el proyecto

1. En el dashboard de Vercel, hacé clic en "Add New..." → "Project"
2. Verás tu repositorio `invitacion-abril` en la lista
3. Hacé clic en "Import" al lado del repositorio
4. NO toques ninguna configuración, dejá todo como está
5. Hacé clic en "Deploy"
6. Esperá 2-3 minutos a que termine de construirse

### Paso 5: Crear la base de datos (Vercel Postgres)

1. Una vez deployado, en la página de tu proyecto en Vercel, andá a la pestaña "Storage"
2. Hacé clic en "Create Database"
3. Elegí "Postgres" (Neon)
4. Nombre: `invitacion-db` (o el que quieras)
5. Región: dejá la que viene por defecto
6. Hacé clic en "Create"
7. Una vez creada, hacé clic en "Connect to Project" (botón arriba a la derecha)
8. Seleccioná tu proyecto y confirmá

### Paso 6: Configurar la variable de entorno

1. Andá a la pestaña "Settings" de tu proyecto en Vercel
2. En el menú lateral, hacé clic en "Environment Variables"
3. Vas a ver que Vercel agregó varias variables automáticamente (POSTGRES_URL, etc.)
4. Hacé clic en "Add New"
5. Key: `DATABASE_URL`
6. Value: copiá el valor de `POSTGRES_URL` que aparece en la lista
7. Environments: marcá "Production", "Preview" y "Development"
8. Hacé clic en "Save"

### Paso 7: Redeploy para aplicar los cambios

1. Andá a la pestaña "Deployments"
2. Hacé clic en los tres puntos "..." del deployment más reciente
3. Elegí "Redeploy"
4. Confirmá con "Redeploy"
5. Esperá a que termine (2-3 minutos)

### Paso 8: ¡Tu página está online!

1. En la pestaña "Deployments", hacé clic en el enlace que aparece arriba
   (algo como `invitacion-abril.vercel.app`)
2. ¡Esa es tu URL pública! Compártela con tus invitados

---

## Cómo ver las confirmaciones de asistencia

### Opción A: Desde la web de Vercel

1. En tu proyecto de Vercel, andá a "Storage"
2. Hacé clic en tu base de datos `invitacion-db`
3. Andá a la pestaña "Query"
4. Ejecutá: `SELECT * FROM "Rsvp" ORDER BY "createdAt" DESC;`
5. Vas a ver todos los que confirmaron

### Opción B: Desde Neon (https://neon.tech)

Si Vercel te llevó a crear la base en Neon:
1. Ingresá a https://console.neon.tech
2. Abrí tu base de datos
3. Andá a "Tables" → vas a ver la tabla `Rsvp` con todas las confirmaciones

---

## Cambios futuros

Si querés cambiar un texto, una fecha o cualquier cosa:

1. Andá a tu repositorio en GitHub
2. Hacé clic en el archivo que querés modificar (por ejemplo `src/app/page.tsx`)
3. Hacé clic en el lápiz (editar)
4. Hacé los cambios y "Commit changes"
5. Vercel se actualiza automáticamente en 2-3 minutos

---

## Archivos importantes

| Archivo | Para qué sirve |
|---|---|
| `src/app/page.tsx` | Textos de la invitación (nombres, fecha, lugar, etc.) |
| `src/components/rapunzel/countdown.tsx` | Fecha del evento para la cuenta regresiva |
| `src/components/rapunzel/rsvp-form.tsx` | Formulario de confirmación |
| `prisma/schema.prisma` | Estructura de la base de datos |
| `.env` | URL de la base de datos (NO lo subas a GitHub) |

---

## Problemas comunes

**"Error: DATABASE_URL not found"**
- Faltó el Paso 6. Tenés que agregar la variable `DATABASE_URL` en Vercel.

**"La página se ve pero el formulario no envía"**
- Verificá que conectaste la base de datos al proyecto (Paso 5).

**"Quiero cambiar la fecha"**
- Editá `src/app/page.tsx` (línea 20: EVENT_DATE) y `src/components/rapunzel/countdown.tsx` (línea 5: TARGET_DATE).
