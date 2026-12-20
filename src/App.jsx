import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Root } from "./components/Root/Root.jsx";
import { SubscriptionsSection } from "./components/Subscriptions/SubscriptionsSection.jsx";
import { SummarySection } from "./components/Summary/SummarySection.jsx";
import { GlobalStyle } from "./GlobalStyle.jsx";

const queryClient = new QueryClient();

export default function App() {
    const [filter, setFilter] = useState("all");

    return (
        <QueryClientProvider client={queryClient}>
            <GlobalStyle />
            <Root>
                <SummarySection filter={filter} onFilterChange={setFilter} />
                <SubscriptionsSection filter={filter} />
            </Root>
        </QueryClientProvider>
    );
}