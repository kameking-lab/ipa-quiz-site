import supplementalExplanations from "./supplemental-explanations.json";
import { appendReplenishedQuestions } from "../published";
import { ES_OFFICIAL_2011_2014_SPRING_AM1 } from "./official-2011-2014-spring-am1";
import official2015SpringAm2 from "./official-2015-spring-am2.json";
import officialWrittenQuestions from "./official-2025-autumn-pm2.json";


import { ES_OFFICIAL_2023_AUTUMN_PM2 } from "./official-2023-autumn-pm2";

import { ES_QUESTIONS_2022_AUTUMN_PM1 } from "./by-year/2022-autumn-pm1";


import official2021AutumnPM2 from "./official-2021-autumn-pm2.json";

import official2016SpringPm2 from "./official-2016-spring-pm2.json";


import official2016SpringPm1 from "./official-2016-spring-pm1.json";

import plan7224 from "./official-2017-spring-am2.json";


import official2016SpringAm2 from "./official-2016-spring-am2.json";

import official2020AutumnPm1 from "./official-2020-autumn-pm1.json";
import official2020AutumnPm2 from "./official-2020-autumn-pm2.json";


import { applyIpaCorrections } from "../corrections";


import { applyChoiceExplanationOverlay } from "@/lib/questions/apply-choice-explanations";


import type { Question } from "@/lib/questions/types";


import { BY_YEAR_QUESTIONS } from "./by-year";


import { ES_2023_AUTUMN_PM1_QUESTIONS } from "./2023-autumn-pm1";


import cxK6ChoiceExplanations from "./choice-explanations-cx-k6.json";
import am2ChoiceExplanations2019 from "./choice-explanations-2019-am2.json";
import am2ChoiceExplanations2016 from "./choice-explanations-2016-am2.json";
import am2ChoiceExplanations2017 from "./choice-explanations-2017-am2.json";
import am2ChoiceExplanations2018 from "./choice-explanations-2018-am2.json";


import official2025Autumn from "./2025-autumn-pm1-official-qb1.json";


import official2024AutumnPm1 from "./official-2024-autumn-pm1.json";

import afternoonPlan5 from "./2024-autumn-pm2-plan5-qc4.json";

import official2017SpringPm1 from "./official-2017-spring-pm1.json";

import official2017SpringPm2 from "./official-2017-spring-pm2.json";


import official2019SpringAm2 from "./official-2019-spring-am2.json";

import official2018SpringAm2 from "./official-2018-spring-am2.json";

import official2015SpringAm1 from "./official-2015-spring-am1.json";
import official2016SpringAm1 from "./official-2016-spring-am1.json";
import official2017SpringAm1 from "./official-2017-spring-am1.json";
import official2018SpringAm1 from "./official-2018-spring-am1.json";
import official2019SpringAm1 from "./official-2019-spring-am1.json";

import official2011SpringAm2 from "./official-2011-spring-am2.json";
import official2012SpringAm2 from "./official-2012-spring-am2.json";
import official2013SpringAm2 from "./official-2013-spring-am2.json";
import official2014SpringAm2 from "./official-2014-spring-am2.json";
import official2009SpringPm1 from "./official-2009-spring-pm1.json";
import official2009SpringPm2 from "./official-2009-spring-pm2.json";
import official2010SpringPm1 from "./official-2010-spring-pm1.json";
import official2010SpringPm2 from "./official-2010-spring-pm2.json";
import official2011SpringPm1 from "./official-2011-spring-pm1.json";
import official2011SpringPm2 from "./official-2011-spring-pm2.json";
import official2012SpringPm1 from "./official-2012-spring-pm1.json";
import official2012SpringPm2 from "./official-2012-spring-pm2.json";
import official2013SpringPm1 from "./official-2013-spring-pm1.json";
import official2013SpringPm2 from "./official-2013-spring-pm2.json";
import official2014SpringPm1 from "./official-2014-spring-pm1.json";
import official2014SpringPm2 from "./official-2014-spring-pm2.json";

const RAW_ES_QUESTIONS: Question[] = [...BY_YEAR_QUESTIONS, ...(officialWrittenQuestions as Question[])];

// Keep independent overlays ordered, after the official question corrections.
const CHOICE_EXPLANATION_OVERLAYS: unknown[] = [cxK6ChoiceExplanations];

const REPLENISHED_ES_QUESTIONS = appendReplenishedQuestions([...CHOICE_EXPLANATION_OVERLAYS.reduce<Question[]>(
  (questions, overlay) => applyChoiceExplanationOverlay(questions, overlay),
  applyIpaCorrections("es", RAW_ES_QUESTIONS),
), ...official2025Autumn as Question[]], [
  ES_OFFICIAL_2011_2014_SPRING_AM1,
  official2015SpringAm2,
  ES_OFFICIAL_2023_AUTUMN_PM2,
  ES_QUESTIONS_2022_AUTUMN_PM1,
  official2021AutumnPM2,
  official2016SpringPm2,
  official2016SpringPm1,
  plan7224,
  official2016SpringAm2,
  official2020AutumnPm1,
  official2020AutumnPm2,
  ES_2023_AUTUMN_PM1_QUESTIONS,
  official2024AutumnPm1,
  afternoonPlan5,
  official2017SpringPm1,
  official2017SpringPm2,
  official2019SpringAm2,
  official2018SpringAm2,
  official2011SpringAm2,
  official2012SpringAm2,
  official2013SpringAm2,
  official2014SpringAm2,
  // These papers are held until the complete question figures and answer tables are verified.
  official2009SpringPm1,
  official2009SpringPm2,
  official2010SpringPm1,
  official2010SpringPm2,
  official2011SpringPm1,
  official2011SpringPm2,
  official2012SpringPm1,
  official2012SpringPm2,
  official2013SpringPm1,
  official2013SpringPm2,
  official2014SpringPm1,
  official2014SpringPm2,
  official2015SpringAm1,
  official2016SpringAm1,
  official2017SpringAm1,
  official2018SpringAm1,
  official2019SpringAm1,
]);

const BASE_ES_QUESTIONS = [
  am2ChoiceExplanations2019,
  am2ChoiceExplanations2018,
  am2ChoiceExplanations2017,
  am2ChoiceExplanations2016,
].reduce(applyChoiceExplanationOverlay, REPLENISHED_ES_QUESTIONS);

const supplements: Record<string, Partial<Pick<Question, "explanation" | "choiceExplanations">>> =
  supplementalExplanations;

export const ES_QUESTIONS: Question[] = BASE_ES_QUESTIONS.map((question) => {
  const supplement = supplements[question.id];
  return supplement ? { ...question, ...supplement } : question;
});
