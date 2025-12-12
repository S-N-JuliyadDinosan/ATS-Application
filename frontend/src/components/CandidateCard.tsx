import { Card, CardContent, Typography } from '@mui/material';
import { Candidate } from '../types';

type Props = {
  candidate: Candidate;
};

const CandidateCard = ({ candidate }: Props) => (
  <Card variant="outlined">
    <CardContent>
      <Typography variant="subtitle1" fontWeight={600}>
        {candidate.name}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {candidate.email}
      </Typography>
      {candidate.phone && (
        <Typography variant="body2" color="text.secondary">
          {candidate.phone}
        </Typography>
      )}
    </CardContent>
  </Card>
);

export default CandidateCard;


