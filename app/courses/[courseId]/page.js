import { redirect } from 'next/navigation';

export default async function CoursePage({ params }) {
  const { courseId } = await params;
  redirect(`/courses/${courseId}/lesson/1`);
}