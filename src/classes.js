export const OP = 0;   // Opening punctuation
export const CL = 1;   // Closing punctuation
export const CP = 2;   // Closing parenthesis
export const QU = 3;   // Ambiguous quotation
export const GL = 4;   // Glue
export const NS = 5;   // Non-starters
export const EX = 6;   // Exclamation/Interrogation
export const SY = 7;   // Symbols allowing break after
export const IS = 8;   // Infix separator
export const PR = 9;   // Prefix
export const PO = 10;  // Postfix
export const NU = 11;  // Numeric
export const AL = 12;  // Alphabetic
export const HL = 13;  // Hebrew Letter
export const ID = 14;  // Ideographic
export const IN = 15;  // Inseparable characters
export const HY = 16;  // Hyphen
export const BA = 17;  // Break after
export const BB = 18;  // Break before
export const B2 = 19;  // Break on either side (but not pair)
export const ZW = 20;  // Zero-width space
export const CM = 21;  // Combining marks
export const WJ = 22;  // Word joiner
export const H2 = 23;  // Hangul LV
export const H3 = 24;  // Hangul LVT
export const JL = 25;  // Hangul L Jamo
export const JV = 26;  // Hangul V Jamo
export const JT = 27;  // Hangul T Jamo
export const RI = 28;  // Regional Indicator
export const EB = 29;  // Emoji Base
export const EM = 30;  // Emoji Modifier
export const ZWJ = 31; // Zero Width Joiner
export const CB = 32;  // Contingent break
export const AK = 33;  // Aksara
export const AP = 34;  // Aksara pre-base
export const AS = 35;  // Aksara start
export const VF = 36;  // Virama final
export const VI = 37;  // Virama
export const AI = 38;  // Ambiguous (Alphabetic or Ideograph)
export const BK = 39;  // Break (mandatory)
export const CJ = 40;  // Conditional Japanese Starter
export const CR = 41;  // Carriage return
export const LF = 42;  // Line feed
export const NL = 43;  // Next line
export const SA = 44;  // South-East Asian
export const SG = 45;  // Surrogates
export const SP = 46;  // Space
export const HH = 47;  // Unambiguous Hyphen
export const XX = 48;  // Unknown

export const CLASS_COUNT = XX + 1;

// Sets of classes, read once per character pair: a table indexed by class rather than a
// Set or an array literal, which would be searched, or built, on every call
export const classSet = (...classes) => {
  const set = new Uint8Array(CLASS_COUNT);
  for (const c of classes) {
    set[c] = 1;
  }
  return set;
};
export const alphabeticClasses = classSet(AL, HL);
