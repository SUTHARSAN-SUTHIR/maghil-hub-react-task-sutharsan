import { LOAD_FROM_STORAGE, ADD_OR_UPDATE_COIN, SET_COIN_QUANTITY, REMOVE_COIN } from '../actionTypes';

const initialState = {
  items: {},
  totalValue: 0,
};

export default function portfolioReducer(state = initialState, action) {
  switch (action.type) {
    case LOAD_FROM_STORAGE: {
      return action.payload || initialState;
    }
    case ADD_OR_UPDATE_COIN: {
      const coin = action.payload;
      const quantity = Math.max(0, parseInt(coin.quantity ?? 0, 10) || 0);
      const value = Number(quantity) * Number(coin.price ?? 0);
      const newItems = { ...state.items, [coin.id]: { ...coin, quantity, value } };
      const totalValue = Object.values(newItems).reduce((sum, c) => sum + (c.value || 0), 0);
      return { ...state, items: newItems, totalValue };
    }
    case SET_COIN_QUANTITY: {
      const { id, quantity } = action.payload;
      const coin = state.items[id];
      if (!coin) return state;
      const newQty = Math.max(0, parseInt(quantity, 10) || 0);
      const updated = { ...coin, quantity: newQty, value: newQty * Number(coin.price || 0) };
      const newItems = { ...state.items, [id]: updated };
      const totalValue = Object.values(newItems).reduce((sum, c) => sum + (c.value || 0), 0);
      return { ...state, items: newItems, totalValue };
    }
    case REMOVE_COIN: {
      const id = action.payload;
      const newItems = { ...state.items };
      delete newItems[id];
      const totalValue = Object.values(newItems).reduce((sum, c) => sum + (c.value || 0), 0);
      return { ...state, items: newItems, totalValue };
    }
    default:
      return state;
  }
}


