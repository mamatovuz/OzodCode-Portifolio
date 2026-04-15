import React from "react";
import { Link } from "react-router-dom";
import portrait from "../assets/rasimim.jpg";
import PageLayout from "../Layout/PageLayout";
import { featuredProjects, stackItems } from "../data/siteData";
import "./Home.css";

const heroHighlights = [
  { value: "16", label: "yoshdaman va Andijonlikman" },
  { value: "Frontend", label: "asosiy yo'nalishim" },
  { value: "HTML CSS JS", label: "kundalik ishlatadigan stack" },
];

const Home = () => {
  return (
    <PageLayout>
      <section className="home-hero container">
        <div className="home-hero__copy">
          <span className="section-kicker">Frontend dasturchi</span>
          <h1 className="section-heading home-hero__title">
            Salom, men <span>Ozodbek</span>man.
          </h1>
          <p className="section-copy home-hero__lead">
            Men 16 yoshli, Andijonlik frontend dasturchiman. HTML, CSS,
            JavaScript, React, Tailwind CSS va Node.js bilan zamonaviy, tezkor
            hamda chiroyli web sahifalar yarataman.
          </p>

          <div className="button-row home-hero__actions">
            <Link className="primary-button" to="/projects">
              Loyihalarni ko'rish
            </Link>
            <Link className="secondary-button" to="/contact">
              Bog'lanish
            </Link>
          </div>

          <ul className="home-hero__meta">
            {heroHighlights.map((item) => (
              <li key={item.value} className="home-hero__meta-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="home-hero__visual surface-card">
          <span className="home-hero__badge">Ozodbek Mamatov</span>

          <div className="home-hero__portrait">
            <img alt="Ozodbek portrait" src={portrait} />
          </div>

          <div className="home-hero__metric">
            <strong>Frontend yo'nalishida ishlayman</strong>
            <span>Landing page, portfolio, dashboard va turli UI sahifalar.</span>
          </div>
        </div>
      </section>

      <section className="home-vision container page-section">
        <div className="home-vision__label">
          <h2>Mening yondashuvim</h2>
        </div>

        <div className="home-vision__content">
          <p className="section-copy">
            Men <span>tezkor va toza web interfeyslar</span> qurishga ixtisoslashganman.
            Dizayn bilan kod bir-birini to'ldirishi kerak deb hisoblayman.
          </p>
          <p className="section-copy">
            Men uchun sayt shunchaki ishlashi yetarli emas. U tartibli,
            zamonaviy va foydalanuvchiga tushunarli bo'lishi ham muhim.
          </p>
        </div>
      </section>

      <section className="home-projects container page-section">
        <div className="section-row">
          <div>
            <span className="section-kicker">Tanlangan ishlar</span>
            <h2 className="home-projects__title">Asosiy loyihalar</h2>
          </div>

          <Link className="section-row__link" to="/projects">
            Barchasini ko'rish <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>

        <div className="home-projects__grid">
          {featuredProjects.slice(0, 3).map((project) => (
            <article className="home-project-card surface-card" key={project.title}>
              <div className="home-project-card__image">
                <img alt={project.title} src={project.image} />
              </div>

              <div className="home-project-card__tags">
                {project.tags.map((tag) => (
                  <span className="pill" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="home-project-card__body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>

              <Link className="home-project-card__link" to="/projects">
                Loyihani ochish <i className="fa-solid fa-arrow-up-right-from-square" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="home-stack container page-section">
        <div className="section-row home-stack__header">
          <div>
            <h2 className="home-projects__title">Texnologiyalar</h2>
          </div>

          <p className="section-copy home-stack__copy">
            Kundalik ishlatadigan va o'sib borayotgan stackim. Asosiy urg'u
            frontend tomonda, lekin Node.js bilan ham ishlay olaman.
          </p>
        </div>

        <div className="home-stack__grid">
          {stackItems.map((item) => (
            <div className="home-stack__item surface-card" key={item.label}>
              <i className={item.icon} />
              <h3>{item.label}</h3>
              <p>{item.note}</p>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default Home;
