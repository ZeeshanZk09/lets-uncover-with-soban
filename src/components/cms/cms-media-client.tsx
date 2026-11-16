"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Image as ImageIcon,
  Search,
  UploadCloud,
  Copy,
  Check,
  X,
  Trash2,
  ExternalLink,
  Layers,
  FileCheck,
} from "lucide-react";
import type { CmsMediaAsset } from "@/types";
import { Badge } from "@/components/ui/badge";

interface CmsMediaClientProps {
  initialAssets: CmsMediaAsset[];
}

export function CmsMediaClient({ initialAssets }: Readonly<CmsMediaClientProps>) {
  const [assets, setAssets] = useState<CmsMediaAsset[]>(initialAssets);
  const [search, setSearch] = useState("");
  const [selectedAsset, setSelectedAsset] = useState<CmsMediaAsset | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const formatFileSize = (bytes: number) => {
    return `${Math.round(bytes / 1024)} KB`;
  };

  const handleCopy = (asset: CmsMediaAsset) => {
    navigator.clipboard?.writeText(asset.url);
    setCopiedId(asset.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSimulateUpload = () => {
    const newAsset: CmsMediaAsset = {
      id: `media-${Date.now()}`,
      name: "Launch Campaign Banner",
      filename: `banner-launch-${Date.now().toString().slice(-4)}.webp`,
      url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
      type: "image",
      size: "245 KB",
      mimeType: "image/webp",
      fileSizeBytes: 245000,
      width: 1200,
      height: 675,
      dimensions: { width: 1200, height: 675 },
      altText: "New Campaign Media Asset",
      uploadedAt: new Date().toISOString(),
      usageCount: 1,
    };

    setAssets([newAsset, ...assets]);
    setIsUploading(false);
  };

  const filtered = assets.filter((a) => {
    return (
      search === "" ||
      a.filename.toLowerCase().includes(search.toLowerCase()) ||
      a.altText.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="bg-surface rounded-xl border border-border p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search assets by filename or alt text..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <button
          onClick={() => setIsUploading(true)}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1.5 shadow-sm"
        >
          <UploadCloud className="h-4 w-4" />
          <span>Upload Media</span>
        </button>
      </div>

      {/* Upload Modal Mock */}
      {isUploading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-surface rounded-2xl border border-border shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-foreground">Upload Media Asset</h3>
              <button
                onClick={() => setIsUploading(false)}
                className="p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              onClick={handleSimulateUpload}
              className="border-2 border-dashed border-border hover:border-primary/50 rounded-xl p-8 text-center cursor-pointer transition-colors bg-surface-muted/30 hover:bg-surface-muted/60 space-y-2"
            >
              <UploadCloud className="h-10 w-10 mx-auto text-primary" />
              <p className="text-xs font-semibold text-foreground">
                Click to select or drop images here
              </p>
              <p className="text-[11px] text-muted-foreground">
                Supports WebP, AVIF, PNG, JPG (max 10MB)
              </p>
            </div>

            <p className="text-[11px] text-muted-foreground text-center">
              Frontend demonstration. Real CDN file uploads will connect in backend phase.
            </p>
          </div>
        </div>
      )}

      {/* Assets Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filtered.map((asset) => {
          const isCopied = copiedId === asset.id;
          return (
            <div
              key={asset.id}
              onClick={() => setSelectedAsset(asset)}
              className="group bg-surface rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all cursor-pointer shadow-sm flex flex-col"
            >
              <div className="relative aspect-video w-full bg-surface-muted overflow-hidden">
                <Image
                  src={asset.url}
                  alt={asset.altText}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 16vw"
                />
              </div>

              <div className="p-2.5 space-y-1 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-foreground truncate" title={asset.filename}>
                    {asset.filename}
                  </p>
                  <p className="text-[10px] text-muted-foreground truncate">{asset.altText}</p>
                </div>

                <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-1 border-t border-border/40">
                  <span>{asset.size ?? formatFileSize(asset.fileSizeBytes ?? 0)}</span>
                  <span className="uppercase">{asset.mimeType.split("/")[1]}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Asset Detail Drawer / Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-surface rounded-2xl border border-border shadow-2xl max-w-lg w-full overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="text-xs font-semibold text-muted-foreground truncate max-w-xs">
                {selectedAsset.filename}
              </span>
              <button
                onClick={() => setSelectedAsset(null)}
                className="p-1 text-muted-foreground hover:text-foreground rounded"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-border bg-black">
                <Image
                  src={selectedAsset.url}
                  alt={selectedAsset.altText}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded-lg bg-surface-muted">
                  <span className="text-muted-foreground block text-[10px]">Dimensions</span>
                  <span className="font-semibold text-foreground">
                    {selectedAsset.dimensions?.width ?? selectedAsset.width ?? 1200} &times; {selectedAsset.dimensions?.height ?? selectedAsset.height ?? 675} px
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-surface-muted">
                  <span className="text-muted-foreground block text-[10px]">File Size</span>
                  <span className="font-semibold text-foreground">
                    {selectedAsset.size ?? formatFileSize(selectedAsset.fileSizeBytes ?? 0)}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-xs font-semibold text-foreground">Alt Text (Accessibility)</span>
                <input
                  type="text"
                  value={selectedAsset.altText}
                  onChange={(e) =>
                    setSelectedAsset({ ...selectedAsset, altText: e.target.value })
                  }
                  className="w-full text-xs p-2 rounded-lg border border-input bg-background"
                />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-semibold text-foreground">Asset CDN URL</span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={selectedAsset.url}
                    className="w-full text-xs font-mono p-2 rounded-lg border border-input bg-surface-muted/50 text-muted-foreground"
                  />
                  <button
                    onClick={() => handleCopy(selectedAsset)}
                    className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-1 shrink-0"
                  >
                    {copiedId === selectedAsset.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-border flex justify-end">
              <button
                onClick={() => setSelectedAsset(null)}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
