// Environment configuration helper
// This file allows us to mock the API key in tests

// In production, Vite provides import.meta.env
// For tests, we use process.env which is set in jest.setup.js
export function getEnvVar(key: string): string {
  // Always check process.env first (works in tests and Node.js)
  if (typeof process !== 'undefined' && process.env?.[key]) {
    return process.env[key];
  }
  
  // In production (browser), access through global variable set in main.tsx
  // This avoids Babel trying to parse import.meta in test environment
  if (typeof window !== 'undefined') {
    // Check global variable set in main.tsx first (most reliable)
    // This is set synchronously at the top of main.tsx before any other code runs
    if ((window as any).__VITE_ENV__?.[key]) {
      return (window as any).__VITE_ENV__[key];
    }
  }
  
  // Fallback: return empty string (shouldn't reach here in normal operation)
  return '';
}

