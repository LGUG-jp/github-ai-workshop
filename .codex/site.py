"""教材サイトをローカルで配信し、応答をチェックアウトと照合する。"""

import argparse
from functools import partial
from http.client import HTTPConnection, HTTPException
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "docs"
HOST = "127.0.0.1"


def check(port):
    for route in ("/", "/01/index.html", "/assets/portal.js"):
        expected = ROOT / (route.lstrip("/") or "index.html")
        connection = HTTPConnection(HOST, port, timeout=5)
        try:
            connection.request("GET", route)
            response = connection.getresponse()
            if response.status != 200 or response.read() != expected.read_bytes():
                raise SystemExit(f"{route} の応答を確認してください (HTTP {response.status})")
            print(f"OK {route}")
        finally:
            connection.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["serve", "check"])
    parser.add_argument("--port", type=int, default=3000)
    args = parser.parse_args()
    if not 1 <= args.port <= 65535:
        parser.error("ポート番号は 1〜65535 で指定してください")
    if args.action == "check":
        check(args.port)
        return
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT))
    with ThreadingHTTPServer((HOST, args.port), handler) as server:
        print(f"教材を配信中 http://{HOST}:{args.port}/", flush=True)
        server.serve_forever()


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        pass
    except (OSError, HTTPException) as error:
        raise SystemExit(str(error))
