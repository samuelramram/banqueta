# Última Orden: Banqueta

Survivors roguelite taquero. La app de Android baja sola lo que haya en `web/`.

- `web/`: juego compilado que descarga la app. `lista.txt` trae la versión y el sha256 de cada archivo.
- `juego/`: código fuente. `bal.js` es el bot para medir la dificultad.
- `android/`: código de la app.

Para sacar versión nueva: editar `juego/`, compilar con `android/web.py N` (N mayor que la actual) y subir `web/`.
La firma de la app (`.jks`) nunca se sube aquí.
