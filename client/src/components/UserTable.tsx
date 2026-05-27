import React from 'react';
import SortableHeader from './SortableHeader';
import { formatDate, formatPhone, formatRole, formatStatus } from '../utils/formatters';
import type { User } from '../types/user';

interface UserTableProps {
  users: User[];
  loading: boolean;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  onSort: (column: string) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

const SkeletonRow: React.FC = () => (
  <tr className="user-table__row user-table__row--skeleton">
    {Array.from({ length: 7 }).map((_, i) => (
      <td key={i} className="user-table__cell">
        <div className="skeleton skeleton--text" />
      </td>
    ))}
  </tr>
);

const UserTable: React.FC<UserTableProps> = ({
  users,
  loading,
  sortBy,
  sortOrder,
  onSort,
  onEdit,
  onDelete,
}) => {
  const getRoleBadgeClass = (role: string): string => {
    const r = role.toLowerCase();
    if (r === 'admin') return 'badge badge--role-admin';
    if (r === 'manager' || r === 'project_manager') return 'badge badge--role-manager';
    if (r === 'developer' || r === 'engineer') return 'badge badge--role-developer';
    if (r === 'designer') return 'badge badge--role-designer';
    return 'badge badge--role-default';
  };

  if (!loading && users.length === 0) {
    return (
      <div className="user-table__empty">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="user-table__empty-icon">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <line x1="17" y1="11" x2="23" y2="11" />
        </svg>
        <h3 className="user-table__empty-title">No users found</h3>
        <p className="user-table__empty-text">
          Try adjusting your search or add a new user to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="user-table__wrapper">
      <table className="user-table">
        <thead className="user-table__head">
          <tr>
            <SortableHeader label="Name" column="firstName" currentSort={sortBy} currentOrder={sortOrder} onSort={onSort} />
            <SortableHeader label="Email" column="email" currentSort={sortBy} currentOrder={sortOrder} onSort={onSort} />
            <SortableHeader label="Phone" column="phone" currentSort={sortBy} currentOrder={sortOrder} onSort={onSort} />
            <SortableHeader label="Role" column="role" currentSort={sortBy} currentOrder={sortOrder} onSort={onSort} />
            <SortableHeader label="Department" column="department" currentSort={sortBy} currentOrder={sortOrder} onSort={onSort} />
            <SortableHeader label="Status" column="isActive" currentSort={sortBy} currentOrder={sortOrder} onSort={onSort} />
            <th className="user-table__th user-table__th--actions">Actions</th>
          </tr>
        </thead>
        <tbody className="user-table__body">
          {loading
            ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
            : users.map((user) => (
                <tr key={user.id} className="user-table__row">
                  <td className="user-table__cell user-table__cell--name">
                    <div className="user-table__avatar">
                      {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                    </div>
                    <div className="user-table__name-group">
                      <span className="user-table__fullname">
                        {user.firstName} {user.lastName}
                      </span>
                      <span className="user-table__created">
                        Added {formatDate(user.createdAt)}
                      </span>
                    </div>
                  </td>
                  <td className="user-table__cell">{user.email}</td>
                  <td className="user-table__cell">{formatPhone(user.phone)}</td>
                  <td className="user-table__cell">
                    <span className={getRoleBadgeClass(user.role)}>
                      {formatRole(user.role)}
                    </span>
                  </td>
                  <td className="user-table__cell">{user.department || '—'}</td>
                  <td className="user-table__cell">
                    <span
                      className={`badge ${
                        user.isActive ? 'badge--active' : 'badge--inactive'
                      }`}
                    >
                      <span className="badge__dot" />
                      {formatStatus(user.isActive)}
                    </span>
                  </td>
                  <td className="user-table__cell user-table__cell--actions">
                    <button
                      className="user-table__action-btn user-table__action-btn--edit"
                      onClick={() => onEdit(user)}
                      aria-label={`Edit ${user.firstName}`}
                      title="Edit user"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                    <button
                      className="user-table__action-btn user-table__action-btn--delete"
                      onClick={() => onDelete(user)}
                      aria-label={`Delete ${user.firstName}`}
                      title="Delete user"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        <line x1="10" y1="11" x2="10" y2="17" />
                        <line x1="14" y1="11" x2="14" y2="17" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
