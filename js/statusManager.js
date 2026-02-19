/**
 * Job Notification Tracker - Status Manager
 * 
 * Handles job status tracking and persistence.
 */

class StatusManager {
  constructor() {
    this.statuses = ['Not Applied', 'Applied', 'Rejected', 'Selected'];
    this.statusColors = {
      'Not Applied': 'neutral',
      'Applied': 'blue',
      'Rejected': 'red',
      'Selected': 'green'
    };
  }

  getStatus(jobId) {
    try {
      const allStatuses = this.loadAllStatuses();
      return allStatuses[jobId] || 'Not Applied';
    } catch (e) {
      console.error('Error getting status:', e);
      return 'Not Applied';
    }
  }

  setStatus(jobId, status) {
    if (!this.statuses.includes(status)) {
      console.error('Invalid status:', status);
      return false;
    }

    try {
      const allStatuses = this.loadAllStatuses();
      const oldStatus = allStatuses[jobId] || 'Not Applied';
      
      allStatuses[jobId] = status;
      localStorage.setItem('jobTrackerStatus', JSON.stringify(allStatuses));
      
      // Track status change for notifications
      if (oldStatus !== status) {
        this.recordStatusChange(jobId, status);
      }
      
      return true;
    } catch (e) {
      console.error('Error setting status:', e);
      return false;
    }
  }

  loadAllStatuses() {
    try {
      const saved = localStorage.getItem('jobTrackerStatus');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      console.error('Error loading statuses:', e);
      return {};
    }
  }

  recordStatusChange(jobId, status) {
    try {
      const changes = this.getStatusChanges();
      changes.push({
        jobId: parseInt(jobId),
        status: status,
        dateChanged: new Date().toISOString()
      });
      
      // Keep only last 50 changes
      if (changes.length > 50) {
        changes.shift();
      }
      
      localStorage.setItem('jobTrackerStatusChanges', JSON.stringify(changes));
    } catch (e) {
      console.error('Error recording status change:', e);
    }
  }

  getStatusChanges() {
    try {
      const saved = localStorage.getItem('jobTrackerStatusChanges');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  getRecentStatusUpdates(limit = 10) {
    const changes = this.getStatusChanges();
    return changes
      .sort((a, b) => new Date(b.dateChanged) - new Date(a.dateChanged))
      .slice(0, limit);
  }

  getStatusBadgeClass(status) {
    const color = this.statusColors[status] || 'neutral';
    return `status-badge status-badge--${color}`;
  }

  filterByStatus(jobs, statusFilter) {
    if (!statusFilter || statusFilter === 'All') {
      return jobs;
    }

    const allStatuses = this.loadAllStatuses();
    return jobs.filter(job => {
      const jobStatus = allStatuses[job.id] || 'Not Applied';
      return jobStatus === statusFilter;
    });
  }
}

// Global instance
const statusManager = new StatusManager();
