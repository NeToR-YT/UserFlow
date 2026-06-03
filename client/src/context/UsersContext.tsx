import React, { createContext, useReducer, ReactNode } from 'react';
import { usersReducer, initialUsersState, UsersState, UsersAction } from './usersReducer';

interface UsersContextProps {
  state: UsersState;
  dispatch: React.Dispatch<UsersAction>;
}

export const UsersContext = createContext<UsersContextProps | undefined>(undefined);

export const UsersProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(usersReducer, initialUsersState);

  return (
    <UsersContext.Provider value={{ state, dispatch }}>
      {children}
    </UsersContext.Provider>
  );
};
