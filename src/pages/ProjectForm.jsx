import { Form, useNavigate } from 'react-router-dom';
import Modal from '../components/Modal';
import Button from '../components/Button';
import classes from './ProjectForm.module.css';

function ProjectForm() {
  const navigate = useNavigate();

  function cancelHandler() {
    navigate('..');
  }

  return (
    <Modal>
      <Form method="post" className={classes.form}>
        <h2>Create Project</h2>
        <p className={classes.subtitle}>Start a new project board</p>

        <p>
          <label htmlFor="name">Project Name</label>
          <input type="text" id="name" name="name" required autoFocus placeholder="e.g. Website Redesign" />
        </p>

        <p>
          <label htmlFor="key">Project Key (Prefix)</label>
          <input type="text" id="key" name="key" required maxLength="5" placeholder="e.g. WEB" style={{textTransform: 'uppercase'}} />
        </p>

        <p>
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" rows={3} placeholder="Brief description of the project..." />
        </p>

        <div className={classes.actions}>
          <Button variant="secondary" onClick={cancelHandler}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Create Project
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default ProjectForm;
