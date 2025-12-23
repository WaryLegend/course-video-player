import Link from "next/link";

export default function LessonSidebar({ lessons, currentLessonId, courseId }) {
  return (
    <div className="h-full overflow-y-auto border-l border-gray-200 bg-gray-50">
      <ul>
        {lessons.map((lesson, index) => (
          <li
            key={lesson.id}
            className={`rounded-lg transition-colors ${
              lesson.id === currentLessonId
                ? "bg-blue-100 font-medium text-blue-900"
                : "hover:bg-gray-200"
            }`}
          >
            <Link
              href={`/courses/${courseId}/lesson/${lesson.id}`}
              className="flex items-center gap-3 p-4"
            >
              <span className="text-sm text-gray-500">{index + 1}.</span>
              <div className="flex-1">
                <p className="font-medium">{lesson.title}</p>
                <p className="mt-1 text-xs text-gray-500">
                  {lesson.duration || "10 phút"}{" "}
                  {/* bạn có thể thêm duration sau */}
                </p>
              </div>
              {lesson.id === currentLessonId && (
                <svg
                  className="h-5 w-5 text-blue-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
