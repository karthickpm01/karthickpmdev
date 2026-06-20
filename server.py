import http.server
import socketserver
import webbrowser
import os
import sys

PORT = 8000
DIRECTORY = "."

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

def run_server():
    socketserver.TCPServer.allow_reuse_address = True
    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            url = f"http://localhost:{PORT}"
            print(f"✅ Server started at {url}")
            print("Press Ctrl+C to stop the server.")
            webbrowser.open(url)
            httpd.serve_forever()
    except OSError as e:
        print(f"❌ Error: Port {PORT} is already in use.")
    except KeyboardInterrupt:
        print("\n🛑 Server stopped.")
        sys.exit(0)

if __name__ == "__main__":
    run_server()
