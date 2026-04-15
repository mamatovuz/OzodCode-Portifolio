import React, { useState } from "react";
import PageLayout from "../Layout/PageLayout";
import { contactChannels } from "../data/siteData";
import "./Contact.css";

const initialFormState = {
  name: "",
  email: "",
  message: "",
};

const Contact = () => {
  const [formState, setFormState] = useState(initialFormState);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((currentState) => ({
      ...currentState,
      [name]: value,
    }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormState(initialFormState);
  };

  return (
    <PageLayout>
      <section className="contact-page container">
        <div className="contact-page__copy">
          <span className="section-kicker">Aloqa</span>
          <h1 className="section-heading">
            Keling, birga <span>yaxshi</span> loyiha qilamiz.
          </h1>
          <p className="section-copy">
            Agar sizda portfolio, landing page, dashboard yoki boshqa web loyiha
            bo'lsa, men bilan bog'lanishingiz mumkin. Birga chiroyli va ishlaydigan natija qilamiz.
          </p>

          <div className="contact-page__channels">
            {contactChannels.map((channel) => (
              <a
                className="contact-channel"
                href={channel.href}
                key={channel.label}
                rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
              >
                <span className="contact-channel__icon">
                  <i className={channel.icon} />
                </span>
                <span>
                  <small>{channel.label}</small>
                  <strong>{channel.value}</strong>
                </span>
              </a>
            ))}
          </div>

          <div className="contact-page__socials">
            <a href="https://t.me/Mamatov_ads" rel="noreferrer" target="_blank">
              <i className="fa-brands fa-telegram" />
            </a>
            <a href="https://github.com/mamatovuz" rel="noreferrer" target="_blank">
              <i className="fa-brands fa-github" />
            </a>
            <a href="mailto:mamatovo354@gmail.com">
              <i className="fa-solid fa-envelope" />
            </a>
          </div>

          <div className="contact-map surface-card">
            <span>Andijon, Uzbekistan</span>
          </div>
        </div>

        <form className="contact-form surface-card" onSubmit={handleSubmit}>
          <div className="contact-form__row">
            <label className="contact-field">
              <span>Ism</span>
              <input
                name="name"
                onChange={handleChange}
                placeholder="Ismingiz"
                type="text"
                value={formState.name}
              />
            </label>

            <label className="contact-field">
              <span>Email</span>
              <input
                name="email"
                onChange={handleChange}
                placeholder="email@example.com"
                type="email"
                value={formState.email}
              />
            </label>
          </div>

          <label className="contact-field">
            <span>Xabar</span>
            <textarea
              name="message"
              onChange={handleChange}
              placeholder="Loyihangiz haqida yozing..."
              value={formState.message}
            />
          </label>

          <div className="contact-form__footer">
            <button className="contact-form__submit" type="submit">
              Xabar yuborish <i className="fa-solid fa-arrow-right" />
            </button>

            {submitted ? (
              <p className="contact-form__success">
                Xabar tayyor holatda qabul qilindi. Keyingi bosqichda buni email
                yoki Telegram bilan ulab qo'yishimiz mumkin.
              </p>
            ) : null}
          </div>
        </form>
      </section>
    </PageLayout>
  );
};

export default Contact;
