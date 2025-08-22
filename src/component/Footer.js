import React from 'react'

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    {/* Hotline Section */}
                    <div className="footer-section">
                        <h3 className="footer-title">Hotline</h3>
                        <div className="contact-item">
                            <span className="contact-icon">📞</span>
                            <span className="contact-text">Chủ số hotline: 0928888929</span>
                        </div>
                        <div className="contact-item">
                            <span className="contact-icon">📞</span>
                            <span className="contact-text">Nhà phát triển: 0988882111</span>
                        </div>
                    </div>
                    {/* Giới thiệu Section */}
                    <div className="footer-section">
                        <h3 className="footer-title">Giới thiệu</h3>
                        <ul className="footer-list">
                            <li>Just là 1 website giúp người dùng có thể đặt chỗ trước khi đăng nhập</li>
                            <li>Giúp các doanh nghiệp tiếp cận và phục vụ tốt hơn với khách hàng</li>
                            <li>Nếu bạn là 1 chủ doanh nghiệp hãy liên hệ với chúng tôi qua các email</li>
                            <li>Để được hỗ trợ và hướng dẫn làm chủ doanh nghiệp tốt với các điện thoại này</li>
                            <li>Hiện nay chỉ hỗ trợ các chỗ thể nhẫn hoặc ăn ở thành phố vức với chỗ</li>
                            <li>Rất mong phục vụ các bạn có để thể hoàn thiện hơn</li>
                        </ul>
                    </div>
                    {/* Mạng xã hội Section */}
                    <div className="footer-section">
                        <h3 className="footer-title">Mạng xã hội</h3>
                        <div className="social-links">
                            <a href="#" className="social-link">
                                <span className="social-icon">📘</span>
                                <span className="social-text">Facebook</span>
                            </a>
                            <span>|</span>
                            <a href="#" className="social-link">
                                <span className="social-icon">📧</span>
                                <span className="social-text">Gmail</span>
                            </a>
                        </div>
                    </div>
                </div>
                {/* Copyright */}
                <div className="footer-bottom">
                    <p>© <span id="current-year" /> JUST. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
