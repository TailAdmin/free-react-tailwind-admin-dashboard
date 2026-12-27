
import { useState } from "react";

export default function DistributionRecord() {
  const [formData, setFormData] = useState({
    distributionDate: "",
    labNumber: "",
    specimenId: "",
    numberOfSlides: "",
    pathologist: "",
    distributedBy: "",
    remarks: "",
  });

  const [distributionRecords, setDistributionRecords] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [pathologistFilter, setPathologistFilter] = useState("All");

  const handleSaveDistribution = () => {
    if (
      !formData.distributionDate ||
      !formData.labNumber.trim() ||
      !formData.specimenId.trim() ||
      !formData.numberOfSlides ||
      !formData.pathologist.trim() ||
      !formData.distributedBy.trim()
    ) {
      alert("Please complete all required fields.");
      return;
    }

    const newRecord = {
      id: Date.now(),
      ...formData,
      status: "Pending",
    };

    setDistributionRecords((prev) => [newRecord, ...prev]);

    setFormData({
      distributionDate: "",
      labNumber: "",
      specimenId: "",
      numberOfSlides: "",
      pathologist: "",
      distributedBy: "",
      remarks: "",
    });

    alert("Distribution record saved successfully.");
  };

  
const filteredRecords = distributionRecords.filter((record) => {
  const matchesSearch = record.labNumber
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesStatus =
    statusFilter === "All" || record.status === statusFilter;

  const matchesPathologist =
    pathologistFilter === "All" ||
    record.pathologist === pathologistFilter;

  return matchesSearch && matchesStatus && matchesPathologist;
});

const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);

const paginatedRecords = filteredRecords.slice(
  (currentPage - 1) * recordsPerPage,
  currentPage * recordsPerPage
);

  return (
    <div className="min-h-screen space-y-6 bg-[#071629] p-4 text-white sm:p-6">

      {/* Page Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
          Specimen Management
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-wide">
          Distribution Record
        </h1>

        <p className="mt-1 text-sm text-blue-200/60">
          Manage histology slide distribution to pathologists
        </p>
      </div>

      {/* Distribution Form */}
      <div className="rounded-2xl border border-cyan-400/15 bg-[#102746]/80 p-5 shadow-xl shadow-black/20">

        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
            <span className="text-xl">⇧</span>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              Distribution Form
            </h2>
            <p className="text-xs text-blue-200/50">
              Record histology slide distribution
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

          <div>
            <label className="mb-2 block text-sm text-blue-100/70">
              Distribution Date
            </label>
            <input
              type="date"
              max={new Date().toLocaleDateString("en-CA")}
              onClick={(e) => e.currentTarget.showPicker()}
              value={formData.distributionDate}
              onChange={(e) =>
                setFormData({ ...formData, distributionDate: e.target.value })
              }
              className="w-full rounded-xl border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-blue-100/70">
              Lab Number
            </label>
            <input
              type="text"
              value={formData.labNumber}
              onChange={(e) =>
                setFormData({ ...formData, labNumber: e.target.value })
              }
              placeholder="e.g. AP26-0001"
              className="w-full rounded-xl border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none placeholder:text-blue-200/30 focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-blue-100/70">
              Specimen ID
            </label>
            <input
              type="text"
              value={formData.specimenId}
              onChange={(e) =>
                setFormData({ ...formData, specimenId: e.target.value })
              }
              placeholder="Enter specimen ID"
              className="w-full rounded-xl border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none placeholder:text-blue-200/30 focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-blue-100/70">
              Number of Slides
            </label>
            <input
              type="number"
              min="1"
              value={formData.numberOfSlides}
              onChange={(e) =>
                setFormData({ ...formData, numberOfSlides: e.target.value })
              }
              placeholder="Enter quantity"
              className="w-full rounded-xl border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none placeholder:text-blue-200/30 focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-blue-100/70">
              Pathologist
            </label>
            <input
              type="text"
              value={formData.pathologist}
              onChange={(e) =>
                setFormData({ ...formData, pathologist: e.target.value })
              }
              placeholder="Enter pathologist name"
              className="w-full rounded-xl border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none placeholder:text-blue-200/30 focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-blue-100/70">
              Distributed By
            </label>
            <input
              type="text"
              value={formData.distributedBy}
              onChange={(e) =>
                setFormData({ ...formData, distributedBy: e.target.value })
              }
              placeholder="Enter staff name"
              className="w-full rounded-xl border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none placeholder:text-blue-200/30 focus:border-cyan-400"
            />
          </div>

        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm text-blue-100/70">
            Remarks
          </label>
          <textarea
            rows={3}
            value={formData.remarks}
            onChange={(e) =>
              setFormData({ ...formData, remarks: e.target.value })
            }
            placeholder="Additional notes..."
            className="w-full rounded-xl border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none placeholder:text-blue-200/30 focus:border-cyan-400"
          />
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleSaveDistribution}
            className="rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#071629] transition hover:bg-cyan-300"
          >
            + Save Distribution
          </button>
        </div>

      </div>

      {/* Distribution Records */}
      <div className="rounded-2xl border border-cyan-400/15 bg-[#102746]/80 p-5 shadow-xl shadow-black/20">

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Distribution Records
            </h2>
            <p className="mt-1 text-xs text-blue-200/50">
              Overview of histology slide distribution
            </p>
          </div>

          <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">
            <p className="text-xs text-cyan-200/60">Total Records</p>
            <p className="text-xl font-bold text-cyan-300">
              {distributionRecords.length}
            </p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3">

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
            placeholder="Search Lab Number..."
            className="w-full rounded-xl border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none placeholder:text-blue-200/30 focus:border-cyan-400"
          />

          <select
            value={statusFilter}
            onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
            className="w-full rounded-xl border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Distributed">Distributed</option>
            <option value="Received">Received</option>
          </select>

          <select
            value={pathologistFilter}
            onChange={(e) => {
            setPathologistFilter(e.target.value);
            setCurrentPage(1);
          }}
            className="w-full rounded-xl border border-white/10 bg-[#071629] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
          >
            <option value="All">All Pathologists</option>
            {[...new Set(distributionRecords.map((record) => record.pathologist))]
              .map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
          </select>

        </div>

        {/* Records Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-cyan-300/70">
                <th className="px-3 py-4">Distribution Date</th>
                <th className="px-3 py-4">Lab Number</th>
                <th className="px-3 py-4">Specimen ID</th>
                <th className="px-3 py-4">Slides</th>
                <th className="px-3 py-4">Pathologist</th>
                <th className="px-3 py-4">Distributed By</th>
                <th className="px-3 py-4">Status</th>
              </tr>
            </thead>

 
            <tbody>
              {filteredRecords.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-3 py-10 text-center text-sm text-blue-200/40"
                  >
                    No distribution records found.
                  </td>
                </tr>
              ) : (
                paginatedRecords.map((record: any) => (
                  <tr
                    key={record.id}
                    className="border-b border-white/5 text-blue-100/80 transition hover:bg-white/5"
                  >
                    <td className="px-3 py-4">{record.distributionDate}</td>
                    <td className="px-3 py-4 font-medium text-cyan-300">
                      {record.labNumber}
                    </td>
                    <td className="px-3 py-4">{record.specimenId}</td>
                    <td className="px-3 py-4">{record.numberOfSlides}</td>
                    <td className="px-3 py-4">{record.pathologist}</td>
                    <td className="px-3 py-4">{record.distributedBy}</td>
                    <td className="px-3 py-4">
                      <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
{/* Pagination */}
<div className="mt-5 flex flex-wrap items-center justify-between gap-3">
  <p className="text-xs text-blue-200/50">
    Showing{" "}
    {filteredRecords.length === 0
      ? 0
      : (currentPage - 1) * recordsPerPage + 1}
    {" - "}
    {Math.min(currentPage * recordsPerPage, filteredRecords.length)}
    {" of "}
    {filteredRecords.length} records
  </p>

  <div className="flex items-center gap-2">
    <button
      onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
      disabled={currentPage === 1}
      className="rounded-lg border border-white/10 px-3 py-2 text-xs text-blue-100 disabled:cursor-not-allowed disabled:opacity-30"
    >
      Previous
    </button>

    <span className="px-2 text-xs text-cyan-300">
      Page {currentPage} of {Math.max(totalPages, 1)}
    </span>

    <button
      onClick={() =>
        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
      }
      disabled={currentPage >= totalPages || totalPages === 0}
      className="rounded-lg border border-white/10 px-3 py-2 text-xs text-blue-100 disabled:cursor-not-allowed disabled:opacity-30"
    >
      Next
    </button>
  </div>
</div>
      </div>

    </div>
  );
}
