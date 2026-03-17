import { useEffect, useState } from 'react';
import { MdDarkMode, MdLightMode } from 'react-icons/md';
import '../styles/theme-toggle.css';

export const ThemeToggle = () => {
	const [isDark, setIsDark] = useState(true);

	useEffect(() => {
		// Set the initial theme on the document appropriately
		if (isDark) {
			document.documentElement.setAttribute('data-theme', 'dark');
		} else {
			document.documentElement.setAttribute('data-theme', 'light');
		}
	}, [isDark]);

	const toggleTheme = () => setIsDark(!isDark);

	return (
		<button
			className='theme-toggle-btn'
			onClick={toggleTheme}
			aria-label='Toggle Theme'
		>
			{isDark ? (
				<MdLightMode
					size={24}
					color='#fcd34d'
				/>
			) : (
				<MdDarkMode
					size={24}
					color='#1e293b'
				/>
			)}
		</button>
	);
};
