import { usePlaceBetMutation } from "@/stores/api/betApiSlice";
import type { BetPrediction } from "@/types/bet";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/utils/errorHelper";

interface UsePredictionActionsProps {
  roundId: number | undefined;
}

export const usePredictionActions = ({ roundId }: UsePredictionActionsProps) => {
  const [placeBet, { isLoading }] = usePlaceBetMutation();

  const handlePlaceBet = async (prediction: BetPrediction) => {
    if (!roundId) return;
    
    try {
      await placeBet({
        roundId,
        prediction,
      }).unwrap();
      toast.success(`Bet placed on ${prediction} successfully!`);
    } catch (err: unknown) {
      console.error("Failed to place bet:", err);
      toast.error(getErrorMessage(err));
    }
  };

  return {
    handlePlaceBet,
    isBetting: isLoading,
  };
};
