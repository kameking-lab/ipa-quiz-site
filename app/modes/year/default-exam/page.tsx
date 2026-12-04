import YearModePage, { generateMetadata as yearMetadata } from "../page";

export const revalidate = 300;

const defaultProps = { searchParams: Promise.resolve({}) };

export function generateMetadata() {
  return yearMetadata(defaultProps);
}

export default function DefaultYearModePage() {
  return <YearModePage {...defaultProps} />;
}
