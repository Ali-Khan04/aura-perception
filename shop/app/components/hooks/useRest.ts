"use client";
import { useState } from "react";

export function useRest() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function moveToRest() {
    if (loading) return;

    try {
      setLoading(true);
      setMessage("");
      setIsError(false);

      const response = await fetch("/api/rest", {
        method: "POST",
        cache: "no-store",
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Unable to move the arm to rest.");
      }

      setMessage("Rest command sent. The arm is moving to the rest position.");
    } catch (error) {
      setIsError(true);
      setMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setLoading(false);
    }
  }

  return { loading, message, isError, moveToRest };
}
