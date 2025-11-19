"use client";
import { useState } from "react";

export default function Home() {
  const facultyList = ["Dr. Warren", "Dr. Lee", "Dr. Miles"];
  const [Text, setText] = useState("");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <main className="min-h-full light:bg-white-800 light:text-black dark:bg-gray-900 dark:text-white flex-1  p-2">
      <h1>Faculty Page</h1>

      <ul className="border-2">
        {facultyList.map((faculty, index) => (
          <li key={index}>{faculty}</li>
        ))}
      </ul>
      <input
        type="text"
        value={Text}
        onChange={handleChange}
        placeholder="Begin typing..."
        className="border-2 border-t-0 w-full"
      />
      <li>You typed: {Text}</li>
    </main>
  );
}
