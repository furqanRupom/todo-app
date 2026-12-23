"use client";

import Link from "next/link";
import { ITodo } from "@/data";

interface CardProps {
  todo: ITodo;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  onEdit: (todo: ITodo) => void;
}

export default function Card({
  todo,
  onDelete,
  onToggle,
  onEdit,
}: CardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-3 flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs ${
            todo.isCompleted
              ? "bg-green-100 text-green-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {todo.isCompleted ? "Completed" : "Pending"}
        </span>

        <span className="text-xs text-slate-400">
          #{todo.id}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-slate-900">
        {todo.title}
      </h3>

      <p className="my-3 text-sm text-slate-500">
        {todo.description}
      </p>

      <div className="flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-sm">
        <Link
          href={`/todos/${todo.id}`}
          className="font-medium text-slate-900 hover:underline"
        >
          View
        </Link>

        <button
          onClick={() => onEdit(todo)}
          className="text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          Edit
        </button>

        <button
          onClick={() => onToggle(todo.id)}
          className="text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          Toggle Status
        </button>

        <button
          onClick={() => onDelete(todo.id)}
          className="ml-auto text-red-500 hover:text-red-700 cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
