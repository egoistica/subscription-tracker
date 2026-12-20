import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Subscription } from "../entity/Subscription.js";
import { LocalStorageService } from "../../services/LocalStorage.js";

const SUBSCRIPTIONS_QUERY_KEY = ["subscriptions"];

export const useSubscriptions = () => {
    return useQuery({
        queryKey: SUBSCRIPTIONS_QUERY_KEY,
        queryFn: async () => LocalStorageService.getSubscriptions(),
    });
};

export const useCreateSubscription = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: async (payload) => {
            const items = LocalStorageService.getSubscriptions();
            const newItem = new Subscription(payload);
            const updatedItems = [...items, newItem];
            LocalStorageService.saveSubscriptions(updatedItems);
            return updatedItems;
        },
        onSuccess: (updatedItems) => {
            client.setQueryData(SUBSCRIPTIONS_QUERY_KEY, updatedItems);
            client.invalidateQueries({ queryKey: SUBSCRIPTIONS_QUERY_KEY });
        },
    });
};

export const useToggleSubscription = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: async (id) => {
            const updatedItems = LocalStorageService.getSubscriptions().map(
                (item) =>
                    item.id === id
                        ? new Subscription({ ...item, isActive: !item.isActive })
                        : item
            );
            LocalStorageService.saveSubscriptions(updatedItems);
            return updatedItems;
        },
        onSuccess: (updatedItems) => {
            client.setQueryData(SUBSCRIPTIONS_QUERY_KEY, updatedItems);
            client.invalidateQueries({ queryKey: SUBSCRIPTIONS_QUERY_KEY });
        },
    });
};

export const useDeleteSubscription = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: async (id) => {
            const updatedItems = LocalStorageService.getSubscriptions().filter(
                (item) => item.id !== id
            );
            LocalStorageService.saveSubscriptions(updatedItems);
            return updatedItems;
        },
        onSuccess: (updatedItems) => {
            client.setQueryData(SUBSCRIPTIONS_QUERY_KEY, updatedItems);
            client.invalidateQueries({ queryKey: SUBSCRIPTIONS_QUERY_KEY });
        },
    });
};