Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(793277),
    i = r(115835),
    a = r(167385),
    o = r(628403),
    s = RegExp("(" + n.TIME_UNITS_PATTERN + ")(?:geleden|voor|eerder)(?=(?:\\W|$))", "i"),
    l = RegExp("(" + n.TIME_UNITS_PATTERN + ")geleden(?=(?:\\W|$))", "i");
class u extends a.AbstractParserWithWordBoundaryChecking {
    constructor(e) {
        (super(), (this.strictMode = e));
    }
    innerPattern() {
        return this.strictMode ? l : s;
    }
    innerExtract(e, t) {
        let r = (0, n.parseDuration)(t[1]),
            a = (0, o.reverseDuration)(r);
        return i.ParsingComponents.createRelativeFromReference(e.reference, a);
    }
}
t.default = u;
