Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(722279),
    i = r(115835),
    a = r(167385),
    o = r(628403);
class s extends a.AbstractParserWithWordBoundaryChecking {
    constructor() {
        super();
    }
    innerPattern() {
        return RegExp(`il y a\\s*(${n.TIME_UNITS_PATTERN})(?=(?:\\W|$))`, "i");
    }
    innerExtract(e, t) {
        let r = (0, n.parseDuration)(t[1]),
            a = (0, o.reverseDuration)(r);
        return i.ParsingComponents.createRelativeFromReference(e.reference, a);
    }
}
t.default = s;
