import {
  AppBar,
  Button,
  Container,
  Tab,
  Tabs,
  Toolbar,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import JobsList from './pages/JobsList';
import JobDetail from './pages/JobDetail';
import Dashboard from './pages/Dashboard';
import ApplicationDetails from './pages/ApplicationDetails';

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const currentTab = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/application')
    ? 'dashboard'
    : 'jobs';

  const handleNav = (_: unknown, value: string) => {
    navigate(value === 'jobs' ? '/' : '/dashboard');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Don't show app bar on login page
  if (location.pathname === '/login') {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    );
  }

  return (
    <>
      <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #e0e0e0' }}>
        <Toolbar>
          <Typography 
            variant="h6" 
            sx={{ fontWeight: 700, cursor: 'pointer' }}
            onClick={() => navigate('/')}
          >
            ATS Portal
          </Typography>
          
          <Tabs 
            value={currentTab} 
            onChange={handleNav} 
            textColor="primary" 
            indicatorColor="primary" 
            sx={{ mx: 4 }}
          >
            <Tab label="Jobs" value="jobs" />
            <Tab label="Dashboard" value="dashboard" />
          </Tabs>

          <Box sx={{ flexGrow: 1 }} />

          {user ? (
            <Box display="flex" alignItems="center" gap={2}>
              <Chip
                icon={<AdminPanelSettingsIcon />}
                label={user.email}
                color="primary"
                variant="outlined"
                size="small"
              />
              <Button
                startIcon={<LogoutIcon />}
                onClick={handleLogout}
                color="inherit"
                size="small"
              >
                Logout
              </Button>
            </Box>
          ) : (
            <Button
              startIcon={<LoginIcon />}
              onClick={() => navigate('/login')}
              variant="outlined"
              size="small"
            >
              Admin Login
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 4 }} maxWidth="xl">
        <Routes>
          {/* Public Routes - Anyone can view */}
          <Route path="/" element={<JobsList />} />
          <Route path="/job/:id" element={<JobDetail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* Admin Only - Application Details (protected via UI) */}
          <Route path="/application/:id" element={<ApplicationDetails />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Container>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;


