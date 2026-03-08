import Link from 'next/link';

import { NotFoundState } from '@fmh/ui';
import { Button } from '@fmh/ui';

export default function NotFound() {
  return (
    <div className="container-main section-padding">
      <NotFoundState
        title="Page Not Found"
        description="The page you are looking for does not exist or has been moved."
      />
      <div className="mt-6 flex justify-center">
        <Link href="/">
          <Button variant="primary">Return Home</Button>
        </Link>
      </div>
    </div>
  );
}
