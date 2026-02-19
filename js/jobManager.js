/**
 * Job Notification Tracker - Job Manager
 * 
 * Handles job data, filtering, saving, and localStorage operations.
 */

class JobManager {
  constructor() {
    this.jobs = [];
    this.savedJobIds = this.loadSavedJobs();
    this.filters = {
      keyword: '',
      location: '',
      mode: '',
      experience: '',
      source: '',
      status: 'All',
      sort: 'latest',
      showMatchesOnly: false
    };
    this.matchScores = {};
  }

  loadJobs(jobsData) {
    this.jobs = jobsData || [];
    this.calculateMatchScores();
  }

  calculateMatchScores() {
    this.matchScores = {};
    const prefs = preferencesManager.loadPreferences();
    matchScorer.setPreferences(prefs);
    
    this.jobs.forEach(job => {
      this.matchScores[job.id] = matchScorer.calculateMatchScore(job);
    });
  }

  loadSavedJobs() {
    try {
      const saved = localStorage.getItem('savedJobs');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  saveJob(jobId) {
    if (!this.savedJobIds.includes(jobId)) {
      this.savedJobIds.push(jobId);
      localStorage.setItem('savedJobs', JSON.stringify(this.savedJobIds));
    }
  }

  unsaveJob(jobId) {
    this.savedJobIds = this.savedJobIds.filter(id => id !== jobId);
    localStorage.setItem('savedJobs', JSON.stringify(this.savedJobIds));
  }

  isSaved(jobId) {
    return this.savedJobIds.includes(jobId);
  }

  getSavedJobs() {
    return this.jobs.filter(job => this.savedJobIds.includes(job.id));
  }

  setFilters(filters) {
    this.filters = { ...this.filters, ...filters };
  }

  getFilteredJobs() {
    let filtered = [...this.jobs];

    // Keyword filter
    if (this.filters.keyword) {
      const keyword = this.filters.keyword.toLowerCase();
      filtered = filtered.filter(job => 
        job.title.toLowerCase().includes(keyword) ||
        job.company.toLowerCase().includes(keyword)
      );
    }

    // Location filter
    if (this.filters.location) {
      filtered = filtered.filter(job => job.location === this.filters.location);
    }

    // Mode filter
    if (this.filters.mode) {
      filtered = filtered.filter(job => job.mode === this.filters.mode);
    }

    // Experience filter
    if (this.filters.experience) {
      filtered = filtered.filter(job => job.experience === this.filters.experience);
    }

    // Source filter
    if (this.filters.source) {
      filtered = filtered.filter(job => job.source === this.filters.source);
    }

    // Status filter
    if (this.filters.status && this.filters.status !== 'All') {
      filtered = statusManager.filterByStatus(filtered, this.filters.status);
    }

    // Show matches only filter
    if (this.filters.showMatchesOnly) {
      const prefs = preferencesManager.loadPreferences();
      const minScore = prefs.minMatchScore || 40;
      filtered = filtered.filter(job => {
        const score = this.matchScores[job.id] || 0;
        return score >= minScore;
      });
    }

    // Sort
    if (this.filters.sort === 'latest') {
      filtered.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    } else if (this.filters.sort === 'oldest') {
      filtered.sort((a, b) => b.postedDaysAgo - a.postedDaysAgo);
    } else if (this.filters.sort === 'match-score') {
      filtered.sort((a, b) => {
        const scoreA = this.matchScores[a.id] || 0;
        const scoreB = this.matchScores[b.id] || 0;
        return scoreB - scoreA; // Descending
      });
    } else if (this.filters.sort === 'salary') {
      filtered.sort((a, b) => {
        const salaryA = this.extractSalaryValue(a.salaryRange);
        const salaryB = this.extractSalaryValue(b.salaryRange);
        return salaryB - salaryA; // Descending
      });
    }

    return filtered;
  }

  extractSalaryValue(salaryRange) {
    // Extract numeric value from salary range for sorting
    // Handles formats like "3–5 LPA", "₹15k–₹40k/month", "6–10 LPA"
    const match = salaryRange.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  }

  getUniqueLocations() {
    return [...new Set(this.jobs.map(job => job.location))].sort();
  }

  getUniqueSources() {
    return [...new Set(this.jobs.map(job => job.source))].sort();
  }

  getJobById(id) {
    return this.jobs.find(job => job.id === parseInt(id));
  }
}

// Global instance
const jobManager = new JobManager();
