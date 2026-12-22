# FINDINGS: Agent Spec, React Native

Open doc defects on the React Native section of the Agent Spec docs (Android emulator; iOS not testable on Windows). Built 2026-12-01 without a local probe: every entry is from the doc and the published adapter source, to be confirmed by the first CI run.

Stack: @copilotkit/react-native 1.93.1, @copilotkit/runtime 1.93.1, react-native 0.88.1, react-native-reanimated 4.8.1, react-native-worklets 0.14.2, react-native-streamdown 0.3.0, @gorhom/bottom-sheet 5.2.14, react-native-gesture-handler 3.5.1, zod 3.25.76, expo-file-system 58.0.18, @babel/core / @babel/traverse pinned 7.29.13 / 7.29.14 (see #12) · ag-ui-agent-spec 0.2.0, pyagentspec 26.3.1, langgraph 1.2.25, wayflowcore 26.1.2 (resolved in CI run 48254024346, 2026-12-09; clips filmed 2026-12-04 and 2026-12-06 ran on CopilotKit 1.89.0) · Node 26.7.0, npm 11 · Windows 11 Pro, Android emulator API 36 x86_64 · docs https://docs.copilotkit.ai/react-native/agent-spec, snapshot 2026-12-01

### [React Native (Quickstart)](https://docs.copilotkit.ai/react-native/agent-spec)

**Minor notes**
- #1 The quickstart only registers a `BuiltInAgent` (`model: "openai:gpt-6-luna"`); the Agent Spec agent server is on the LangGraph / WayFlow pages, which the quickstart never links.

### [Prebuilt Components](https://docs.copilotkit.ai/react-native/agent-spec/prebuilt-components) · [Markdown Rendering](https://docs.copilotkit.ai/react-native/agent-spec/custom-look-and-feel/markdown) · [Frontend Tools](https://docs.copilotkit.ai/react-native/agent-spec/frontend-tools) · [Components as Tools](https://docs.copilotkit.ai/react-native/agent-spec/generative-ui/tool-based) · [Render agent state in your app](https://docs.copilotkit.ai/react-native/agent-spec/shared-state/rendering-in-app)

**Minor notes**
- #12 A fresh install today resolves `@babel/core` 7.29.21 / `@babel/traverse` 7.29.20; every agent reply in the prebuilt chat from `@copilotkit/react-native/components` crashes (Worklets). Pinned in the harness to 7.29.13 / 7.29.14 (owner 2026-12-21).
  - **Doc:** the pages use the chat from `@copilotkit/react-native/components`, whose peers (`@gorhom/bottom-sheet`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-streamdown`) are listed with no versions.
  - **Result:** red box "Uncaught Error [Worklets] Tried to synchronously call a Remote Function. Called "vn" on the remend-processor Runtime" on rn-02, rn-03, rn-06, rn-08 and rn-12 (runs 47788277536, 48254024346, 48270669438, 50748482771).
  - **Cause:** Babel, not CopilotKit 1.91+ as first written here. On Google Antigravity React Native (heap-ntg4 #17) the same CopilotKit 1.93.1 install crashes with today's Babel (run 50748663178) and works with only the two Babel packages pinned (run 50813546360).
  - Multimodal Attachments (rn-05) and Agent Read-Only Context (rn-14) do not use this chat and did not crash.
  - **With the pin (2026-12-22, runs 51002600819 and 51009111418):** Prebuilt Components and Markdown Rendering reply without a crash (✅, were ❌). Frontend Tools, Components as Tools and Render agent state keep their own findings (#3, #4).

### [Multimodal Attachments](https://docs.copilotkit.ai/react-native/agent-spec/multimodal-attachments)

**Dev blockers**

**#2 Attached files never reach the Agent Spec agent.**
- **Doc:** "You have a working chat and want users to attach files (images, PDFs, audio, video) that the agent can see and respond to."
- **Result (expected):** the file uploads, but the agent answers as if there were no attachment. `ag_ui_agentspec/message_content.py` (`content_to_text`) keeps only text parts: "Every other part (image, audio, video, document ...) is skipped with a warning, because neither runtime can take it." The page has no Agent Spec note.

### [Frontend Tools](https://docs.copilotkit.ai/react-native/agent-spec/frontend-tools) · [Components as Tools](https://docs.copilotkit.ai/react-native/agent-spec/generative-ui/tool-based)

**Dev blockers**

**#3 Tools registered in the app never reach the Agent Spec agent.**
- **Doc:** "The agent can then call it like any other tool, and your app runs it on the device." / "When the agent calls the tool, CopilotKit renders your component in the chat ..."
- **Result (expected):** the agent replies in text; `filter_tasks` / `render_bar_chart` are never called. These pages give no Agent Spec agent or `ClientTool` for their tools. The `ClientTool` pattern is only on the HITL Overview, which both pages link ("Human-in-the-loop" / "useHumanInTheLoop"), and that page gives no `Agent`: the only one in the docs is the Tool Call Rendering page's, which gets the gpt-6-luna 400 (#10). With today's Babel both pages crash first (#12).

### [Tool Call Rendering](https://docs.copilotkit.ai/react-native/agent-spec/generative-ui/tool-rendering)

**Dev blockers**

**#10 The doc's agent (`gpt-6-luna` over `/v1/chat/completions`) gets a 400 on every tool call; the agent never replies.**
- **Doc:** `llm = OpenAiCompatibleConfig(name="my_llm", model_id="gpt-6-luna", url="https://api.openai.com/v1")` with `tools=[weather_tool]` (agent.py, "Give your Agent Spec agent a tool to call"); "ask the agent for the weather in San Francisco. Your card renders with the temperature from result."
- **Error:** backend log (:8333), every run: "LangGraph agent crashed with error: BadRequestError(...)" / `openai.BadRequestError: Error code: 400 - {'error': {'message': "Function tools with reasoning_effort are not supported for gpt-6-luna in /v1/chat/completions. To use function tools, use /v1/responses or set reasoning_effort to 'none'.", 'type': 'invalid_request_error', 'param': 'reasoning_effort', 'code': None}}`. The app gets `RUN_ERROR`; no card, no reply.
- pyagentspec's LangGraph adapter passes only temperature, max_tokens and top_p to `ChatOpenAI`, so a `reasoning_effort` never reaches it. `OpenAiCompatibleConfig` does have an `api_type` field that switches to the Responses API, but the page doesn't show it (not tested whether it cures the 400). Confirmed in CI runs 47338802464 and 47351624680 (2026-12-04).
- **Harness since 2026-12-22 (owner):** the agents of this page and HITL Overview run `gpt-4o-mini` instead of the doc's model (marked `FIX` in `backend/page_tool_rendering/agent.py` and `backend/page_hitl/agent.py`, as on React and Vue), so what comes after the 400 can be tested. The doc's `gpt-6-luna` still gets the 400. Not run yet with the new model: the page keeps its status until the next normal run.

### [State Rendering](https://docs.copilotkit.ai/react-native/agent-spec/generative-ui/state-rendering) · [Shared State](https://docs.copilotkit.ai/react-native/agent-spec/shared-state) · [Render agent state in your app](https://docs.copilotkit.ai/react-native/agent-spec/shared-state/rendering-in-app) · [State Streaming](https://docs.copilotkit.ai/react-native/agent-spec/shared-state/streaming)

**Dev blockers**

**#4 Render agent state in your app: the agent does not act on the state the app writes (shown in the clip of 2026-12-06; with today's Babel the page crashes first, #12).** State Rendering, Shared State and State Streaming are N/A: those pages say shared state is not available for Agent Spec (not tested, no clip).
- **Doc:** "It has no shared-state sync, so the useAgent state patterns on this page are not available for Agent Spec." (State Rendering, Shared State); "Not available for agent-spec yet" (State Streaming). Render agent state in your app has no such note: "the agent reads it on its next turn".
- **Result (expected):** the UI renders, but agent state never updates (progress stays "Idle", notes card and document stay empty), and the agent does not act on state the app writes. State Rendering also needs a `researcher` agent the page never shows.

### [Agent Read-Only Context](https://docs.copilotkit.ai/react-native/agent-spec/shared-state/agent-readonly)

**Dev blockers**

**#5 `useAgentContext` values never reach the Agent Spec agent.**
- **Doc:** "Sent to the agent with every run. ... The setup above shows the code for your framework." There is no setup for Agent Spec on the page.
- **Result (expected):** asked "What is my name?", the agent does not know it. The adapter forwards no `RunAgentInput.context` to the Agent Spec runtimes.

### [HITL Overview](https://docs.copilotkit.ai/react-native/agent-spec/human-in-the-loop)

**Dev blockers**

**#11 The HITL tool call fails with the same 400 as #10; the meeting card never shows.**
- **Doc:** "Add offer_options_tool to the tools list of your Agent. The agent declares the tool, and the browser runs it." The page shows no `Agent`; the one a reader has is the Tool Call Rendering page's (`OpenAiCompatibleConfig(... model_id="gpt-6-luna", url="https://api.openai.com/v1")`), used here with the page's `ClientTool`s (harness `backend/page_hitl/agent.py`, `ADDED:`).
- **Error:** backend log (:8333), on "Book a meeting with Alex about the launch.": `openai.BadRequestError: Error code: 400 - {'error': {'message': "Function tools with reasoning_effort are not supported for gpt-6-luna in /v1/chat/completions. To use function tools, use /v1/responses or set reasoning_effort to 'none'.", 'type': 'invalid_request_error', 'param': 'reasoning_effort', 'code': None}}`. A HITL step in Agent Spec is always a tool call (the page's callout), so it fails on every run. Confirmed in CI runs 47338802464 and 47351624680 (2026-12-04).

**Minor notes**
- #6 The Agent Spec step's frontend snippet (`page.tsx`) is React web code: `@copilotkit/react-core/v2`, `<div>`, `<button onClick>`. It cannot run in a React Native app; the page's Pattern 1 (`src/MeetingApproval.tsx`) is the React Native version. The page also never shows the `Agent` the `ClientTool` is added to.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/react-native/agent-spec/human-in-the-loop/useInterrupt)

**Dev blockers**

**#7 Missing code: `App.tsx` imports `./src/MeetingChat`, which the page never shows, and Agent Spec has no interrupts.**
- **Doc:** `import { MeetingChat } from "./src/MeetingChat";` (App.tsx). The HITL Overview says "Agent Spec agents have no interrupts, so `useInterrupt` does not apply."
- **Result (expected):** with a stand-in `MeetingChat` (page's `ApprovalPanel` + `CopilotChat`, `ADDED:`), the approval panel never shows.

### [Governed Action Approval UI](https://docs.copilotkit.ai/react-native/agent-spec/human-in-the-loop/governed-actions)

**Dev blockers**

**#8 Only LangChain Python backend code for the approval.**
- **Doc:** "In a LangChain Python agent, the tool calls interrupt() with the action and checks the resume value:" (said "LangGraph" until the 2026-12-04 doc rename) followed by a `langchain_core.tools` agent. No Agent Spec agent and no `ClientTool` for `approve_governed_action`. The page's tool-call path ("Tool-call approval with useHumanInTheLoop") needs the `ClientTool` pattern from the linked HITL Overview; that page gives no `Agent`, and the only one in the docs (Tool Call Rendering page) gets the gpt-6-luna 400 (#10).
- **Result (expected):** no approval card shows on Agent Spec.

### [Agent Spec LangGraph Integration with AG-UI](https://docs.copilotkit.ai/react-native/agent-spec/langgraph) · [Agent Spec WayFlow Integration with AG-UI](https://docs.copilotkit.ai/react-native/agent-spec/wayflow)

**Minor notes**
- #9 `backend/app.py` reads `agent.json`, which neither page gives (harness: `backend/make_agent_json.py`, `ADDED:`); the UI step is Next.js only ("open http://localhost:3000", `pnpm dev`) on a React Native page.
