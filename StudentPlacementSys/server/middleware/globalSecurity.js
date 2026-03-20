import rateLimit from 'express-rate-limit';

// LAYER 2: Threat & Fraud Prevention
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100, // API Gateway rate throttling equivalent at app layer
  message: 'Too many requests, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

export const authLimiter = rateLimit({
  windowMs: 30 * 60 * 1000,
  max: 5, // 5 failed attempts -> 30-minute lockout
  message: 'Account locked due to multiple failed login attempts. Please try again in 30 minutes.',
  standardHeaders: true,
});

// LAYER 3: Data Security Headers (CSP, Strict-Transport-Security)
export const applySecurityHeaders = (app) => {
  app.use((req, res, next) => {
    // Content Security Policy
    res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com;");
    // Prevent Clickjacking
    res.setHeader('X-Frame-Options', 'DENY');
    // Prevent MIME-sniffing
    res.setHeader('X-Content-Type-Options', 'nosniff');
    // Enforce TLS (HSTS)
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
    // Prevent cross-site scripting
    res.setHeader('X-XSS-Protection', '1; mode=block');
    next();
  });
};
