Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(574253),
    i = RegExp(
        "([^\\d]|^)([0-3]{0,1}[0-9]{1})[\\/\\.\\-]([0-3]{0,1}[0-9]{1})(?:[\\/\\.\\-]([0-9]{4}|[0-9]{2}))?(\\W|$)",
        "i",
    );
t.default = class {
    constructor(e) {
        ((this.groupNumberMonth = e ? 3 : 2), (this.groupNumberDay = e ? 2 : 3));
    }
    pattern() {
        return i;
    }
    extract(e, t) {
        let r = t.index + t[1].length,
            i = t.index + t[0].length - t[5].length;
        if (
            (r > 0 && e.text.substring(0, r).match("\\d/?$")) ||
            (i < e.text.length && e.text.substring(i).match("^/?\\d"))
        )
            return;
        let a = e.text.substring(r, i);
        if (a.match(/^\d\.\d$/) || a.match(/^\d\.\d{1,2}\.\d{1,2}\s*$/) || (!t[4] && 0 > a.indexOf("/"))) return;
        let o = e.createParsingResult(r, a),
            s = parseInt(t[this.groupNumberMonth]),
            l = parseInt(t[this.groupNumberDay]);
        if ((s < 1 || s > 12) && s > 12)
            if (!(l >= 1) || !(l <= 12) || !(s <= 31)) return null;
            else [l, s] = [s, l];
        if (l < 1 || l > 31) return null;
        if ((o.start.assign("day", l), o.start.assign("month", s), t[4])) {
            let e = parseInt(t[4]),
                r = (0, n.findMostLikelyADYear)(e);
            o.start.assign("year", r);
        } else {
            let t = (0, n.findYearClosestToRef)(e.refDate, l, s);
            o.start.imply("year", t);
        }
        return o.addTag("parser/SlashDateFormatParser");
    }
};
