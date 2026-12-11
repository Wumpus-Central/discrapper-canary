n.r(t);
var r = n(575223),
    i = n(618027),
    a = n(998280),
    o = /[T ]/,
    u = /[Z ]/i,
    s = /([Z+-].*)$/,
    l = /^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/,
    c = /^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/,
    f = /^([+-])(\d{2})(?::?(\d{2}))?$/;
function d(e) {
    return e ? parseInt(e) : 1;
}
function h(e) {
    return (e && parseFloat(e.replace(",", "."))) || 0;
}
var p = [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function m(e) {
    return e % 400 == 0 || (e % 4 == 0 && e % 100 != 0);
}
n.d(
    t,
    {},
    {
        default: function (e, t) {
            (0, i.A)(1, arguments);
            var n,
                y,
                v,
                g = (0, a.A)(null != (n = null == t ? void 0 : t.additionalDigits) ? n : 2);
            if (2 !== g && 1 !== g && 0 !== g) throw RangeError("additionalDigits must be 0, 1 or 2");
            if ("string" != typeof e && "[object String]" !== Object.prototype.toString.call(e)) return new Date(0 / 0);
            var b = (function (e) {
                var t,
                    n = {},
                    r = e.split(o);
                if (r.length > 2) return n;
                if (
                    (/:/.test(r[0])
                        ? (t = r[0])
                        : ((n.date = r[0]),
                          (t = r[1]),
                          u.test(n.date) && ((n.date = e.split(u)[0]), (t = e.substr(n.date.length, e.length)))),
                    t)
                ) {
                    var i = s.exec(t);
                    i ? ((n.time = t.replace(i[1], "")), (n.timezone = i[1])) : (n.time = t);
                }
                return n;
            })(e);
            if (b.date) {
                var _ = (function (e, t) {
                    var n = RegExp("^(?:(\\d{4}|[+-]\\d{" + (4 + t) + "})|(\\d{2}|[+-]\\d{" + (2 + t) + "})$)"),
                        r = e.match(n);
                    if (!r) return { year: 0 / 0, restDateString: "" };
                    var i = r[1] ? parseInt(r[1]) : null,
                        a = r[2] ? parseInt(r[2]) : null;
                    return { year: null === a ? i : 100 * a, restDateString: e.slice((r[1] || r[2]).length) };
                })(b.date, g);
                y = (function (e, t) {
                    if (null === t) return new Date(0 / 0);
                    var n,
                        r,
                        i,
                        a,
                        o,
                        u,
                        s,
                        c,
                        f,
                        h,
                        y,
                        v,
                        g = e.match(l);
                    if (!g) return new Date(0 / 0);
                    var b = !!g[4],
                        _ = d(g[1]),
                        w = d(g[2]) - 1,
                        k = d(g[3]),
                        x = d(g[4]),
                        S = d(g[5]) - 1;
                    if (b) {
                        return ((n = x), (r = S), n >= 1 && n <= 53 && r >= 0 && r <= 6)
                            ? ((i = t),
                              (a = x),
                              (o = S),
                              (u = new Date(0)).setUTCFullYear(i, 0, 4),
                              (s = u.getUTCDay() || 7),
                              u.setUTCDate(u.getUTCDate() + ((a - 1) * 7 + o + 1 - s)),
                              u)
                            : new Date(0 / 0);
                    }
                    var O = new Date(0);
                    return ((c = t),
                    (f = w),
                    (h = k),
                    f >= 0 &&
                        f <= 11 &&
                        h >= 1 &&
                        h <= (p[f] || (m(c) ? 29 : 28)) &&
                        ((y = t), (v = _) >= 1 && v <= (m(y) ? 366 : 365)))
                        ? (O.setUTCFullYear(t, w, Math.max(_, k)), O)
                        : new Date(0 / 0);
                })(_.restDateString, _.year);
            }
            if (!y || isNaN(y.getTime())) return new Date(0 / 0);
            var w = y.getTime(),
                k = 0;
            if (
                b.time &&
                isNaN(
                    (k = (function (e) {
                        var t,
                            n,
                            i,
                            a = e.match(c);
                        if (!a) return 0 / 0;
                        var o = h(a[1]),
                            u = h(a[2]),
                            s = h(a[3]);
                        return ((t = o),
                        (n = u),
                        (i = s),
                        24 === t ? 0 === n && 0 === i : i >= 0 && i < 60 && n >= 0 && n < 60 && t >= 0 && t < 25)
                            ? o * r.s0 + u * r.Cg + 1e3 * s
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
                            var i = "+" === n[1] ? -1 : 1,
                                a = parseInt(n[2]),
                                o = (n[3] && parseInt(n[3])) || 0;
                            return (t = o) >= 0 && t <= 59 ? i * (a * r.s0 + o * r.Cg) : 0 / 0;
                        })(b.timezone)),
                    )
                )
                    return new Date(0 / 0);
            } else {
                var x = new Date(w + k),
                    S = new Date(0);
                return (
                    S.setFullYear(x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate()),
                    S.setHours(x.getUTCHours(), x.getUTCMinutes(), x.getUTCSeconds(), x.getUTCMilliseconds()),
                    S
                );
            }
            return new Date(w + k + v);
        },
    },
);
