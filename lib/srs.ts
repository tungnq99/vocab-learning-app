export type SRSRating = 1 | 2 | 3 | 4; // 1: Again, 2: Hard, 3: Good, 4: Easy

export interface SRSState {
    interval: number; // in days
    repetition: number;
    easeFactor: number;
}

export const INITIAL_SRS_STATE: SRSState = {
    interval: 0,
    repetition: 0,
    easeFactor: 2.5,
};

/**
 * SuperMemo 2 (SM-2) Algorithm Implementation
 * Adapted for modern usage
 */
export function calculateReview(current: SRSState, rating: SRSRating): SRSState {
    let { interval, repetition, easeFactor } = current;

    if (rating === 1) {
        // Again: Reset progress
        repetition = 0;
        interval = 1; // 1 day (or could be 1 minute in session, but DB stores days)
    } else {
        // Correct response (Hard, Good, Easy)
        if (repetition === 0) {
            interval = 1;
        } else if (repetition === 1) {
            interval = 6;
        } else {
            interval = Math.round(interval * easeFactor);
        }
        repetition += 1;
    }

    // Update Ease Factor
    // Formula: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    // q = rating (but SM2 uses 0-5, we use 1-4. let's map)
    // Map: 1(Again)->0, 2(Hard)->3, 3(Good)->4, 4(Easy)->5  (Approximate)

    // Simplification for 4-button system:
    // Easy (4): Bonus to EF
    // Good (3): No change or slight mod
    // Hard (2): Penalty to EF
    // Again (1): Big Penalty

    // Standard SM-2 modification based on rating 1-4:
    const quality = rating === 1 ? 0 : rating + 1; // Map 1->0, 2->3, 3->4, 4->5

    let newEaseFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));

    if (newEaseFactor < 1.3) newEaseFactor = 1.3; // Hard limit

    return {
        interval,
        repetition,
        easeFactor: newEaseFactor
    };
}
