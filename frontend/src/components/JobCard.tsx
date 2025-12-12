import { Card, CardActions, CardContent, Chip, Stack, Typography } from '@mui/material';
import { Job } from '../types';

type Props = {
  job: Job;
  onApply: (job: Job) => void;
};

const JobCard = ({ job, onApply }: Props) => (
  <Card variant="outlined" sx={{ height: '100%' }}>
    <CardContent>
      <Typography variant="h6" fontWeight={700}>
        {job.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {job.location || 'Remote'}
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        {job.description.slice(0, 160)}
        {job.description.length > 160 ? '…' : ''}
      </Typography>
      <Stack direction="row" spacing={1}>
        {job.department && <Chip size="small" label={job.department} />}
      </Stack>
    </CardContent>
    <CardActions sx={{ px: 2, pb: 2 }}>
      <Typography
        component="button"
        color="primary"
        sx={{ cursor: 'pointer', fontWeight: 600, border: 'none', background: 'none' }}
        onClick={() => onApply(job)}
      >
        Apply
      </Typography>
    </CardActions>
  </Card>
);

export default JobCard;


