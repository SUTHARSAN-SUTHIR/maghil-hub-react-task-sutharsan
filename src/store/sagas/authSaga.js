import { takeLatest, put } from 'redux-saga/effects';
import { LOGIN_REQUEST, LOGOUT, LOGIN_SUCCESS, LOGIN_FAILURE } from '../actionTypes';

function* handleLogin(action) {
  const { username, password } = action.payload || {};
  if (username === 'admin' && password === 'admin123') {
    sessionStorage.setItem('token', `${username}-${password}`);
    yield put({ type: LOGIN_SUCCESS });
    window.location.href = '/dashboard';
  } else {
    yield put({ type: LOGIN_FAILURE, payload: 'Invalid credentials' });
  }
}

function* handleLogout() {
  sessionStorage.clear();
  window.location.href = '/login';
}

export default function* authSaga() {
  yield takeLatest(LOGIN_REQUEST, handleLogin);
  yield takeLatest(LOGOUT, handleLogout);
}


