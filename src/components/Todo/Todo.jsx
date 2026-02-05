import { useState } from "react";
import styles from "./Todo.module.css";

const Todo = () => {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTodo) {
      setTodos([...todos, { text: newTodo, completed: false }]);
      setNewTodo("");
    }
  };

  const handleDelete = (index) => {
    const totalNewTodos = [...todos];
    totalNewTodos[index].completed = !totalNewTodos[index].completed;
    setTodos(totalNewTodos);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>📝 TODO App</h1>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Add new Todo"
          className={styles.input}
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          required
          minLength={3}
        />
        <button type="submit" className={styles.button}>
          Add Todo
        </button>
      </form>

      <ul className={styles.list}>
        {todos.map((todo, index) => (
          <li key={index} className={styles.listItem}>
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() => handleDelete(index)}
              className={styles.deleteButton}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
