import { contacts, profile } from "@/data/portfolio";
import GoldDust from "./GoldDust";

export default function Contact() {
  return (
    <footer className="end" id="contact">
      <GoldDust />
      <div className="wrap">
        <div>
          <h2>Have something to build?</h2>
          <p>{profile.contactText}</p>
        </div>
        <ul id="links">
          {contacts.map(({ label, text, href }) => (
            <li key={label}><span>{label}</span><a href={href}>{text}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
