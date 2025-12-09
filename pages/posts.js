// Страница постов
const PostsPage = {
    async render(searchTerm = '') {
        const mockPosts = [
            {id: 1, title: "Мой первый пост", body: "Привет всем! Это мой первый пост в этом приложении.", userId: 1},
            {id: 2, title: "Второй пост", body: "Сегодня отличный день для программирования! Учим SPA.", userId: 2},
            {id: 3, title: "Про хлебные крошки", body: "Breadcrumbs - важная часть навигации в SPA.", userId: 1}
        ];
        
        const filtered = mockPosts.filter(post => 
            !searchTerm || 
            post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.body.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        let html = '<h2>📝 Посты</h2>';
        
        if (filtered.length === 0) {
            html += '<p class="empty">Посты не найдены</p>';
        } else {
            html += '<div class="grid">';
            filtered.forEach(post => {
                html += `
                    <div class="card">
                        <h3>${post.title}</h3>
                        <p>${post.body}</p>
                        <div style="margin-top: 15px;">
                            <a href="#users#posts#comments" class="btn btn-primary">
                                💬 Комментарии
                            </a>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
        }
        
        return html;
    }
};