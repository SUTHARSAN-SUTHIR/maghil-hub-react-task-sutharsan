import { useDispatch, useSelector } from 'react-redux';
import { SET_COIN_QUANTITY, REMOVE_COIN } from '../../store/actionTypes';
import './PortfolioPage.css';

const PortfolioPage = () => {
  const dispatch = useDispatch();
  const items = useSelector((s) => Object.values(s.portfolio.items));
  const totalValue = useSelector((s) => s.portfolio.totalValue);

  function onQtyChange(id, value) {
    const qty = Math.max(0, parseInt(value, 10) || 0);
    dispatch({ type: SET_COIN_QUANTITY, payload: { id, quantity: qty } });
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Portfolio</h2>
        <div className="actions">
          <a className="link" href="/dashboard">Back to Dashboard</a>
        </div>
      </div>

      <div className="table-wrap">
        <table className="coins-table">
          <thead>
            <tr>
              <th>Coin</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Value</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((c) => (
              <tr key={c.id}>
                <td className="coin-info">
                  <img src={c.image} alt={c.name} />
                  <div className="coin-meta">
                    <div className="name">{c.name}</div>
                    <div className="symbol">{c.symbol.toUpperCase()}</div>
                  </div>
                </td>
                <td>${c.price.toLocaleString()}</td>
                <td>
                  <input
                    className="qty-input"
                    type="number"
                    min="0"
                    step="1"
                    value={c.quantity}
                    onChange={(e) => onQtyChange(c.id, e.target.value)}
                  />
                </td>
                <td>${c.value.toLocaleString()}</td>
                <td>
                  <button className="btn btn-danger" onClick={() => dispatch({ type: REMOVE_COIN, payload: c.id })}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="total">
        Total Value: <span>${totalValue.toLocaleString()}</span>
      </div>
    </div>
  );
};

export default PortfolioPage;


