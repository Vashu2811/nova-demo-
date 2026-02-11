'use client';

import { BatchRenderer } from '@/components/DynamicRenderer';
import { accountGuardianDashboard } from '@/config/dashboard';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Background decorative elements */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-blue-50 via-gray-50 to-purple-50 opacity-40" />
      
      <main className="w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <BatchRenderer configs={accountGuardianDashboard.components} />
      </main>
    </div>
  );
}
