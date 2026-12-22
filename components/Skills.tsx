import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section className="wrap" id="skills">
      <h2>Skills</h2>
      <p className="lead">What I use to take a product from design to production.</p>
      <ul className="sk">
        {skills.map(({ icon: Icon, name, text }) => (
          <li key={name}>
            <Icon className="i" aria-hidden="true" />
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
