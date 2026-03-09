// Message Display Utilities
function showMessage(message, type = 'info', duration = 5000) {
    // Remove any existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Icon based on type
    let icon = '';
    switch(type) {
        case 'success':
            icon = '✓';
            break;
        case 'error':
            icon = '✕';
            break;
        case 'warning':
            icon = '⚠';
            break;
        default:
            icon = 'ℹ';
    }
    
    notification.innerHTML = `
        <span class="notification-icon">${icon}</span>
        <span class="notification-message">${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Auto-remove after duration
    if (duration > 0) {
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }
}

function showSuccess(message, duration = 3000) {
    showMessage(message, 'success', duration);
}

function showError(message, duration = 5000) {
    showMessage(message, 'error', duration);
}

function showWarning(message, duration = 4000) {
    showMessage(message, 'warning', duration);
}

function showInfo(message, duration = 3000) {
    showMessage(message, 'info', duration);
}

// Custom Confirmation Dialog
function showConfirm(message, title = 'Confirm') {
    return new Promise((resolve) => {
        // Remove any existing confirmation dialogs
        const existingConfirms = document.querySelectorAll('.confirm-overlay');
        existingConfirms.forEach(confirm => confirm.remove());
        
        // Create confirmation overlay
        const overlay = document.createElement('div');
        overlay.className = 'confirm-overlay';
        
        overlay.innerHTML = `
            <div class="confirm-dialog">
                <h3 class="confirm-title">${title}</h3>
                <p class="confirm-message">${message}</p>
                <div class="confirm-buttons">
                    <button class="confirm-btn confirm-btn-cancel">Cancel</button>
                    <button class="confirm-btn confirm-btn-ok">OK</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        // Trigger animation
        setTimeout(() => overlay.classList.add('show'), 10);
        
        // Handle button clicks
        const okBtn = overlay.querySelector('.confirm-btn-ok');
        const cancelBtn = overlay.querySelector('.confirm-btn-cancel');
        
        const handleClose = (result) => {
            overlay.classList.remove('show');
            setTimeout(() => {
                overlay.remove();
                resolve(result);
            }, 200);
        };
        
        okBtn.addEventListener('click', () => handleClose(true));
        cancelBtn.addEventListener('click', () => handleClose(false));
        
        // Close on overlay click (outside dialog)
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                handleClose(false);
            }
        });
        
        // Focus OK button
        setTimeout(() => okBtn.focus(), 100);
    });
}

// Modal Utilities
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Storage Utilities
function getFromStorage(key, defaultValue = null) {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : defaultValue;
}

function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function removeFromStorage(key) {
    localStorage.removeItem(key);
}

// Data Validation
function validateRequired(value, fieldName) {
    if (!value || value.toString().trim() === '') {
        showErrorMessage(`❌ ${fieldName} is required`);
        return false;
    }
    return true;
}

function validateNumber(value, fieldName, min = null, max = null) {
    const num = Number(value);
    if (isNaN(num)) {
        showErrorMessage(`❌ ${fieldName} must be a number`);
        return false;
    }
    if (min !== null && num < min) {
        showErrorMessage(`❌ ${fieldName} must be at least ${min}`);
        return false;
    }
    if (max !== null && num > max) {
        showErrorMessage(`❌ ${fieldName} must be at most ${max}`);
        return false;
    }
    return true;
}

// Export to Excel
async function exportTableToExcel(tableId, filename = 'export.xlsx') {
    try {
        const table = document.getElementById(tableId);
        if (!table) {
            showErrorMessage('❌ Table not found');
            return;
        }
        
        const ws = XLSX.utils.table_to_sheet(table);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Data');
        
        const timestamp = new Date().toLocaleString().replace(/[\/:\s]/g, '_');
        XLSX.writeFile(wb, `${filename}_${timestamp}.xlsx`);
        
        showSuccessMessage('✓ Exported successfully');
    } catch (error) {
        showErrorMessage('❌ Export failed: ' + error.message);
    }
}

// Date Utilities
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN');
}

function getTodayDate() {
    const today = new Date();
    return today.toISOString().split('T')[0];
}

function getFocusableElements(container) {
    if (!container) return [];

    const elements = Array.from(container.querySelectorAll('input, select, textarea, button'));
    return elements.filter((el) => {
        if (el.disabled || el.readOnly || el.type === 'hidden') return false;
        if (el.tabIndex < 0) return false;
        return el.offsetParent !== null;
    });
}

function setupEnterNavigation({ container, submitButton } = {}) {
    const containerEl = typeof container === 'string' ? document.querySelector(container) : container;
    if (!containerEl) return;

    const submitBtnEl = typeof submitButton === 'string' ? document.querySelector(submitButton) : submitButton;

    containerEl.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter') return;

        const target = event.target;
        if (!target || target.tagName === 'TEXTAREA' || target.type === 'file') return;
        if (target.tagName === 'BUTTON') return;

        const focusable = getFocusableElements(containerEl);
        const currentIndex = focusable.indexOf(target);
        if (currentIndex === -1) return;

        event.preventDefault();

        const nextElement = focusable[currentIndex + 1];
        if (nextElement) {
            nextElement.focus();
            if (typeof nextElement.select === 'function' && nextElement.tagName === 'INPUT') {
                nextElement.select();
            }
            return;
        }

        if (submitBtnEl && !submitBtnEl.disabled) {
            submitBtnEl.click();
        }
    });
}
