"use client";
import StudentCard from "@/app/components/StudentCard";
import useTime from "@/app/hooks/useTime";

export default function Home() {
  const studentData = [
    { name: "Alice", major: "CS", year: "Sophomore" },
    { name: "Brian", major: "Bio", year: "Freshman" },
    { name: "Cynthia", major: "Psych", year: "Senior" },
  ];

  const { time } = useTime();

  return (
    <main className="min-h-full light:bg-white-800 light:text-black dark:bg-gray-900 dark:text-white flex-1 p-2">
      <h1 className="pb-1">Students Page</h1>
      {studentData.map((studentInfo, index) => (
        <StudentCard
          key={index}
          index={index.toString()}
          name={studentInfo.name}
          major={studentInfo.major}
          year={studentInfo.year}
        />
      ))}
      <p>Time: {time.toString()}</p>
    </main>
  );
}
