export default function Awards({ items }) {
  return (
    <section className="section alt" id="thanh-tich">
      <div className="container">
        <p className="eyebrow dark">Thành tích</p>
        <h2>Các huân chương và danh hiệu tiêu biểu</h2>
        <ul className="awards-list">
          {items.map((award) => (
            <li key={award}>{award}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
