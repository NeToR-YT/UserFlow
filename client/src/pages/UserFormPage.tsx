import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import UserForm from '../components/UserForm';
import { getUserById, createUser, updateUser } from '../api/usersApi';
import type { CreateUserDTO, UpdateUserDTO, ApiError } from '../types/user';

const UserFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [initialData, setInitialData] = useState<CreateUserDTO | undefined>(undefined);
  const [loading, setLoading] = useState(isEdit);
  const [serverError, setServerError] = useState<ApiError | null>(null);
  const [pageError, setPageError] = useState<string | null>(null);

  useEffect(() => {
    if (isEdit && id) {
      setLoading(true);
      getUserById(Number(id))
        .then((user) => {
          setInitialData({
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone || '',
            role: user.role,
            department: user.department || '',
            isActive: user.isActive,
          });
        })
        .catch((err: ApiError) => {
          setPageError(err.message || 'Failed to load user');
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id, isEdit]);

  const handleSubmit = async (data: CreateUserDTO | UpdateUserDTO) => {
    setServerError(null);
    try {
      if (isEdit && id) {
        await updateUser(Number(id), data as UpdateUserDTO);
      } else {
        await createUser(data as CreateUserDTO);
      }
      navigate('/');
    } catch (err) {
      setServerError(err as ApiError);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="form-page fade-in">
        <div className="form-page__card">
          <div className="form-page__loading">
            <div className="spinner" />
            <p>Loading user data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (pageError) {
    return (
      <div className="form-page fade-in">
        <div className="form-page__card">
          <div className="form-page__error">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            <h3>Error Loading User</h3>
            <p>{pageError}</p>
            <button className="btn btn--primary" onClick={() => navigate('/')}>
              Back to Users
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-page fade-in">
      <div className="form-page__header">
        <button className="form-page__back" onClick={handleCancel}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Users
        </button>
        <h1 className="form-page__title">
          {isEdit ? 'Edit User' : 'Create New User'}
        </h1>
        <p className="form-page__subtitle">
          {isEdit
            ? 'Update the user information below.'
            : 'Fill in the details below to add a new team member.'}
        </p>
      </div>

      <div className="form-page__card">
        <UserForm
          initialData={initialData}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isEdit={isEdit}
          serverError={serverError}
        />
      </div>
    </div>
  );
};

export default UserFormPage;
