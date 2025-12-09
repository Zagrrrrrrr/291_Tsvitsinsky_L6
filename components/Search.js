import { debounce } from '../utils/debounce.js';

export class Search {
    constructor() {
        this.container = document.querySelector('.search-container');
        this.searchTerm = '';
        this.init();
    }
    
    init() {
        this.container.innerHTML = `
            <div class="search-box">
                <input type="text" id="search-input" placeholder="Поиск...">
                <button id="search-btn">
                    <i class="fas fa-search"></i> Поиск
                </button>
                <button id="clear-search" class="btn btn-danger">
                    <i class="fas fa-times"></i> Очистить
                </button>
            </div>
        `;
        
        const input = document.getElementById('search-input');
        const clearBtn = document.getElementById('clear-search');
        
        // Дебаунс для поиска
        input.addEventListener('input', debounce((e) => {
            this.searchTerm = e.target.value;
            this.triggerSearch();
        }, 300));
        
        clearBtn.addEventListener('click', () => {
            input.value = '';
            this.searchTerm = '';
            this.triggerSearch();
        });
    }
    
    triggerSearch() {
        // Отправляем событие с текущим поисковым запросом
        document.dispatchEvent(new CustomEvent('search', {
            detail: { searchTerm: this.searchTerm }
        }));
    }
    
    getSearchTerm() {
        return this.searchTerm;
    }
}