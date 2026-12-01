Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(41943),
    i = r(115835),
    a = r(798401),
    o = r(569370);
class s extends o.AbstractParserWithLeftRightBoundaryChecking {
    innerPatternString(e) {
        return `(\u{432} \u{43C}\u{438}\u{43D}\u{443}\u{43B}\u{43E}\u{43C}\u{443}|\u{443} \u{43C}\u{438}\u{43D}\u{443}\u{43B}\u{43E}\u{43C}\u{443}|\u{43D}\u{430} \u{43C}\u{438}\u{43D}\u{443}\u{43B}\u{43E}\u{43C}\u{443}|\u{43C}\u{438}\u{43D}\u{443}\u{43B}\u{43E}\u{433}\u{43E}|\u{43D}\u{430} \u{43D}\u{430}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{43E}\u{43C}\u{443}|\u{432} \u{43D}\u{430}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{43E}\u{43C}\u{443}|\u{443} \u{43D}\u{430}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{43E}\u{43C}\u{443}|\u{43D}\u{430}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{43E}\u{433}\u{43E}|\u{43D}\u{430} \u{446}\u{44C}\u{43E}\u{43C}\u{443}|\u{432} \u{446}\u{44C}\u{43E}\u{43C}\u{443}|\u{443} \u{446}\u{44C}\u{43E}\u{43C}\u{443}|\u{446}\u{44C}\u{43E}\u{433}\u{43E})\\s*(${(0, a.matchAnyPattern)(n.TIME_UNIT_DICTIONARY)})(?=\\s*)`;
    }
    innerExtract(e, t) {
        let r = t[1].toLowerCase(),
            a = t[2].toLowerCase(),
            o = n.TIME_UNIT_DICTIONARY[a];
        if (
            "\u043D\u0430 \u043D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u043C\u0443" == r ||
            "\u0432 \u043D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u043C\u0443" == r ||
            "\u0443 \u043D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u043C\u0443" == r ||
            "\u043D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u0433\u043E" == r
        ) {
            let t = {};
            return ((t[o] = 1), i.ParsingComponents.createRelativeFromReference(e.reference, t));
        }
        if (
            "\u043D\u0430 \u043C\u0438\u043D\u0443\u043B\u043E\u043C\u0443" == r ||
            "\u0432 \u043C\u0438\u043D\u0443\u043B\u043E\u043C\u0443" == r ||
            "\u0443 \u043C\u0438\u043D\u0443\u043B\u043E\u043C\u0443" == r ||
            "\u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E" == r
        ) {
            let t = {};
            return ((t[o] = -1), i.ParsingComponents.createRelativeFromReference(e.reference, t));
        }
        let s = e.createParsingComponents(),
            l = new Date(e.reference.instant.getTime());
        return (
            o.match(/week/i)
                ? (l.setDate(l.getDate() - l.getDay()),
                  s.imply("day", l.getDate()),
                  s.imply("month", l.getMonth() + 1),
                  s.imply("year", l.getFullYear()))
                : o.match(/month/i)
                  ? (l.setDate(1),
                    s.imply("day", l.getDate()),
                    s.assign("year", l.getFullYear()),
                    s.assign("month", l.getMonth() + 1))
                  : o.match(/year/i) &&
                    (l.setDate(1),
                    l.setMonth(0),
                    s.imply("day", l.getDate()),
                    s.imply("month", l.getMonth() + 1),
                    s.assign("year", l.getFullYear())),
            s
        );
    }
}
t.default = s;
