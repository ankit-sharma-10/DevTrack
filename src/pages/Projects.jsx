import { useLoaderData, Link } from 'react-router-dom';
import classes from './Projects.module.css';

function Projects() {
  const projects = useLoaderData();

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Projects</h1>
      </header>

      {projects && projects.length > 0 ? (
        <div className={classes.projectsGrid}>
          {projects.map(project => (
            <Link key={project.id} to={`/projects/${project.id}`} className={classes.projectCard}>
              <div className={classes.projectHeader}>
                <h2 className={classes.projectName}>{project.name}</h2>
                <span className={classes.projectKey}>{project.key}</span>
              </div>
              <p className={classes.projectDescription}>{project.description}</p>
              <div className={classes.projectFooter}>
                <span className={classes.projectStatus}>{project.status}</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className={classes.emptyState}>No projects found.</div>
      )}
    </div>
  );
}

export default Projects;
