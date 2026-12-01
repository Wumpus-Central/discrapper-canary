Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(41943),
    i = r(798401),
    a = r(855616),
    o = r(569370);
class s extends o.AbstractParserWithLeftRightBoundaryChecking {
    innerPatternString(e) {
        return `(?:(?:,|\\(|\u{FF08})\\s*)?(?:\u{432}\\s*?)?(?:\u{443}\\s*?)?(?:(\u{446}\u{435}\u{439}|\u{43C}\u{438}\u{43D}\u{443}\u{43B}\u{43E}\u{433}\u{43E}|\u{43C}\u{438}\u{43D}\u{443}\u{43B}\u{438}\u{439}|\u{43F}\u{43E}\u{43F}\u{435}\u{440}\u{435}\u{434}\u{43D}\u{456}\u{439}|\u{43F}\u{43E}\u{43F}\u{435}\u{440}\u{435}\u{434}\u{43D}\u{44C}\u{43E}\u{433}\u{43E}|\u{43D}\u{430}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{43E}\u{433}\u{43E}|\u{43D}\u{430}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{438}\u{439}|\u{43D}\u{430}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{43E}\u{43C}\u{443})\\s*)?(${(0, i.matchAnyPattern)(n.WEEKDAY_DICTIONARY)})(?:\\s*(?:,|\\)|\u{FF09}))?(?:\\s*(\u{43D}\u{430}|\u{443}|\u{432})\\s*(\u{446}\u{44C}\u{43E}\u{43C}\u{443}|\u{43C}\u{438}\u{43D}\u{443}\u{43B}\u{43E}\u{43C}\u{443}|\u{43D}\u{430}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{43E}\u{43C}\u{443})\\s*\u{442}\u{438}\u{436}\u{43D}\u{456})?`;
    }
    innerExtract(e, t) {
        let r = t[2].toLocaleLowerCase(),
            i = n.WEEKDAY_DICTIONARY[r],
            o = t[1],
            s = t[3],
            l = o || s;
        l = (l = l || "").toLocaleLowerCase();
        let u = null;
        return (
            "\u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E" == l ||
            "\u043C\u0438\u043D\u0443\u043B\u0438\u0439" == l ||
            "\u043F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u0456\u0439" == l ||
            "\u043F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u044C\u043E\u0433\u043E" == l
                ? (u = "last")
                : "\u043D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u0433\u043E" == l ||
                    "\u043D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439" == l
                  ? (u = "next")
                  : ("\u0446\u0435\u0439" == l ||
                        "\u0446\u044C\u043E\u0433\u043E" == l ||
                        "\u0446\u044C\u043E\u043C\u0443" == l) &&
                    (u = "this"),
            (0, a.createParsingComponentsAtWeekday)(e.reference, i, u)
        );
    }
}
t.default = s;
