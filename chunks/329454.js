var n =
    (this && this.__importDefault) ||
    function (e) {
        return e && e.__esModule ? e : { default: e };
    };
(Object.defineProperty(t, "__esModule", { value: !0 }), (t.ParsingContext = t.Chrono = void 0));
let i = r(115835),
    a = n(r(614583));
class o {
    constructor(e) {
        ((this.defaultConfig = new a.default()),
            (e = e || this.defaultConfig.createCasualConfiguration()),
            (this.parsers = [...e.parsers]),
            (this.refiners = [...e.refiners]));
    }
    clone() {
        return new o({ parsers: [...this.parsers], refiners: [...this.refiners] });
    }
    parseDate(e, t, r) {
        let n = this.parse(e, t, r);
        return n.length > 0 ? n[0].start.date() : null;
    }
    parse(e, t, r) {
        let n = new s(e, t, r),
            i = [];
        return (
            this.parsers.forEach((e) => {
                let t = o.executeParser(n, e);
                i = i.concat(t);
            }),
            i.sort((e, t) => e.index - t.index),
            this.refiners.forEach(function (e) {
                i = e.refine(n, i);
            }),
            i
        );
    }
    static executeParser(e, t) {
        let r = [],
            n = t.pattern(e),
            a = e.text,
            o = e.text,
            s = n.exec(o);
        for (; s;) {
            let l = s.index + a.length - o.length;
            s.index = l;
            let u = t.extract(e, s);
            if (!u) {
                ((o = a.substring(s.index + 1)), (s = n.exec(o)));
                continue;
            }
            let c = null;
            u instanceof i.ParsingResult
                ? (c = u)
                : u instanceof i.ParsingComponents
                  ? ((c = e.createParsingResult(s.index, s[0])).start = u)
                  : (c = e.createParsingResult(s.index, s[0], u));
            let d = c.index,
                f = c.text;
            (e.debug(() => console.log(`${t.constructor.name} extracted (at index=${d}) '${f}'`)),
                r.push(c),
                (o = a.substring(d + f.length)),
                (s = n.exec(o)));
        }
        return r;
    }
}
t.Chrono = o;
class s {
    constructor(e, t, r) {
        ((this.text = e),
            (this.option = null != r ? r : {}),
            (this.reference = i.ReferenceWithTimezone.fromInput(t, this.option.timezones)),
            (this.refDate = this.reference.instant));
    }
    createParsingComponents(e) {
        return e instanceof i.ParsingComponents ? e : new i.ParsingComponents(this.reference, e);
    }
    createParsingResult(e, t, r, n) {
        let a = "string" == typeof t ? t : this.text.substring(e, t),
            o = r ? this.createParsingComponents(r) : null,
            s = n ? this.createParsingComponents(n) : null;
        return new i.ParsingResult(this.reference, e, a, o, s);
    }
    debug(e) {
        this.option.debug &&
            (this.option.debug instanceof Function ? this.option.debug(e) : this.option.debug.debug(e));
    }
}
t.ParsingContext = s;
