import HistoricalLeaders from './HistoricalLeaders.jsx'

export default function History({ items, leaders }) {
  return (
    <section className="section" id="lich-su-hinh-thanh">
      <div className="container">
        <h2 className="history-heading">Lịch sử hình thành</h2>
        <ul className="history-list">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <HistoricalLeaders data={leaders} />
      </div>
    </section>
  )
}
