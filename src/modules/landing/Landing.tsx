import { useNavigate } from "react-router-dom";
import { Button } from "@components";

export const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome</h1>
        <p className="text-gray-600 mb-6">Click below to navigate to details</p>
        <Button children="Go to Details" onClick={() => navigate("/detail")} />
      </div>
    </div>
  );
};
