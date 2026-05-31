// ─── LAMDA Analytics Backend API Service ────────────────────────────────────
// Typed client for communicating with the FastAPI backend (port 8007).
// All types mirror the backend's Pydantic schemas in orchestrator/utils/schema.py.

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://127.0.0.1:8007";

// ─── Type definitions ────────────────────────────────────────────────────────

export interface AnalyzeRequest {
  component_type: string;
  seller_location: string;
  import_location: string;
  seller_name?: string;
  additional_factors?: Record<string, string>;
}

export interface RiskFactorReport {
  name: string;
  level: string; // "High" | "Medium" | "Low"
  percent: number; // 0-100
  impact: string;
}

export interface TGNResult {
  risk_score: number; // 0-1
  risk_label: string; // "Low" | "Medium" | "High"
  risk_components: Record<string, number>;
}

export interface ComprehensiveReport {
  risk_distribution: RiskFactorReport[];
  mitigation_strategies: Record<string, string>;
}

export interface AnalyzeResponse {
  request_id: string;
  created_at: string;
  inputs: AnalyzeRequest;
  features: Record<string, number>;
  tgn_result: TGNResult;
  concise: RiskFactorReport[];
  comprehensive: ComprehensiveReport;
}

export interface ModelInfo {
  model_name: string;
  model_class: string;
  f1_score: number;
  loaded_at: string;
}

export interface AnalyticsOverview {
  total_suppliers: number;
  active_routes: number;
  active_alerts: number;
  reliability_score: number;
  risk_trend: string;
  last_updated: string;
}

export interface MonitoringAlert {
  id: number;
  type: string;
  severity: string;
  msg: string;
}

export interface MonitoringAlertsResponse {
  alerts: MonitoringAlert[];
}

export interface HealthCheck {
  status: string;
  timestamp?: string;
  version?: string;
}

// ─── API Client ──────────────────────────────────────────────────────────────

class LAMDAApiService {
  private baseURL: string;

  constructor(baseURL: string = BACKEND_URL) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...((options.headers as Record<string, string>) ?? {}),
      },
      ...options,
    };

    const response = await fetch(url, config);

    if (!response.ok) {
      throw new Error(`Backend HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json() as Promise<T>;
  }

  /** GET /health — check backend connectivity */
  async healthCheck(): Promise<HealthCheck> {
    return this.request<HealthCheck>("/health");
  }

  /** GET /model/info — TGN model metadata */
  async getModelInfo(): Promise<ModelInfo> {
    return this.request<ModelInfo>("/model/info");
  }

  /** GET /analytics/overview — dashboard analytics */
  async getAnalyticsOverview(): Promise<AnalyticsOverview> {
    return this.request<AnalyticsOverview>("/analytics/overview");
  }

  /** POST /analyze — run the full 7-agent AI pipeline */
  async analyzeSupplyChain(req: AnalyzeRequest): Promise<AnalyzeResponse> {
    return this.request<AnalyzeResponse>("/analyze", {
      method: "POST",
      body: JSON.stringify(req),
    });
  }

  /** GET /monitoring/alerts — real-time alerts */
  async getMonitoringAlerts(): Promise<MonitoringAlertsResponse> {
    return this.request<MonitoringAlertsResponse>("/monitoring/alerts");
  }
}

// Singleton export
export const lamdaApi = new LAMDAApiService();
export default lamdaApi;
