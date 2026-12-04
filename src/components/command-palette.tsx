import {
  Fragment,
  KeyboardEvent,
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/router";

import { Dialog, Transition } from "@headlessui/react";
import { useTheme } from "next-themes";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  CornerDownLeftIcon,
  FolderGit2Icon,
  HomeIcon,
  MailIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  UserIcon,
} from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { siteMetadata } from "@/data/siteMetaData.mjs";
import { useCopy } from "@/hooks/useCopy";
import { classNames } from "@/utility/classNames";

type Command = {
  id: string;
  group: "Navigate" | "Actions" | "Elsewhere";
  label: string;
  hint?: string;
  keywords?: string;
  icon: ReactNode;
  /** Return true to keep the palette open after running. */
  run: () => void | boolean;
};

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onOpenContact,
}: CommandPaletteProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { copied, copy } = useCopy();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const go = (href: string) => {
    if (router.pathname !== href)
      router.push(href, undefined, { scroll: false });
  };
  const external = (href: string) => {
    window.open(href, "_blank", "noopener");
  };

  const commands: Command[] = useMemo(
    () => [
      {
        id: "home",
        group: "Navigate",
        label: "Home",
        hint: "/",
        icon: <HomeIcon />,
        run: () => go("/"),
      },
      {
        id: "about",
        group: "Navigate",
        label: "About",
        hint: "/about",
        keywords: "experience education bio",
        icon: <UserIcon />,
        run: () => go("/about"),
      },
      {
        id: "projects",
        group: "Navigate",
        label: "Projects",
        hint: "/projects",
        keywords: "work portfolio",
        icon: <FolderGit2Icon />,
        run: () => go("/projects"),
      },
      {
        id: "contact",
        group: "Actions",
        label: "Send a message",
        keywords: "contact email hire",
        icon: <MailIcon />,
        run: () => onOpenContact(),
      },
      {
        id: "copy",
        group: "Actions",
        label: copied ? "Email copied!" : "Copy email address",
        hint: siteMetadata.email,
        keywords: "mail clipboard",
        icon: copied ? <CheckIcon /> : <CopyIcon />,
        run: () => {
          copy(siteMetadata.email);
          return true;
        },
      },
      {
        id: "theme",
        group: "Actions",
        label: `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`,
        keywords: "dark light mode appearance",
        icon: resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />,
        run: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          return true;
        },
      },
      {
        id: "github",
        group: "Elsewhere",
        label: "GitHub",
        hint: "hariPrasad0647",
        keywords: "code source",
        icon: <GithubIcon />,
        run: () => external(siteMetadata.github),
      },
      {
        id: "linkedin",
        group: "Elsewhere",
        label: "LinkedIn",
        hint: "byrojuhariprasad",
        icon: <LinkedinIcon />,
        run: () => external(siteMetadata.linkedin),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [copied, resolvedTheme, router.pathname],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.hint ?? ""} ${c.keywords ?? ""} ${c.group}`
        .toLowerCase()
        .includes(q),
    );
  }, [commands, query]);

  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const execute = (cmd?: Command) => {
    if (!cmd) return;
    const keepOpen = cmd.run();
    if (!keepOpen) onClose();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(filtered[active]);
    }
  };

  let lastGroup = "";

  return (
    <Transition show={open} as={Fragment}>
      <Dialog as="div" className="relative z-[200]" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-background/60 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 flex items-start justify-center p-4 pt-[12vh]">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95 translate-y-4"
            enterTo="opacity-100 scale-100 translate-y-0"
            leave="ease-in duration-150"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <Dialog.Panel className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-2xl shadow-black/30">
              <Dialog.Title className="sr-only">Command menu</Dialog.Title>
              <div className="flex items-center gap-3 border-b border-border px-5">
                <SearchIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Where to? Type a command or search…"
                  className="h-14 w-full border-0 bg-transparent px-0 text-base placeholder:text-muted-foreground focus:ring-0"
                  role="combobox"
                  aria-expanded
                  aria-controls="command-list"
                  aria-activedescendant={
                    filtered[active] ? `cmd-${filtered[active].id}` : undefined
                  }
                />
                <kbd className="rounded-md border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  ESC
                </kbd>
              </div>

              <ul
                ref={listRef}
                id="command-list"
                role="listbox"
                className="max-h-[50vh] overflow-y-auto p-2"
              >
                {filtered.length === 0 && (
                  <li className="px-4 py-10 text-center text-sm text-muted-foreground">
                    Nothing matches “{query}”.
                  </li>
                )}
                {filtered.map((cmd, i) => {
                  const showGroup = cmd.group !== lastGroup;
                  lastGroup = cmd.group;
                  const isActive = i === active;
                  return (
                    <Fragment key={cmd.id}>
                      {showGroup && (
                        <li
                          role="presentation"
                          className="eyebrow px-3 pb-1.5 pt-3 !text-[10px]"
                        >
                          {cmd.group}
                        </li>
                      )}
                      <li
                        id={`cmd-${cmd.id}`}
                        role="option"
                        aria-selected={isActive}
                        data-index={i}
                        onMouseMove={() => setActive(i)}
                        onClick={() => execute(cmd)}
                        className={classNames(
                          "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                          isActive
                            ? "bg-accent text-accent-foreground"
                            : "text-foreground",
                        )}
                      >
                        <span
                          className={classNames(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg [&>svg]:h-4 [&>svg]:w-4",
                            isActive
                              ? "bg-accent-foreground/10"
                              : "bg-foreground/5",
                          )}
                        >
                          {cmd.icon}
                        </span>
                        <span className="flex-1 font-medium">{cmd.label}</span>
                        {cmd.hint && (
                          <span
                            className={classNames(
                              "hidden truncate font-mono text-xs sm:block",
                              isActive
                                ? "text-accent-foreground/70"
                                : "text-muted-foreground",
                            )}
                          >
                            {cmd.hint}
                          </span>
                        )}
                        {isActive &&
                          (cmd.group === "Elsewhere" ? (
                            <ArrowUpRightIcon className="h-4 w-4" />
                          ) : (
                            <CornerDownLeftIcon className="h-4 w-4" />
                          ))}
                      </li>
                    </Fragment>
                  );
                })}
              </ul>

              <div className="flex items-center justify-between border-t border-border px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                <span>↑ ↓ to move · ↵ to select</span>
                <span>⌘ / Ctrl + K</span>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
