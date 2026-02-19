/**
 * Job Notification Tracker - Job Renderer
 * 
 * Handles rendering of job cards, filters, and modals.
 */

class JobRenderer {
  static renderFilterBar(locations, sources, showMatchesOnly = false, statusFilter = 'All') {
    const hasPreferences = preferencesManager.hasPreferences();
    
    return `
      ${!hasPreferences ? `
        <div class="preferences-banner">
          <p>Set your preferences to activate intelligent matching.</p>
          <button class="btn btn--primary btn--small" data-route="/settings">Go to Settings</button>
        </div>
      ` : ''}
      <div class="filter-bar">
        <div class="filter-bar__header">
          <h2 class="filter-bar__title">Filter Jobs</h2>
          ${hasPreferences ? `
            <label class="toggle-label">
              <input type="checkbox" id="show-matches-only" ${showMatchesOnly ? 'checked' : ''}>
              <span>Show only jobs above my threshold</span>
            </label>
          ` : ''}
        </div>
        <div class="filter-bar__grid">
          <div class="filter-bar__group">
            <label class="filter-bar__label">Keyword</label>
            <input type="text" id="filter-keyword" class="filter-bar__input" placeholder="Search title or company">
          </div>
          <div class="filter-bar__group">
            <label class="filter-bar__label">Location</label>
            <select id="filter-location" class="filter-bar__select">
              <option value="">All Locations</option>
              ${locations.map(loc => `<option value="${loc}">${loc}</option>`).join('')}
            </select>
          </div>
          <div class="filter-bar__group">
            <label class="filter-bar__label">Mode</label>
            <select id="filter-mode" class="filter-bar__select">
              <option value="">All Modes</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Onsite">Onsite</option>
            </select>
          </div>
          <div class="filter-bar__group">
            <label class="filter-bar__label">Experience</label>
            <select id="filter-experience" class="filter-bar__select">
              <option value="">All Levels</option>
              <option value="Fresher">Fresher</option>
              <option value="0-1">0-1 years</option>
              <option value="1-3">1-3 years</option>
              <option value="3-5">3-5 years</option>
            </select>
          </div>
          <div class="filter-bar__group">
            <label class="filter-bar__label">Source</label>
            <select id="filter-source" class="filter-bar__select">
              <option value="">All Sources</option>
              ${sources.map(src => `<option value="${src}">${src}</option>`).join('')}
            </select>
          </div>
          <div class="filter-bar__group">
            <label class="filter-bar__label">Status</label>
            <select id="filter-status" class="filter-bar__select">
              <option value="All" ${statusFilter === 'All' ? 'selected' : ''}>All</option>
              <option value="Not Applied" ${statusFilter === 'Not Applied' ? 'selected' : ''}>Not Applied</option>
              <option value="Applied" ${statusFilter === 'Applied' ? 'selected' : ''}>Applied</option>
              <option value="Rejected" ${statusFilter === 'Rejected' ? 'selected' : ''}>Rejected</option>
              <option value="Selected" ${statusFilter === 'Selected' ? 'selected' : ''}>Selected</option>
            </select>
          </div>
          <div class="filter-bar__group">
            <label class="filter-bar__label">Sort</label>
            <select id="filter-sort" class="filter-bar__select">
              <option value="latest">Latest First</option>
              <option value="oldest">Oldest First</option>
              <option value="match-score">Match Score</option>
              <option value="salary">Salary</option>
            </select>
          </div>
        </div>
      </div>
    `;
  }

  static renderJobCard(job, isSaved = false, matchScore = null, jobStatus = 'Not Applied') {
    const postedText = job.postedDaysAgo === 0 ? 'Today' : 
                      job.postedDaysAgo === 1 ? '1 day ago' : 
                      `${job.postedDaysAgo} days ago`;
    
    const matchBadge = matchScore !== null ? `
      <span class="match-badge ${matchScorer.getScoreBadgeClass(matchScore)}">
        ${matchScorer.getScoreBadgeText(matchScore)}
      </span>
    ` : '';
    
    const statusBadgeClass = statusManager.getStatusBadgeClass(jobStatus);
    
    return `
      <div class="job-card" data-job-id="${job.id}" data-match-score="${matchScore || 0}">
        <div class="job-card__header">
          <div>
            <h3 class="job-card__title">${job.title}</h3>
            <div class="job-card__company">${job.company}</div>
          </div>
          <div class="job-card__badges">
            ${matchBadge}
            <span class="source-badge">${job.source}</span>
            <span class="${statusBadgeClass}">${jobStatus}</span>
          </div>
        </div>
        <div class="job-card__meta">
          <span class="job-card__meta-item">📍 ${job.location}</span>
          <span class="job-card__meta-item">•</span>
          <span class="job-card__meta-item">${job.mode}</span>
          <span class="job-card__meta-item">•</span>
          <span class="job-card__meta-item">${job.experience}</span>
        </div>
        <div class="job-card__salary">${job.salaryRange}</div>
        <div class="job-card__status">
          <label class="job-card__status-label">Status:</label>
          <div class="job-card__status-buttons">
            <button class="status-btn ${jobStatus === 'Not Applied' ? 'status-btn--active' : ''}" 
                    data-action="set-status" data-job-id="${job.id}" data-status="Not Applied">Not Applied</button>
            <button class="status-btn status-btn--applied ${jobStatus === 'Applied' ? 'status-btn--active' : ''}" 
                    data-action="set-status" data-job-id="${job.id}" data-status="Applied">Applied</button>
            <button class="status-btn status-btn--rejected ${jobStatus === 'Rejected' ? 'status-btn--active' : ''}" 
                    data-action="set-status" data-job-id="${job.id}" data-status="Rejected">Rejected</button>
            <button class="status-btn status-btn--selected ${jobStatus === 'Selected' ? 'status-btn--active' : ''}" 
                    data-action="set-status" data-job-id="${job.id}" data-status="Selected">Selected</button>
          </div>
        </div>
        <div class="job-card__footer">
          <span class="posted-days">${postedText}</span>
          <div class="job-card__actions">
            <button class="btn btn--secondary job-card__action-btn" data-action="view" data-job-id="${job.id}">View</button>
            <button class="btn btn--secondary job-card__action-btn" data-action="${isSaved ? 'unsave' : 'save'}" data-job-id="${job.id}">
              ${isSaved ? 'Unsave' : 'Save'}
            </button>
            <button class="btn btn--primary job-card__action-btn" data-action="apply" data-job-url="${job.applyUrl}">Apply</button>
          </div>
        </div>
      </div>
    `;
  }

  static renderJobsGrid(jobs, savedJobIds = [], matchScores = {}) {
    if (jobs.length === 0) {
      return '<div class="empty-state"><p class="empty-state__message">No jobs found matching your filters.</p></div>';
    }
    
    return `
      <div class="jobs-grid">
        ${jobs.map(job => {
          const jobStatus = statusManager.getStatus(job.id);
          return this.renderJobCard(job, savedJobIds.includes(job.id), matchScores[job.id] || null, jobStatus);
        }).join('')}
      </div>
    `;
  }

  static renderJobModal(job, isSaved = false) {
    const postedText = job.postedDaysAgo === 0 ? 'Today' : 
                      job.postedDaysAgo === 1 ? '1 day ago' : 
                      `${job.postedDaysAgo} days ago`;
    
    const jobStatus = statusManager.getStatus(job.id);
    const statusBadgeClass = statusManager.getStatusBadgeClass(jobStatus);
    
    return `
      <div class="modal-overlay" id="job-modal-overlay">
        <div class="modal">
          <button class="modal__close" id="modal-close">&times;</button>
          <div class="modal__header">
            <h2 class="modal__title">${job.title}</h2>
            <div class="modal__company">${job.company}</div>
            <div class="modal__meta">
              <span>📍 ${job.location}</span>
              <span>•</span>
              <span>${job.mode}</span>
              <span>•</span>
              <span>${job.experience}</span>
              <span>•</span>
              <span>${job.salaryRange}</span>
              <span>•</span>
              <span>${postedText}</span>
            </div>
            <div class="modal__status">
              <span class="${statusBadgeClass}">${jobStatus}</span>
            </div>
          </div>
          <div class="modal__section">
            <h3 class="modal__section-title">Status</h3>
            <div class="modal__status-buttons">
              <button class="status-btn ${jobStatus === 'Not Applied' ? 'status-btn--active' : ''}" 
                      data-action="set-status" data-job-id="${job.id}" data-status="Not Applied">Not Applied</button>
              <button class="status-btn status-btn--applied ${jobStatus === 'Applied' ? 'status-btn--active' : ''}" 
                      data-action="set-status" data-job-id="${job.id}" data-status="Applied">Applied</button>
              <button class="status-btn status-btn--rejected ${jobStatus === 'Rejected' ? 'status-btn--active' : ''}" 
                      data-action="set-status" data-job-id="${job.id}" data-status="Rejected">Rejected</button>
              <button class="status-btn status-btn--selected ${jobStatus === 'Selected' ? 'status-btn--active' : ''}" 
                      data-action="set-status" data-job-id="${job.id}" data-status="Selected">Selected</button>
            </div>
          </div>
          <div class="modal__section">
            <h3 class="modal__section-title">Description</h3>
            <p class="modal__description">${job.description}</p>
          </div>
          <div class="modal__section">
            <h3 class="modal__section-title">Skills</h3>
            <div class="modal__skills">
              ${job.skills.map(skill => `<span class="modal__skill-tag">${skill}</span>`).join('')}
            </div>
          </div>
          <div class="modal__actions">
            <button class="btn btn--secondary" data-action="${isSaved ? 'unsave' : 'save'}" data-job-id="${job.id}">
              ${isSaved ? 'Unsave' : 'Save'}
            </button>
            <button class="btn btn--primary" data-action="apply" data-job-url="${job.applyUrl}">Apply Now</button>
          </div>
        </div>
      </div>
    `;
  }
}
