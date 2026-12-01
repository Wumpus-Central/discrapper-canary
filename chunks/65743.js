Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(40840),
    i = r(115835),
    a = r(167385),
    o = r(628403),
    s = RegExp(`(${n.TIME_UNITS_PATTERN})\\s{0,5}(?:ago|before|earlier)(?=\\W|$)`, "i"),
    l = RegExp(`(${n.TIME_UNITS_NO_ABBR_PATTERN})\\s{0,5}(?:ago|before|earlier)(?=\\W|$)`, "i");
class u extends a.AbstractParserWithWordBoundaryChecking {
    constructor(e) {
        (super(), (this.strictMode = e));
    }
    innerPattern() {
        return this.strictMode ? l : s;
    }
    innerExtract(e, t) {
        let r = (0, n.parseDuration)(t[1]);
        return r ? i.ParsingComponents.createRelativeFromReference(e.reference, (0, o.reverseDuration)(r)) : null;
    }
}
t.default = u;
