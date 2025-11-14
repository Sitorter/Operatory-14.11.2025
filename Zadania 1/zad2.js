function verifyOrder(order = {}) {
    const {
        products = [],
        promoCode = null,
        customer = { premium: false }
    } = order;

    let subtotal = 0;
    let totalItems = 0;

    for (let item of products) {
        const price = item.price > 0 ? item.price : 0;
        const qty = item.quantity > 0 ? item.quantity : 0;
        subtotal += price * qty;
        totalItems += qty;
    }

    const freeShipping = subtotal > 100 && customer.premium === true;
    const discount = (promoCode === "LUB" || totalItems > 5) ? 0.1 : 0;
    let total = subtotal - (subtotal * discount);
    total += !freeShipping ? 10 : 0;
    total = Math.round(total * 100) / 100;

    return {
        subtotal,
        totalItems,
        discountPercent: discount * 100,
        freeShipping,
        total
    };
}

const testOrders = [
    {
        products: [
            { name: "Kierownica Logitech G923", price: 1500, quantity: 1 },
            { name: "Rękawiczki sim racing", price: 80, quantity: 2 }
        ],
        promoCode: "LUB",
        customer: { premium: true }
    },
    {
        products: [
            { name: "Kubek z logiem auta", price: 30, quantity: 2 }
        ],
        promoCode: null,
        customer: { premium: false }
    },
    {
        products: [],
        promoCode: "LUB",
        customer: { premium: false }
    },
    {
        products: [
            { name: "Opona", price: -100, quantity: 3 }
        ],
        customer: { premium: true }
    }
];

for (let i = 0; i < testOrders.length; i++) {
    console.log(" ");
    console.log(`--- Zamówienie ${i + 1} ---`);
    console.log(verifyOrder(testOrders[i]));
}
