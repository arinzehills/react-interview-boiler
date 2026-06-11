import { useGet } from "@/app/hooks/useGet";
import { InputField } from "@/components";
import DetailItem from "@/modules/detail/components/DetailItem";
import PaginationComponent from "@/modules/detail/components/PaginationComponent";
import React, { useState } from "react";

const DetailList = () => {
  const [query, setQuery] = useState("");
  const [pageNumber, setpageNumber] = useState(1);
  const { data, error, isLoading } = useGet(
    `/posts?_page=${pageNumber}&_limit=${10}`,
  );
  console.log("data", data?.[0]);

  if (isLoading) {
    return <div>Loading..</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }
  return (
    <div>
      <InputField
        placeholder="Search"
        onChange={(e) => setQuery(e.target.value)}
      />
      {data
        ?.filter((item) => handleQuery(item, query))
        ?.map((item) => (
          <DetailItem key={item.id} item={item} />
        ))}
      <PaginationComponent
        pageNumber={pageNumber}
        onClickPageNumber={(page) => setpageNumber(page)}
      />
    </div>
  );
};
const handleQuery = (item, query) =>
  item?.title.toLowerCase().includes(query.toLowerCase());
export default DetailList;
