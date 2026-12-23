import Link from "next/link";
import { allTodos } from "@/data";
import BredCrumbs from "@/components/BredCrumbs";

interface TodoDetailsProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function TodoDetailsPage({
  params,
}: TodoDetailsProps) {
  const { id } = await params;

  const todo = allTodos.find(
    (item) => item.id === Number(id)
  );

  if (!todo) {
    return (
      <div className="py-20 my-12 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Todo Not Found
        </h1>

        <Link
          href="/todos"
          className="mt-5 inline-block text-sm text-slate-900 underline"
        >
          Back to Todos
        </Link>
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <BredCrumbs
        items={[
          { label: "All Todos", href: "/todos" },
          { label: "Todo Details" },
        ]}
      />

      <div className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6">
        <span className="text-sm text-slate-400">
          Todo #{todo.id}
        </span>

        <h1 className="mt-3 text-2xl font-bold text-slate-900">
          {todo.title}
        </h1>

        <p className="mt-4 text-slate-500">
          {todo.description}
        </p>

        <p className="mt-5 text-sm">
          Status: {todo.isCompleted ? "Completed" : "Pending"}
        </p>

        <Link
          href="/todos"
          className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm text-white"
        >
          Back to Todos
        </Link>
      </div>
    </section>
  );
}
