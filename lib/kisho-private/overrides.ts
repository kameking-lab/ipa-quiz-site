import type { RawField, RawQuestion } from "./types";
import q04Acceptance from "@/data/qualification-staging/kisho-65-66-private/q04-overlay-accepted.json";

export const KISHO_PRIVATE_FIELD_HOLDS: readonly { questionId: string; field: string; expectedOfficialAnswer: string; reason: string }[] = [];

const enclosedChoices: Record<string, string> = { イ: "㋑", エ: "㋓", オ: "㋔" };

export function correctedField(field: RawField): RawField {
  const hold = KISHO_PRIVATE_FIELD_HOLDS.find((item) => item.questionId === field.questionId && item.field === field.field);
  if (hold && field.officialAnswer !== hold.expectedOfficialAnswer) {
    throw new Error(`Kisho overlay source changed: ${field.questionId}/${field.field}`);
  }
  switch (`${field.questionId}/${field.field}`) {
    case "kisho-66-pm1-q01/(3).1":
      return { ...field, explanation: "図4上の輪島で、逆転層の上端を10hPa刻みで読むと約600hPaです。公式解答例では①と②は順不同です。" };
    case "kisho-66-pm1-q01/(3).2":
      return { ...field, explanation: "図4上の輪島で、逆転層の下端を10hPa刻みで読むと約650hPaです。公式解答例では①と②は順不同です。" };
    case "kisho-66-pm1-q01/(3).7":
    case "kisho-66-pm1-q01/(3).8":
      return { ...field, explanation: `${field.explanation} 公式解答例では⑦と⑧は順不同です。` };
    case "kisho-66-pm1-q03/(1).理由":
      return { ...field, prompt: "書き出し「JPCZの到達前は」" };
    case "kisho-66-pm1-q04/(1).気温":
      return { ...field, prompt: "書き出し「シアーラインの北西側は」" };
    case "kisho-66-pm1-q04/(1).エコー":
      return { ...field, prompt: "書き出し「降水強度が5mm/h以上のエコーは」" };
    case "kisho-66-pm2-q01/(1).9":
      return { ...field, explanation: "図1の那覇の現在天気記号は、しゅう雨が降っていることと、その強さが並又は強であることを示します。" };
    case "kisho-66-pm2-q02/(2)①.138°12h":
    case "kisho-66-pm2-q02/(2)①.138°24h":
      return { ...field, explanation: `${field.explanation} 東経138°では、24時間後の緯度が12時間後の緯度を下回らない組み合わせにします。` };
    case "kisho-66-pm2-q02/(2)②.前線強化":
      return { ...field, prompt: "書き出し「12時間後から24時間後にかけて850hPa面の前線付近では」" };
    case "kisho-66-pm2-q02/(3)山陰沖.第一要因":
    case "kisho-66-pm2-q02/(3)山陰沖.第二要因":
    case "kisho-66-pm2-q02/(3)四国.第一要因":
    case "kisho-66-pm2-q02/(3)四国.第二要因":
      return { ...field, officialAnswer: enclosedChoices[field.officialAnswer] ?? field.officialAnswer };
  }
  return field;
}

export function correctedQuestion(question: RawQuestion): RawQuestion {
  if (question.id === "kisho-66-pm1-q01") {
    return {
      ...question,
      question: question.question.replace("北緯（③）°、東経（④）°", "北緯（③）°東経（④）°"),
      explanation: question.explanation.replace("逆転層下端は約600〜650hPa。", "逆転層の下端は約650hPa、上端は約600hPaです。"),
      scoringCriteria: [question.scoringCriteria, "(3)の①と②、および⑦と⑧はそれぞれ順不同です。"].filter(Boolean).join(" "),
    };
  }
  if (question.id === "kisho-66-pm1-q02") {
    return {
      ...question,
      question: question.question
        .replace("空欄（ア）～（ウ）", "空欄（㋐）～（㋒）")
        .replace("アとウは下の枠内から最も適切なものを1つ選び、イは整数", "㋐㋒は下の枠内から最も適切なものを1つ選び、㋑は整数")
        .replace("（ア）に予想", "（㋐）に予想")
        .replace("（イ）°付近", "（㋑）°付近")
        .replace("48時間後にはJPCZは", "〔下線部〕48時間後にはJPCZは")
        .replace("（ウ）にかけて", "（㋒）にかけて")
        .replace("ア：南／北　ウ：", "㋐：南／北　㋒："),
    };
  }
  if (question.id === "kisho-66-pm1-q05") {
    return {
      ...question,
      explanation: question.explanation.replace("24時間の降雪・降水の比を四捨五入し、図13の最大6時間降雪量に適用。", "高田の24時間降雪量28cmを降水量40mmで割ると雪水比は0.7です。十日町では図13の1時間降水量を6時間ずつ合計すると、20時までの24mmが最大です。24mmに0.7を掛けた16.8cmを1cm刻みに丸めると17cmです。"),
    };
  }
  if (question.id === "kisho-66-pm2-q01") {
    return {
      ...question,
      question: question.question.replace("現在天気は（⑨）雨", "現在天気は（⑨）しゅう雨"),
      explanation: question.explanation.replace("図1の台風情報・実況と図3の雲種を読む。", "図1の地上天気図で台風情報を読み、那覇の下層雲とチェジュ島の中層雲の観測記号から十種雲形を判断します。那覇は積乱雲、チェジュ島の設問の空欄は乱層雲です。"),
    };
  }
  if (question.id === "kisho-66-pm2-q02") {
    return {
      ...question,
      question: question.question.replace("ア：台風のアウターバンド　イ：", "㋐：台風のアウターバンド　㋑：")
        .replace("　ウ：上層寒気", "　㋒：上層寒気")
        .replace("　エ：前線面", "　㋓：前線面")
        .replace("　オ：地形", "　㋔：地形"),
      modelAnswer: question.modelAnswer?.replace(/^(\(3\)(?:山陰沖|四国)\.[^:\n]+: )([イエオ])$/gm, (_, label: string, mark: string) => label + enclosedChoices[mark]),
      scoringCriteria: [question.scoringCriteria, "(2)①の東経138°では、12時間後から24時間後にかけて前線が南下しないことが条件です。"].filter(Boolean).join(" "),
    };
  }
  if (question.id !== "kisho-65-senmon-q04") return question;
  const expectedFields = ["explanation", "choiceExplanations.ア", "choiceExplanations.イ", "choiceExplanations.ウ", "choiceExplanations.エ", "choiceExplanations.オ"];
  if (q04Acceptance.questionId !== question.id || q04Acceptance.decision !== "ACCEPT_EXACT_SIX_FIELD_OVERLAY_FOR_PRIVATE_READER"
    || q04Acceptance.publicGo !== false || q04Acceptance.approvedEdits.length !== 6
    || q04Acceptance.approvedEdits.some((edit, index) => edit.field !== expectedFields[index])) {
    throw new Error("Kisho academic overlay approval changed");
  }
  const choiceExplanations = { ...question.choiceExplanations };
  let explanation = question.explanation;
  for (const edit of q04Acceptance.approvedEdits) {
    if (edit.field === "explanation") {
      if (explanation !== edit.oldExact) throw new Error("Kisho academic explanation source changed");
      explanation = edit.newExact;
    } else {
      const symbol = edit.field.slice("choiceExplanations.".length);
      if (choiceExplanations[symbol] !== edit.oldExact) throw new Error(`Kisho academic choice source changed: ${symbol}`);
      choiceExplanations[symbol] = edit.newExact;
    }
  }
  return Object.freeze({ ...question, explanation, choiceExplanations: Object.freeze(choiceExplanations) });
}
