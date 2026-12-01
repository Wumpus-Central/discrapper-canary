Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(474726),
    i = r(115835),
    a = r(167385),
    o = RegExp(
        `(?:within|in|for)\\s*(?:(?:pi\xf9 o meno|intorno|approssimativamente|verso|verso le)\\s*(?:~\\s*)?)?(${n.TIME_UNITS_PATTERN})(?=\\W|$)`,
        "i",
    ),
    s = RegExp(
        `(?:(?:pi\xf9 o meno|intorno|approssimativamente|verso|verso le)\\s*(?:~\\s*)?)?(${n.TIME_UNITS_PATTERN})(?=\\W|$)`,
        "i",
    );
class l extends a.AbstractParserWithWordBoundaryChecking {
    innerPattern(e) {
        return e.option.forwardDate ? s : o;
    }
    innerExtract(e, t) {
        let r = (0, n.parseDuration)(t[1]);
        return i.ParsingComponents.createRelativeFromReference(e.reference, r);
    }
}
t.default = l;
