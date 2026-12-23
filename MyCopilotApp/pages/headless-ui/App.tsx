// HARNESS: the page shows src/ChatScreen.tsx (verbatim) and a bare useConfigureSuggestions call
// ("Configure them once, anywhere under the provider"), but no App/provider. Provider = quickstart App.tsx.
import { CopilotKitProvider, useConfigureSuggestions } from "@copilotkit/react-native/headless";
import { ChatScreen } from "./src/ChatScreen";
import { useWeatherCard } from "../tool-rendering/src/WeatherCard"; // HARNESS: added for this demo, not in the doc (the card is from its Tool Call Rendering page)

const runtimeUrl = "http://10.0.2.2:8332/api/headless-ui/copilotkit"; // HARNESS: harness runtime host

// HARNESS: wrapper component so the doc's hook call sits under the provider.
function Suggestions() {
  useConfigureSuggestions({
    suggestions: [
      { title: "Plan my day", message: "Plan my day around my calendar." },
      { title: "What's due?", message: "Which tasks are due this week?" },
    ],
  });
  return null;
}

// HARNESS: weather card added for this demo, not in the doc page, which gives no tool or card to try.
function WeatherCard() {
  useWeatherCard();
  return null;
}

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <Suggestions />
      <WeatherCard />{/* HARNESS: added for this demo, not in the doc */}
      <ChatScreen />
    </CopilotKitProvider>
  );
}
