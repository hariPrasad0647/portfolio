import { Dispatch, SetStateAction } from "react";

import { CircleCheckIcon, TriangleAlertIcon } from "lucide-react";

import CustomToast from "@/components/utility/custom-toast";
import { classNames } from "@/utility/classNames";

type ToastType = "success" | "failure" | "warning" | null;
export type MailSentToastState = {
  type: ToastType;
  value: boolean;
  message: string;
};

export interface MailSentToastProps {
  showToast: Dispatch<SetStateAction<MailSentToastState>>;
  toastState: MailSentToastState;
}

export default function ContactMailToast({
  toastState,
  showToast,
}: MailSentToastProps) {
  return toastState.value ? (
    <CustomToast
      open={toastState.value}
      duration={3000}
      onClose={() => showToast((prev) => ({ ...prev, value: false }))}
      className={classNames(
        "fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 rounded-full px-5 py-3 font-medium text-white shadow-2xl",
        toastState.type === "success"
          ? "bg-emerald-600"
          : toastState.type === "warning"
          ? "bg-amber-600"
          : "bg-red-600",
      )}
    >
      <div className="flex w-full max-w-md items-center gap-2">
        {toastState.type === "success" ? (
          <CircleCheckIcon className="h-5 w-5 shrink-0" />
        ) : (
          <TriangleAlertIcon className="h-5 w-5 shrink-0" />
        )}

        <span className="text-sm">{toastState.message}</span>
      </div>
    </CustomToast>
  ) : null;
}
