import * as React from "react"
import { SearchX } from "lucide-react"

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({
  title = "No results found",
  description = "Try adjusting your search or filters to find what you're looking for."
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-neutral-300 rounded-lg dark:border-neutral-700 my-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800 mb-4">
        <SearchX className="h-6 w-6 text-neutral-500" />
      </div>
      <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-1">{title}</h3>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-sm">
        {description}
      </p>
    </div>
  )
}
