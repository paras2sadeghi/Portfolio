import { notFound } from "next/navigation";
import ProjectCaseStudy from "@/components/work/ProjectCaseStudy";
import { getProject, projects, workHref } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const url = workHref(slug);
  const image = `/images/og/${slug}.jpg`;
  return {
    title: `${project.name} case study`,
    description: project.caseStudy.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: `${project.name} · Parastoo Sadeghi`,
      description: project.caseStudy.headline,
      url,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${project.name}, designed by Parastoo Sadeghi`,
        },
      ],
    },
  };
}

export default async function WorkProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectCaseStudy project={project} />;
}
