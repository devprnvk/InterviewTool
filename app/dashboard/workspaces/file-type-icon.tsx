import type { LucideIcon } from "lucide-react";
import { File, FileText, FileType, Presentation } from "lucide-react";
import { getFileTypeLabel } from "./documents-utils";

type Variant = {
  Icon: LucideIcon;
  iconClass: string;
  wrapClass: string;
};

function getVariant(fileName: string): Variant {
  const ext = fileName.split(".").pop()?.toLowerCase() ?? "";

  if (ext === "pdf") {
    return {
      Icon: FileText,
      iconClass: "text-red-600",
      wrapClass: "bg-red-50 ring-red-200/60",
    };
  }
  if (ext === "doc" || ext === "docx") {
    return {
      Icon: FileType,
      iconClass: "text-blue-600",
      wrapClass: "bg-blue-50 ring-blue-200/60",
    };
  }
  if (ext === "ppt" || ext === "pptx") {
    return {
      Icon: Presentation,
      iconClass: "text-orange-600",
      wrapClass: "bg-orange-50 ring-orange-200/60",
    };
  }
  if (ext === "txt") {
    return {
      Icon: FileText,
      iconClass: "text-slate-600",
      wrapClass: "bg-slate-100 ring-slate-200/70",
    };
  }

  return {
    Icon: File,
    iconClass: "text-slate-600",
    wrapClass: "bg-slate-100 ring-slate-200/70",
  };
}

export function FileTypeIcon({ fileName }: { fileName: string }) {
  const label = getFileTypeLabel(fileName);
  const { Icon, iconClass, wrapClass } = getVariant(fileName);

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 ring-1 ${wrapClass}`}
      title={label}
    >
      <Icon className={`h-5 w-5 shrink-0 ${iconClass}`} strokeWidth={1.75} aria-hidden />
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-800">
        {label}
      </span>
    </span>
  );
}
