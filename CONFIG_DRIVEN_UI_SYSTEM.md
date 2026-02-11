# Config-Driven Dashboard Architecture

## Overview

This dashboard implements a **JSON-driven UI** system, also known as:
- ✅ Config Driven UI
- ✅ Schema Driven UI  
- ✅ Server Driven UI

Unlike traditional React development where you hardcode JSX, this system allows you to define entire UIs using **pure JSON configuration**.

## How It Works

### 1. **The Architecture Flow**

```
JSON Config
    ↓
DynamicRenderer (reads JSON)
    ↓
Component Registry (maps names to components)
    ↓
React Components (render on screen)
    ↓
Dashboard Display
```

### 2. **Define Once, Render Everywhere**

Instead of writing JSX:
```jsx
// ❌ Old Way - Hardcoded JSX
<RiskScoreCard score={68} violations={3} />
<MetricCard title="ODR" value="0.88%" />
<MetricCard title="LSR" value="3.7%" />
```

Write JSON configuration:
```json
{
  "component": "RiskScoreCard",
  "props": {
    "score": 68,
    "violations": 3
  }
}
```

## Project Structure

```
app/
  page.tsx                 # Main dashboard page

components/
  DynamicRenderer.tsx      # Core renderer (reads JSON & renders)
  RiskScoreCard.tsx        # Risk score visualization
  MetricCard.tsx           # KPI metric display
  GridContainer.tsx        # Layout component
  Header.tsx              # Header component

config/
  dashboard.ts            # 📌 Dashboard configuration (pure JSON!)

types/
  dashboard.ts            # TypeScript types for config
```

## Key Files Explained

### 1. **config/dashboard.ts** 📌
The heart of the system - contains the ENTIRE dashboard structure as JSON.

```typescript
export const accountGuardianDashboard: DashboardConfig = {
  title: 'Account Guardian',
  components: [
    {
      id: 'risk-score',
      component: 'RiskScoreCard',
      props: {
        score: 68,
        violations: 3,
        // ... more props
      }
    }
  ]
}
```

### 2. **components/DynamicRenderer.tsx** 🔧
The magic happens here! It:
- Reads JSON configuration
- Looks up components in the registry
- Passes props dynamically
- Renders recursively (supports nested components)

### 3. **components/** - UI Components
Reusable components that accept props from config:
- `RiskScoreCard` - Circular progress indicator
- `MetricCard` - KPI display with status
- `GridContainer` - Responsive grid layout
- `Header` - Page header

## How to Add a New Component

### Step 1: Create Component
```typescript
// components/MyComponent.tsx
export default function MyComponent({ prop1, prop2 }: MyComponentProps) {
  return <div>{prop1} - {prop2}</div>;
}
```

### Step 2: Add Type Definition
```typescript
// types/dashboard.ts
export type ComponentType = 
  | 'RiskScoreCard'
  | 'MetricCard'
  | 'MyComponent';  // ← Add here

export interface MyComponentProps {
  prop1: string;
  prop2: number;
}
```

### Step 3: Register Component
```typescript
// components/DynamicRenderer.tsx
const componentRegistry: Record<ComponentType, React.ComponentType<any>> = {
  RiskScoreCard,
  MetricCard,
  MyComponent,  // ← Add here
};
```

### Step 4: Use in Config
```typescript
// config/dashboard.ts
{
  id: 'my-component',
  component: 'MyComponent',  // ← Reference here
  props: {
    prop1: 'value1',
    prop2: 42
  }
}
```

## Configuration Structure

### Basic Component Config
```typescript
{
  id: 'unique-id',              // Unique identifier
  component: 'ComponentName',   // Must match registry
  props: {                       // Props passed to component
    title: 'Title',
    value: 100
  },
  className: 'custom-css'        // Optional CSS class
}
```

### With Children (Nested)
```typescript
{
  id: 'grid',
  component: 'GridContainer',
  props: {
    columns: 3,
    gap: 'medium'
  },
  children: [                     // Child components
    {
      id: 'card-1',
      component: 'MetricCard',
      props: { /* ... */ }
    },
    {
      id: 'card-2',
      component: 'MetricCard',
      props: { /* ... */ }
    }
  ]
}
```

## Benefits

✅ **No JSX changes needed** - Update UI by modifying JSON  
✅ **Reusable components** - One component, infinite configs  
✅ **Type-safe** - Full TypeScript support  
✅ **Easy testing** - Config is just data  
✅ **Server-driven UI** - Can come from API/Backend  
✅ **Scalable** - Manages complex dashboards efficiently

## Advanced: Server-Driven UI

This system enables **server-driven UI** where your backend sends the config:

```typescript
// api/dashboard-config
POST /api/dashboard-config
{
  id: 'dashboard-1',
  title: 'Real-time Dashboard',
  components: [
    { component: 'RiskScoreCard', props: { /* from DB */ } },
    { component: 'MetricCard', props: { /* from DB */ } }
  ]
}
```

The frontend would fetch this config and render it without any code changes!

## Next Steps

1. **Modify [config/dashboard.ts](config/dashboard.ts)** to change dashboard layout
2. **Add new components** to `components/` folder
3. **Register them** in `DynamicRenderer.tsx`
4. **Update config** to use new components

The entire dashboard updates automatically without touching React code! 🚀
