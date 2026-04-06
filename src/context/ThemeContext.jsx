import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        return savedTheme ? savedTheme === 'dark' : true;
    });

    const [accentColor, setAccentColor] = useState(() => {
        return localStorage.getItem('accentColor') || 'blue';
    });

    const [fontSizeScale, setFontSizeScale] = useState(() => {
        const savedScale = localStorage.getItem('fontSizeScale');
        return savedScale ? parseFloat(savedScale) : 1.0;
    });

    const colorMap = {
        blue: { primary: '#0A84FF', light: '#00A2FF' },
        green: { primary: '#34C759', light: '#30D158' },
        orange: { primary: '#FF9500', light: '#FF9F0A' },
        purple: { primary: '#AF52DE', light: '#BF5AF2' },
        pink: { primary: '#FF2D55', light: '#FF375F' },
        red: { primary: '#FF3B30', light: '#FF453A' }
    };

    useEffect(() => {
        const root = window.document.documentElement;
        if (isDarkMode) {
            root.classList.add('dark');
            root.classList.remove('light');
            localStorage.setItem('theme', 'dark');
            document.body.style.backgroundColor = '#050505';
            document.body.style.color = 'white';
        } else {
            root.classList.add('light');
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            document.body.style.backgroundColor = '#F2F2F7';
            document.body.style.color = 'black';
        }

        // Apply dynamic theme variables
        const colors = colorMap[accentColor] || colorMap.blue;
        root.style.setProperty('--theme-primary', colors.primary);
        root.style.setProperty('--theme-primary-light', colors.light);
        root.style.fontSize = `${fontSizeScale * 100}%`;

    }, [isDarkMode, accentColor, fontSizeScale]);

    const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

    const updateAccentColor = (color) => {
        setAccentColor(color);
        localStorage.setItem('accentColor', color);
    };

    const updateFontSizeScale = (scale) => {
        setFontSizeScale(scale);
        localStorage.setItem('fontSizeScale', scale);
    };

    const resetAppearance = () => {
        updateAccentColor('blue');
        updateFontSizeScale(1.0);
    };

    return (
        <ThemeContext.Provider value={{
            isDarkMode, toggleDarkMode, setIsDarkMode,
            accentColor, updateAccentColor,
            fontSizeScale, updateFontSizeScale,
            resetAppearance
        }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
