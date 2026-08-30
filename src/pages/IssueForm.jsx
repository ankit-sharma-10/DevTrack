import { useLoaderData, Form, useNavigate } from 'react-router-dom';
import Modal from '../components/Modal';
import Button from '../components/Button';
import classes from './IssueForm.module.css';

function IssueForm() {
  const { project, projects, labels } = useLoaderData();
  const navigate = useNavigate();

  function cancelHandler() {
    navigate('..');
  }

  return (
    <Modal>
      <Form method="post" className={classes.form}>
        <h2>Create Issue</h2>
        {project ? (
          <p className={classes.subtitle}>in {project.name}</p>
        ) : (
          <p className={classes.subtitle}>Create a new global issue</p>
        )}

        {!project && projects && (
          <p>
            <label htmlFor="projectId">Project</label>
            <select id="projectId" name="projectId" required>
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </p>
        )}

        <p>
          <label htmlFor="title">Title</label>
          <input type="text" id="title" name="title" required autoFocus />
        </p>

        <p>
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" rows={4} />
        </p>

        <div className={classes.row}>
          <p className={classes.flex1}>
            <label htmlFor="status">Status</label>
            <select id="status" name="status">
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </p>

          <p className={classes.flex1}>
            <label htmlFor="priority">Priority</label>
            <select id="priority" name="priority">
              <option value="No Priority">No Priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </p>
        </div>

        <fieldset className={classes.labelsFieldset}>
          <legend>Labels</legend>
          <div className={classes.labelsGrid}>
            {labels.map(label => (
              <label key={label} className={classes.labelOption}>
                <input type="checkbox" name="labels" value={label} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className={classes.actions}>
          <Button variant="secondary" onClick={cancelHandler}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Create Issue
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default IssueForm;
