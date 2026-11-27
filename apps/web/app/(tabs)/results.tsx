import { Shell } from '../../src/ui';

export default function Results() {
  return <Shell><Notice>results surface — next slice</Notice></Shell>;
}

function Notice({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
