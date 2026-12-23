

"use client";

import Link from "next/link";
import { useState } from "react";
import { allTodos } from "@/data";

export default function HomePage() {
  const [todos] = useState(allTodos);

  const completedTodos = todos.filter(
    (todo) => todo.isCompleted
  ).length;

  const pendingTodos = todos.filter(
    (todo) => !todo.isCompleted
  ).length;

  return (
    <section className="flex min-h-screen flex-col justify-center space-y-16 py-12">
      {/* Hero Section */}
      <div className="mx-auto max-w-3xl space-y-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          Organize Your Todos.
          <span className="block text-slate-500">
            Get Things Done.
          </span>
        </h1>

        <p className="mx-auto max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
          Create, manage, and track your todos in one place.
          Stay organized and keep your day productive.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-3">
          <Link
            href="/todos"
            className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            Manage Todos
          </Link>

          <Link
            href="/todos"
            className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            View All Todos
          </Link>
        </div>
      </div>

      {/* Todo Statistics */}
      <div className="mx-auto w-full max-w-4xl">
        <h2 className="mb-5 text-center text-lg font-semibold text-slate-900">
          Your Todo Overview
        </h2>

        <div className="grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Total Todos</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {todos.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Completed</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {completedTodos}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Pending</p>
            <h2 className="mt-2 text-3xl font-bold text-amber-600">
              {pendingTodos}
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
