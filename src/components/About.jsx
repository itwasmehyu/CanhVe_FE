export default function About({ site }) {
  return (
    <section className="section" id="gioi-thieu">
      <div className="container about">
        <div>
          <p className="eyebrow dark">Giới thiệu chung</p>
          <h2>Về {site.name}</h2>
        </div>
        <div className="about-text">
          {site.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="muted">Thành lập năm {site.founded}.</p>
        </div>
      </div>
    </section>
  )
}
