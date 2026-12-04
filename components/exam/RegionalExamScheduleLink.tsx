export function RegionalExamScheduleLink({ href }: { href: string }) {
  return <p className="text-sm"><a href={href} className="inline-flex min-h-11 items-center underline underline-offset-4">会場別の試験日程</a></p>;
}
