import { useState, useEffect } from 'react';
import { Input, Button  } from '../../ui';
import type { User, UserFilters, UserRole } from '../../../features/users/types/user.types';
import { ROLE_LABELS } from '../../../utils/constants';

interface UserListProps {
  onFilterChange: (filters: UserFilters) => void;
  onAddUser: () => void;
}

export const UserList = ({ onFilterChange, onAddUser }: UserListProps) => {
  const [filters, setFilters] = useState<UserFilters>({
    role: undefined,
    is_active: undefined,
    search: '',
  });

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onFilterChange(filters);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [filters, onFilterChange]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Gestión de Usuarios</h2>
        <Button variant="primary" onClick={onAddUser}>
          + Nuevo Usuario
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          type="text"
          placeholder="Buscar por usuario o nombre..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <div>
          <select
            value={filters.role || ''}
            onChange={(e) =>
              setFilters({ ...filters, role: e.target.value as UserRole || undefined })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos los roles</option>
            <option value="TECNICO">{ROLE_LABELS.TECNICO}</option>
            <option value="SUPERVISOR">{ROLE_LABELS.SUPERVISOR}</option>
            <option value="ADMIN">{ROLE_LABELS.ADMIN}</option>
            <option value="SUPER_ADMIN">{ROLE_LABELS.SUPER_ADMIN}</option>
          </select>
        </div>

        <div>
          <select
            value={filters.is_active === undefined ? '' : filters.is_active.toString()}
            onChange={(e) =>
              setFilters({
                ...filters,
                is_active: e.target.value === '' ? undefined : e.target.value === 'true',
              })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos los estados</option>
            <option value="true">Activos</option>
            <option value="false">Inactivos</option>
          </select>
        </div>
      </div>
    </div>
  );
};