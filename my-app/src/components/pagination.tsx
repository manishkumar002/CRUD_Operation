export default function Pagination({ currentPage, totalPages, onPageChange }) {
    return (
        <div className="flex items-center gap-4 mt-6">

            <button
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                className={`px-4 py-2 rounded ${currentPage === 1
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-600 text-white"
                    }`}
            >
                Prev
            </button>

            <span className="text-white font-semibold text-lg">
                {currentPage} / {totalPages}
            </span>

            <button
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className={`px-4 py-2 rounded ${currentPage === totalPages
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-600 text-white"
                    }`}
            >
                Next
            </button>
        </div>
    );
}
