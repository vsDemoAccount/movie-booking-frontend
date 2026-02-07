import React from 'react';

interface FilterBarProps {
  onFilterChange?: (filters: { genre?: string; language?: string }) => void;
}

export default function FilterBar({ onFilterChange }: FilterBarProps) {
  return (
    <div className="flex gap-4 mb-6">
      {/* Filter controls */}
    </div>
  );
}
