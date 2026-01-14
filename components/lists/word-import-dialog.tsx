'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { parseCSV, parseJSON, parseTXT, validateWords, ImportWord } from '@/lib/import-parser';
import { toast } from 'sonner';

interface WordImportDialogProps {
    isOpen: boolean;
    onClose: () => void;
    listId: string;
    userId: string;
    onImportComplete: () => void;
}

export function WordImportDialog({ isOpen, onClose, listId, userId, onImportComplete }: WordImportDialogProps) {
    const [file, setFile] = useState<File | null>(null);
    const [rawWords, setRawWords] = useState<any[]>([]);  // Store RAW JSON objects
    const [parsedWords, setParsedWords] = useState<ImportWord[]>([]);  // For preview only
    const [errors, setErrors] = useState<string[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [importResult, setImportResult] = useState<{ inserted: number; updated: number; total: number } | null>(null);

    const supabase = createClient();

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (!selectedFile) return;

        setFile(selectedFile);
        setErrors([]);
        setParsedWords([]);
        setRawWords([]);
        setImportResult(null);

        try {
            const extension = selectedFile.name.split('.').pop()?.toLowerCase();

            // For JSON, read raw + parse
            if (extension === 'json') {
                const text = await selectedFile.text();
                const rawData = JSON.parse(text);

                if (!Array.isArray(rawData)) {
                    setErrors(['JSON must be an array of word objects']);
                    return;
                }

                // Store RAW for backend
                setRawWords(rawData);

                // Parse for preview (convert to standard format)
                const parsedForPreview = rawData.map((item: any) => ({
                    word: item.word || item.text || '',
                    definition: item.definition,
                    translation: item.translation,
                    partOfSpeech: item.partOfSpeech || item.pos,
                    difficulty: item.difficulty,
                    ipa: item.ipa,
                }));

                setParsedWords(parsedForPreview);
                const validationErrors = validateWords(parsedForPreview);
                setErrors(validationErrors);
                return;
            }

            // For CSV/TXT, parse normally (no raw needed)
            let result;
            if (extension === 'csv') {
                result = await parseCSV(selectedFile);
            } else if (extension === 'txt') {
                result = await parseTXT(selectedFile);
            } else {
                setErrors(['Unsupported file type. Please upload CSV, JSON, or TXT.']);
                return;
            }

            setParsedWords(result.words);
            // For CSV/TXT, we'll transform before sending (keep current behavior)
            setRawWords([]);

            const validationErrors = validateWords(result.words);
            setErrors([...result.errors, ...validationErrors]);

        } catch (error) {
            setErrors([`Failed to parse file: ${(error as Error).message}`]);
        }
    };

    const handleImport = async () => {
        if (parsedWords.length === 0 || errors.length > 0) return;

        setIsUploading(true);

        try {
            // Clean and validate data before sending
            let wordsJSON;

            if (rawWords.length > 0) {
                // JSON file - validate and clean raw data
                wordsJSON = rawWords
                    .filter((w: any) => {
                        const text = w.word || w.text;
                        return text && String(text).trim();
                    })
                    .map((w: any) => ({
                        text: w.word || w.text,
                        ipa: w.ipa || '',
                        pos: w.pos || '',
                        // Ensure difficulty is a valid number
                        difficulty: 1,
                        definition: w.definition || '',
                        example: w.example || '',
                        translation: w.translation || ''
                    }));
            } else {
                // CSV/TXT - convert parsed data with validation
                wordsJSON = parsedWords
                    .filter(w => w.word?.trim())
                    .map(w => ({
                        text: w.word,
                        ipa: w.ipa || '',
                        pos: w.partOfSpeech || '',
                        difficulty: 1,
                        definition: w.definition || '',
                        example: w.example || '',
                        translation: w.translation || ''
                    }));
            }

            // DEBUG: Log detailed data
            console.log('Starting bulk import:', {
                count: wordsJSON.length,
                first: wordsJSON[0],
                firstThree: wordsJSON.slice(0, 3),
                types: {
                    difficulty: typeof wordsJSON[0]?.difficulty,
                    text: typeof wordsJSON[0]?.text,
                }
            });

            const { data, error } = await supabase.rpc('bulk_add_words_to_list', {
                p_list_id: listId,
                p_user_id: userId,
                p_words: wordsJSON
            });

            if (error) {
                console.error('RPC Error:', error);
                throw error;
            }

            const result = data[0];
            setImportResult({
                inserted: result.inserted_count || 0,
                updated: result.updated_count || 0,
                total: result.total_count || 0
            });
            toast.success(`Imported ${result.total_count} words!`);

            // Wait a bit to show result, then close
            setTimeout(() => {
                onImportComplete();
                handleClose();
            }, 2000);

        } catch (error) {
            console.error('Import error:', error);
            toast.error('Failed to import words');
        } finally {
            setIsUploading(false);
        }
    };

    const handleClose = () => {
        setFile(null);
        setParsedWords([]);
        setRawWords([]);
        setErrors([]);
        setImportResult(null);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={handleClose}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white dark:bg-gray-900 rounded-3xl p-6 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold">Import Words</h2>
                            <button onClick={handleClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* File Upload */}
                        {!importResult && (
                            <div className="mb-6">
                                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl cursor-pointer hover:border-indigo-500 transition">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <Upload className="w-10 h-10 mb-3 text-gray-400" />
                                        <p className="mb-2 text-sm text-gray-500">
                                            <span className="font-semibold">Click to upload</span> or drag and drop
                                        </p>
                                        <p className="text-xs text-gray-500">CSV, JSON, or TXT (max 1000 words)</p>
                                    </div>
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept=".csv,.json,.txt"
                                        onChange={handleFileChange}
                                        disabled={isUploading}
                                    />
                                </label>
                                {file && (
                                    <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                                        <FileText className="w-4 h-4" />
                                        <span>{file.name}</span>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Errors */}
                        {errors.length > 0 && (
                            <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                                <div className="flex items-start gap-2">
                                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <h4 className="font-semibold text-red-900 dark:text-red-200 mb-1">Errors Found</h4>
                                        <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
                                            {errors.map((err, i) => (
                                                <li key={i}>• {err}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Preview */}
                        {parsedWords.length > 0 && !importResult && (
                            <div className="mb-6">
                                <h3 className="font-semibold mb-3">Preview ({parsedWords.length} words)</h3>
                                <div className="border border-gray-200 dark:border-gray-700 rounded-xl max-h-60 overflow-y-auto">
                                    <table className="w-full text-sm">
                                        <thead className="bg-gray-50 dark:bg-gray-800 sticky top-0">
                                            <tr>
                                                <th className="px-4 py-2 text-left">Word</th>
                                                <th className="px-4 py-2 text-left">Definition</th>
                                                <th className="px-4 py-2 text-left">Translation</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {parsedWords.slice(0, 50).map((word, i) => (
                                                <tr key={i} className="border-t border-gray-200 dark:border-gray-700">
                                                    <td className="px-4 py-2 font-medium">{word.word}</td>
                                                    <td className="px-4 py-2 text-gray-600 dark:text-gray-400 truncate max-w-xs">
                                                        {word.definition || '-'}
                                                    </td>
                                                    <td className="px-4 py-2 text-gray-600 dark:text-gray-400">
                                                        {word.translation || '-'}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    {parsedWords.length > 50 && (
                                        <div className="p-2 text-center text-sm text-gray-500 bg-gray-50 dark:bg-gray-800">
                                            ...and {parsedWords.length - 50} more
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Import Result */}
                        {importResult && (
                            <div className="mb-6 p-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl text-center">
                                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-green-900 dark:text-green-200 mb-2">Import Successful!</h3>
                                <div className="text-green-700 dark:text-green-300">
                                    <p className="font-semibold text-2xl mb-1">{importResult.total} words</p>
                                    <p className="text-sm">
                                        {importResult.inserted} new • {importResult.updated} updated
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        {!importResult && (
                            <div className="flex gap-3">
                                <button
                                    onClick={handleClose}
                                    disabled={isUploading}
                                    className="flex-1 px-4 py-3 bg-gray-200 dark:bg-gray-800 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-700 transition disabled:opacity-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleImport}
                                    disabled={isUploading || parsedWords.length === 0 || errors.length > 0}
                                    className="flex-1 px-4 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-violet-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {isUploading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Importing...
                                        </>
                                    ) : (
                                        <>Import {parsedWords.length} words</>
                                    )}
                                </button>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
