Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(793277),
    i = r(115835),
    a = r(167385);
class o extends a.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return RegExp("(?:binnen|in|binnen de|voor)\\s*(" + n.TIME_UNITS_PATTERN + ")(?=\\W|$)", "i");
    }
    innerExtract(e, t) {
        let r = (0, n.parseDuration)(t[1]);
        return i.ParsingComponents.createRelativeFromReference(e.reference, r);
    }
}
t.default = o;
