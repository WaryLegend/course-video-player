import { promises as fs } from "fs";
import path from "path";
import Link from "next/link";
import Image from "next/image";

export default async function CoursesPage() {
  const catalogPath = path.join(process.cwd(), "app", "data", "catalog.json");
  const fileContents = await fs.readFile(catalogPath, "utf8");
  const courses = JSON.parse(fileContents);

  return (
    <div className="p-8">
      <h1 className="mb-6 text-3xl font-bold">Danh sách khóa học</h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses.map((course) => (
          <Link
            key={course.maKhoaHoc}
            href={`/courses/${course.maKhoaHoc}`}
            className="block overflow-hidden rounded-lg bg-white shadow-lg transition-shadow hover:shadow-2xl"
          >
            <div className="relative aspect-video">
              <Image
                src={course.hinhAnh}
                alt={course.tenKhoaHoc}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="mb-2 line-clamp-2 text-xl font-semibold">
                {course.tenKhoaHoc}
              </h2>
              <p className="mb-4 line-clamp-3 text-sm text-gray-600">
                {course.moTa}
              </p>
              <div className="flex justify-between text-sm text-gray-500">
                <span>{course.luotXem ?? 0} lượt xem</span>
                <span>{course.soLuongHocVien} học viên</span>
              </div>
              <p className="mt-2 font-medium text-blue-600">Vào khóa học →</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
