'use client';

import { ComponentConfig, ComponentType } from '@/types/dashboard';
import RiskScoreCard from '@/components/RiskScoreCard';
import MetricCard from '@/components/MetricCard';
import GridContainer from '@/components/GridContainer';
import Header from '@/components/Header';
import ActiveViolationsCard from '@/components/ActiveViolationsCard';
import ActionCard from '@/components/ActionCard';

/**
 * Component Registry
 * Maps component names to their actual React components
 * This is the heart of the config-driven UI system
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const componentRegistry: Record<ComponentType, React.ComponentType<any>> = {
  RiskScoreCard,
  MetricCard,
  GridContainer,
  Header,
  ActiveViolationsCard,
  ActionCard,
  TwoColumnLayout: ({ childConfigs }: { childConfigs?: ComponentConfig[] }) => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {childConfigs?.map((child, idx) => (
        <DynamicRenderer key={child.id || idx} config={child} index={idx} />
      ))}
    </div>
  ),
  ThreeColumnLayout: ({ childConfigs }: { childConfigs?: ComponentConfig[] }) => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {childConfigs?.map((child, idx) => (
        <DynamicRenderer key={child.id || idx} config={child} index={idx} />
      ))}
    </div>
  ),
};

interface DynamicRendererProps {
  config: ComponentConfig;
  index?: number;
}

export default function DynamicRenderer({ config, index = 0 }: DynamicRendererProps) {
  // Get the component from registry
  const Component = componentRegistry[config.component];

  if (!Component) {
    console.warn(`Component "${config.component}" not found in registry`);
    return (
      <div className="bg-red-50 border border-red-200 rounded p-4 text-red-700">
        Component &quot;<strong>{config.component}</strong>&quot; not found in registry.
      </div>
    );
  }

  const componentKey = config.id || `component-${index}`;

  // Build props - only spread config.props, never pass children this way
  const props = {
    ...(config.props || {}),
  };

  // Check if this is a container component that handles its own child rendering
  const isContainer = config.component === 'GridContainer' || 
                      config.component === 'TwoColumnLayout' || 
                      config.component === 'ThreeColumnLayout';

  // For container components, pass children config via a separate prop
  // NOT as the React children prop
  if (isContainer && config.children) {
    return (
      <Component key={componentKey} {...props} childConfigs={config.children} />
    );
  }

  // For regular components with children config, render them as React elements
  if (config.children) {
    const renderedChildren = config.children.map((child, idx) => (
      <DynamicRenderer key={child.id || idx} config={child} index={idx} />
    ));

    return (
      <div className={config.className || ''}>
        <Component key={componentKey} {...props}>
          {renderedChildren}
        </Component>
      </div>
    );
  }

  // For components without children
  return (
    <div className={config.className || ''}>
      <Component key={componentKey} {...props} />
    </div>
  );
}

/**
 * Batch Renderer
 * Renders multiple components efficiently
 */
interface BatchRendererProps {
  configs: ComponentConfig[];
}

export function BatchRenderer({ configs }: BatchRendererProps) {
  return (
    <>
      {configs.map((config, idx) => (
        <DynamicRenderer key={config.id || idx} config={config} index={idx} />
      ))}
    </>
  );
}
