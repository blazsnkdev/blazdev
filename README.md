# Camilo Blas · Portfolio v2

Portafolio de una sola página construido con Angular 20, TypeScript y CSS. Incluye modo claro/oscuro persistente, enlaces de contacto, navegación por secciones, menú móvil, animaciones de entrada, tarjetas de proyectos expandibles y diseño responsive. No requiere base de datos ni backend.

## Ejecutar localmente

Requiere Node.js 22.12+ (preferentemente Node 22 o 24 LTS) y npm.

```bash
npm ci
npm start
```

Abrir http://localhost:4200. Para generar la versión de producción:

```bash
npm run build
```

La salida es `dist/portfolio-camilo/browser`.

## Personalización

- `src/app/portfolio.data.ts`: nombre, datos personales, contacto, tecnologías, proyectos, hobbies.
- `src/app/app.component.html`: textos adicionales, perfil futbolístico, secciones y estructura.
- `src/app/app.component.css`: diseño visual, tema, animaciones.
- `public/images/`: logos suministrados por Camilo.
- La imagen del avatar original se muestra mediante CSS a partir de la captura del sitio anterior, ya que no se adjuntó el JPG original. Para usar tu archivo real, colócalo en `public/images/mi-foto.jpg` y reemplaza la regla `.avatar` por `background-image:url('/images/mi-foto.jpg'); background-size:cover; background-position:center;`.
- El enlace de Charatec está incluido. Charatec – Gestión, Tendal y Baúl de Aitana no tienen enlaces públicos configurados. Editar el campo `url` cuando quieras publicar enlaces. Verificar las descripciones, tecnologías y contactos antes de publicar.
- No se ha supuesto tu edad actual ni tus datos de F1 no indicados. Los emblemas de equipos son monogramas decorativos; puedes sustituirlos por sus logos si lo deseas.

## Migrar tu repositorio React existente a Angular

1. En tu computadora de casa, abre el repositorio Git original. Confirma que tu trabajo anterior esté guardado y sin cambios pendientes con `git status`.
2. Actualiza la rama de producción si se llama main: `git switch main` y `git pull --ff-only`.
3. Conserva una versión anterior: `git branch respaldo-react` y `git push -u origin respaldo-react`.
4. Crea una rama nueva: `git switch -c portfolio-angular`.
5. En esa rama elimina los archivos exclusivos de React (por ejemplo, src, public, package.json, lockfile anterior, configuración Vite o CRA) antes de copiar los archivos de este ZIP en la raíz del repositorio. NO elimines la carpeta .git ni los archivos de CI/configuración que sigan siendo necesarios. Respalda recursos que quieras conservar. No copies la carpeta contenedora como subdirectorio salvo que configures Vercel para ello.
6. Ejecuta `npm ci`, `npm start`, revisa el sitio y ejecuta `npm run build`.
7. Ejecuta `git add -A`, revisa `git diff --cached --stat`, luego `git commit -m "Migra portafolio a Angular"` y `git push -u origin portfolio-angular`.
8. Comprueba el despliegue Preview de esa rama en el mismo proyecto Vercel si la integración Git está habilitada. El archivo vercel.json especifica Angular, npm run build y dist/portfolio-camilo/browser. Comprueba que Root Directory sea la raíz del repositorio.
9. Cuando estés conforme, fusiona la rama a la rama de producción (normalmente main) mediante un Pull Request. Tu dominio puede mantenerse si conservas el mismo proyecto de Vercel y su configuración de dominio.

Si Vercel tenía una configuración manual específica de React, revisa los ajustes de Framework Preset, Build Command, Output Directory y Node.js. No es necesario crear otro repositorio.
