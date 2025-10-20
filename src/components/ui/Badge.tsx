import React from 'react';
import { getStatusColor } from '../../lib/utils';

interface BadgeProps {
  status: string;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ status, className = '' }) => {
  const colorClass = getStatusColor(status);
  
  return (
    <span 
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass} ${className}`}
    >
      {status}
    </span>
  );
};

export default Badge;