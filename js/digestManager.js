/**
 * Job Notification Tracker - Digest Manager
 * 
 * Handles daily digest generation and storage.
 */

class DigestManager {
  constructor() {
    // Don't cache date - always get fresh
  }

  getTodayDateString() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  getDigestKey() {
    return `jobTrackerDigest_${this.getTodayDateString()}`;
  }

  generateDigest(jobs, matchScores) {
    // Filter jobs with match scores
    const jobsWithScores = jobs
      .map(job => ({
        ...job,
        matchScore: matchScores[job.id] || 0
      }))
      .filter(job => job.matchScore > 0);

    // Sort by matchScore descending, then postedDaysAgo ascending
    jobsWithScores.sort((a, b) => {
      if (b.matchScore !== a.matchScore) {
        return b.matchScore - a.matchScore;
      }
      return a.postedDaysAgo - b.postedDaysAgo;
    });

    // Take top 10
    const topJobs = jobsWithScores.slice(0, 10);

    return {
      date: this.getTodayDateString(),
      generatedAt: new Date().toISOString(),
      jobs: topJobs
    };
  }

  saveDigest(digest) {
    try {
      // Validate digest structure before saving
      if (!digest || !digest.jobs || !Array.isArray(digest.jobs)) {
        console.error('Invalid digest structure:', digest);
        return false;
      }
      
      const key = this.getDigestKey();
      const serialized = JSON.stringify(digest);
      localStorage.setItem(key, serialized);
      
      // Verify it was saved correctly
      const verify = localStorage.getItem(key);
      if (verify === serialized) {
        return true;
      } else {
        console.error('Digest save verification failed');
        return false;
      }
    } catch (e) {
      console.error('Error saving digest:', e);
      return false;
    }
  }

  loadDigest() {
    try {
      const key = this.getDigestKey();
      const saved = localStorage.getItem(key);
      if (saved) {
        const digest = JSON.parse(saved);
        // Validate digest structure
        if (digest && typeof digest === 'object' && Array.isArray(digest.jobs)) {
          return digest;
        } else {
          console.warn('Invalid digest structure, clearing:', key);
          localStorage.removeItem(key);
        }
      }
    } catch (e) {
      console.error('Error loading digest:', e);
      // Clear corrupted digest
      try {
        localStorage.removeItem(this.getDigestKey());
      } catch (clearError) {
        console.error('Error clearing corrupted digest:', clearError);
      }
    }
    return null;
  }

  hasDigestForToday() {
    return this.loadDigest() !== null;
  }

  formatDigestAsText(digest) {
    if (!digest || !digest.jobs || digest.jobs.length === 0) {
      return 'No jobs in digest.';
    }

    let text = `Top 10 Jobs For You — 9AM Digest\n`;
    text += `Date: ${this.formatDate(digest.date)}\n\n`;

    digest.jobs.forEach((job, index) => {
      text += `${index + 1}. ${job.title}\n`;
      text += `   Company: ${job.company}\n`;
      text += `   Location: ${job.location} | Mode: ${job.mode} | Experience: ${job.experience}\n`;
      text += `   Match Score: ${job.matchScore}%\n`;
      text += `   Salary: ${job.salaryRange}\n`;
      text += `   Apply: ${job.applyUrl}\n\n`;
    });

    text += `This digest was generated based on your preferences.\n`;
    text += `Demo Mode: Daily 9AM trigger simulated manually.`;

    return text;
  }

  formatDate(dateString) {
    if (!dateString) {
      return 'Today';
    }
    try {
      const date = new Date(dateString + 'T00:00:00');
      if (isNaN(date.getTime())) {
        return dateString; // Return as-is if invalid
      }
      return date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    } catch (e) {
      return dateString; // Return as-is on error
    }
  }

  createEmailDraft(digest) {
    if (!digest || !digest.jobs || !Array.isArray(digest.jobs)) {
      return 'mailto:?subject=My%209AM%20Job%20Digest';
    }
    try {
      const subject = encodeURIComponent('My 9AM Job Digest');
      const body = encodeURIComponent(this.formatDigestAsText(digest));
      return `mailto:?subject=${subject}&body=${body}`;
    } catch (e) {
      console.error('Error creating email draft:', e);
      return 'mailto:?subject=My%209AM%20Job%20Digest';
    }
  }
}

// Global instance
const digestManager = new DigestManager();
