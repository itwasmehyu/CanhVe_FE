export default function News({ items }) {
  return (
    <section className="section" id="tin-tuc">
      <div className="container">
        <p className="eyebrow dark">Hoạt động và tin tức</p>
        <h2>Tin mới nhất</h2>
        <div className="grid grid-3">
          {items.map((n) => (
            <article className="card news" key={n.id}>
              <div className="news-thumb" aria-hidden="true">Ảnh minh họa</div>
              <div className="news-meta">
                <span className="tag">{n.tag}</span>
                <span className="muted">{n.date}</span>
              </div>
              <h3>{n.title}</h3>
              <p>{n.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
