import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { api } from '../api/axios';
import { Job } from '../types';

type Props = {
  job: Job;
};

const ApplyPage = ({ job }: Props) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' });
  const [resume, setResume] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    if (!form.name || !form.email) {
      setError('Name and email are required');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('jobId', String(job.id));
      formData.append('name', form.name);
      formData.append('email', form.email);
      if (form.phone) formData.append('phone', form.phone);
      if (form.notes) formData.append('notes', form.notes);
      if (resume) formData.append('resume', resume);

      await api.post('/apply', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSuccess(true);
      setForm({ name: '', email: '', phone: '', notes: '' });
      setResume(null);
    } catch (err) {
      setError('Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Card variant="outlined">
        <CardContent>
          <Stack spacing={2} alignItems="center" py={4}>
            <CheckCircleIcon color="success" sx={{ fontSize: 64 }} />
            <Typography variant="h5" fontWeight={700} textAlign="center">
              Application Submitted!
            </Typography>
            <Typography variant="body1" color="text.secondary" textAlign="center">
              Thank you for applying to <strong>{job.title}</strong>.
              <br />
              We will review your application and get back to you soon.
            </Typography>
            <Stack direction="row" spacing={2} mt={2}>
              <Button variant="contained" onClick={() => navigate('/dashboard')}>
                View Dashboard
              </Button>
              <Button variant="outlined" onClick={() => navigate('/')}>
                Browse More Jobs
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
          Apply for this position
        </Typography>
        <Stack spacing={2} maxWidth={480}>
          <TextField
            label="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            fullWidth
          />
          <TextField
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            fullWidth
          />
          <TextField
            label="Phone (optional)"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            fullWidth
          />
          <TextField
            label="Cover letter / Notes (optional)"
            multiline
            minRows={3}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            fullWidth
          />
          <Button 
            variant="outlined" 
            component="label"
            startIcon={<CloudUploadIcon />}
            sx={{ justifyContent: 'flex-start' }}
          >
            {resume ? resume.name : 'Upload Resume (PDF, DOC)'}
            <input
              type="file"
              hidden
              onChange={(e) => setResume(e.target.files?.[0] ?? null)}
              accept=".pdf,.doc,.docx"
            />
          </Button>
          <Button 
            variant="contained" 
            disabled={loading || !form.name || !form.email} 
            onClick={submit}
            size="large"
          >
            {loading ? <CircularProgress size={20} /> : 'Submit Application'}
          </Button>
          {error && <Alert severity="error">{error}</Alert>}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ApplyPage;


