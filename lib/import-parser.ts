// CSV & JSON parsers for word import

export interface ImportWord {
    word: string;
    definition?: string;
    translation?: string;
    partOfSpeech?: string;
    difficulty?: number;
    ipa?: string;
    example?: string;  // Added missing field
}

export interface ParseResult {
    words: ImportWord[];
    errors: string[];
}

/**
 * Parse CSV file
 * Expected format: word,definition,translation,partOfSpeech,difficulty,ipa
 */
export async function parseCSV(file: File): Promise<ParseResult> {
    const text = await file.text();
    const lines = text.split('\n').filter(line => line.trim());

    const words: ImportWord[] = [];
    const errors: string[] = [];

    // Skip header if exists
    const startIndex = lines[0].toLowerCase().includes('word') ? 1 : 0;

    for (let i = startIndex; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        // Simple CSV parsing (doesn't handle quoted commas)
        const parts = line.split(',').map(p => p.trim());

        if (parts.length < 1 || !parts[0]) {
            errors.push(`Line ${i + 1}: Missing word`);
            continue;
        }

        words.push({
            word: parts[0],
            definition: parts[1] || undefined,
            translation: parts[2] || undefined,
            partOfSpeech: parts[3] || undefined,
            difficulty: parts[4] ? parseInt(parts[4]) : undefined,
            ipa: parts[5] || undefined,
        });
    }

    return { words, errors };
}

/**
 * Parse JSON file
 * Keeps original JSON structure - no transformation
 */
export async function parseJSON(file: File): Promise<ParseResult> {
    try {
        const text = await file.text();
        const data = JSON.parse(text);

        if (!Array.isArray(data)) {
            return {
                words: [],
                errors: ['JSON must be an array of word objects']
            };
        }

        const words: ImportWord[] = [];
        const errors: string[] = [];

        data.forEach((item, index) => {
            const wordText = item.word || item.text;

            if (typeof item !== 'object' || !wordText) {
                errors.push(`Item ${index + 1}: Missing 'word' or 'text' field`);
                return;
            }

            // Keep original structure for preview
            words.push({
                word: wordText,
                definition: item.definition,
                translation: item.translation,
                partOfSpeech: item.partOfSpeech || item.pos,
                difficulty: item.difficulty,
                ipa: item.ipa,
            });
        });

        return { words, errors };
    } catch (error) {
        return {
            words: [],
            errors: [`Invalid JSON: ${(error as Error).message}`]
        };
    }
}

/**
 * Parse TXT file
 * Supports multiple formats:
 * 1. One word per line: "word"
 * 2. Tab-separated: "word\tdefinition\ttranslation"
 * 3. Pipe-separated: "word | definition | translation"
 */
export async function parseTXT(file: File): Promise<ParseResult> {
    const text = await file.text();
    const lines = text.split('\n').filter(line => line.trim());

    const words: ImportWord[] = [];
    const errors: string[] = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        // Try tab-separated first
        if (line.includes('\t')) {
            const parts = line.split('\t').map(p => p.trim());
            words.push({
                word: parts[0],
                definition: parts[1] || undefined,
                translation: parts[2] || undefined,
            });
        }
        // Try pipe-separated
        else if (line.includes('|')) {
            const parts = line.split('|').map(p => p.trim());
            words.push({
                word: parts[0],
                definition: parts[1] || undefined,
                translation: parts[2] || undefined,
            });
        }
        // Just word only
        else {
            words.push({
                word: line,
            });
        }
    }

    return { words, errors };
}

/**
 * Validate parsed words
 */
export function validateWords(words: ImportWord[]): string[] {
    const errors: string[] = [];

    // Filter out words with empty text
    const validWords = words.filter(w => w.word && w.word.trim());

    if (validWords.length === 0) {
        errors.push('No valid words found to import');
    }

    if (validWords.length > 1000) {
        errors.push('Too many words (max 1000 per import)');
    }

    // Check for duplicates
    const seen = new Set<string>();
    validWords.forEach((w, i) => {
        const key = w.word.toLowerCase();
        if (seen.has(key)) {
            errors.push(`Duplicate word at position ${i + 1}: "${w.word}"`);
        }
        seen.add(key);
    });

    return errors;
}
