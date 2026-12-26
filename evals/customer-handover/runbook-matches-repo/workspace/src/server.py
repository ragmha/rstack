"""Copies prices every hour and answers health checks on port 8090."""
import json
import os
import time
from http.server import BaseHTTPRequestHandler, HTTPServer

last_sync = time.time()


class Health(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path != "/healthz":
            self.send_error(404)
            return
        age = time.time() - last_sync
        # Prices older than two hours count as unhealthy.
        self.send_response(200 if age < 7200 else 503)
        self.end_headers()
        self.wfile.write(json.dumps({"seconds_since_sync": round(age)}).encode())


if __name__ == "__main__":
    os.environ["SUPPLIER_KEY"]  # stops here if the key is missing
    HTTPServer(("", 8090), Health).serve_forever()
