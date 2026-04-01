import { useState } from "react";

const TodoList = () => {
    const [todos, setTodos] = useState([
        { id: 1, task: "Learn React" },
        { id: 2, task: "Build Project" }
    ]);

    const [input, setInput] = useState("");

    const addItem = () => {
        if (!input.trim()) return;

        setTodos((prevTodos) => [
            { id: Date.now(), task: input },
            ...prevTodos
        ]);

        setInput("");
    };

    return (
        <div className="card">
            <h2>Todo List</h2>

            {/* Input */}
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter task..."
            />

            {/* Button */}
            <button className="button" onClick={addItem}>
                Add Item
            </button>

            {/* List */}
            <ul>
                {todos.map((todo, index) => (
                    <li key={todo.id}>{todo.task}</li>
                ))}
            </ul>
        </div>
    );
};

export default TodoList;