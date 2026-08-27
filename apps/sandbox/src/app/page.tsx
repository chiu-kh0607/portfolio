import { experiments } from "@/data/experiments";
import Counter from "./counter";

export default function SandboxHome() {
  return <main><header>
    <p className="kicker">PERSONAL LAB / 001</p><h1>Sandbox</h1>
    <p className="intro">完成品になる前のアイデアを、触れる形で置いておく実験場。</p>
  </header><section aria-labelledby="experiments-heading">
    <h2 id="experiments-heading">Experiments</h2>
    {experiments.map((experiment) => <article className="experiment" key={experiment.id}>
      <div><span>001</span><h3>{experiment.title}</h3><p>{experiment.description}</p></div>
      {experiment.id === "counter" && <Counter />}
    </article>)}
  </section></main>;
}
