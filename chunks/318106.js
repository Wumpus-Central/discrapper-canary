Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(793277),
    i = r(115835),
    a = r(167385),
    o = RegExp("(" + n.TIME_UNITS_PATTERN + ")(later|na|vanaf nu|voortaan|vooruit|uit)(?=(?:\\W|$))", "i"),
    s = RegExp("(" + n.TIME_UNITS_PATTERN + ")(later|vanaf nu)(?=(?:\\W|$))", "i");
class l extends a.AbstractParserWithWordBoundaryChecking {
    constructor(e) {
        (super(), (this.strictMode = e));
    }
    innerPattern() {
        return this.strictMode ? s : o;
    }
    innerExtract(e, t) {
        let r = (0, n.parseDuration)(t[1]);
        return i.ParsingComponents.createRelativeFromReference(e.reference, r);
    }
}
t.default = l;
