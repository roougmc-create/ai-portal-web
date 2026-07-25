/**
 * Script para criar o primeiro usuário admin
 * Execute após o deploy e configuração do banco de dados
 * 
 * Uso:
 *   1. Configure DATABASE_URL no .env (banco de produção)
 *   2. Execute: node setup-admin.js
 *   3. O script criará um admin com seu email
 *   4. Faça login via /auth/login e altere a senha imediatamente
 */

const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  const adminEmail = 'rogerluizpontesdossantos@gmail.com'
  const adminName = 'dizzritimia'
  
  // Gere uma senha temporária segura
  const tempPassword = 'TempAdmin' + Math.random().toString(36).slice(-8) + '!'
  const hashedPassword = await bcrypt.hash(tempPassword, 10)

  console.log('🔧 Criando usuário admin...')
  console.log(`   Email: ${adminEmail}`)
  console.log(`   Nome: ${adminName}`)
  console.log('')

  try {
    // Verificar se já existe um usuário com esse email
    const existingUser = await prisma.user.findUnique({
      where: { email: adminEmail }
    })

    if (existingUser) {
      // Atualizar para admin
      await prisma.user.update({
        where: { email: adminEmail },
        data: { 
          role: 'ADMIN',
          name: adminName
        }
      })
      console.log('✅ Usuário existente atualizado para ADMIN')
      console.log('')
      console.log('📧 Faça login com seu email e senha cadastrada')
      console.log('   URL: https://seu-dominio.vercel.app/auth/login')
    } else {
      // Criar novo admin
      const admin = await prisma.user.create({
        data: {
          email: adminEmail,
          name: adminName,
          password: hashedPassword,
          role: 'ADMIN'
        }
      })
      
      console.log('✅ Admin criado com sucesso!')
      console.log('')
      console.log('🔐 CREDENCIAIS TEMPORÁRIAS:')
      console.log(`   Email: ${adminEmail}`)
      console.log(`   Senha: ${tempPassword}`)
      console.log('')
      console.log('⚠️  IMPORTANTE:')
      console.log('   1. Faça login imediatamente: https://seu-dominio.vercel.app/auth/login')
      console.log('   2. ALTERE A SENHA após o primeiro login')
      console.log('   3. NÃO compartilhe essa senha com ninguém')
    }

    console.log('')
    console.log('📋 Próximos passos:')
    console.log('   1. Acesse /admin para verificar acesso')
    console.log('   2. Adicione fontes RSS em /admin/sources')
    console.log('   3. Execute coleta: POST /api/content/collect')
    console.log('')

  } catch (error) {
    console.error('❌ Erro ao criar admin:', error.message)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

main()
