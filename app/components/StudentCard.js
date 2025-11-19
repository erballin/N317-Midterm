import Link from "next/link";

export default function StudentCard({ name, major, year, index }) {
  return (
    <Link href={index ? `students/${index}` : ""}>
      <main className="border-3 p-2 pt-0 mb-3">
        <p className="text-center p-1 ">Student Card</p>
        <hr />
        <p>Name: {name}</p>
        <p>Major: {major}</p>
        <p>Year: {year}</p>
      </main>
    </Link>
  );
}
