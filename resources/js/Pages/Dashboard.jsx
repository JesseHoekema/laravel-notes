import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage } from '@inertiajs/react';
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Plus, Trash2, Edit2, Lock, Globe, Link as LinkIcon } from 'lucide-react';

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

export default function Dashboard({ notes }) {
    const { flash } = usePage().props;
    const [noteToDelete, setNoteToDelete] = useState(null);

    const handleCreate = () => {
        router.post('/notes', { title: 'Untitled Note', content: '', visibility: 'private' });
    };

    const handleDeleteClick = (id, e) => {
        e.stopPropagation();
        setNoteToDelete(id);
    };

    const confirmDelete = () => {
        if (noteToDelete) {
            router.delete(`/notes/${noteToDelete}`, {
                onSuccess: () => setNoteToDelete(null),
                preserveScroll: true
            });
        }
    };

    const getVisibilityIcon = (visibility) => {
        if (visibility === 'public') return <Globe size={14} className="text-blue-400" />;
        if (visibility === 'unlisted') return <LinkIcon size={14} className="text-purple-400" />;
        return <Lock size={14} className="text-slate-300" />;
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Notes
                    </h2>
                    <Button onClick={handleCreate} className="rounded-full shadow-sm hover:shadow-md transition-all active:scale-95 bg-slate-900 text-white flex gap-2 items-center px-4 py-2 h-auto">
                        <Plus size={16} /> New Note
                    </Button>
                </div>
            }
        >
            <Head title="Dashboard - Notes" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {notes.length === 0 ? (
                            <div className="col-span-full flex flex-col items-center justify-center p-12 text-slate-400 bg-white shadow-sm sm:rounded-lg">
                                <div className="w-16 h-16 mb-4 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                                    <Plus size={24} className="text-slate-300" />
                                </div>
                                <p className="text-lg font-medium text-slate-500">No notes yet. Create your first one!</p>
                            </div>
                        ) : (
                            notes.map((note) => (
                                <Card
                                    key={note.id}
                                    onClick={() => router.visit(`/notes/${note.id}`)}
                                    className="group cursor-pointer hover:-translate-y-1 hover:shadow-lg transition-all duration-300 bg-white overflow-hidden flex flex-col h-64 border-slate-200"
                                >
                                    <CardHeader className="pb-2 flex flex-row items-center justify-between gap-4 space-y-0 relative">
                                        <CardTitle className="truncate font-semibold text-lg text-slate-800 pr-8">
                                            {note.title}
                                        </CardTitle>
                                        <div className="absolute right-4 top-4 flex gap-2 items-center">
                                            <div className="opacity-100 group-hover:opacity-0 transition-opacity">
                                                {getVisibilityIcon(note.visibility)}
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-red-500 hover:bg-red-50 h-8 w-8 -mt-2 -mr-2"
                                                onClick={(e) => handleDeleteClick(note.id, e)}
                                            >
                                                <Trash2 size={16} />
                                            </Button>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="flex-1 overflow-hidden relative">
                                        <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed opacity-60">
                                            {note.content ? note.content.substring(0, 150) + '...' : '*Empty note*'}
                                        </p>
                                        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent pointer-events-none" />
                                    </CardContent>
                                    <CardFooter className="py-3 px-6 bg-slate-50 border-t border-slate-100 text-xs text-slate-400 flex justify-between items-center mt-auto">
                                        <span>{new Date(note.created_at).toLocaleDateString()}</span>
                                        <Edit2 size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </CardFooter>
                                </Card>
                            ))
                        )}
                    </div>
                </div>
            </div>

            <Dialog open={!!noteToDelete} onOpenChange={(open) => !open && setNoteToDelete(null)}>
                <DialogContent className="sm:max-w-md bg-white border-slate-200 rounded-xl shadow-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold text-slate-900">Delete Note</DialogTitle>
                    </DialogHeader>
                    <p className="text-slate-600 my-2">Are you sure you want to permanently delete this note? This cannot be undone.</p>
                    <DialogFooter className="flex gap-2 justify-end pt-4">
                        <Button variant="ghost" className="rounded-full" onClick={() => setNoteToDelete(null)}>Cancel</Button>
                        <Button className="bg-red-600 hover:bg-red-700 text-white shadow-sm rounded-full px-5" onClick={confirmDelete}>Delete</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Toast message={flash?.success} />
        </AuthenticatedLayout>
    );
}
