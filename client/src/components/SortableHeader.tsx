import React from 'react';

interface SortableHeaderProps {
  label: string;
  column: string;
  currentSort: string;
  currentOrder: 'asc' | 'desc';
  onSort: (column: string) => void;
}

const SortableHeader: React.FC<SortableHeaderProps> = ({
  label,
  column,
  currentSort,
  currentOrder,
  onSort,
}) => {
  const isActive = currentSort === column;

  return (
    <th
      className={`sortable-header ${isActive ? 'sortable-header--active' : ''}`}
      onClick={() => onSort(column)}
    >
      <span className="sortable-header__label">{label}</span>
      <span className="sortable-header__arrows">
        <span
          className={`sortable-header__arrow sortable-header__arrow--up ${
            isActive && currentOrder === 'asc' ? 'sortable-header__arrow--active' : ''
          }`}
        >
          ▲
        </span>
        <span
          className={`sortable-header__arrow sortable-header__arrow--down ${
            isActive && currentOrder === 'desc' ? 'sortable-header__arrow--active' : ''
          }`}
        >
          ▼
        </span>
      </span>
    </th>
  );
};

export default SortableHeader;
