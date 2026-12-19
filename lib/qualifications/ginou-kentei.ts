/** 作業名は職種に含めない。さく井などは職種が級の前に来る。 */
export function ginouKentei(fullName: string) {
  const standard = /^技能検定\s*(特級|[123]級|単一等級)\s*([^（(]+?)(?:[（(]|学科試験$|$)/u.exec(fullName);
  if (standard) return { occupation: standard[2].trim(), grade: standard[1] };

  const work = /^(.+?)技能検定\s*(特級|[123]級|単一等級).*作業/u.exec(fullName);
  if (work) return { occupation: work[1], grade: work[2] };

  const maintenance = /^機械保全技能検定\s*(特級|[123]級)/u.exec(fullName);
  if (maintenance) return { occupation: "機械保全", grade: maintenance[1] };
}
