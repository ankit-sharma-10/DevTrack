import { Link } from 'react-router-dom';
import { StatusBadge, PriorityBadge, LabelBadge } from './Badges';
import classes from './IssueCard.module.css';

function IssueCard({ issue }) {
  return (
    <Link to={`/issues/${issue.id}`} className={classes.card}>
      <div className={classes.header}>
        <span className={classes.id}>{issue.id}</span>
      </div>
      <h3 className={classes.title}>{issue.title}</h3>
      <div className={classes.footer}>
        <div className={classes.badges}>
          <StatusBadge status={issue.status} />
          <PriorityBadge priority={issue.priority} />
        </div>
        {issue.labels && issue.labels.length > 0 && (
          <div className={classes.labels}>
            {issue.labels.map(label => (
              <LabelBadge key={label} label={label} />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}

export default IssueCard;
