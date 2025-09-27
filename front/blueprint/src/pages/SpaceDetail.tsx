import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { TaskForm } from '../components/TaskForm';
import { TaskItem } from '../components/TaskItem';
import './SpaceDetail.css';

interface Space {
  id: number;
  name: string;
  completion_percentage: number;
}

interface Task {
  id: number;
  name: string;
  definition_of_done: string;
  difficulty: number;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export const SpaceDetail: React.FC = () => {
  const { spaceId } = useParams<{ spaceId: string }>();
  const navigate = useNavigate();
  const [space, setSpace] = useState<Space | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showTaskForm, setShowTaskForm] = useState(false);

  useEffect(() => {
    if (spaceId) {
      fetchSpaceData();
    }
  }, [spaceId]);

  const fetchSpaceData = async () => {
    try {
      setLoading(true);
      const [spaceResponse, tasksResponse] = await Promise.all([
        api.get<Space>(`/spaces/${spaceId}/`),
        api.get<Task[]>(`/spaces/${spaceId}/tasks/`)
      ]);
      
      setSpace(spaceResponse.data);
      setTasks(tasksResponse.data);
    } catch (error) {
      console.error('Error fetching space data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const response = await api.post<Task>(`/spaces/${spaceId}/tasks/`, taskData);
      setTasks(prev => [...prev, response.data]);
      setShowTaskForm(false);
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const handleTaskUpdate = async (taskId: number, updates: Partial<Task>) => {
    try {
      const response = await api.patch<Task>(`/spaces/${spaceId}/tasks/${taskId}/`, updates);
      setTasks(prev => prev.map(task => task.id === taskId ? response.data : task));
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleTaskDelete = async (taskId: number) => {
    try {
      await api.delete(`/spaces/${spaceId}/tasks/${taskId}/`);
      setTasks(prev => prev.filter(task => task.id !== taskId));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  if (loading) {
    return (
      <div className="space-detail">
        <div className="space-detail__loading">Loading...</div>
      </div>
    );
  }

  if (!space) {
    return (
      <div className="space-detail">
        <div className="space-detail__error">Space not found</div>
      </div>
    );
  }

  return (
    <div className="space-detail">
      <div className="space-detail__header">
        <button 
          className="space-detail__back-button"
          onClick={() => navigate('/')}
        >
          ← Back
        </button>
        <h1 className="space-detail__title">{space.name}</h1>
        <div className="space-detail__progress">
          <div className="space-detail__progress-bar">
            <div 
              className="space-detail__progress-fill"
              style={{ width: `${space.completion_percentage}%` }}
            />
          </div>
          <span className="space-detail__progress-text">
            {space.completion_percentage}%
          </span>
        </div>
        <button 
          className="space-detail__create-button"
          onClick={() => setShowTaskForm(true)}
        >
          Create Task
        </button>
      </div>

      {showTaskForm && (
        <div className="space-detail__form-overlay">
          <div className="space-detail__form-container">
            <TaskForm
              onSubmit={handleCreateTask}
              onCancel={() => setShowTaskForm(false)}
            />
          </div>
        </div>
      )}

      <div className="space-detail__tasks">
        <h2 className="space-detail__tasks-title">Tasks</h2>
        {tasks.length === 0 ? (
          <div className="space-detail__empty">No tasks yet</div>
        ) : (
          <div className="space-detail__tasks-list">
            {tasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onUpdate={handleTaskUpdate}
                onDelete={handleTaskDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
