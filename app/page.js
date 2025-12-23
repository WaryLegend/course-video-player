import Link from "next/link";

export default function Home() {
  return (
    <div className="p-8">
      <h1 className="mb-4 text-3xl font-bold">
        Chào mừng đến với nền tảng học tập
      </h1>
      <Link href="/courses" className="text-lg text-blue-500 hover:underline">
        Xem danh sách khóa học
      </Link>
    </div>
  );
}
