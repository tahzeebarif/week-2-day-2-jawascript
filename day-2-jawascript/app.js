
function updateBadge() {
  const unreadRows = document.querySelectorAll('[data-unread="true"]');
  const badge = document.getElementById('badge');
  badge.textContent = unreadRows.length;
}

/**
 * Mark a single notification row as read
 * @param {HTMLElement} row - The notification row element
 */
function markRowAsRead(row) {
  if (row.dataset.unread === 'true') {
    row.dataset.unread = 'false';
    row.classList.remove('unread');
    const dot = row.querySelector('.dot');
    if (dot) dot.remove(); 
  }
}

/**
 * Mark all notifications as read
 */
function markAllRead() {
  const unreadRows = document.querySelectorAll('[data-unread="true"]');
  unreadRows.forEach(row => markRowAsRead(row));
  updateBadge();
}

/**
 * Initialize event listeners on page load
 */
function init() {
  // Mark all as read button
  const markReadBtn = document.getElementById('markReadBtn');
  if (markReadBtn) {
    markReadBtn.addEventListener('click', markAllRead);
  }

  // Click on individual notification row to mark it as read
  const allRows = document.querySelectorAll('.notification-row');
  allRows.forEach(row => {
    row.addEventListener('click', () => {
      markRowAsRead(row);
      updateBadge();
    });
  });

  // Initial badge count
  updateBadge();
}

// Run on DOM ready
document.addEventListener('DOMContentLoaded', init);