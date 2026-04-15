import React from "react";
import { Link } from "react-router-dom";
import PageLayout from "../Layout/PageLayout";
import { backendSkills, frontendSkills, toolStack } from "../data/siteData";
import "./Skills.css";

const Skills = () => {
  return (
    <PageLayout>
      <section className="skills-hero container">
        <div>
          <span className="section-kicker">Texnologiyalar</span>
          <h1 className="section-heading">
            Frontend yo'nalishida <span>puxta ishlayman.</span>
          </h1>
        </div>

        <p className="section-copy skills-hero__copy">
          Men ishlatadigan asosiy texnologiyalar shu yerda. Asosiy urg'u
          frontend tomonda bo'lsa ham, Node.js bilan ham kerakli ishlarni qila olaman.
        </p>
      </section>

      <section className="skills-frontend container page-section">
        <div className="section-row">
          <h2 className="skills-section-title">Frontend yo'nalishi</h2>
        </div>

        <div className="skills-frontend__grid">
          {frontendSkills.map((skill, index) => (
            <article className="skills-front-card surface-card" key={skill.title}>
              <div className="skills-front-card__top">
                <div className="skills-front-card__icon">
                  <i className={skill.icon} />
                </div>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <h3>{skill.title}</h3>
              <p>{skill.description}</p>

              <div className="skills-front-card__progress">
                <div className="skills-front-card__progress-head">
                  <span>Daraja</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="skills-front-card__progress-track">
                  <span
                    className="skills-front-card__progress-fill"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-core container page-section">
        <div className="section-row">
          <h2 className="skills-section-title">Backend va asosiy bilimlar</h2>
        </div>

        <div className="skills-core__grid">
          {backendSkills.map((skill) => (
            <article className="skills-core-card surface-card" key={skill.title}>
              <div
                className="skills-core-card__ring"
                style={{
                  "--fill": `${skill.level}%`,
                  "--ring-color": skill.color,
                }}
              >
                <span>{skill.level}%</span>
              </div>

              <div className="skills-core-card__body">
                <div className="skills-core-card__title">
                  <i className={skill.icon} />
                  <h3>{skill.title}</h3>
                </div>
                <p>{skill.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-tools container page-section">
        <div className="section-row">
          <h2 className="skills-section-title">Asboblar va ish usuli</h2>
        </div>

        <div className="skills-tools__grid">
          {toolStack.map((tool) => (
            <article className="skills-tool-card surface-card" key={tool.title}>
              <i className={tool.icon} />
              <h3>{tool.title}</h3>
              <p>{tool.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-cta container page-section">
        <div className="skills-cta__card">
          <h2>
            Keling, birga yaxshi <span>loyiha</span> qilamiz.
          </h2>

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

export default Skills;
