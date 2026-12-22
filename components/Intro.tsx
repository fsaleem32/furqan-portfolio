import { profile } from "@/data/portfolio";
import StackArt from "./StackArt";

export default function Intro() {
  return (
    <section className="wrap facts" style={{ paddingBottom: 0 }}>
      <div>
        <h2>{profile.headline}</h2>
        <p style={{ marginTop: 18 }}>{profile.summary}</p>
      </div>
      <StackArt />
    </section>
  );
}
