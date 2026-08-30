import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import classes from './AppLayout.module.css';

function AppLayout() {
  return (
    <div className={classes.app}>
      <Sidebar />
      <main className={classes.mainContent}>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
