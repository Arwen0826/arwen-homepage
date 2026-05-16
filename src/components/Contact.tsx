import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div>
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">期待与合适的机会交流。</h2>
        <p>
          这里保留为占位信息。后续可以替换为真实邮箱、职业主页链接或适合公开展示的联系方式。
        </p>
      </div>

      <address className="contact-card">
        {profile.contacts.map((item) =>
          item.href ? (
            <a href={item.href} key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </a>
          ) : (
            <div key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          )
        )}
      </address>
    </section>
  );
}
