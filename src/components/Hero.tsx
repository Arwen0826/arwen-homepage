import Image from "next/image";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">{profile.role}</p>
        <h1 id="hero-title">
          <span>连接业务系统、</span>
          <span>数据治理与 AI 落地。</span>
        </h1>
        <p className="hero-lead">{profile.heroLead}</p>
        <p className="hero-en">{profile.heroLeadEn}</p>
        <div className="hero-actions" aria-label="主要操作">
          <a className="button button-primary" href="#contact">
            联系交流
          </a>
          <a className="button button-secondary" href="#system">
            查看能力
          </a>
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="visual-shell">
          <Image
            src="/hero-ai-human-centered.png"
            alt=""
            width={1672}
            height={941}
            priority
          />
          <div className="visual-panel">
            <span>Enterprise OS</span>
            <strong>Systems · Data · AI</strong>
          </div>
        </div>
      </div>

      <dl className="hero-facts" aria-label="职业摘要">
        {profile.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.value}</dt>
            <dd>{fact.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
