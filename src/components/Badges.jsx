import classes from './Badges.module.css';

export function StatusBadge({ status }) {
  let statusClass = '';
  if (status === 'Todo') statusClass = classes.todo;
  else if (status === 'In Progress') statusClass = classes.inProgress;
  else if (status === 'Done') statusClass = classes.done;

  return (
    <span className={`badge ${classes.badge} ${statusClass}`}>
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  let priorityClass = '';
  if (priority === 'Urgent') priorityClass = classes.urgent;
  else if (priority === 'High') priorityClass = classes.high;
  else if (priority === 'Medium') priorityClass = classes.medium;
  else if (priority === 'Low') priorityClass = classes.low;
  else priorityClass = classes.noPriority;

  return (
    <span className={`badge ${classes.badge} ${priorityClass}`}>
      {priority}
    </span>
  );
}

export function LabelBadge({ label }) {
  return (
    <span className={`badge ${classes.badge} ${classes.label}`}>
      {label}
    </span>
  );
}
