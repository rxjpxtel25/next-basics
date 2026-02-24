import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 border-b">
      <h1 className="text-xl font-bold">NextJS Task</h1>
      <div className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/About">About</Link>
        <Link href="/Increment_decrement">Interactive</Link>
      </div>
    </nav>
  );
}