Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(41943),
    i = r(115835),
    a = r(569370),
    o = r(628403);
class s extends a.AbstractParserWithLeftBoundaryChecking {
    innerPatternString(e) {
        return `(${n.TIME_UNITS_PATTERN})\\s{0,5}\u{442}\u{43E}\u{43C}\u{443}(?=(?:\\W|$))`;
    }
    innerExtract(e, t) {
        let r = (0, n.parseDuration)(t[1]),
            a = (0, o.reverseDuration)(r);
        return i.ParsingComponents.createRelativeFromReference(e.reference, a);
    }
}
t.default = s;
