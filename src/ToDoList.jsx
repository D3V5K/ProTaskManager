import { useState, useRef, useEffect } from "react";
import './ToDoList.css';

export default function ToDoList() {
    const [inputValue, setInputValue] = useState('');
    const [tasks, setTasks] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');
    const inputRef = useRef(null);
    
    // Auto-focus on input when component mounts
    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    // Handle adding a new task
    function handleAddTask() {
        if (!inputValue.trim()) {
            alert('Please enter a task!');
            return;
        }
        
        const newTask = {
            id: Date.now(), 
            name: inputValue.trim(),
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        setTasks([...tasks, newTask]);
        setInputValue('');
        inputRef.current.focus();
    }

    // Handle removing a task
    function handleRemove(id) {
         setTasks(tasks.filter(task => task.id !== id));
    }

    // Handle starting edit mode
    function handleStartEdit(task) {
        setEditingId(task.id);
        setEditText(task.name);
    }

    // Handle saving edit
    function handleSaveEdit() {
        if (!editText.trim()) {
            alert('Task cannot be empty!');
            return;
        }
        
        setTasks(tasks.map(task => 
            task.id === editingId 
                ? { ...task, name: editText.trim() }
                : task
        ));
        setEditingId(null);
        setEditText('');
    }

    // Handle canceling edit
    function handleCancelEdit() {
        setEditingId(null);
        setEditText('');
    }

    // Handle key press (Enter to add, Escape to cancel)
    function handleKeyPress(e) {
        if (e.key === 'Enter' && !editingId) {
            handleAddTask();
        } else if (e.key === 'Escape' && editingId) {
            handleCancelEdit();
        }
    }

    // Handle task completion toggle
    function handleToggleComplete(id) {
        setTasks(tasks.map(task => 
            task.id === id 
                ? { ...task, completed: !task.completed }
                : task
        ));
    }

    // Filter tasks (optional - for future enhancements)
    const activeTasks = tasks.filter(task => !task.completed);
    const completedTasks = tasks.filter(task => task.completed);

    return (
        <div className="todo-container">
            <header className="todo-header">
                <h1><span >📝</span> Task Manager</h1>
                <p className="todo-subtitle">Stay organized and productive</p>
            </header>

            <div className="input-section">
                <input
                    ref={inputRef}
                    className="todo-input"
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="What needs to be done?"
                    disabled={editingId !== null}
                />
                <button 
                    className="btn-add" 
                    onClick={handleAddTask}
                    disabled={editingId !== null}
                >
                    ➕ Add Task
                </button>
            </div>

            {/* Edit Mode */}
            {editingId && (
                <div className="edit-section">
                    <h3>✏️ Edit Task</h3>
                    <input
                        className="todo-input edit-input"
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
                        autoFocus
                    />
                    <div className="edit-buttons">
                        <button className="btn-save" onClick={handleSaveEdit}>
                            💾 Save
                        </button>
                        <button className="btn-cancel" onClick={handleCancelEdit}>
                            ❌ Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Task Statistics */}
            {tasks.length > 0 && (
                <div className="stats">
                    <div className="stat-item">
                        <span className="stat-number">{tasks.length}</span>
                        <span className="stat-label">Total Tasks</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">{activeTasks.length}</span>
                        <span className="stat-label">Active</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">{completedTasks.length}</span>
                        <span className="stat-label">Completed</span>
                    </div>
                </div>
            )}

            {/* Task List */}
            {tasks.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">📝</div>
                    <h3>No tasks yet</h3>
                    <p>Add a task above to get started!</p>
                </div>
            ) : (
                <ul className="task-list">
                    {tasks.map((task) => (
                        <li 
                            key={task.id} 
                            className={`task-item ${task.completed ? 'completed' : ''}`}
                        >
                            <div className="task-content">
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => handleToggleComplete(task.id)}
                                    className="task-checkbox"
                                />
                                <span className="task-text">{task.name}</span>
                                <span className="task-date">
                                    {new Date(task.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            <div className="task-actions">
                                {!task.completed && (
                                    <button 
                                        className="btn-edit"
                                        onClick={() => handleStartEdit(task)}
                                        disabled={editingId !== null}
                                    >
                                        ✏️ Edit
                                    </button>
                                )}
                                <button 
                                    className="btn-remove"
                                    onClick={() => handleRemove(task.id)}
                                    disabled={editingId !== null}
                                >
                                    🗑️ Remove
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            {/* Tips Section */}
            <div className="tips">
                <h4>💡 Tips:</h4>
                <ul className="tips-list">
                    <li>Press <kbd>Enter</kbd> to quickly add tasks</li>
                    <li>Click on a task to mark it as complete</li>
                    <li>Edit tasks by clicking the Edit button</li>
                </ul>
            </div>
        </div>
    );
}