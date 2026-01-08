const admin = require('firebase-admin');
const path = require('path');

/**
 * -> Vá no Console do Firebase: https://console.firebase.google.com/;
 * -> Configurações do projeto -> Contas de Serviço;
 * -> Clique em Gerar nova chave privada. Isso vai baixar um arquivo .json
 * -> Copie o conteúdo do json para firebaseAdminConfig.json
 */
const serviceAccount = require('./firebaseAdminConfig.json');

// Inicialização
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

async function run() {
  const argName = process.argv[2]; 
  if (!argName) {
    console.error("❌ Erro: Informe o nome da migração. Ex: node runner.js 001_add_status");
    process.exit(1);
  }

  // Garante que o nome termine com .js e resolve o caminho
  const migrationFileName = argName.endsWith('.js') ? argName : `${argName}.js`;
  const migrationPath = path.join(__dirname, 'migrations', migrationFileName);

  console.log(`\n🚀 Preparando migração: ${migrationFileName}`);

  try {
    // 1. Verificar se a migração já foi executada no passado
    const logRef = db.collection('_migrations_log').doc(migrationFileName);
    const logDoc = await logRef.get();

    if (logDoc.exists) {
      console.warn(`⚠️  Atenção: A migração "${migrationFileName}" já foi executada em ${logDoc.data().executedAt.toDate()}.`);
      console.log("Abortando para evitar duplicidade.\n");
      process.exit(0);
    }

    // 2. Importar e Executar a migração
    const migration = require(migrationPath);
    console.log(`--- Executando: ${migrationFileName} ---`);
    
    await migration.up(db); 

    // 3. Registrar sucesso no log do Firestore
    await logRef.set({
      executedAt: admin.firestore.FieldValue.serverTimestamp(),
      status: 'completed',
      fileName: migrationFileName
    });

    console.log(`✅ Sucesso: ${migrationFileName} finalizada e registrada.\n`);

  } catch (error) {
    console.error(`\n❌ ERRO na migração ${migrationFileName}:`);
    console.error(error.message);
    process.exit(1);
  } finally {
    // Pequeno delay para garantir que os logs do Firebase terminem
    setTimeout(() => process.exit(), 1000);
  }
}

run();