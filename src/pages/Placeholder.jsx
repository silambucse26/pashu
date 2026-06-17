import React from 'react';
import { Card } from '../components/ui/Card';

export const Placeholder = ({ title }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Card className="p-12 text-center bg-white shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{title}</h1>
        <p className="text-gray-500 max-w-lg mx-auto">
          This is a placeholder page for the {title} feature. The actual content will be populated here with real data integrations.
        </p>
      </Card>
    </div>
  );
};
