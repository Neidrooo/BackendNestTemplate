import { registerAs } from '@nestjs/config';

export default registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET || 'defaultSecret',
  expirationTime: parseInt(process.env.JWT_EXPIRATION_TIME, 10) || 3600,
  refreshSecret: process.env.JWT_REFRESH_SECRET || 'defaultRefreshSecret',
  refreshExpirationTime: parseInt(process.env.JWT_REFRESH_EXPIRATION_TIME, 10) || 604800,
}));
