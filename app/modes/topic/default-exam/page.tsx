import TopicModePage, { generateMetadata as topicMetadata } from "../page";

export const revalidate = 300;

const defaultProps = { searchParams: Promise.resolve({}) };

export function generateMetadata() {
  return topicMetadata(defaultProps);
}

export default function DefaultTopicModePage() {
  return <TopicModePage {...defaultProps} />;
}
