Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(40840),
    i = r(115835),
    a = r(167385),
    o = RegExp(
        `(?:(?:within|in|for)\\s*)?(?:(?:about|around|roughly|approximately|just)\\s*(?:~\\s*)?)?(${n.TIME_UNITS_PATTERN})(?=\\W|$)`,
        "i",
    ),
    s = RegExp(
        `(?:within|in|for)\\s*(?:(?:about|around|roughly|approximately|just)\\s*(?:~\\s*)?)?(${n.TIME_UNITS_PATTERN})(?=\\W|$)`,
        "i",
    ),
    l = RegExp(
        `(?:within|in|for)\\s*(?:(?:about|around|roughly|approximately|just)\\s*(?:~\\s*)?)?(${n.TIME_UNITS_NO_ABBR_PATTERN})(?=\\W|$)`,
        "i",
    );
class u extends a.AbstractParserWithWordBoundaryChecking {
    constructor(e) {
        (super(), (this.strictMode = e));
    }
    innerPattern(e) {
        return this.strictMode ? l : e.option.forwardDate ? o : s;
    }
    innerExtract(e, t) {
        if (t[0].match(/^for\s*the\s*\w+/)) return null;
        let r = (0, n.parseDuration)(t[1]);
        return r ? i.ParsingComponents.createRelativeFromReference(e.reference, r) : null;
    }
}
t.default = u;
