Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(574253),
    i = r(535490),
    a = RegExp(
        "([0-9\uFF10-\uFF19]{4}[\\/|\\\uFF0F])?([0-1\uFF10-\uFF11]{0,1}[0-9\uFF10-\uFF19]{1})(?:[\\/|\\\uFF0F]([0-3\uFF10-\uFF13]{0,1}[0-9\uFF10-\uFF19]{1}))",
        "i",
    );
t.default = class {
    pattern() {
        return a;
    }
    extract(e, t) {
        let r = e.createParsingComponents(),
            a = parseInt((0, i.toHankaku)(t[2])),
            o = parseInt((0, i.toHankaku)(t[3]));
        if (a < 1 || a > 12 || o < 1 || o > 31) return null;
        if ((r.assign("day", o), r.assign("month", a), t[1])) {
            let e = parseInt((0, i.toHankaku)(t[1])),
                a = (0, n.findMostLikelyADYear)(e);
            r.assign("year", a);
        } else {
            let t = (0, n.findYearClosestToRef)(e.reference.instant, o, a);
            r.imply("year", t);
        }
        return r;
    }
};
