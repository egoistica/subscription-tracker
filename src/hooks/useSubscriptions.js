import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    createSubscription,
    deleteSubscription,
    getAllSubscriptions,
    toggleSubscriptionStatus,
} from "../service/SubscriptionService.js";

const QUERY_KEY = ["subscriptions"];

export const useSubscriptions = () => {
    return useQuery({
        queryKey: QUERY_KEY,
        queryFn: getAllSubscriptions,
    });
};

export const useCreateSubscription = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: (payload) => createSubscription(payload),
        onSuccess: () => {
            client.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
};

export const useToggleSubscription = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: (id) => toggleSubscriptionStatus(id),
        onSuccess: () => {
            client.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
};

export const useDeleteSubscription = () => {
    const client = useQueryClient();

    return useMutation({
        mutationFn: (id) => deleteSubscription(id),
        onSuccess: () => {
            client.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });
};