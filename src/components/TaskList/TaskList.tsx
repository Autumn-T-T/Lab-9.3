import { useState } from 'react';
import type { TaskListProps, Task } from '../../types';
import TaskItem from '../TaskItem/TaskItem';
import TaskFilter from '../TaskFilter/TaskFilter';

const TaskList = ({ tasks, onStatusChange, onDelete }: TaskListProps) => {

  const [filters, setFilters] = useState<{
    status?: Task['status'];
    priority?: Task['priority'];
  }>({});

  const filteredTasks = tasks.filter((task) => {
    if (filters.status && task.status !== filters.status) return false;
    if (filters.priority && task.priority !== filters.priority) return false;
    return true;
  });

  return (
    <div>
      <TaskFilter
        onFilterChange={(newFilters) =>
          setFilters((prev) => ({ ...prev, ...newFilters }))
        }
      />

      {filteredTasks.length === 0 && <p>No tasks found.</p>}

      {filteredTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;