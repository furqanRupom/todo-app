"use client";

import { useState, FormEvent } from "react";

interface TodoFormProps {
  initialTitle?: string;
  initialDescription?: string;
  submitLabel?: string;
  onSubmit: (data: {
    title: string;
    description: string;
  }) => void;
}

export default function TodoForm({
  initialTitle = "",
  initialDescription = "",
  submitLabel = "Add Todo",
  onSubmit,
}: TodoFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();


    onSubmit({
      title: title.trim(),
      description: description.trim(),
    });

    setTitle("");
    setDescription("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 mx-auto"
    >
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Todo Title
        </label>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter todo title"
          required
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-slate-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Description
        </label>

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter todo description"
          rows={4}
          required
          className="w-full resize-none rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-slate-500"
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-slate-900 px-5  cursor-pointer py-2.5 text-sm font-medium text-white hover:bg-slate-700"
      >
        {submitLabel}
      </button>
    </form>
  );
}
