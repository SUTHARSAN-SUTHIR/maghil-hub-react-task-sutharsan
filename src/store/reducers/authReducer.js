import {  LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT } from '../actionTypes';

const token = typeof window !== 'undefined' ? sessionStorage.getItem('token') : null;

const initialState = {
  isAuthenticated: !!token,
  error: null,
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return { ...state, isAuthenticated: true, error: null };
    case LOGIN_FAILURE:
      return { ...state, error: action.payload || 'Invalid credentials' };
    case LOGOUT:
      return { ...state, isAuthenticated: false, error: null };
    default:
      return state;
  }
}


