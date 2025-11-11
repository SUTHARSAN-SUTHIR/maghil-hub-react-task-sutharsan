import { call, put, takeLatest, delay, select, fork } from 'redux-saga/effects';
import { fetchTopCoins } from '../../api/coingecko';
import { FETCH_COINS_REQUEST, FETCH_COINS_SUCCESS, FETCH_COINS_FAILURE, REFRESH_COINS_START, SHOW_GLOBAL_LOADER, HIDE_GLOBAL_LOADER, SET_ERROR_MESSAGE, CLEAR_ERROR_MESSAGE, UPDATE_PRICES_FROM_COINS } from '../actionTypes';

const selectCoins = (state) => state.coins.list;

function* fetchCoins(isInitial) {
  try {
    yield put({ type: SHOW_GLOBAL_LOADER });
    if (!isInitial) yield put({ type: REFRESH_COINS_START });
    yield put({ type: CLEAR_ERROR_MESSAGE });
    const coins = yield call(fetchTopCoins);
    yield put({ type: FETCH_COINS_SUCCESS, payload: coins });
  } catch (err) {
    const message = err?.message || 'Failed to fetch coins';
    yield put({ type: FETCH_COINS_FAILURE, payload: message });
    yield put({ type: SET_ERROR_MESSAGE, payload: message });
  } finally {
    yield delay(1000);
    yield put({ type: HIDE_GLOBAL_LOADER });
  }
}

let isPollingStarted = false;

function* startPolling() {
  if (isPollingStarted) return;
  isPollingStarted = true;
  while (true) {
    yield delay(60000);
    yield call(fetchCoins, false);
    const coins = yield select(selectCoins);
    yield put({ type: UPDATE_PRICES_FROM_COINS, payload: coins });
  }
}

function* handleFetchCoins() {
  yield call(fetchCoins, true);
  yield fork(startPolling);
}

export default function* coinsSaga() {
  yield takeLatest(FETCH_COINS_REQUEST, handleFetchCoins);
}


