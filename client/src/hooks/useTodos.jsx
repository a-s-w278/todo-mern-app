import {useEffect, useState} from "react";
import {
    getTodos,
    createTodo,
    updateTodo,
    deleteTodo
} from "../api/todoApi.js";

function useTodos()
{
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() =>
    {
        const loadTodos = async () =>
        {
            try
            {
                const data = await getTodos();

                setTodos(data);
            }
            catch(error)
            {
                setError(error.message);
            }
            finally
            {
                setLoading(false);
            }
        };

        loadTodos();
    }, []);

    const addTodo = async (text) =>
    {
        try
        {
            const newTodo = await createTodo(text);

            setTodos((currentTodos) => [
                ...currentTodos,
                newTodo
            ]);
        }
        catch(error)
        {
            setError(error.message);
        }
    };

    const removeTodo = async (id) =>
    {
        try
        {
            await deleteTodo(id);

            setTodos((currentTodos) =>
                currentTodos.filter((todo) => todo._id !== id)
            );
        }
        catch(error)
        {
            setError(error.message);
        }
    };

    const editTodo = async (id, text) =>
    {
        try
        {
            const updatedTodo = await updateTodo(id, text);

            setTodos((currentTodos) =>
                currentTodos.map((todo) =>
                    todo._id === id ? updatedTodo : todo
                )
            );
        }
        catch(error)
        {
            setError(error.message);
        }
    };

    return {
        todos,
        loading,
        error,
        addTodo,
        removeTodo,
        editTodo
    };
}

export default useTodos;