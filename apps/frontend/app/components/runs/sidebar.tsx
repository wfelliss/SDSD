import { Run } from "@repo/database";
import { ArrowRight, ArrowLeft, CheckIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "app/lib/utils";
import { useState, useMemo } from "react";

// ----------------- Sidebar Menu Button -----------------
interface SidebarMenuButtonProps {
  run: Run;
  selectedRunIds: number[];
  setSelectedRunIds: (ids: number[]) => void;
}

function SidebarMenuButton({
  run,
  selectedRunIds,
  setSelectedRunIds,
}: SidebarMenuButtonProps) {
  const isSelected = selectedRunIds.includes(run.id);

  const toggle = () => {
    if (isSelected) {
      setSelectedRunIds(selectedRunIds.filter((id) => id !== run.id));
    } else if (selectedRunIds.length < 2) {
      setSelectedRunIds([...selectedRunIds, run.id]);
    }
  };

  return (
    <button
      className="w-full rounded-md group hover:bg-slate-100 flex justify-between items-center p-2"
      onClick={toggle}
    >
      <div className="flex items-center gap-2 w-full">
        <div
          className={cn(
            "size-4 border-accent-strong border-2 rounded group-hover:border-accent",
            isSelected && "bg-accent-strong"
          )}
        >
          {isSelected && (
            <CheckIcon className="size-full text-white" strokeWidth={4} />
          )}
        </div>
        <span className="text-sm truncate">{run.title}</span>
      </div>
    </button>
  );
}

// ----------------- Date Group -----------------
interface DateGroupProps {
  date: string;
  runs: Run[];
  selectedRunIds: number[];
  setSelectedRunIds: (ids: number[]) => void;
}

const DateGroup = ({ date, runs, selectedRunIds, setSelectedRunIds }: DateGroupProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const hasSelectedRuns = runs.some((run) => selectedRunIds.includes(run.id));

  return (
    <li className="flex flex-col gap-1">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 w-full text-left px-2 py-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider hover:bg-slate-100 rounded transition-colors"
      >
        <motion.span
          animate={{
            rotate: isOpen ? 90 : hasSelectedRuns ? 45 : 0
          }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="size-4 flex items-center shrink-0"
        >
          <ArrowRight className="size-4" />
        </motion.span>

        <span className="truncate">{date}</span>
        <span className="ml-auto bg-slate-200 text-slate-600 rounded-full px-2 py-0.5 text-[10px] shrink-0">
          {runs.length}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {(isOpen || hasSelectedRuns) && (
          <motion.ul
            key={isOpen ? "all" : "selected"}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="flex flex-col pl-2 border-l border-slate-200 ml-3 gap-1 overflow-hidden"
          >
            {(isOpen ? runs : runs.filter((run) => selectedRunIds.includes(run.id)))
              .map(run => (
                <motion.li
                  key={run.id}
                  layout
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <SidebarMenuButton run={run} selectedRunIds={selectedRunIds} setSelectedRunIds={setSelectedRunIds} />
                </motion.li>
              ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

// ----------------- Sidebar -----------------
interface SidebarProps {
  runs: Run[];
  selectedRunIds: number[];
  setSelectedRunIds: (ids: number[]) => void;
}

export function Sidebar({ runs, selectedRunIds, setSelectedRunIds }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState("");

  const filteredRuns = useMemo(() => {
    if (!query.trim()) return runs;
  
    const q = query.toLowerCase();
  
    return runs.filter((run) =>
      selectedRunIds.includes(run.id) ||
      (run.title ?? "").toLowerCase().includes(q) ||
      (run.location ?? "").toLowerCase().includes(q)
    );
  }, [runs, query, selectedRunIds]);
  // Group runs by date and return a sorted array of groups (newest first).
  const groupedRuns = useMemo(() => {
    const groups: Record<string, { dateObj: Date | null; runs: Run[] }> = {};

    filteredRuns.forEach((run) => {
      let dateKey = "Undated";
      let dateObj: Date | null = null;
      if (run.date) {
        dateObj = new Date(run.date);
        dateKey = dateObj.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        });
      }

      if (!groups[dateKey]) {
        groups[dateKey] = { dateObj, runs: [] };
      }
      groups[dateKey]!.runs.push(run);
    });

    // Convert to array, sort runs inside each group (newest first), then sort groups by date (newest first). "Undated" goes last.
    const groupedArray = Object.entries(groups).map(([key, entry]) => {
      const sortedRuns = entry.runs
        .map((run) => ({
          run,
          time: run.date ? new Date(run.date).getTime() : -Infinity,
        }))
        .sort((a, b) => b.time - a.time)
        .map(({ run }) => run);
      return { dateKey: key, dateObj: entry.dateObj, runs: sortedRuns };
    });

    groupedArray.sort((a, b) => {
      if (a.dateObj && b.dateObj) return b.dateObj.getTime() - a.dateObj.getTime();
      if (a.dateObj) return -1; // a has date, b is undated -> a before b
      if (b.dateObj) return 1; // b has date, a is undated -> b before a
      return 0;
    });

    return groupedArray;
  }, [filteredRuns]);

  return (
    <>
      <AnimatePresence mode="wait">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="bg-slate-50 border-r border-slate-100 text-slate-800 z-40 overflow-hidden fixed inset-0 md:sticky md:inset-auto md:top-0 md:h-screen md:shrink-0 md:w-64"
          >

            <div className="h-full flex flex-col w-full">
              {/* Header + title */}
              <div className="bg-dark blueprint text-on-dark">
                <div className="flex items-center gap-x-3 p-4">
                  <img className="size-14 shrink-0" src="/logo-full.png" alt="" />
                  <div className="flex flex-col gap-1.5">
                    <h1 className="heading-display text-lg leading-none">
                      Sheffield Downhill Racing
                    </h1>
                    <p className="label-mono text-on-dark-muted">Telemetry</p>
                  </div>
                  <button
                    onClick={() => setCollapsed(true)}
                    className="ml-auto p-2 bg-dark-raised rounded-full hover:bg-line-dark transition-colors md:hidden"
                  >
                    <ArrowLeft className="size-4" />
                  </button>
                </div>
                <div className="h-1 brand-gradient" />
              </div>
              <div className="p-4 flex flex-col gap-2">
                <h1 className="font-semibold text-xl text-slate-700 whitespace-nowrap">Select runs to compare</h1>
                <h2 className="text-sm text-slate-500 whitespace-nowrap">You can compare up to 2 runs</h2>
              </div>
              <div className="px-5 pb-4 focus:outline-none focus:ring-0">
                <input
                  type="search"
                  placeholder="Search runs…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full px-3 py-2 rounded border"
                />
              </div>


              {/* Scrollable runs list */}

              <div className="flex-1 overflow-y-auto px-4 pb-16 scrollbar-hide">
                <ul className="flex flex-col gap-2 w-full">
                  {runs.length === 0 ? (
                    <li className="text-slate-500 text-sm border-orange-400 border-l-2 bg-orange-400/10 px-2 py-1 rounded-xs">
                      No runs available - go ride your bike
                    </li>
                  ) : (
                    groupedRuns.map((group) => (
                      <DateGroup
                        key={group.dateKey}
                        date={group.dateKey}
                        runs={group.runs}
                        selectedRunIds={selectedRunIds}
                        setSelectedRunIds={setSelectedRunIds}
                      />
                    ))
                  )}
                </ul>
              </div>

              {/* Collapse button at bottom right of sidebar */}
              <div className="absolute bottom-4 right-4">
                <button
                  onClick={() => setCollapsed(true)}
                  className="p-2 bg-slate-200 rounded-full hover:bg-slate-300 transition-colors"
                >
                  <ArrowLeft className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Re-open button when collapsed (Fixed position is okay here as it floats over content) */}
      <AnimatePresence>
        {collapsed && (
          <motion.button
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setCollapsed(false)}
            className="fixed top-4 left-4 p-3 bg-dark text-on-dark rounded-full hover:bg-dark-raised z-50 shadow-lg"
          >
            <ArrowRight className="size-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}