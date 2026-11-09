export default function SectionHeading({ eyebrow, title, subtitle, action, as: Tag = 'h2' }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
        <Tag className="section-title">{title}</Tag>
        {subtitle && <p className="section-sub">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
