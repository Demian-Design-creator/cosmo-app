import functools
import os
from http.server import HTTPServer, SimpleHTTPRequestHandler

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Handler = functools.partial(SimpleHTTPRequestHandler, directory=ROOT)
HTTPServer(("127.0.0.1", 8642), Handler).serve_forever()
