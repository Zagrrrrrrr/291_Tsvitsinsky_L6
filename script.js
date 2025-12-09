// =========== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ===========
const mockData = {
    users: [
        {id: 1, name: "Zagr Антон", email: "zagr@gmail.com"},
        {id: 2, name: "Денчик Денис", email: "deniska@gmail.com"}
    ],
    todos: [
        {id: 1, title: "Сделать лабу", completed: false, userId: 1},
        {id: 2, title: "Купить хлеб", completed: true, userId: 2}
    ],
    posts: [
        {id: 1, title: "Мой первый пост", body: "Привет всем! Это тестовый пост.", userId: 1},
        {id: 2, title: "Второй пост", body: "SPA - это круто!", userId: 2}
    ],
    comments: [
        {id: 1, name: "Василий", email: "vasya@mail.ru", body: "Отличный пост!", postId: 1},
        {id: 2, name: "Мария", email: "masha@mail.ru", body: "Согласен!", postId: 1}
    ]
};

// LocalStorage для добавленных данных
const STORAGE_KEY = 'spa_lab';

// =========== HASH РОУТЕР ===========
function handleHashChange() {
    const hash = window.location.hash || '#users';
    
    if (hash === '#users') {
        showUsers();
    } else if (hash === '#users#todos' || hash === '#todos') {
        showTodos();
    } else if (hash === '#users#posts' || hash === '#posts') {
        showPosts();
    } else if (hash === '#users#posts#comments' || hash === '#comments') {
        showComments();
    }
    
    // Обновляем breadcrumbs
    updateBreadcrumbs();
}

// =========== BREADCRUMBS ===========
function updateBreadcrumbs() {
    const hash = window.location.hash || '#users';
    let breadcrumbs = '';
    
    // Всегда есть Главная
    breadcrumbs += '<a href="#users">Главная</a>';
    
    // Добавляем остальные части
    if (hash.includes('#todos')) {
        breadcrumbs += ' › <a href="#users#todos">Todos</a>';
    } else if (hash.includes('#posts')) {
        breadcrumbs += ' › <a href="#users#posts">Посты</a>';
    } else if (hash.includes('#comments')) {
        breadcrumbs += ' › <a href="#users#posts">Посты</a> › <a href="#users#posts#comments">Комментарии</a>';
    }
    
    // Вставляем в HTML
    const bcContainer = document.getElementById('breadcrumbs');
    if (bcContainer) {
        bcContainer.innerHTML = breadcrumbs;
    }
}

// =========== ПОИСК С ДЕБАУНСОМ ===========
let searchTimeout;
function debounceSearch() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        const searchTerm = document.getElementById('search').value;
        // Перезагружаем текущую страницу с поиском
        handleHashChange();
    }, 300);
}

// =========== LOCALSTORAGE ФУНКЦИИ ===========
function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));
}

function loadFromStorage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        const parsed = JSON.parse(saved);
        Object.assign(mockData, parsed);
    }
}

// =========== СТРАНИЦЫ ===========
function showUsers() {
    const searchTerm = document.getElementById('search')?.value.toLowerCase() || '';
    
    // Загружаем из localStorage
    loadFromStorage();
    
    const filteredUsers = mockData.users.filter(user => 
        !searchTerm || 
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm)
    );
    
    let html = '<h2>👥 Пользователи</h2>';
    
    if (filteredUsers.length === 0) {
        html += '<p>Нет пользователей</p>';
    } else {
        filteredUsers.forEach(user => {
            html += `
                <div class="card">
                    <h3>${user.name}</h3>
                    <p>Email: ${user.email}</p>
                    <button onclick="deleteUser(${user.id})">🗑️ Удалить</button>
                    <button onclick="location.hash='#users#todos'">Todos</button>
                    <button onclick="location.hash='#users#posts'">Посты</button>
                </div>
            `;
        });
    }
    
    // Форма добавления
    html += `
        <div style="margin-top: 30px;">
            <button onclick="showAddUserForm()" class="btn-add">+ Добавить пользователя</button>
        </div>
    `;
    
    document.getElementById('content').innerHTML = html;
}

function showTodos() {
    const searchTerm = document.getElementById('search')?.value.toLowerCase() || '';
    
    const filteredTodos = mockData.todos.filter(todo => 
        !searchTerm || todo.title.toLowerCase().includes(searchTerm)
    );
    
    let html = '<h2>✅ Todos</h2>';
    
    if (filteredTodos.length === 0) {
        html += '<p>Нет задач</p>';
    } else {
        filteredTodos.forEach(todo => {
            html += `
                <div class="card">
                    <h3>${todo.title}</h3>
                    <p>Статус: ${todo.completed ? '✅ Выполнено' : '❌ Не выполнено'}</p>
                    <p>User ID: ${todo.userId}</p>
                </div>
            `;
        });
    }
    
    document.getElementById('content').innerHTML = html;
}

function showPosts() {
    const searchTerm = document.getElementById('search')?.value.toLowerCase() || '';
    
    const filteredPosts = mockData.posts.filter(post => 
        !searchTerm || 
        post.title.toLowerCase().includes(searchTerm) ||
        post.body.toLowerCase().includes(searchTerm)
    );
    
    let html = '<h2>📝 Посты</h2>';
    
    if (filteredPosts.length === 0) {
        html += '<p>Нет постов</p>';
    } else {
        filteredPosts.forEach(post => {
            html += `
                <div class="card">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                    <button onclick="location.hash='#users#posts#comments'">💬 Комментарии</button>
                </div>
            `;
        });
    }
    
    document.getElementById('content').innerHTML = html;
}

function showComments() {
    const searchTerm = document.getElementById('search')?.value.toLowerCase() || '';
    
    const filteredComments = mockData.comments.filter(comment => 
        !searchTerm || 
        comment.name.toLowerCase().includes(searchTerm) ||
        comment.body.toLowerCase().includes(searchTerm)
    );
    
    let html = '<h2>💬 Комментарии</h2>';
    
    if (filteredComments.length === 0) {
        html += '<p>Нет комментариев</p>';
    } else {
        filteredComments.forEach(comment => {
            html += `
                <div class="card">
                    <h3>${comment.name}</h3>
                    <p>Email: ${comment.email}</p>
                    <p>${comment.body}</p>
                    <p><small>Post ID: ${comment.postId}</small></p>
                </div>
            `;
        });
    }
    
    document.getElementById('content').innerHTML = html;
}

// =========== ФОРМЫ ===========
function showAddUserForm() {
    const html = `
        <div class="card">
            <h3>Добавить пользователя</h3>
            <div>
                <input type="text" id="newUserName" placeholder="Имя" style="width: 100%; margin: 10px 0; padding: 10px;">
                <input type="email" id="newUserEmail" placeholder="Email" style="width: 100%; margin: 10px 0; padding: 10px;">
            </div>
            <div>
                <button onclick="addNewUser()" style="background: #4CAF50;">Сохранить</button>
                <button onclick="location.hash='#users'" style="background: #f44336;">Отмена</button>
            </div>
        </div>
    `;
    
    document.getElementById('content').innerHTML = html + document.getElementById('content').innerHTML;
}

function addNewUser() {
    const name = document.getElementById('newUserName').value;
    const email = document.getElementById('newUserEmail').value;
    
    if (name && email) {
        const newUser = {
            id: mockData.users.length + 1,
            name: name,
            email: email
        };
        
        mockData.users.push(newUser);
        saveToStorage();
        location.hash = '#users';
    } else {
        alert('Заполните все поля!');
    }
}

function deleteUser(id) {
    if (confirm('Удалить пользователя?')) {
        mockData.users = mockData.users.filter(user => user.id !== id);
        saveToStorage();
        showUsers();
    }
}

// Старые функции для обратной совместимости
function search() {
    debounceSearch();
}

function addUser() {
    location.hash = '#users';
    setTimeout(() => showAddUserForm(), 100);
}

// =========== ИНИЦИАЛИЗАЦИЯ ===========
window.onload = function() {
    // Загружаем данные из localStorage
    loadFromStorage();
    
    // Слушаем изменения hash
    window.onhashchange = handleHashChange;
    
    // Инициализируем breadcrumbs контейнер
    const header = document.querySelector('h1');
    if (header) {
        header.insertAdjacentHTML('afterend', '<div id="breadcrumbs" style="margin: 15px 0;"></div>');
    }
    
    // Обрабатываем начальный hash
    handleHashChange();
};