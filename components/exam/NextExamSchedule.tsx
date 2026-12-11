import { japanDate } from "@/lib/home/featured-exams";
import { ExamScheduleClient } from "./ExamScheduleClient";

export function NextExamSchedule({ exam }: { exam: string }) {
  return <ExamScheduleClient key={exam} exam={exam} initialDate={japanDate(new Date())} />;
}
