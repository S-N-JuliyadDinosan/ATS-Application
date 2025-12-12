import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import WorkIcon from '@mui/icons-material/Work';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { api } from '../api/axios';
import { Job } from '../types';
import ApplyPage from './ApplyPage';

const JobDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await api.get<Job>(`/jobs/${id}`);
        setJob(data);
      } catch (err) {
        setError('Failed to load job');
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  if (loading) return <CircularProgress />;
  if (error || !job) return <Alert severity="error">{error || 'Job not found'}</Alert>;

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/')}
        sx={{ mb: 2 }}
      >
        Back to Jobs
      </Button>

      <Card variant="outlined" sx={{ mb: 3 }}>
        <CardContent>
          <Stack spacing={2}>
            <Stack direction="row" spacing={1} alignItems="center">
              <WorkIcon color="primary" />
              <Typography variant="h5" fontWeight={700}>
                {job.title}
              </Typography>
            </Stack>

            <Stack direction="row" spacing={2} flexWrap="wrap">
              {job.location && (
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <LocationOnIcon fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    {job.location}
                  </Typography>
                </Stack>
              )}
              {job.department && (
                <Chip label={job.department} size="small" />
              )}
            </Stack>

            <Divider />

            <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
              {job.description}
            </Typography>
          </Stack>
        </CardContent>
      </Card>

      <ApplyPage job={job} />
    </Box>
  );
};

export default JobDetail;


