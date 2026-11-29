import { createServer } from 'node:http';
import { app } from './app.js';

const portValue = process.env.PORT ?? '3000';
const port = Number(portValue);

if (!/^\d+$/.test(portValue) || !Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('PORT must be a decimal integer from 1 to 65535.');
  process.exit(1);
}

const server = createServer(app);

server.on('error', (error: NodeJS.ErrnoException) => {
  console.error(`HTTP server error on port ${port}: ${error.code ?? error.message}`);
  process.exitCode = 1;
});

server.listen(port, () => {
  console.info(`Opinio is listening on port ${port}.`);
});
