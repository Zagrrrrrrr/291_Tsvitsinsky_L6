// Хранилище для пользователей и todos
const Storage = {
    KEY: 'spa_lab_data',
    
    init() {
        if (!localStorage.getItem(this.KEY)) {
            this.save({
                users: [],
                todos: []
            });
        }
    },
    
    save(data) {
        localStorage.setItem(this.KEY, JSON.stringify(data));
    },
    
    load() {
        return JSON.parse(localStorage.getItem(this.KEY)) || { users: [], todos: [] };
    },
    
    addUser(user) {
        const data = this.load();
        const newUser = {
            id: 'local_' + Date.now(),
            ...user,
            local: true
        };
        data.users.push(newUser);
        this.save(data);
        return newUser;
    },
    
    deleteUser(userId) {
        const data = this.load();
        data.users = data.users.filter(u => u.id !== userId);
        this.save(data);
    },
    
    addTodo(todo) {
        const data = this.load();
        data.todos.push({
            id: Date.now(),
            ...todo,
            completed: false
        });
        this.save(data);
    },
    
    getUsers() {
        return this.load().users;
    },
    
    getTodos() {
        return this.load().todos;
    }
};