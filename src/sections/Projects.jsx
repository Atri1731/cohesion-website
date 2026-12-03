
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Projects.css";
import projectsData from "../data/ProjectsData.js";

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <motion.div
        className="projects-heading"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="projects-eyebrow">SELECTED WORK</span>
        <h2>
          My Projects<span>.</span>
        </h2>
        <p>
          A selection of digital experiences crafted with creativity,
          strategy and attention to detail.
        </p>
      </motion.div>

      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <motion.div
            className="project-card"
            key={project.id}
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.7,
              delay: (index % 2) * 0.12,
            }}
          >
            <Link
              to={`/projects/${project.slug}`}
              className={`project-card-link ${project.className}`}
            >
              <div className="project-image-wrapper">
                <img
                  src={project.image}
                  alt={`${project.name} website preview`}
                  className="project-image"
                  loading="lazy"
                />

                <div className="project-overlay">
                  <span className="project-open-icon">
                    <ArrowUpRight size={26} />
                  </span>
                  <span className="project-view-text">
                    View Project
                  </span>
                </div>
              </div>

              <div className="project-info">
                <div>
                  <span className="project-type">{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.category}</p>
                </div>

                <span className="project-arrow">
                  <ArrowUpRight size={23} />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="projects-view-more"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Link to="/projects/tektura">
          View Featured Project
          <ArrowUpRight size={20} />
        </Link>
      </motion.div>
    </section>
  );
}

export default Projects;
