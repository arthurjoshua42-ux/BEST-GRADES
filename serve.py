#!/usr/bin/env python3
import http.server
import socketserver
import os

os.chdir(os.path.dirname(os.path.abspath(__file__)))

PORT = 8000
Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"🎉 Best Grades App running at http://localhost:{PORT}")
    print(f"📱 Admin User Logged In")
    print(f"🔐 Open http://localhost:{PORT} in your browser")
    httpd.serve_forever()
