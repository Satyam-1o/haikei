export const SORT_OPTIONS = [
  { label: "Latest", value: "date_added" },
  { label: "Toplist", value: "toplist" },
  { label: "Most Viewed", value: "views" },
  { label: "Most Favorited", value: "favorites" },
  { label: "Relevance", value: "relevance" },
  { label: "Random", value: "random" },
] as const;

export const TOP_RANGE_OPTIONS = [
  { label: "1 Day", value: "1d" },
  { label: "3 Days", value: "3d" },
  { label: "1 Week", value: "1w" },
  { label: "1 Month", value: "1M" },
  { label: "3 Months", value: "3M" },
  { label: "6 Months", value: "6M" },
  { label: "1 Year", value: "1y" },
] as const;
