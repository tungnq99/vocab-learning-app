import { createClient } from '@/lib/supabase/server'

export default async function TestSupabasePage() {
    const supabase = await createClient()

    // 1. Test connection & Languages
    const { data: languages, error: langError } = await supabase
        .from('languages')
        .select('*')
        .order('language_name')

    // 2. Test Words (Seed Data)
    const { data: words, error: wordError } = await supabase
        .from('words')
        .select(`
      *,
      definitions (definition_text),
      word_translations!word_translations_source_word_id_fkey (translation_text)
    `)
        .eq('language_id', languages?.find(l => l.iso_code === 'en')?.language_id || 1)
        .limit(100)

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
                <div className="bg-indigo-600 px-6 py-4">
                    <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                        🚀 Database Status & Seed Data
                    </h1>
                </div>

                <div className="p-6 space-y-8">
                    {/* Status Cards */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className={`p-4 rounded-lg border ${langError ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
                            <h3 className="font-semibold text-gray-700 mb-1">Languages</h3>
                            {langError ? <span className="text-red-600">{langError.message}</span> : <span className="text-green-700 font-bold">✅ Active ({languages?.length})</span>}
                        </div>
                        <div className={`p-4 rounded-lg border ${wordError ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
                            <h3 className="font-semibold text-gray-700 mb-1">Words (Seed Data)</h3>
                            {wordError ? <span className="text-red-600">{wordError.message}</span> : <span className="text-green-700 font-bold">✅ Found {words?.length} words</span>}
                        </div>
                    </div>

                    {/* Words List */}
                    {!wordError && words && words.length > 0 && (
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4 px-2 border-l-4 border-indigo-500">
                                📚 Seed Data Preview
                            </h3>
                            <div className="grid gap-4">
                                {words.map((word) => (
                                    <div key={word.word_id} className="p-4 border rounded-lg hover:shadow-sm transition bg-white flex justify-between items-start">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-lg font-bold text-indigo-700">{word.text}</span>
                                                <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">{word.part_of_speech}</span>
                                                <span className="text-xs text-gray-400">{word.ipa_pronunciation}</span>
                                            </div>
                                            <p className="text-gray-600 text-sm mb-1">
                                                {word?.definitions?.[0]?.definition_text}
                                            </p>
                                            {word?.word_translations?.[0]?.translation_text && (
                                                <p className="text-emerald-600 text-sm font-medium">
                                                    🇻🇳 {word.word_translations[0].translation_text}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {(!words || words.length === 0) && !wordError && (
                        <div className="p-8 text-center bg-yellow-50 rounded-lg border border-yellow-200">
                            <p className="text-yellow-800 font-medium">⚠️ No words found yet.</p>
                            <p className="text-sm text-yellow-700 mt-1">Please run migration 003_seed_data.sql in Supabase SQL Editor.</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    )
}
