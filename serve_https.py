"""Serve a pasta jogo/ em https://localhost:8443.

O login do Facebook só funciona em páginas https. O certificado em .certs/ é
autoassinado e vale só para localhost, então o navegador avisa na primeira vez:
clique em "Avançado" e depois em "Continuar para localhost".
"""
import functools
import http.server
import pathlib
import ssl

ROOT = pathlib.Path(__file__).resolve().parent
PORT = 8443

handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT / "jogo"))
httpd = http.server.ThreadingHTTPServer(("localhost", PORT), handler)
ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
ctx.load_cert_chain(ROOT / ".certs" / "localhost.pem", ROOT / ".certs" / "localhost-key.pem")
httpd.socket = ctx.wrap_socket(httpd.socket, server_side=True)
print(f"Quest em https://localhost:{PORT}", flush=True)
httpd.serve_forever()
