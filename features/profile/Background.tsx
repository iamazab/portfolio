import Image from "next/image";
import { expertise, principles, timeline } from "@/features/profile/model";
import { Tags } from "@/components/ui/Actions";
export function Skills() {
  return (
    <section id="skills" className="shell block split">
      <div>
        <p className="kicker">Expertise / 02</p>
        <h2>Skills</h2>
      </div>
      <div>
        {expertise.map((group) => (
          <details key={group.key}>
            <summary>{group.label}</summary>
            <p>{group.blurb}</p>
            <Tags items={group.items} />
          </details>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="shell block split">
      <div>
        <p className="kicker">Background / 03</p>
        <h2>About me</h2>
        <Image
          src="/max-portrait.webp"
          className="portrait"
          alt="Mohamed Azab"
          width={900}
          height={900}
          sizes="(max-width: 760px) 90px, (max-width: 1200px) 28vw, 380px"
        />
      </div>
      <div>
        <p className="lead">
          I’m Mohamed Azab. Most people call me Max. At Hivemind AI, I work on
          both sides of a hiring platform, from the interviews candidates take
          to the tools recruiters use to review them.
        </p>
        <p>
          I work remotely from Cairo, Egypt. I speak Arabic natively and English
          professionally, with elementary French and Spanish.
        </p>
        <h3>Experience &amp; education</h3>
        {timeline.map((job) => (
          <div data-enter className="job" key={job.org}>
            <p className="kicker">{job.period}</p>
            <h4>
              {job.role} <span>{job.org}</span>
            </h4>
            <p>{job.text}</p>
          </div>
        ))}
        <details>
          <summary>How I work</summary>
          {principles.map((item) => (
            <div className="job" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          ))}
        </details>
      </div>
    </section>
  );
}
