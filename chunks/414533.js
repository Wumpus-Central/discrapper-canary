t.AbstractParserWithLeftRightBoundaryChecking = t.AbstractParserWithLeftBoundaryChecking = void 0;
let n = r(167385),
    i = r(579782);
class a extends n.AbstractParserWithWordBoundaryChecking {
    patternLeftBoundary() {
        return i.REGEX_PARTS.leftBoundary;
    }
    innerPattern(e) {
        return new RegExp(this.innerPatternString(e), i.REGEX_PARTS.flags);
    }
    innerPatternHasChange(e, t) {
        return !1;
    }
}
((t.AbstractParserWithLeftBoundaryChecking = a),
    (t.AbstractParserWithLeftRightBoundaryChecking = class extends a {
        innerPattern(e) {
            return RegExp(`${this.innerPatternString(e)}${i.REGEX_PARTS.rightBoundary}`, i.REGEX_PARTS.flags);
        }
    }));
