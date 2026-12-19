import IntentLink from "@/components/navigation/IntentLink";
import { qualificationGroupMember } from "@/lib/qualifications/groups";
import type { ExamCode } from "@/lib/questions/types";
import { examFamilyLabel, nearbyExamFamily } from "@/lib/seo/exam-family";

export function ExamFamilyLinks({ exam }: { exam: ExamCode }) {
  if (qualificationGroupMember(exam)) return null;
  const members = nearbyExamFamily(exam);
  if (members.length < 2) return null;

  return (
    <section className="mt-4">
      <h2 className="text-sm font-semibold">同じ系列の試験</h2>
      <ul className="mt-1 flex flex-wrap gap-1 text-xs">
        {members.map(code => (
          <li key={code}>
            {code === exam ? (
              <span aria-current="page" className="inline-flex min-h-11 items-center rounded-md bg-muted px-3 font-semibold">
                {examFamilyLabel(code)}
              </span>
            ) : (
              <IntentLink href={`/${code}`} className="inline-flex min-h-11 items-center rounded-md px-3 text-primary underline underline-offset-4 hover:bg-muted">
                {examFamilyLabel(code)}
              </IntentLink>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
