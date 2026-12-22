import { products } from "@/data/portfolio";

export default function Products() {
  return (
    <section className="ownband">
      <div className="wrap">
        <h2>Products of my own</h2>
        <p className="lead">What I design, build and run for myself, outside client work.</p>
        <ul className="own">
          {products.map(({ icon: Icon, name, text, stack, status }) => (
            <li key={name}>
              <h3><Icon className="i" aria-hidden="true" />{name}</h3>
              <div><p>{text}</p><small>{stack}</small></div>
              <b>{status}</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
