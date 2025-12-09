// Главный скрипт приложения
const App = {
    searchTerm: '',
    currentPage: null,
    
    async init() {
        console.log('SPA App initialized');
        
        // Инициализируем хранилище
        Storage.init();
        
        // Инициализируем breadcrumbs
        Breadcrumbs.init();
        
        // Создаем поиск
        this.createSearch();
        
        // Обработчик hash изменений
        window.addEventListener('hashchange', () => this.handleRoute());
        
        // Загружаем начальную страницу
        await this.handleRoute();
    },
    
    createSearch() {
        const container = document.getElementById('search-container');
        container.innerHTML = `
            <div class="search-box">
                <input type="text" id="search-input" class="search-input" 
                       placeholder="Поиск..." value="${this.searchTerm}">
                <button onclick="App.search()" class="search-btn">🔍 Поиск</button>
                <button onclick="App.clearSearch()" class="btn">Очистить</button>
            </div>
        `;
        
        // Дебаунс для поиска (300мс)
        let timeout;
        document.getElementById('search-input').addEventListener('input', (e) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                this.searchTerm = e.target.value;
                this.handleRoute();
            }, 300);
        });
    },
    
    async handleRoute() {
        const hash = window.location.hash || '#users';
        const contentEl = document.getElementById('content');
        
        // Показываем загрузку
        contentEl.innerHTML = '<div class="loading">Загрузка...</div>';
        
        // Определяем какую страницу показывать
        let pageHtml = '';
        
        try {
            if (hash === '#users') {
                pageHtml = await UsersPage.render(this.searchTerm);
                this.currentPage = 'users';
            } else if (hash === '#users#todos') {
                pageHtml = await TodosPage.render(this.searchTerm);
                this.currentPage = 'todos';
            } else if (hash === '#users#posts') {
                pageHtml = await PostsPage.render(this.searchTerm);
                this.currentPage = 'posts';
            } else if (hash === '#users#posts#comments') {
                pageHtml = await CommentsPage.render(this.searchTerm);
                this.currentPage = 'comments';
            } else {
                // Если неизвестный hash, редирект на users
                location.hash = '#users';
                return;
            }
            
            // Вставляем контент
            contentEl.innerHTML = pageHtml;
            
        } catch (error) {
            console.error('Ошибка загрузки страницы:', error);
            contentEl.innerHTML = `
                <div class="error">
                    <h3>Ошибка загрузки</h3>
                    <p>${error.message}</p>
                    <button onclick="location.hash='#users'" class="btn btn-primary">
                        Вернуться на главную
                    </button>
                </div>
            `;
        }
    },
    
    search() {
        const input = document.getElementById('search-input');
        this.searchTerm = input.value;
        this.handleRoute();
    },
    
    clearSearch() {
        this.searchTerm = '';
        document.getElementById('search-input').value = '';
        this.handleRoute();
    }
};

// Делаем функции глобальными
window.App = App;

// Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', () => App.init());