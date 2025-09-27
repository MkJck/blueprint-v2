import React, { useState } from 'react';
import './TaskItem.css';

interface Task {
  id: number;
  name: string;
  definition_of_done: string;
  difficulty: number;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

interface TaskItemProps {
  task: Task;
  onUpdate: (taskId: number, updates: Partial<Task>) => void;
  onDelete: (taskId: number) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: task.name,
    definition_of_done: task.definition_of_done,
    difficulty: task.difficulty
  });

  const handleToggleComplete = () => {
    onUpdate(task.id, { completed: !task.completed });
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditData({
      name: task.name,
      definition_of_done: task.definition_of_done,
      difficulty: task.difficulty
    });
  };

  const handleSave = () => {
    onUpdate(task.id, editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      name: task.name,
      definition_of_done: task.definition_of_done,
      difficulty: task.difficulty
    });
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 3) return '#28a745';
    if (difficulty <= 6) return '#ffc107';
    if (difficulty <= 8) return '#fd7e14';
    return '#dc3545';
  };

  const getDifficultyText = (difficulty: number) => {
    if (difficulty <= 3) return 'Easy';
    if (difficulty <= 6) return 'Medium';
    if (difficulty <= 8) return 'Hard';
    return 'Very Hard';
  };

  return (
    <div className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
      <div className="task-item__header">
        <div className="task-item__main-info">
          <div className="task-item__checkbox-container">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggleComplete}
              className="task-item__checkbox"
            />
          </div>
          
          {isEditing ? (
            <div className="task-item__edit-form">
              <input
                type="text"
                value={editData.name}
                onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                className="task-item__edit-input"
                autoFocus
              />
            </div>
          ) : (
            <h3 className="task-item__name">{task.name}</h3>
          )}
        </div>

        <div className="task-item__difficulty">
          <span 
            className="task-item__difficulty-badge"
            style={{ backgroundColor: getDifficultyColor(task.difficulty) }}
          >
            {isEditing ? (
              <select
                value={editData.difficulty}
                onChange={(e) => setEditData(prev => ({ ...prev, difficulty: parseInt(e.target.value) }))}
                className="task-item__difficulty-select"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            ) : (
              `${task.difficulty} - ${getDifficultyText(task.difficulty)}`
            )}
          </span>
        </div>
      </div>

      {task.definition_of_done && (
        <div className="task-item__description">
          {isEditing ? (
            <textarea
              value={editData.definition_of_done}
              onChange={(e) => setEditData(prev => ({ ...prev, definition_of_done: e.target.value }))}
              className="task-item__edit-textarea"
              rows={3}
            />
          ) : (
            <p>{task.definition_of_done}</p>
          )}
        </div>
      )}

      <div className="task-item__actions">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="task-item__button task-item__button--save"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="task-item__button task-item__button--cancel"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={handleEdit}
              className="task-item__button task-item__button--edit"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="task-item__button task-item__button--delete"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};
