import { withdrawStock } from "@/api/stock";
import { TOAST_TYPE } from "@/constants/ToastType";
import {
  StockOperationItemInterface,
  StockOperationResultInterface,
} from "@/interfaces/Stock";
import { showToast } from "@/utils/Toast";
import { useMutation } from "@tanstack/react-query";

const resumeEchecs = (result: StockOperationResultInterface) =>
  result.details
    .filter((detail) => detail.status === "failed")
    .map(
      (detail) =>
        `${detail.reference}${detail.reason ? ` (${detail.reason})` : ""}`,
    )
    .join(", ");

export const useWithdrawStock = () => {
  const mutation = useMutation({
    mutationFn: (items: StockOperationItemInterface[]) => withdrawStock(items),
    onSuccess: (result: StockOperationResultInterface) => {
      if (result.failed > 0) {
        showToast({
          type: TOAST_TYPE.WARNING,
          message: `Synchronisé avec l'API de gestion de stock !`,
        });
        return;
      }
      showToast({
        type: TOAST_TYPE.SUCCESS,
        message: "Synchronisé avec l'API de gestion de stock !",
      });
    },
    onError: (error: Error) => {
      showToast({
        type: TOAST_TYPE.ERROR,
          message: `Echec de la synchronisation avec l'API de gestion de stock !`,
      });
    },
  });

  return mutation;
};
