module.exports = {
    up: async (db) => {
        const snapshot = await db.collection('transactions').get();
        console.log(`Migrando ${snapshot.size} transações...`);

        let batch = db.batch();
        let count = 0;

        for (const doc of snapshot.docs) {
            batch.update(doc.ref, { status: 'ativo' });
            count++;

            // Se chegar em 500, envia e começa um novo lote
            if (count === 500) {
                await batch.commit();
                batch = db.batch();
                count = 0;
            }
        }

        // Envia o que restou
        if (count > 0) {
            await batch.commit();
        }
        
        return Promise.resolve();
    }
}