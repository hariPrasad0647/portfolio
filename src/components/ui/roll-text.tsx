import { classNames } from "@/utility/classNames";

/**
 * Text that rolls up to a duplicate copy on hover of the closest `.group` parent.
 * Purely CSS, so it is cheap to use on every link.
 */
export default function RollText({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <span
      className={classNames(
        "relative inline-flex overflow-hidden leading-tight",
        className,
      )}
    >
      <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute left-0 top-full inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
      >
        {children}
      </span>
    </span>
  );
}
