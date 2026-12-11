import { Link } from 'react-router-dom'

export default function Hero({ site }) {
  return (
    <section className="hero" id="top">
      <div className="container news-layout">
        <article className="lead-news">
          <div className="lead-image">
            <div className="stage">
              <div className="stage-banner">HỘI NGHỊ</div>
              <div className="stage-speaker"></div>
              <div className="stage-people"></div>
            </div>
          </div>
            <div className="lead-caption">
              <h1>{site.slogan}</h1>
              <div className="hero-actions">
                <Link className="btn btn-gold" to="/gioi-thieu">Tìm hiểu thêm</Link>
                <Link className="btn btn-outline" to="/lien-he">Gửi phản ánh</Link>
              </div>
            </div>
        </article>
        <aside className="side-news">
          <article>
            <div className="side-thumb thumb-red">HỘI NGHỊ</div>
            <h2>Nâng cao chất lượng công tác, kiên quyết bảo vệ an ninh Tổ quốc</h2>
          </article>
          <article>
            <div className="side-thumb thumb-blue">HUẤN LUYỆN</div>
            <h2>{site.name} tổ chức lễ chào cờ và triển khai nhiệm vụ</h2>
          </article>
          <article>
            <div className="side-thumb thumb-white">★</div>
            <h2>Chủ động, trách nhiệm, phục vụ nhân dân</h2>
          </article>
        </aside>
      </div>
    </section>
  )
}
