import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';

function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-ink-50 px-5 pt-24">
      <div className="text-center">
        <p className="font-display text-[6rem] font-extrabold leading-none text-brand-500 sm:text-[9rem]">
          404
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-ink-900 sm:text-3xl">
          That page has moved out
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink-500">
          The link you followed does not exist any more. Our listings are all still
          here though.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back home
          </Link>
          <Link to="/for-sale" className="btn-outline">
            <Search className="h-4 w-4" aria-hidden="true" />
            Browse properties
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
