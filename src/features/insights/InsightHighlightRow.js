export default function InsightHighlightRow({ title, description }) {
  return (
    <div className="py-2.5">
      <h4 className="mb-0.5 text-base">{title}</h4>
      <p className="text-muted">{description}</p>
    </div>
  );
}