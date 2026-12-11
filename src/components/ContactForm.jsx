import { useState } from 'react'

// Khi có backend, điền địa chỉ nhận dữ liệu vào đây, ví dụ: 'https://api.ten-mien.vn/phan-anh'
const ENDPOINT = null

export default function ContactForm({ site }) {
  const [status, setStatus] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    if (!ENDPOINT) {
      setStatus('Đây là biểu mẫu minh họa, dữ liệu chưa được gửi đi.')
      return
    }
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Lỗi gửi')
      setStatus('Đã gửi thành công. Xin cảm ơn bạn.')
      form.reset()
    } catch {
      setStatus('Gửi chưa thành công, vui lòng thử lại hoặc liên hệ qua điện thoại.')
    }
  }

  return (
    <section className="section" id="lien-he">
      <div className="container contact">
        <div>
          <p className="eyebrow dark">Kênh tiếp nhận phản ánh</p>
          <h2>Liên hệ với chúng tôi</h2>
          <ul className="contact-list">
            <li>📞 Đường dây nóng: <strong>{site.hotline}</strong></li>
            <li>☎️ Điện thoại: {site.phone}</li>
            <li>✉️ Email: {site.email}</li>
            <li>📍 Địa chỉ tiếp dân: {site.address}</li>
          </ul>
          <p className="muted">
            Trường hợp khẩn cấp, vui lòng gọi trực tiếp số điện thoại khẩn cấp của cơ quan chức năng, không gửi qua biểu mẫu.
          </p>
        </div>

        <form className="form" onSubmit={onSubmit}>
          <label>
            Họ và tên
            <input name="name" type="text" required />
          </label>
          <label>
            Số điện thoại hoặc email
            <input name="contact" type="text" required />
          </label>
          <label>
            Nội dung phản ánh
            <textarea name="message" rows="5" required />
          </label>
          <button className="btn btn-navy" type="submit">Gửi phản ánh</button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  )
}
