import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './reducers/authReducer';
import coinsReducer from './reducers/coinsReducer';
import portfolioReducer from './reducers/portfolioReducer';
import uiReducer from './reducers/uiReducer';

const rootReducer = combineReducers({
  auth: authReducer,
  coins: coinsReducer,
  portfolio: portfolioReducer,
  ui: uiReducer,
});

export default rootReducer;


