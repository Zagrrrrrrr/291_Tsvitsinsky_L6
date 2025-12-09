// Страница пользователей
const UsersPage = {
    async render(searchTerm = '') {
        // Берем данные из localStorage
        const localUsers = Storage.getUsers();
        
        // Твои мок-данные
        const mockUsers = [
            {id: 1, name: "Zagr Антон", email: "zagr@gmail.com", username: "zagr"},
            {id: 2, name: "Денчик Денис", email: "deniska@gmail.com", username: "denchik"}
        ];
        
        // Объединяем
        const allUsers = [...localUsers, ...mockUsers];
        
        // Фильтруем по поиску
        const filtered = allUsers.filter(user => 
            !searchTerm || 
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        // Рендерим
        let html = '<h2>👥 Пользователи</h2>';
        
        if (filtered.length === 0) {
            html += '<p class="empty">Пользователи не найдены</p>';
        } else {
            html += '<div class="grid">';
            filtered.forEach(user => {
                html += `
                    <div class="card">
                        <h3>${user.name}</h3>
                        <p><strong>Email:</strong> ${user.email}</p>
                        <p><strong>Username:</strong> ${user.username || '—'}</p>
                        <div class="form-actions">
                            <a href="#users#todos" class="btn btn-primary">Todos</a>
                            <a href="#users#posts" class="btn btn-primary">Посты</a>
                            ${user.local ? 
                                `<button onclick="deleteUser('${user.id}')" class="btn btn-danger">🗑️ Удалить</button>` : 
                                ''
                            }
                        </div>
                    </div>
                `;
            });
            html += '</div>';
        }
        
        return html;
    }
};

// Глобальные функции для кнопок
window.showAddUserForm = function() {
    const html = `
        <div class="user-form">
            <h3>Добавить пользователя</h3>
            <form onsubmit="event.preventDefault(); addNewUser();">
                <div class="form-group">
                    <label>Имя:</label>
                    <input type="text" id="newUserName" required>
                </div>
                <div class="form-group">
                    <label>Email:</label>
                    <input type="email" id="newUserEmail" required>
                </div>
                <div class="form-group">
                    <label>Username:</label>
                    <input type="text" id="newUserUsername">
                </div>
                <div class="form-actions">
                    <button type="button" onclick="location.hash='#users'" class="btn">Отмена</button>
                    <button type="submit" class="btn btn-success">Добавить</button>
                </div>
            </form>
        </div>
    `;
    document.getElementById('content').innerHTML = html;
};

window.addNewUser = function() {
    const name = document.getElementById('newUserName').value;
    const email = document.getElementById('newUserEmail').value;
    const username = document.getElementById('newUserUsername').value;
    
    if (name && email) {
        Storage.addUser({ name, email, username });
        location.hash = '#users';
    }
};

window.deleteUser = function(userId) {
    if (confirm('Удалить пользователя?')) {
        Storage.deleteUser(userId);
        location.hash = '#users';
    }
};