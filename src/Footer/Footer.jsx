import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <h3>OzodCode</h3>
          <p>Andijonlik frontend dasturchi. Toza dizayn va tartibli kod bilan ishlayman.</p>
        </div>

        <p className="site-footer__copy">© 2026 Ozodbek Mamatov. Barcha huquqlar himoyalangan.</p>

        <div className="site-footer__links">
          <a href="https://t.me/Mamatov_ads" rel="noreferrer" target="_blank">
            Telegram
          </a>
          <a href="https://github.com/mamatovuz" rel="noreferrer" target="_blank">
            GitHub
          </a>
          <a href="mailto:mamatovo354@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
