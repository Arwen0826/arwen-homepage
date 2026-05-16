import { profile } from "@/data/profile";

export function SelectedImpact() {
  return (
    <section className="section impact" id="impact" aria-labelledby="impact-title">
      <div className="section-heading compact">
        <p className="eyebrow">Selected Impact</p>
        <h2 id="impact-title">用少量代表成果说明真实价值。</h2>
      </div>

      <div className="impact-list">
        {profile.impacts.map((impact) => (
          <article key={impact.title}>
            <span>{impact.metric}</span>
            <h3>{impact.title}</h3>
            <p>{impact.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
