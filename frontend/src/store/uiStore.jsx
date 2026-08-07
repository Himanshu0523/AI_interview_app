import React, { createContext, useContext, useState, useCallback } from 'react';

const UIContext = createContext();

export const UIProvider = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState('dark');

  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen(prev => !prev);
  }, []);

  const openModal = useCallback((content) => {
    setModalContent(content);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setModalContent(null);
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  return (
    <UIContext.Provider value={{
      isSidebarOpen,
      isModalOpen,
      modalContent,
      toast,
      theme,
      toggleSidebar,
      openModal,
      closeModal,
      showToast,
      toggleTheme,
    }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUIStore = () => {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUIStore must be used within UIProvider');
  }
  return context;
};