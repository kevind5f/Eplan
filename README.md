# EPlan — Instrucciones de Ejecución

## Prerrequisitos
- Node.js 18+.
- Windows PowerShell o cualquier terminal equivalente.

## Instalación
- Abre una terminal en la carpeta del proyecto.
- Instala dependencias:

```bash
npm install
```

## Levantar el Backend (API)
- En una terminal:

```bash
node server.js
```

- La API quedará escuchando en:
    - http://localhost:3000/

## Levantar el Frontend (Vite)
- En otra terminal (deja la API corriendo):

```bash
npm run dev
```

- Abre en el navegador:
    - http://localhost:5173/

## Credenciales de prueba
- Usuario: `demo@example.com`
- Contraseña: `password`

## Notas
- El frontend está configurado con proxy a la API en `http://localhost:3000` (ver `vite.config.js`).
- Si la sesión no inicia automáticamente, abre la pantalla de Login y usa las credenciales de prueba.
