Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(722279),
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
            `(?:les?|la|l'|du|des?)\\s*(${n.NUMBER_PATTERN})?(?:\\s*(prochaine?s?|derni[e\xe8]re?s?|pass[\xe9e]e?s?|pr[\xe9e]c[\xe9e]dents?|suivante?s?))?\\s*(${(0, o.matchAnyPattern)(n.TIME_UNIT_DICTIONARY)})(?:\\s*(prochaine?s?|derni[e\xe8]re?s?|pass[\xe9e]e?s?|pr[\xe9e]c[\xe9e]dents?|suivante?s?))?`,
            "i",
        );
    }
    innerExtract(e, t) {
        let r = t[1] ? (0, n.parseNumberPattern)(t[1]) : 1,
            a = n.TIME_UNIT_DICTIONARY[t[3].toLowerCase()],
            o = {};
        o[a] = r;
        let l = t[2] || t[4] || "";
        if ((l = l.toLowerCase()))
            return (
                (/derni[e\xe8]re?s?/.test(l) || /pass[\xe9e]e?s?/.test(l) || /pr[\xe9e]c[\xe9e]dents?/.test(l)) &&
                    (o = (0, s.reverseDuration)(o)),
                i.ParsingComponents.createRelativeFromReference(e.reference, o)
            );
    }
}
t.default = l;
