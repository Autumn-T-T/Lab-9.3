import type { TaskItemProps, TaskStatus } from '../../types';

const TaskItem = ({ task, onStatusChange, onDelete }: TaskItemProps) => {

  const getStatusStyle = () => {
    if (task.status === 'completed') {
      return { textDecoration: 'line-through', opacity: 0.6 };
    }

    if (task.status === 'in-progress') {
      return { fontWeight: 'bold' };
    }

    return {};
  };

  const handleStatusChange = () => {
    let nextStatus: TaskStatus;

    if (task.status === 'pending') {
      nextStatus = 'in-progress';
    } else if (task.status === 'in-progress') {
      nextStatus = 'completed';
    } else {
      nextStatus = 'pending';
    }

    onStatusChange(task.id, nextStatus);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '12px', marginBottom: '10px' }}>
      <h3 style={getStatusStyle()}>{task.title}</h3>
      <p>{task.description}</p>

      <button onClick={handleStatusChange}>
        {task.status}
      </button>

      <button onClick={() => onDelete(task.id)} style={{ marginLeft: '8px' }}>
        Delete
      </button>

      <p>Priority: {task.priority}</p>
      <p>Due: {task.dueDate}</p>
    </div>
  );
};

export default TaskItem;