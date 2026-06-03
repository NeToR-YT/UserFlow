import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import UserTable from '../components/UserTable';
import Pagination from '../components/Pagination';
import ConfirmDialog from '../components/ConfirmDialog';
import { useUsers } from '../hooks/useUsers';
import type { User, ApiError } from '../types/user';

const UsersListPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    state: { data, ui, status },
    fetchUsers,
    deleteUser,
    setSearch,
    setSort,
    setPage,
    setLimit,
  } = useUsers();

  // Local state for delete confirmation and toast (Local UI state is kept local per requirement)
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]); // fetchUsers is memoized and changes when query params change

  const handleSearch = (value: string) => {
    setSearch(value);
  };

  const handleSort = (column: string) => {
    if (ui.sortBy === column) {
      setSort(column, ui.sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSort(column, 'asc');
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
  };

  const handleEdit = (user: User) => {
    navigate(`/users/${user.id}/edit`);
  };

  const handleDeleteClick = (user: User) => {
    setDeleteTarget(user);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await deleteUser(deleteTarget.id);
      showToast(`${deleteTarget.firstName} ${deleteTarget.lastName} has been deleted.`, 'success');
      setDeleteTarget(null);
    } catch (err) {
      const apiErr = err as ApiError;
      showToast(apiErr.message || 'Failed to delete user', 'error');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteTarget(null);
  };

  return (
    <div className="users-page fade-in">
      {/* Toast notification */}
      {toast && (
        <div className={`toast toast--${toast.type}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {toast.type === 'success' ? (
              <>
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </>
            ) : (
              <>
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </>
            )}
          </svg>
          <span>{toast.message}</span>
          <button className="toast__close" onClick={() => setToast(null)}>×</button>
        </div>
      )}

      {/* Page Header */}
      <div className="users-page__header">
        <div>
          <h1 className="users-page__title">Users</h1>
          <p className="users-page__subtitle">
            Manage your team members and their account details.
          </p>
        </div>
        <button className="btn btn--primary" onClick={() => navigate('/users/new')}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add User
        </button>
      </div>

      {/* Search & Filters */}
      <div className="users-page__toolbar">
        <SearchBar value={ui.search} onChange={handleSearch} />
        <div className="users-page__meta">
          {!status.isLoading && <span className="users-page__count">{data.meta.total} users total</span>}
        </div>
      </div>

      {/* Error State */}
      {status.error && (
        <div className="users-page__error">
          <p>{status.error}</p>
          <button className="btn btn--ghost" onClick={fetchUsers}>
            Try Again
          </button>
        </div>
      )}

      {/* Table */}
      <div className="users-page__table-card">
        <UserTable
          users={data.users}
          loading={status.isLoading}
          sortBy={ui.sortBy}
          sortOrder={ui.sortOrder}
          onSort={handleSort}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
        />
      </div>

      {/* Pagination */}
      {!status.isLoading && data.meta.totalPages > 0 && (
        <Pagination
          meta={data.meta}
          onPageChange={handlePageChange}
          onLimitChange={handleLimitChange}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete User"
        message={
          deleteTarget
            ? `Are you sure you want to delete ${deleteTarget.firstName} ${deleteTarget.lastName}? This action cannot be undone.`
            : ''
        }
        confirmLabel={deleteLoading ? 'Deleting...' : 'Delete'}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        danger
      />
    </div>
  );
};

export default UsersListPage;
