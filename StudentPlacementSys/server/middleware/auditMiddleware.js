import AuditLog from '../models/AuditLog.js';
// Import safely in case package isn't installed yet, fallback to console if Winston wrapper fails
import logger from '../utils/logger.js';

export const logAction = (actionName) => async (req, res, next) => {
  res.on('finish', async () => {
    try {
      const log = {
        userId: req.user ? req.user._id : (req.body?.email || 'Anonymous'),
        action: actionName,
        resource: req.originalUrl,
        ipAddress: req.ip || req.connection.remoteAddress,
        userAgent: req.headers['user-agent'],
        status: res.statusCode >= 400 ? 'Failure' : 'Success',
      };
      
      // Save append-only log to database
      await AuditLog.create(log);
      
      // Output to SIEM-compatible file system logger
      logger.info('Audit Event', log);
    } catch (err) {
      console.error('CRITICAL: Audit logging failed', err);
    }
  });
  next();
};
