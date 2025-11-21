const { createApp, ref, onMounted, computed } = Vue;

createApp({
    setup() {
        const tables = ref([]);
        const menuItems = ref([]);
        const currentTable = ref(null);
        const cart = ref([]);

        // Mock Data for demonstration
        const mockTables = [
            { name: 'T1', table_number: '1', capacity: 4, status: 'Available' },
            { name: 'T2', table_number: '2', capacity: 2, status: 'Occupied' },
            { name: 'T3', table_number: '3', capacity: 6, status: 'Available' },
        ];

        const mockMenu = [
            { name: 'I1', item_name: 'Burger', price: 10, category: 'Food' },
            { name: 'I2', item_name: 'Fries', price: 5, category: 'Food' },
            { name: 'I3', item_name: 'Coke', price: 3, category: 'Drink' },
        ];

        onMounted(() => {
            // In real app: fetch from API
            tables.value = mockTables;
            menuItems.value = mockMenu;
        });

        const selectTable = (table) => {
            currentTable.value = table;
            cart.value = []; // Reset cart for new table or load existing order
        };

        const closeTable = () => {
            currentTable.value = null;
            cart.value = [];
        };

        const addToCart = (item) => {
            const existing = cart.value.find(i => i.name === item.name);
            if (existing) {
                existing.quantity++;
            } else {
                cart.value.push({ ...item, quantity: 1 });
            }
        };

        const cartTotal = computed(() => {
            return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        });

        const formatCurrency = (value) => {
            return '$' + value.toFixed(2);
        };

        const placeOrder = () => {
            alert(`Order placed for Table ${currentTable.value.table_number}!\nTotal: ${formatCurrency(cartTotal.value)}`);
            // In real app: POST to create Order and KOT
            cart.value = [];
            currentTable.value = null;
        };

        return {
            tables,
            menuItems,
            currentTable,
            cart,
            selectTable,
            closeTable,
            addToCart,
            cartTotal,
            formatCurrency,
            placeOrder
        };
    }
}).mount('#app');
