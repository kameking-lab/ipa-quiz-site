import { getNativeQuestionSource } from "@/lib/denken2/native";
import { electricalSubjectNames, type ElectricalNativeQuestion, type ElectricalNativeReaderConfig } from "@/lib/electrical/native-types";
import { NativeReaderView } from "./NativeReaderView";
import { ElectricalPaperTrail } from "./ElectricalPaperTrail";

function denken2Config(question: ElectricalNativeQuestion): ElectricalNativeReaderConfig {
  const source = getNativeQuestionSource(question.year, question.subject);
  if (!source) throw new Error(`Native edition missing: ${question.id}`);
  return {
    examName: "電験二種", examPath: "/denken2",
    sourceAnswerUrl: source.sourceAnswerUrl, sourceIndexUrl: source.sourceIndexUrl,
    lawReferenceDate: source.lawReferenceDate,
  };
}

export function NativeReader({ question, readerConfig }: {
  question: ElectricalNativeQuestion; readerConfig?: ElectricalNativeReaderConfig;
}) {
  const config = readerConfig ?? denken2Config(question);
  const edition = config.editionLabel ?? `${question.year}年度 一次試験`;
  const paperPath = `${config.examPath}/${config.editionSlug ?? `${question.year}-primary`}/${question.subject}`;
  return <>
    <ElectricalPaperTrail exam={config.examName} examPath={config.examPath}
      paper={`${edition} ${electricalSubjectNames[question.subject]}`} paperPath={paperPath} number={question.number} />
    <NativeReaderView question={question} readerConfig={config} />
  </>;
}
