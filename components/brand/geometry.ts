// Tight boxes around the logo shapes in MARSA_PARTS (no padding), so the animated logo and the
// header logo can share one box and line up exactly (the intro flies one onto the other).

/** Sails + dot, in the symbol's coordinates (the same box LogoMark has always used). */
export const MARK_BOX = [18, 64, 220, 122] as const;

/** Sails + dot + MARSA, in the Latin lockup's coordinates (baseline at y = 0). */
export const LOCKUP_BOX = [-1, -94.5, 633, 103] as const;

/** Sails + dot + مرسى, in the Arabic lockup's coordinates (same scale and baseline as the Latin one). */
export const LOCKUP_AR_BOX = [-377, -94.5, 564, 134] as const;
