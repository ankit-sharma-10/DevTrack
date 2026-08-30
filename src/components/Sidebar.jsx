import { NavLink } from 'react-router-dom';
import classes from './Sidebar.module.css';

function Sidebar() {
  return (
    <aside className={classes.sidebar}>
      <div className={classes.logo}>
        <img src="/favicon.svg" alt="DevTrack Logo" className={classes.logoIcon} />
        <span>DevTrack</span>
      </div>
      
      <nav className={classes.nav}>
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? `${classes.navItem} ${classes.active}` : classes.navItem}
          end
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>
          <span>Dashboard</span>
        </NavLink>
        <NavLink 
          to="/projects" 
          className={({ isActive }) => isActive ? `${classes.navItem} ${classes.active}` : classes.navItem}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 12 12 17 22 12"></polyline><polyline points="2 17 12 22 22 17"></polyline></svg>
          <span>Projects</span>
        </NavLink>
        <NavLink 
          to="/issues" 
          className={({ isActive }) => isActive ? `${classes.navItem} ${classes.active}` : classes.navItem}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>
          <span>Issues</span>
        </NavLink>
      </nav>

      <div className={classes.actions}>
        <NavLink to="/issues/new" className={classes.createBtn}>
          + New Issue
        </NavLink>
        <NavLink to="/projects/new" className={classes.createBtnAlt}>
          + New Project
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
