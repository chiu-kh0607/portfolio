type ContactSectionProps = {
  contact: { index: string; title: string; description: string; button: string };
};

export function ContactSection({ contact }: ContactSectionProps) {
  return (
    <section className="section" id="contact">
      <div className="container contact-box">
        <div>
          <span className="section-index">{contact.index}</span>
          <h2>
            {contact.title.split("\n").map((line, index) => (
              <span key={line}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </h2>
          <p className="lead">{contact.description}</p>
        </div>
        <div className="contact-links">
          <a className="button" href="mailto:javechiu@gmail.com">
            {contact.button}
          </a>
          <a href="https://github.com/chiu-kh0607" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/kwok-ho-chiu-9869b91b6/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
