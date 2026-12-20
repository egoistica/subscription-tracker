export const CATEGORIES = [
    "Музыка",
    "Видео",
    "Нейросети",
    "Связь",
    "Облако",
    "Игры",
    "Другое",
];

export const ACCENT_COLORS = [
    "#2563eb",
    "#7c3aed",
    "#db2777",
    "#ea580c",
    "#059669",
    "#0f172a",
];

export class Subscription {
    id = "";
    name = "";
    price = 0;
    cycle = "month"; // month или year
    nextPaymentDate = "";
    category = "Другое";
    isActive = true;
    accentColor = "#2563eb";

    constructor({ name, price, cycle, nextPaymentDate, category, accentColor }) {
        this.id = crypto.randomUUID ? crypto.randomUUID() : "sub_" + Date.now();
        this.name = name.trim();
        this.price = Number(price);
        this.cycle = cycle;
        this.nextPaymentDate = nextPaymentDate;
        this.category = category;
        this.isActive = true;
        this.accentColor = accentColor;
    }
}