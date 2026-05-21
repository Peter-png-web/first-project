// src/components/TaskInput.jsx

import { useState } from "react";

// This component owns the input field's local state.
// Props:
//  onAdd (function) - called with the new task text when the user submits

function TaskInput({ onAdd }) {
    const [inputValue, setIputValue] = useState('');

    function handleAdd() {
        const trimmed = inputValue.trim();
        if (trimmed === '') return;  // Do not add empty tasks

        onAdd(trimmed);              // Tell the parent about the new task
        setIputValue('');            // clear the input field
    }

    function handlekeyDown(event) {
        if (event.key === 'Enter') {
            handleAdd();
        }
    }

    return (
        <div className="input-area">
            <input type="text" 
            placeholder="Add a new task...."
            value={inputValue}
            onChange={(e) => setIputValue(e.target.value)}
            onKeyDown={handlekeyDown}
            />
            <button className="btn-add" onClick={handleAdd}>Add Task</button>
        </div>
    );
}

export default TaskInput;