import { useLoaderData, Form, Link } from 'react-router-dom';
import { StatusBadge, PriorityBadge, LabelBadge } from '../components/Badges';
import Button from '../components/Button';
import classes from './IssueDetail.module.css';

function IssueDetail() {
  const { issue, project, comments, labels } = useLoaderData();

  return (
    <div className="page-container">
      <div className={classes.breadcrumb}>
        <Link to={`/projects/${project.id}`}>{project.key}</Link>
        <span>/</span>
        <span>{issue.id}</span>
      </div>

      <div className={classes.layout}>
        <div className={classes.mainContent}>
          <header className={classes.header}>
            <h1 className={classes.title}>{issue.title}</h1>
          </header>

          <div className={classes.description}>
            {issue.description ? (
              <p>{issue.description}</p>
            ) : (
              <p className={classes.emptyDesc}>No description provided.</p>
            )}
          </div>

          <div className={classes.commentsSection}>
            <h3>Comments</h3>
            <div className={classes.commentsList}>
              {comments.length > 0 ? (
                comments.map(comment => (
                  <div key={comment.id} className={classes.commentCard}>
                    <div className={classes.commentHeader}>
                      <span className={classes.commentAuthor}>{comment.author}</span>
                      <span className={classes.commentTime}>{new Date(comment.timestamp).toLocaleString()}</span>
                    </div>
                    <p className={classes.commentBody}>{comment.message}</p>
                  </div>
                ))
              ) : (
                <div className={classes.emptyComments}>No comments yet.</div>
              )}
            </div>

            <Form method="post" className={classes.commentForm}>
              <input type="hidden" name="intent" value="addComment" />
              <textarea 
                name="message" 
                placeholder="Leave a comment..." 
                rows="3"
                required 
              />
              <div className={classes.commentActions}>
                <Button type="submit" variant="primary">Comment</Button>
              </div>
            </Form>
          </div>
        </div>

        <aside className={classes.sidebar}>
          <Form method="post" className={classes.editForm}>
            <input type="hidden" name="intent" value="updateDetails" />
            
            <div className={classes.fieldGroup}>
              <label>Status</label>
              <select name="status" defaultValue={issue.status} onChange={(e) => e.target.form.requestSubmit()}>
                <option value="Todo">Todo</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>

            <div className={classes.fieldGroup}>
              <label>Priority</label>
              <select name="priority" defaultValue={issue.priority} onChange={(e) => e.target.form.requestSubmit()}>
                <option value="No Priority">No Priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>

            <div className={classes.fieldGroup}>
              <label>Labels</label>
              <div className={classes.labelsContainer}>
                {labels.map(label => (
                  <label key={label} className={classes.labelOption}>
                    <input 
                      type="checkbox" 
                      name="labels" 
                      value={label} 
                      defaultChecked={issue.labels.includes(label)}
                      onChange={(e) => e.target.form.requestSubmit()}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>
          </Form>

          <div className={classes.dangerZone}>
            <Form method="post" onSubmit={(e) => {
              if(!window.confirm('Are you sure you want to delete this issue? This action cannot be undone.')) {
                e.preventDefault();
              }
            }}>
              <input type="hidden" name="intent" value="delete" />
              <button type="submit" className={classes.btnDanger}>Delete Issue</button>
            </Form>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default IssueDetail;
