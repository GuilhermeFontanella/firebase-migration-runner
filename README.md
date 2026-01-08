# Firestore Migration Tool 🚀

Este projeto é um utilitário em Node.js projetado para gerenciar **Data Migrations** no Google Cloud Firestore. Ele permite evoluir a estrutura do banco de dados NoSQL de forma controlada, mantendo um histórico de quais scripts já foram executados.

## 📌 Intuito do Projeto

Diferente de bancos SQL tradicionais, o Firestore não possui um esquema rígido (schema-less). À medida que a aplicação cresce, surge a necessidade de adicionar campos padrões, renomear propriedades ou converter tipos de dados em documentos que já existem no banco.

Este projeto resolve isso através de:
* **Execução em Lotes (Batch):** Respeita o limite de 500 operações por segundo do Firestore para garantir performance e integridade.
* **Histórico de Execução:** Evita que a mesma migração rode duas vezes através da coleção automática `_migrations_log`.
* **Segurança:** Utiliza o Firebase Admin SDK, permitindo alterações administrativas que ignoram restrições de regras de segurança do cliente.

---

## 🛠️ Pré-requisitos

1.  **Node.js** instalado (versão 14 ou superior).
2.  Uma conta de serviço do Firebase (arquivo `.json`):
    * Vá no Console do Firebase > Configurações do Projeto > Contas de Serviço.
    * Clique em **Gerar nova chave privada**.
    * Salve o arquivo na raiz deste projeto com o nome `firebaseAdminConfig.json`.

---

## 📂 Estrutura de Pastas

```text
├── migrations/          # Scripts individuais de migração
│   └── 001_script.js    # Lógica de alteração específica
├── runner.js            # Motor principal que executa e registra as migrações
├── firebaseAdminConfig.json # Credenciais de administrador (NÃO ENVIAR AO GIT)
└── package.json         # Dependências do projeto (firebase-admin)
