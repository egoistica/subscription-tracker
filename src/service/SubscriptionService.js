import { Subscription } from "../model/Subscription.js";

const STORAGE_KEY = "subscriptions";

const readStorage = () => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
        return JSON.parse(raw);
    } catch {
        return [];
    }
};

const writeStorage = (items) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const getAllSubscriptions = async () => {
    return readStorage();
};

export const createSubscription = async (payload) => {
    const items = readStorage();
    const newItem = new Subscription(payload);
    writeStorage([...items, newItem]);
    return newItem;
};

export const toggleSubscriptionStatus = async (id) => {
    const items = readStorage().map((item) =>
        item.id === id ? { ...item, isActive: !item.isActive } : item
    );
    writeStorage(items);
    return items;
};

export const deleteSubscription = async (id) => {
    const items = readStorage().filter((item) => item.id !== id);
    writeStorage(items);
    return items;
};