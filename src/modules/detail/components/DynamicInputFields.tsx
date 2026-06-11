import { InputField } from "@/components";
import { Button } from "@/components";
import React, { useMemo, useState } from "react";

const DynamicInputFields = () => {
  const [inputFieldCount, setinputFieldCount] = useState(1);
  let array = useMemo(
    () => Array.from({ length: inputFieldCount }, (_, i) => i + 1),
    [inputFieldCount],
  );
  return (
    <div>
      {array.map((id) => (
        <div className="flex gap-1" key={id}>
          <InputField />
          <Button
            onClick={() => {
              setinputFieldCount(inputFieldCount + 1);
            }}
          >
            Add{" "}
          </Button>
          {inputFieldCount > 1 && (
            <Button
              onClick={() => {
                setinputFieldCount(inputFieldCount - 1);
              }}
            >
              remove{" "}
            </Button>
          )}
        </div>
      ))}
    </div>
  );
};

export default DynamicInputFields;
