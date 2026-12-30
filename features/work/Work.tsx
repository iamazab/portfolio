import Link from "next/link";
import { cases } from "./model";
import { Arrow } from "@/components/ui/Actions";
import { Example } from "./demos/Examples";

export function Work() {
  return (
    <section className="shell block" id="work">
      <p className="kicker">Portfolio / 01</p>
      <div className="work-intro">
        <h2>Selected work</h2>
        <p>
          <span data-needs-js>Try a feature from each project. </span>The demos
          use sample data.
        </p>
      </div>
      <div className="projects">
        {cases.map((project) => (
          <article
            key={project.slug}
            id={"case-" + project.id}
            aria-labelledby={project.slug}
            data-enter
          >
            <Example id={project.demo} title={project.title} />
            <div className="description">
              <p className="kicker">
                {project.org} · {project.period}
              </p>
              <h3 id={project.slug}>{project.title}</h3>
              <p>{project.headline}</p>
              <strong>{project.metric}</strong>
              <Link
                className="read"
                href={"/work/" + project.slug}
                aria-label={"Read case study, " + project.title}
              >
                Read case study <Arrow />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
