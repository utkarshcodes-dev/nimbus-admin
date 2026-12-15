// Nimbus addition: generated demo orders for the Orders manager page.
export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";
export interface Order {
  id: string;
  customer: string;
  email: string;
  city: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  status: OrderStatus;
  payment: "UPI" | "Card" | "COD" | "Net banking";
  placedAt: string;
  history: { status: OrderStatus; at: string }[];
}

const NAMES = ["Aarav Mehta", "Diya Kapoor", "Kabir Shah", "Ananya Iyer", "Vivaan Rao", "Saanvi Nair", "Arjun Verma", "Myra Joshi", "Reyansh Gupta", "Ira Bose", "Advait Kulkarni", "Kiara Menon", "Dhruv Malhotra", "Anika Reddy", "Ishaan Chawla", "Navya Pillai"];
const CITIES = ["New Delhi", "Mumbai", "Bengaluru", "Pune", "Hyderabad", "Chennai", "Jaipur", "Kolkata", "Ahmedabad", "Lucknow"];
const PRODUCTS: [string, number][] = [["Aero Wireless Earbuds", 3499], ["Nimbus Smartwatch S2", 8999], ["Linen Overshirt", 1899], ["Ceramic Pour-over Kit", 2499], ["Trail Running Shoes", 5999], ["Mechanical Keyboard 75%", 6499], ["Desk Lamp Halo", 2199], ["Canvas Backpack 24L", 2799], ["Cold Brew Bottle", 899], ["Noise-cancel Headphones", 12999]];
const PAY = ["UPI", "Card", "COD", "Net banking"] as const;
const FLOW: OrderStatus[] = ["pending", "processing", "shipped", "delivered"];

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

export function makeOrders(n = 86): Order[] {
  const r = rng(42);
  const now = Date.now();
  return Array.from({ length: n }, (_, i) => {
    const name = NAMES[Math.floor(r() * NAMES.length)];
    const items = Array.from({ length: 1 + Math.floor(r() * 3) }, () => {
      const [pn, price] = PRODUCTS[Math.floor(r() * PRODUCTS.length)];
      return { name: pn, qty: 1 + Math.floor(r() * 2), price };
    });
    const placed = now - (i * 0.45 + r() * 0.8) * 86400000;
    const ageDays = (now - placed) / 86400000;
    let status: OrderStatus = ageDays < 1.2 ? "pending" : ageDays < 3 ? "processing" : ageDays < 7 ? "shipped" : "delivered";
    if (r() < 0.07) status = "cancelled";
    const history: Order["history"] = [];
    const steps = status === "cancelled" ? ["pending", "cancelled"] : FLOW.slice(0, FLOW.indexOf(status) + 1);
    steps.forEach((s, k) => history.push({ status: s as OrderStatus, at: new Date(placed + k * 1.6 * 86400000 + r() * 3600000 * 6).toISOString() }));
    return {
      id: "NB-" + (10480 - i),
      customer: name,
      email: name.split(" ")[0].toLowerCase() + "@example.com",
      city: CITIES[Math.floor(r() * CITIES.length)],
      items,
      total: items.reduce((s, it) => s + it.qty * it.price, 0),
      status,
      payment: PAY[Math.floor(r() * PAY.length)],
      placedAt: new Date(placed).toISOString(),
      history,
    };
  });
}

export const ORDERS = makeOrders();
export const inr = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
