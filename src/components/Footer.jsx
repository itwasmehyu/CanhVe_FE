export default function Footer({ site }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>{site.name}</strong>
          <p>{site.address}</p>
        </div>
        <div>
          <p>Điện thoại: {site.phone}</p>
          <p>Email: {site.email}</p>
        </div>
        <div className="footer-note">
          <p>Đây là trang giới thiệu mẫu, nội dung mang tính minh họa, không phải trang thông tin chính thức.</p>
        </div>
      </div>
    </footer>
  )
}
