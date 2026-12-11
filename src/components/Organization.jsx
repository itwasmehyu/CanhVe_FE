export default function Organization({ data }) {
  return (
    <section className="section" id="co-cau">
      <div className="container">
        <p className="eyebrow dark">Cơ cấu tổ chức</p>
        <h2>Các đơn vị trực thuộc</h2>
        <div className="organization-groups">
          {data.groups.map((group) => (
            <section className="organization-group" key={group.title}>
              <div className="organization-group-heading">
                <h3>{group.title}</h3>
                <span>{group.units.length} đơn vị</span>
              </div>
              <div className="organization-grid">
                {group.units.map((unit) => (
                  <article className="organization-unit" key={unit}>
                    <h4>{unit}</h4>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
