import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section className="wrap" id="work">
      <h2>Selected client work</h2>
      <p className="lead">Platforms for security, sales, trading, healthcare and retail.</p>
      <ul className="grid" id="grid">
        {projects.map(({ icon: Icon, name, context, text, tags }) => (
          <li key={name}>
            <Icon className="i" aria-hidden="true" />
            <h3>{name}</h3>
            <small>{context}</small>
            <p>{text}</p>
            <div className="tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
