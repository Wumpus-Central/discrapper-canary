Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(180774),
    i = RegExp("^\\s*,?\\s*\\(?([A-Z]{2,4})\\)?(?=\\W|$)", "i");
t.default = class {
    constructor(e) {
        this.timezoneOverrides = e;
    }
    refine(e, t) {
        var r;
        let a = null != (r = e.option.timezones) ? r : {};
        return (
            t.forEach((t) => {
                var r, o;
                let s = e.text.substring(t.index + t.text.length),
                    l = i.exec(s);
                if (!l) return;
                let u = l[1].toUpperCase(),
                    c = null != (o = null != (r = t.start.date()) ? r : t.refDate) ? o : new Date(),
                    d = Object.assign(Object.assign({}, this.timezoneOverrides), a),
                    f = (0, n.toTimezoneOffset)(u, c, d);
                if (null == f) return;
                e.debug(() => {
                    console.log(`Extracting timezone: '${u}' into: ${f} for: ${t.start}`);
                });
                let h = t.start.get("timezoneOffset");
                !(null !== h && f != h && (t.start.isCertain("timezoneOffset") || u != l[1])) &&
                    (!t.start.isOnlyDate() || u == l[1]) &&
                    ((t.text += l[0]),
                    t.start.isCertain("timezoneOffset") || t.start.assign("timezoneOffset", f),
                    null == t.end || t.end.isCertain("timezoneOffset") || t.end.assign("timezoneOffset", f));
            }),
            t
        );
    }
};
