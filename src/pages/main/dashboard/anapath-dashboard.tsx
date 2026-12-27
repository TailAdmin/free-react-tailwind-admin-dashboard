
import { PageMeta } from "@/components/shared/page-meta";
import Calendar from "@/pages/main/calendar/calendar";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/palette.css";
import "@fullcalendar/react/themes/classic/theme.css";

const overviewCards = [
  {
    title: "Received Specimens",
    value: "—",
    description: "Total specimens received",
    accent: "from-cyan-400 to-blue-500",
    glow: "hover:shadow-cyan-400/10",
  },
  {
    title: "Pending Cases",
    value: "—",
    description: "Cases awaiting action",
    accent: "from-blue-400 to-indigo-500",
    glow: "hover:shadow-blue-400/10",
  },
  {
    title: "Completed Cases",
    value: "—",
    description: "Cases completed",
    accent: "from-cyan-300 to-teal-400",
    glow: "hover:shadow-teal-400/10",
  },
  {
    title: "Active Staff",
    value: "—",
    description: "Registered staff members",
    accent: "from-violet-400 to-blue-500",
    glow: "hover:shadow-violet-400/10",
  },
];

const panelClass =
  "relative overflow-hidden rounded-2xl border border-cyan-300/15 bg-gradient-to-br from-[#123453]/75 via-[#0B2542]/85 to-[#091B33]/90 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-2xl";

export default function AnaPathDashboard() {
  return (
    <>
      <PageMeta
        title="AnaPath JPMP Dashboard"
        description="AnaPath JPMP Dashboard Overview"
      />

      <main className="relative isolate min-h-screen overflow-hidden rounded-2xl bg-[#06152B] p-4 text-white sm:p-5 lg:p-7">

        {/* Background Effects */}
        <div className="pointer-events-none absolute -top-40 right-[-100px] -z-10 h-[420px] w-[420px] rounded-full bg-cyan-400/[0.08] blur-[110px]" />
        <div className="pointer-events-none absolute left-[-150px] top-[35%] -z-10 h-[380px] w-[380px] rounded-full bg-blue-500/[0.08] blur-[120px]" />
        <div className="pointer-events-none absolute bottom-[-150px] right-[20%] -z-10 h-[350px] w-[350px] rounded-full bg-violet-500/[0.04] blur-[120px]" />

        <div className="relative space-y-6">

          {/* Welcome Section */}
          <section className="relative overflow-hidden rounded-2xl border border-cyan-300/15 bg-gradient-to-r from-[#123B5C]/80 via-[#0D2D4D]/75 to-[#0A203B]/80 px-5 py-7 shadow-[0_8px_35px_rgba(0,0,0,0.2)] backdrop-blur-2xl sm:px-7 lg:py-9">
            <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-cyan-400/[0.07] to-transparent" />

            <div className="relative">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
                <p className="text-xs font-bold tracking-[0.25em] text-cyan-300">
                  ANAPATH JPMP
                </p>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Dashboard Overview
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blue-100/65 sm:text-base">
                Welcome to AnaPath JPMP Laboratory Management System.
              </p>

              <div className="mt-5 h-px w-24 bg-gradient-to-r from-cyan-300 to-transparent" />
            </div>
          </section>

          {/* Overview Cards */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-5 w-1 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
              <h2 className="text-sm font-semibold tracking-wide text-blue-50">
                Laboratory Overview
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {overviewCards.map((card) => (
                <div
                  key={card.title}
                  className={`group relative overflow-hidden rounded-2xl border border-cyan-300/15 bg-gradient-to-br from-[#153958]/80 to-[#0A203A]/90 p-5 shadow-[0_8px_25px_rgba(0,0,0,0.16)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-xl ${card.glow}`}
                >
                  <div
                    className={`absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r ${card.accent} opacity-80`}
                  />

                  <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-cyan-300/[0.04] blur-2xl transition-all duration-300 group-hover:bg-cyan-300/[0.09]" />

                  <div className="relative">
                    <p className="text-sm font-medium text-blue-100/65">
                      {card.title}
                    </p>

                    <h3 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                      {card.value}
                    </h3>

                    <p className="mt-2 text-xs text-blue-200/45">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Main Dashboard Sections */}
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

            <div className={`${panelClass} min-h-[280px] p-5 sm:p-6`}>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-8 w-1 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.45)]" />
                <h3 className="text-base font-semibold text-white sm:text-lg">
                  Specimen Statistics
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-blue-100/55">
                Monthly specimen statistics will appear here.
              </p>

              <div className="mt-7 flex h-36 items-center justify-center rounded-xl border border-dashed border-cyan-300/15 bg-[#06152B]/35">
                <p className="text-xs tracking-wide text-blue-200/35">
                  Statistics visualization area
                </p>
              </div>
            </div>

            <div className={`${panelClass} min-h-[280px] p-5 sm:p-6`}>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-8 w-1 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.45)]" />
                <h3 className="text-base font-semibold text-white sm:text-lg">
                  Recent Activities
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-blue-100/55">
                Recent laboratory activities will appear here.
              </p>

              <div className="mt-7 flex h-36 items-center justify-center rounded-xl border border-dashed border-blue-300/15 bg-[#06152B]/35">
                <p className="text-xs tracking-wide text-blue-200/35">
                  Activity records will appear here
                </p>
              </div>
            </div>

          </section>

          {/* Pending Actions */}
          <section className={`${panelClass} min-h-[180px] p-5 sm:p-6`}>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-8 w-1 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.45)]" />
              <h3 className="text-base font-semibold text-white sm:text-lg">
                Pending Actions
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-blue-100/55">
              Pending tasks and corrective actions will appear here.
            </p>
          </section>

          {/* Calendar */}
          <section className={`${panelClass} p-4 sm:p-6`}>
            <div className="mb-5 flex items-center gap-3">
              <div className="h-8 w-1 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.45)]" />
              <div>
                <h3 className="text-base font-semibold text-white sm:text-lg">
                  Calendar & Upcoming Events
                </h3>
                <p className="mt-1 text-xs text-blue-200/45">
                  Laboratory schedules and upcoming activities
                </p>
              </div>
            </div>

            <Calendar />
          </section>

        </div>
      </main>
    </>
  );
}
