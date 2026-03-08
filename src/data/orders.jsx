const rawOrders = [ 
    {
        id: 1,
        customer: { name: "Alice", address: { city: "New York" } },
        items: [{ price: 200 }, { price: 350 }],
        status: "delivered",
        timestamp: 1672531200000,
    },
    {
        id: 2,
        customer: { name: "Bob" },
        items: [{ price: 50 }, { price: 10 }],
        status: "cancelled",
        timestamp: 1672617600000,
    },
    {
        id: 3,
        items: [{ price: 600 }, { price: 200 }],
        status: "shipped",
        timestamp: 1672704000000,
    },
    {
        id: 4,
        customer: { name: "David", address: { city: "Los Angeles" } },
        items: [{ price: 1000 }],
        status: "delivered",
        timestamp: 1672444800000,
    },
];

export default rawOrders;