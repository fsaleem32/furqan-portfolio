import Image from "next/image";
import { profile } from "@/data/portfolio";
import GoldDust from "./GoldDust";
import ThemeToggle from "./ThemeToggle";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <GoldDust />
      <div className="wrap">
        <nav aria-label="Main">
          <a className="me" href="#top">{profile.shortName}</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#career">Career</a>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </nav>
        <div className="stage">
          <div className="say">
            <h1>{profile.name}</h1>
            <p>{profile.intro}</p>
            <div className="go">
              <a href="#work">See my work</a>
              <a href="#contact">Contact me</a>
            </div>
          </div>
          <figure className="me-pic">
            <Image src={profile.photo} width={529} height={760} alt={`Portrait of ${profile.name}`} priority />
          </figure>
        </div>
      </div>
    </header>
  );
}
