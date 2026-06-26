import os

def application(environ, start_response):
    # La ruta pedida (ej: '/js/profile.js', '/css/style.css', '/profile.html')
    path = environ.get('PATH_INFO', '/')
    base_path = '/var/www/html'

    # --- 1. Mapeo de tipos MIME ---
    types = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'application/javascript',
        '.json': 'application/json',
        '.svg': 'image/svg+xml',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.otf': 'font/otf',
        '.woff': 'font/woff',
        '.woff2': 'font/woff2'
    }

    # --- 2. Lógica de resolución de archivos ---
    # Si path es '/', buscamos index.html
    if path == '/' or path == '/index.py' or path == '' or path == '/index.html':
        file_path = os.path.join(base_path, 'index.html')
    elif path == '/profile.html':
        file_path = os.path.join(base_path, 'profile.html')
    else:
        # Para archivos estáticos, quitamos la primera barra para que join funcione
        file_path = os.path.join(base_path, path.lstrip('/'))

    # --- 3. Servir el archivo si existe ---
    if os.path.exists(file_path) and os.path.isfile(file_path):
        ext = os.path.splitext(file_path)[1].lower()
        content_type = types.get(ext, 'text/plain')
        
        # Corrección crítica: forzar text/html para archivos .html
        if ext == '.html':
            content_type = 'text/html'

        try:
            with open(file_path, 'rb') as f:
                content = f.read()
            start_response('200 OK', [('Content-Type', content_type)])
            return [content]
        except Exception as e:
            start_response('500 Internal Server Error', [('Content-Type', 'text/plain')])
            return [str(e).encode('utf-8')]

    # --- 4. Si no existe, error 404 ---
    start_response('404 Not Found', [('Content-Type', 'text/plain')])
    return [f"Archivo no encontrado: {path}".encode('utf-8')]