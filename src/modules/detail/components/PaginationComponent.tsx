import React, { useCallback, useMemo } from "react";

const PaginationComponent = ({ pageNumber, onClickPageNumber }: any) => {
  const array = useMemo(() => Array.from({ length: 6 }, (_, i) => i + 1), []);

  const handleClick = useCallback(
    (page) => {
      onClickPageNumber(page);
    },
    [onClickPageNumber],
  );
  return (
    <div className="flex items-center gap-3">
      {array.map((page) => (
        <div
          key={page}
          onClick={() => handleClick(page)}
          className={`${pageNumber === page ? "bg-blue-600" : "bg-gray-300"} rounded-xl p-2`}
        >
          {page}
        </div>
      ))}
    </div>
  );
};

export default PaginationComponent;
