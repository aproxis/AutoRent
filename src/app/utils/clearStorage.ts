/**
 * Utility function to clear app localStorage
 * Call this from browser console if you need to reset the app state:
 * 
 * clearAppStorage()
 */
export function clearAppStorage() {
  const keys = [
    'rentautopark_cars',
    'rentautopark_bookings',
    'rentautopark_favorites',
    'rentautopark_auth',
  ];
  
  keys.forEach(key => {
    localStorage.removeItem(key);
    console.log(`🗑️ Cleared: ${key}`);
  });
  
  console.log('✅ All app storage cleared! Reload the page to start fresh.');
  window.location.reload();
}

// Make it available globally in dev mode
if (typeof window !== 'undefined') {
  (window as any).clearAppStorage = clearAppStorage;
}
