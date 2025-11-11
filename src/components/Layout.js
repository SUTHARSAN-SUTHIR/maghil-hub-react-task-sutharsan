import SideNav from './SideNav';
import LoaderOverlay from './LoaderOverlay';
import './SideNav.css';
import './LoaderOverlay.css';

const Layout = ({ children }) => {
  return (
    <div>
      <SideNav />
      <LoaderOverlay />
      <div className="with-sidenav">
        {children}
      </div>
    </div>
  );
};

export default Layout;


