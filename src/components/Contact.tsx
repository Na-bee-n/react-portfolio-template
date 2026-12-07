import React from "react";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import "../assets/styles/Contact.scss";

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-panel">
        <div className="contact-copy">
          <p className="eyebrow">LET’S CONNECT</p>
          <h2>Have an interesting AI problem?</h2>
          <p>
            I’m interested in AI/ML opportunities and graduate study in Computer Science, with a
            specialization in AI/ML. Reach out and let’s talk.
          </p>
          <a className="button button-primary" href="mailto:shresthanabin798@gmail.com">
            Send me an email <ArrowOutwardIcon />
          </a>
        </div>
        <div className="contact-details">
          <a href="mailto:shresthanabin798@gmail.com">
            <EmailOutlinedIcon />
            <span><small>Email</small>shresthanabin798@gmail.com</span>
          </a>
          <a href="tel:+9779821331064">
            <PhoneOutlinedIcon />
            <span><small>Phone</small>+977 9821331064</span>
          </a>
          <div>
            <LocationOnOutlinedIcon />
            <span><small>Based in</small>Kathmandu, Nepal</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
