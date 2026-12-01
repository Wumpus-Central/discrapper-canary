Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(687204),
    i = r(115835),
    a = r(167385),
    o = r(798401),
    s = r(628403);
class l extends a.AbstractParserWithWordBoundaryChecking {
    constructor() {
        super();
    }
    innerPattern() {
        return RegExp(
            `(?:\\s*((?:n\xe4chste|kommende|folgende|letzte|vergangene|vorige|vor(?:her|an)gegangene)(?:s|n|m|r)?|vor|in)\\s*)?(${n.NUMBER_PATTERN})?(?:\\s*(n\xe4chste|kommende|folgende|letzte|vergangene|vorige|vor(?:her|an)gegangene)(?:s|n|m|r)?)?\\s*(${(0, o.matchAnyPattern)(n.TIME_UNIT_DICTIONARY)})`,
            "i",
        );
    }
    innerExtract(e, t) {
        let r = t[2] ? (0, n.parseNumberPattern)(t[2]) : 1,
            a = n.TIME_UNIT_DICTIONARY[t[4].toLowerCase()],
            o = {};
        o[a] = r;
        let l = t[1] || t[3] || "";
        if ((l = l.toLowerCase()))
            return (
                (/vor/.test(l) || /letzte/.test(l) || /vergangen/.test(l)) && (o = (0, s.reverseDuration)(o)),
                i.ParsingComponents.createRelativeFromReference(e.reference, o)
            );
    }
}
t.default = l;
