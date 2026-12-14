import { questionImageUrls } from "@/lib/questions/question-page-index";
import { readPublicImageSizes } from "@/lib/questions/read-public-image-sizes";
import type { Question, QuestionImageSizes } from "@/lib/questions/types";

export function createQuestionFigureIndex(root: string) {
  const sizes: QuestionImageSizes = {};
  const checked = new Set<string>();

  return async function addFigureDimensions(questions: Question[]): Promise<Question[]> {
    const urlsByQuestion = questions.map(questionImageUrls);
    const missing = [...new Set(urlsByQuestion.flat())].filter(url => !checked.has(url));
    Object.assign(sizes, await readPublicImageSizes(missing, root));
    for (const url of missing) checked.add(url);

    return questions.map((question, i) => {
      const urls = urlsByQuestion[i].filter(url => sizes[url] && !question.figureDimensions?.[url]);
      if (!urls.length) return question;
      const figureDimensions = { ...question.figureDimensions };
      for (const url of urls) figureDimensions[url] = sizes[url];
      return { ...question, figureDimensions };
    });
  };
}
