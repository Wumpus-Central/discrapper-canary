n.r(t);
var r = n(575223),
    a = n(618027),
    o = n(998280),
    i = /[T ]/,
    u = /[Z ]/i,
    l = /([Z+-].*)$/,
    s = /^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/,
    c = /^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/,
    f = /^([+-])(\d{2})(?::?(\d{2}))?$/;
function d(e) {
    return e ? parseInt(e) : 1;
}
function h(e) {
    return (e && parseFloat(e.replace(",", "."))) || 0;
}
var p = [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function y(e) {
    return e % 400 == 0 || (e % 4 == 0 && e % 100 != 0);
}
n.d(
    t,
    {},
    {
        default: function (e, t) {
            (0, a.A)(1, arguments);
            var n,
                m,
                v,
                g = (0, o.A)(null != (n = null == t ? void 0 : t.additionalDigits) ? n : 2);
            if (2 !== g && 1 !== g && 0 !== g) throw RangeError("additionalDigits must be 0, 1 or 2");
            if ("string" != typeof e && "[object String]" !== Object.prototype.toString.call(e)) return new Date(0 / 0);
            var b = (function (e) {
                var t,
                    n = {},
                    r = e.split(i);
                if (r.length > 2) return n;
                if (
                    (/:/.test(r[0])
                        ? (t = r[0])
                        : ((n.date = r[0]),
                          (t = r[1]),
                          u.test(n.date) && ((n.date = e.split(u)[0]), (t = e.substr(n.date.length, e.length)))),
                    t)
                ) {
                    var a = l.exec(t);
                    a ? ((n.time = t.replace(a[1], "")), (n.timezone = a[1])) : (n.time = t);
                }
                return n;
            })(e);
            if (b.date) {
                var w = (function (e, t) {
                    var n = RegExp("^(?:(\\d{4}|[+-]\\d{" + (4 + t) + "})|(\\d{2}|[+-]\\d{" + (2 + t) + "})$)"),
                        r = e.match(n);
                    if (!r) return { year: 0 / 0, restDateString: "" };
                    var a = r[1] ? parseInt(r[1]) : null,
                        o = r[2] ? parseInt(r[2]) : null;
                    return { year: null === o ? a : 100 * o, restDateString: e.slice((r[1] || r[2]).length) };
                })(b.date, g);
                m = (function (e, t) {
                    if (null === t) return new Date(0 / 0);
                    var n,
                        r,
                        a,
                        o,
                        i,
                        u,
                        l,
                        c,
                        f,
                        h,
                        m,
                        v,
                        g = e.match(s);
                    if (!g) return new Date(0 / 0);
                    var b = !!g[4],
                        w = d(g[1]),
                        _ = d(g[2]) - 1,
                        k = d(g[3]),
                        x = d(g[4]),
                        S = d(g[5]) - 1;
                    if (b) {
                        return ((n = x), (r = S), n >= 1 && n <= 53 && r >= 0 && r <= 6)
                            ? ((a = t),
                              (o = x),
                              (i = S),
                              (u = new Date(0)).setUTCFullYear(a, 0, 4),
                              (l = u.getUTCDay() || 7),
                              u.setUTCDate(u.getUTCDate() + ((o - 1) * 7 + i + 1 - l)),
                              u)
                            : new Date(0 / 0);
                    }
                    var O = new Date(0);
                    return ((c = t),
                    (f = _),
                    (h = k),
                    f >= 0 &&
                        f <= 11 &&
                        h >= 1 &&
                        h <= (p[f] || (y(c) ? 29 : 28)) &&
                        ((m = t), (v = w) >= 1 && v <= (y(m) ? 366 : 365)))
                        ? (O.setUTCFullYear(t, _, Math.max(w, k)), O)
                        : new Date(0 / 0);
                })(w.restDateString, w.year);
            }
            if (!m || isNaN(m.getTime())) return new Date(0 / 0);
            var _ = m.getTime(),
                k = 0;
            if (
                b.time &&
                isNaN(
                    (k = (function (e) {
                        var t,
                            n,
                            a,
                            o = e.match(c);
                        if (!o) return 0 / 0;
                        var i = h(o[1]),
                            u = h(o[2]),
                            l = h(o[3]);
                        return ((t = i),
                        (n = u),
                        (a = l),
                        24 === t ? 0 === n && 0 === a : a >= 0 && a < 60 && n >= 0 && n < 60 && t >= 0 && t < 25)
                            ? i * r.s0 + u * r.Cg + 1e3 * l
                            : 0 / 0;
                    })(b.time)),
                )
            )
                return new Date(0 / 0);
            if (b.timezone) {
                if (
                    isNaN(
                        (v = (function (e) {
                            if ("Z" === e) return 0;
                            var t,
                                n = e.match(f);
                            if (!n) return 0;
                            var a = "+" === n[1] ? -1 : 1,
                                o = parseInt(n[2]),
                                i = (n[3] && parseInt(n[3])) || 0;
                            return (t = i) >= 0 && t <= 59 ? a * (o * r.s0 + i * r.Cg) : 0 / 0;
                        })(b.timezone)),
                    )
                )
                    return new Date(0 / 0);
            } else {
                var x = new Date(_ + k),
                    S = new Date(0);
                return (
                    S.setFullYear(x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate()),
                    S.setHours(x.getUTCHours(), x.getUTCMinutes(), x.getUTCSeconds(), x.getUTCMilliseconds()),
                    S
                );
            }
            return new Date(_ + k + v);
        },
    },
);
