import { NextResponse } from "next/server";
import { StateGraph, Annotation } from "@langchain/langgraph";
import { ChatGroq } from "@langchain/groq";

// 1. Define the Schema for the Graph Memory State
const InterviewStateAnnotation = Annotation.Root({
  messages: Annotation<any[]>({
    reducer: (x, y) => x.concat(y),
    default: () => [],
  }),
  currentPhase: Annotation<string>({
    reducer: (x, y) => y,
    default: () => "introduction",
  }),
  weakAnswersCount: Annotation<number>({
    reducer: (x, y) => x + y,
    default: () => 0,
  }),
});

// Initialize our lightning-fast Groq LLM
const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY, // Ensure this env variable is set in Vercel!
  model: "llama-3.3-70b-versatile",  // 🎯 CHANGED FROM modelName TO model
  temperature: 0.7,
});

// 2. Define Node 1: Introduction Phase
async function introductionNode(state: typeof InterviewStateAnnotation.State) {
  const response = await model.invoke([
    {
      role: "system",
      content: "You are an expert tech interviewer. Welcome the candidate warmly, state that you are looking at their Full Stack application background, and ask them to briefly introduce their favorite technical project."
    },
    ...state.messages
  ]);
  return { messages: [response], currentPhase: "probing" };
}

// 3. Define Node 2: Technical Probing (Digs into weak points)
async function probingNode(state: typeof InterviewStateAnnotation.State) {
  const lastUserMessage = state.messages[state.messages.length - 1]?.content || "";
  
  // Rule Engine: Check if the candidate's last answer was short or vague
  const isVague = lastUserMessage.length < 40; 

  const response = await model.invoke([
    {
      role: "system",
      content: `You are an expert tech interviewer. ${
        isVague 
          ? "The candidate gave a vague or short answer. PUSH BACK directly. Ask them to clarify their architecture choice, trade-offs, and exact database indexing parameters." 
          : "Acknowledge their strong point, then advance the complexity by asking how they would handle 50,000 concurrent updates on that stack."
      }`
    },
    ...state.messages
  ]);

  return { 
    messages: [response], 
    currentPhase: state.messages.length > 6 ? "system_design" : "probing",
    weakAnswersCount: isVague ? 1 : 0
  };
}

// 4. Define Node 3: System Design Breakouts
async function systemDesignNode(state: typeof InterviewStateAnnotation.State) {
  const response = await model.invoke([
    {
      role: "system",
      content: "Transition the interview into deep infrastructure layout. Ask the candidate to design a decoupled real-time data ingestion queue using pub/sub streams, keeping data mutations secure under regional caching rules."
    },
    ...state.messages
  ]);
  return { messages: [response], currentPhase: state.messages.length > 12 ? "wrap_up" : "system_design" };
}

// 5. Define Node 4: Wrap-up & Conclusion
async function wrapUpNode(state: typeof InterviewStateAnnotation.State) {
  const response = await model.invoke([
    {
      role: "system",
      content: "The discussion has reached its time limit. Formally thank the candidate for their structural analysis, explain that engineering teams will review the analytical telemetry, and conclude the call."
    },
    ...state.messages
  ]);
  return { messages: [response], currentPhase: "ended" };
}

// 6. Build the State Graph State Machine Grid
const workflow = new StateGraph(InterviewStateAnnotation)
  .addNode("introduction", introductionNode)
  .addNode("probing", probingNode)
  .addNode("system_design", systemDesignNode)
  .addNode("wrap_up", wrapUpNode)
  .addEdge("__start__", "introduction");

// Dynamic Routing Logic based on state context parameter tags
workflow.addConditionalEdges("introduction", (state) => state.currentPhase);
workflow.addConditionalEdges("probing", (state) => state.currentPhase);
workflow.addConditionalEdges("system_design", (state) => state.currentPhase);
workflow.addConditionalEdges("wrap_up", (state) => "__end__");

const interviewGraph = workflow.compile();

// 7. Core Route Handler accepting connection packages from Vapi Stream Hooks
export async function POST(request: Request) {
  try {
    const payload = await request.json();
    
    // Convert Vapi's message format into basic LangChain historical parameters
    const vapiHistory = payload.message?.conversation || [];
    const chatHistory = vapiHistory.map((m: any) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: m.text,
    }));

    // If history is blank, execute the root node sequence parameters
    const initialPhase = chatHistory.length === 0 ? "introduction" : "probing";

    // Stream state initialization input metrics values
    const graphInput = {
      messages: chatHistory,
      currentPhase: initialPhase
    };

    const graphOutput = await interviewGraph.invoke(graphInput);
    const aiResponse = graphOutput.messages[graphOutput.messages.length - 1];

    // Formulate a structured return payload matching Vapi's expected LLM response template
    return NextResponse.json({
      choices: [
        {
          message: {
            role: "assistant",
            content: aiResponse.content,
          },
        },
      ],
    }, { status: 200 });

  } catch (error: any) {
    console.error("❌ LANGGRAPH ENGINE FAULT:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}