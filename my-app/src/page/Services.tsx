import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { getContent } from "../features/content/contentSlice";
import { useDispatch, useSelector } from "react-redux";
import Pagination from "../components/pagination";

export default function Services() {
  const dispatch = useDispatch();

  const { content, loading, currentPage, totalPages } = useSelector(
    (state: any) => state.content
  );
  useEffect(() => {
    if (currentPage) {
      dispatch(getContent({ page: currentPage, limit: 3 }) as any);
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-indigo-700 p-8 pt-24 flex flex-col items-center">

      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-white mb-10"
      >
        Our Services
      </motion.h1>

      {loading && <p className="text-white text-xl animate-pulse">Loading...</p>}

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
        {content?.map((item: any, index: number) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl p-6 text-center shadow-2xl"
          >
            <img
              src={`/api/img/${item.img}`}
              alt={item.img}
              className="w-full h-40 object-cover border-2 border-white"
            />

            <h2 className="text-xl font-semibold text-white mt-3">
              {item.fname}
            </h2>

            <p className="text-white/80">{item.location}</p>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page: number) =>
          dispatch(getContent({ page, limit: 3 }) as any)
        }
      />
    </div>
  );
}
