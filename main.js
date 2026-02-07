let todos = [];
        let currentFilter = 'all';

        // Load todos from localStorage
        window.onload = function() {
            const saved = localStorage.getItem('todos');
            if (saved) {
                todos = JSON.parse(saved);
                renderTodos();
            }
            
            // Set today's date as default
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('dateInput').value = today;
            
            // Set current time as default
            const now = new Date();
            const currentTime = now.getHours().toString().padStart(2, '0') + ':' + 
                               now.getMinutes().toString().padStart(2, '0');
            document.getElementById('timeInput').value = currentTime;
        };

        // Save to localStorage
        function saveTodos() {
            localStorage.setItem('todos', JSON.stringify(todos));
        }

        // Add todo
        function addTodo() {
            const input = document.getElementById('todoInput');
            const dateInput = document.getElementById('dateInput');
            const timeInput = document.getElementById('timeInput');
            const task = input.value.trim();
            const date = dateInput.value;
            const time = timeInput.value;

            if (task === '') {
                alert('Tolong masukan tugas!');
                return;
            }

            if (date === '') {
                alert('Tolong masukan tanggal!');
                return;
            }

            if (time === '') {
                alert('Tolong pilih jam!');
                return;
            }

            const todo = {
                id: Date.now(),
                task: task,
                date: date,
                time: time,
                completed: false
            };

            todos.unshift(todo);
            saveTodos();
            renderTodos();

            input.value = '';
            input.focus();
        }

        // Delete todo
        function deleteTodo(id) {
            if (confirm('Apakah kamu ingin menghapus tugas ini?')) {
                todos = todos.filter(todo => todo.id !== id);
                saveTodos();
                renderTodos();
            }
        }

        // Toggle complete
        function toggleComplete(id) {
            const todo = todos.find(todo => todo.id === id);
            if (todo) {
                todo.completed = !todo.completed;
                saveTodos();
                renderTodos();
            }
        }

        // Delete all
        function deleteAll() {
            if (todos.length === 0) {
                alert('Tidak ada tugas untuk di hapus!');
                return;
            }

            if (confirm('Apakah kamu ingin menghapus semua tugas?')) {
                todos = [];
                saveTodos();
                renderTodos();
            }
        }

        // Filter todos
        function filterTodos(filter) {
            currentFilter = filter;

            // Update active button
            const buttons = document.querySelectorAll('.btn-filter');
            buttons.forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');

            renderTodos();
        }

        // Format date
        function formatDate(dateString) {
            const options = { day: '2-digit', month: 'short', year: 'numeric' };
            return new Date(dateString).toLocaleDateString('en-GB', options);
        }

        // Format time
        function formatTime(timeString) {
            if (!timeString) return '-';
            const [hours, minutes] = timeString.split(':');
            const hour = parseInt(hours);
            const ampm = hour >= 12 ? 'PM' : 'AM';
            const displayHour = hour % 12 || 12;
            return `${displayHour}:${minutes} ${ampm}`;
        }

        // Render todos
        function renderTodos() {
            const container = document.getElementById('todoContainer');
            
            let filteredTodos = todos;
            if (currentFilter === 'pending') {
                filteredTodos = todos.filter(todo => !todo.completed);
            } else if (currentFilter === 'completed') {
                filteredTodos = todos.filter(todo => todo.completed);
            }

            if (filteredTodos.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">📝</div>
                        <div class="empty-state-text">No task found</div>
                    </div>
                `;
                return;
            }

            container.innerHTML = filteredTodos.map(todo => `
                <div class="todo-item">
                    <div class="todo-task ${todo.completed ? 'completed' : ''}">
                        ${todo.task}
                    </div>
                    <div class="todo-date">
                        ${formatDate(todo.date)}
                    </div>
                    <div class="todo-date">
                        ${formatTime(todo.time)}
                    </div>
                    <div>
                        <span class="todo-status ${todo.completed ? 'status-completed' : 'status-pending'}">
                            ${todo.completed ? 'Completed' : 'Pending'}
                        </span>
                    </div>
                    <div class="todo-actions">
                        <button class="btn-action btn-complete" onclick="toggleComplete(${todo.id})" title="${todo.completed ? 'Mark as pending' : 'Mark as complete'}">
                            ${todo.completed ? '↩' : '✓'}
                        </button>
                        <button class="btn-action btn-delete" onclick="deleteTodo(${todo.id})" title="Delete task">
                            ×
                        </button>
                    </div>
                </div>
            `).join('');
        }

        // Allow Enter key to add todo
        document.getElementById('todoInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTodo();
            }
        });