import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  ['Giới thiệu', '/gioi-thieu'],
  ['Nhiệm vụ', '/nhiem-vu'],
  ['Cơ cấu', '/co-cau'],
  ['Thành tích', '/thanh-tich'],
  ['Tin tức', '/tin-tuc'],
  ['Dịch vụ', '/dich-vu'],
]

export default function Navbar({ site }) {
  const [open, setOpen] = useState(false)
  const [location, setLocation] = useState(site.location)
  const [temperature, setTemperature] = useState(site.temperature)

  useEffect(() => {
    if (!navigator.geolocation) return

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const [addressResponse, weatherResponse] = await Promise.all([
            fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=vi`
            ),
            fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m`
            ),
          ])

          if (addressResponse.ok) {
            const address = await addressResponse.json()
            setLocation(
              address.city ||
                address.locality ||
                address.principalSubdivision ||
                site.location
            )
          }

          if (weatherResponse.ok) {
            const weather = await weatherResponse.json()
            if (typeof weather.current?.temperature_2m === 'number') {
              setTemperature(`${weather.current.temperature_2m.toFixed(1)}°C`)
            }
          }
        } catch {
          // Keep the JSON fallback values when location services or APIs are unavailable.
        }
      },
      () => {},
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    )
  }, [site.location])

  return (
    <header className="navbar">
      <div className="brand-bar">
        <div className="container brand-inner">
          <Link className="brand" to="/">
            <img
              className="brand-emblem"
              src={`${import.meta.env.BASE_URL}Emblem_of_Vietnam_Guard_Command.png`}
              alt=""
            />
            <span className="brand-copy">
              <small>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</small>
              <strong>{site.name}</strong>
            </span>
          </Link>
        </div>
      </div>
      <div className="nav-main">
        <div className="container nav-inner">
          <button className="nav-toggle" aria-label="Mở menu" onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
          <nav className={open ? 'nav-links open' : 'nav-links'}>
            <NavLink className="nav-home" to="/" end onClick={() => setOpen(false)}>Trang chủ</NavLink>
            {links.map(([label, href]) => (
              <NavLink key={href} to={href} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-tools">
            <button className="search-button" aria-label="Tìm kiếm">⌕</button>
            <Link className="language" to="/lien-he">Hòm thư liên hệ</Link>
          </div>
        </div>
      </div>
      <div className="news-ticker">
        <div className="container ticker-inner">
          <span className="weather">☀︎ {location}&nbsp; {temperature}</span>
          <span>Thứ Năm, 10/12/2026</span>
          <span className="ticker-news">Nâng cao hiệu quả công tác bảo đảm an ninh, trật tự</span>
          <span className="ticker-star">★ Hội nghị Công an toàn quốc</span>
        </div>
      </div>
    </header>
  )
}
