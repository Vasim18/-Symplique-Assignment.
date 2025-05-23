import React from 'react';
import { BellRing } from 'lucide-react';
import ReminderForm from './components/ReminderForm';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-teal-50">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BellRing size={36} className="text-purple-600" />
            <h1 className="text-4xl font-bold text-gray-800">Remind Me Later</h1>
          </div>
          <p className="text-gray-600 max-w-md mx-auto">
            Set up reminders with custom messages delivered exactly when you need them.
          </p>
        </header>
        
        <main>
          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 transition-all hover:shadow-xl">
            <ReminderForm />
          </div>
        </main>
        
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Remind Me Later. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;