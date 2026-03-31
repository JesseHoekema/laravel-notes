import { Head, router, Link, usePage } from '@inertiajs/react';
import React, { useState, useEffect, useRef } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ArrowLeft, Save, Globe, Lock, Link as LinkIcon, Edit3, Send } from 'lucide-react';

const Toast = ({ message }) => {
    const [visible, setVisible] = useState(!!message);
    useEffect(() => {
        if (message) {
            setVisible(true);
            const timer = setTimeout(() => setVisible(false), 4000);
            return () => clearTimeout(timer);
        }
    }, [message]);

    if (!visible) return null;
    return (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl animate-in slide-in-from-bottom-5 z-50 flex items-center gap-3 font-medium cursor-pointer" onClick={() => setVisible(false)}>
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            {message}
        </div>
    );
};

export default function Show({ auth, note, canEdit }) {
    const { flash } = usePage().props;
    const isNew = note.title === 'Untitled Note' && !note.content;
    const [isEditing, setIsEditing] = useState(isNew && canEdit);
    const [title, setTitle] = useState(note.title === 'Untitled Note' ? '' : note.title);
    const [content, setContent] = useState(note.content || '');
    const [visibility, setVisibility] = useState(note.visibility);
    const [showReviewDialog, setShowReviewDialog] = useState(false);
    const textareaRef = useRef(null);

    const pendingRequests = (note.edit_requests || note.editRequests || []).filter(r => r.status === 'pending');

    useEffect(() => {
        if (!isEditing) {
            setContent(note.content || '');
            setTitle(note.title === 'Untitled Note' ? '' : note.title);
            setVisibility(note.visibility);
        }
    }, [note, isEditing]);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    }, [content, isEditing]);

    const handleVisibilityChange = (e) => {
        const newVis = e.target.value;
        setVisibility(newVis);
        if (canEdit && !isEditing) {
            router.put(`/notes/${note.id}`, { title, content, visibility: newVis }, { preserveState: true, preserveScroll: true });
        }
    };

    const handleSave = () => {
        if (canEdit) {
            router.put(`/notes/${note.id}`, { title, content, visibility }, {
                preserveScroll: true,
                onSuccess: () => setIsEditing(false)
            });
        } else {
            router.post(`/notes/${note.id}/edit-requests`, { suggested_content: content }, {
                preserveScroll: true,
                onSuccess: () => {
                    setIsEditing(false);
                    setContent(note.content);
                }
            });
        }
    };

    const handleSuggestEditClick = () => {
        if (!auth.user) {
            router.visit('/login');
            return;
        }
        setIsEditing(true);
    };

    const handleAccept = (reqId) => {
        router.patch(`/edit-requests/${reqId}/accept`, {}, {
            preserveScroll: true,
            onSuccess: () => setShowReviewDialog(false)
        });
    };

    const handleReject = (reqId) => {
        router.delete(`/edit-requests/${reqId}/reject`, {
            preserveScroll: true
        });
    };

    return (
        <div className="min-h-screen bg-white">
            <Head title={title || 'Untitled Note'} />

            <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex justify-between items-center">
                <Link href={auth.user ? "/dashboard" : "/community"} className="text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-2 font-medium">
                    <ArrowLeft size={18} /> Back
                </Link>

                {canEdit ? (
                    <div className="flex items-center gap-3">
                        {pendingRequests.length > 0 && (
                            <Button onClick={() => setShowReviewDialog(true)} size="sm" variant="outline" className="gap-2 rounded-full border-orange-200 text-orange-600 hover:bg-orange-50 bg-orange-50 shadow-sm font-semibold">
                                Review Edits ({pendingRequests.length})
                            </Button>
                        )}
                        <div className="flex items-center gap-2 text-slate-500 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-100">
                            {visibility === 'public' && <Globe size={14} />}
                            {visibility === 'unlisted' && <LinkIcon size={14} />}
                            {visibility === 'private' && <Lock size={14} />}
                            <select
                                value={visibility}
                                onChange={handleVisibilityChange}
                                className="text-sm bg-transparent border-none focus:ring-0 text-slate-600 font-medium py-0 pl-1 pr-6 cursor-pointer leading-tight h-auto"
                            >
                                <option value="private">Private</option>
                                <option value="unlisted">Unlisted</option>
                                <option value="public">Public</option>
                            </select>
                        </div>
                        {isEditing ? (
                            <Button onClick={handleSave} size="sm" className="gap-2 bg-slate-900 text-white rounded-full px-5 shadow-sm">
                                <Save size={16} /> Save
                            </Button>
                        ) : (
                            <Button onClick={() => setIsEditing(true)} size="sm" variant="outline" className="gap-2 rounded-full px-5 shadow-sm bg-white">
                                <Edit3 size={16} /> Edit
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-slate-500 bg-slate-50 px-3 py-1 rounded-md">By {note.user?.name || 'Community'}</span>
                        {isEditing ? (
                            <>
                                <Button onClick={() => setIsEditing(false)} size="sm" variant="ghost" className="rounded-full">
                                    Cancel
                                </Button>
                                <Button onClick={handleSave} size="sm" className="gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5 shadow-sm">
                                    <Send size={16} /> Submit Edit Request
                                </Button>
                            </>
                        ) : (
                            <Button onClick={handleSuggestEditClick} size="sm" variant="outline" className="rounded-full gap-2 px-4 shadow-sm border-blue-200 text-blue-600 hover:bg-blue-50 bg-white">
                                <Edit3 size={16} /> Suggest Edit
                            </Button>
                        )}
                    </div>
                )}
            </div>

            <main className="max-w-3xl mx-auto px-6 py-16">
                {isEditing ? (
                    <div className="space-y-4 animate-in fade-in duration-300">
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            disabled={!canEdit}
                            className={`w-full text-5xl font-extrabold text-slate-900 border-none focus:ring-0 p-0 bg-transparent placeholder-slate-200 leading-tight focus:outline-none ${!canEdit ? 'opacity-80' : ''}`}
                            placeholder="Note Title"
                        />
                        <textarea
                            ref={textareaRef}
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full min-h-[500px] text-lg text-slate-700 border-none focus:ring-0 p-0 bg-transparent placeholder-slate-300 resize-none leading-relaxed focus:outline-none font-sans mt-8"
                            placeholder="Start writing in markdown..."
                        />
                    </div>
                ) : (
                    <article className="prose prose-slate prose-lg max-w-none animate-in fade-in duration-300">
                        <h1 className="text-5xl font-extrabold mb-10 text-slate-900 leading-tight tracking-tight">{title}</h1>
                        <Markdown remarkPlugins={[remarkGfm]}>
                            {content || '*Empty note*'}
                        </Markdown>
                    </article>
                )}
            </main>

            <Dialog open={showReviewDialog} onOpenChange={(open) => !open && setShowReviewDialog(false)}>
                <DialogContent className="sm:max-w-2xl bg-white border-slate-200 shadow-xl rounded-xl max-h-[80vh] overflow-y-auto w-full">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold text-slate-900">
                            Pending Edit Requests
                        </DialogTitle>
                    </DialogHeader>
                    <div className="mt-4 space-y-6">
                        {pendingRequests.length === 0 ? (
                            <p className="text-slate-500">No pending requests.</p>
                        ) : (
                            pendingRequests.map(req => (
                                <div key={req.id} className="border border-slate-200 p-5 rounded-lg bg-slate-50">
                                    <p className="font-semibold text-sm mb-3 text-slate-800">
                                        Suggested by <span className="text-blue-600">{req.user?.name || 'Unknown User'}</span>
                                    </p>
                                    <div className="bg-white p-4 border border-slate-200 rounded-md max-h-64 overflow-y-auto mb-4 text-sm whitespace-pre-wrap text-slate-700 font-sans shadow-inner">
                                        {req.suggested_content}
                                    </div>
                                    <div className="flex gap-3 justify-end">
                                        <Button variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200 rounded-full" onClick={() => handleReject(req.id)}>
                                            Reject
                                        </Button>
                                        <Button className="bg-slate-900 text-white hover:bg-slate-800 shadow-sm rounded-full" onClick={() => handleAccept(req.id)}>
                                            Accept & Merge
                                        </Button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </DialogContent>
            </Dialog>

            <Toast message={flash?.success} />
        </div>
    );
}
