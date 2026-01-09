import { useState, useEffect, useCallback } from 'react';
import { UserList } from '../components/features/users/UserList';
import { UserTable } from '../components/features/users/UserTable';
import { UserForm } from '../components/features/users/UserForm';
import { Modal, Alert} from '../components/ui';
import { userApi } from '../features/users/api/userApi';
import { useAuth } from '../hooks/useAuth';
import type { User, UserFilters, CreateUserData, UpdateUserData } from '../features/users/types/user.types';

const Users = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedUser, setSelectedUser] = useState<User | undefined>(undefined);
  
  // Filters
  const [filters, setFilters] = useState<UserFilters>({});

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await userApi.getAll(filters);
      if (response.success) {
        setUsers(response.data || []);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al cargar usuarios');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleAddUser = () => {
    setModalMode('create');
    setSelectedUser(undefined);
    setIsModalOpen(true);
  };

  const handleEditUser = (user: User) => {
    setModalMode('edit');
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleSubmitUser = async (data: CreateUserData | UpdateUserData) => {
    try {
      if (modalMode === 'create') {
        const response = await userApi.create(data as CreateUserData);
        if (response.success) {
          setSuccess('Usuario creado exitosamente');
          setIsModalOpen(false);
          loadUsers();
        }
      } else if (selectedUser) {
        const response = await userApi.update(selectedUser.user_id, data as UpdateUserData);
        if (response.success) {
          setSuccess('Usuario actualizado exitosamente');
          setIsModalOpen(false);
          loadUsers();
        }
      }
    } catch (err: any) {
      throw new Error(err.response?.data?.error || 'Error al guardar usuario');
    }
  };

  const handleToggleStatus = async (user: User) => {
    try {
      if (user.is_active) {
        await userApi.deactivate(user.user_id);
        setSuccess('Usuario desactivado exitosamente');
      } else {
        await userApi.activate(user.user_id);
        setSuccess('Usuario activado exitosamente');
      }
      loadUsers();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al cambiar estado del usuario');
    }
  };

  const handleDeleteUser = async (user: User) => {
    if (!window.confirm(`¿Estás seguro de eliminar permanentemente a ${user.full_name}?`)) {
      return;
    }

    try {
      await userApi.delete(user.user_id);
      setSuccess('Usuario eliminado permanentemente');
      loadUsers();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al eliminar usuario');
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Usuarios</h1>
        <p className="text-gray-600 mt-2">
          Administra los usuarios del sistema y sus permisos
        </p>
      </div>

      {error && <Alert variant="error" message={error} onClose={() => setError('')} />}
      {success && <Alert variant="success" message={success} onClose={() => setSuccess('')} />}

      <UserList onFilterChange={setFilters} onAddUser={handleAddUser} />

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Cargando usuarios...</p>
        </div>
      ) : (
        <UserTable
          users={users}
          onEdit={handleEditUser}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDeleteUser}
          currentUserId={currentUser?.id || 0}
        />
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalMode === 'create' ? 'Crear Nuevo Usuario' : 'Editar Usuario'}
        size="md"
      >
        <UserForm
          user={selectedUser}
          onSubmit={handleSubmitUser}
          onCancel={() => setIsModalOpen(false)}
          isEdit={modalMode === 'edit'}
        />
      </Modal>
    </div>
  );
};

export default Users;