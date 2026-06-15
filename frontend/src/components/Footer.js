import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h3>НедвижимостьПро</h3>
          <p>Найдите свою идеальную недвижимость</p>
        </div>
        <div>
        <h3 className="contacts-title">Наши контакты</h3>
        <div className='footer-container'>

        <div className="footer-section">
          <h4>Королева Д.А.</h4>
          <p>8(920)177-11-37</p>
        </div>

        <div className="footer-section">
          <h4>Чижова В.А.</h4>
          <p>8(952)091-55-81</p>
        </div>

        <div className="footer-section">
          <h4>Магушев Н.О.</h4>
          <p>8(904)351-65-20</p>
        </div>

        <div className="footer-section">
          <h4>  </h4>
          <p>   </p>
        </div>

        <div className="footer-section">
          <h4>Общая почта</h4>
          <p>info@nedvizhimost.pro</p>
        </div>
      </div>
      </div>
</div>
      <div className="footer-bottom">
        <p>&copy; 2026 НедвижимостьПро.</p>
      </div>
    </footer>
  );
}

export default Footer;