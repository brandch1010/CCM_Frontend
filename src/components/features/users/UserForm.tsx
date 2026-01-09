import { useState, type FormEvent } from 'react';
import { Input, Button, Alert } from '../../ui';
import type { CreateUserData, UpdateUserData, User, UserRole } from '../../../features/users/types/user.types';
import { ROLE_LABELS } from '../../../utils/constants';

interface UserFormProps {
  user?: User;
  onSubmit: (data: CreateUserData | UpdateUserData) => Promise<void>;
  onCancel: () => void;
  isEdit?: boolean;
}

export const UserForm = ({ user, onSubmit, onCancel, isEdit = false }: UserFormProps) => {
  const [formData, setFormData] = useState<CreateUserData>({
    username: user?.username || '',
    password: '',
    full_name: user?.full_name || '',
    role: user?.role || 'TECNICO',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isEdit) {
        const updateData: UpdateUserData = {
          full_name: formData.full_name,
          role: formData.role,
        };
        await onSubmit(updateData);
      } else {
        if (!formData.password || formData.password.length < 6) {
          setError('La contraseña debe tener al menos 6 caracteres');
          setLoading(false);
          return;
        }
        await onSubmit(formData);
      }
    } catch (err: any) {
      setError(err.message || 'Error al guardar usuario');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      <Input
        label="Usuario"
        type="text"
        value={formData.username}
        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
        required
        disabled={isEdit}
        placeholder="ej: juan.perez"
      />

      {!isEdit && (
        <Input
          label="Contraseña"
          type="password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
          placeholder="Mínimo 6 caracteres"
        />
      )}

      <Input
        label="Nombre Completo"
        type="text"
        value={formData.full_name}
        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
        required
        placeholder="ej: Juan Pérez García"
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Rol <span className="text-red-500">*</span>
        </label>
        <select
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          required
        >
          <option value="TECNICO">{ROLE_LABELS.TECNICO}</option>
          <option value="SUPERVISOR">{ROLE_LABELS.SUPERVISOR}</option>
          <option value="ADMIN">{ROLE_LABELS.ADMIN}</option>
          <option value="SUPER_ADMIN">{ROLE_LABELS.SUPER_ADMIN}</option>
        </select>
      </div>

      <div className="flex gap-3 justify-end mt-6">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? 'Guardando...' : isEdit ? 'Actualizar' : 'Crear Usuario'}
        </Button>
      </div>
    </form>
  );
};