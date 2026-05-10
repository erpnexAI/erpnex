
export type AgentType = 'Inventory' | 'Procurement' | 'Finance' | 'SupplyChain' | 'Risk' | 'Executive';

export interface AgentAction {
  id: string;
  agentId: AgentType;
  type: string;
  description: string;
  confidence: number;
  status: 'pending' | 'approved' | 'executed' | 'rejected';
  timestamp: string;
  impactScale: 'low' | 'medium' | 'high';
  payload?: any;
}

export interface AgentState {
  id: AgentType;
  status: 'active' | 'analyzing' | 'idle' | 'warning';
  lastDecision: string;
  efficiency: number;
  alertLevel: 'info' | 'warning' | 'critical';
}

export const initialAgents: AgentState[] = [
  { id: 'Executive', status: 'active', lastDecision: 'Optimizing Global Nodes', efficiency: 98.4, alertLevel: 'info' },
  { id: 'Inventory', status: 'analyzing', lastDecision: 'Predicting Q3 Demand', efficiency: 94.2, alertLevel: 'info' },
  { id: 'Procurement', status: 'active', lastDecision: 'Supplier Re-negotiation', efficiency: 89.1, alertLevel: 'warning' },
  { id: 'Finance', status: 'active', lastDecision: 'Cash Flow Analysis', efficiency: 99.1, alertLevel: 'info' },
  { id: 'SupplyChain', status: 'warning', lastDecision: 'Route Optimization', efficiency: 72.4, alertLevel: 'critical' },
  { id: 'Risk', status: 'active', lastDecision: 'Transaction Audit', efficiency: 100, alertLevel: 'info' },
];

export const mockDecisionLog: AgentAction[] = [
  {
    id: 'ACT-001',
    agentId: 'Inventory',
    type: 'Reorder',
    description: 'Triggering reorder for Lithium-Ion components due to projected 20% spike in production demand next week.',
    confidence: 0.96,
    status: 'executed',
    timestamp: '2026-05-10T14:22:00Z',
    impactScale: 'medium'
  },
  {
    id: 'ACT-002',
    agentId: 'SupplyChain',
    type: 'Re-routing',
    description: 'Redirecting 12 shipments from Suez Canal to Cape Route due to predicted regional delay vectors.',
    confidence: 0.88,
    status: 'pending',
    timestamp: '2026-05-10T15:45:12Z',
    impactScale: 'high'
  },
  {
    id: 'ACT-003',
    agentId: 'Finance',
    type: 'Optimization',
    description: 'Delaying vendor payment V-102 by 4 days to maximize liquidity for upcoming capital expenditure.',
    confidence: 0.99,
    status: 'approved',
    timestamp: '2026-05-10T16:01:05Z',
    impactScale: 'low'
  }
];

export const agentSystem = {
  getAgentRecommendations: (module: string) => {
    // This would call Gemini API to get intelligent actions based on current data
    console.log(`Agent System fetching insights for ${module}...`);
    return mockDecisionLog.filter(a => a.agentId.toLowerCase().includes(module.toLowerCase()));
  },
  
  executeAction: async (actionId: string) => {
    console.log(`Agent System executing action: ${actionId}`);
    // Simulate API call
    return true;
  }
};
