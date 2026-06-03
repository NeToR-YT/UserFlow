import { useContext, useCallback } from 'react';
import { UsersContext } from '../context/UsersContext';
import * as usersApi from '../api/usersApi';
import { CreateUserDTO, UpdateUserDTO, User } from '../types/user';

export function useUsers() {
  const context = useContext(UsersContext);
  if (!context) {
    throw new Error('useUsers must be used within a UsersProvider');
  }

  const { state, dispatch } = context;

  const fetchUsers = useCallback(async () => {
    dispatch({ type: 'FETCH_INIT' });
    try {
      const response = await usersApi.getUsers({
        page: state.data.meta.page,
        limit: state.data.meta.limit,
        search: state.ui.search,
        sortBy: state.ui.sortBy,
        sortOrder: state.ui.sortOrder,
      });
      dispatch({
        type: 'FETCH_SUCCESS',
        payload: { users: response.data, meta: response.meta },
      });
    } catch (error: any) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error?.message || 'Failed to fetch users',
      });
    }
  }, [
    state.data.meta.page,
    state.data.meta.limit,
    state.ui.search,
    state.ui.sortBy,
    state.ui.sortOrder,
    dispatch,
  ]);

  const loadUser = useCallback(async (id: number) => {
    dispatch({ type: 'FETCH_INIT' });
    try {
      const user = await usersApi.getUserById(id);
      dispatch({ type: 'SET_SELECTED_USER', payload: user });
      // Clear loading state without overriding the user list
      dispatch({ type: 'FETCH_ERROR', payload: '' }); // Clear error
    } catch (error: any) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error?.message || 'Failed to fetch user',
      });
    }
  }, [dispatch]);

  const createUser = async (data: CreateUserDTO) => {
    dispatch({ type: 'FETCH_INIT' });
    try {
      const user = await usersApi.createUser(data);
      dispatch({ type: 'USER_CREATED', payload: user });
      // Usually good to refetch or adjust state to guarantee order/pagination
      await fetchUsers(); 
      return user;
    } catch (error: any) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error?.message || 'Failed to create user',
      });
      throw error;
    }
  };

  const updateUser = async (id: number, data: UpdateUserDTO) => {
    dispatch({ type: 'FETCH_INIT' });
    try {
      const user = await usersApi.updateUser(id, data);
      dispatch({ type: 'USER_UPDATED', payload: user });
      return user;
    } catch (error: any) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error?.message || 'Failed to update user',
      });
      throw error;
    }
  };

  const deleteUser = async (id: number) => {
    dispatch({ type: 'FETCH_INIT' });
    try {
      await usersApi.deleteUser(id);
      dispatch({ type: 'USER_DELETED', payload: id });
      // Refetch to correct pagination
      await fetchUsers();
    } catch (error: any) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: error?.message || 'Failed to delete user',
      });
      throw error;
    }
  };

  const setSearch = (search: string) => {
    dispatch({ type: 'SET_SEARCH', payload: search });
  };

  const setSort = (sortBy: string, sortOrder: 'asc' | 'desc') => {
    dispatch({ type: 'SET_SORT', payload: { sortBy, sortOrder } });
  };

  const setPage = (page: number) => {
    dispatch({ type: 'SET_PAGE', payload: page });
  };

  const setLimit = (limit: number) => {
    dispatch({ type: 'SET_LIMIT', payload: limit });
  };

  const setSelectedUser = (user: User | null) => {
    dispatch({ type: 'SET_SELECTED_USER', payload: user });
  };

  return {
    state,
    fetchUsers,
    loadUser,
    createUser,
    updateUser,
    deleteUser,
    setSearch,
    setSort,
    setPage,
    setLimit,
    setSelectedUser,
  };
}
