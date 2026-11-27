/**
 * An online store has customer orders.
 * Tasks:
 * 1. Get only completed orders.
 * 2. Calculate the total value of each order.
 * 3. Find the customer who spent the most.
 * 4. Calculate the total revenue from completed orders.
 * 5. Find all products that have been purchased.
 */
type Item = {
    product: string;
    price: number;
    quantity: number;
};

type Order = {
    id: number;
    customer: string;
    status: string;
    items: Item[];
};

const orders: Order[] = [
    {
        id: 101,
        customer: "Andi",
        status: "completed",
        items: [
            { product: "Keyboard", price: 350000, quantity: 1 },
            { product: "Mouse", price: 150000, quantity: 2 },
        ],
    },
    {
        id: 102,
        customer: "Budi",
        status: "cancelled",
        items: [
            { product: "Monitor", price: 2500000, quantity: 1 },
        ],
    },
    {
        id: 103,
        customer: "Citra",
        status: "completed",
        items: [
            { product: "Monitor", price: 2500000, quantity: 2 },
            { product: "Keyboard", price: 350000, quantity: 1 },
        ],
    },
];

const completedOrders = orders.filter((order) => order.status === "completed");

const orderTotals = completedOrders.map((order) => {
    const total = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return { id: order.id, customer: order.customer, total: total };
});

const topCustomer = orderTotals.reduce((top, current) => {
    return current.total > top.total ? current : top;
});

const totalRevenue = orderTotals.reduce((sum, order) => sum + order.total, 0);

const purchasedProducts: string[] = [];

for (const order of completedOrders) {
    for (const item of order.items) {
        if (!purchasedProducts.includes(item.product)) {
            purchasedProducts.push(item.product);
        }
    }
}

console.log("Completed Orders:", completedOrders);
console.log("Order Totals:", orderTotals);
console.log("Top Customer:", topCustomer.customer, "-", topCustomer.total);
console.log("Total Revenue:", totalRevenue);
console.log("Purchased Products:", purchasedProducts);