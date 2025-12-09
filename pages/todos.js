// Страница Todos
const TodosPage = {
    async render(searchTerm = '') {
        // Данные из localStorage
        const localTodos = Storage.getTodos();
        
        // Твои мок-данные
        const mockTodos = [
            {id: 1, title: "Сделать лабу", completed: false, userId: 1},
            {id: 2, title: "Купить хлеб", completed: true, userId: 2},
            {id: 3, title: "Написать код", completed: false, userId: 1}
        ];
        
        const allTodos = [...localTodos, ...mockTodos];
        
        // Фильтрация
        const filtered = allTodos.filter(todo => 
            !searchTerm || 
            todo.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        let html = '<h2>✅ Todos</h2>';
        
        if (filtered.length === 0) {
            html += '<p class="empty">Todos не найдены</p>';
        } else {
            html += '<div class="grid">';
            filtered.forEach(todo => {
                html += `
                    <div class="card">
                        <h3>${todo.title}</h3>
                        <p><strong>Статус:</strong> 
                            <span style="color: ${todo.completed ? 'green' : 'red'}">
                                ${todo.completed ? '✅ Выполнено' : '❌ Не выполнено'}
                            </span>
                        </p>
                        <p><strong>User ID:</strong> ${todo.userId}</p>
                    </div>
                `;
            });
            html += '</div>';
        }
        
        // Кнопка добавления
        html += `
            <div style="margin-top: 30px;">
                <button onclick="showAddTodoForm()" class="btn btn-success">
                    + Добавить задачу
                </button>
            </div>
        `;
        
        return html;
    }
};

window.showAddTodoForm = function() {
    const html = `
        <div class="user-form">
            <h3>Добавить задачу</h3>
            <form onsubmit="event.preventDefault(); addNewTodo();">
                <div class="form-group">
                    <label>Название:</label>
                    <input type="text" id="newTodoTitle" required>
                </div>
                <div class="form-group">
                    <label>User ID:</label>
                    <input type="number" id="newTodoUserId" value="1">
                </div>
                <div class="form-actions">
                    <button type="button" onclick="location.hash='#users#todos'" class="btn">Отмена</button>
                    <button type="submit" class="btn btn-success">Добавить</button>
                </div>
            </form>
        </div>
    `;
    document.getElementById('content').innerHTML = html;
};

window.addNewTodo = function() {
    const title = document.getElementById('newTodoTitle').value;
    const userId = parseInt(document.getElementById('newTodoUserId').value);
    
    if (title) {
        Storage.addTodo({ title, userId });
        location.hash = '#users#todos';
    }
};