import winston from 'winston';

const maskPII = (info) => {
  const piiFields = ['email', 'phone', 'password', 'resumeLink', 'pan', 'aadhaar', 'rollNo'];
  let stringified = JSON.stringify(info);
  piiFields.forEach(field => {
    const regex = new RegExp(`"${field}":"([^"]+)"`, 'gi');
    stringified = stringified.replace(regex, `"${field}":"***MASKED***"`);
  });
  return JSON.parse(stringified);
};

// LAYER 4: SIEM-ready structured JSON log with PII masking
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format(maskPII)(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/audit.log', level: 'info' })
  ]
});

export default logger;
