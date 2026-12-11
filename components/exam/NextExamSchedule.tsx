import { japanDate } from "@/lib/home/featured-exams";
import { isExamEntryCode } from "@/lib/seo/exam-entry";
import { ExamScheduleClient } from "./ExamScheduleClient";

export function NextExamSchedule({ exam, withCbtGuide }: { exam: string; withCbtGuide?: boolean }) {
  return <ExamScheduleClient key={exam} exam={exam} initialDate={japanDate(new Date())}
    cbtGuide={withCbtGuide && isExamEntryCode(exam) && exam !== "st" ? exam : undefined} />;
}
