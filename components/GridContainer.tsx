'use client';

import { GridContainerProps } from '@/types/dashboard';
import DynamicRenderer from '@/components/DynamicRenderer';
import { ComponentConfig } from '@/types/dashboard';

interface GridContainerInternalProps extends GridContainerProps {
  childConfigs?: ComponentConfig[];
}

export default function GridContainer({
  columns = 3,
  gap = 'medium',
  childConfigs
}: GridContainerInternalProps) {
  const gapMap = {
    small: 'gap-4',
    medium: 'gap-6',
    large: 'gap-8'
  };

  const columnMap = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  };

  return (
    <div className={`grid ${columnMap[columns]} ${gapMap[gap]}`}>
      {childConfigs?.map((child, idx) => (
        <DynamicRenderer key={child.id || idx} config={child} index={idx} />
      ))}
    </div>
  );
}
