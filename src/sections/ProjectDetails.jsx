import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import projectsData from "../data/projectsData.js";
import "./ProjectDetails.css";

function ProjectDetails() {
  const { slug } = useParams();

  const projectIndex = projectsData.findIndex(
    (project) => project.slug === slug
  );

  const project = projectsData[projectIndex];

  if (!project) {
    return (
      <main className="project-not-found">
        <h1>Project not found</h1>
        <Link to="/">Back to Home</Link>
      </main>
    );
  }

  const previousProject =
    projectsData[
      (projectIndex - 1 + projectsData.length) % projectsData.length
    ];

  const nextProject =
    projectsData[(projectIndex + 1) % projectsData.length];

  return (
    <main className="project-details">
      <div className="project-details-top">
        <Link to="/#projects" className="back-to-projects">
          <ArrowLeft size={18} />
          Back to Projects
        </Link>

        <span>Selected Work / {String(project.id).padStart(2, "0")}</span>
      </div>

      <section className="project-details-hero">
        <p className="project-details-category">{project.category}</p>

        <h1>{project.name}</h1>

        <p className="project-details-description">
          {project.description}
        </p>

        <div className="project-details-image">
          <img src={project.image} alt={`${project.name} project preview`} />
        </div>
      </section>

      <section className="project-information">
        <div>
          <span className="project-info-label">About the project</span>
          <h2>{project.name}</h2>
          <p>{project.description}</p>
        </div>

        <div className="project-info-column">
          <span className="project-info-label">Services</span>
          {project.services.map((service) => (
            <p key={service}>{service}</p>
          ))}
        </div>

        <div className="project-info-column">
          <span className="project-info-label">Technologies</span>
          {project.technologies.map((technology) => (
            <p key={technology}>{technology}</p>
          ))}
        </div>
      </section>

<div className="project-live-link">
  <Link to="/#projects">
    <ArrowLeft size={18} />
    Explore More Projects
  </Link>
</div>

      <nav className="project-navigation">
        <Link to={`/projects/${previousProject.slug}`}>
          <span>Previous Project</span>
          <strong>
            <ArrowLeft size={18} /> {previousProject.name}
          </strong>
        </Link>

        <Link to={`/projects/${nextProject.slug}`}>
          <span>Next Project</span>
          <strong>
            {nextProject.name} <ArrowRight size={18} />
          </strong>
        </Link>
      </nav>
    </main>
  );
}

export default ProjectDetails;