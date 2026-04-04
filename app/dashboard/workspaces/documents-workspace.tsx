"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Upload,
  Search,
  Eye,
  Trash2,
  FileText,
  Loader2,
  FilePlus
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  formatBytes,
  formatDate,
  isAllowedFile,
  maxFileSizeBytes,
  sanitizeFilename,
} from "./documents-utils";
import { FileTypeIcon } from "./file-type-icon";

type UserDocumentRow = {
  id: string;
  user_id: string;
  storage_path: string;
  original_filename: string;
  file_size_bytes: number;
  mime_type: string | null;
  created_at: string;
};

export function DocumentsWorkspace() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [rows, setRows] = useState<UserDocumentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);

  const loadDocuments = useCallback(async () => {
    const supabase = createClient();
    setError(null);
    const { data, error: qErr } = await supabase
      .from("user_documents")
      .select("*")
      .order("created_at", { ascending: false });

    if (qErr) {
      setError(qErr.message);
      setRows([]);
    } else {
      setRows((data as UserDocumentRow[]) ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) =>
      r.original_filename.toLowerCase().includes(q),
    );
  }, [rows, search]);

  async function uploadFiles(files: FileList | File[]) {
    const list = Array.from(files);
    if (list.length === 0) return;

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setError("You must be signed in to upload.");
      return;
    }

    setUploading(true);
    setError(null);

    try {
      for (const file of list) {
        if (!isAllowedFile(file)) {
          setError(
            `Skipped “${file.name}”: only PDF, DOC/DOCX, PPT/PPTX, TXT up to 10 MB.`,
          );
          continue;
        }

        const docId = crypto.randomUUID();
        const safe = sanitizeFilename(file.name);
        const storagePath = `${user.id}/${docId}_${safe}`;

        const { error: upErr } = await supabase.storage
          .from("documents")
          .upload(storagePath, file, {
            cacheControl: "3600",
            upsert: false,
            contentType: file.type || undefined,
          });

        if (upErr) {
          setError(upErr.message);
          return;
        }

        const { error: insErr } = await supabase.from("user_documents").insert({
          id: docId,
          user_id: user.id,
          storage_path: storagePath,
          original_filename: file.name,
          file_size_bytes: file.size,
          mime_type: file.type || null,
        });

        if (insErr) {
          await supabase.storage.from("documents").remove([storagePath]);
          setError(insErr.message);
          return;
        }
      }
    } finally {
      setUploading(false);
      await loadDocuments();
    }
  }

  async function handleView(row: UserDocumentRow) {
    const supabase = createClient();
    setActionId(row.id);
    setError(null);
    const { data, error: urlErr } = await supabase.storage
      .from("documents")
      .createSignedUrl(row.storage_path, 3600);

    setActionId(null);

    if (urlErr || !data?.signedUrl) {
      setError(urlErr?.message ?? "Could not open file.");
      return;
    }
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  }

  async function handleDelete(row: UserDocumentRow) {
    if (!confirm(`Delete “${row.original_filename}”?`)) return;

    const supabase = createClient();
    setActionId(row.id);
    setError(null);

    const { error: stErr } = await supabase.storage
      .from("documents")
      .remove([row.storage_path]);

    if (stErr) {
      setError(stErr.message);
      setActionId(null);
      return;
    }

    const { error: delErr } = await supabase
      .from("user_documents")
      .delete()
      .eq("id", row.id);

    setActionId(null);

    if (delErr) {
      setError(delErr.message);
      return;
    }

    await loadDocuments();
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.length) {
      void uploadFiles(e.dataTransfer.files);
    }
  }

  return (
    <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl ">
        <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/50 to-blue-500 ring-1 ring-violet-300/40">
              <FilePlus
                className="h-7 w-7 text-gray-50"
                strokeWidth={1.75}
                aria-hidden
              />
        </span>
        <h1 className="ml-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          My Documents &amp; Assets
        </h1>
        </div>
        <p className="mt-4 font-light italic text-slate-500">
          Documents and assets you need for your calls will be displayed here.
        </p>
        <div
          className="mt-6 h-[5px] w-full shrink-0 bg-gradient-to-r from-blue-300 to-blue-400 via-purple-300 to-transparent"
          aria-hidden
        />

        <div className="mt-6">
          <div
            className="rounded-2xl bg-slate-50/80 shadow-xl/50 shadow-blue-200"
            onDragEnter={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setDragActive(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (e.currentTarget === e.target) setDragActive(false);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onDrop={onDrop}
          >
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className={`flex min-h-[180px] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-white/60 bg-white/45 px-6 py-10 text-center backdrop-blur-xl transition-colors sm:min-h-[200px] ${
                dragActive ? "bg-white/60 ring-5 ring-blue-300" : ""
              } disabled:cursor-not-allowed disabled:opacity-70`}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                multiple
                accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,text/plain"
                onChange={(e) => {
                  if (e.target.files?.length) void uploadFiles(e.target.files);
                  e.target.value = "";
                }}
              />
              {uploading ? (
                <Loader2 className="h-12 w-12 animate-spin text-violet-600" />
              ) : (
                <Upload
                  className="h-12 w-12 text-blue-400/90"
                  strokeWidth={1.5}
                />
              )}
              <div>
                <p className="text-base font-semibold text-slate-900">
                  Drop files here or click to upload
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  PDF, PPT, DOCX, TXT at max{" "}
                  {formatBytes(maxFileSizeBytes())} per file
                </p>
              </div>
            </button>
          </div>
        </div>

        {error ? (
          <p
            className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        <section className="mt-10 bg-white rounded-2xl border-2 border-slate-300/90 p-4 shadow-lg shadow-slate-300/50">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
             {/* Left side: title + description stacked */}
              <div className="flex flex-col">
                <h2 className="text-2xl font-bold text-slate-900">
                 Attached Files
                </h2>
                <p className="text-medium text-slate-500">
                 Here you can find all the files you have uploaded.
                </p>
              </div>
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden
              />
              <input
                type="search"
                placeholder="Search by file name…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200/80 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400/30"
              />
            </div>
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/80 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-white">
                    <th className="px-4 py-3  font-bold text-slate-700">
                      File name
                    </th>
                    <th className="px-4 py-3  font-bold text-slate-700">
                      Type
                    </th>
                    <th className="px-4 py-3  font-weight:700 text-slate-700">
                      Size
                    </th>
                    <th className="px-4 py-3 font-bold text-slate-700">
                      Date added
                    </th>
                    <th className="px-4 py-3 text-center font-bold text-slate-700">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-4 py-12 text-center text-slate-500"
                      >
                        <Loader2 className="mx-auto h-8 w-8 animate-spin text-violet-500" />
                      </td>
                    </tr>
                  ) : filtered.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-4 py-12 text-center text-slate-500 font-light"
                      >
                        <FileText className="mx-auto mb-2 h-10 w-10 text-slate-300" />
                        {search.trim()
                          ? "No files match your search."
                          : "No files yet. Upload documents above."}
                      </td>
                    </tr>
                  ) : (
                    filtered.map((row) => (
                      <tr
                        key={row.id}
                        className="border-b border-slate-200/90 bg-white transition-colors hover:bg-slate-50/90 font-mono"
                      >
                        <td className="max-w-[220px] truncate px-4 py-3 font-medium text-slate-900">
                          {row.original_filename}
                        </td>
                        <td className="px-4 py-3 ">
                          <FileTypeIcon fileName={row.original_filename} />
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                          {formatBytes(row.file_size_bytes)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                          {formatDate(row.created_at)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              title="View"
                              disabled={actionId === row.id}
                              onClick={() => void handleView(row)}
                              className="rounded-lg p-2 text-blue-500 flex items-center gap-2 transition-colors hover:bg-blue-100 hover:text-blue-500 disabled:opacity-50"
                            >
                              {actionId === row.id ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Eye className="h-6 w-6 text-blue-500" />
                                
                              )}
                              <span className="text-sm font-medium">View</span>
                            </button>
                            <button
                              type="button"
                              title="Delete"
                              disabled={actionId === row.id}
                              onClick={() => void handleDelete(row)}
                              className="rounded-lg p-2 text-red-600 flex items-center gap-2 transition-colors hover:bg-red-100 hover:text-red-800 disabled:opacity-50"
                            >
                              <Trash2 className="h-6 w-6" />
                              <span className="text-sm font-medium">Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
