import React from 'react';

export default function RouteLoadingFallback() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 bg-slate-50" role="status" aria-label="Loading page content">
      <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4" />
      <span className="text-sm font-medium text-slate-500">Loading Actinura Tech Academy...</span>
    </div>
  );
}
