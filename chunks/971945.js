Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(288534),
    i = r(115835),
    a = r(167385),
    o = r(628403),
    s = RegExp(
        `(denna|den h\xe4r|f\xf6rra|passerade|n\xe4sta|kommande|efter|\\+|-)\\s*(${n.TIME_UNITS_PATTERN})(?=\\W|$)`,
        "i",
    ),
    l = RegExp(
        `(denna|den h\xe4r|f\xf6rra|passerade|n\xe4sta|kommande|efter|\\+|-)\\s*(${n.TIME_UNITS_NO_ABBR_PATTERN})(?=\\W|$)`,
        "i",
    );
class u extends a.AbstractParserWithWordBoundaryChecking {
    constructor(e = !0) {
        (super(), (this.allowAbbreviations = e));
    }
    innerPattern() {
        return this.allowAbbreviations ? s : l;
    }
    innerExtract(e, t) {
        let r = t[1].toLowerCase(),
            a = (0, n.parseDuration)(t[2]);
        if (!a) return null;
        switch (r) {
            case "f\xf6rra":
            case "passerade":
            case "-":
                a = (0, o.reverseDuration)(a);
        }
        return i.ParsingComponents.createRelativeFromReference(e.reference, a);
    }
}
t.default = u;
