Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(474726),
    i = r(115835),
    a = r(167385),
    o = RegExp(
        `(${n.TIME_UNITS_PATTERN})\\s{0,5}(?:dopo|pi\xf9 tardi|da adesso|avanti|oltre|a seguire)(?=(?:\\W|$))`,
        "i",
    ),
    s = RegExp("(" + n.TIME_UNITS_PATTERN + ")(dopo|pi\xf9 tardi)(?=(?:\\W|$))", "i");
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
