function LeaderList({ items }) {
  return (
    <ul className="historical-leaders-list">
      {items.map((leader) => (
        <li
          className={leader.italic ? 'leader-italic' : undefined}
          key={`${leader.rank}-${leader.name}`}
        >
          <span>{leader.rank} </span>
          <span>{leader.name}</span>
          {leader.tenure && <> {leader.tenure}</>}
          {leader.reference && <sup>[{leader.reference}]</sup>}
        </li>
      ))}
    </ul>
  )
}

export default function HistoricalLeaders({ data }) {
  return (
    <section className="historical-leaders">
      <h2 className="history-heading">{data.title}</h2>
      <h3 className="historical-leaders-role">* Tư lệnh</h3>
      <LeaderList items={data.commanders} />
      <h3 className="historical-leaders-role">* Phó Tư lệnh</h3>
      <LeaderList items={data.deputies} />
    </section>
  )
}
