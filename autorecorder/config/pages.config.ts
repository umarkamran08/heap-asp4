/**
 * One entry per page of https://docs.copilotkit.ai/react-native/agent-spec, in
 * assignment.json order (ids = assignment ids; Backend-section pages are excluded and not listed).
 * Clips: AGENTSPEC-rn-<NN>-<videoName>.
 *
 * Demo: `route` is the device mirror's query (`/?page=<id>`); the take opens the page in the
 * Android app by deep link copilotqa://page/<id> and drives it through adb
 * (actions/android.actions.ts). Prompts and the send button label come from
 * tools/probe-prompts.json at take time; `prompt` here is only the fallback.
 * IDE tabs: VERSIONS.md first, then the page's files (MyCopilotApp/pages/<id>/, its backend agent).
 */
import { definePages } from '../core/types';

/** Registered but not recorded, with the reason printed on every run. */
export const SKIP_RECORDING: Record<string, string> = {
  "generative-ui": "overview page, no code to run.",
  "hitl-headless": "the page has no code for Agent Spec (and Agent Spec has no interrupts).",
  "webmcp": "WebMCP is a browser feature; a no-op on React Native.",
  "subagents": "page says \"Not available for agent-spec yet\".",
  "state-rendering": "page says shared state is not available for Agent Spec.",
  "shared-state": "page says shared state is not available for Agent Spec.",
  "state-streaming": "page says \"Not available for agent-spec yet\"."
};

export const PAGES = definePages([
  {
    id: 'quickstart',
    name: "Quickstart (React Native)",
    videoName: 'Quickstart',
    docPath: '',
    route: '?page=quickstart',
    ideFile: 'MyCopilotApp/App.tsx',
    startLine: 1,
    endLine: 17,
    extraTabs: [
      { filePath: 'MyCopilotApp/src/ChatScreen.tsx', startLine: 1, endLine: 82 },
      { filePath: 'MyCopilotApp/server.ts', startLine: 1, endLine: 26 },
      { filePath: 'MyCopilotApp/index.js', startLine: 1, endLine: 10 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Say hello in one short sentence",
  },
  {
    id: 'prebuilt-components',
    name: "Prebuilt Components",
    videoName: 'PrebuiltComponents',
    // AUTORECORDER §2c: v2 finding flow (2026-12-09).
    findingFlow: 'v2',
    docPath: 'prebuilt-components',
    route: '?page=prebuilt-components',
    ideFile: 'MyCopilotApp/pages/prebuilt-components/App.tsx',
    startLine: 1,
    endLine: 25,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/prebuilt-components/BottomSheetApp.tsx', startLine: 1, endLine: 30 },
      { filePath: 'MyCopilotApp/pages/prebuilt-components/DropInApp.tsx', startLine: 1, endLine: 21 },
      { filePath: 'MyCopilotApp/pages/prebuilt-components/PopupApp.tsx', startLine: 1, endLine: 17 },
      { filePath: 'MyCopilotApp/pages/prebuilt-components/PropsApp.tsx', startLine: 1, endLine: 19 },
      { filePath: 'MyCopilotApp/pages/prebuilt-components/src/AssistantPopup.tsx', startLine: 1, endLine: 47 },
      { filePath: 'MyCopilotApp/pages/prebuilt-components/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "What can you do?",
  },
  {
    id: 'markdown',
    name: "Markdown Rendering",
    videoName: 'MarkdownRendering',
    // AUTORECORDER §2c: v2 finding flow (2026-12-09).
    findingFlow: 'v2',
    docPath: 'custom-look-and-feel/markdown',
    route: '?page=markdown',
    ideFile: 'MyCopilotApp/pages/markdown/App.tsx',
    startLine: 1,
    endLine: 13,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/markdown/src/AssistantBubble.tsx', startLine: 1, endLine: 19 },
      { filePath: 'MyCopilotApp/pages/markdown/src/ChatScreen.tsx', startLine: 1, endLine: 69 },
      { filePath: 'MyCopilotApp/pages/markdown/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Reply with a heading, a bulleted list, bold text and a link",
  },
  {
    id: 'headless-ui',
    name: "Headless UI",
    videoName: 'HeadlessUi',
    docPath: 'custom-look-and-feel/headless-ui',
    route: '?page=headless-ui',
    ideFile: 'MyCopilotApp/pages/headless-ui/App.tsx',
    startLine: 1,
    endLine: 26,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/headless-ui/src/ChatScreen.tsx', startLine: 1, endLine: 130 },
      { filePath: 'MyCopilotApp/pages/headless-ui/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "What can you help me with? Answer in two sentences.",
  },
  {
    id: 'multimodal-attachments',
    name: "Multimodal attachments",
    videoName: 'MultimodalAttachments',
    docPath: 'multimodal-attachments',
    route: '?page=multimodal-attachments',
    ideFile: 'MyCopilotApp/pages/multimodal-attachments/App.tsx',
    startLine: 1,
    endLine: 14,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/multimodal-attachments/src/ChatScreen.tsx', startLine: 1, endLine: 105 },
      { filePath: 'MyCopilotApp/pages/multimodal-attachments/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "what is in this image?",
  },
  {
    id: 'frontend-tools',
    name: "Frontend Tools",
    videoName: 'FrontendTools',
    // AUTORECORDER §2c: v2 finding flow (2026-12-09).
    findingFlow: 'v2',
    docPath: 'frontend-tools',
    route: '?page=frontend-tools',
    ideFile: 'MyCopilotApp/pages/frontend-tools/App.tsx',
    startLine: 1,
    endLine: 19,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/frontend-tools/src/TaskScreen.tsx', startLine: 1, endLine: 26 },
      { filePath: 'MyCopilotApp/pages/frontend-tools/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "show only open tasks",
  },
  {
    id: 'generative-ui',
    name: "Overview",
    videoName: 'Overview',
    docPath: 'generative-ui',
    route: '?page=generative-ui',
    // N/A page: no route on the device, not recorded (SKIP_RECORDING).
    docOnly: true,
    ideFile: 'VERSIONS.md',
    startLine: 1,
    endLine: 1,
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Say hello in one short sentence",
  },
  {
    id: 'tool-based',
    name: "Components as Tools",
    videoName: 'ComponentsAsTools',
    // AUTORECORDER §2c: v2 finding flow (2026-12-09).
    findingFlow: 'v2',
    docPath: 'generative-ui/tool-based',
    route: '?page=tool-based',
    ideFile: 'MyCopilotApp/pages/tool-based/App.tsx',
    startLine: 1,
    endLine: 15,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/tool-based/src/BarChart.tsx', startLine: 1, endLine: 39 },
      { filePath: 'MyCopilotApp/pages/tool-based/src/ChatScreen.tsx', startLine: 1, endLine: 14 },
      { filePath: 'MyCopilotApp/pages/tool-based/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "show me a bar chart of quarterly sales",
  },
  {
    id: 'tool-rendering',
    name: "Tool Call Rendering",
    videoName: 'ToolCallRendering',
    // AUTORECORDER §2c: v2 finding flow (2026-12-07 rollout).
    findingFlow: 'v2',
    docPath: 'generative-ui/tool-rendering',
    route: '?page=tool-rendering',
    ideFile: 'MyCopilotApp/pages/tool-rendering/App.tsx',
    startLine: 1,
    endLine: 25,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/tool-rendering/src/ToolCallCard.tsx', startLine: 1, endLine: 20 },
      { filePath: 'MyCopilotApp/pages/tool-rendering/src/WeatherCard.tsx', startLine: 1, endLine: 34 },
      { filePath: 'backend/page_tool_rendering/agent.py', startLine: 1, endLine: 57 },
      { filePath: 'MyCopilotApp/pages/tool-rendering/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "what is the weather in San Francisco",
  },
  {
    id: 'state-rendering',
    name: "State Rendering",
    videoName: 'StateRendering',
    docPath: 'generative-ui/state-rendering',
    route: '?page=state-rendering',
    ideFile: 'MyCopilotApp/pages/state-rendering/App.tsx',
    startLine: 1,
    endLine: 19,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/state-rendering/src/ResearchProgress.tsx', startLine: 1, endLine: 30 },
      { filePath: 'MyCopilotApp/pages/state-rendering/runtime.ts', startLine: 1, endLine: 14 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Write a short research report on solar power",
  },
  {
    id: 'shared-state',
    name: "Shared State",
    videoName: 'SharedState',
    docPath: 'shared-state',
    route: '?page=shared-state',
    ideFile: 'MyCopilotApp/pages/shared-state/App.tsx',
    startLine: 1,
    endLine: 22,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/shared-state/src/LanguageButton.tsx', startLine: 1, endLine: 26 },
      { filePath: 'MyCopilotApp/pages/shared-state/src/NotesCard.tsx', startLine: 1, endLine: 36 },
      { filePath: 'MyCopilotApp/pages/shared-state/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Remember that I love hiking",
  },
  {
    id: 'shared-state-rendering',
    name: "Render agent state in your app",
    videoName: 'RenderAgentStateInYourApp',
    // AUTORECORDER §2c: v2 finding flow (2026-12-09).
    findingFlow: 'v2',
    docPath: 'shared-state/rendering-in-app',
    route: '?page=shared-state-rendering',
    ideFile: 'MyCopilotApp/pages/shared-state-rendering/App.tsx',
    startLine: 1,
    endLine: 26,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/shared-state-rendering/src/TaskBoard.tsx', startLine: 1, endLine: 60 },
      { filePath: 'MyCopilotApp/pages/shared-state-rendering/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Add a task called Write the launch post",
  },
  {
    id: 'state-streaming',
    name: "State Streaming",
    videoName: 'StateStreaming',
    docPath: 'shared-state/streaming',
    route: '?page=state-streaming',
    ideFile: 'MyCopilotApp/pages/state-streaming/App.tsx',
    startLine: 1,
    endLine: 21,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/state-streaming/src/DocumentView.tsx', startLine: 1, endLine: 20 },
      { filePath: 'MyCopilotApp/pages/state-streaming/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Write a short poem",
  },
  {
    id: 'agent-readonly',
    name: "Agent Read-Only Context",
    videoName: 'AgentReadOnlyContext',
    // AUTORECORDER §2c: v2 finding flow (2026-12-07 rollout).
    findingFlow: 'v2',
    docPath: 'shared-state/agent-readonly',
    route: '?page=agent-readonly',
    ideFile: 'MyCopilotApp/pages/agent-readonly/App.tsx',
    startLine: 1,
    endLine: 32,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/agent-readonly/src/ProfileScreen.tsx', startLine: 1, endLine: 29 },
      { filePath: 'MyCopilotApp/pages/agent-readonly/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "What is my name?",
  },
  {
    id: 'hitl',
    name: "HITL Overview",
    videoName: 'HitlOverview',
    // AUTORECORDER §2c: v2 finding flow (2026-12-08 run 2).
    findingFlow: 'v2',
    docPath: 'human-in-the-loop',
    route: '?page=hitl',
    ideFile: 'MyCopilotApp/pages/hitl/App.tsx',
    startLine: 1,
    endLine: 23,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/hitl/src/MeetingApproval.tsx', startLine: 1, endLine: 44 },
      { filePath: 'MyCopilotApp/pages/hitl/web/page.tsx', startLine: 1, endLine: 31 },
      { filePath: 'backend/page_hitl/agent.py', startLine: 1, endLine: 41 },
      { filePath: 'MyCopilotApp/pages/hitl/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Book a meeting with Alex about the launch.",
  },
  {
    id: 'use-interrupt', look: 'b',
    shape: 'doc', // AUTORECORDER §2b shape A: doc + evidence only
    name: "Pausing the Agent for Input",
    videoName: 'PausingTheAgentForInput',
    // AUTORECORDER §2c: v2 finding flow (2026-12-08 run 2).
    findingFlow: 'v2',
    docPath: 'human-in-the-loop/useInterrupt',
    route: '?page=use-interrupt',
    ideFile: 'MyCopilotApp/pages/use-interrupt/App.tsx',
    startLine: 1,
    endLine: 14,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/use-interrupt/src/ApprovalPanel.tsx', startLine: 1, endLine: 21 },
      { filePath: 'MyCopilotApp/pages/use-interrupt/src/MeetingChat.tsx', startLine: 1, endLine: 14 },
      { filePath: 'MyCopilotApp/pages/use-interrupt/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Book a call with the sales team",
  },
  {
    id: 'hitl-headless',
    name: "Headless Interrupts",
    videoName: 'HeadlessInterrupts',
    docPath: 'human-in-the-loop/headless',
    route: '?page=hitl-headless',
    // N/A page: no route on the device, not recorded (SKIP_RECORDING).
    docOnly: true,
    ideFile: 'VERSIONS.md',
    startLine: 1,
    endLine: 1,
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Say hello in one short sentence",
  },
  {
    id: 'governed-actions', look: 'b',
    shape: 'doc', // AUTORECORDER §2b shape A: doc + evidence only
    name: "Governed Action Approval UI",
    videoName: 'GovernedActionApprovalUi',
    // AUTORECORDER §2c: v2 finding flow (2026-12-08 run 2).
    findingFlow: 'v2',
    docPath: 'human-in-the-loop/governed-actions',
    route: '?page=governed-actions',
    ideFile: 'MyCopilotApp/pages/governed-actions/App.tsx',
    startLine: 1,
    endLine: 25,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/governed-actions/src/GovernedActionApproval.tsx', startLine: 1, endLine: 40 },
      { filePath: 'MyCopilotApp/pages/governed-actions/src/GovernedActionCard.tsx', startLine: 1, endLine: 56 },
      { filePath: 'MyCopilotApp/pages/governed-actions/src/GovernedActionTool.tsx', startLine: 1, endLine: 37 },
      { filePath: 'MyCopilotApp/pages/governed-actions/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Send an email to alex at example.com saying the launch is Friday.",
  },
  {
    id: 'webmcp',
    name: "WebMCP",
    videoName: 'Webmcp',
    docPath: 'webmcp',
    route: '?page=webmcp',
    // N/A page: no route on the device, not recorded (SKIP_RECORDING).
    docOnly: true,
    ideFile: 'VERSIONS.md',
    startLine: 1,
    endLine: 1,
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Say hello in one short sentence",
  },
  {
    id: 'langgraph',
    name: "Agent Spec LangGraph Integration with AG-UI",
    videoName: 'AgentSpecLangGraph',
    docPath: 'langgraph',
    route: '?page=langgraph',
    ideFile: 'MyCopilotApp/pages/langgraph/App.tsx',
    startLine: 1,
    endLine: 16,
    extraTabs: [
      { filePath: 'backend/page_langgraph/app.py', startLine: 1, endLine: 16 },
      { filePath: 'MyCopilotApp/pages/langgraph/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Say hello in one short sentence",
  },
  {
    id: 'wayflow',
    name: "Agent Spec WayFlow Integration with AG-UI",
    videoName: 'AgentSpecWayFlow',
    docPath: 'wayflow',
    route: '?page=wayflow',
    ideFile: 'MyCopilotApp/pages/wayflow/App.tsx',
    startLine: 1,
    endLine: 16,
    extraTabs: [
      { filePath: 'backend/page_wayflow/app.py', startLine: 1, endLine: 16 },
      { filePath: 'MyCopilotApp/pages/wayflow/runtime.ts', startLine: 1, endLine: 13 },
    ],
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Say hello in one short sentence",
  },
  {
    id: 'subagents',
    name: "Sub-agents",
    videoName: 'SubAgents',
    docPath: 'multi-agent/subagents',
    route: '?page=subagents',
    // N/A page: no route on the device, not recorded (SKIP_RECORDING).
    docOnly: true,
    ideFile: 'VERSIONS.md',
    startLine: 1,
    endLine: 1,
    // Overridden per take by tools/probe-prompts.json when it has this page.
    prompt: "Say hello in one short sentence",
  },
]);
