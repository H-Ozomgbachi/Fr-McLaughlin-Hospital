import { LoadingState } from '@fmh/ui';

export default function Loading() {
  return (
    <div className="container-main section-padding">
      <LoadingState message="Loading page..." />
    </div>
  );
}
