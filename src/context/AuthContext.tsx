import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';
import { INITIAL_USERS } from '../data/mockData';
import { useNotification } from './NotificationContext';

interface AuthContextType {
  currentUser: User;
  currentRole: Role;
  setRole: (role: Role) => void;
  isAuthenticated: boolean;
  login: (email: string, role: Role) => boolean;
  logout: () => void;
  registerUser: (data: Omit<User, 'id' | 'createdAt' | 'status'>) => void;
  recoverPassword: (email: string) => void;
  updateCurrentUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { addToast } = useNotification();

  const [currentRole, setCurrentRole] = useState<Role>(() => {
    const saved = localStorage.getItem('mentorlink_role');
    return (saved as Role) || 'estudiante';
  });

  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('mentorlink_current_user');
    return saved ? JSON.parse(saved) : (INITIAL_USERS[currentRole] || INITIAL_USERS.estudiante);
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('mentorlink_auth') !== 'false';
  });

  useEffect(() => {
    localStorage.setItem('mentorlink_role', currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem('mentorlink_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('mentorlink_auth', String(isAuthenticated));
  }, [isAuthenticated]);

  const setRole = (role: Role) => {
    setCurrentRole(role);
    const userForRole = INITIAL_USERS[role] || INITIAL_USERS.estudiante;
    setCurrentUser(userForRole);
    setIsAuthenticated(true);
  };

  const login = (email: string, role: Role) => {
    if (!email || !email.includes('@')) {
      addToast('error', 'Credenciales inválidas', 'Por favor ingresa un correo electrónico válido.');
      return false;
    }
    const matchedUser: User = {
      ...(INITIAL_USERS[role] || INITIAL_USERS.estudiante),
      email
    };
    setCurrentRole(role);
    setCurrentUser(matchedUser);
    setIsAuthenticated(true);
    addToast('success', 'Sesión iniciada', `Bienvenido a MentorLink, ${matchedUser.name}.`);
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    addToast('info', 'Sesión finalizada', 'Has cerrado sesión de forma segura.');
  };

  const registerUser = (data: Omit<User, 'id' | 'createdAt' | 'status'>) => {
    const newUser: User = {
      ...data,
      id: `usr-${Date.now()}`,
      status: 'activa',
      createdAt: 'Hoy'
    };
    setCurrentRole(data.role);
    setCurrentUser(newUser);
    setIsAuthenticated(true);
    addToast('success', '¡Cuenta creada!', `Bienvenido a MentorLink como ${data.role}.`);
  };

  const recoverPassword = (email: string) => {
    addToast(
      'info',
      'Solicitud procesada',
      'Si el correo está registrado en la plataforma, recibirás un enlace de un solo uso para restablecer tu contraseña.'
    );
  };

  const updateCurrentUser = (data: Partial<User>) => {
    setCurrentUser((prev) => ({ ...prev, ...data }));
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        currentRole,
        setRole,
        isAuthenticated,
        login,
        logout,
        registerUser,
        recoverPassword,
        updateCurrentUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
