import supplementalExplanations from "./supplemental-explanations.json";
import { appendReplenishedQuestions } from "../published";
import official2011SpringAm1 from "./official-2011-spring-am1.json";
import official2012SpringAm1 from "./official-2012-spring-am1.json";
import official2013SpringAm1 from "./official-2013-spring-am1.json";
import official2014SpringAm1 from "./official-2014-spring-am1.json";
import official2015SpringAm1 from "./official-2015-spring-am1.json";
import officialWrittenQuestions from "./official-2024-autumn-pm1.json";

import { AU_OFFICIAL_2022_AUTUMN_PM1 } from "./official-2022-autumn-pm1";


import { AU_QUESTIONS_2022_AUTUMN_PM2 } from "./by-year/2022-autumn-pm2";


import plan7116 from "./official-2016-spring-am2.json";

import plan7114 from "./official-2017-spring-pm1.json";

import plan7112 from "./official-2018-spring-pm2.json";

import official2016SpringPm1 from "./official-2016-spring-pm1.json";


import official2017SpringPm2 from "./official-2017-spring-pm2.json";
import official2016SpringPm2 from "./official-2016-spring-pm2.json";

import { applyIpaCorrections } from "../corrections";

import { applyChoiceExplanationOverlay } from "@/lib/questions/apply-choice-explanations";

import type { Question } from "@/lib/questions/types";

import { BY_YEAR_QUESTIONS } from "./by-year";

import { AU_2023_AUTUMN_PM2_QUESTIONS } from "./2023-autumn-pm2";

import cxK6auChoiceExplanations from "./choice-explanations-cx-k6au.json";
import am1ChoiceExplanations from "./choice-explanations-am1-20261202.json";
import am2ChoiceExplanations2019 from "./choice-explanations-2019-am2.json";
import am2ChoiceExplanations2016 from "./choice-explanations-2016-am2.json";
import am2ChoiceExplanations2017 from "./choice-explanations-2017-am2.json";
import am2ChoiceExplanations2018 from "./choice-explanations-2018-am2.json";

import official2025Autumn from "./2025-autumn-pm2-official-qb1.json";

import official2024AutumnPm2 from "./official-2024-autumn-pm2.json";


import afternoonPlan5 from "./2023-autumn-pm1-plan5-qb4.json";


import official2025AutumnPm1 from "./2025-autumn-pm1-official-qb14.json";

import { AU_2020_AUTUMN_PM1_QUESTIONS } from "./2020-autumn-pm1";

import { AU_2019_SPRING_AM2_QUESTIONS } from "./2019-spring-am2";


import official2019SpringPm1 from "./official-2019-spring-pm1.json";


import official2018SpringAm2 from "./official-2018-spring-am2.json";

import official2020AutumnPm2 from "./official-2020-autumn-pm2.json";


import official2019SpringPm2 from "./official-2019-spring-pm2.json";


import official2018SpringPm1 from "./official-2018-spring-pm1.json";


import official2017SpringAm2 from "./official-2017-spring-am2.json";


const RAW_AU_QUESTIONS: Question[] = [...BY_YEAR_QUESTIONS, ...(officialWrittenQuestions as Question[])];


const CHOICE_EXPLANATION_OVERLAYS: unknown[] = [cxK6auChoiceExplanations, am1ChoiceExplanations];


const REPLENISHED_AU_QUESTIONS = appendReplenishedQuestions([...CHOICE_EXPLANATION_OVERLAYS.reduce<Question[]>(
  (questions, overlay) => applyChoiceExplanationOverlay(questions, overlay),
  applyIpaCorrections("au", RAW_AU_QUESTIONS),
), ...official2025Autumn as Question[]], [
  official2011SpringAm1,
  official2012SpringAm1,
  official2013SpringAm1,
  official2014SpringAm1,
  official2015SpringAm1,
  AU_OFFICIAL_2022_AUTUMN_PM1,
  AU_QUESTIONS_2022_AUTUMN_PM2,
  plan7116,
  plan7114,
  plan7112,
  official2016SpringPm1,
  official2017SpringPm2,
  official2016SpringPm2,
  AU_2023_AUTUMN_PM2_QUESTIONS,
  official2024AutumnPm2,
  afternoonPlan5,
  official2025AutumnPm1,
  AU_2020_AUTUMN_PM1_QUESTIONS,
  AU_2019_SPRING_AM2_QUESTIONS,
  official2019SpringPm1,
  official2018SpringAm2,
  official2020AutumnPm2,
  official2019SpringPm2,
  official2018SpringPm1,
  official2017SpringAm2,
]);

const BASE_AU_QUESTIONS = [
  am2ChoiceExplanations2019,
  am2ChoiceExplanations2018,
  am2ChoiceExplanations2017,
  am2ChoiceExplanations2016,
].reduce(applyChoiceExplanationOverlay, REPLENISHED_AU_QUESTIONS);

const supplements: Record<string, Partial<Pick<Question, "explanation" | "choiceExplanations">>> =
  supplementalExplanations;

export const AU_QUESTIONS: Question[] = BASE_AU_QUESTIONS.map((question) => {
  const supplement = supplements[question.id];
  return supplement ? { ...question, ...supplement } : question;
});
