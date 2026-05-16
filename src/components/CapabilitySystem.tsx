import { profile } from "@/data/profile";

export function CapabilitySystem() {
  return (
    <section className="section" id="system" aria-labelledby="system-title">
      <div className="section-heading">
        <p className="eyebrow">Operating System</p>
        <h2 id="system-title">把复杂技术变成组织可持续运行的能力。</h2>
        <p>
          主页不堆技术名词，而呈现一套面向集团型组织的信息化与智能化能力系统。
        </p>
      </div>

      <div className="capability-grid">
        {profile.capabilities.map((capability) => (
          <article className="capability-card" key={capability.title}>
            <span>{capability.eyebrow}</span>
            <h3>{capability.title}</h3>
            <p>{capability.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
