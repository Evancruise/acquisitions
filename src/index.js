import app from './app.js';
import logger from '#config/logger.js';

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  logger.info(`🚀 Server is running at http://localhost:${PORT}`);
});

export default app;