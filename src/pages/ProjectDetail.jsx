import { useLoaderData, NavLink, Outlet, Link } from 'react-router-dom';
import IssueCard from '../components/IssueCard';
import Button from '../components/Button';
import classes from './ProjectDetail.module.css';

function ProjectDetail() {
  const { project, issues } = useLoaderData();

  return (
    <div className="page-container">
      <header className="page-header">
        <div>
          <div className={classes.projectKey}>{project.key}</div>
          <h1 className={classes.projectName}>{project.name}</h1>
          <p className={classes.projectDesc}>{project.description}</p>
        </div>
        <Button to="create-issue" variant="primary">
          + New Issue
        </Button>
      </header>

      <nav className={classes.tabs}>
        <NavLink 
          to={`/projects/${project.id}`} 
          className={({ isActive }) => isActive ? `${classes.tab} ${classes.activeTab}` : classes.tab}
          end
        >
          Issues
        </NavLink>
        <NavLink 
          to={`/projects/${project.id}/board`} 
          className={({ isActive }) => isActive ? `${classes.tab} ${classes.activeTab}` : classes.tab}
        >
          Board
        </NavLink>
      </nav>

      <div className={classes.issuesList}>
        {issues.length > 0 ? (
          issues.map(issue => <IssueCard key={issue.id} issue={issue} />)
        ) : (
          <div className={classes.emptyState}>No issues in this project yet.</div>
        )}
      </div>

      <Outlet />
    </div>
  );
}

export default ProjectDetail;
