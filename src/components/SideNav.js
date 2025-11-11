import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LOGOUT } from '../store/actionTypes';
import DashboardIcon from './icons/DashboardIcon';
import PortfolioIcon from './icons/PortfolioIcon';
import LogoutIcon from './icons/LogoutIcon';
import './SideNav.css';

const SideNav = () => {
  const dispatch = useDispatch();
  const count = useSelector((s) => Object.keys(s.portfolio.items || {}).length);
  const { pathname } = useLocation();
  return (
    <aside className="sidenav">
      <div className="sidenav-brand">CRYPTO PORTFOLIO</div>
      <nav className="sidenav-links">
        <Link className={`sidenav-link ${pathname === '/dashboard' ? 'active' : ''}`} to="/dashboard">
          <DashboardIcon className="sidenav-icon" />
          <span>Dashboard</span>
        </Link>
        <Link className={`sidenav-link ${pathname === '/portfolio' ? 'active' : ''}`} to="/portfolio">
          <PortfolioIcon className="sidenav-icon" />
          <span>Portfolio</span>
          {count > 0 ? <span className="badge">{count}</span> : null}
        </Link>
      </nav>
      <button className="btn btn-outline sidenav-logout" onClick={() => dispatch({ type: LOGOUT })}>
        <LogoutIcon className="sidenav-icon" />
        <span>Logout</span>
      </button>
    </aside>
  );
};

export default SideNav;


