import { useLoaderData, NavLink, Link } from 'react-router-dom';
import IssueCard from '../components/IssueCard';
import Button from '../components/Button';
import classes from './Board.module.css';
import projectClasses from './ProjectDetail.module.css';

function Board() {
  const { project, issues } = useLoaderData();

  const todoIssues = issues.filter(i => i.status === 'Todo');
  const inProgressIssues = issues.filter(i => i.status === 'In Progress');
  const doneIssues = issues.filter(i => i.status === 'Done');

  return (
    <div className="page-container">
      <header className="page-header">
        <div>
          <div className={projectClasses.projectKey}>{project.key}</div>
          <h1 className={projectClasses.projectName}>{project.name}</h1>
          <p className={projectClasses.projectDesc}>{project.description}</p>
        </div>
        <Button to={`/projects/${project.id}/create-issue`} variant="primary">
          + New Issue
        </Button>
      </header>

      <nav className={projectClasses.tabs}>
        <NavLink 
          to={`/projects/${project.id}`} 
          className={({ isActive }) => isActive ? `${projectClasses.tab} ${projectClasses.activeTab}` : projectClasses.tab}
          end
        >
          Issues
        </NavLink>
        <NavLink 
          to={`/projects/${project.id}/board`} 
          className={({ isActive }) => isActive ? `${projectClasses.tab} ${projectClasses.activeTab}` : projectClasses.tab}
        >
          Board
        </NavLink>
      </nav>

      <div className={classes.board}>
        <div className={classes.column}>
          <div className={classes.columnHeader}>
            <h3>Todo</h3>
            <span className={classes.count}>{todoIssues.length}</span>
          </div>
          <div className={classes.columnContent}>
            {todoIssues.map(issue => <IssueCard key={issue.id} issue={issue} />)}
          </div>
        </div>

        <div className={classes.column}>
          <div className={classes.columnHeader}>
            <h3>In Progress</h3>
            <span className={classes.count}>{inProgressIssues.length}</span>
          </div>
          <div className={classes.columnContent}>
            {inProgressIssues.map(issue => <IssueCard key={issue.id} issue={issue} />)}
          </div>
        </div>

        <div className={classes.column}>
          <div className={classes.columnHeader}>
            <h3>Done</h3>
            <span className={classes.count}>{doneIssues.length}</span>
          </div>
          <div className={classes.columnContent}>
            {doneIssues.map(issue => <IssueCard key={issue.id} issue={issue} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Board;
