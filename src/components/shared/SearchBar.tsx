import { Search } from "lucide-react";
import Form from "next/form";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/Input";

export function SearchBar({
  defaultValue,
  placeholder = "Search articles, topics, tags…",
  className,
  hiddenParams,
}: {
  defaultValue?: string;
  placeholder?: string;
  className?: string;
  /** Extra query params to preserve on submit (e.g. active category). */
  hiddenParams?: Record<string, string | undefined>;
}) {
  return (
    <Form action="/explore" role="search" className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
      <Input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-label="Search news"
        className="pl-9"
      />
      {hiddenParams &&
        Object.entries(hiddenParams).map(([key, value]) =>
          value ? <input key={key} type="hidden" name={key} value={value} /> : null,
        )}
    </Form>
  );
}
