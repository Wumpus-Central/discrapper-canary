Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(474726),
    i = r(798401),
    a = r(167385),
    o = RegExp(
        `([0-9]{4})[\\.\\/\\s](?:(${(0, i.matchAnyPattern)(n.MONTH_DICTIONARY)})|([0-9]{1,2}))[\\.\\/\\s]([0-9]{1,2})(?=\\W|$)`,
        "i",
    );
class s extends a.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return o;
    }
    innerExtract(e, t) {
        let r = t[3] ? parseInt(t[3]) : n.MONTH_DICTIONARY[t[2].toLowerCase()];
        if (r < 1 || r > 12) return null;
        let i = parseInt(t[1]);
        return { day: parseInt(t[4]), month: r, year: i };
    }
}
t.default = s;
