// PM2 na VPS (usuário puraweb-api, pasta ~/app). O deploy.sh já roda isto.
// Chaves e senhas não ficam aqui: ficam no ~/app/.env, que o server.js lê.
module.exports = {
  apps: [
    {
      name: "diagnostico",
      script: "server.js",
      cwd: __dirname,
      // Node 24 instalado só para este usuário (o do sistema é o 20, sem suporte)
      interpreter: "/home/puraweb-api/.local/node/bin/node",
      env: {
        NODE_ENV: "production",
        PORT: "3020",
        HOST: "127.0.0.1",
        // localhost:3013 é o "npm run dev" do site, para testar a página local
        ORIGENS: "https://puraweb.com.br,http://localhost:3013",
        SITE_URL: "https://puraweb.com.br",
        DATA_DIR: "/home/puraweb-api/dados",
        // O e-mail (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS e AVISO_PARA) fica
        // no .env; sem SMTP_HOST/SMTP_PORT vale mail.puraweb.com.br:465
      },
      max_memory_restart: "300M",
      // Dá tempo de terminar as análises em andamento num restart
      kill_timeout: 30000,
      restart_delay: 3000,
    },
  ],
};
