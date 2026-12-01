Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(40840),
    i = r(798401),
    a = r(167385),
    o = RegExp(
        `([0-9]{4})[-\\.\\/\\s](?:(${(0, i.matchAnyPattern)(n.MONTH_DICTIONARY)})|([0-9]{1,2}))[-\\.\\/\\s]([0-9]{1,2})(?=\\W|$)`,
        "i",
    );
class s extends a.AbstractParserWithWordBoundaryChecking {
    constructor(e) {
        (super(), (this.strictMonthDateOrder = e));
    }
    innerPattern() {
        return o;
    }
    innerExtract(e, t) {
        let r = parseInt(t[1]),
            i = parseInt(t[4]),
            a = t[3] ? parseInt(t[3]) : n.MONTH_DICTIONARY[t[2].toLowerCase()];
        if (a < 1 || a > 12) {
            if (this.strictMonthDateOrder) return null;
            i >= 1 && i <= 12 && ([a, i] = [i, a]);
        }
        return i < 1 || i > 31 ? null : { day: i, month: a, year: r };
    }
}
t.default = s;
