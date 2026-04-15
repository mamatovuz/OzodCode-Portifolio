import React from "react";
import { Link } from "react-router-dom";
import portrait from "../assets/rasimim.jpg";
import PageLayout from "../Layout/PageLayout";
import { aboutStrengths, journeySteps } from "../data/siteData";
import "./About.css";

const About = () => {
  return (
    <PageLayout>
      <section className="about-hero container">
        <div className="about-hero__copy">
          <span className="section-kicker">Men haqimda</span>
          <h1 className="section-heading">
            Men <span>Ozodbek </span> man.
          </h1>
          <p className="section-copy about-hero__lead">
            Men 16 yoshdaman va Andijonlikman. Yo'nalishim frontend. HTML, CSS,
            JavaScript, React, Tailwind CSS va Node.js texnologiyalarini yaxshi
            bilaman. Maqsadim real loyihalar uchun chiroyli, tezkor va tartibli
            web interfeyslar yaratish.
          </p>

          <div className="about-hero__facts">
            <span className="pill">16 yosh</span>
            <span className="pill">Andijon</span>
            <span className="pill">Frontend yo'nalishi</span>
            <span className="pill">React va Tailwind</span>
          </div>
        </div>

        <div className="about-hero__visual">
          <div className="about-hero__photo surface-card">
            <img alt="Ozodbek portrait" src={portrait} />
          </div>

          <div className="about-hero__goal">
            <span>Maqsadim</span>
            <p>
              Kuchli frontend developer bo'lib, real mahsulotlar ustida ishlash
              va foydali web loyihalar yaratish.
            </p>
          </div>
        </div>
      </section>

      <section className="about-strengths container page-section">
        <div className="section-row">
          <div>
            <h2 className="about-section-title">Kuchli tomonlarim</h2>
          </div>

          <p className="section-copy about-strengths__copy">
            Ishlash uslubimni va o'sish yo'limni belgilab beradigan asosiy jihatlar.
          </p>
        </div>

        <div className="about-strengths__grid">
          {aboutStrengths.map((item) => (
            <article className="about-strength-card surface-card" key={item.title}>
              <div className="about-strength-card__icon">
                <i className={item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-journey container page-section">
        <div className="about-journey__header">
          <span className="section-kicker">Rivojlanish yo'li</span>
          <h2 className="about-section-title">Texnik yo'lim</h2>
          <p className="about-journey__lead">
            Frontend yo'nalishida qanday o'sganim, qaysi bosqichlardan o'tganim
            va hozir nimalarga e'tibor berayotganim shu yerda.
          </p>
        </div>

        <div className="about-journey__timeline">
          {journeySteps.map((step, index) => (
            <article
              className={`about-journey__item${index % 2 === 1 ? " is-reversed" : ""}`}
              key={step.title}
            >
              <div className="about-journey__content">
                <span className="about-journey__year">{step.year}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <div className="about-journey__dot" />

              <div className="about-journey__tags">
                {step.tags.map((tag) => (
                  <span className="pill" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta container page-section">
        <div className="about-cta__card">
          <h2>Keling, birga kuchli loyiha quramiz.</h2>

          <div className="button-row">
            <Link className="primary-button" to="/projects">
              Loyihalarni ko'rish
            </Link>
            <Link className="secondary-button" to="/contact">
              Bog'lanish
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default About;
