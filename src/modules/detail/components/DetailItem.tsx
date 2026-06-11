import React, { useEffect, useState } from "react";

const DetailItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState({});
  const handleClickItem = (item) => {
    if (isOpen.id === item.id) {
      setIsOpen({}); // Close if already open
    } else {
      setIsOpen({ id: item.id }); // Open if closed
    }
  };
  return (
    <div
      className="bg-gray-200 rounded-xl p-3 my-1"
      onClick={() => handleClickItem(item)}
    >
      <h3 className="font-bold">{item?.title}</h3>

      {item.id == isOpen?.id && <p>{item?.body}</p>}
    </div>
  );
};

export default React.memo(DetailItem);
