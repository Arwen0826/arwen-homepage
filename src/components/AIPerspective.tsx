import { profile } from "@/data/profile";

export function AIPerspective() {
  return (
    <section className="section perspective" id="perspective" aria-labelledby="perspective-title">
      <div className="section-heading">
        <p className="eyebrow">AI Perspective</p>
        <h2 id="perspective-title">关注 AI 如何进入业务，而不是停留在演示。</h2>
      </div>

      <div className="perspective-grid">
        {profile.perspectives.map((item, index) => (
          <article key={item.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <ul className="keyword-row" aria-label="职业关键词">
        {profile.keywords.map((keyword) => (
          <li key={keyword}>{keyword}</li>
        ))}
      </ul>
    </section>
  );
}
