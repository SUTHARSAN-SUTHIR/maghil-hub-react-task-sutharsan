import { SHOW_GLOBAL_LOADER, HIDE_GLOBAL_LOADER, SET_ERROR_MESSAGE, CLEAR_ERROR_MESSAGE } from '../actionTypes';

const initialState = {
  globalLoading: false,
  errorMessage: null,
};

export default function uiReducer(state = initialState, action) {
  switch (action.type) {
    case SHOW_GLOBAL_LOADER:
      return { ...state, globalLoading: true };
    case HIDE_GLOBAL_LOADER:
      return { ...state, globalLoading: false };
    case SET_ERROR_MESSAGE:
      return { ...state, errorMessage: action.payload };
    case CLEAR_ERROR_MESSAGE:
      return { ...state, errorMessage: null };
    default:
      return state;
  }
}


