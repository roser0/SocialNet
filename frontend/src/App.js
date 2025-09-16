import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Feed from './pages/Feed';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import Login from './pages/Login';
import Register from './pages/Register';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import { isAuthenticated } from './utils/auth';
import { Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { useContext } from 'react';

const theme = createTheme({
  palette: {
    primary: { main: '#00bcd4' },
    secondary: { main: '#ff4081' },
    background: { default: '#f5f5f5' },
  },
});

function App() {
  return (
    <AuthProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <AuthContext.Consumer>
            {({ isAuth }) => (
              <Routes>
                <Route path="/" element={isAuth ? <Feed /> : <Navigate to="/login" />} />
                <Route path="/profile/:id" element={isAuth ? <Profile /> : <Navigate to="/login" />} />
                <Route path="/messages" element={isAuth ? <Messages /> : <Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Routes>
            )}
          </AuthContext.Consumer>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
