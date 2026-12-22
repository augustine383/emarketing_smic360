
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check, Trash2, Mail, Code, CopyPlus, Maximize2, Star, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { EmailTemplate } from '@/lib/templates';
import { toGmailHtml } from '@/lib/gmail';
import { openHtmlInNewTab } from '@/lib/open-preview';
import { Badge } from "@/components/ui/badge";
import { UserAccount } from '@/lib/auth';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface TemplateCardProps {
  template: EmailTemplate;
  currentUser: UserAccount;
  onUpdate: (updatedTemplate: EmailTemplate) => void;
  onReset: (id: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (template: EmailTemplate) => void;
  onSelect?: () => void;
}

export function TemplateCard({ template, currentUser, onUpdate, onReset, onDelete, onDuplicate, onSelect }: TemplateCardProps) {
  const [isCopied, setIsCopied] = useState(false);
  const [isGmailCopied, setIsGmailCopied] = useState(false);
  const { toast } = useToast();

  const canDelete = currentUser.role === 'Admin';

  const handleOpenInNewTab = (e: React.MouseEvent) => {
    e.stopPropagation();
    const opened = openHtmlInNewTab(template.html);
    if (opened) {
      toast({ title: "Preview Opened", description: `${template.title} opened in a new browser tab.` });
    } else {
      toast({ title: "Popup Blocked", description: "Allow pop-ups for this site to preview templates in a new tab.", variant: "destructive" });
    }
  };

  const handleCopyGmail = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const gmailHtml = toGmailHtml(template.html);
      const type = "text/html";
      const blob = new Blob([gmailHtml], { type });
      const data = [new ClipboardItem({
        [type]: blob,
        "text/plain": new Blob([gmailHtml], { type: "text/plain" })
      })];
      await navigator.clipboard.write(data);
      setIsGmailCopied(true);
      setTimeout(() => setIsGmailCopied(false), 2000);
      toast({ title: "Copied for Gmail", description: `${template.title} is ready to paste into Gmail compose.` });
    } catch {
      try {
        const gmailHtml = toGmailHtml(template.html);
        await navigator.clipboard.writeText(gmailHtml);
        setIsGmailCopied(true);
        setTimeout(() => setIsGmailCopied(false), 2000);
        toast({ title: "Copied for Gmail", description: `${template.title} HTML copied. Paste into Gmail compose.` });
      } catch {
        toast({ title: "Error", description: "Clipboard access denied.", variant: "destructive" });
      }
    }
  };

  const handleCopyRaw = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const type = "text/html";
      const blob = new Blob([template.html], { type });
      const data = [new ClipboardItem({
        [type]: blob,
        "text/plain": new Blob([template.html], { type: "text/plain" })
      })];
      await navigator.clipboard.write(data);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
      toast({ title: "HTML Source Copied", description: `${template.title} raw HTML source copied.` });
    } catch {
      try {
        await navigator.clipboard.writeText(template.html);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
        toast({ title: "HTML Source Copied", description: `${template.title} raw HTML copied as text.` });
      } catch {
        toast({ title: "Error", description: "Clipboard access denied.", variant: "destructive" });
      }
    }
  };

  return (
    <Card
      className="flex flex-col h-full bg-[#141a23] border-2 border-slate-600/60 overflow-hidden hover:border-cyan-400/80 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 group relative cursor-pointer rounded-xl"
      onClick={onSelect}
    >
      {/* Glow effect on hover */}
      <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/0 via-cyan-400/10 to-emerald-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none" />

      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3 pt-4 px-4 relative gap-2">
        <div className="space-y-2 flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="text-[11px] uppercase tracking-[0.15em] font-semibold text-cyan-100 border-cyan-400/40 bg-cyan-400/15 px-2 py-0.5">
              {template.category}
            </Badge>
            {template.featured && (
              <Badge variant="outline" className="gap-1 text-[11px] uppercase tracking-[0.12em] font-bold text-amber-100 border-amber-300/60 bg-amber-400/20 px-2 py-0.5">
                <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                Featured
              </Badge>
            )}
          </div>
          <CardTitle className="text-lg font-bold text-white leading-snug break-words">{template.title}</CardTitle>
        </div>

        <div className="flex gap-1 opacity-80 group-hover:opacity-100 transition-opacity self-start shrink-0">
          <Button
            variant="ghost" size="icon"
            onClick={(e) => { e.stopPropagation(); onDuplicate(template); }}
            className="text-slate-200 hover:bg-cyan-400/15 hover:text-cyan-200 transition-colors h-8 w-8"
            title="Duplicate"
          >
            <CopyPlus className="h-4 w-4" />
          </Button>
          {canDelete && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="ghost" size="icon"
                  className="text-slate-200 hover:bg-red-400/15 hover:text-red-300 transition-colors h-8 w-8"
                  title="Remove"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-[#161b22] border border-slate-600/70">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-base text-white font-semibold">Permanent Deletion?</AlertDialogTitle>
                  <AlertDialogDescription className="text-sm text-slate-300">
                    This will remove &quot;{template.title}&quot; from the vault records.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="bg-transparent border border-slate-500/70 text-slate-200 text-sm h-9">Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => onDelete(template.id)} className="bg-red-500 text-white text-sm h-9 hover:bg-red-600">
                    Confirm
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
          <Button
            variant="ghost" size="icon"
            className="text-slate-200 hover:bg-cyan-400/15 hover:text-cyan-200 transition-colors h-8 w-8"
            title="Open Template"
            onClick={(e) => { e.stopPropagation(); onSelect?.(); }}
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 min-h-[340px] max-h-[440px] overflow-hidden p-0 border-y border-slate-600/40 relative bg-[#0d1117] group/preview">
        <div
          className="w-full h-full overflow-hidden relative"
          style={template.previewBackground ? {
            backgroundColor: '#FBF3E4',
            backgroundImage: `url("${template.previewBackground}")`,
            backgroundSize: '460px auto',
            backgroundPosition: 'center top',
            backgroundRepeat: 'repeat',
          } : undefined}
        >
        <div className={template.previewBackground
          ? "absolute inset-x-3.5 inset-y-4 overflow-hidden rounded-lg bg-white shadow-[0_10px_30px_rgba(0,0,0,0.5)] ring-2 ring-white/80"
          : "w-full h-full overflow-hidden bg-white rounded-none relative"
        }>
          <iframe
            srcDoc={template.html}
            title={template.title}
            className="w-full h-full border-none pointer-events-none"
            style={{ minHeight: '100%' }}
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent pointer-events-none z-10" />
          <div className="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleOpenInNewTab}
              title="Open preview in a new browser tab"
              className="inline-flex items-center gap-1.5 bg-[#0d1117]/90 text-[11px] font-semibold text-slate-100 px-2.5 py-1.5 rounded-md border border-slate-400/50 backdrop-blur-sm hover:bg-cyan-400 hover:text-black hover:border-cyan-300 transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              New Tab
            </button>
            <span className="inline-flex items-center gap-1.5 bg-[#0d1117]/90 text-[11px] font-semibold text-cyan-100 px-2.5 py-1.5 rounded-md border border-cyan-400/40 backdrop-blur-sm group-hover/preview:bg-cyan-400 group-hover/preview:text-black group-hover/preview:border-cyan-300 transition-colors">
              <Maximize2 className="w-3 h-3" />
              Open Preview
            </span>
          </div>
        </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 pt-3 pb-4 px-4 relative">
        <Button
          onClick={handleCopyGmail}
          className="flex-1 bg-gradient-to-r from-cyan-400 to-emerald-400 text-black hover:from-cyan-300 hover:to-emerald-300 gap-2 h-11 font-bold text-sm shadow-lg shadow-cyan-500/20"
        >
          {isGmailCopied ? <Check className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
          {isGmailCopied ? "Copied!" : "Copy for Gmail"}
        </Button>
        <Button
          onClick={handleCopyRaw}
          variant="outline"
          className="bg-[#1c2430] border border-slate-400/60 text-slate-100 hover:bg-cyan-400/15 hover:text-cyan-100 hover:border-cyan-400/70 gap-1.5 h-11 px-4 font-semibold text-sm"
          title="Copy HTML"
        >
          {isCopied ? <Check className="h-4 w-4" /> : <Code className="h-4 w-4" />}
          <span>{isCopied ? "Copied" : "HTML"}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
