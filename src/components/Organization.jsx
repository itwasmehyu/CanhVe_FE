const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

export default function Organization({ data }) {
  return (
    <section className="section" id="co-cau">
      <div className="container">
        <p className="eyebrow dark">Cơ cấu tổ chức</p>
        <h2>Lãnh đạo và các bộ phận</h2>

        <div className="leader">
          <div className="avatar avatar-lg">{initials(data.leader.title)}</div>
          <div>
            <h3>{data.leader.name}</h3>
            <p className="leader-title">{data.leader.title}</p>
            <p className="muted">{data.leader.note}</p>
          </div>
        </div>

        <div className="grid grid-3">
          {data.departments.map((d) => (
            <article className="card" key={d.name}>
              <div className="avatar">{initials(d.name)}</div>
              <h3>{d.name}</h3>
              <p className="leader-title">{d.head}</p>
              <p>{d.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
