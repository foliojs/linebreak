import {
  AL, HL, QU, CB, HY, HH, BA, NS, BB, SY, IN, NU, PR, PO, OP, IS, CL, CP,
  ID, EB, EM, JL, JV, JT, H2, H3, AP, AK, AS, VF, VI, RI,
  CLASS_COUNT, classSet, alphabeticClasses
} from './classes.js';

const hangulClasses = classSet(JL, JV, JT, H2, H3);
const ideographicClasses = classSet(ID, EB, EM);
const prefixPostfixClasses = classSet(PR, PO);
const letterNumberClasses = classSet(AL, HL, NU);
const jamoAfterLClasses = classSet(JL, JV, H2, H3);
const jamoVClasses = classSet(JV, H2);
const jamoVTClasses = classSet(JV, JT);
const jamoTClasses = classSet(JT, H3);

// U+25CC has line break class AL
const dottedCircleClass = AL;
const aksaraClasses = classSet(AK, AS, dottedCircleClass);
const numericContextEndClasses = classSet(SY, IS, CL, CP);

const NO_BREAK = 0;
export const BREAK = 1;
export const QUOTE_CONTEXT = 1 << 1;
export const HYPHEN_CONTEXT = 1 << 2;
export const NUMERIC_CONTEXT = 1 << 3;
export const AKSARA_CONTEXT = 1 << 4;
export const BRACKET_CONTEXT = 1 << 5;
export const RI_CONTEXT = 1 << 6;
export const EMOJI_CONTEXT = 1 << 7;

// LB19 can veto the break allowed by LB20. All subsequent contextual
// rules can only forbid a break, so a class-only prohibition is final.
const getPairDecision = (left, right) => {
  let decision = BREAK;

  // LB19/LB19a
  if (left === QU || right === QU) {
    decision |= QUOTE_CONTEXT;
  }

  // LB20
  if (left === CB || right === CB) {
    return decision;
  }

  // LB20a/LB21a: the two hyphen rules together can apply to any right class.
  if (left === HY || left === HH) {
    decision |= HYPHEN_CONTEXT;
  }

  // LB21/LB21b/LB22
  if (right === BA || right === HY || right === HH || right === NS || left === BB ||
      (left === SY && right === HL) || right === IN) {
    return NO_BREAK;
  }

  const leftAlphabetic = alphabeticClasses[left] === 1;
  const rightAlphabetic = alphabeticClasses[right] === 1;
  const leftAffix = prefixPostfixClasses[left] === 1;
  const rightAffix = prefixPostfixClasses[right] === 1;

  // LB23/LB23a/LB24
  if ((leftAlphabetic && right === NU) || (left === NU && rightAlphabetic) ||
      (left === PR && ideographicClasses[right] === 1) ||
      (ideographicClasses[left] === 1 && right === PO) ||
      (leftAffix && rightAlphabetic) || (leftAlphabetic && rightAffix)) {
    return NO_BREAK;
  }

  // LB25
  if ((left === NU && rightAffix) ||
      (right === NU && (leftAffix || left === HY || left === IS || left === NU))) {
    return NO_BREAK;
  }
  if ((rightAffix && numericContextEndClasses[left] === 1) ||
      (leftAffix && right === OP) || (left === SY && right === NU)) {
    decision |= NUMERIC_CONTEXT;
  }

  // LB26/LB27
  if ((left === JL && jamoAfterLClasses[right] === 1) ||
      (jamoVClasses[left] === 1 && jamoVTClasses[right] === 1) ||
      (jamoTClasses[left] === 1 && right === JT) ||
      (hangulClasses[left] === 1 && right === PO) ||
      (left === PR && hangulClasses[right] === 1)) {
    return NO_BREAK;
  }

  // LB28/LB28a/LB29
  if ((leftAlphabetic && rightAlphabetic) ||
      (left === AP && (right === AK || right === AS)) ||
      ((left === AK || left === AS) && (right === VF || right === VI)) ||
      (left === IS && rightAlphabetic)) {
    return NO_BREAK;
  }
  if ((left === AP && right === dottedCircleClass) ||
      (left === dottedCircleClass && (right === VF || right === VI)) ||
      (left === VI && (right === AK || right === dottedCircleClass)) ||
      (aksaraClasses[left] === 1 && aksaraClasses[right] === 1)) {
    decision |= AKSARA_CONTEXT;
  }

  // LB30/LB30a/LB30b
  if ((right === OP && letterNumberClasses[left] === 1) ||
      (left === CP && letterNumberClasses[right] === 1)) {
    decision |= BRACKET_CONTEXT;
  }
  if (left === RI && right === RI) {
    decision |= RI_CONTEXT;
  }
  if (right === EM) {
    if (left === EB) return NO_BREAK;
    decision |= EMOJI_CONTEXT;
  }

  return decision; // LB31
};

const buildPairTable = () => {
  const table = new Uint8Array(CLASS_COUNT * CLASS_COUNT);
  for (let left = 0; left < CLASS_COUNT; left++) {
    for (let right = 0; right < CLASS_COUNT; right++) {
      table[left * CLASS_COUNT + right] = getPairDecision(left, right);
    }
  }
  return table;
};

export const pairTable = buildPairTable();
