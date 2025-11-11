import { useSelector } from 'react-redux';
import './LoaderOverlay.css';

const LoaderOverlay = () => {
  const globalLoading = useSelector((s) => s.ui.globalLoading);
  const isRefreshing = useSelector((s) => s.coins.isRefreshing);
  const show = globalLoading || isRefreshing;
  if (!show) return null;
  return (
    <div className="loader-overlay">
      <div className="spinner" />
    </div>
  );
};

export default LoaderOverlay;


