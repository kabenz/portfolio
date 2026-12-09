import { useEffect, useRef } from "react";
import ProfileCard from "../ProfileCard/ProfileCard";
import profile from "../../data/profile";
import "./Contact.css";

export default function Contact() {
  const sectionRef = useRef(null);
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Platform engineering")}`;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.1 },
    );
    const els = sectionRef.current?.querySelectorAll(".fade-in");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="contact section" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">
            What are your teams trying to ship faster?
          </h2>
          <p className="section-subtitle">
            If you&apos;re hiring for a Senior or Lead platform role, or your
            teams spend more time waiting on pipelines than shipping, I&apos;d
            like to hear about it. A short email is enough.
          </p>
        </div>

        <div className="contact__cta fade-in">
          <a href={mailto} className="btn btn--primary">
            Send me an email
          </a>
        </div>

        <div className="contact__grid">
          <div className="contact__info fade-in">
            <ProfileCard profile={profile} context="web" />
          </div>
        </div>
      </div>
    </section>
  );
}
