export class Router {
    constructor(routes) {
        this.routes = routes;
        this.currentHash = '';
        this.init();
    }
    
    init() {
        // Обработчик изменения hash
        window.addEventListener('hashchange', () => this.handleRoute());
        
        // Обработчик кликов по ссылкам
        document.addEventListener('click', (e) => {
            if (e.target.matches('[href^="#"]')) {
                e.preventDefault();
                this.navigate(e.target.getAttribute('href'));
            }
        });
    }
    
    async navigate(hash) {
        if (hash !== this.currentHash) {
            this.currentHash = hash;
            location.hash = hash;
            await this.handleRoute();
        }
    }
    
    async handleRoute() {
        const hash = location.hash || '#users';
        
        // Обновляем breadcrumbs
        if (window.breadcrumbs) {
            window.breadcrumbs.update(hash);
        }
        
        // Вызываем соответствующий обработчик
        if (this.routes[hash]) {
            await this.routes[hash]();
        } else {
        
            await this.navigate('#users');
        }
    }
}