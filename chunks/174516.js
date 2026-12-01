Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(40840),
    i = r(115835),
    a = r(167385),
    o = RegExp(`(${n.TIME_UNITS_PATTERN})\\s{0,5}(?:later|after|from now|henceforth|forward|out)(?=(?:\\W|$))`, "i"),
    s = RegExp(`(${n.TIME_UNITS_NO_ABBR_PATTERN})\\s{0,5}(later|after|from now)(?=\\W|$)`, "i");
class l extends a.AbstractParserWithWordBoundaryChecking {
    constructor(e) {
        (super(), (this.strictMode = e));
    }
    innerPattern() {
        return this.strictMode ? s : o;
    }
    innerExtract(e, t) {
        let r = (0, n.parseDuration)(t[1]);
        return r ? i.ParsingComponents.createRelativeFromReference(e.reference, r) : null;
    }
}
t.default = l;
