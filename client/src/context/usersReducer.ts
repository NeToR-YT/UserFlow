import { User, PaginationMeta } from '../types/user';

export interface UsersState {
  data: {
    users: User[];
    selectedUser: User | null;
    meta: PaginationMeta;
  };
  ui: {
    search: string;
    sortBy: string;
    sortOrder: 'asc' | 'desc';
  };
  status: {
    isLoading: boolean;
    error: string | null;
  };
}

export const initialUsersState: UsersState = {
  data: {
    users: [],
    selectedUser: null,
    meta: { page: 1, limit: 10, total: 0, totalPages: 0 },
  },
  ui: {
    search: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  },
  status: {
    isLoading: false,
    error: null,
  },
};

export type UsersAction =
  | { type: 'FETCH_INIT' }
  | { type: 'FETCH_SUCCESS'; payload: { users: User[]; meta: PaginationMeta } }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_SORT'; payload: { sortBy: string; sortOrder: 'asc' | 'desc' } }
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'SET_LIMIT'; payload: number }
  | { type: 'SET_SELECTED_USER'; payload: User | null }
  | { type: 'USER_CREATED'; payload: User }
  | { type: 'USER_UPDATED'; payload: User }
  | { type: 'USER_DELETED'; payload: number };

export function usersReducer(state: UsersState, action: UsersAction): UsersState {
  switch (action.type) {
    case 'FETCH_INIT':
      return {
        ...state,
        status: { ...state.status, isLoading: true, error: null },
      };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        data: {
          ...state.data,
          users: action.payload.users,
          meta: action.payload.meta,
        },
        status: { ...state.status, isLoading: false },
      };
    case 'FETCH_ERROR':
      return {
        ...state,
        status: { ...state.status, isLoading: false, error: action.payload },
      };
    case 'SET_SEARCH':
      return {
        ...state,
        ui: { ...state.ui, search: action.payload },
        data: { ...state.data, meta: { ...state.data.meta, page: 1 } }, // Reset page on new search
      };
    case 'SET_SORT':
      return {
        ...state,
        ui: {
          ...state.ui,
          sortBy: action.payload.sortBy,
          sortOrder: action.payload.sortOrder,
        },
        data: { ...state.data, meta: { ...state.data.meta, page: 1 } }, // Reset page on sort change
      };
    case 'SET_PAGE':
      return {
        ...state,
        data: {
          ...state.data,
          meta: { ...state.data.meta, page: action.payload },
        },
      };
    case 'SET_LIMIT':
      return {
        ...state,
        data: {
          ...state.data,
          meta: { ...state.data.meta, limit: action.payload, page: 1 }, // Reset to page 1 on limit change
        },
      };
    case 'SET_SELECTED_USER':
      return {
        ...state,
        data: { ...state.data, selectedUser: action.payload },
      };
    case 'USER_CREATED':
      return {
        ...state,
        // Optional: you might want to refetch from API instead of locally appending
        // but for now we prepend it to the local state
        data: {
          ...state.data,
          users: [action.payload, ...state.data.users],
        },
      };
    case 'USER_UPDATED':
      return {
        ...state,
        data: {
          ...state.data,
          users: state.data.users.map((u) =>
            u.id === action.payload.id ? action.payload : u
          ),
          selectedUser:
            state.data.selectedUser?.id === action.payload.id
              ? action.payload
              : state.data.selectedUser,
        },
      };
    case 'USER_DELETED':
      return {
        ...state,
        data: {
          ...state.data,
          users: state.data.users.filter((u) => u.id !== action.payload),
          selectedUser:
            state.data.selectedUser?.id === action.payload
              ? null
              : state.data.selectedUser,
        },
      };
    default:
      return state;
  }
}
