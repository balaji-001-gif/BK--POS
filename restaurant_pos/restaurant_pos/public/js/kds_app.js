const { createApp, ref, onMounted } = Vue;

createApp({
    setup() {
        const kots = ref([]);

        const mockKOTs = [
            { name: 'KOT-2024-001', table: '1', status: 'Pending', items_json: '[{"item_name": "Burger", "quantity": 2}, {"item_name": "Coke", "quantity": 2}]' },
            { name: 'KOT-2024-002', table: '3', status: 'Preparing', items_json: '[{"item_name": "Fries", "quantity": 1}]' },
        ];

        onMounted(() => {
            kots.value = mockKOTs;
        });

        const refreshKOTs = () => {
            // In real app: fetch from API
            console.log("Refreshing KOTs...");
        };

        const parseItems = (json) => {
            try {
                return JSON.parse(json);
            } catch (e) {
                return [];
            }
        };

        const updateStatus = (kot, newStatus) => {
            kot.status = newStatus;
            // In real app: POST to update status
        };

        return {
            kots,
            refreshKOTs,
            parseItems,
            updateStatus
        };
    }
}).mount('#app');
