// generate-env.js - Gera env.js a partir das variáveis de ambiente (Vercel / CI)
const fs = require('fs');

const url = process.env.VITE_SUPABASE_URL || '';
const key = process.env.VITE_SUPABASE_ANON_KEY || '';
const sst = process.env.VITE_SST_APP_URL || 'https://sst.amengenhariaseg.com.br';
const crmWebhook = process.env.VITE_CRM_WEBHOOK_URL || '';

if (!url || !key) {
  console.warn('[generate-env] AVISO: VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY nao definidos.');
}
if (!crmWebhook) {
  console.warn('[generate-env] AVISO: VITE_CRM_WEBHOOK_URL nao definido. Leads nao serao espelhados no CRM.');
}

const content = `// Gerado automaticamente pelo build - NAO EDITAR MANUALMENTE
window.__CONFIG = {
  SUPABASE_URL: ${JSON.stringify(url)},
  SUPABASE_ANON_KEY: ${JSON.stringify(key)},
  SST_APP_URL: ${JSON.stringify(sst)},
  CRM_WEBHOOK_URL: ${JSON.stringify(crmWebhook)}
};
`;

fs.writeFileSync('env.js', content, 'utf8');
console.log('[generate-env] env.js gerado com sucesso.');
