'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async (e) => {
    e.preventDefault();
    
    // Clear session storage as requested
    sessionStorage.clear();

    // Call API to clear the cookie
    await fetch('/api/admin/logout', { method: 'GET' });
    
    // Redirect to login
    router.push('/admin/login');
  };

  return (
    <a href="#" onClick={handleLogout} className="admin-sidebar__logout">
      Sign Out
    </a>
  );
}
