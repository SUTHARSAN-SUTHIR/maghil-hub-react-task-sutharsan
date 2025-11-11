import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FETCH_COINS_REQUEST, ADD_OR_UPDATE_COIN } from '../../store/actionTypes';
import './DashboardPage.css';
import RefreshIcon from '../../components/icons/RefreshIcon';

const CoinRow = ({ coin, isRefreshing, onAdd, isAdded }) => {
  const change = coin.price_change_percentage_24h;
  const changeClass = change > 0 ? 'pos' : change < 0 ? 'neg' : '';
  return (
    <tr>
      <td className="coin-info">
        <img src={coin.image} alt={coin.name} />
        <div className="coin-meta">
          <div className="name">{coin.name}</div>
          <div className="symbol">{coin.symbol.toUpperCase()}</div>
        </div>
      </td>
      <td>${coin.current_price.toLocaleString()}</td>
      <td className={changeClass}>{change?.toFixed(2)}%</td>
      <td>${coin.market_cap.toLocaleString()}</td>
      <td>
        {isAdded ? (
          <span className="added-badge">Added</span>
        ) : (
          <button className="btn btn-secondary" onClick={() => onAdd(coin)}>Add to Portfolio</button>
        )}
        {isRefreshing ? <span className="row-loader" aria-label="refreshing" /> : null}
      </td>
    </tr>
  );
};

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { list, isLoading, isRefreshing, error } = useSelector((s) => s.coins);
  const portfolioItems = useSelector((s) => s.portfolio.items);
  const globalLoading = useSelector((s) => s.ui.globalLoading);

  useEffect(() => {
    dispatch({ type: FETCH_COINS_REQUEST });
  }, [dispatch]);

  const handleAdd = (coin) => {
    dispatch({
      type: ADD_OR_UPDATE_COIN,
      payload: {
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol,
        image: coin.image,
        price: coin.current_price,
        quantity: 0,
      },
    });
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Top 10 Coins</h2>
        <div className="actions">
          <a className="link icon-link" href="/dashboard">
            <RefreshIcon className="icon" />
            <span>Refresh</span>
          </a>
        </div>
      </div>

      {(globalLoading || isLoading) ? <div className="global-loader" /> : null}
      {error ? <div className="error-banner">{error}</div> : null}

      <div className="table-wrap">
        <table className="coins-table">
          <thead>
            <tr>
              <th>Coin</th>
              <th>Price</th>
              <th>24h %</th>
              <th>Market Cap</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {list.map((coin) => {
              const isAdded = Boolean(portfolioItems && portfolioItems[coin.id]);
              return (
                <CoinRow key={coin.id} coin={coin} isRefreshing={isRefreshing} onAdd={handleAdd} isAdded={isAdded} />
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashboardPage;


