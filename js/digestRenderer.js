/**
 * Job Notification Tracker - Digest Renderer
 * 
 * Handles rendering of daily digest UI.
 */

class DigestRenderer {
  static renderDigestPage(digest, hasPreferences) {
    if (!hasPreferences) {
      return `
        <div class="page">
          <div class="page__header">
            <h1 class="page__title">Digest</h1>
          </div>
          <div class="empty-state">
            <p class="empty-state__message">Set preferences to generate a personalized digest.</p>
            <div class="empty-state__action">
              <button class="btn btn--primary" data-route="/settings">Go to Settings</button>
            </div>
          </div>
        </div>
      `;
    }

    // If no digest exists, show generate button
    if (!digest) {
      return `
        <div class="page">
          <div class="page__header">
            <h1 class="page__title">Digest</h1>
          </div>
          <div class="digest-actions">
            <button class="btn btn--primary" id="generate-digest">Generate Today's 9AM Digest (Simulated)</button>
          </div>
        </div>
      `;
    }

    // Validate digest structure
    if (!digest || !digest.jobs || !Array.isArray(digest.jobs)) {
      return `
        <div class="page">
          <div class="page__header">
            <h1 class="page__title">Digest</h1>
          </div>
          <div class="digest-actions">
            <button class="btn btn--primary" id="generate-digest">Generate Today's 9AM Digest (Simulated)</button>
          </div>
        </div>
      `;
    }

    // If digest exists but has no jobs
    if (digest.jobs.length === 0) {
      return `
        <div class="page">
          <div class="page__header">
            <h1 class="page__title">Digest</h1>
          </div>
          <div class="empty-state">
            <p class="empty-state__message">No matching roles today. Check again tomorrow.</p>
          </div>
          <div class="digest-actions">
            <button class="btn btn--primary" id="regenerate-digest">Regenerate Digest</button>
          </div>
        </div>
      `;
    }

    const formattedDate = digest.date ? digestManager.formatDate(digest.date) : 'Today';
    
    // Get recent status updates
    const recentUpdates = statusManager.getRecentStatusUpdates(10);
    const statusUpdatesHtml = recentUpdates.length > 0 ? this.renderStatusUpdates(recentUpdates) : '';

    return `
      <div class="page">
        <div class="page__header">
          <h1 class="page__title">Digest</h1>
        </div>
        
        <div class="digest-container">
          <div class="digest-card">
            <div class="digest-header">
              <h2 class="digest-title">Top 10 Jobs For You — 9AM Digest</h2>
              <p class="digest-date">${formattedDate}</p>
            </div>
            
            <div class="digest-jobs">
              ${digest.jobs.map((job, index) => this.renderDigestJob(job, index + 1)).join('')}
            </div>
            
            <div class="digest-footer">
              <p class="digest-footer-text">This digest was generated based on your preferences.</p>
              <p class="digest-demo-note">Demo Mode: Daily 9AM trigger simulated manually.</p>
            </div>
          </div>
        </div>
        
        ${statusUpdatesHtml}
        
        <div class="digest-actions">
          <button class="btn btn--secondary" id="copy-digest">Copy Digest to Clipboard</button>
          <a href="${digestManager.createEmailDraft(digest)}" class="btn btn--secondary" id="email-digest">Create Email Draft</a>
          <button class="btn btn--primary" id="regenerate-digest">Regenerate Digest</button>
        </div>
      </div>
    `;
  }

  static renderDigestJob(job, index) {
    // Validate job object
    if (!job || !job.title) {
      return '';
    }
    
    const matchScore = job.matchScore || 0;
    const matchBadgeClass = matchScorer.getScoreBadgeClass(matchScore);
    
    return `
      <div class="digest-job">
        <div class="digest-job__number">${index}</div>
        <div class="digest-job__content">
          <div class="digest-job__header">
            <h3 class="digest-job__title">${job.title || 'Untitled'}</h3>
            <span class="match-badge ${matchBadgeClass}">${matchScore}% Match</span>
          </div>
          <div class="digest-job__company">${job.company || 'Unknown Company'}</div>
          <div class="digest-job__meta">
            <span>📍 ${job.location || 'Unknown'}</span>
            <span>•</span>
            <span>${job.mode || 'Unknown'}</span>
            <span>•</span>
            <span>${job.experience || 'Unknown'}</span>
            <span>•</span>
            <span>${job.salaryRange || 'Not specified'}</span>
          </div>
          <div class="digest-job__actions">
            <button class="btn btn--primary btn--small" data-action="apply" data-job-url="${job.applyUrl || '#'}">Apply</button>
          </div>
        </div>
      </div>
    `;
  }

  static renderStatusUpdates(updates) {
    if (!updates || updates.length === 0) {
      return '';
    }

    return `
      <div class="status-updates-section">
        <h2 class="status-updates-title">Recent Status Updates</h2>
        <div class="status-updates-list">
          ${updates.map(update => {
            const job = jobManager.getJobById(update.jobId);
            if (!job) return '';
            
            const statusBadgeClass = statusManager.getStatusBadgeClass(update.status);
            const dateChanged = new Date(update.dateChanged);
            const dateText = dateChanged.toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            });
            
            return `
              <div class="status-update-item">
                <div class="status-update-job">
                  <span class="status-update-title">${job.title}</span>
                  <span class="status-update-company">${job.company}</span>
                </div>
                <div class="status-update-meta">
                  <span class="${statusBadgeClass}">${update.status}</span>
                  <span class="status-update-date">${dateText}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }
}
