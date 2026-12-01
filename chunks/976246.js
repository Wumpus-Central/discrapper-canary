Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(579782),
    i = r(798401),
    a = r(855616),
    o = r(414533);
class s extends o.AbstractParserWithLeftRightBoundaryChecking {
    innerPatternString(e) {
        return `(?:(?:,|\\(|\u{FF08})\\s*)?(?:\u{432}\\s*?)?(?:(\u{44D}\u{442}\u{443}|\u{44D}\u{442}\u{43E}\u{442}|\u{43F}\u{440}\u{43E}\u{448}\u{43B}\u{44B}\u{439}|\u{43F}\u{440}\u{43E}\u{448}\u{43B}\u{443}\u{44E}|\u{441}\u{43B}\u{435}\u{434}\u{443}\u{44E}\u{449}\u{438}\u{439}|\u{441}\u{43B}\u{435}\u{434}\u{443}\u{44E}\u{449}\u{443}\u{44E}|\u{441}\u{43B}\u{435}\u{434}\u{443}\u{44E}\u{449}\u{435}\u{433}\u{43E})\\s*)?(${(0, i.matchAnyPattern)(n.WEEKDAY_DICTIONARY)})(?:\\s*(?:,|\\)|\u{FF09}))?(?:\\s*\u{43D}\u{430}\\s*(\u{44D}\u{442}\u{43E}\u{439}|\u{43F}\u{440}\u{43E}\u{448}\u{43B}\u{43E}\u{439}|\u{441}\u{43B}\u{435}\u{434}\u{443}\u{44E}\u{449}\u{435}\u{439})\\s*\u{43D}\u{435}\u{434}\u{435}\u{43B}\u{435})?`;
    }
    innerExtract(e, t) {
        let r = t[2].toLowerCase(),
            i = n.WEEKDAY_DICTIONARY[r],
            o = t[1],
            s = t[3],
            l = o || s;
        l = (l = l || "").toLowerCase();
        let u = null;
        return (
            "\u043F\u0440\u043E\u0448\u043B\u044B\u0439" == l ||
            "\u043F\u0440\u043E\u0448\u043B\u0443\u044E" == l ||
            "\u043F\u0440\u043E\u0448\u043B\u043E\u0439" == l
                ? (u = "last")
                : "\u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439" == l ||
                    "\u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0443\u044E" == l ||
                    "\u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439" == l ||
                    "\u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E" == l
                  ? (u = "next")
                  : ("\u044D\u0442\u043E\u0442" == l || "\u044D\u0442\u0443" == l || "\u044D\u0442\u043E\u0439" == l) &&
                    (u = "this"),
            (0, a.createParsingComponentsAtWeekday)(e.reference, i, u)
        );
    }
}
t.default = s;
