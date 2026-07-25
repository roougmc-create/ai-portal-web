const { execSync } = require('child_process');
const path = require('path');

console.log('Configurando banco de dados...');

try {
console.log('Aplicando migrations do Prisma...');
execSync('npx prisma migrate deploy', {
    stdio: 'inherit',
    cwd: __dirname
  });
  console.log('✅ Banco de dados configurado com sucesso!');
} catch (error) {
  console.error('❌ Erro ao configurar banco de dados:', error.message);
  process.exit(1);
}
