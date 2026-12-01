Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(115004),
    i = r(167385);
class a extends i.AbstractParserWithWordBoundaryChecking {
    innerPattern(e) {
        return /(cet?)?\s*(matin|soir|apr\xe8s-midi|aprem|a midi|\xe0 minuit)(?=\W|$)/i;
    }
    innerExtract(e, t) {
        let r = t[2].toLowerCase(),
            i = e.createParsingComponents();
        switch (r) {
            case "apr\xe8s-midi":
            case "aprem":
                (i.imply("hour", 14), i.imply("minute", 0), i.imply("meridiem", n.Meridiem.PM));
                break;
            case "soir":
                (i.imply("hour", 18), i.imply("minute", 0), i.imply("meridiem", n.Meridiem.PM));
                break;
            case "matin":
                (i.imply("hour", 8), i.imply("minute", 0), i.imply("meridiem", n.Meridiem.AM));
                break;
            case "a midi":
                (i.imply("hour", 12), i.imply("minute", 0), i.imply("meridiem", n.Meridiem.AM));
                break;
            case "\xe0 minuit":
                (i.imply("hour", 0), i.imply("meridiem", n.Meridiem.AM));
        }
        return i;
    }
}
t.default = a;
