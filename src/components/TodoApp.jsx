import { useState } from "react";
import { Button, Input, Checkbox, Card, CardBody } from "@heroui/react";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  const addTodo = () => {
    if (!task.trim()) return;
    setTodos([...todos, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-5 text-center">✅ Todo App</h1>

      {/* Input and Add Button */}
      <div className="flex gap-2 mb-5">
        <Input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task..."
          className="flex-1"
        />
        <Button color="primary" onPress={addTodo}>
          Add
        </Button>
      </div>

      {/* Todo List */}
      <div className="space-y-3">
        {todos.map((todo) => (
          <Card key={todo.id} shadow="sm">
            <CardBody className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  isSelected={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span
                  className={`${
                    todo.completed ? "line-through text-gray-500" : ""
                  }`}
                >
                  {todo.text}
                </span>
              </div>
              <Button
                color="danger"
                size="sm"
                variant="light"
                onPress={() => deleteTodo(todo.id)}
              >
                Delete
              </Button>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
