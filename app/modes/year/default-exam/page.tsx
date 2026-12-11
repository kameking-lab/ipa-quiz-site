import YearModePage, { generateMetadata as yearMetadata } from "../page";

const defaultProps = { searchParams: Promise.resolve({}) };

export function generateMetadata() {
  return yearMetadata(defaultProps);
}

export default function DefaultYearModePage() {
  return <YearModePage {...defaultProps} />;
}
