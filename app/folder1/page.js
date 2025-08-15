import Link from "next/link";

export default function page() {
  return (
    <>
      <h1>Folder 1</h1>
      <Link href="/folder1/folder2">Folder 2</Link>
    </>
  );
}
