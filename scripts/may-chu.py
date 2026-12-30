"""Máy chủ chạy thử, cư xử như GitHub Pages: đường dẫn không có file thì trả 404.html (trang này nạp app ở đúng địa chỉ đang gõ).
Chạy ở thư mục gốc repo: python3 scripts/may-chu.py [cổng, mặc định 8765] [thư mục con giả, vd /ITTs-Appweb/]"""
import http.server, os, re, subprocess, sys
# Trang html không nằm trong git: dựng nếu chưa có hoặc cũ (scripts/khung.js)
if os.path.isfile('scripts/khung.js'):
    subprocess.run(['node', 'scripts/khung.js', '--neu-cu'], stdout=subprocess.DEVNULL)
SUB = sys.argv[2] if len(sys.argv) > 2 else '/'
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p):
        return super().translate_path('/' + p[len(SUB):] if p.startswith(SUB) else '/khong-co')
    def do_GET(self):
        # Trả từng khúc khi trình duyệt xin (video cần để tua), như GitHub Pages
        m, f = re.match(r'bytes=(\d+)-(\d*)$', self.headers.get('Range', '')), self.translate_path(self.path)
        if not m or not os.path.isfile(f):
            return super().do_GET()
        n = os.path.getsize(f); a = int(m[1]); b = min(int(m[2] or n - 1), n - 1)
        if a >= n:
            self.send_response(416); self.send_header('Content-Range', 'bytes */%d' % n); self.end_headers(); return
        self.send_response(206); self.send_header('Content-Type', self.guess_type(f)); self.send_header('Accept-Ranges', 'bytes'); self.send_header('Content-Range', 'bytes %d-%d/%d' % (a, b, n)); self.send_header('Content-Length', str(b - a + 1)); self.end_headers()
        with open(f, 'rb') as x:
            x.seek(a)
            try:
                self.wfile.write(x.read(b - a + 1))
            except (BrokenPipeError, ConnectionResetError):
                pass
    def send_error(self, code, *a, **k):
        if code != 404 or not os.path.isfile('404.html'):
            return super().send_error(code, *a, **k)
        b = open('404.html', 'rb').read()
        self.send_response(404); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(b)
    def log_message(self, *a):
        pass
class S(http.server.ThreadingHTTPServer):
    request_queue_size = 256 # mặc định 5: nhiều trang mở cùng lúc thì rớt kết nối, bài kiểm báo quá giờ oan
S(('', int(sys.argv[1]) if len(sys.argv) > 1 else 8765), H).serve_forever()
