import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('shift_user');
        return savedUser ? JSON.parse(savedUser) : {
            name: 'Sarah Nurse',
            email: 'sarah.nurse@hospital.com',
            department: 'ICU Ward',
            role: 'Registered Nurse',
            employeeId: 'RN-2024-8892'
        };
    });

    const [preferences, setPreferences] = useState({
        darkMode: false,
        notifications: true
    });

    const updateUser = (updates) => {
        setUser(prev => {
            const newState = { ...prev, ...updates };
            localStorage.setItem('shift_user', JSON.stringify(newState));
            return newState;
        });
    };

    const updatePreferences = (updates) => {
        setPreferences(prev => ({ ...prev, ...updates }));
    };

    return (
        <UserContext.Provider value={{ user, preferences, updateUser, updatePreferences }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserContext;
