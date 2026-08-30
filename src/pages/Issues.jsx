import { useLoaderData, Form, useSubmit } from 'react-router-dom';
import IssueCard from '../components/IssueCard';
import Button from '../components/Button';
import classes from './Issues.module.css';

function Issues() {
  const { issues, projects, labels, filters } = useLoaderData();
  const submit = useSubmit();

  function handleChange(event) {
    submit(event.currentTarget.form);
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>All Issues</h1>
      </header>

      <div className={classes.controls}>
        <Form className={classes.filtersForm}>
          <div className={classes.searchBox}>
            <input 
              type="search" 
              name="search" 
              placeholder="Search issues..." 
              defaultValue={filters.search || ''}
              onChange={(e) => {
                // Debounce search slightly (or just submit on every keystroke if fast enough)
                if (window.searchTimeout) clearTimeout(window.searchTimeout);
                window.searchTimeout = setTimeout(() => {
                  handleChange(e);
                }, 300);
              }}
            />
          </div>

          <select name="projectId" defaultValue={filters.projectId || ''} onChange={handleChange}>
            <option value="">All Projects</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <select name="status" defaultValue={filters.status || ''} onChange={handleChange}>
            <option value="">All Statuses</option>
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>

          <select name="priority" defaultValue={filters.priority || ''} onChange={handleChange}>
            <option value="">All Priorities</option>
            <option value="Urgent">Urgent</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
            <option value="No Priority">No Priority</option>
          </select>

          <select name="label" defaultValue={filters.label || ''} onChange={handleChange}>
            <option value="">All Labels</option>
            {labels.map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          
          <Button type="button" variant="secondary" onClick={() => submit(null)}>
            Clear Filters
          </Button>
        </Form>
      </div>

      <div className={classes.issuesList}>
        {issues.length > 0 ? (
          issues.map(issue => <IssueCard key={issue.id} issue={issue} />)
        ) : (
          <div className={classes.emptyState}>No issues match your filters.</div>
        )}
      </div>
    </div>
  );
}

export default Issues;
