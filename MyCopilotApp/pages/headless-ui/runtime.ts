// CHANGED: the page shows no Copilot Runtime of its own. This is the quickstart server.ts runtime with
// its BuiltInAgent swapped for the Tool Call Rendering page's agent.py (backend/page_tool_rendering/agent.py, mounted at :8333/tool-rendering):
// added for this demo, not in the doc: this page shows no Agent Spec backend, and its check needs an agent with a tool. Served by runtime/pages-server.ts at /api/headless-ui/copilotkit (:8332).
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    // CHANGED: "default" because the page's chat uses the default agent id
    default: new HttpAgent({ url: "http://localhost:8333/tool-rendering/langgraph/path_to_my_agent" }),
  },
});

export default runtime;
