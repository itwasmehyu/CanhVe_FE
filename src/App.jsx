import site from './data/site.json'
import coCau from './data/coCau.json'
import lichSu from './data/lichsu.json'
import lanhDao from './data/lanhDaoQuaCacThoiKy.json'
import tinTuc from './data/tintuc.json'
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Stats from './components/Stats.jsx'
import Functions from './components/Functions.jsx'
import Organization from './components/Organization.jsx'
import History from './components/History.jsx'
import News from './components/News.jsx'
import Awards from './components/Awards.jsx'
import ContactForm from './components/ContactForm.jsx'
import Footer from './components/Footer.jsx'

function PageHeader({ title }) {
  return (
    <div className="page-header">
      <div className="container">
        <h1>{title}</h1>
        <nav className="breadcrumb" aria-label="Đường dẫn">
          <Link to="/">Trang chủ</Link>
          <span>/</span>
          <strong>{title}</strong>
        </nav>
      </div>
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

function HomePage() {
  const summaries = [
    ['Giới thiệu', '/gioi-thieu', 'Tổng quan về đơn vị'],
    ['Nhiệm vụ', '/nhiem-vu', 'Các chức năng và trách nhiệm chính của đơn vị.'],
    ['Cơ cấu', '/co-cau', 'Lãnh đạo và các bộ phận trực thuộc.'],
    ['Tin tức', '/tin-tuc', 'Các hoạt động và thông tin mới nhất.'],
  ]

  return (
    <>
      <Hero site={site} />
      <section className="section home-summary">
        <div className="container">
          <p className="eyebrow dark">Thông tin tổng quan</p>
          <h2>Tìm hiểu về {site.name}</h2>
          <div className="grid grid-4">
            {summaries.map(([title, path, description]) => (
              <Link className="card summary-card" to={path} key={path}>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="summary-link">Xem chi tiết →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Stats stats={site.stats} />
    </>
  )
}

function NotFound() {
  return (
    <>
      <PageHeader title="Không tìm thấy trang" />
      <section className="section not-found">
        <div className="container">
          <span className="error-code">404</span>
          <h2>Địa chỉ không tồn tại</h2>
          <p>Liên kết đã bị thay đổi hoặc bạn nhập sai địa chỉ.</p>
          <Link className="btn btn-navy" to="/">Về trang chủ</Link>
        </div>
      </section>
    </>
  )
}

function AppRoutes() {
  return (
    <>
      <Navbar site={site} />
      <main>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/gioi-thieu" element={<><PageHeader title="Giới thiệu" /><About site={site} /><Stats stats={site.stats} /></>} />
          <Route path="/nhiem-vu" element={<><PageHeader title="Nhiệm vụ" /><Functions items={site.functions} /></>} />
          <Route path="/co-cau" element={<><PageHeader title="Cơ cấu" /><Organization data={coCau} /></>} />
          <Route path="/lich-su-hinh-thanh" element={<><PageHeader title="Lịch sử hình thành" /><History items={lichSu} leaders={lanhDao} /></>} />
          <Route path="/tin-tuc" element={<><PageHeader title="Tin tức" /><News items={tinTuc} /></>} />
          <Route path="/khen-thuong" element={<><PageHeader title="Khen thưởng" /><Awards items={site.awards} /></>} />
          <Route path="/lien-he" element={<><PageHeader title="Liên hệ" /><ContactForm site={site} /></>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer site={site} />
    </>
  )
}

export default function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  )
}
