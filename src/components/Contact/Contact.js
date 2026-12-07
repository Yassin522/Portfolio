import React, { useState } from "react";
import axios from "axios";
import RevealWrapper from "../RevealWrapper";
import { MailIcon, DownloadIcon, ArrowRightIcon } from "../Icons";
import { EMAIL, CV_URL, CV_FILENAME, SOCIAL } from "../../data/links";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = (process.env.REACT_APP_WEB3FORMS_KEY || "").trim();
const GENERIC_ERROR = "Something went wrong sending that.";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

function validate({ name, email, subject, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Please tell me your name.";
  if (!email.trim()) {
    errors.email = "An email is needed so I can reply.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
    errors.email = "That email address doesn't look right.";
  }
  if (!subject.trim()) errors.subject = "Add a short subject.";
  if (message.trim().length < 20) {
    errors.message = "A little more detail, please. At least 20 characters.";
  }
  return errors;
}

function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState(GENERIC_ERROR);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    if (status === "success" || status === "error") setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // Without a key the API rejects every request, so say so plainly rather
    // than letting it look like a transient network failure.
    if (!ACCESS_KEY) {
      setErrorMessage(
        "The contact form is not configured yet (missing REACT_APP_WEB3FORMS_KEY)."
      );
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const { data } = await axios.post(
        WEB3FORMS_ENDPOINT,
        {
          access_key: ACCESS_KEY,
          name: form.name.trim(),
          email: form.email.trim(),
          subject: `Portfolio: ${form.subject.trim()}`,
          message: form.message.trim(),
          from_name: "Portfolio contact form",
        },
        { headers: { "Content-Type": "application/json" } }
      );

      if (data && data.success) {
        setForm(EMPTY_FORM);
        setStatus("success");
      } else {
        setErrorMessage((data && data.message) || GENERIC_ERROR);
        setStatus("error");
      }
    } catch (err) {
      const apiMessage = err.response && err.response.data && err.response.data.message;
      setErrorMessage(apiMessage || GENERIC_ERROR);
      setStatus("error");
    }
  };

  const sending = status === "sending";

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: form[name],
    onChange: handleChange,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    className: `input${errors[name] ? " has-error" : ""}`,
  });

  const error = (name) =>
    errors[name] && (
      <span id={`contact-${name}-error`} className="field__error">
        {errors[name]}
      </span>
    );

  return (
    <section id="contact" className="section section--contact">
      <div className="glow contact__glow" aria-hidden="true" />
      <div className="container split split--start contact">
        <RevealWrapper className="stack-28">
          <span className="kicker">07 / Contact</span>
          <h2 className="h2 h2--xl">Have an AI product to ship? Let's talk.</h2>
          <p className="body-lg contact__lead">
            A role, a product you want built, or a research idea worth exploring. Send it over
            and I'll get back to you.
          </p>
          <a href={`mailto:${EMAIL}`} className="contact__email">
            <MailIcon size={22} />
            {EMAIL}
          </a>
          <div className="btn-row pt-8">
            <a className="btn btn-ghost btn--md" href={CV_URL} download={CV_FILENAME}>
              <DownloadIcon />
              Download résumé (PDF)
            </a>
            <a className="btn btn-ghost btn--md" href={SOCIAL.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="btn btn-ghost btn--md" href={SOCIAL.kaggle} target="_blank" rel="noreferrer">
              Kaggle
            </a>
          </div>
        </RevealWrapper>

        <RevealWrapper delay={0.1}>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {/* Web3Forms honeypot: hidden from people, tempting to bots. */}
            <input
              type="checkbox"
              name="botcheck"
              className="honeypot"
              tabIndex="-1"
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="grid grid--200 gap-18">
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input type="text" autoComplete="name" placeholder="Your name" {...fieldProps("name")} />
                {error("name")}
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  {...fieldProps("email")}
                />
                {error("email")}
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-subject">Subject</label>
              <input type="text" placeholder="What is this about?" {...fieldProps("subject")} />
              {error("subject")}
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea rows="5" placeholder="Tell me a bit about it" {...fieldProps("message")} />
              {error("message")}
            </div>

            <button type="submit" className="btn btn-accent btn--submit" disabled={sending}>
              {sending ? "Sending…" : "Send message"}
              {!sending && <ArrowRightIcon size={18} />}
            </button>

            <div aria-live="polite">
              {status === "success" && (
                <p className="form-status form-status--success">
                  Thanks, your message is on its way. I'll reply to the address you gave.
                </p>
              )}
              {status === "error" && (
                <p className="form-status form-status--error">
                  {errorMessage} You can reach me directly at{" "}
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
              )}
            </div>

            <span className="form-note">I usually reply within two working days.</span>
          </form>
        </RevealWrapper>
      </div>
    </section>
  );
}

export default Contact;
