// Страница комментариев
const CommentsPage = {
    async render(searchTerm = '') {
        const mockComments = [
            {id: 1, name: "Василий", email: "vasya@mail.ru", body: "Отличный пост! Спасибо за информацию.", postId: 1},
            {id: 2, name: "Мария", email: "masha@mail.ru", body: "Интересные мысли, полностью согласен.", postId: 1},
            {id: 3, name: "Алексей", email: "alex@mail.ru", body: "Можно подробнее про роутинг?", postId: 2},
            {id: 4, name: "Денис", email: "den@mail.ru", body: "SPA - это будущее веб-разработки!", postId: 3}
        ];
        
        const filtered = mockComments.filter(comment => 
            !searchTerm || 
            comment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            comment.body.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        let html = '<h2>💬 Комментарии</h2>';
        
        if (filtered.length === 0) {
            html += '<p class="empty">Комментарии не найдены</p>';
        } else {
            html += '<div class="grid">';
            filtered.forEach(comment => {
                html += `
                    <div class="card">
                        <h3>${comment.name}</h3>
                        <p><strong>Email:</strong> ${comment.email}</p>
                        <p>${comment.body}</p>
                        <p><small>Post ID: ${comment.postId}</small></p>
                    </div>
                `;
            });
            html += '</div>';
        }
        
        return html;
    }
};