import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, Box, Button, CircularProgress, Stack, Typography } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import { api } from '../api/axios';
import { Application, ApplicationStatus } from '../types';
import KanbanBoard from '../components/KanbanBoard';
import { useAuth } from '../contexts/AuthContext';

const STATUS_ORDER: ApplicationStatus[] = ['APPLIED', 'REVIEWING', 'INTERVIEW', 'OFFERED', 'REJECTED'];

const Dashboard = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  const isAdmin = !!user;

  const load = async () => {
    try {
      const { data } = await api.get<Application[]>('/applications');
      setApplications(data);
    } catch (err) {
      setError('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const grouped = useMemo(
    () =>
      STATUS_ORDER.map((status) => ({
        id: status,
        title: status,
        items: applications.filter((app) => app.status === status),
      })),
    [applications]
  );

  const updateStatus = async (id: number, status: ApplicationStatus) => {
    if (!isAdmin) {
      alert('Please login as admin to change application status');
      return;
    }
    try {
      await api.patch(`/applications/${id}/status`, { status });
      setApplications((prev) => prev.map((app) => (app.id === id ? { ...app, status } : app)));
    } catch (err) {
      alert('Failed to update status. Please login as admin.');
    }
  };

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Stack spacing={2}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Applications Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {applications.length} total application{applications.length !== 1 ? 's' : ''}
          </Typography>
        </Box>
        
        {!isAdmin && (
          <Button
            variant="contained"
            startIcon={<LockIcon />}
            onClick={() => navigate('/login')}
          >
            Admin Login
          </Button>
        )}
      </Box>

      {!isAdmin && (
        <Alert severity="info">
          You are viewing the dashboard in <strong>read-only mode</strong>. 
          Login as admin to change application statuses.
        </Alert>
      )}

      <KanbanBoard columns={grouped} onDragEnd={updateStatus} canDrag={isAdmin} />
    </Stack>
  );
};

export default Dashboard;


