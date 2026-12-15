import { DetectionResult, OrderStatus } from "../types/OrderType";
import DetectionResults from "./DetectionResults";
import ScanSnapshot from "./ScanSnapshot";

type Props = {
  orderId: string;
  status: OrderStatus | null;
  results: DetectionResult[];
  error: string;
  hasSnapshot: boolean;
};

export default function OrderTracking({
  orderId,
  status,
  results,
  error,
  hasSnapshot,
}: Props) {
  return (
    <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {hasSnapshot && <ScanSnapshot orderId={orderId} />}
      {status === "completed" && <DetectionResults results={results} />}
    </div>
  );
}
