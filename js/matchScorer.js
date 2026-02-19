/**
 * Job Notification Tracker - Match Score Engine
 * 
 * Calculates match scores for jobs based on user preferences.
 */

class MatchScorer {
  constructor() {
    this.preferences = null;
  }

  setPreferences(preferences) {
    this.preferences = preferences || preferencesManager.loadPreferences();
  }

  calculateMatchScore(job) {
    if (!this.preferences) {
      this.preferences = preferencesManager.loadPreferences();
    }

    let score = 0;

    // Normalize role keywords
    const roleKeywords = this.preferences.roleKeywords
      .split(',')
      .map(k => k.trim().toLowerCase())
      .filter(k => k.length > 0);

    const jobTitleLower = job.title.toLowerCase();
    const jobDescLower = job.description.toLowerCase();

    // +25 if any roleKeyword appears in job.title (case-insensitive)
    if (roleKeywords.length > 0) {
      const titleMatch = roleKeywords.some(keyword => jobTitleLower.includes(keyword));
      if (titleMatch) {
        score += 25;
      }
    }

    // +15 if any roleKeyword appears in job.description
    if (roleKeywords.length > 0) {
      const descMatch = roleKeywords.some(keyword => jobDescLower.includes(keyword));
      if (descMatch) {
        score += 15;
      }
    }

    // +15 if job.location matches preferredLocations
    if (this.preferences.preferredLocations.length > 0) {
      if (this.preferences.preferredLocations.includes(job.location)) {
        score += 15;
      }
    }

    // +10 if job.mode matches preferredMode
    if (this.preferences.preferredMode.length > 0) {
      if (this.preferences.preferredMode.includes(job.mode)) {
        score += 10;
      }
    }

    // +10 if job.experience matches experienceLevel
    if (this.preferences.experienceLevel && job.experience === this.preferences.experienceLevel) {
      score += 10;
    }

    // +15 if overlap between job.skills and user.skills (any match)
    if (this.preferences.skills) {
      const userSkills = this.preferences.skills
        .split(',')
        .map(s => s.trim().toLowerCase())
        .filter(s => s.length > 0);
      
      const jobSkills = job.skills.map(s => s.toLowerCase());
      
      const hasOverlap = userSkills.some(userSkill => 
        jobSkills.some(jobSkill => jobSkill.includes(userSkill) || userSkill.includes(jobSkill))
      );
      
      if (hasOverlap) {
        score += 15;
      }
    }

    // +5 if postedDaysAgo <= 2
    if (job.postedDaysAgo <= 2) {
      score += 5;
    }

    // +5 if source is LinkedIn
    if (job.source === 'LinkedIn') {
      score += 5;
    }

    // Cap score at 100
    return Math.min(score, 100);
  }

  getScoreBadgeClass(score) {
    if (score >= 80) return 'match-badge--high';
    if (score >= 60) return 'match-badge--medium';
    if (score >= 40) return 'match-badge--low';
    return 'match-badge--very-low';
  }

  getScoreBadgeText(score) {
    return `${score}% Match`;
  }
}

// Global instance
const matchScorer = new MatchScorer();
