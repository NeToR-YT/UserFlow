/**
 * Format an ISO date string to a human-readable locale string.
 */
export function formatDate(isoString: string | null | undefined): string {
  if (!isoString) return '—';
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
}

/**
 * Format a phone number string for display.
 * If 10 digits, formats as (XXX) XXX-XXXX.
 */
export function formatPhone(phone: string | null | undefined): string {
  if (!phone) return '—';
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  if (digits.length === 11 && digits.startsWith('1')) {
    return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  return phone;
}

/**
 * Capitalize and format a role string.
 * e.g. "admin" → "Admin", "project_manager" → "Project Manager"
 */
export function formatRole(role: string | null | undefined): string {
  if (!role) return '—';
  return role
    .split(/[_\-\s]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Format a boolean status to display text.
 */
export function formatStatus(isActive: boolean): string {
  return isActive ? 'Active' : 'Inactive';
}
