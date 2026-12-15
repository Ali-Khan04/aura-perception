export default function ScanSnapshot({ orderId }: { orderId: string }) {
  return (
    <div className="mt-6">
      <h3 className="mb-4 font-semibold text-gray-900">Camera Snapshot</h3>
      <img
        src={`/api/orders/${encodeURIComponent(orderId)}/snapshot`}
        alt="Annotated camera view from the robot scan"
        className="w-full rounded-xl border border-gray-200"
      />
      <p className="mt-2 text-xs text-gray-500">
        Cyan crosses and circles are the calibrated slots. Green boxes are
        assigned to a slot; orange boxes were detected but are not near any
        slot.
      </p>
    </div>
  );
}
