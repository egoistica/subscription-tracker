import { Subscription } from "../data/entity/Subscription.js";

const SUBSCRIPTIONS_LOCAL_STORAGE_KEY = "SUBSCRIPTIONS_LOCAL_STORAGE_KEY";

export const LocalStorageService = {
    getSubscriptions: () => {
        const rawItems = localStorage.getItem(SUBSCRIPTIONS_LOCAL_STORAGE_KEY);
        if (!rawItems) return [];

        try {
            const parsed = JSON.parse(rawItems);
            return Array.isArray(parsed)
                ? parsed.map((item) => new Subscription(item))
                : [];
        } catch {
            return [];
        }
    },

    saveSubscriptions: (items) => {
        localStorage.setItem(
            SUBSCRIPTIONS_LOCAL_STORAGE_KEY,
            JSON.stringify(items)
        );
    },
};