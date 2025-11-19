import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-full light:bg-white-800 light:text-black dark:bg-gray-900 dark:text-white flex-1  p-2">
      <h1>Welcome to the Campus Directory</h1>
      <p>Current Theme: Automatically matches your system/browser preference</p>
    </main>
  );
}
