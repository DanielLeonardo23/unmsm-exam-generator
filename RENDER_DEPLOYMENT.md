# 🚀 Despliegue en Render - Guía Completa

## Opción 1: Despliegue como Sitio Estático (Recomendado - GRATIS)

### Paso 1: Preparar el Repositorio en GitHub

1. **Inicializar Git** (si no lo has hecho):
```bash
cd c:\Users\Usuario\Downloads\unmsm-auditoría-exam-gen
git init
git add .
git commit -m "Initial commit - Exam Generator App"
```

2. **Crear repositorio en GitHub**:
   - Ve a https://github.com/new
   - Nombre: `unmsm-exam-generator` (o el que prefieras)
   - Visibilidad: Público o Privado (ambos funcionan)
   - NO inicialices con README (ya tienes archivos)
   - Click en "Create repository"

3. **Subir código a GitHub**:
```bash
git remote add origin https://github.com/TU_USUARIO/unmsm-exam-generator.git
git branch -M main
git push -u origin main
```

### Paso 2: Desplegar en Render

1. **Ir a Render**: https://render.com
2. **Crear cuenta** o iniciar sesión (puedes usar tu cuenta de GitHub)
3. **Click en "New +"** → **"Static Site"**
4. **Conectar tu repositorio de GitHub**:
   - Autoriza a Render para acceder a tus repositorios
   - Selecciona `unmsm-exam-generator`

5. **Configurar el despliegue**:
   - **Name**: `unmsm-exam-gen` (o el que prefieras)
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

6. **Variables de Entorno** (MUY IMPORTANTE):
   - Click en "Advanced"
   - Click en "Add Environment Variable"
   - **Key**: `VITE_GEMINI_API_KEY`
   - **Value**: [Tu API key de Gemini]
   
   > ⚠️ **IMPORTANTE**: Copia el valor de tu archivo `.env.local`

7. **Click en "Create Static Site"**

8. **Esperar el despliegue** (2-5 minutos)
   - Render construirá tu aplicación automáticamente
   - Te dará una URL como: `https://unmsm-exam-gen.onrender.com`

### Paso 3: Verificar el Despliegue

1. Abre la URL que te dio Render
2. Verifica que la aplicación funcione correctamente
3. Prueba generar un examen para confirmar que la API key funciona

---

## Opción 2: Despliegue con Docker (Web Service)

Si prefieres usar Docker:

1. **Sigue el Paso 1** de arriba (subir a GitHub)

2. **En Render**:
   - Click en "New +" → "Web Service"
   - Conecta tu repositorio
   - **Environment**: `Docker`
   - **Plan**: Free (o el que prefieras)

3. **Configuración**:
   - Render detectará automáticamente tu `Dockerfile`
   - No necesitas configurar build command

4. **Variables de Entorno**:
   - Agrega `VITE_GEMINI_API_KEY` como antes

5. **Deploy**

---

## 🔄 Actualizaciones Automáticas

Una vez configurado:
- Cada vez que hagas `git push` a la rama `main`
- Render automáticamente reconstruirá y desplegará tu app
- ¡Sin intervención manual!

---

## 💡 Consejos

### Dominio Personalizado
- En Render, ve a Settings → Custom Domain
- Agrega tu dominio (si tienes uno)

### HTTPS
- Render proporciona HTTPS automáticamente ✅
- No necesitas configurar nada

### Logs
- Ve a "Logs" en el dashboard de Render
- Puedes ver errores de build o runtime

### Rendimiento
- El plan gratuito es suficiente para proyectos pequeños
- Si necesitas más, puedes actualizar al plan Starter ($7/mes)

---

## 🐛 Solución de Problemas

### Build falla
```bash
# Verifica que el build funcione localmente
npm install
npm run build
```

### La app no carga
- Verifica que `VITE_GEMINI_API_KEY` esté configurada
- Revisa los logs en Render
- Asegúrate de que `Publish Directory` sea `dist`

### Variables de entorno no funcionan
- En Vite, las variables DEBEN empezar con `VITE_`
- Después de cambiar variables, haz un "Manual Deploy" en Render

---

## 📋 Checklist Final

Antes de desplegar, verifica:
- ✅ Código subido a GitHub
- ✅ `.env.local` NO está en el repositorio (está en `.gitignore`)
- ✅ API key de Gemini lista para copiar
- ✅ Cuenta de Render creada
- ✅ Build funciona localmente (`npm run build`)

---

## 🎉 ¡Listo!

Tu aplicación estará disponible en:
`https://TU-APP-NAME.onrender.com`

**Tiempo estimado total**: 10-15 minutos
