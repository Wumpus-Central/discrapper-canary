Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(474726),
    i = r(115835),
    a = r(167385),
    o = r(628403),
    s = RegExp(
        `(questo|ultimo|passato|prossimo|dopo|questa|ultima|passata|prossima|\\+|-)\\s*(${n.TIME_UNITS_PATTERN})(?=\\W|$)`,
        "i",
    );
class l extends a.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return s;
    }
    innerExtract(e, t) {
        let r = t[1].toLowerCase(),
            a = (0, n.parseDuration)(t[2]);
        switch (r) {
            case "last":
            case "past":
            case "-":
                a = (0, o.reverseDuration)(a);
        }
        return i.ParsingComponents.createRelativeFromReference(e.reference, a);
    }
}
t.default = l;
