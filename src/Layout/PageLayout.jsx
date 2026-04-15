import React from "react";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";

const PageLayout = ({ children }) => {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-main">{children}</main>
      <Footer />
    </div>
  );
};

export default PageLayout;
