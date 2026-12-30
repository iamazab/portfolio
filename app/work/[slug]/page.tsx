import { studyFor } from "@/features/work/view-model";
import { pageMetadata } from "@/app/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases } from "@/features/work/model";
import { Header, Tags, Arrow } from "@/components/ui/Actions";
import { Contact } from "@/features/contact/Contact";
import { Example } from "@/features/work/demos/Examples";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}
async function findProject({ params }: Props) {
  const { slug } = await params;
  return studyFor(slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const { project: p, title, url } = await findProject(props);
  return pageMetadata(url, title, p.headline);
}
export default async function CaseStudy(props: Props) {
  const { project, next } = await findProject(props);
  return (
    <div id="top" className="portfolio">
      <Header />
      <main id="main" className="shell study">
        <Link href={"/#case-" + project.id}>← All projects</Link>
        <p className="kicker">
          {project.org} · {project.period}
        </p>
        <h1>{project.title}</h1>
        <p className="lead">{project.headline}</p>
        <strong className="outcome">{project.metric}</strong>
        <figure className="study-example">
          <figcaption className="kicker">
            <span data-needs-js>Interactive example · </span>Sample data
          </figcaption>
          <Example id={project.demo} title={project.title} />
        </figure>
        <h2>How I built it</h2>
        <p>{project.body}</p>
        <ul className="points">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <Tags items={project.stack} />
        <Link className="read" href={"/work/" + next.slug}>
          Next project · {next.title}
          <Arrow />
        </Link>
      </main>
      <Contact />
    </div>
  );
}
