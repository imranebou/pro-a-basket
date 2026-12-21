#!/usr/bin/env python3
"""Sert le site sur http://localhost:8000 et fournit /api/live (calendrier basketguru, relu au plus toutes les 60 s)."""
import http.server, json, os, time, maj

HERE = os.path.dirname(os.path.abspath(__file__))
cache = {"t": 0, "d": None}


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=HERE, **k)

    def do_GET(s):
        if s.path.split("?")[0] != "/api/live": return super().do_GET()
        try:
            if time.time() - cache["t"] > 60:
                played, fixtures = maj.calendrier()
                cache.update(t=time.time(), d={"played": played, "fixtures": fixtures, "at": time.strftime("%H:%M:%S")})
            body, code = json.dumps(cache["d"]).encode(), 200
        except Exception as e:
            body, code = json.dumps({"error": str(e)}).encode(), 502
        s.send_response(code); s.send_header("Content-Type", "application/json"); s.send_header("Cache-Control", "no-store"); s.end_headers(); s.wfile.write(body)


if __name__ == "__main__":
    import socket, sys
    lan = "--reseau" in sys.argv  # visible par les appareils du même Wi-Fi (téléphone) ; sans option : ce Mac seulement
    ip = socket.gethostbyname(socket.gethostname()) if lan else "127.0.0.1"
    print("Site sur ce Mac : http://localhost:8000")
    if lan: print("Sur le téléphone (même Wi-Fi) : http://%s:8000" % ip)
    http.server.ThreadingHTTPServer(("0.0.0.0" if lan else "127.0.0.1", 8000), H).serve_forever()
