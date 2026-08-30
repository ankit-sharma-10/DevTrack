import { useLoaderData } from 'react-router-dom';
import IssueCard from '../components/IssueCard';
import classes from './Dashboard.module.css';

function Dashboard() {
  const summary = useLoaderData();

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Dashboard</h1>
      </header>

      <section className={classes.statsGrid}>
        <div className={classes.statCard}>
          <h3 className={classes.statTitle}>Projects</h3>
          <p className={classes.statValue}>{summary.totalProjects}</p>
        </div>
        <div className={classes.statCard}>
          <h3 className={classes.statTitle}>Total Issues</h3>
          <p className={classes.statValue}>{summary.totalIssues}</p>
        </div>
        <div className={classes.statCard}>
          <h3 className={classes.statTitle}>Todo Issues</h3>
          <p className={classes.statValue}>{summary.todo}</p>
        </div>
        <div className={classes.statCard}>
          <h3 className={classes.statTitle}>In Progress Issues</h3>
          <p className={classes.statValue}>{summary.inProgress}</p>
        </div>
        <div className={classes.statCard}>
          <h3 className={classes.statTitle}>Done Issues</h3>
          <p className={classes.statValue}>{summary.done}</p>
        </div>
      </section>

      <section className={classes.recentSection}>
        <h2>Recent Issues</h2>
        {summary.recentIssues && summary.recentIssues.length > 0 ? (
          <div className={classes.issuesList}>
            {summary.recentIssues.map(issue => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        ) : (
          <div className={classes.emptyState}>No recent issues found.</div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
