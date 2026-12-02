export const lightTheme = {
  colors: {
    primary: '#ffca28',
    primaryHover: '#ffb300',
    secondary: '#e53935',
    background: '#f5f5f5',
    text: '#333333',
    textMuted: '#666666',
    card: '#ffffff',
    buttonText: '#333333',
    price: '#00796b',
    border: '#dddddd',
    skeleton: '#e5e7eb',
    navbarBg: '#ffca28',
    navbarLogo: '#e53935',
    focus: '#e53935',
  },
  shadows: {
    sm: '0 4px 8px rgba(0, 0, 0, 0.1)',
    md: '0 8px 16px rgba(0, 0, 0, 0.15)',
  },
  radii: {
    sm: '4px',
    md: '8px',
  },
  transition: '200ms ease',
};

export const darkTheme = {
  ...lightTheme,
  colors: {
    primary: '#ffca28',
    primaryHover: '#ffd54f',
    secondary: '#ef5350',
    background: '#121212',
    text: '#f1f1f1',
    textMuted: '#bdbdbd',
    card: '#1e1e1e',
    buttonText: '#121212',
    price: '#4db6ac',
    border: '#333333',
    skeleton: '#2c2c2c',
    navbarBg: '#1e1e1e',
    navbarLogo: '#ffca28',
    focus: '#ffca28',
  },
  shadows: {
    sm: '0 4px 10px rgba(0, 0, 0, 0.4)',
    md: '0 8px 18px rgba(0, 0, 0, 0.55)',
  },
};
