/* Chỉ gặp khi file (có đuôi) không tồn tại; địa chỉ trang lạ thì app tự báo */
export default function KhongCo() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeContent: 'center', textAlign: 'center', padding: 24, boxSizing: 'border-box', font: '16px/1.6 system-ui, sans-serif', color: '#1f2430', background: '#faf8f6' }}>
      <h1 style={{ fontSize: 22, margin: 0 }}>Không tìm thấy trang</h1>
      <p>Địa chỉ này không có trong app The Tutors.</p>
      <p><a href="/" style={{ color: '#b3202c', fontWeight: 600 }}>Về trang chủ</a></p>
    </main>
  );
}
