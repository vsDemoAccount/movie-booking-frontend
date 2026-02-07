import React from 'react';

interface EmptyStateProps {
  message?: string;
  description?: string;
}

export default function EmptyState({ 
  message = 'No items found', 
  description 
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <p className="text-xl font-semibold text-gray-700">{message}</p>
      {description && <p className="text-gray-500 mt-2">{description}</p>}
    </div>
  );
}
