
import { useState } from "react";
import { useAuth } from "@/contexts";

type OrderType = "histo" | "cellblock";

export default function AddOnTest() {
  const { profile } = useAuth();

  const [orderType, setOrderType] = useState<OrderType>("histo");
  const [bookingRecords, setBookingRecords] = useState<any[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState<any[]>([]);
  const currentUserName = profile?.full_name || "Unknown User";

  return (
    <div className="min-h-screen space-y-6 bg-[#071629] p-4 text-white sm:p-6">
      {/* Page Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
          Specimen Management / Bookings
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-wide">
          Add-on Test
        </h1>
        <p className="mt-1 text-sm text-blue-200/60">
          Manage additional laboratory test requests
        </p>
      </div>

      {/* Order Type Selection */}
      <div className="grid gap-4 sm:grid-cols-2">
        <button
          onClick={() => setOrderType("histo")}
          className={`rounded-2xl border p-6 text-left transition-all ${
            orderType === "histo"
              ? "border-cyan-400/60 bg-cyan-400/10 shadow-[0_0_25px_rgba(34,211,238,0.10)]"
              : "border-white/10 bg-white/[0.03] hover:border-cyan-400/30"
          }`}
        >
          <div className="mb-4 text-3xl">🔬</div>
          <h2 className="text-lg font-bold">Histo Reorder</h2>
          <p className="mt-1 text-sm text-blue-200/60">
            Additional histology slide or block requests
          </p>
          <span className="mt-4 inline-block text-xs font-semibold text-cyan-300">
            {orderType === "histo" ? "SELECTED" : "SELECT"}
          </span>
        </button>

        <button
          onClick={() => setOrderType("cellblock")}
          className={`rounded-2xl border p-6 text-left transition-all ${
            orderType === "cellblock"
              ? "border-cyan-400/60 bg-cyan-400/10 shadow-[0_0_25px_rgba(34,211,238,0.10)]"
              : "border-white/10 bg-white/[0.03] hover:border-cyan-400/30"
          }`}
        >
          <div className="mb-4 text-3xl">🧫</div>
          <h2 className="text-lg font-bold">Cellblock Order</h2>
          <p className="mt-1 text-sm text-blue-200/60">
            Additional cellblock preparation requests
          </p>
          <span className="mt-4 inline-block text-xs font-semibold text-cyan-300">
            {orderType === "cellblock" ? "SELECTED" : "SELECT"}
          </span>
        </button>
      </div>

      {/* Dynamic Form */}
      <div className="rounded-2xl border border-cyan-400/15 bg-[#10243d]/80 p-5 shadow-xl sm:p-6">
        <div className="mb-6 border-b border-white/10 pb-4">
          <h2 className="text-lg font-bold">
            {orderType === "histo"
              ? "Histo Reorder Request"
              : "Cellblock Order Request"}
          </h2>
          <p className="mt-1 text-xs text-blue-200/50">
            Complete the details below to create a new request
          </p>
        </div>

        
<form
  className="grid gap-5 sm:grid-cols-2"
  onSubmit={(e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const record = Object.fromEntries(formData.entries());

    setBookingRecords((prev) => [
      ...prev,
      {
        ...record,
        orderType,
        id: Date.now(),
      },
    ]);

    e.currentTarget.reset();
  }}
>
  {orderType === "histo" ? (
    <>
      {/* Lab Number */}
      <div>
        <label className="mb-2 block text-xs font-medium text-blue-100/70">
          Lab Number
        </label>
        <input
          type="text"
          name="labNumber"
          placeholder="Enter laboratory number"
          className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
        />
      </div>

      {/* Specimen ID */}
      <div>
        <label className="mb-2 block text-xs font-medium text-blue-100/70">
          Specimen ID
        </label>
        <input
          type="text"
          name="specimenId"
          placeholder="Enter specimen ID"
          className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
        />
      </div>

      {/* Patient Name */}
      <div>
        <label className="mb-2 block text-xs font-medium text-blue-100/70">
          Patient Name
        </label>
        <input
          type="text"
          name="patientName"
          placeholder="Enter patient name"
          className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
        />
      </div>

      {/* Block / Slide Number */}
      <div>
        <label className="mb-2 block text-xs font-medium text-blue-100/70">
          Block / Slide Number
        </label>
        <input
          type="text"
          name="blockSlideNumber"
          placeholder="Enter block or slide number"
          className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
        />
      </div>

      {/* Request Type */}
      <div>
        <label className="mb-2 block text-xs font-medium text-blue-100/70">
          Request Type
        </label>
        <select
          name="requestType"
          defaultValue=""
          className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
        >
          <option value="" disabled>Select request type</option>
          <option value="Regross">Regross</option>
          <option value="Recut">Recut</option>
          <option value="Level / Deeper">Level / Deeper</option>
          <option value="Re-trace Slide">Re-trace Slide</option>
        </select>
      </div>

      {/* Requester */}
      <div>
        <label className="mb-2 block text-xs font-medium text-blue-100/70">
          Requester
        </label>
        <input
          type="text"
          name="requester"
          placeholder="Enter requester name"
          className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
        />
      </div>

      {/* Date of Request */}
      <div>
        <label className="mb-2 block text-xs font-medium text-blue-100/70">
          Date of Request
        </label>
        <input
        type="date"
        name="requestDate"
        defaultValue={new Date().toLocaleDateString("en-CA")}
        onClick={(e) => e.currentTarget.showPicker()}
        className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white scheme-dark outline-none focus:border-cyan-400"
        />
      </div>

      {/* LIS Order */}
      <div>
        <label className="mb-2 block text-xs font-medium text-blue-100/70">
          LIS Order
        </label>
        <select
          name="lisOrder"
          defaultValue=""
          className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
        >
          <option value="" disabled>Select Yes / No</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </div>
    </>

) : (
  <>
    {/* Lab Number */}
    <div>
      <label className="mb-2 block text-xs font-medium text-blue-100/70">
        Lab Number
      </label>
      <input
        type="text"
        name="labNumber"
        placeholder="Enter laboratory number"
        className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
      />
    </div>

    {/* Patient Name */}
    <div>
      <label className="mb-2 block text-xs font-medium text-blue-100/70">
        Patient Name
      </label>
      <input
        type="text"
        name="patientName"
        placeholder="Enter patient name"
        className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
      />
    </div>

    {/* Type of Specimen */}
    <div>
      <label className="mb-2 block text-xs font-medium text-blue-100/70">
        Type of Specimen
      </label>
      <input
        type="text"
        name="specimenType"
        placeholder="Enter type of specimen"
        className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
      />
    </div>

    {/* Site */}
    <div>
      <label className="mb-2 block text-xs font-medium text-blue-100/70">
        Site
      </label>
      <select
        name="site"
        defaultValue=""
        className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
      >
        <option value="" disabled>Select site</option>
        <option value="Left">Left</option>
        <option value="Right">Right</option>
        <option value="Not Applicable">Not Applicable</option>
      </select>
    </div>

    {/* Test */}
    <div>
      <label className="mb-2 block text-xs font-medium text-blue-100/70">
        Test
      </label>
      <select
        name="test"
        defaultValue=""
        className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
      >
        <option value="" disabled>Select test</option>
        <option value="H&E">H&E</option>
        <option value="IHC">IHC</option>
        <option value="Special Stain">Special Stain</option>
        <option value="Molecular">Molecular</option>
      </select>
    </div>

    {/* Requester */}
    <div>
      <label className="mb-2 block text-xs font-medium text-blue-100/70">
        Requester
      </label>
      <input
        type="text"
        name="requester"
        placeholder="Enter requester name"
        className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
      />
    </div>

    {/* Date of Request */}
    <div>
      <label className="mb-2 block text-xs font-medium text-blue-100/70">
        Date of Request
      </label>
    <input
        type="date"
        name="requestDate"
        defaultValue={new Date().toLocaleDateString("en-CA")}
        onClick={(e) => e.currentTarget.showPicker()}
        className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white scheme-dark outline-none focus:border-cyan-400"
    />
    </div>

    {/* LIS */}
    <div>
      <label className="mb-2 block text-xs font-medium text-blue-100/70">
        LIS
      </label>
      <select
        name="lis"
        defaultValue=""
        className="w-full rounded-lg border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
      >
        <option value="" disabled>Select Yes / No</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>
    </div>
  </>
)}

  {/* Buttons */}
  <div className="flex flex-wrap justify-end gap-3 sm:col-span-2">
    <button
      type="reset"
      className="rounded-lg border border-white/15 px-5 py-2.5 text-sm text-blue-100/70 hover:bg-white/5"
    >
      Reset
    </button>

    <button
      type="submit"
      className="rounded-lg bg-cyan-500 px-6 py-2.5 text-sm font-bold text-[#071629] hover:bg-cyan-400"
    >
      Save Request
    </button>
  </div>
</form>

      </div>

      {/* Booking Records */}
      <div className="rounded-2xl border border-cyan-400/15 bg-[#10243d]/80 p-5 shadow-xl sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Booking Records</h2>
            <p className="mt-1 text-xs text-blue-200/50">
              Current and previous month requests
            </p>
          </div>

          <button
            type="button"
            className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/20"
          >
            View Future Records →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs text-blue-200/50">
                <th className="px-3 py-3">Date</th>
                <th className="px-3 py-3">Sample No.</th>
                <th className="px-3 py-3">Order Type</th>
                <th className="px-3 py-3">Request</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">Updated By</th>
                <th className="px-3 py-3">Updated At</th>
                <th className="px-3 py-3">Remarks</th>
                <th className="px-3 py-3">Status History</th>
              </tr>
            </thead>
<tbody>
  {bookingRecords.length === 0 ? (
    <tr>
      <td
        colSpan={5}
        className="px-3 py-10 text-center text-sm text-blue-200/40"
      >
        No booking records to display
      </td>
    </tr>
  ) : (
    bookingRecords.map((record) => (
      <tr
        key={record.id}
        className="border-b border-white/5 text-blue-100/80 hover:bg-white/5"
      >
        <td className="px-3 py-3">
          {record.requestDate || "-"}
        </td>

        <td className="px-3 py-3">
          {record.labNumber || "-"}
        </td>

        <td className="px-3 py-3">
          {record.orderType === "histo"
            ? "Histo Reorder"
            : "Cellblock Order"}
        </td>

        <td className="px-3 py-3">
          {record.orderType === "histo"
            ? record.requestType || "-"
            : record.test || "-"}
        </td>

                <td className="px-3 py-3">
                <select
                    value={record.status || "Pending"}
                    onChange={(e) => {
                        const updatedAt = new Date().toISOString();

                    setBookingRecords((prev) =>
                        prev.map((item) =>
                        item.id === record.id
                            ? {
                                ...item,
                                status: e.target.value,
                                updatedBy: currentUserName,
                                updatedAt,
                                history: [
                                ...(item.history || []),
                                {
                                    status: e.target.value,
                                    updatedBy: currentUserName,
                                    updatedAt,
                                    remarks: item.remarks || "",
                                },
                                ],
                            }
                            : item
                        )
                    );
                    }}
                    className="rounded-lg border border-white/10 bg-[#071629] px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Sent">Sent</option>
                    <option value="Accepted">Accepted</option>
                </select>
                </td>
                <td className="px-3 py-3 text-xs text-blue-100/70">
                    {record.updatedBy || "-"}
                  </td>
                  <td className="px-3 py-3 text-xs text-blue-100/50">
                {record.updatedAt
                    ? new Date(record.updatedAt).toLocaleString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                    })
                    : "-"}
                </td>
                <td className="px-3 py-3">
                <textarea
                    value={record.remarks || ""}
                    onChange={(e) =>
                    setBookingRecords((prev) =>
                        prev.map((item) =>
                        item.id === record.id
                            ? { ...item, remarks: e.target.value }
                            : item
                        )
                    )
                    }
                    placeholder="Add remarks..."
                    rows={2}
                    className="w-40 rounded-lg border border-white/10 bg-[#071629] px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
                />
                </td>
                <td className="px-3 py-3">
                <button
                    type="button"
                    onClick={() => {
                    setSelectedHistory(record.history || []);
                    setIsHistoryOpen(true);
                    }}
                    className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-xs text-cyan-300 hover:bg-cyan-400/20"
                >
                    View History ({record.history?.length || 0})
                </button>
                </td>
                </tr>
                ))
            )}
            </tbody>
          </table>
        </div>
    </div>
          {isHistoryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-2xl border border-cyan-400/20 bg-[#102746] p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Status History
                </h2>
                <p className="text-xs text-blue-200/60">
                  Record of status updates
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsHistoryOpen(false)}
                className="rounded-lg border border-white/10 px-3 py-2 text-sm text-white hover:bg-white/10"
              >
                Close
              </button>
            </div>

            {selectedHistory.length === 0 ? (
              <p className="py-8 text-center text-sm text-blue-200/60">
                No status history available.
              </p>
            ) : (
              <div className="max-h-80 space-y-3 overflow-y-auto">
                {selectedHistory.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-cyan-300">
                        {item.status}
                      </span>
                      <span className="text-xs text-blue-200/60">
                        {item.updatedAt
                          ? new Date(item.updatedAt).toLocaleString("en-GB")
                          : "-"}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-blue-100/70">
                      Updated by: {item.updatedBy || "-"}
                    </p>

                    <p className="mt-2 text-sm text-white/80">
                      Remarks: {item.remarks || "-"}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
