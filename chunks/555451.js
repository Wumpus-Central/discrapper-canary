Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(579782),
    i = r(115835),
    a = r(798401),
    o = r(414533);
class s extends o.AbstractParserWithLeftRightBoundaryChecking {
    innerPatternString(e) {
        return `(\u{432} \u{43F}\u{440}\u{43E}\u{448}\u{43B}\u{43E}\u{43C}|\u{43D}\u{430} \u{43F}\u{440}\u{43E}\u{448}\u{43B}\u{43E}\u{439}|\u{43D}\u{430} \u{441}\u{43B}\u{435}\u{434}\u{443}\u{44E}\u{449}\u{435}\u{439}|\u{432} \u{441}\u{43B}\u{435}\u{434}\u{443}\u{44E}\u{449}\u{435}\u{43C}|\u{43D}\u{430} \u{44D}\u{442}\u{43E}\u{439}|\u{432} \u{44D}\u{442}\u{43E}\u{43C})\\s*(${(0, a.matchAnyPattern)(n.TIME_UNIT_DICTIONARY)})`;
    }
    innerExtract(e, t) {
        let r = t[1].toLowerCase(),
            a = t[2].toLowerCase(),
            o = n.TIME_UNIT_DICTIONARY[a];
        if (
            "\u043D\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439" == r ||
            "\u0432 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C" == r
        ) {
            let t = {};
            return ((t[o] = 1), i.ParsingComponents.createRelativeFromReference(e.reference, t));
        }
        if (
            "\u0432 \u043F\u0440\u043E\u0448\u043B\u043E\u043C" == r ||
            "\u043D\u0430 \u043F\u0440\u043E\u0448\u043B\u043E\u0439" == r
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
