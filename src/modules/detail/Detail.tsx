import { useNavigate } from "react-router-dom";
import { Button } from "@components";
import DetailList from "@/modules/detail/components/DetailList";
import DynamicInputFields from "@/modules/detail/components/DynamicInputFields";
import { SimpleChat } from "@/modules/detail/components/SimpleChat";

export const Detail = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-4">
      {/* <DetailList /> */}
      <h1 className="text-4xl font-bold">Detail Page</h1>
      <Button
        children="Back to Landing"
        onClick={() => navigate("/")}
        variant="secondary"
      />
      {/* <DynamicInputFields /> */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          gap: "20px",
        }}
      >
        <h1>Support Chat</h1>
        <SimpleChat />
        <Button
          children="Back"
          onClick={() => navigate("/")}
          variant="secondary"
        />
      </div>
    </div>
  );
};
