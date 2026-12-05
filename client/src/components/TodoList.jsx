import {useState} from "react";

function TodoList({todos, onDeleteTodo, onUpdateTodo})
{
    const [editingId, setEditingId] = useState(null);
    const [text, setText] = useState("");

    const startEdit = (todo) =>
    {
        setEditingId(todo._id);
        setText(todo.text);
    };

    const saveEdit = async (id) =>
    {
        if (text.trim() === "")
        {
            return;
        }

        await onUpdateTodo(id, text);

        setEditingId(null);
    };

    return (
        <ul>
            {todos.map((todo) => (
                <li key={todo._id}>
                    {editingId === todo._id ? (
                        <>
                            <input
                                type="text"
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                            />

                            <button onClick={() => saveEdit(todo._id)}>
                                Save
                            </button>
                        </>
                    ) : (
                        <>
                            {todo.text}

                            <button onClick={() => startEdit(todo)}>
                                Edit
                            </button>

                            <button onClick={() => onDeleteTodo(todo._id)}>
                                Delete
                            </button>
                        </>
                    )}
                </li>
            ))}
        </ul>
    );
}

export default TodoList;