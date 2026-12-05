import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import useTodos from "./hooks/useTodos";

function App()
{
    const {
        todos,
        loading,
        error,
        addTodo,
        removeTodo,
        editTodo
    } = useTodos();

    if (loading)
    {
        return <p>Loading...</p>;
    }

    return (
        <>
            <h1>Todo App</h1>

            {error && <p>{error}</p>}

            <TodoForm onAddTodo={addTodo} />

            <TodoList
                todos={todos}
                onDeleteTodo={removeTodo}
                onUpdateTodo={editTodo}
            />
        </>
    );
}

export default App;