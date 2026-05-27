import React, { useState, useEffect } from 'react';
import type { CreateUserDTO, UpdateUserDTO, ApiError } from '../types/user';

interface UserFormProps {
  initialData?: CreateUserDTO;
  onSubmit: (data: CreateUserDTO | UpdateUserDTO) => Promise<void>;
  onCancel: () => void;
  isEdit?: boolean;
  serverError?: ApiError | null;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  role?: string;
}

const ROLES = ['admin', 'manager', 'developer', 'designer', 'analyst', 'viewer'];
const DEPARTMENTS = ['Engineering', 'Design', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Support'];

const UserForm: React.FC<UserFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isEdit = false,
  serverError,
}) => {
  const [form, setForm] = useState<CreateUserDTO>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: '',
    department: '',
    isActive: true,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        role: initialData.role || '',
        department: initialData.department || '',
        isActive: initialData.isActive ?? true,
      });
    }
  }, [initialData]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (form.firstName.trim().length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (form.lastName.trim().length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (form.phone && !/^[\d\s\-+()]*$/.test(form.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!form.role) {
      newErrors.role = 'Please select a role';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const newValue =
      type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setForm((prev) => ({ ...prev, [name]: newValue }));

    // Clear field error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit(form);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="user-form" onSubmit={handleSubmit} noValidate>
      {serverError && (
        <div className="user-form__server-error">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
          <span>{serverError.message}</span>
        </div>
      )}

      <div className="user-form__grid">
        <div className="user-form__field">
          <label className="user-form__label" htmlFor="firstName">
            First Name <span className="user-form__required">*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            className={`user-form__input ${errors.firstName ? 'user-form__input--error' : ''}`}
            value={form.firstName}
            onChange={handleChange}
            placeholder="Enter first name"
          />
          {errors.firstName && (
            <span className="user-form__error">{errors.firstName}</span>
          )}
        </div>

        <div className="user-form__field">
          <label className="user-form__label" htmlFor="lastName">
            Last Name <span className="user-form__required">*</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            className={`user-form__input ${errors.lastName ? 'user-form__input--error' : ''}`}
            value={form.lastName}
            onChange={handleChange}
            placeholder="Enter last name"
          />
          {errors.lastName && (
            <span className="user-form__error">{errors.lastName}</span>
          )}
        </div>

        <div className="user-form__field">
          <label className="user-form__label" htmlFor="email">
            Email <span className="user-form__required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`user-form__input ${errors.email ? 'user-form__input--error' : ''}`}
            value={form.email}
            onChange={handleChange}
            placeholder="user@example.com"
          />
          {errors.email && (
            <span className="user-form__error">{errors.email}</span>
          )}
        </div>

        <div className="user-form__field">
          <label className="user-form__label" htmlFor="phone">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={`user-form__input ${errors.phone ? 'user-form__input--error' : ''}`}
            value={form.phone || ''}
            onChange={handleChange}
            placeholder="(555) 000-0000"
          />
          {errors.phone && (
            <span className="user-form__error">{errors.phone}</span>
          )}
        </div>

        <div className="user-form__field">
          <label className="user-form__label" htmlFor="role">
            Role <span className="user-form__required">*</span>
          </label>
          <select
            id="role"
            name="role"
            className={`user-form__input user-form__select ${errors.role ? 'user-form__input--error' : ''}`}
            value={form.role}
            onChange={handleChange}
          >
            <option value="">Select a role</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </option>
            ))}
          </select>
          {errors.role && (
            <span className="user-form__error">{errors.role}</span>
          )}
        </div>

        <div className="user-form__field">
          <label className="user-form__label" htmlFor="department">
            Department
          </label>
          <select
            id="department"
            name="department"
            className="user-form__input user-form__select"
            value={form.department || ''}
            onChange={handleChange}
          >
            <option value="">Select department</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="user-form__field user-form__field--toggle">
        <label className="user-form__toggle">
          <input
            type="checkbox"
            name="isActive"
            className="user-form__toggle-input"
            checked={form.isActive}
            onChange={handleChange}
          />
          <span className="user-form__toggle-slider" />
          <span className="user-form__toggle-label">
            {form.isActive ? 'Active' : 'Inactive'}
          </span>
        </label>
      </div>

      <div className="user-form__actions">
        <button type="button" className="btn btn--ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? (
            <>
              <span className="btn__spinner" />
              {isEdit ? 'Updating...' : 'Creating...'}
            </>
          ) : (
            <>{isEdit ? 'Update User' : 'Create User'}</>
          )}
        </button>
      </div>
    </form>
  );
};

export default UserForm;
