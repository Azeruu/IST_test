import React, { useState } from 'react';
import {
    Plus,
    Edit2,
    Trash2,
    Save,
    X,
    Home,
    ClipboardList,
} from 'lucide-react';
import type { AdminPanelProps, Question, Category } from '@/types';

const AdminPanel: React.FC<AdminPanelProps> = ({
    questions,
    onUpdateQuestions,
    onBackHome,
}) => {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editForm, setEditForm] = useState<Partial<Question>>({});
    const [isAdding, setIsAdding] = useState(false);

    const handleEdit = (question: Question): void => {
        setEditingId(question.id);
        setEditForm({ ...question });
    };

    const handleSave = async (): Promise<void> => {
        if (!editForm || !editingId) return;

        const updatedQuestions = questions.map((q) =>
            q.id === editingId ? (editForm as Question) : q
        );
        await onUpdateQuestions(updatedQuestions);
        setEditingId(null);
        setEditForm({});
    };

    const handleAdd = async (): Promise<void> => {
        const newQuestion: Question = {
            id: Math.max(...questions.map((q) => q.id), 0) + 1,
            category: (editForm.category as Category) || 'Logika',
            question: editForm.question || '',
            options: (editForm.options as [string, string, string, string]) || ['', '', '', ''],
            correctAnswer: (editForm.correctAnswer as 0 | 1 | 2 | 3) || 0,
            weight: editForm.weight || 1,
        };
        const updatedQuestions = [...questions, newQuestion];
        await onUpdateQuestions(updatedQuestions);
        setIsAdding(false);
        setEditForm({});
    };

    const handleDelete = async (id: number): Promise<void> => {
        if (confirm('Yakin ingin menghapus soal ini?')) {
            const updatedQuestions = questions.filter((q) => q.id !== id);
            await onUpdateQuestions(updatedQuestions);
        }
    };

    const updateOption = (index: number, value: string): void => {
        const newOptions = [...((editForm.options || ['', '', '', '']) as string[])];
        newOptions[index] = value;
        setEditForm({ ...editForm, options: newOptions as [string, string, string, string] });
    };

    const startAdding = (): void => {
        setIsAdding(true);
        setEditForm({
            category: 'Logika',
            options: ['', '', '', ''],
            correctAnswer: 0,
            weight: 1,
        });
    };

    const cancelEdit = (): void => {
        setEditingId(null);
        setEditForm({});
    };

    const cancelAdd = (): void => {
        setIsAdding(false);
        setEditForm({});
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-800">
                            Admin Panel - Kelola Soal
                        </h1>
                        <button
                            onClick={onBackHome}
                            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors"
                        >
                            <Home className="w-5 h-5 mr-2" />
                            Home
                        </button>
                    </div>

                    <div className="mb-6">
                        <button
                            onClick={startAdding}
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center font-semibold transition-colors"
                        >
                            <Plus className="w-5 h-5 mr-2" />
                            Tambah Soal Baru
                        </button>
                    </div>

                    {/* Add Form */}
                    {isAdding && (
                        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
                            <h3 className="text-xl font-semibold mb-4">Tambah Soal Baru</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Kategori
                                    </label>
                                    <select
                                        value={editForm.category || 'Logika'}
                                        onChange={(e) =>
                                            setEditForm({ ...editForm, category: e.target.value as Category })
                                        }
                                        className="w-full p-2 border rounded-lg"
                                    >
                                        <option value="Logika">Logika</option>
                                        <option value="Verbal">Verbal</option>
                                        <option value="Numerik">Numerik</option>
                                        <option value="Spasial">Spasial</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Pertanyaan
                                    </label>
                                    <textarea
                                        value={editForm.question || ''}
                                        onChange={(e) =>
                                            setEditForm({ ...editForm, question: e.target.value })
                                        }
                                        className="w-full p-2 border rounded-lg"
                                        rows={3}
                                        placeholder="Tulis pertanyaan disini..."
                                    />
                                </div>
                                {[0, 1, 2, 3].map((i) => (
                                    <div key={i}>
                                        <label className="block text-sm font-semibold mb-2">
                                            Opsi {String.fromCharCode(65 + i)}
                                        </label>
                                        <input
                                            type="text"
                                            value={(editForm.options as string[] || [])[i] || ''}
                                            onChange={(e) => updateOption(i, e.target.value)}
                                            className="w-full p-2 border rounded-lg"
                                            placeholder={`Opsi ${String.fromCharCode(65 + i)}`}
                                        />
                                    </div>
                                ))}
                                <div>
                                    <label className="block text-sm font-semibold mb-2">
                                        Jawaban Benar
                                    </label>
                                    <select
                                        value={editForm.correctAnswer ?? 0}
                                        onChange={(e) =>
                                            setEditForm({
                                                ...editForm,
                                                correctAnswer: parseInt(e.target.value) as 0 | 1 | 2 | 3,
                                            })
                                        }
                                        className="w-full p-2 border rounded-lg"
                                    >
                                        <option value={0}>A</option>
                                        <option value={1}>B</option>
                                        <option value={2}>C</option>
                                        <option value={3}>D</option>
                                    </select>
                                </div>
                                <div className="flex space-x-3">
                                    <button
                                        onClick={handleAdd}
                                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center transition-colors"
                                    >
                                        <Save className="w-5 h-5 mr-2" />
                                        Simpan
                                    </button>
                                    <button
                                        onClick={cancelAdd}
                                        className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg flex items-center transition-colors"
                                    >
                                        <X className="w-5 h-5 mr-2" />
                                        Batal
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Questions List */}
                    <div className="space-y-4">
                        {questions.map((q) => (
                            <div
                                key={q.id}
                                className="border rounded-xl p-6 hover:shadow-lg transition-shadow"
                            >
                                {editingId === q.id ? (
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-semibold mb-2">
                                                Kategori
                                            </label>
                                            <select
                                                value={editForm.category}
                                                onChange={(e) =>
                                                    setEditForm({ ...editForm, category: e.target.value as Category })
                                                }
                                                className="w-full p-2 border rounded-lg"
                                            >
                                                <option value="Logika">Logika</option>
                                                <option value="Verbal">Verbal</option>
                                                <option value="Numerik">Numerik</option>
                                                <option value="Spasial">Spasial</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold mb-2">
                                                Pertanyaan
                                            </label>
                                            <textarea
                                                value={editForm.question}
                                                onChange={(e) =>
                                                    setEditForm({ ...editForm, question: e.target.value })
                                                }
                                                className="w-full p-2 border rounded-lg"
                                                rows={3}
                                            />
                                        </div>
                                        {(editForm.options as string[])?.map((opt, i) => (
                                            <div key={i}>
                                                <label className="block text-sm font-semibold mb-2">
                                                    Opsi {String.fromCharCode(65 + i)}
                                                </label>
                                                <input
                                                    type="text"
                                                    value={opt}
                                                    onChange={(e) => updateOption(i, e.target.value)}
                                                    className="w-full p-2 border rounded-lg"
                                                />
                                            </div>
                                        ))}
                                        <div>
                                            <label className="block text-sm font-semibold mb-2">
                                                Jawaban Benar
                                            </label>
                                            <select
                                                value={editForm.correctAnswer}
                                                onChange={(e) =>
                                                    setEditForm({
                                                        ...editForm,
                                                        correctAnswer: parseInt(e.target.value) as 0 | 1 | 2 | 3,
                                                    })
                                                }
                                                className="w-full p-2 border rounded-lg"
                                            >
                                                <option value={0}>A</option>
                                                <option value={1}>B</option>
                                                <option value={2}>C</option>
                                                <option value={3}>D</option>
                                            </select>
                                        </div>
                                        <div className="flex space-x-3">
                                            <button
                                                onClick={handleSave}
                                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center transition-colors"
                                            >
                                                <Save className="w-5 h-5 mr-2" />
                                                Simpan
                                            </button>
                                            <button
                                                onClick={cancelEdit}
                                                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg flex items-center transition-colors"
                                            >
                                                <X className="w-5 h-5 mr-2" />
                                                Batal
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex-1">
                                                <span className="inline-block bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full mb-2">
                                                    {q.category}
                                                </span>
                                                <h3 className="text-lg font-semibold text-gray-800">
                                                    {q.question}
                                                </h3>
                                            </div>
                                            <div className="flex space-x-2 ml-4">
                                                <button
                                                    onClick={() => handleEdit(q)}
                                                    className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(q.id)}
                                                    className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            {q.options.map((opt, i) => (
                                                <div
                                                    key={i}
                                                    className={`p-3 rounded-lg ${i === q.correctAnswer
                                                            ? 'bg-green-50 border-2 border-green-500'
                                                            : 'bg-gray-50'
                                                        }`}
                                                >
                                                    <span className="font-semibold mr-2">
                                                        {String.fromCharCode(65 + i)}.
                                                    </span>
                                                    {opt}
                                                    {i === q.correctAnswer && (
                                                        <span className="ml-2 text-green-600 font-semibold">
                                                            (Jawaban Benar)
                                                        </span>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>

                    {questions.length === 0 && (
                        <div className="text-center py-12 text-gray-500">
                            <ClipboardList className="w-16 h-16 mx-auto mb-4 opacity-50" />
                            <p>Belum ada soal. Klik "Tambah Soal Baru" untuk memulai.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;