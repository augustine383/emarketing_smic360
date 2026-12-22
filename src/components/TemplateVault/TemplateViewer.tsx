"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft, Copy, Edit3, Save, RotateCcw, Trash2, X, Mail, Code,
  CopyPlus, Check, Eye, FileCode2, ExternalLink
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { EmailTemplate, generateHtml } from '@/lib/templates';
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
import { cn } from "@/lib/utils";

interface TemplateViewerProps {
  template: EmailTemplate;
  currentUser: UserAccount;
  onUpdate: (updatedTemplate: EmailTemplate) => void;
  onReset: (id: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (template: EmailTemplate) => void;
  onBack: () => void;
}

export function TemplateViewer({ template, currentUser, onUpdate, onReset, onDelete, onDuplicate, onBack }: TemplateViewerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({ ...(template.values || {}) });
  const [isCopied, setIsCopied] = useState(false);
  const [isGmailCopied, setIsGmailCopied] = useState(false);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const [htmlSourceVisible, setHtmlSourceVisible] = useState(false);
  const [highlightText, setHighlightText] = useState(true);
  const [replaceOpen, setReplaceOpen] = useState(false);
  const [replaceCode, setReplaceCode] = useState("");
  const { toast } = useToast();

  const canEdit = currentUser.role === 'Admin' || currentUser.role === 'Manager';
  const canDelete = currentUser.role === 'Admin';

  const renderedHtml = useMemo(() => {
    const t = { ...template, values: values || {} };
    return generateHtml(t);
  }, [template, values]);

  useEffect(() => {
    setValues({ ...(template.values || {}) });
    setIsEditing(false);
    setIsGmailCopied(false);
    setIsCopied(false);
    setPreviewMode("desktop");
    setHtmlSourceVisible(false);
  }, [template.id]);

  const handleFieldChange = (key: string, value: string) => {
    setValues(prev => ({ ...prev, [key]: value }));
  };

  const handleOpenInNewTab = () => {
    const opened = openHtmlInNewTab(renderedHtml);
    if (opened) {
      toast({ title: "Preview Opened", description: `${template.title} opened in a new browser tab.` });
    } else {
      toast({ title: "Popup Blocked", description: "Allow pop-ups for this site to preview templates in a new tab.", variant: "destructive" });
    }
  };

  const handleCopyGmail = async () => {
    try {
      const gmailHtml = toGmailHtml(renderedHtml);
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
        const gmailHtml = toGmailHtml(renderedHtml);
        await navigator.clipboard.writeText(gmailHtml);
        setIsGmailCopied(true);
        setTimeout(() => setIsGmailCopied(false), 2000);
        toast({ title: "Copied for Gmail", description: `${template.title} HTML copied. Paste into Gmail compose.` });
      } catch {
        toast({ title: "Error", description: "Clipboard access denied.", variant: "destructive" });
      }
    }
  };

  const highlightEditable = (html: string): React.ReactNode[] => {
    const segments = html.split(/(<[^>]+>)/g);
    return segments.map((seg, i) => {
      if (seg.startsWith('<')) return <span key={i}>{seg}</span>;
      const trimmed = seg.trim();
      if (!trimmed) return <span key={i}>{seg}</span>;
      return (
        <span key={i}>
          {seg.replace(trimmed, '')}
          <span style={{ background: 'rgba(34,211,238,0.08)', borderBottom: '1px solid rgba(34,211,238,0.25)', borderRadius: '2px', padding: '0 1px' }}>
            {trimmed}
          </span>
        </span>
      );
    });
  };

  const handleCopyRaw = async () => {
    try {
      const type = "text/html";
      const blob = new Blob([renderedHtml], { type });
      const data = [new ClipboardItem({
        [type]: blob,
        "text/plain": new Blob([renderedHtml], { type: "text/plain" })
      })];
      await navigator.clipboard.write(data);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
      toast({ title: "HTML Source Copied", description: `${template.title} raw HTML source copied.` });
    } catch {
      try {
        await navigator.clipboard.writeText(renderedHtml);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
        toast({ title: "HTML Source Copied", description: `${template.title} raw HTML copied as text.` });
      } catch {
        toast({ title: "Error", description: "Clipboard access denied.", variant: "destructive" });
      }
    }
  };

  const handleSave = () => {
    const updatedHtml = generateHtml({ ...template, values });
    onUpdate({ ...template, values, html: updatedHtml });
    setIsEditing(false);
    toast({ title: "Changes Saved", description: "Template committed to vault storage." });
  };

  const handleReset = () => {
    onReset(template.id);
    setIsEditing(false);
    toast({ title: "Reset", description: "Restored to factory standard." });
  };

  const handleCancel = () => {
    setValues({ ...(template.values || {}) });
    setIsEditing(false);
  };

  const handleReplaceHtml = () => {
    const raw = replaceCode.trim();
    if (!raw) {
      toast({ title: "No HTML", description: "Paste HTML code first.", variant: "destructive" });
      return;
    }
    const updated = { ...template, html: raw, values: { ...template.values, rawHtml: raw } };
    onUpdate(updated);
    setReplaceOpen(false);
    setReplaceCode("");
    toast({ title: "HTML Replaced", description: `"${template.title}" source has been replaced.` });
  };

  const totalFields = (template.fieldGroups || []).reduce((acc, g) => acc + g.fields.length, 0);

  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Action bar */}
      <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-slate-200 hover:text-white hover:bg-white/10 h-10 w-10 shrink-0"
            aria-label="Back to templates"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <Badge variant="outline" className="text-xs uppercase tracking-[0.15em] font-semibold text-cyan-100 border-cyan-400/40 bg-cyan-400/15 shrink-0">
                {template.category}
              </Badge>
              {template.featured && (
                <Badge variant="outline" className="text-xs uppercase tracking-[0.12em] font-bold text-amber-100 border-amber-300/60 bg-amber-400/20 shrink-0">
                  Featured
                </Badge>
              )}
              <h2 className="text-lg md:text-xl font-bold text-white truncate">{template.title}</h2>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <div className="flex bg-[#161b22] border border-slate-600/70 rounded-lg p-0.5 mr-1">
            <button
              onClick={() => setPreviewMode("desktop")}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-all",
                previewMode === "desktop" ? "bg-cyan-400/20 text-cyan-100" : "text-slate-300 hover:text-white"
              )}
            >
              Desktop
            </button>
            <button
              onClick={() => setPreviewMode("mobile")}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-all",
                previewMode === "mobile" ? "bg-cyan-400/20 text-cyan-100" : "text-slate-300 hover:text-white"
              )}
            >
              Mobile
            </button>
          </div>

          <Button
            variant="outline"
            onClick={handleOpenInNewTab}
            className="gap-1.5 h-10 px-3.5 bg-[#1c2430] border border-slate-400/60 text-slate-100 hover:bg-cyan-400/15 hover:text-cyan-100 hover:border-cyan-400/70 font-semibold text-sm"
            title="Open full-screen preview in a new browser tab"
          >
            <ExternalLink className="w-4 h-4" />
            Preview in New Tab
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setHtmlSourceVisible(prev => !prev)}
            className={cn(
              "h-10 w-10",
              htmlSourceVisible ? "text-cyan-100 bg-cyan-400/15 border border-cyan-400/40" : "text-slate-200 hover:text-cyan-200 hover:bg-cyan-400/10"
            )}
            title="View HTML Source"
          >
            <Code className="w-4 h-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDuplicate(template)}
            className="text-slate-200 hover:text-cyan-200 hover:bg-cyan-400/10 h-10 w-10"
            title="Duplicate"
          >
            <CopyPlus className="w-4 h-4" />
          </Button>

          {canEdit && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => { setReplaceCode(template.html || ''); setReplaceOpen(true); }}
              className="text-slate-200 hover:text-amber-200 hover:bg-amber-400/10 h-10 w-10"
              title="Replace HTML Source"
            >
              <FileCode2 className="w-4 h-4" />
            </Button>
          )}

          {canEdit && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => isEditing ? handleCancel() : setIsEditing(true)}
              className={cn(
                "h-10 w-10",
                isEditing ? "text-red-300 hover:text-red-200 hover:bg-red-400/10" : "text-slate-200 hover:text-cyan-200 hover:bg-cyan-400/10"
              )}
              title={isEditing ? "Discard" : "Edit"}
            >
              {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            </Button>
          )}

          {canDelete && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-slate-200 hover:text-red-300 hover:bg-red-400/10 h-10 w-10" title="Delete">
                  <Trash2 className="w-4 h-4" />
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
                  <AlertDialogAction onClick={() => { onDelete(template.id); onBack(); }} className="bg-red-500 text-white text-sm h-9 hover:bg-red-600">
                    Confirm
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}

          {isEditing ? (
            <Button
              onClick={handleSave}
              className="gap-1.5 bg-gradient-to-r from-cyan-400 to-emerald-400 text-black font-bold text-sm h-10 px-4 hover:from-cyan-300 hover:to-emerald-300 shadow-lg shadow-cyan-500/25"
            >
              <Save className="w-4 h-4" /> Save Changes
            </Button>
          ) : (
            <div className="flex bg-[#161b22] border border-slate-600/70 rounded-lg overflow-hidden">
              <Button
                onClick={handleCopyGmail}
                className="gap-1.5 bg-gradient-to-r from-cyan-400 to-emerald-400 text-black font-bold text-sm h-10 px-4 hover:from-cyan-300 hover:to-emerald-300 rounded-none border-none"
              >
                {isGmailCopied ? <Check className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                {isGmailCopied ? "Copied!" : "Copy for Gmail"}
              </Button>
              <Button
                onClick={handleCopyRaw}
                variant="ghost"
                className="gap-1.5 text-slate-100 hover:text-white font-semibold text-sm h-10 px-4 hover:bg-white/10 rounded-none"
              >
                {isCopied ? <Check className="w-4 h-4" /> : <Code className="w-4 h-4" />}
                {isCopied ? "Copied!" : "Copy HTML"}
              </Button>
            </div>
          )}

          {canEdit && !isEditing && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleReset}
              className="text-slate-200 hover:text-amber-200 hover:bg-amber-400/10 h-10 w-10"
              title="Reset to default"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Editor or Preview */}
      <div className="flex-1 flex gap-4 min-h-0">
        {isEditing ? (
          /* Field-based editor */
          <div className="w-[380px] shrink-0 bg-[#161b22] border border-slate-600/60 rounded-xl overflow-hidden flex flex-col min-h-0">
            <div className="bg-[#0d1117] border-b border-slate-600/50 px-4 py-2.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-100 uppercase tracking-widest">
                Edit Fields ({totalFields})
              </span>
              <span className="text-xs font-semibold text-cyan-200">{template.category}</span>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-5">
              {(template.fieldGroups || []).length === 0 ? (
                <p className="text-sm text-slate-300 text-center py-8">No editable fields defined for this template.</p>
              ) : (template.fieldGroups || []).map((group) => (
                <div key={group.name}>
                  <h3 className="text-xs font-bold text-cyan-100 uppercase tracking-widest mb-3">{group.name}</h3>
                  <div className="space-y-3">
                    {group.fields.map((field) => (
                      <div key={field.key} className="space-y-1.5">
                        <Label className="text-xs font-semibold uppercase tracking-wider text-slate-200">{field.label}</Label>
                        {field.type === 'textarea' ? (
                          <Textarea
                            value={values[field.key] || ''}
                            onChange={(e) => handleFieldChange(field.key, e.target.value)}
                            placeholder={field.placeholder}
                            className="min-h-[90px] text-sm bg-[#0d1117] border border-slate-500/70 text-white placeholder:text-slate-500 resize-none focus-visible:ring-1 focus-visible:ring-cyan-400/50"
                            spellCheck={false}
                          />
                        ) : (
                          <Input
                            value={values[field.key] || ''}
                            onChange={(e) => handleFieldChange(field.key, e.target.value)}
                            placeholder={field.placeholder}
                            className="h-9 text-sm bg-[#0d1117] border border-slate-500/70 text-white placeholder:text-slate-500 focus-visible:ring-1 focus-visible:ring-cyan-400/50"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Preview area */}
        <div className={cn(
          "flex-1 flex flex-col min-h-0",
          isEditing ? "" : ""
        )}>
          <div className="bg-[#161b22] border border-slate-600/60 rounded-xl overflow-hidden flex flex-col h-full">
            {/* Browser chrome */}
            <div className="bg-[#0d1117] border-b border-slate-600/50 px-4 py-2.5 flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400/90" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/90" />
                <div className="w-3 h-3 rounded-full bg-green-400/90" />
              </div>
              <div className="flex-1 bg-[#161b22] rounded-md px-3 py-1.5 border border-slate-600/50">
                <span className="text-xs text-slate-300">{template.featured ? 'email-preview://vault/featured' : 'email-preview://vault'}</span>
              </div>
              {!isEditing && (
                <div className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-cyan-300" />
                  <span className="text-xs font-semibold text-slate-200">Live Preview</span>
                </div>
              )}
            </div>
            {/* Preview frame */}
            <div className="flex-1 bg-white min-h-0 flex items-start justify-center overflow-auto">
              <div className={cn(
                "transition-all duration-300 h-full",
                previewMode === "mobile" ? "w-[375px] max-w-full" : "w-full"
              )}>
                <iframe
                  srcDoc={renderedHtml}
                  title={`${template.title} preview`}
                  className="w-full h-full border-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* HTML source panel */}
        {htmlSourceVisible && (
          <div className="w-[380px] shrink-0 bg-[#161b22] border border-slate-600/60 rounded-xl overflow-hidden flex flex-col min-h-0">
            <div className="bg-[#0d1117] border-b border-slate-600/50 px-4 py-2.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-100 uppercase tracking-widest">HTML Source</span>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setHighlightText(prev => !prev)}
                  className={`h-6 w-6 ${highlightText ? 'text-cyan-300' : 'text-slate-300'}`}
                  title={highlightText ? 'Highlight ON' : 'Highlight OFF'}
                >
                  <Eye className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleCopyRaw}
                  className="h-6 w-6 text-slate-400 hover:text-cyan-400"
                  title="Copy HTML"
                >
                  {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                </Button>
              </div>
            </div>
            <pre className="flex-1 overflow-auto p-4 text-xs font-mono text-slate-200 leading-relaxed custom-scrollbar whitespace-pre-wrap break-all">
              {highlightText ? highlightEditable(renderedHtml) : renderedHtml}
            </pre>
          </div>
        )}
      </div>

      {/* Replace HTML Modal */}
      {replaceOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={() => setReplaceOpen(false)}>
          <div className="bg-[#161b22] border border-slate-600/70 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl shadow-cyan-500/10" onClick={e => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-slate-600/50 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">Replace HTML Source</h2>
                <p className="text-sm text-slate-300 mt-0.5">Overwrite the HTML for &quot;{template.title}&quot;</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setReplaceOpen(false)} className="h-8 w-8 text-slate-300 hover:text-white hover:bg-white/10">
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              <div className="space-y-1.5 flex-1">
                <label className="text-xs font-semibold uppercase tracking-widest text-slate-300">New HTML Source</label>
                <textarea
                  value={replaceCode}
                  onChange={e => setReplaceCode(e.target.value)}
                  placeholder="Paste the replacement HTML here..."
                  className="w-full min-h-[300px] text-xs font-mono text-slate-100 bg-[#0d1117] border border-slate-500/70 rounded-lg p-4 resize-none placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400/50 custom-scrollbar"
                  spellCheck={false}
                />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-slate-600/50 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setReplaceOpen(false)} className="text-sm text-slate-300 hover:text-white hover:bg-white/10 h-10">
                Cancel
              </Button>
              <Button onClick={handleReplaceHtml} className="gap-1.5 bg-gradient-to-r from-amber-400 to-orange-400 text-black font-bold text-sm h-10 px-5 hover:from-amber-300 hover:to-orange-300 shadow-lg shadow-amber-500/20">
                <FileCode2 className="w-4 h-4" /> Replace HTML
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
