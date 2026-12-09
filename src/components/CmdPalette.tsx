"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import Fuse from "fuse.js";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  ArrowUpRight,
  Command as CommandIcon,
  FileText,
  NotebookPen,
  Search,
} from "lucide-react";
import type { Route } from "next";
import { usePathname, useRouter } from "next/navigation";

export type PaletteItemType = "route" | "project" | "note";

export interface PaletteItem {
  id: string;
  title: string;
  subtitle?: string;
  href: string;
  type: PaletteItemType;
  tags?: string[];
}

interface CmdPaletteProps {
  items: PaletteItem[];
}

const icons: Record<PaletteItemType, React.ReactNode> = {
  route: <CommandIcon className="size-4 text-hud-accent" />,
  project: <FileText className="size-4 text-hud-accent" />,
  note: <NotebookPen className="size-4 text-hud-accent" />,
};

export function CmdPalette({ items }: CmdPaletteProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const fuse = useMemo(
    () =>
      new Fuse(items, {
        keys: ["title", "subtitle", "tags"],
        threshold: 0.3,
      }),
    [items],
  );

  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    if (!query.trim()) return items;
    return fuse.search(query).map((result) => result.item);
  }, [query, fuse, items]);

  const onKeyDown = useCallback((event: KeyboardEvent) => {
    const isMac =
      typeof navigator !== "undefined" &&
      navigator.platform.toLowerCase().includes("mac");
    if (
      (isMac && event.metaKey && event.key.toLowerCase() === "k") ||
      (!isMac && event.ctrlKey && event.key.toLowerCase() === "k")
    ) {
      event.preventDefault();
      setOpen((value) => !value);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);

  useEffect(() => {
    if (!open) {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const handleSelect = useCallback(
    (item: PaletteItem) => {
      setOpen(false);
      router.push(item.href as Route);
    },
    [router],
  );

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="absolute right-3 top-3 flex size-9 items-center justify-center gap-2 rounded-md border border-hud-border/70 bg-hud-surface-alt/80 text-sm text-hud-subtle transition hover:border-hud-accent/60 hover:text-hud-text sm:static sm:size-auto sm:px-4 sm:py-2"
          aria-label="Search portfolio"
        >
          <Search className="size-4 text-hud-accent" />
          <span className="hidden sm:inline">Search</span>
          <span className="hidden rounded bg-hud-border/80 px-2 py-0.5 text-[10px]  text-hud-subtle md:inline">⌘K</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-x-0 top-[10%] z-50 mx-auto w-full max-w-2xl">
          <Dialog.Title className="sr-only">Search portfolio</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search projects, notes, and pages.
          </Dialog.Description>
          <Command
            label="Search portfolio"
            shouldFilter={false}
            className="hud-panel overflow-hidden rounded-lg bg-hud-surface/95 shadow-xl"
          >
            <div className="flex items-center gap-2 border-b border-hud-border/60 p-3 text-sm">
              <CommandIcon className="size-4 text-hud-accent" />
              <Command.Input
                placeholder="Search projects, notes, or routes..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-hud-subtle"
                value={query}
                onValueChange={setQuery}
                autoFocus
              />
              <span className="rounded bg-hud-border/80 px-2 py-1 text-[10px]  text-hud-subtle">
                ⌘K
              </span>
            </div>
            <Command.List className="max-h-[420px] overflow-y-auto">
              <Command.Empty className="p-6 text-sm text-hud-subtle">
                No matches. Try a different keyword.
              </Command.Empty>
              {results.length > 0 ? (
                <Command.Group className="space-y-1 p-2">
                  {results.map((item) => (
                    <Command.Item
                      key={item.id}
                      value={`${item.type}-${item.title}`}
                      className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm outline-none transition-colors hover:bg-hud-border/40 aria-selected:bg-hud-border/50"
                      onSelect={() => handleSelect(item)}
                    >
                      <div className="flex flex-1 items-center gap-3">
                        <span className="flex size-8 items-center justify-center rounded-lg bg-hud-border/40">
                          {icons[item.type]}
                        </span>
                        <span className="flex flex-col">
                          <span className="font-medium text-hud-text">
                            {item.title}
                          </span>
                          {item.subtitle ? (
                            <span className="text-xs text-hud-subtle">
                              {item.subtitle}
                            </span>
                          ) : null}
                        </span>
                      </div>
                      <ArrowUpRight className="size-4 text-hud-border transition group-hover:text-hud-accent" />
                    </Command.Item>
                  ))}
                </Command.Group>
              ) : null}
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
