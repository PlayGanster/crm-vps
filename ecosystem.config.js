module.exports = {
  apps: [
    {
      name: 'dedline-crm-backend',
      cwd: '/var/www/dedline-crm/backend',
      script: 'node',
      args: 'dist/src/main',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        REDIS_HOST: 'localhost',
        REDIS_PORT: '6379',
        REDIS_DB: '0',
        REDIS_PASSWORD: '',
        CACHE_TTL: '300',
      },
    },
    {
      name: 'dedline-crm-frontend',
      cwd: '/var/www/dedline-crm/frontend',
      script: 'npm',
      args: 'run dev',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 5173,
      },
    },
  ],
};
