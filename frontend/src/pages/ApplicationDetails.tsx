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
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import WorkIcon from '@mui/icons-material/Work';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import DescriptionIcon from '@mui/icons-material/Description';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import SaveIcon from '@mui/icons-material/Save';
import DownloadIcon from '@mui/icons-material/Download';
import { api } from '../api/axios';
import { Application, ApplicationStatus } from '../types';

const STATUS_COLORS: Record<ApplicationStatus, string> = {
  APPLIED: '#2196f3',
  REVIEWING: '#ff9800',
  INTERVIEW: '#9c27b0',
  OFFERED: '#4caf50',
  REJECTED: '#f44336',
};

const ApplicationDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        const { data } = await api.get<Application>(`/applications/${id}`);
        setApplication(data);
        setNotes(data.notes || '');
      } catch (err) {
        setError('Failed to load application details');
      } finally {
        setLoading(false);
      }
    };
    fetchApplication();
  }, [id]);

  const handleStatusChange = async (newStatus: ApplicationStatus) => {
    if (!application) return;
    setUpdatingStatus(true);
    try {
      await api.patch(`/applications/${application.id}/status`, { status: newStatus });
      setApplication({ ...application, status: newStatus });
    } catch (err) {
      setError('Failed to update status');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!application) return;
    setSavingNotes(true);
    try {
      await api.patch(`/applications/${application.id}/notes`, { notes });
      setApplication({ ...application, notes });
    } catch (err) {
      setError('Failed to save notes');
    } finally {
      setSavingNotes(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error || !application) {
    return <Alert severity="error">{error || 'Application not found'}</Alert>;
  }

  const { candidate, job, status, resumePath, appliedAt } = application;

  return (
    <Box>
      {/* Header */}
      <Box display="flex" alignItems="center" gap={2} mb={3}>
        <IconButton onClick={() => navigate('/dashboard')}>
          <ArrowBackIcon />
        </IconButton>
        <Box flex={1}>
          <Typography variant="h5" fontWeight={700}>
            Application Details
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Application #{application.id}
          </Typography>
        </Box>
        <Chip
          label={status}
          sx={{
            backgroundColor: STATUS_COLORS[status],
            color: 'white',
            fontWeight: 700,
            fontSize: '0.9rem',
            px: 1,
          }}
        />
      </Box>

      <Grid container spacing={3}>
        {/* Left Column - Candidate & Job Info */}
        <Grid item xs={12} md={8}>
          {/* Candidate Information */}
          <Card variant="outlined" sx={{ mb: 3 }}>
            <CardContent>
              <Stack direction="row" alignItems="center" gap={1} mb={2}>
                <PersonIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Candidate Information
                </Typography>
              </Stack>
              <Divider sx={{ mb: 2 }} />
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">
                    Full Name
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {candidate.name}
                  </Typography>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <Stack direction="row" alignItems="center" gap={0.5}>
                    <EmailIcon fontSize="small" color="action" />
                    <Typography variant="caption" color="text.secondary">
                      Email
                    </Typography>
                  </Stack>
                  <Typography variant="body1">
                    <a href={`mailto:${candidate.email}`} style={{ color: '#1976d2' }}>
                      {candidate.email}
                    </a>
                  </Typography>
                </Grid>

                {candidate.phone && (
                  <Grid item xs={12} sm={6}>
                    <Stack direction="row" alignItems="center" gap={0.5}>
                      <PhoneIcon fontSize="small" color="action" />
                      <Typography variant="caption" color="text.secondary">
                        Phone
                      </Typography>
                    </Stack>
                    <Typography variant="body1">
                      <a href={`tel:${candidate.phone}`} style={{ color: '#1976d2' }}>
                        {candidate.phone}
                      </a>
                    </Typography>
                  </Grid>
                )}

                {appliedAt && (
                  <Grid item xs={12} sm={6}>
                    <Stack direction="row" alignItems="center" gap={0.5}>
                      <CalendarTodayIcon fontSize="small" color="action" />
                      <Typography variant="caption" color="text.secondary">
                        Applied On
                      </Typography>
                    </Stack>
                    <Typography variant="body1">
                      {new Date(appliedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>

          {/* Job Information */}
          <Card variant="outlined" sx={{ mb: 3 }}>
            <CardContent>
              <Stack direction="row" alignItems="center" gap={1} mb={2}>
                <WorkIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Applied Position
                </Typography>
              </Stack>
              <Divider sx={{ mb: 2 }} />

              <Typography variant="h6" fontWeight={600} gutterBottom>
                {job.title}
              </Typography>

              <Stack direction="row" gap={2} flexWrap="wrap" mb={2}>
                {job.location && (
                  <Stack direction="row" alignItems="center" gap={0.5}>
                    <LocationOnIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {job.location}
                    </Typography>
                  </Stack>
                )}
                {job.department && (
                  <Chip label={job.department} size="small" variant="outlined" />
                )}
              </Stack>

              <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'pre-wrap' }}>
                {job.description}
              </Typography>
            </CardContent>
          </Card>

          {/* Notes Section */}
          <Card variant="outlined">
            <CardContent>
              <Stack direction="row" alignItems="center" gap={1} mb={2}>
                <DescriptionIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Recruiter Notes
                </Typography>
              </Stack>
              <Divider sx={{ mb: 2 }} />

              <TextField
                multiline
                minRows={4}
                fullWidth
                placeholder="Add notes about this candidate..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                variant="outlined"
                sx={{ mb: 2 }}
              />
              <Button
                variant="contained"
                startIcon={savingNotes ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
                onClick={handleSaveNotes}
                disabled={savingNotes || notes === (application.notes || '')}
              >
                {savingNotes ? 'Saving...' : 'Save Notes'}
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column - Actions */}
        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ position: 'sticky', top: 20 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                Actions
              </Typography>
              <Divider sx={{ mb: 2 }} />

              {/* Status Update */}
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Application Status</InputLabel>
                <Select
                  value={status}
                  label="Application Status"
                  onChange={(e) => handleStatusChange(e.target.value as ApplicationStatus)}
                  disabled={updatingStatus}
                >
                  {(['APPLIED', 'REVIEWING', 'INTERVIEW', 'OFFERED', 'REJECTED'] as ApplicationStatus[]).map((s) => (
                    <MenuItem key={s} value={s}>
                      <Stack direction="row" alignItems="center" gap={1}>
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            backgroundColor: STATUS_COLORS[s],
                          }}
                        />
                        {s}
                      </Stack>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Resume Download */}
              {resumePath ? (
                <Button
                  variant="contained"
                  fullWidth
                  startIcon={<DownloadIcon />}
                  href={`http://localhost:4000${resumePath}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ mb: 2 }}
                >
                  Download Resume
                </Button>
              ) : (
                <Alert severity="info" sx={{ mb: 2 }}>
                  No resume uploaded
                </Alert>
              )}

              {/* Quick Contact */}
              <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                Quick Contact
              </Typography>
              <Stack spacing={1}>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<EmailIcon />}
                  href={`mailto:${candidate.email}?subject=Regarding your application for ${job.title}`}
                >
                  Send Email
                </Button>
                {candidate.phone && (
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<PhoneIcon />}
                    href={`tel:${candidate.phone}`}
                  >
                    Call Candidate
                  </Button>
                )}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ApplicationDetails;
