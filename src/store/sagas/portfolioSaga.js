import { takeEvery, put, select } from 'redux-saga/effects';
import { ADD_OR_UPDATE_COIN, SET_COIN_QUANTITY, UPDATE_PRICES_FROM_COINS, LOAD_FROM_STORAGE, REMOVE_COIN } from '../actionTypes';

const STORAGE_KEY = 'portfolio';

const selectPortfolio = (state) => state.portfolio;

function saveToStorage(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_e) {}
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (_e) {
    return null;
  }
}

function* savePortfolioToStorage() {
  const state = yield select(selectPortfolio);
  saveToStorage(state);
}

function* loadFromStorageOnStart() {
  const stored = loadFromStorage();
  if (stored) {
    yield put({ type: LOAD_FROM_STORAGE, payload: stored });
  }
}

function* updatePricesFromCoins(action) {
  const coins = action.payload || [];
  const current = yield select(selectPortfolio);
  const items = current.items || {};
  const updatedItems = {};
  for (const item of Object.values(items)) {
    const match = coins.find((c) => c.id === item.id);
    const price = match ? match.current_price : item.price;
    const quantity = Math.max(0, parseInt(item.quantity, 10) || 0);
    const value = quantity * Number(price || 0);
    updatedItems[item.id] = { ...item, price, quantity, value };
  }
  const totalValue = Object.values(updatedItems).reduce((sum, c) => sum + (c.value || 0), 0);
  yield put({ type: LOAD_FROM_STORAGE, payload: { items: updatedItems, totalValue } });
}

export default function* portfolioSaga() {
  yield* loadFromStorageOnStart();
  yield takeEvery(ADD_OR_UPDATE_COIN, savePortfolioToStorage);
  yield takeEvery(SET_COIN_QUANTITY, savePortfolioToStorage);
  yield takeEvery(REMOVE_COIN, savePortfolioToStorage);
  yield takeEvery(UPDATE_PRICES_FROM_COINS, updatePricesFromCoins);
}


