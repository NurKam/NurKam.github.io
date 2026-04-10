export function showSoloProjectsPopup() {
    if (!window.soloProjectsData || window.soloProjectsData.length === 0) {
        alert('No solo projects found');
        return;
    }

    // Create popup overlay
    const overlay = document.createElement('div');
    overlay.className = 'popup-overlay';
    overlay.innerHTML = /*html*/ `
        <div class="program-popup">
            <div class="program-popup-header">
                <h3>
                    <span>👤</span>
                    Solo Projects
                </h3>
                <button class="close-btn" id="close-solo-popup">
                    <i class="fa-solid fa-times"></i>
                </button>
            </div>
            <div class="program-popup-content">
                <div class="xp-summary">
                    <div class="summary-item">
                        <span class="summary-label">Total Solo Projects:</span>
                        <span class="summary-value">${window.soloProjectsData.length}</span>
                    </div>
                </div>
                <div class="xp-transactions">
                    <h4>Solo Projects</h4>
                    <div class="transactions-list">
                        ${window.soloProjectsData.map(project => /*html*/`
                            <div class="transaction-item">
                                <div class="transaction-info">
                                    <div class="transaction-name">${project.name}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    // Add close functionality
    const closeBtn = document.getElementById('close-solo-popup');
    const closePopup = () => {
        document.body.removeChild(overlay);
    };

    closeBtn.addEventListener('click', closePopup);
    
    // Close on overlay click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closePopup();
        }
    });

    // Close on Escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closePopup();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

export function closeSoloProjectsPopup() {
    const overlay = document.querySelector('.popup-overlay');
    if (overlay) {
        document.body.removeChild(overlay);
    }
}

// Make functions globally available
window.showSoloProjectsPopup = showSoloProjectsPopup;
window.closeSoloProjectsPopup = closeSoloProjectsPopup;
