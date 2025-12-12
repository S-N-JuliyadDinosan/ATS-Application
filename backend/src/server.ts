import app from './app';
import { env } from './config/env';

const port = env.port;
const host = '0.0.0.0';

app.listen(port, host, () => {
  // eslint-disable-next-line no-console
  console.log(`ATS backend listening on http://localhost:${port}`);
  // eslint-disable-next-line no-console
  console.log(`Server is ready to accept connections`);
}).on('error', (err) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server:', err);
  process.exit(1);
});


