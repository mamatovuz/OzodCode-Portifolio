import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "../Layout/PageLayout";
import { featuredProjects, projectFilters } from "../data/siteData";
import "./Projects.css";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? featuredProjects
      : featuredProjects.filter((project) => project.category === activeFilter);

  const leadProject = filteredProjects[0];
  const spotlightProject = filteredProjects[1];
  const remainingProjects = filteredProjects.slice(2);

  return (
    <PageLayout>
      <section className="projects-hero container">
        <div>
          <span className="section-kicker">Portfolio</span>
          <h1 className="section-heading">
            Real ko'rinishdagi <span>loyihalar.</span>
          </h1>
          <p className="section-copy projects-hero__copy">
            Bu yerda men ishlagan va uslubimga yaqin bo'lgan loyihalar
            jamlangan. Asosiy e'tibor dizayn, front-end sifati va qulay interfeysga qaratilgan.
          </p>
        </div>
      </section>

      <section className="projects-controls container page-section">
        <div className="projects-controls__filters">
          {projectFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`projects-filter${
                activeFilter === filter.id ? " is-active" : ""
              }`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <p className="projects-controls__count">
          {filteredProjects.length} ta loyiha ko'rsatilmoqda
        </p>
      </section>

      <section className="projects-showcase container">
        {leadProject && (
          <div className="projects-showcase__top">
            <article className="projects-feature surface-card">
              <div className="projects-feature__image">
                <img alt={leadProject.title} src={leadProject.image} />
              </div>

              <div className="projects-feature__body">
                <div className="projects-feature__tags">
                  {leadProject.tags.map((tag) => (
                    <span className="pill" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <h2>{leadProject.title}</h2>
                <p>{leadProject.description}</p>

                <div className="projects-feature__actions">
                  <Link className="section-row__link" to="/contact">
                    Demo
                  </Link>
                 
                </div>
              </div>
            </article>

            {spotlightProject ? (
              <article className="projects-spotlight surface-card">
                <div className="projects-spotlight__image">
                  <img alt={spotlightProject.title} src={spotlightProject.image} />
                </div>

                <div className="projects-spotlight__body">
                  <div className="projects-feature__tags">
                    {spotlightProject.tags.map((tag) => (
                      <span className="pill" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3>{spotlightProject.title}</h3>
                  <p>{spotlightProject.description}</p>
                </div>
              </article>
            ) : null}
          </div>
        )}

        {remainingProjects.length > 0 ? (
          <div className="projects-gallery">
            {remainingProjects.map((project) => (
              <article className="project-card surface-card" key={project.title}>
                <div className="project-card__image">
                  <img alt={project.title} src={project.image} />
                </div>

                <div className="projects-feature__tags">
                  {project.tags.map((tag) => (
                    <span className="pill" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-card__links">
                  <Link to="/contact">Demo</Link>
                 
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </section>

      <section className="projects-cta container page-section">
        <div className="projects-cta__card">
          <h2>Keling, keyingi loyihani birga quramiz.</h2>
          <p>
            Yangi portfolio, landing page, dashboard yoki boshqa web loyiha
            bo'lsa, bemalol yozishingiz mumkin.
          </p>
          <Link className="secondary-button" to="/contact">
            Suhbatni boshlash
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default Projects;
