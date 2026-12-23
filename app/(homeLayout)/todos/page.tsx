"use client";

import { useState } from "react";

import { allTodos, ITodo } from "@/data";

import BredCrumbs from "@/components/BredCrumbs";
import Card from "@/components/Card";
import TodoForm from "@/components/TodoForm";

export default function TodosPage() {
  const [todos, setTodos] = useState<ITodo[]>(allTodos);

  const [editingTodo, setEditingTodo] = useState<ITodo | null>(null);

  const addTodo = (data: Pick<ITodo, "title" | "description">) => {
    const newTodo: ITodo = {
      id: allTodos.length + 1,
      ...data,
      isCompleted: false,
    };

    setTodos((prev) => [...prev, newTodo]);
  };


  const updateTodo = (
    id: number,
    payload: Pick<ITodo, "title" | "description">
  ) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, ...payload }
          : todo
      )
    );

    setEditingTodo(null);
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) =>
      prev.filter((todo) => todo.id !== id)
    );

    if (editingTodo?.id === id) {
      setEditingTodo(null);
    }
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, isCompleted: !todo.isCompleted }
          : todo
      )
    );
  };

  const handleTodoSubmit = (
    data: Pick<ITodo, "title" | "description">
  ) => {
    if (editingTodo) {
      updateTodo(editingTodo.id, data);
    } else {
      addTodo(data);
    }
  };

  return (
    <section className="space-y-8">
      <BredCrumbs items={[{ label: "All Todos" }]} />

      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          All Todos
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Create and manage your tasks in one place.
        </p>
      </div>

      <div className="space-y-4 ">
        <h2 className="text-lg text-center font-semibold text-slate-900">
          {editingTodo ? "Edit Todo" : "Create New Todo"}
        </h2>

        <TodoForm
          key={editingTodo?.id ?? "new"}
          initialTitle={editingTodo?.title ?? ""}
          initialDescription={editingTodo?.description ?? ""}
          submitLabel={editingTodo ? "Update Todo" : "Add Todo"}
          onSubmit={handleTodoSubmit}
        />

        {editingTodo && (
          <button
            onClick={() => setEditingTodo(null)}
            className="text-sm text-red-500 hover:underline"
          >
            Cancel Editing
          </button>
        )}
      </div>

      {/* TODO LIST */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Your Todos
          </h2>

          <span className="text-sm text-slate-500">
            {todos.length} Todos
          </span>
        </div>

        {todos.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
            <h3 className="font-semibold text-slate-800">
              No Todos Found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Create your first todo using the form above.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {todos.map((todo) => (
              <Card
                key={todo.id}
                todo={todo}
                onDelete={deleteTodo}
                onToggle={toggleTodo}
                onEdit={setEditingTodo}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
