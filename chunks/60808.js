let n = new Map(),
    i = new Map();
r.d(
    t,
    {},
    {
        J: class {
            constructor(e, t) {
                ((this.locale = e), (this.strings = t));
            }
            format(e, t) {
                let r = this.strings.getStringForLocale(e, this.locale);
                return "function" == typeof r ? r(t, this) : r;
            }
            plural(e, t, r = "cardinal") {
                let i = t["=" + e];
                if (i) return "function" == typeof i ? i() : i;
                let a = this.locale + ":" + r,
                    o = n.get(a);
                return (
                    o || ((o = new Intl.PluralRules(this.locale, { type: r })), n.set(a, o)),
                    "function" == typeof (i = t[o.select(e)] || t.other) ? i() : i
                );
            }
            number(e) {
                let t = i.get(this.locale);
                return (t || ((t = new Intl.NumberFormat(this.locale)), i.set(this.locale, t)), t.format(e));
            }
            select(e, t) {
                let r = e[t] || e.other;
                return "function" == typeof r ? r() : r;
            }
        },
    },
);
