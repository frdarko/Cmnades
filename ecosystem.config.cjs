module.exports = {
  apps: [{
    name: 'cinemeta-es',
    script: 'server.js',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '400M',
    env: {
      NODE_ENV: 'production',
      PORT: 7000
    }
  }]
};
