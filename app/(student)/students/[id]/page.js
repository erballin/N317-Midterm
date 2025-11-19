"use client";
import React from "react";
import { useParams } from "next/navigation";

export default function Home() {
  const { id } = useParams();
  return (
    <main className="min-h-full light:bg-white-800 light:text-black dark:bg-gray-900 dark:text-white flex-1 p-2">
      <h1>Student Details</h1>
      <p>Student ID: {id}</p>
    </main>
  );
}
