import { redirect } from 'react-router-dom';
import { getProjects, getProject, getIssues, getIssue, getDashboardSummary, createIssue, updateIssue, deleteIssue, getLabels, getComments, addComment, createProject } from '../data/store';

export async function dashboardLoader() {
  return await getDashboardSummary();
}

export async function projectsLoader() {
  return await getProjects();
}

export async function projectLoader({ params }) {
  const project = await getProject(params.projectId);
  if (!project) throw new Response('Not Found', { status: 404 });
  
  const issues = await getIssues({ projectId: params.projectId });
  return { project, issues };
}

export async function issuesLoader({ request }) {
  const url = new URL(request.url);
  const search = url.searchParams.get('search');
  const status = url.searchParams.get('status');
  const priority = url.searchParams.get('priority');
  const projectId = url.searchParams.get('projectId');
  const label = url.searchParams.get('label');
  
  const issues = await getIssues({ search, status, priority, projectId, label });
  const projects = await getProjects();
  const labels = await getLabels();
  
  return { issues, projects, labels, filters: { search, status, priority, projectId, label } };
}

export async function issueLoader({ params }) {
  const issue = await getIssue(params.issueId);
  if (!issue) throw new Response('Not Found', { status: 404 });
  
  const project = await getProject(issue.projectId);
  const comments = await getComments(params.issueId);
  const labels = await getLabels();
  
  return { issue, project, comments, labels };
}

export async function createIssueLoader({ params }) {
  let project = null;
  if (params.projectId) {
    project = await getProject(params.projectId);
  }
  const projects = await getProjects();
  const labels = await getLabels();
  return { project, projects, labels };
}

export async function createIssueAction({ request, params }) {
  const formData = await request.formData();
  const issueData = Object.fromEntries(formData);
  
  // handle multiple labels from form data
  const issueLabels = formData.getAll('labels');
  issueData.issueLabels = issueLabels;
  
  // If projectId is in params, use it. Otherwise, use the one from formData (dropdown)
  issueData.projectId = params.projectId || issueData.projectId;
  
  await createIssue(issueData);
  return redirect(`/projects/${issueData.projectId}`);
}

export async function createProjectAction({ request }) {
  const formData = await request.formData();
  const projectData = Object.fromEntries(formData);
  const newProject = await createProject(projectData);
  
  return redirect(`/projects/${newProject.id}`);
}

export async function updateIssueAction({ request, params }) {
  const formData = await request.formData();
  
  if (formData.get('intent') === 'delete') {
    await deleteIssue(params.issueId);
    return redirect('/issues');
  }

  if (formData.get('intent') === 'addComment') {
    await addComment(params.issueId, formData.get('message'));
    return redirect(`/issues/${params.issueId}`);
  }
  
  const updates = Object.fromEntries(formData);
  delete updates.intent;
  
  // handle multiple labels
  if (formData.has('labels')) {
    updates.labels = formData.getAll('labels');
  } else if (formData.get('intent') === 'updateDetails') {
    // If it was a details update and no labels were checked, we empty them
    updates.labels = [];
  }
  
  await updateIssue(params.issueId, updates);
  
  // Return to the page we came from, or stay on the issue
  return redirect(`/issues/${params.issueId}`);
}
