import React from 'react'

export const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <div className="logo-icon">🦐</div>
            <span className="logo-text">JUST</span>
          </div>
          {/* Navigation */}
          <nav className="nav">
            <a href="#" className="nav-link active">Home</a>
            {/* Homestay Dropdown */}
            <div className="nav-dropdown">
              <a href="#" className="nav-link">Homestay</a>
              <span className="dropdown-arrow">▼</span>
              <div className="dropdown-menu">
                <div className="dropdown-content">
                  <div className="dropdown-locations">
                    <a href="#" className="location-item">Đà Nẵng</a>
                    <a href="#" className="location-item">TP Hồ Chí Minh</a>
                    <a href="#" className="location-item">Hà Nội</a>
                    <a href="#" className="location-item">Huế</a>
                    <a href="#" className="location-item">Hội An</a>
                  </div>
                  <div className="dropdown-categories">
                    <div className="category-item">
                      <div className="category-label">Hot</div>
                    </div>
                    <div className="category-item">
                      <div className="category-icon">🏢</div>
                      <div className="category-label">Company House</div>
                    </div>
                    <div className="category-item">
                      <div className="category-icon">🏖️</div>
                      <div className="category-label">Vacation House</div>
                    </div>
                    <div className="category-item">
                      <div className="category-icon">🏡</div>
                      <div className="category-label">Tasa House</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Eat Dropdown */}
            <div className="nav-dropdown">
              <a href="#" className="nav-link">Eat</a>
              <span className="dropdown-arrow">▼</span>
              <div className="dropdown-menu">
                <div className="dropdown-content">
                  <div className="dropdown-locations">
                    <a href="#" className="location-item">Đà Nẵng</a>
                    <a href="#" className="location-item">TP Hồ Chí Minh</a>
                    <a href="#" className="location-item">Hà Nội</a>
                    <a href="#" className="location-item">Huế</a>
                    <a href="#" className="location-item">Hội An</a>
                  </div>
                  <div className="dropdown-categories">
                    <div className="category-item">
                      <div className="category-label">Hot</div>
                    </div>
                    <div className="category-item">
                      <div className="category-icon">🍽️</div>
                      <div className="category-label">Restaurant</div>
                    </div>
                    <div className="category-item">
                      <div className="category-icon">🍕</div>
                      <div className="category-label">Fast Food</div>
                    </div>
                    <div className="category-item">
                      <div className="category-icon">🍜</div>
                      <div className="category-label">Street Food</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Drink Dropdown */}
            <div className="nav-dropdown">
              <a href="#" className="nav-link">Drink</a>
              <span className="dropdown-arrow">▼</span>
              <div className="dropdown-menu">
                <div className="dropdown-content">
                  <div className="dropdown-locations">
                    <a href="#" className="location-item">Đà Nẵng</a>
                    <a href="#" className="location-item">TP Hồ Chí Minh</a>
                    <a href="#" className="location-item">Hà Nội</a>
                    <a href="#" className="location-item">Huế</a>
                    <a href="#" className="location-item">Hội An</a>
                  </div>
                  <div className="dropdown-categories">
                    <div className="category-item">
                      <div className="category-label">Hot</div>
                    </div>
                    <div className="category-item">
                      <div className="category-icon">☕</div>
                      <div className="category-label">Coffee</div>
                    </div>
                    <div className="category-item">
                      <div className="category-icon">🍺</div>
                      <div className="category-label">Bar</div>
                    </div>
                    <div className="category-item">
                      <div className="category-icon">🧃</div>
                      <div className="category-label">Juice Bar</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </nav>
          {/* Search and Actions */}
          <div className="header-actions">
            <div className="search-box">
              <input type="text" placeholder="Search" className="search-input" />
              <span className="search-icon">🔍</span>
            </div>
            <button className="btn-outline">
              📍 Chỗ đã đặt
            </button>
            <a className="auth-link" href="#">Đăng ký</a>
            <span style={{ margin: '0 6px' }}>|</span>
            <a className="auth-link" href="#">Đăng nhập</a>
          </div>
        </div>
      </div>
    </header>



  )
}
