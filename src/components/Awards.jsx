export default function Awards({ items }) {
  return (
    <section className="section alt" id="khen-thuong">
      <div className="container">
        <p className="eyebrow dark">Khen thưởng</p>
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
