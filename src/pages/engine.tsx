import ReleasePage from '../components/release1/ReleasePage';
import { ROUTE_CONTRACTS } from '../contracts/release1';

export default function EnginePage() {
  return <ReleasePage contract={ROUTE_CONTRACTS.engine} />;
}
