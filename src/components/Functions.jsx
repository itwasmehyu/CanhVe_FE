export default function Functions({ items }) {
  return (
    <section className="section alt" id="nhiem-vu">
      <div className="container">
        <p className="eyebrow dark">Chức năng, nhiệm vụ</p>
        <h2>Những việc đơn vị đảm nhiệm</h2>
        <div className="grid grid-3">
          {items.map((f) => (
            <article className="card" key={f.title}>
              <div className="card-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
