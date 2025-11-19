"use client";

export default function StudentCard({ name, major, year }) {
  return (
    <main className="border-3 p-2 pt-0 mb-3">
      <p className="text-center p-1 ">Student Card</p>
      <hr />
      <p>Name: {name}</p>
      <p>Major: {major}</p>
      <p>Year: {year}</p>
    </main>
  );
}
