import type { RawQuestion } from "@/lib/kisho-private/types";

const officialUnderlines: Partial<Record<string, string[]>> = {
  "kisho-66-ippan-q10": [
    "北極周辺で東風が卓越する寒候期に発生する",
    "上層で始まり、時間がたつにつれて下層に降りてくる",
    "対流圏からのプラネタリー波の伝播を要因として発生する",
    "対流圏が昇温しているのに対して、成層圏では気温が低下する傾向がみられる",
  ],
  "kisho-66-ippan-q11": [
    "年平均地上気温の変化は、海上より陸上の方が大きい",
    "主に海水の熱膨張と陸氷(氷床と氷河)が融解して海洋に流れこんだことを要因として上昇している",
    "地球全体で増加した熱エネルギーの約3割は、海洋に蓄積されている",
  ],
  "kisho-66-senmon-q01": [
    "約1km四方の細かさで提供され、10分ごとに更新される",
    "品質管理によって補正されるため、「雨」や「雪」として表示されることはない",
    "メッシュ平年値などを使用し、標高による気温の違いも考慮して推計されている",
  ],
  "kisho-66-senmon-q02": [
    "気温・湿度の鉛直構造の特徴をエマグラムなどで適切に再現できるように選択された",
    "気象庁の海洋気象観測船や南極昭和基地においてもラジオゾンデによる観測を行っている",
    "稀に成層圏界面を超えた高度まで観測データが得られることがある",
  ],
  "kisho-66-senmon-q06": [
    "ガイダンスはそのような場合でも系統誤差を低減することができる",
    "局地的な大雨など発生頻度の低い現象に対しても、数値予報の予測誤差を確実に低減することが可能である",
    "なぜそのような予測になったのか、予測の根拠を把握するのに適している",
  ],
  "kisho-66-senmon-q11": [
    "積雪計による観測が行われていない地域を含めて、1時間ごとに約5km四方の細かさで面的に推定したもの",
    "アメダスの積雪計の観測値で補正して作成される",
    "時間の経過により積雪が沈み込む効果までは考慮されていない",
    "風が強い場合、地上の気温が1~3°C前後の場合、上空数百~千メートル程度に暖かい空気が入っている場合などである",
  ],
};

export function correctRound66Question(question: RawQuestion): RawQuestion {
  const underlines = officialUnderlines[question.id];
  if (underlines) {
    const underlineNote = "（【 】内が原本の下線部）\n";
    // The reader JSON may already contain the markers added before regeneration.
    const body = question.question
      .replaceAll(underlineNote, "")
      .replace(/[【】]/gu, "")
      .replace("選べ。", `選べ。${underlineNote}`)
      .replace(/。(?=\([b-d]\))/gu, "。\n");
    const markedQuestion = underlines.reduce((text, part) => text.replace(part, `【${part}】`), body);
    return { ...question, question: markedQuestion };
  }
  if (question.id === "kisho-66-senmon-q04") {
    const globalModel = "全球モデルの水平格子間隔は約13 kmで、格子より小さい積雲や乱流の効果はパラメタリゼーションで表現する。";
    const mesoModel = "メソモデルは5 km格子の非静力学モデルで、最大78時間先（約3日先）までの大雨や暴風などを予測する。";
    const boundary = "メソモデルは全球モデルの予測値を側面境界に用い、その影響は予報時間が長くなるにつれて領域内へ広がる。";
    const explanation = `(a)は正。${globalModel} (b)は正。${mesoModel} (c)は誤。${boundary}`;
    return {
      ...question,
      explanation,
      choiceExplanations: {
        ア: `(c)が異なる。${boundary}`,
        イ: explanation,
        ウ: `(b)が異なる。${mesoModel}`,
        エ: `(a)が異なる。${globalModel}`,
        オ: `(a)・(b)・(c)が異なる。${globalModel}${mesoModel}${boundary}`,
      },
    };
  }
  if (question.id === "kisho-66-ippan-q09") {
    return {
      ...question,
      choices: { ...question.choices, エ: "(a)誤／(b)正／(c)誤／(d)誤" },
      choiceExplanations: {
        ...question.choiceExplanations,
        エ: "(b)と(d)が異なる。対流混合層でほぼ一定なのは温位で、気温は高度とともに低下する。接地境界層では風速が高度とともに増し、対流混合層内ではほぼ一定になる。",
      },
    };
  }
  if (question.id !== "kisho-66-ippan-q07") return question;

  return {
    ...question,
    choices: {
      ア: "(a)有り／(b)有り／(c)無し／(d)有り",
      イ: "(a)有り／(b)無し／(c)有り／(d)有り",
      ウ: "(a)無し／(b)有り／(c)無し／(d)無し",
      エ: "(a)無し／(b)無し／(c)有り／(d)有り",
      オ: "(a)無し／(b)無し／(c)有り／(d)無し",
    },
    choiceExplanations: {
      ア: "(a)と(b)が異なる。Aでは水平発散がc−c=0で、相対渦度も0になる。(c)も異なり、Bの相対渦度は∂v/∂x=cなので有り。",
      イ: "(a)が異なる。Aでは東西方向の伸長cと南北方向の収縮−cが打ち消し合い、水平発散は無し。",
      ウ: "(b)、(c)、(d)が異なる。Aの相対渦度は0だが、Bでは∂v/∂x=cで相対渦度がある。Bでは南北風の東西差によって等温線が傾き、水平温度傾度が強まる。",
      エ: "Aの水平発散と相対渦度はいずれも0。Bでは南北風v=cxの東西微分がcとなり、相対渦度がある。この南北風の東西差により等温線が傾き、水平温度傾度が強まる。",
      オ: "(d)が異なる。Bでは南北風成分が東に向かって増加し、温度移流に東西差が生じる。この差により水平温度傾度が強まる。",
    },
  };
}
