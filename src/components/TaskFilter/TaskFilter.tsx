import type { TaskFilterProps, TaskStatus } from '../../types';

const TaskFilter = ({ onFilterChange }: TaskFilterProps) => {

  const handleStatusChange = (value: string) => {
    onFilterChange({
      status: value ? (value as TaskStatus) : undefined
    });
  };

  const handlePriorityChange = (value: string) => {
    onFilterChange({
      priority: value ? (value as 'low' | 'medium' | 'high') : undefined
    });
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <label>Status: </label>
      <select onChange={(e) => handleStatusChange(e.target.value)}>
        <option value="">All Statuses</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <label style={{ marginLeft: '15px' }}>Priority: </label>
      <select onChange={(e) => handlePriorityChange(e.target.value)}>
        <option value="">All Priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </div>
  );
};

export default TaskFilter;