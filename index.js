// ===========================
// Online Shopping Cart System
// ===========================

// ---- Global Scope ----
let cart = []; // global array to store cart items

// ---- Hoisting Demo ----
console.log("Hoisted var:", hoistedVar); // undefined
var hoistedVar = "I am hoisted";

console.log("\nCalling hoisted function before definition:");
checkout(); // function declaration hoisting

// ---- Functions ----

// 1. Function Declaration
function checkout() {
    if (cart.length === 0) {
        console.log("🛒 Cart is empty!");
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    console.log("🧾 Total Bill: ₹" + total);
}

// 2. Function Expression
const addToCart = function (itemName, price, quantity = 1) {
    const item = { itemName, price, quantity };
    cart.push(item); // push() array method
    console.log(`✅ Added ${quantity} ${itemName}(s) to cart`);
};

// 3. Arrow Function
const removeFromCart = (itemName) => {
    const index = cart.findIndex(item => item.itemName === itemName);
    if (index !== -1) {
        cart.splice(index, 1); // splice() array method
        console.log(`🗑️ Removed ${itemName} from cart`);
    } else {
        console.log("❌ Item not found in cart");
    }
};

// Apply discount (local scope demo)
const applyDiscount = () => {
    if (cart.length === 0) return 0;
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    let discountedPrice;
    if (total > 500) { // block scope demo
        let discount = 0.10;
        discountedPrice = total - total * discount;
    } else {
        discountedPrice = total;
    }
    return discountedPrice;
};

// Check if any item is expensive
const hasExpensiveItems = cart.some(item => item.price > 1000);

// Check if all items are in stock
const allInStock = cart.every(item => item.quantity <= 10);

// Generate checkout summary
const summary = () => cart.map(item => `${item.quantity} x ${item.itemName}`).join(", ");

// ---- Example Usage ----
addToCart("Laptop", 1200, 1);
addToCart("Mouse", 800, 2);
addToCart("Keyboard", 400, 1);

console.log("\nCart Summary:", summary());
console.log("💰 Discounted Total: ₹" + applyDiscount());
console.log("💎 Has expensive items?", hasExpensiveItems);
console.log("✅ All items in stock?", allInStock);

removeFromCart("Mouse");

checkout();
