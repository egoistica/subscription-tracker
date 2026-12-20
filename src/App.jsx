import { useState } from "react";
import styled from "styled-components";
import { SubscriptionsSection } from "./subscriptions/SubscriptionsSection.jsx";
import { SummarySection } from "./summary/SummarySection.jsx";

const MainContainer = styled.div`
    max-width: 1040px;
    margin: 0 auto;
    padding: 32px 20px 48px;
    display: flex;
    flex-direction: column;
    gap: 24px;
`;

function App() {
  const [filter, setFilter] = useState("all");

  return (
      <MainContainer>
        <SummarySection filter={filter} onFilterChange={setFilter} />
        <SubscriptionsSection filter={filter} />
      </MainContainer>
  );
}

export default App;