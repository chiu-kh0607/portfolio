type QualificationsSectionProps = {
  heading: { index: string; title: string; description: string };
  items: ReadonlyArray<{
    category: string;
    title: string;
    detail: string;
  }>;
};

export function QualificationsSection({ heading, items }: QualificationsSectionProps) {
  return (
    <section className="section qualifications-section" id="qualifications">
      <div className="container">
        <div className="section-head">
          <span className="section-index">{heading.index}</span>
          <div>
            <h2>{heading.title}</h2>
            <p className="lead">{heading.description}</p>
          </div>
        </div>
        <div className="qualification-list">
          {items.map((item, index) => (
            <article className="qualification-item" key={item.title}>
              <div className="qualification-marker">{String(index + 1).padStart(2, "0")}</div>
              <div>
                <span className="qualification-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
