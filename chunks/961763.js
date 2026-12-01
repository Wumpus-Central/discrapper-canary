Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(579782),
    i = r(115835),
    a = r(414533),
    o = r(628403);
class s extends a.AbstractParserWithLeftBoundaryChecking {
    innerPatternString(e) {
        return `(${n.TIME_UNITS_PATTERN})\\s{0,5}\u{43D}\u{430}\u{437}\u{430}\u{434}(?=(?:\\W|$))`;
    }
    innerExtract(e, t) {
        let r = (0, n.parseDuration)(t[1]),
            a = (0, o.reverseDuration)(r);
        return i.ParsingComponents.createRelativeFromReference(e.reference, a);
    }
}
t.default = s;
