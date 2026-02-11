/**
 * Config-Driven UI Types
 * Defines the schema for JSON-based component rendering
 */

export type ComponentType = 
  | 'RiskScoreCard'
  | 'MetricCard'
  | 'GridContainer'
  | 'Header'
  | 'TwoColumnLayout'
  | 'ThreeColumnLayout'
  | 'ActiveViolationsCard'
  | 'ActionCard';

export interface ComponentConfig {
  id: string;
  component: ComponentType;
  props?: Record<string, unknown>;
  children?: ComponentConfig[];
  className?: string;
}

export interface DashboardConfig {
  title: string;
  description?: string;
  components: ComponentConfig[];
}

// Component-specific prop types
export interface RiskScoreCardProps {
  score: number;
  maxScore?: number;
  violations: number;
  timelineData: Array<{
    label: string;
    percentage: number;
  }>;
  status: 'critical' | 'warning' | 'healthy';
}

export interface MetricCardProps {
  title: string;
  value: string;
  unit?: string;
  status: 'critical' | 'warning' | 'healthy';
  threshold?: string;
  usagePercentage?: number;
  bufferRemaining?: string;
  trend?: string;
}

export interface GridContainerProps {
  columns?: 1 | 2 | 3 | 4;
  gap?: 'small' | 'medium' | 'large';
  children?: ComponentConfig[];
}
