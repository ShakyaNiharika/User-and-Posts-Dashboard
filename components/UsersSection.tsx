'use client';

import { useEffect, useState } from 'react';
import UserTable from './UserTable';
import { useUserStore } from '@/store/useUserStore';

export default function UsersSection() {
  const { users, apiIsLoading, apiError, setUsers, setApiIsLoading, setApiError } = useUserStore();
  const [init, setInit] = useState(false);

  useEffect(() => {

    const fetchUsers = async () => {
      if (users.length > 0) {
        setInit(true);
        return;
      }

      setApiIsLoading(true);
      setApiError(null);

      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error('Failed to fetch users');
        const data = await res.json();
        setUsers(data);
      } catch (err: any) {
        setApiError(err.message || 'Something went wrong while fetching users');
      } finally {
        setApiIsLoading(false);
        setInit(true);
      }
    };

    fetchUsers();
  }, [setUsers, setApiIsLoading, setApiError, users.length]);

  if (!init) {
    return null;
  }

  return (
    <div className="card">
      <div className="card-header">
        <h1 className="card-title">User Management</h1>

      </div>

      <div className="users-status-container">
        {apiIsLoading && <div className="loading-text">Loading users...</div>}
        {apiError && <div className="error-text">Something went wrong: {apiError}</div>}
      </div>

      {!apiIsLoading && !apiError && users.length > 0 && (
        <UserTable users={users} />
      )}
    </div>
  );
}
