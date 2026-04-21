import { SearchForm } from '@/src/components/features/SearchForm';
import { SortControls } from '@/src/components/features/SortControls';
import { RepoList } from '@/src/components/features/RepoList';
import { RepoDetail } from '@/src/components/features/RepoDetail';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center pb-24 w-full">
      {/* Sticky Header with Glassmorphism */}
      <header className="sticky top-0 z-10 w-full backdrop-blur-md bg-surface-bg/80 border-b border-neutral-200/50 dark:border-neutral-800/50 dark:bg-neutral-950/80">
        <div className="max-w-[1280px] mx-auto w-full px-6 md:px-12 py-6">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                GitHub Repository Explorer
              </h1>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Search and discover repositories across GitHub.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center w-full md:w-auto">
              <div className="w-full sm:w-80">
                <SearchForm />
              </div>
              <SortControls />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-[1280px] mx-auto w-full px-6 md:px-12 mt-8">
        <div className="w-full flex flex-col gap-6">
          <RepoList />
        </div>

        <RepoDetail />
      </main>
    </div>
  );
}
