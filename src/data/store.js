// Initial Mock Data
const defaultProjects = [
  { id: 'WEB', name: 'Website Redesign', key: 'WEB', description: 'Redesign the company marketing website.', status: 'Active' },
  { id: 'APP', name: 'Mobile App', key: 'APP', description: 'React Native mobile application.', status: 'Active' },
  { id: 'API', name: 'API Platform', key: 'API', description: 'Core API services for third party integrators.', status: 'Active' }
];

const defaultIssues = [
  { id: 'WEB-1', projectId: 'WEB', title: 'Fix mobile navigation', description: 'The mobile navigation overlaps the content on smaller screens.', status: 'In Progress', priority: 'High', labels: ['Bug', 'Frontend'] },
  { id: 'WEB-2', projectId: 'WEB', title: 'Improve landing page performance', description: 'Optimize images and lazy load components.', status: 'Todo', priority: 'Medium', labels: ['Performance', 'Frontend'] },
  { id: 'WEB-3', projectId: 'WEB', title: 'Add dark mode', description: 'Implement a dark mode toggle based on user preference.', status: 'Todo', priority: 'Low', labels: ['Feature', 'UI'] },
  { id: 'WEB-4', projectId: 'WEB', title: 'Fix responsive header', description: 'Header breaks on 1024px screens.', status: 'Done', priority: 'High', labels: ['Bug', 'UI'] },
  
  { id: 'APP-1', projectId: 'APP', title: 'Improve onboarding flow', description: 'Make the initial screens more intuitive.', status: 'In Progress', priority: 'Medium', labels: ['Feature', 'UI'] },
  { id: 'APP-2', projectId: 'APP', title: 'Fix notification settings', description: 'Users cannot disable push notifications.', status: 'Todo', priority: 'Urgent', labels: ['Bug', 'Backend'] },
  
  { id: 'API-1', projectId: 'API', title: 'Improve error responses', description: 'Standardize the error payload format across all endpoints.', status: 'Done', priority: 'Medium', labels: ['Feature', 'Backend'] },
  { id: 'API-2', projectId: 'API', title: 'Add request logging', description: 'Log all incoming requests for audit purposes.', status: 'Todo', priority: 'Low', labels: ['Feature', 'Backend'] },
];

const defaultLabels = ['Bug', 'Feature', 'Frontend', 'Backend', 'UI', 'Performance', 'Documentation'];

const defaultComments = [
  { id: 'c1', issueId: 'WEB-1', author: 'Alex', message: 'This happens below 768px.', timestamp: new Date(Date.now() - 86400000).toISOString() },
  { id: 'c2', issueId: 'WEB-1', author: 'Sam', message: 'I will take a look today.', timestamp: new Date(Date.now() - 3600000).toISOString() }
];

const defaultIssueCounters = {
  'WEB': 5,
  'APP': 3,
  'API': 3
};

// State Variables
let projects = [];
let issues = [];
let labels = [];
let comments = [];
let issueCounters = {};

// Local Storage Keys
const STORAGE_KEY = 'devtrack_data';

// Load Data from Local Storage or fallback to defaults
const loadData = () => {
  const storedData = localStorage.getItem(STORAGE_KEY);
  if (storedData) {
    try {
      const parsed = JSON.parse(storedData);
      projects = parsed.projects || defaultProjects;
      issues = parsed.issues || defaultIssues;
      labels = parsed.labels || defaultLabels;
      comments = parsed.comments || defaultComments;
      issueCounters = parsed.issueCounters || defaultIssueCounters;
      return;
    } catch (e) {
      console.error('Failed to parse local storage data', e);
    }
  }
  
  // Fallback
  projects = [...defaultProjects];
  issues = [...defaultIssues];
  labels = [...defaultLabels];
  comments = [...defaultComments];
  issueCounters = { ...defaultIssueCounters };
};

// Save Data to Local Storage
const saveData = () => {
  const dataToStore = {
    projects,
    issues,
    labels,
    comments,
    issueCounters
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToStore));
};

// Initialize
loadData();

// --- Store API ---

export const getProjects = async () => {
  return [...projects];
};

export const getProject = async (projectId) => {
  return projects.find(p => p.id === projectId) || null;
};

export const getIssues = async (filters = {}) => {
  let filtered = [...issues];
  
  if (filters.projectId) {
    filtered = filtered.filter(i => i.projectId === filters.projectId);
  }
  if (filters.status) {
    filtered = filtered.filter(i => i.status === filters.status);
  }
  if (filters.priority) {
    filtered = filtered.filter(i => i.priority === filters.priority);
  }
  if (filters.label) {
    filtered = filtered.filter(i => i.labels.includes(filters.label));
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(i => i.title.toLowerCase().includes(q) || i.id.toLowerCase().includes(q));
  }
  
  return filtered;
};

export const getIssue = async (issueId) => {
  return issues.find(i => i.id === issueId) || null;
};

export const getLabels = async () => {
  return [...labels];
};

export const getComments = async (issueId) => {
  return comments.filter(c => c.issueId === issueId);
};

export const createIssue = async (issueData) => {
  const { projectId, title, description, status, priority, issueLabels } = issueData;
  const projectCounter = issueCounters[projectId] || 1;
  const newId = `${projectId}-${projectCounter}`;
  issueCounters[projectId] = projectCounter + 1;
  
  const newIssue = {
    id: newId,
    projectId,
    title,
    description: description || '',
    status: status || 'Todo',
    priority: priority || 'No Priority',
    labels: issueLabels || []
  };
  
  issues = [newIssue, ...issues];
  saveData();
  return newIssue;
};

export const updateIssue = async (issueId, updates) => {
  issues = issues.map(issue => {
    if (issue.id === issueId) {
      return { ...issue, ...updates };
    }
    return issue;
  });
  saveData();
  return await getIssue(issueId);
};

export const deleteIssue = async (issueId) => {
  issues = issues.filter(i => i.id !== issueId);
  comments = comments.filter(c => c.issueId !== issueId);
  saveData();
  return true;
};

export const addComment = async (issueId, message) => {
  const newComment = {
    id: `c${Date.now()}`,
    issueId,
    author: 'Alex',
    message,
    timestamp: new Date().toISOString()
  };
  comments = [...comments, newComment];
  saveData();
  return newComment;
};

export const getDashboardSummary = async () => {
  const todo = issues.filter(i => i.status === 'Todo').length;
  const inProgress = issues.filter(i => i.status === 'In Progress').length;
  const done = issues.filter(i => i.status === 'Done').length;
  
  return {
    totalProjects: projects.length,
    totalIssues: issues.length,
    todo,
    inProgress,
    done,
    recentIssues: issues.slice(0, 5)
  };
};

export const createProject = async (projectData) => {
  const newId = projectData.key.toUpperCase();
  const newProject = {
    id: newId,
    name: projectData.name,
    key: projectData.key.toUpperCase(),
    description: projectData.description || '',
    status: 'Active'
  };
  
  projects = [newProject, ...projects];
  issueCounters[newId] = 1;
  saveData();
  return newProject;
};
