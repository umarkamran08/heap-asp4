# Doc: HITL Overview, step "Declare the tool in your agent", agent.py (the ClientTool snippet is verbatim).
from pyagentspec.property import Property
from pyagentspec.tools import ClientTool

offer_options_tool = ClientTool(
    name="offerOptions",
    description="Give the user a choice between two options and have them select one.",
    inputs=[
        Property(title="option_1", json_schema={"title": "option_1", "type": "string"}),
        Property(title="option_2", json_schema={"title": "option_2", "type": "string"}),
    ],
)

# ADDED: the page says "Add offer_options_tool to the tools list of your Agent" but shows no Agent,
# LLM config or server. Built like the Tool Call Rendering page's agent.py.
from pyagentspec.agent import Agent  # ADDED: see above
from pyagentspec.llms import OpenAiCompatibleConfig  # ADDED: see above
from pyagentspec.serialization import AgentSpecSerializer  # ADDED: see above
from fastapi import FastAPI  # ADDED: see above
from ag_ui_agentspec.agent import AgentSpecAgent  # ADDED: see above
from ag_ui_agentspec.endpoint import add_agentspec_fastapi_endpoint  # ADDED: see above

# ADDED: the RN Pattern 1 snippet on the same page registers `schedule_meeting` with useHumanInTheLoop;
# with Agent Spec every HITL tool must be a ClientTool (the page's callout), so it is declared the same way.
schedule_meeting_tool = ClientTool(  # ADDED: see above
    name="schedule_meeting",
    description="Ask the user to pick a meeting time.",
    inputs=[
        Property(title="topic", json_schema={"title": "topic", "type": "string"}),
        Property(title="attendee", json_schema={"title": "attendee", "type": "string"}),
    ],
)
agent = Agent(  # ADDED: see above
    name="my_agent",
    llm_config=OpenAiCompatibleConfig(name="my_llm", model_id="gpt-4o-mini", url="https://api.openai.com/v1"),  # FIX: doc model gpt-6-luna rejects tool calls (OpenAI 400 reasoning_effort); gpt-4o-mini (owner 2026-12-22, as on React and Vue)
    system_prompt="You are a helpful assistant.",
    tools=[offer_options_tool, schedule_meeting_tool],
)
app = FastAPI()  # ADDED: see above
add_agentspec_fastapi_endpoint(  # ADDED: see above
    app,
    agentspec_agent=AgentSpecAgent(AgentSpecSerializer().to_json(agent), runtime="langgraph"),
    path="/",
)
