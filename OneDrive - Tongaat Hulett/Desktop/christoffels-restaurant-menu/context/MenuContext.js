import React, { createContext, useState, useContext } from 'react';

const MenuContext = createContext();

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
};

export const MenuProvider = ({ children }) => {
  const [menuItems, setMenuItems] = useState([]);

  const addMenuItem = (item) => {
    const newMenuItem = {
      ...item,
      id: Date.now().toString(),
      price: Number(item.price),
    };
    setMenuItems((prev) => [...prev, newMenuItem]);
  };

  const removeMenuItem = (id) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateMenuItem = (id, updatedItem) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? { ...updatedItem, id } : item))
    );
  };

  const calculateAveragePrices = () => {
    const courses = ['Starters', 'Mains', 'Desserts'];
    const averages = {};
    
    courses.forEach((course) => {
      const courseItems = menuItems.filter((item) => item.course === course);
      const total = courseItems.reduce((sum, item) => sum + item.price, 0);
      averages[course] = courseItems.length > 0 ? (total / courseItems.length).toFixed(2) : '0.00';
    });

    const overallTotal = menuItems.reduce((sum, item) => sum + item.price, 0);
    averages.overall = menuItems.length > 0 ? (overallTotal / menuItems.length).toFixed(2) : '0.00';

    return averages;
  };

  const getItemsByCourse = (course) => {
    if (course === 'All') return menuItems;
    return menuItems.filter((item) => item.course === course);
  };

  const value = {
    menuItems,
    addMenuItem,
    removeMenuItem,
    updateMenuItem,
    calculateAveragePrices,
    getItemsByCourse,
  };

  return (
    <MenuContext.Provider value={value}>
      {children}
    </MenuContext.Provider>
  );
};