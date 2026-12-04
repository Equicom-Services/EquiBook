"use client";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  itemLabel: string;
  onPageChange: (page: number) => void;
};

// First, last and the pages around the current one, with gaps
// marked — so the row stays short no matter how many pages exist.
function getPageItems(
  currentPage: number,
  totalPages: number
): (number | "gap")[] {
  const pages = new Set<number>([
    1,
    totalPages,
    currentPage - 1,
    currentPage,
    currentPage + 1,
  ]);

  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  const items: (number | "gap")[] = [];

  sorted.forEach((page, index) => {
    const previous = sorted[index - 1];

    if (previous !== undefined && page - previous > 1) {
      // A gap of one page is shown as that page, not "…"
      if (page - previous === 2) {
        items.push(previous + 1);
      } else {
        items.push("gap");
      }
    }

    items.push(page);
  });

  return items;
}

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  itemLabel,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pageItems = getPageItems(currentPage, totalPages);

  return (
    <div className="mb-20 mt-6 flex min-w-0 flex-col gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">

      {/* RESULTS */}
      <p className="text-sm text-slate-500">

        Showing{" "}

        <span className="font-medium text-slate-700">
          {(currentPage - 1) * itemsPerPage + 1}
        </span>

        {" - "}

        <span className="font-medium text-slate-700">
          {Math.min(currentPage * itemsPerPage, totalItems)}
        </span>

        {" of "}

        <span className="font-medium text-slate-700">
          {totalItems}
        </span>

        {` ${itemLabel}`}

      </p>


      {/* CONTROLS */}
      <div className="flex min-w-0 flex-wrap items-center gap-1">

        {/* PREVIOUS */}
        <button
          type="button"
          onClick={() =>
            onPageChange(Math.max(currentPage - 1, 1))
          }
          disabled={currentPage === 1}
          className="rounded-md border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>


        {/* PAGE NUMBERS */}
        {pageItems.map((item, index) =>
          item === "gap" ? (
            <span
              key={`gap-${index}`}
              className="min-w-[34px] px-1 text-center text-sm text-slate-400"
            >
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-current={
                currentPage === item ? "page" : undefined
              }
              className={`min-w-[34px] rounded-md px-2.5 py-1.5 text-sm font-medium transition ${
                currentPage === item
                  ? "bg-[#03045e] text-white"
                  : "border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {item}
            </button>
          )
        )}


        {/* NEXT */}
        <button
          type="button"
          onClick={() =>
            onPageChange(Math.min(currentPage + 1, totalPages))
          }
          disabled={currentPage === totalPages}
          className="rounded-md border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>

      </div>

    </div>
  );
}
