import { all, fork } from 'redux-saga/effects';
import authSaga from './sagas/authSaga';
import coinsSaga from './sagas/coinsSaga';
import portfolioSaga from './sagas/portfolioSaga';

export default function* rootSaga() {
  yield all([fork(authSaga), fork(coinsSaga), fork(portfolioSaga)]);
}


