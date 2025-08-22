import React from 'react'


export const MainInterface = () => {
  return (
    <div>
  <section className="hero">
    <div className="container">
      <div className="hero-content">
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200&h=120&fit=crop" alt="Restaurant" />
        </div>
        <div className="hero-text">
          <h1 className="hero-title">Nhà Bếp Xưa - Chuỗi nhà hàng tại Đà Nẵng</h1>
          <p className="hero-description">
            Là chuỗi nhà hàng nổi tiếng tại Đà Nẵng với những món ăn ngon độc đáo và lâu đời trong lòng của Mỹ Quang.
          </p>
          <button className="btn-primary">Xem Ngay</button>
        </div>
      </div>
    </div>
  </section>
  {/* Da Nang Section */}
  <section className="section">
    <div className="container">
      <div className="section-header">
        <div className="section-info">
          <h2 className="section-title">Đang hot tại Đà Nẵng</h2>
          <p className="section-description">
            Dưới đây là một số chỗ được nhiều người tin tưởng, đánh giá tốt và được đặt chỗ nhiều nhất tại Đà Nẵng
          </p>
        </div>
        <a href="#" className="view-more">Xem thêm →</a>
      </div>
      <div className="restaurant-grid">
        <div className="restaurant-card visible">
          <div className="card-image">
            <img src="/img/restaurantDN1.png" alt="Eclipse Sky Bar" />
            <div className="discount-badge">Giảm tới 3%</div>
          </div>
          <div className="card-content">
            <h3 className="restaurant-name">Eclipse Sky Bar</h3>
            <p className="restaurant-location">Sân thượng Hoàng mỹ - 150 Mỹ An</p>
            <button className="restaurant-status">Đặt chỗ</button>
          </div>
        </div>
        <div className="restaurant-card visible">
          <div className="card-image">
           <img src="/img/restaurantDN1.png" alt="Eclipse Sky Bar" />
            <div className="discount-badge">Giảm tới 8%</div>
          </div>
          <div className="card-content visible">
            <h3 className="restaurant-name">La MaiSon DeLi</h3>
            <p className="restaurant-location">240 Nguyễn Văn Linh</p>
            <button className="restaurant-status">Đặt chỗ</button>
          </div>
        </div>
        <div className="restaurant-card visible">
          <div className="card-image">
            <img src="/img/restaurantDN2.jpg" alt="Eclipse Sky Bar" />
            <div className="discount-badge">Giảm tới 10%</div>
          </div>
          <div className="card-content visible">
            <h3 className="restaurant-name">Homestay 1986</h3>
            <p className="restaurant-location">155 Trường Sơn</p>
            <button className="restaurant-status">Đặt chỗ</button>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Ho Chi Minh Section */}
  <section className="section">
    <div className="container">
      <div className="section-header">
        <div className="section-info">
          <h2 className="section-title">Đang hot tại TP.Hồ Chí Minh</h2>
          <p className="section-description">
            Dưới đây là một số chỗ được nhiều người tin tưởng, đánh giá tốt và được đặt chỗ nhiều nhất tại Thành Phố Hồ Chí Minh
          </p>
        </div>
        <a href="#" className="view-more">Xem thêm →</a>
      </div>
      <div className="restaurant-grid">
        <div className="restaurant-card visible">
          <div className="card-image">
            <img src="/img/restaurantDN1.png" alt="Eclipse Sky Bar" />
            <div className="discount-badge">Giảm tới 3%</div>
          </div>
          <div className="card-content">
            <h3 className="restaurant-name">Eclipse Sky Bar</h3>
            <p className="restaurant-location">Sân thượng Hoàng mỹ - 150 Mỹ An</p>
            <button className="restaurant-status">Đặt chỗ</button>
          </div>
        </div>
        <div className="restaurant-card visible">
          <div className="card-image">
            <img src="/img/restaurantDN1.png" alt="Eclipse Sky Bar" />
            <div className="discount-badge">Giảm tới 3%</div>
          </div>
          <div className="card-content">
            <h3 className="restaurant-name">Eclipse Sky Bar</h3>
            <p className="restaurant-location">Sân thượng Hoàng mỹ - 150 Mỹ An</p>
            <button className="restaurant-status">Đặt chỗ</button>
          </div>
        </div>
        <div className="restaurant-card visible">
          <div className="card-image">
            <img src="/img/restaurantDN2.jpg" alt="Eclipse Sky Bar" />
            <div className="discount-badge">Giảm tới 3%</div>
          </div>
          <div className="card-content">
            <h3 className="restaurant-name">Eclipse Sky Bar</h3>
            <p className="restaurant-location">Sân thượng Hoàng mỹ - 150 Mỹ An</p>
            <button className="restaurant-status">Đặt chỗ</button>
          </div>
        </div>
      </div>
    </div>
    {/* Ha Noi Section */}
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-info">
            <h2 className="section-title">Đang hot tại Hà Nội</h2>
            <p className="section-description">
              Dưới đây là một số chỗ được nhiều người tin tưởng, đánh giá tốt và được đặt chỗ nhiều nhất tại Thành Phố Hà Nội
            </p>
          </div>
          <a href="#" className="view-more">Xem thêm →</a>
        </div>
        <div className="restaurant-grid restaurant-grid-single">
          <div className="restaurant-card visible">
            <div className="card-image">
              <img src="/img/restaurantDN2.jpg" alt="Eclipse Sky Bar" />
              <div className="discount-badge">Giảm tới 3%</div>
            </div>
            <div className="card-content">
              <h3 className="restaurant-name">Eclipse Sky Bar</h3>
              <p className="restaurant-location">Khách sạn Hoàng mỹ - 150 Mỹ An</p>
              <button className="restaurant-status">Đặt chỗ</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </section></div>
  )
}
