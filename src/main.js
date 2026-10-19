let tasks = loadTasks();
let currentFilter = loadFilter();

// --- 2. DOM REFERENCES ---
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const prioritySelect = document.getElementById('priority-select');
const taskList = document.getElementById('task-list');
const taskCounter = document.getElementById('task-counter');
const clearCompletedBtn = document.getElementById('clear-completed');
const filterBtns = document.querySelectorAll('.filter-btn');
const errorBanner = document.getElementById('error-banner');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const emptyState = document.getElementById('empty-state');

// --- 3. PERSISTENCE HELPERS (localStorage) ---
/** Save current tasks array and active filter to localStorage */
function persistState() {
  localStorage.setItem('studyplan_tasks', JSON.stringify(tasks));
  localStorage.setItem('studyplan_filter', currentFilter);
}

/** Load stored tasks from localStorage or fall back to default template items */
function loadTasks() {
  const data = localStorage.getItem('studyplan_tasks');
  return data ? JSON.parse(data) : [
    { id: 1727600000000, text: "Review Tailwind CSS v4 documentation", done: true, priority: "High" },
    { id: 1727600000001, text: "Build and deploy interactive To-Do list app", done: false, priority: "High" }
  ];
}

/** Load stored active filter state */
function loadFilter() {
  return localStorage.getItem('studyplan_filter') || 'all';
}

// --- 4. PURE VALIDATION HELPERS ---
/** Validate user text input (pure helper function) */
function validateTaskInput(text) {
  const trimmed = text.trim();
  if (trimmed === '') {
    return "Task description cannot be empty.";
  }
  if (trimmed.length > 100) {
    return "Task description cannot exceed 100 characters.";
  }
  return null;
}

/** Toggle and display error messages in the UI error banner */
function showError(message) {
  if (!message) {
    errorBanner.textContent = '';
    errorBanner.classList.add('hidden');
  } else {
    errorBanner.textContent = message;
    errorBanner.classList.remove('hidden');
  }
}

/** Return tasks filtered based on the current filter selection */
function getVisibleTasks() {
  return tasks.filter(task => {
    if (currentFilter === 'active') return !task.done;
    if (currentFilter === 'completed') return task.done;
    return true;
  });
}

// --- 5. STATE MUTATION FUNCTIONS ---
/** Add a new task to the state array */
function addTask(text, priority) {
  const newTask = {
    id: Date.now(),
    text: text.trim(),
    done: false,
    priority: priority
  };
  tasks.unshift(newTask);
  persistState();
  render();
}

/** Toggle task completion status by unique identifier */
function toggleTask(id) {
  tasks = tasks.map(task => 
    task.id === id ? { ...task, done: !task.done } : task
  );
  persistState();
  render();
}

/** Delete a task by ID with browser confirmation dialog */
function deleteTask(id) {
  const taskToDelete = tasks.find(t => t.id === id);
  if (!taskToDelete) return;

  const confirmed = window.confirm(`Are you sure you want to delete "${taskToDelete.text}"?`);
  if (confirmed) {
    tasks = tasks.filter(task => task.id !== id);
    persistState();
    render();
  }
}

/** Update existing task text in place */
function updateTaskText(id, newText) {
  const error = validateTaskInput(newText);
  if (error) {
    alert(error);
    return;
  }
  tasks = tasks.map(task => 
    task.id === id ? { ...task, text: newText.trim() } : task
  );
  persistState();
  render();
}

/** Remove all completed tasks from state */
function clearCompletedTasks() {
  tasks = tasks.filter(task => !task.done);
  persistState();
  render();
}

// --- 6. RENDER ENGINE (State -> UI) ---
/** Main render loop drawing the complete page interface from current state */
function render() {
  taskList.innerHTML = '';
  const visibleTasks = getVisibleTasks();

  if (visibleTasks.length === 0) {
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
    visibleTasks.forEach(task => {
      const li = document.createElement('li');
      li.className = `flex items-center justify-between p-4 transition hover:bg-slate-50 ${task.done ? 'bg-slate-50/60' : 'bg-white'}`;
      li.dataset.id = task.id;

      let priorityColor = 'bg-blue-100 text-blue-700';
      if (task.priority === 'High') priorityColor = 'bg-red-100 text-red-700';
      if (task.priority === 'Medium') priorityColor = 'bg-amber-100 text-amber-700';

      li.innerHTML = `
        <div class="flex items-center gap-3 grow min-w-0 mr-3">
          <input type="checkbox" ${task.done ? 'checked' : ''} aria-label="Mark task as complete"
            class="toggle-checkbox h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-400 cursor-pointer">
          <span class="task-text text-sm truncate ${task.done ? 'line-through text-slate-400' : 'text-slate-700'}">${escapeHTML(task.text)}</span>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${priorityColor}">${task.priority}</span>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button type="button" aria-label="Edit task" class="edit-btn p-1 text-slate-400 hover:text-indigo-600 transition">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
          </button>
          <button type="button" aria-label="Delete task" class="delete-btn p-1 text-slate-400 hover:text-red-600 transition">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>
      `;
      taskList.appendChild(li);
    });
  }

  const activeCount = tasks.filter(t => !t.done).length;
  taskCounter.textContent = `${activeCount} task${activeCount === 1 ? '' : 's'} left`;

  filterBtns.forEach(btn => {
    if (btn.dataset.filter === currentFilter) {
      btn.className = "filter-btn px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white transition";
      btn.setAttribute('aria-selected', 'true');
    } else {
      btn.className = "filter-btn px-3 py-1.5 text-xs font-semibold rounded-lg text-slate-600 hover:bg-slate-100 transition";
      btn.setAttribute('aria-selected', 'false');
    }
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.done).length;
  const percent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${percent}%`;
}

/** Secure helper to prevent XSS script injection using textContent */
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// --- 7. EVENT LISTENERS ---
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const error = validateTaskInput(taskInput.value);
  if (error) {
    showError(error);
    return;
  }
  showError(null);
  addTask(taskInput.value, prioritySelect.value);
  taskInput.value = '';
  prioritySelect.value = 'Medium';
  taskInput.focus();
});

taskInput.addEventListener('input', () => {
  if (errorBanner.textContent) showError(null);
});

taskList.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  const id = Number(li.dataset.id);

  if (e.target.classList.contains('toggle-checkbox')) {
    toggleTask(id);
  }

  if (e.target.closest('.delete-btn')) {
    deleteTask(id);
  }

  if (e.target.closest('.edit-btn')) {
    const taskObj = tasks.find(t => t.id === id);
    const textSpan = li.querySelector('.task-text');
    
    const inputEdit = document.createElement('input');
    inputEdit.type = 'text';
    inputEdit.value = taskObj.text;
    inputEdit.className = "input-field text-sm grow mr-2 py-1 px-2";
    
    textSpan.replaceWith(inputEdit);
    inputEdit.focus();

    const saveEdit = () => {
      updateTaskText(id, inputEdit.value);
    };

    inputEdit.addEventListener('blur', saveEdit);
    inputEdit.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        saveEdit();
      } else if (ev.key === 'Escape') {
        render();
      }
    });
  }
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    persistState();
    render();
  });
});

clearCompletedBtn.addEventListener('click', () => {
  if (tasks.some(t => t.done)) {
    clearCompletedTasks();
  }
});

render();