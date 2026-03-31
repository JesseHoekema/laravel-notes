import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function Index({ notes, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('community.index'), { search }, { preserveState: true });
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Community Notes
                    </h2>
                </div>
            }
        >
            <Head title="Community" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">

                    <form onSubmit={handleSearch} className="mb-8 flex gap-2 max-w-lg mx-auto relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <Input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search community notes by title or content..."
                            className="pl-12 rounded-full bg-white border-slate-200 focus:ring-blue-500/20 shadow-sm text-base py-5"
                        />
                    </form>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {notes.length === 0 ? (
                            <div className="col-span-full flex flex-col items-center justify-center p-12 text-slate-400 bg-white shadow-sm sm:rounded-lg">
                                <Search size={32} className="text-slate-300 mb-4" />
                                <p className="text-lg font-medium text-slate-500">No public notes found.</p>
                            </div>
                        ) : (
                            notes.map((note) => (
                                <Card
                                    key={note.id}
                                    onClick={() => router.visit(`/notes/${note.id}`)}
                                    className="group cursor-pointer hover:-translate-y-1 hover:shadow-lg transition-all duration-300 bg-white overflow-hidden flex flex-col h-64 border-slate-200"
                                >
                                    <CardHeader className="pb-2">
                                        <CardTitle className="truncate font-semibold text-lg text-slate-800">
                                            {note.title}
                                        </CardTitle>
                                        <p className="text-xs text-slate-400 font-medium">By {note.user?.name || 'Unknown'}</p>
                                    </CardHeader>
                                    <CardContent className="flex-1 overflow-hidden relative">
                                        <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed opacity-60">
                                            {note.content ? note.content.substring(0, 150) + '...' : '*Empty note*'}
                                        </p>
                                        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent pointer-events-none" />
                                    </CardContent>
                                    <CardFooter className="py-3 px-6 bg-slate-50 border-t border-slate-100 text-xs text-slate-400">
                                        <span>{new Date(note.created_at).toLocaleDateString()}</span>
                                    </CardFooter>
                                </Card>
                            ))
                        )}
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
