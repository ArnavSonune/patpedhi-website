import SchemeDetail from '../components/common/SchemeDetail';
import NotFound from './NotFound';
import { loans, loanCommonDocuments } from '../data/loans';

export default function LoanDetail({ slug }) {
  const scheme = loans.find((l) => l.slug === slug);
  if (!scheme) return <NotFound />;
  return <SchemeDetail scheme={scheme} kind="loan" all={loans} commonDocs={loanCommonDocuments} />;
}
