// src/component/TaskItem.jsx

// This component renders ONE task row.
//Props:
// task    (string) - the text of the task to display
// onRemove (function) - called when the Remove button is clicked

function TaskItem({ task, onRemove }) {
    return (
        <div className="task-item">
            <span>{task}</span>
            <button className="btn-remove" onClick={onRemove}>
             Remove
            </button>
        </div>
    );
}

export default TaskItem;