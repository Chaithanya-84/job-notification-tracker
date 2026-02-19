"""
Simple HTTP server for SPA - serves index.html for client-side routes.
Use this instead of python -m http.server to support routes like /jt/07-test
"""

import http.server
import socketserver
import os

# Run from script directory
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
os.chdir(SCRIPT_DIR)

PORT = 3000


class SPAHandler(http.server.SimpleHTTPRequestHandler):
    """Serve index.html for client-side routes that don't match real files."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=SCRIPT_DIR, **kwargs)

    def do_GET(self):
        path = self.path.split('?')[0]
        # Root or index - serve normally
        if path in ('/', '/index.html', ''):
            return http.server.SimpleHTTPRequestHandler.do_GET(self)
        # Static files (have extension like .js, .css, .html)
        if '.' in path.split('/')[-1]:
            return http.server.SimpleHTTPRequestHandler.do_GET(self)
        # Client-side routes: /dashboard, /jt/07-test, /saved, etc. - serve index.html
        self.path = '/index.html'
        return http.server.SimpleHTTPRequestHandler.do_GET(self)


with socketserver.TCPServer(("", PORT), SPAHandler) as httpd:
    print(f"Server running at http://localhost:{PORT}/")
    print(f"If port in use, edit server.py to change PORT (e.g. 3001, 8888)")
    print("Client-side routes (e.g. /jt/07-test, /dashboard) will work when pasted in browser.")
    print("Press Ctrl+C to stop.")
    httpd.serve_forever()
