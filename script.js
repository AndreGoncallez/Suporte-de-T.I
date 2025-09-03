// Portal de Suporte T.I. - JavaScript
class SupportPortal {
    constructor() {
        this.currentSection = 'home';
        this.searchResults = [];
        this.isLoggedIn = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupNavigation();
        this.setupSearch();
        this.setupModals();
        this.setupFileManagement();
        this.setupAccessControl();
        this.loadUserPreferences();
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.target.getAttribute('href').substring(1);
                this.navigateToSection(section);
            });
        });

        // Quick Access Cards
        document.querySelectorAll('.card').forEach(card => {
            card.addEventListener('click', (e) => {
                const section = card.getAttribute('data-section');
                if (section) {
                    this.navigateToSection(section);
                }
            });
        });

        // Category Tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterByCategory(e.target.getAttribute('data-category'));
            });
        });

        // File Actions
        document.querySelectorAll('.btn-icon').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.handleFileAction(e.target.closest('.btn-icon'));
            });
        });

        // Script Actions
        document.querySelectorAll('.script-actions .btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.handleScriptAction(e.target.closest('.btn'));
            });
        });

        // System Links
        document.querySelectorAll('.system-actions .btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.handleSystemAccess(e.target.closest('.btn'));
            });
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });
    }

    // Navigation System
    setupNavigation() {
        this.updateActiveNavigation('home');
    }

    navigateToSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionId;
            this.updateActiveNavigation(sectionId);
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Load section-specific data
            this.loadSectionData(sectionId);
        }
    }

    updateActiveNavigation(activeSection) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${activeSection}`) {
                link.classList.add('active');
            }
        });
    }

    // Search Functionality
    setupSearch() {
        const searchInput = document.getElementById('global-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.performSearch(e.target.value);
            });

            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.showSearchResults();
                }
            });
        }
    }

    performSearch(query) {
        if (query.length < 2) {
            this.searchResults = [];
            return;
        }

        const searchData = this.getSearchableData();
        this.searchResults = searchData.filter(item => 
            item.name.toLowerCase().includes(query.toLowerCase()) ||
            item.description.toLowerCase().includes(query.toLowerCase()) ||
            item.category.toLowerCase().includes(query.toLowerCase())
        );

        this.updateSearchSuggestions();
    }

    getSearchableData() {
        return [
            // Installers
            { name: 'SophosSetup.exe', description: 'Antivírus Sophos', category: 'antivirus', type: 'installer' },
            { name: 'AnyDesk.exe', description: 'Software de Acesso Remoto', category: 'remote', type: 'installer' },
            { name: 'HP_Drivers_Pack.zip', description: 'Drivers HP ProBook', category: 'drivers', type: 'installer' },
            { name: 'Dell_Drivers_Pack.zip', description: 'Drivers Dell OptiPlex', category: 'drivers', type: 'installer' },
            
            // Scripts
            { name: 'resetar_senha.bat', description: 'Script para resetar senhas de usuários', category: 'automation', type: 'script' },
            { name: 'backup_automatico.ps1', description: 'Script de backup automático', category: 'automation', type: 'script' },
            { name: 'configurar_rede.bat', description: 'Configuração automática de rede', category: 'automation', type: 'script' },
            
            // Documentation
            { name: 'Manual HP ProBook 450 G8', description: 'Manual completo do notebook HP ProBook', category: 'hardware', type: 'documentation' },
            { name: 'Manual Dell OptiPlex 7090', description: 'Manual do desktop Dell OptiPlex', category: 'hardware', type: 'documentation' },
            { name: 'Configuração de Email Corporativo', description: 'Guia para configurar email no Outlook', category: 'configuration', type: 'documentation' },
            { name: 'Configuração de VPN', description: 'Como configurar e usar a VPN corporativa', category: 'configuration', type: 'documentation' },
            
            // Systems
            { name: 'Sistema FIEC', description: 'Portal principal da Federação das Indústrias', category: 'system', type: 'system' },
            { name: 'Email Corporativo', description: 'Sistema de email da empresa', category: 'system', type: 'system' },
            { name: 'Nextcloud', description: 'Armazenamento em nuvem corporativo', category: 'system', type: 'system' },
            { name: 'Sophos Central', description: 'Portal de gerenciamento de segurança', category: 'system', type: 'system' }
        ];
    }

    updateSearchSuggestions() {
        // This would update a dropdown with search suggestions
        // For now, we'll just log the results
        console.log('Search results:', this.searchResults);
    }

    showSearchResults() {
        if (this.searchResults.length > 0) {
            this.displaySearchResults(this.searchResults);
        } else {
            this.showNotification('Nenhum resultado encontrado', 'info');
        }
    }

    displaySearchResults(results) {
        // Create a modal or overlay to show search results
        const modal = this.createSearchResultsModal(results);
        document.body.appendChild(modal);
        modal.classList.add('active');
    }

    createSearchResultsModal(results) {
        const modal = document.createElement('div');
        modal.className = 'modal search-results-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Resultados da Busca</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="search-results-list">
                        ${results.map(result => `
                            <div class="search-result-item" data-type="${result.type}" data-category="${result.category}">
                                <div class="result-icon">
                                    <i class="fas fa-${this.getIconForType(result.type)}"></i>
                                </div>
                                <div class="result-info">
                                    <h4>${result.name}</h4>
                                    <p>${result.description}</p>
                                    <span class="result-category">${result.category}</span>
                                </div>
                                <button class="btn btn-sm btn-primary result-action">
                                    <i class="fas fa-arrow-right"></i>
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        // Add event listeners
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelectorAll('.result-action').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const resultItem = e.target.closest('.search-result-item');
                const type = resultItem.getAttribute('data-type');
                const category = resultItem.getAttribute('data-category');
                this.navigateToSearchResult(type, category);
                modal.remove();
            });
        });

        return modal;
    }

    getIconForType(type) {
        const icons = {
            'installer': 'download',
            'script': 'terminal',
            'documentation': 'book',
            'system': 'link'
        };
        return icons[type] || 'file';
    }

    navigateToSearchResult(type, category) {
        const sectionMap = {
            'installer': 'installers',
            'script': 'scripts',
            'documentation': 'documentation',
            'system': 'systems'
        };

        const section = sectionMap[type];
        if (section) {
            this.navigateToSection(section);
            if (category && category !== 'all') {
                setTimeout(() => this.filterByCategory(category), 100);
            }
        }
    }

    // Modal System
    setupModals() {
        // Login modal
        const loginModal = document.getElementById('loginModal');
        if (loginModal) {
            const closeBtn = loginModal.querySelector('.modal-close');
            const loginForm = document.getElementById('loginForm');

            closeBtn.addEventListener('click', () => {
                loginModal.classList.remove('active');
            });

            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin(e.target);
            });

            // Close modal when clicking outside
            loginModal.addEventListener('click', (e) => {
                if (e.target === loginModal) {
                    loginModal.classList.remove('active');
                }
            });
        }
    }

    // File Management
    setupFileManagement() {
        // File download simulation
        this.setupFileDownloads();
        
        // File upload simulation
        this.setupFileUploads();
    }

    setupFileDownloads() {
        // This would integrate with actual file download functionality
        console.log('File download system initialized');
    }

    setupFileUploads() {
        // This would integrate with actual file upload functionality
        console.log('File upload system initialized');
    }

    handleFileAction(button) {
        const action = button.getAttribute('title');
        const fileItem = button.closest('.file-item');
        const fileName = fileItem.querySelector('h4').textContent;

        switch (action) {
            case 'Download':
                this.simulateDownload(fileName);
                break;
            case 'Informações':
                this.showFileInfo(fileName);
                break;
        }
    }

    simulateDownload(fileName) {
        this.showNotification(`Iniciando download de ${fileName}...`, 'info');
        
        // Simulate download progress
        setTimeout(() => {
            this.showNotification(`Download de ${fileName} concluído!`, 'success');
        }, 2000);
    }

    showFileInfo(fileName) {
        const modal = this.createFileInfoModal(fileName);
        document.body.appendChild(modal);
        modal.classList.add('active');
    }

    createFileInfoModal(fileName) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Informações do Arquivo</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="file-info-details">
                        <h4>${fileName}</h4>
                        <div class="info-grid">
                            <div class="info-item">
                                <label>Tamanho:</label>
                                <span>45.2 MB</span>
                            </div>
                            <div class="info-item">
                                <label>Data de Modificação:</label>
                                <span>15/01/2024</span>
                            </div>
                            <div class="info-item">
                                <label>Tipo:</label>
                                <span>Executável</span>
                            </div>
                            <div class="info-item">
                                <label>Versão:</label>
                                <span>1.0.0</span>
                            </div>
                        </div>
                        <div class="file-description">
                            <label>Descrição:</label>
                            <p>Arquivo de instalação do software. Execute como administrador para instalação completa.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        return modal;
    }

    // Script Management
    handleScriptAction(button) {
        const action = button.textContent.trim();
        const scriptItem = button.closest('.script-item');
        const scriptName = scriptItem.querySelector('h4').textContent;

        switch (action) {
            case 'Executar':
                this.executeScript(scriptName);
                break;
            case 'Editar':
                this.editScript(scriptName);
                break;
            case 'Download':
                this.simulateDownload(scriptName);
                break;
        }
    }

    executeScript(scriptName) {
        this.showNotification(`Executando script ${scriptName}...`, 'info');
        
        // Simulate script execution
        setTimeout(() => {
            this.showNotification(`Script ${scriptName} executado com sucesso!`, 'success');
        }, 3000);
    }

    editScript(scriptName) {
        this.showNotification(`Abrindo editor para ${scriptName}...`, 'info');
        // This would open a script editor
    }

    // System Access
    handleSystemAccess(button) {
        const systemItem = button.closest('.system-item');
        const systemName = systemItem.querySelector('h4').textContent;
        const systemUrl = systemItem.querySelector('.system-url').textContent;

        this.showNotification(`Redirecionando para ${systemName}...`, 'info');
        
        // Simulate system access
        setTimeout(() => {
            // In a real implementation, this would open the system URL
            window.open(systemUrl, '_blank');
        }, 1000);
    }

    // Access Control
    setupAccessControl() {
        // Check if user is logged in
        this.checkLoginStatus();
        
        // Setup user menu
        this.setupUserMenu();
    }

    checkLoginStatus() {
        // In a real implementation, this would check with a server
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        this.isLoggedIn = isLoggedIn;
        
        if (!isLoggedIn) {
            this.showLoginModal();
        }
    }

    showLoginModal() {
        const loginModal = document.getElementById('loginModal');
        if (loginModal) {
            loginModal.classList.add('active');
        }
    }

    handleLogin(form) {
        const username = form.querySelector('#username').value;
        const password = form.querySelector('#password').value;

        // Simulate login process
        this.showNotification('Verificando credenciais...', 'info');
        
        setTimeout(() => {
            if (username && password) {
                this.isLoggedIn = true;
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', username);
                
                this.showNotification('Login realizado com sucesso!', 'success');
                document.getElementById('loginModal').classList.remove('active');
                this.updateUserInterface();
            } else {
                this.showNotification('Credenciais inválidas!', 'error');
            }
        }, 1500);
    }

    setupUserMenu() {
        const userBtn = document.querySelector('.user-btn');
        if (userBtn) {
            userBtn.addEventListener('click', () => {
                this.toggleUserMenu();
            });
        }
    }

    toggleUserMenu() {
        // Create user dropdown menu
        const existingMenu = document.querySelector('.user-dropdown');
        if (existingMenu) {
            existingMenu.remove();
            return;
        }

        const menu = document.createElement('div');
        menu.className = 'user-dropdown';
        menu.innerHTML = `
            <div class="dropdown-content">
                <div class="user-info">
                    <i class="fas fa-user"></i>
                    <span>${localStorage.getItem('username') || 'Usuário'}</span>
                </div>
                <div class="dropdown-divider"></div>
                <button class="dropdown-item" data-action="profile">
                    <i class="fas fa-user-cog"></i> Perfil
                </button>
                <button class="dropdown-item" data-action="settings">
                    <i class="fas fa-cog"></i> Configurações
                </button>
                <button class="dropdown-item" data-action="logout">
                    <i class="fas fa-sign-out-alt"></i> Sair
                </button>
            </div>
        `;

        const userBtn = document.querySelector('.user-btn');
        userBtn.appendChild(menu);

        // Add event listeners
        menu.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const action = e.target.getAttribute('data-action');
                this.handleUserMenuAction(action);
                menu.remove();
            });
        });

        // Close menu when clicking outside
        setTimeout(() => {
            document.addEventListener('click', (e) => {
                if (!userBtn.contains(e.target)) {
                    menu.remove();
                }
            }, { once: true });
        }, 100);
    }

    handleUserMenuAction(action) {
        switch (action) {
            case 'profile':
                this.showNotification('Abrindo perfil do usuário...', 'info');
                break;
            case 'settings':
                this.showNotification('Abrindo configurações...', 'info');
                break;
            case 'logout':
                this.logout();
                break;
        }
    }

    logout() {
        this.isLoggedIn = false;
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        this.showNotification('Logout realizado com sucesso!', 'info');
        this.showLoginModal();
    }

    updateUserInterface() {
        const username = localStorage.getItem('username');
        const userBtn = document.querySelector('.user-btn span');
        if (userBtn && username) {
            userBtn.textContent = username;
        }
    }

    // Category Filtering
    filterByCategory(category) {
        // Update active tab
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-category') === category) {
                btn.classList.add('active');
            }
        });

        // Filter file items
        const fileItems = document.querySelectorAll('.file-item');
        fileItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            if (category === 'all' || itemCategory === category) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }

    // Section Data Loading
    loadSectionData(sectionId) {
        switch (sectionId) {
            case 'installers':
                this.loadInstallersData();
                break;
            case 'scripts':
                this.loadScriptsData();
                break;
            case 'documentation':
                this.loadDocumentationData();
                break;
            case 'systems':
                this.loadSystemsData();
                break;
        }
    }

    loadInstallersData() {
        // This would load actual installer data from a server
        console.log('Loading installers data...');
    }

    loadScriptsData() {
        // This would load actual scripts data from a server
        console.log('Loading scripts data...');
    }

    loadDocumentationData() {
        // This would load actual documentation data from a server
        console.log('Loading documentation data...');
    }

    loadSystemsData() {
        // This would load actual systems data from a server
        console.log('Loading systems data...');
    }

    // Keyboard Shortcuts
    handleKeyboardShortcuts(e) {
        // Ctrl + K for search
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            document.getElementById('global-search').focus();
        }

        // Escape to close modals
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                activeModal.classList.remove('active');
            }
        }

        // Number keys for navigation
        if (e.key >= '1' && e.key <= '5') {
            const sections = ['home', 'installers', 'scripts', 'documentation', 'systems'];
            const sectionIndex = parseInt(e.key) - 1;
            if (sections[sectionIndex]) {
                this.navigateToSection(sections[sectionIndex]);
            }
        }
    }

    // User Preferences
    loadUserPreferences() {
        const preferences = localStorage.getItem('userPreferences');
        if (preferences) {
            const prefs = JSON.parse(preferences);
            this.applyUserPreferences(prefs);
        }
    }

    applyUserPreferences(preferences) {
        // Apply user preferences like theme, layout, etc.
        console.log('Applying user preferences:', preferences);
    }

    // Notification System
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Auto hide after 5 seconds
        setTimeout(() => {
            this.hideNotification(notification);
        }, 5000);

        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            this.hideNotification(notification);
        });
    }

    hideNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    getNotificationIcon(type) {
        const icons = {
            'success': 'check-circle',
            'error': 'exclamation-circle',
            'warning': 'exclamation-triangle',
            'info': 'info-circle'
        };
        return icons[type] || 'info-circle';
    }
}

// Initialize the portal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SupportPortal();
});

// Add notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-md);
        padding: var(--spacing-md);
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification-success {
        border-left: 4px solid var(--success-color);
    }

    .notification-error {
        border-left: 4px solid var(--error-color);
    }

    .notification-warning {
        border-left: 4px solid var(--warning-color);
    }

    .notification-info {
        border-left: 4px solid var(--info-color);
    }

    .notification-content {
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
    }

    .notification-content i {
        color: var(--success-color);
    }

    .notification-error .notification-content i {
        color: var(--error-color);
    }

    .notification-warning .notification-content i {
        color: var(--warning-color);
    }

    .notification-info .notification-content i {
        color: var(--info-color);
    }

    .notification-close {
        background: none;
        border: none;
        color: var(--text-muted);
        cursor: pointer;
        font-size: 1.2rem;
        margin-left: auto;
    }

    .notification-close:hover {
        color: var(--text-primary);
    }

    .user-dropdown {
        position: relative;
    }

    .dropdown-content {
        position: absolute;
        top: 100%;
        right: 0;
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        min-width: 200px;
        z-index: 1000;
        margin-top: var(--spacing-sm);
    }

    .user-info {
        padding: var(--spacing-md);
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
        border-bottom: 1px solid var(--border-color);
    }

    .dropdown-divider {
        height: 1px;
        background: var(--border-color);
    }

    .dropdown-item {
        width: 100%;
        background: none;
        border: none;
        padding: var(--spacing-md);
        color: var(--text-primary);
        text-align: left;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
        transition: background-color 0.3s ease;
    }

    .dropdown-item:hover {
        background: var(--bg-tertiary);
    }

    .search-results-modal .search-results-list {
        max-height: 400px;
        overflow-y: auto;
    }

    .search-result-item {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        padding: var(--spacing-md);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-md);
        margin-bottom: var(--spacing-sm);
        transition: all 0.3s ease;
    }

    .search-result-item:hover {
        background: var(--bg-tertiary);
        border-color: var(--primary-light);
    }

    .result-icon {
        width: 40px;
        height: 40px;
        background: var(--bg-tertiary);
        border-radius: var(--radius-sm);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .result-icon i {
        color: var(--primary-light);
    }

    .result-info {
        flex: 1;
    }

    .result-info h4 {
        font-weight: 600;
        color: var(--text-primary);
        margin-bottom: var(--spacing-xs);
    }

    .result-info p {
        color: var(--text-secondary);
        font-size: 0.9rem;
        margin-bottom: var(--spacing-xs);
    }

    .result-category {
        font-size: 0.8rem;
        color: var(--text-muted);
        background: var(--bg-tertiary);
        padding: var(--spacing-xs) var(--spacing-sm);
        border-radius: var(--radius-sm);
    }

    .file-info-details h4 {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-primary);
        margin-bottom: var(--spacing-lg);
    }

    .info-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-lg);
    }

    .info-item {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-xs);
    }

    .info-item label {
        font-weight: 500;
        color: var(--text-secondary);
        font-size: 0.9rem;
    }

    .info-item span {
        color: var(--text-primary);
    }

    .file-description {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-sm);
    }

    .file-description label {
        font-weight: 500;
        color: var(--text-secondary);
    }

    .file-description p {
        color: var(--text-primary);
        line-height: 1.6;
    }
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);
