// Хлебные крошки
const Breadcrumbs = {
    init() {
        this.container = document.getElementById('breadcrumbs');
        this.update();
        window.addEventListener('hashchange', () => this.update());
    },
    
    update() {
        const hash = window.location.hash || '#users';
        let html = '';
        
        // Всегда начинаем с Главной
        html += '<div class="breadcrumb-item"><a href="#users">Главная</a></div>';
        
        // Разбиваем hash на части
        const parts = hash.split('#').filter(p => p);
        
        let currentPath = '';
        parts.forEach((part, index) => {
            currentPath += '#' + part;
            
            // Пропускаем первый элемент (уже есть Главная)
            if (index === 0 && part === 'users') continue;
            
            const title = this.getTitle(currentPath);
            if (title) {
                const isLast = index === parts.length - 1;
                html += '<span class="breadcrumb-separator">›</span>';
                html += `<div class="breadcrumb-item">`;
                
                if (isLast) {
                    html += `<span>${title}</span>`;
                } else {
                    html += `<a href="${currentPath}">${title}</a>`;
                }
                
                html += `</div>`;
            }
        });
        
        this.container.innerHTML = html;
    },
    
    getTitle(path) {
        const titles = {
            '#users': 'Пользователи',
            '#users#todos': 'Todos',
            '#users#posts': 'Посты',
            '#users#posts#comments': 'Комментарии'
        };
        return titles[path] || '';
    }
};