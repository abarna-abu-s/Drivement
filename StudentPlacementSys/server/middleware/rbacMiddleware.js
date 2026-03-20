// LAYER 1: Authorization (RBAC - Role Based Access Control)
export const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    // Zero Trust Check: Explicit permission check
    if (!req.user || !req.user.role) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    // Context-aware ABAC stub check (e.g., locking access after midnight if not admin)
    const hour = new Date().getHours();
    if (req.user.role !== 'admin' && (hour < 6 || hour > 22)) {
      return res.status(403).json({ message: 'Context-aware block: Access outside business hours is restricted.' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden: Insufficient privileges' });
    }
    
    next();
  };
};
