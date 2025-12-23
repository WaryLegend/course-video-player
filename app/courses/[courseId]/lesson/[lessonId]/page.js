import { promises as fs } from "fs";
import path from "path";
import VideoPlayer from "@/app/_components/VideoPlayer";
import LessonSidebar from "@/app/_components/LessonSidebar";

export default async function LessonPage({ params }) {
  const { courseId, lessonId } = await params;

  // Load catalog để lấy info cơ bản
  const catalogPath = path.join(process.cwd(), "app", "data", "catalog.json");
  const catalogContents = await fs.readFile(catalogPath, "utf8");
  const catalog = JSON.parse(catalogContents);
  const catalogCourse = catalog.find((c) => c.maKhoaHoc === courseId);
  if (!catalogCourse) return <div>Khóa học không tồn tại</div>;

  // Load details lessons
  const detailsPath = path.join(
    process.cwd(),
    "app",
    "data",
    "courseDetails.json",
  );
  const detailsContents = await fs.readFile(detailsPath, "utf8");
  const details = JSON.parse(detailsContents);

  const courseDetail = details[courseId];
  if (!courseDetail || !courseDetail.lessons) {
    return <div>Chưa có nội dung bài học cho khóa này</div>;
  }

  const lesson = courseDetail.lessons.find((l) => l.id === lessonId);
  if (!lesson) return <div>Bài học không tồn tại</div>;

  return (
    <div className="flex min-h-screen flex-col bg-gray-100 md:flex-row">
      {/* Nội dung chính */}
      <div className="order-2 flex-1 md:order-1">
        <div className="mx-auto">
          <VideoPlayer videoId={lesson.videoId} />
          <div className="p-6">
            <h1 className="mb-2 text-3xl font-bold">{lesson.title}</h1>
            <p className="mb-6 text-gray-700">{lesson.description}</p>
          </div>
        </div>

        {/* Mobile sidebar */}
        <details className="border-t bg-white md:hidden">
          <summary className="cursor-pointer p-6 text-xl font-bold">
            Nội dung khóa học ({courseDetail.lessons.length} bài)
          </summary>
          <div className="px-6 pb-6">
            <LessonSidebar
              lessons={courseDetail.lessons}
              currentLessonId={lessonId}
              courseId={courseId}
            />
          </div>
        </details>
      </div>

      {/* Desktop sidebar */}
      <div className="order-2 hidden w-96 bg-gray-50 md:block">
        <h2 className="border-b border-gray-200 p-4 text-lg font-bold lg:text-xl">
          {catalogCourse.tenKhoaHoc}
        </h2>
        <LessonSidebar
          lessons={courseDetail.lessons}
          currentLessonId={lessonId}
          courseId={courseId}
        />
      </div>
    </div>
  );
}
