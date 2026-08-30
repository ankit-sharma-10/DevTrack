import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';

import AppLayout from './layouts/AppLayout';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Board from './pages/Board';
import Issues from './pages/Issues';
import IssueDetail from './pages/IssueDetail';
import IssueForm from './pages/IssueForm';
import ProjectForm from './pages/ProjectForm';
import ErrorBoundary from './components/ErrorBoundary';

import { 
  dashboardLoader, 
  projectsLoader, 
  projectLoader, 
  issuesLoader, 
  issueLoader, 
  createIssueLoader,
  createIssueAction,
  updateIssueAction,
  createProjectAction
} from './routes/loaders';

import './index.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        element: <Dashboard />,
        loader: dashboardLoader,
      },
      {
        path: 'projects',
        element: <Projects />,
        loader: projectsLoader,
      },
      {
        path: 'projects/new',
        element: <ProjectForm />,
        action: createProjectAction,
      },
      {
        path: 'projects/:projectId',
        element: <ProjectDetail />,
        loader: projectLoader,
        children: [
          {
            path: 'create-issue',
            element: <IssueForm />,
            loader: createIssueLoader,
            action: createIssueAction,
          }
        ]
      },
      {
        path: 'projects/:projectId/board',
        element: <Board />,
        loader: projectLoader,
      },
      {
        path: 'issues',
        element: <Issues />,
        loader: issuesLoader,
      },
      {
        path: 'issues/new',
        element: <IssueForm />,
        loader: createIssueLoader,
        action: createIssueAction,
      },
      {
        path: 'issues/:issueId',
        element: <IssueDetail />,
        loader: issueLoader,
        action: updateIssueAction,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
