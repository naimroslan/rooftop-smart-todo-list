import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { DropdownProps } from "~/types/dropdown.type";

const panelBaseClass =
  "overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg";

const Dropdown = ({
  options,
  value,
  onChange,
  placeholder = "Select…",
  trigger,
  align = "right",
  triggerClassName,
  panelMinWidth = "min-w-[10rem]",
  modal = false,
  showActive = true,
}: DropdownProps) => {
  const [open, setOpen] = useState(false);
  const [panelPosition, setPanelPosition] = useState({
    top: 0,
    right: 0,
    left: 0,
  });

  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && modal && wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect();
      setPanelPosition({
        top: rect.bottom + 4,
        right: window.innerWidth - rect.right,
        left: rect.left,
      });
    }
  }, [open, modal]);

  useEffect(() => {
    if (!modal) {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          wrapperRef.current &&
          event.target instanceof Node &&
          !wrapperRef.current.contains(event.target)
        ) {
          setOpen(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [modal]);

  useEffect(() => {
    if (modal && open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [modal, open]);

  const selectedOption =
    value != null ? options.find((o) => o.value === value) : null;

  const selectedLabel = selectedOption?.label ?? null;

  const select = (next: string | number) => {
    onChange(next);
    setOpen(false);
  };

  const close = () => setOpen(false);

  const panelContent = (
    <div
      className={`${panelBaseClass} ${panelMinWidth} ${
        modal
          ? "fixed z-9999"
          : `absolute top-full z-10 mt-1 ${
              align === "right" ? "right-0" : "left-0"
            }`
      }`}
      style={
        modal
          ? {
              top: panelPosition.top,
              ...(align === "right"
                ? { right: panelPosition.right, left: "auto" }
                : { left: panelPosition.left, right: "auto" }),
            }
          : undefined
      }
    >
      {options.length === 0 ? (
        <p className="px-3 py-2 text-sm text-slate-500">No options</p>
      ) : (
        options.map((opt) => (
          <button
            key={String(opt.value)}
            type="button"
            className="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100"
            onClick={() => select(opt.value)}
          >
            {opt.label}
            {showActive && value === opt.value && (
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                Active
              </span>
            )}
          </button>
        ))
      )}
    </div>
  );

  return (
    <div ref={wrapperRef} className="relative">
      {trigger ? (
        <div
          onClick={() => setOpen((v) => !v)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOpen((v) => !v);
            }
          }}
          role="button"
          tabIndex={0}
          className="inline-block"
        >
          {trigger({ open, selectedLabel })}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={
            triggerClassName ??
            "flex w-full items-center justify-between rounded-full border border-slate-300 bg-white px-3 py-1.5 pr-10 text-left text-sm text-slate-900"
          }
        >
          {selectedLabel ?? placeholder}
        </button>
      )}

      {open &&
        (modal && typeof document !== "undefined"
          ? createPortal(
              <>
                <div
                  role="presentation"
                  className="fixed inset-0 z-9998"
                  onClick={close}
                  onMouseDown={close}
                />
                {panelContent}
              </>,
              document.body,
            )
          : panelContent)}
    </div>
  );
};

export default Dropdown;
