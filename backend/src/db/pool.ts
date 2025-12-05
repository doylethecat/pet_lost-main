import mysql from 'mysql2/promise';
import { env } from '../config/env';

const poolConfig: mysql.PoolOptions = {
  host: env.mysql.host,
  port: env.mysql.port,
  user: env.mysql.user,
  password: env.mysql.password,
  database: env.mysql.database,
  connectionLimit: 10,
};

// TiDB Serverless requires TLS; allow opting out via env for local dev.
if (env.mysql.enableSsl) {
  poolConfig.ssl = {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: env.mysql.rejectUnauthorized,
  };
}

export const pool = mysql.createPool(poolConfig);
