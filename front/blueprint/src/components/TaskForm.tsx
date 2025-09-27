import React, { useState } from 'react';
import './TaskForm.css';

interface Task {
  id: number;
  name: string;
  definition_of_done: string;
  difficulty: number;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

interface TaskFormProps {
  onSubmit: (taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => void;
  onCancel: () => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    definition_of_done: '',
    difficulty: 1,
    completed: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
              type === 'number' ? parseInt(value) || 1 : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Task name is required';
    }
    
    if (formData.difficulty < 1 || formData.difficulty > 10) {
      newErrors.difficulty = 'Difficulty must be between 1 and 10';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="task-form">
      <h3 className="task-form__title">Create New Task</h3>
      
      <form onSubmit={handleSubmit} className="task-form__form">
        <div className="task-form__field">
          <label htmlFor="name" className="task-form__label">
            Task Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`task-form__input ${errors.name ? 'task-form__input--error' : ''}`}
            placeholder="Enter task name"
          />
          {errors.name && <span className="task-form__error">{errors.name}</span>}
        </div>

        <div className="task-form__field">
          <label htmlFor="definition_of_done" className="task-form__label">
            Definition of Done
          </label>
          <textarea
            id="definition_of_done"
            name="definition_of_done"
            value={formData.definition_of_done}
            onChange={handleChange}
            className="task-form__textarea"
            placeholder="Describe what needs to be done to complete this task"
            rows={4}
          />
        </div>

        <div className="task-form__field">
          <label htmlFor="difficulty" className="task-form__label">
            Difficulty (1-10) *
          </label>
          <select
            id="difficulty"
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            className={`task-form__select ${errors.difficulty ? 'task-form__select--error' : ''}`}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
          {errors.difficulty && <span className="task-form__error">{errors.difficulty}</span>}
        </div>

        <div className="task-form__field">
          <label className="task-form__checkbox-label">
            <input
              type="checkbox"
              name="completed"
              checked={formData.completed}
              onChange={handleChange}
              className="task-form__checkbox"
            />
            <span className="task-form__checkbox-text">Mark as completed</span>
          </label>
        </div>

        <div className="task-form__actions">
          <button
            type="button"
            onClick={onCancel}
            className="task-form__button task-form__button--secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="task-form__button task-form__button--primary"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};
