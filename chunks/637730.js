Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(40840),
    i = r(798401),
    a = r(167385),
    o = r(855616),
    s = r(115004),
    l = RegExp(
        `(?:(?:\\,|\\(|\\\u{FF08})\\s*)?(?:on\\s*?)?(?:(this|last|past|next)\\s*)?(${(0, i.matchAnyPattern)(n.WEEKDAY_DICTIONARY)}|weekend|weekday)(?:\\s*(?:\\,|\\)|\\\u{FF09}))?(?:\\s*(this|last|past|next)\\s*week)?(?=\\W|$)`,
        "i",
    );
class u extends a.AbstractParserWithWordBoundaryChecking {
    innerPattern() {
        return l;
    }
    innerExtract(e, t) {
        let r,
            i = t[1],
            a = t[3],
            l = i || a;
        l = (l = l || "").toLowerCase();
        let u = null;
        "last" == l || "past" == l ? (u = "last") : "next" == l ? (u = "next") : "this" == l && (u = "this");
        let c = t[2].toLowerCase();
        if (void 0 !== n.WEEKDAY_DICTIONARY[c]) r = n.WEEKDAY_DICTIONARY[c];
        else if ("weekend" == c) r = "last" == u ? s.Weekday.SUNDAY : s.Weekday.SATURDAY;
        else {
            if ("weekday" != c) return null;
            let t = e.reference.getDateWithAdjustedTimezone().getDay();
            t == s.Weekday.SUNDAY || t == s.Weekday.SATURDAY
                ? (r = "last" == u ? s.Weekday.FRIDAY : s.Weekday.MONDAY)
                : ((r = t - 1), (r = ((r = "last" == u ? r - 1 : r + 1) % 5) + 1));
        }
        return (0, o.createParsingComponentsAtWeekday)(e.reference, r, u);
    }
}
t.default = u;
