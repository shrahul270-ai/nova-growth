export type DateFilterMode =
  | "all"
  | "today"
  | "last_7_days"
  | "this_month"
  | "specific_month"
  | "specific_date";

export interface AdminDateFilter {
  mode: DateFilterMode;
  specificDate: string; // YYYY-MM-DD
  specificMonth: string; // YYYY-MM
}

const IST_TIMEZONE = "Asia/Kolkata";

export function getISTDateKey(value?: string | Date | null): string {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  // en-CA formats reliably as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: IST_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function getISTMonthKey(value?: string | Date | null): string {
  const dayKey = getISTDateKey(value);
  return dayKey ? dayKey.slice(0, 7) : "";
}

export function getTodayIST(): string {
  return getISTDateKey(new Date());
}

export function getCurrentMonthIST(): string {
  return getISTMonthKey(new Date());
}

export function matchesAdminDateFilter(
  createdAt: string | undefined,
  filter: AdminDateFilter
): boolean {
  if (filter.mode === "all") return true;
  if (!createdAt) return false;

  const itemDay = getISTDateKey(createdAt);
  if (!itemDay) return false;

  const today = getTodayIST();
  const currentMonth = getCurrentMonthIST();

  switch (filter.mode) {
    case "today":
      return itemDay === today;
    case "this_month":
      return itemDay.slice(0, 7) === currentMonth;
    case "last_7_days": {
      const targetTime = new Date(createdAt).getTime();
      if (Number.isNaN(targetTime)) return false;
      const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
      return targetTime >= sevenDaysAgo;
    }
    case "specific_month":
      return Boolean(filter.specificMonth) && itemDay.slice(0, 7) === filter.specificMonth;
    case "specific_date":
      return Boolean(filter.specificDate) && itemDay === filter.specificDate;
    default:
      return true;
  }
}

export function formatAdminDateFilterLabel(filter: AdminDateFilter): string {
  switch (filter.mode) {
    case "all":
      return "All Time (Old & New)";
    case "today":
      return `Today (${getTodayIST()})`;
    case "last_7_days":
      return "Last 7 Days";
    case "this_month":
      return `This Month (${getCurrentMonthIST()})`;
    case "specific_month": {
      if (!filter.specificMonth) return "Select Month";
      const [y, m] = filter.specificMonth.split("-");
      const d = new Date(Number(y), Number(m) - 1, 1);
      return Number.isNaN(d.getTime())
        ? filter.specificMonth
        : d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    }
    case "specific_date": {
      if (!filter.specificDate) return "Select Date";
      const [y, m, d] = filter.specificDate.split("-");
      const dt = new Date(Number(y), Number(m) - 1, Number(d));
      return Number.isNaN(dt.getTime())
        ? filter.specificDate
        : dt.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    }
    default:
      return "All Time";
  }
}
