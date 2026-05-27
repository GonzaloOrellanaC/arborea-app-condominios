import React, { useState, useEffect } from 'react';
import axios from 'axios';
import socket, { connectSocket } from './socket';

export function useUnreadNotifications() {
  const [hasUnread, setHasUnread] = useState(false);

  useEffect(() => {
    const userStr = localStorage.getItem('arborea_user');
    if (!userStr) return;
    
    let user: any = null;
    try {
      user = JSON.parse(userStr);
    } catch (e) {
      return;
    }
    
    if (!user || !user.id) return;

    // Initial check
    const checkUnread = async () => {
      try {
        const token = localStorage.getItem('arborea_token');
        if (!token) return;
        
        const response = await axios.get('/api/v1/notifications', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const unread = response.data.some((n: any) => !n.leido);
        
        // Mock fallback for admin
        if (response.data.length === 0 && (user.rol === 'admin_local' || user.rol === 'super_admin')) {
          setHasUnread(true);
        } else {
          setHasUnread(unread);
        }
      } catch (error) {
        // Fallback for admin if API fails
        if (user.rol === 'admin_local' || user.rol === 'super_admin') {
          setHasUnread(true);
        }
      }
    };

    checkUnread();
    connectSocket(user.id);

    const handleNew = () => setHasUnread(true);
    socket.on('notification:new', handleNew);

    return () => {
      socket.off('notification:new', handleNew);
    };
  }, []);

  return { hasUnread, setHasUnread };
}
