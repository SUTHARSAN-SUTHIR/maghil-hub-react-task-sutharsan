import { FETCH_COINS_REQUEST, FETCH_COINS_SUCCESS, FETCH_COINS_FAILURE, REFRESH_COINS_START } from '../actionTypes';

const initialState = {
  list: [],
  isLoading: false,
  isRefreshing: false,
  error: null,
};

export default function coinsReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_COINS_REQUEST:
      return { ...state, isLoading: true, error: null };
    case FETCH_COINS_SUCCESS:
      return {
        ...state,
        list: action.payload || [],
        isLoading: false,
        isRefreshing: false,
        error: null,
      };
    case FETCH_COINS_FAILURE:
      return { ...state, isLoading: false, isRefreshing: false, error: action.payload || 'Failed to fetch coins' };
    case REFRESH_COINS_START:
      return { ...state, isRefreshing: true };
    default:
      return state;
  }
}


