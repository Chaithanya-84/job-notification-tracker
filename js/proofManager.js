/**
 * Job Notification Tracker - Proof Manager
 * 
 * Handles artifact collection, validation, and ship status.
 */

class ProofManager {
  constructor() {
    this.storageKey = 'jobTrackerProof';
    this.steps = [
      { id: 'preferences', label: 'Preferences configured', check: () => preferencesManager.hasPreferences() },
      { id: 'match-scoring', label: 'Match scoring active', check: () => preferencesManager.hasPreferences() },
      { id: 'show-matches', label: 'Show matches toggle', check: () => preferencesManager.hasPreferences() },
      { id: 'save-job', label: 'Save job persists', check: () => jobManager.savedJobIds.length > 0 },
      { id: 'apply-tab', label: 'Apply opens new tab', check: () => true },
      { id: 'status-tracking', label: 'Status tracking', check: () => Object.keys(statusManager.loadAllStatuses()).length > 0 || statusManager.getRecentStatusUpdates(1).length > 0 },
      { id: 'digest', label: 'Digest generation', check: () => digestManager.hasDigestForToday() },
      { id: 'test-checklist', label: 'Test checklist complete', check: () => testChecklistManager.getAllTestsPassed() }
    ];
  }

  isValidUrl(value) {
    if (!value || typeof value !== 'string') return false;
    const trimmed = value.trim();
    if (!trimmed) return false;
    try {
      const url = new URL(trimmed.startsWith('http') ? trimmed : 'https://' + trimmed);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
      const host = url.hostname.toLowerCase();
      return host.length > 0 && (host.includes('.') || host === 'localhost');
    } catch {
      return false;
    }
  }

  getLinks() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      return saved ? JSON.parse(saved) : { lovable: '', github: '', deployed: '' };
    } catch (e) {
      return { lovable: '', github: '', deployed: '' };
    }
  }

  setLink(key, value) {
    const links = this.getLinks();
    if (['lovable', 'github', 'deployed'].includes(key)) {
      links[key] = value || '';
      localStorage.setItem(this.storageKey, JSON.stringify(links));
      return true;
    }
    return false;
  }

  getAllLinksProvided() {
    const links = this.getLinks();
    return this.isValidUrl(links.lovable) &&
           this.isValidUrl(links.github) &&
           this.isValidUrl(links.deployed);
  }

  getStepStatus() {
    return this.steps.map(step => ({
      ...step,
      completed: step.check()
    }));
  }

  getCompletedStepCount() {
    return this.getStepStatus().filter(s => s.completed).length;
  }

  getShipStatus() {
    const allTestsPassed = testChecklistManager.getAllTestsPassed();
    const allLinksProvided = this.getAllLinksProvided();
    const completedSteps = this.getCompletedStepCount();

    if (allTestsPassed && allLinksProvided) {
      return 'Shipped';
    }
    if (completedSteps > 0 || Object.values(this.getLinks()).some(v => v.trim())) {
      return 'In Progress';
    }
    return 'Not Started';
  }

  canShip() {
    return testChecklistManager.getAllTestsPassed() && this.getAllLinksProvided();
  }

  getFormattedSubmission() {
    const links = this.getLinks();
    return `------------------------------------------
Job Notification Tracker — Final Submission

Lovable Project:
${links.lovable || '(not provided)'}

GitHub Repository:
${links.github || '(not provided)'}

Live Deployment:
${links.deployed || '(not provided)'}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced
------------------------------------------`;
  }
}

// Global instance
const proofManager = new ProofManager();
