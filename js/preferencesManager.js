/**
 * Job Notification Tracker - Preferences Manager
 * 
 * Handles user preferences storage and retrieval.
 */

class PreferencesManager {
  constructor() {
    this.defaultPreferences = {
      roleKeywords: '',
      preferredLocations: [],
      preferredMode: [],
      experienceLevel: '',
      skills: '',
      minMatchScore: 40
    };
  }

  loadPreferences() {
    try {
      const saved = localStorage.getItem('jobTrackerPreferences');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error loading preferences:', e);
    }
    return { ...this.defaultPreferences };
  }

  savePreferences(preferences) {
    try {
      localStorage.setItem('jobTrackerPreferences', JSON.stringify(preferences));
      return true;
    } catch (e) {
      console.error('Error saving preferences:', e);
      return false;
    }
  }

  hasPreferences() {
    const prefs = this.loadPreferences();
    return prefs.roleKeywords || 
           prefs.preferredLocations.length > 0 || 
           prefs.preferredMode.length > 0 ||
           prefs.experienceLevel ||
           prefs.skills;
  }
}

// Global instance
const preferencesManager = new PreferencesManager();
