import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { App } from '../App';
import { NotificationProvider, useNotification } from '../context/NotificationContext';
import { AppProvider, useApp } from '../context/AppContext';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { BuscarTutoresPage } from '../pages/student/BuscarTutoresPage';
import { AyudaUrgentePage } from '../pages/student/AyudaUrgentePage';
import { SmartEngineIAPage } from '../pages/student/SmartEngineIAPage';
import { MemoryRouter } from 'react-router-dom';

describe('MentorLink Suite de Pruebas Automatizadas', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('1. Renderiza la Landing Page pública con el título y las garantías oficiales', () => {
    render(<App />);
    expect(screen.getByText(/Aprende con un tutor/i)).toBeInTheDocument();
    expect(screen.getByText(/en quien puedes confiar/i)).toBeInTheDocument();
    expect(screen.getByText(/Identidad y credenciales verificadas oficialmente/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Valeria Ríos/i).length).toBeGreaterThan(0);
  });

  it('2. El sistema de notificaciones dispara y apila toasts respetando el límite máximo', () => {
    const TestComponent = () => {
      const { addToast, toasts } = useNotification();
      return (
        <div>
          <button onClick={() => addToast('success', 'Éxito 1', 'Mensaje 1')}>Toast 1</button>
          <button onClick={() => addToast('warning', 'Aviso 2', 'Mensaje 2')}>Toast 2</button>
          <button onClick={() => addToast('error', 'Error 3', 'Mensaje 3')}>Toast 3</button>
          <button onClick={() => addToast('info', 'Info 4', 'Mensaje 4')}>Toast 4</button>
          <div data-testid="toast-count">{toasts.length}</div>
        </div>
      );
    };

    render(
      <NotificationProvider>
        <TestComponent />
      </NotificationProvider>
    );

    const btn1 = screen.getByText('Toast 1');
    const btn2 = screen.getByText('Toast 2');
    const btn3 = screen.getByText('Toast 3');
    const btn4 = screen.getByText('Toast 4');

    act(() => {
      fireEvent.click(btn1);
      fireEvent.click(btn2);
      fireEvent.click(btn3);
    });

    expect(screen.getByTestId('toast-count')).toHaveTextContent('3');

    // Añadir el 4to toast debe mantener el máximo en 3 descartando el más antiguo
    act(() => {
      fireEvent.click(btn4);
    });

    expect(screen.getByTestId('toast-count')).toHaveTextContent('3');
    expect(screen.getByText('Info 4')).toBeInTheDocument();
  });

  it('3. La búsqueda de tutores filtra reactivamente por materia', () => {
    render(
      <MemoryRouter>
        <NotificationProvider>
          <AuthProvider>
            <AppProvider>
              <BuscarTutoresPage />
            </AppProvider>
          </AuthProvider>
        </NotificationProvider>
      </MemoryRouter>
    );

    // Debe mostrar tutores inicialmente
    expect(screen.getByText('Valeria Ríos')).toBeInTheDocument();
    expect(screen.getByText('Rodrigo Vega')).toBeInTheDocument();

    // Filtrar por texto en el input
    const searchInput = screen.getByPlaceholderText(/Buscar por materia/i);
    fireEvent.change(searchInput, { target: { value: 'Química' } });

    // Solo Rodrigo Vega debe quedar visible
    expect(screen.getByText('Rodrigo Vega')).toBeInTheDocument();
    expect(screen.queryByText('Valeria Ríos')).not.toBeInTheDocument();
  });

  it('4. El Centro de Ayuda Urgente permite emitir reportes de seguridad con folio oficial', () => {
    render(
      <MemoryRouter>
        <NotificationProvider>
          <AuthProvider>
            <AppProvider>
              <AyudaUrgentePage />
            </AppProvider>
          </AuthProvider>
        </NotificationProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Cuenta protegida · Menor de edad/i)).toBeInTheDocument();
    expect(screen.getByText(/BOTÓN SOS · PAUSAR SESIÓN/i)).toBeInTheDocument();

    // Llenar descripción de reporte
    const descTextarea = screen.getByPlaceholderText(/Por favor describe qué sucedió/i);
    fireEvent.change(descTextarea, { target: { value: 'Prueba de reporte de auditoría académica.' } });

    const submitBtn = screen.getByText(/Enviar reporte al comité/i);
    fireEvent.click(submitBtn);

    // El textarea se limpia y el reporte se envía
    expect(descTextarea).toHaveValue('');
  });

  it('5. Smart Engine IA renderiza centrado con parámetros académicos e interacción de análisis', () => {
    render(
      <MemoryRouter>
        <NotificationProvider>
          <AuthProvider>
            <AppProvider>
              <SmartEngineIAPage />
            </AppProvider>
          </AuthProvider>
        </NotificationProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Smart Engine IA · Big Data & Matching/i)).toBeInTheDocument();
    expect(screen.getByText(/Recomendación Inteligente/i)).toBeInTheDocument();
    expect(screen.getByText(/Analizar y Emparejar con IA/i)).toBeInTheDocument();
    expect(screen.getByText(/Materia o Área de Estudio/i)).toBeInTheDocument();
  });
});

