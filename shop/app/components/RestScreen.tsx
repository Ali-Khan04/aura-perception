"use client";
import Button from "./Button";
import { useRest } from "./hooks/useRest";

export default function RestScreen() {
  const rest = useRest();

  return (
    <section className="mx-auto min-h-[70vh] max-w-7xl px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Arm Rest Position
        </h1>
        <p className="mt-3 text-sm text-gray-500">
          Park the robotic arm in its rest pose.
        </p>
      </div>

      <Button
        onClick={rest.moveToRest}
        disabled={rest.loading}
        className="rounded-lg bg-green-800 px-8 py-3 font-semibold text-white transition duration-200 hover:bg-green-900 hover:shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-green-800 disabled:hover:shadow-none disabled:active:scale-100"
      >
        {rest.loading ? "Sending..." : "Move Arm to Rest Position"}
      </Button>

      {rest.message && (
        <p
          className={`mt-3 text-sm ${rest.isError ? "text-red-600" : "text-green-700"}`}
        >
          {rest.message}
        </p>
      )}
    </section>
  );
}
