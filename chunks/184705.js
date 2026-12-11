(n.r(t), n.d(t, { default: () => C }));
var r = n(804552),
    i = n(128170),
    a = n(29583),
    o = n(618027),
    u = n(400050),
    s = n(216803),
    l = n(736259),
    c = n(564804);
function f(e, t) {
    for (var n = Math.abs(e).toString(); n.length < t;) n = "0" + n;
    return (e < 0 ? "-" : "") + n;
}
let d = function (e, t) {
        var n = e.getUTCFullYear(),
            r = n > 0 ? n : 1 - n;
        return f("yy" === t ? r % 100 : r, t.length);
    },
    h = function (e, t) {
        var n = e.getUTCMonth();
        return "M" === t ? String(n + 1) : f(n + 1, 2);
    },
    p = function (e, t) {
        var n = t.length;
        return f(Math.floor(e.getUTCMilliseconds() * Math.pow(10, n - 3)), t.length);
    };
function m(e, t) {
    var n = e > 0 ? "-" : "+",
        r = Math.abs(e),
        i = Math.floor(r / 60),
        a = r % 60;
    return 0 === a ? n + String(i) : n + String(i) + (t || "") + f(a, 2);
}
function y(e, t) {
    return e % 60 == 0 ? (e > 0 ? "-" : "+") + f(Math.abs(e) / 60, 2) : v(e, t);
}
function v(e, t) {
    var n = Math.abs(e);
    return (e > 0 ? "-" : "+") + f(Math.floor(n / 60), 2) + (t || "") + f(n % 60, 2);
}
let g = {
    G: function (e, t, n) {
        var r = +(e.getUTCFullYear() > 0);
        switch (t) {
            case "G":
            case "GG":
            case "GGG":
                return n.era(r, { width: "abbreviated" });
            case "GGGGG":
                return n.era(r, { width: "narrow" });
            default:
                return n.era(r, { width: "wide" });
        }
    },
    y: function (e, t, n) {
        if ("yo" === t) {
            var r = e.getUTCFullYear();
            return n.ordinalNumber(r > 0 ? r : 1 - r, { unit: "year" });
        }
        return d(e, t);
    },
    Y: function (e, t, n, r) {
        var i = (0, c.A)(e, r),
            a = i > 0 ? i : 1 - i;
        return "YY" === t ? f(a % 100, 2) : "Yo" === t ? n.ordinalNumber(a, { unit: "year" }) : f(a, t.length);
    },
    R: function (e, t) {
        return f((0, s.A)(e), t.length);
    },
    u: function (e, t) {
        return f(e.getUTCFullYear(), t.length);
    },
    Q: function (e, t, n) {
        var r = Math.ceil((e.getUTCMonth() + 1) / 3);
        switch (t) {
            case "Q":
                return String(r);
            case "QQ":
                return f(r, 2);
            case "Qo":
                return n.ordinalNumber(r, { unit: "quarter" });
            case "QQQ":
                return n.quarter(r, { width: "abbreviated", context: "formatting" });
            case "QQQQQ":
                return n.quarter(r, { width: "narrow", context: "formatting" });
            default:
                return n.quarter(r, { width: "wide", context: "formatting" });
        }
    },
    q: function (e, t, n) {
        var r = Math.ceil((e.getUTCMonth() + 1) / 3);
        switch (t) {
            case "q":
                return String(r);
            case "qq":
                return f(r, 2);
            case "qo":
                return n.ordinalNumber(r, { unit: "quarter" });
            case "qqq":
                return n.quarter(r, { width: "abbreviated", context: "standalone" });
            case "qqqqq":
                return n.quarter(r, { width: "narrow", context: "standalone" });
            default:
                return n.quarter(r, { width: "wide", context: "standalone" });
        }
    },
    M: function (e, t, n) {
        var r = e.getUTCMonth();
        switch (t) {
            case "M":
            case "MM":
                return h(e, t);
            case "Mo":
                return n.ordinalNumber(r + 1, { unit: "month" });
            case "MMM":
                return n.month(r, { width: "abbreviated", context: "formatting" });
            case "MMMMM":
                return n.month(r, { width: "narrow", context: "formatting" });
            default:
                return n.month(r, { width: "wide", context: "formatting" });
        }
    },
    L: function (e, t, n) {
        var r = e.getUTCMonth();
        switch (t) {
            case "L":
                return String(r + 1);
            case "LL":
                return f(r + 1, 2);
            case "Lo":
                return n.ordinalNumber(r + 1, { unit: "month" });
            case "LLL":
                return n.month(r, { width: "abbreviated", context: "standalone" });
            case "LLLLL":
                return n.month(r, { width: "narrow", context: "standalone" });
            default:
                return n.month(r, { width: "wide", context: "standalone" });
        }
    },
    w: function (e, t, n, r) {
        var i = (0, l.A)(e, r);
        return "wo" === t ? n.ordinalNumber(i, { unit: "week" }) : f(i, t.length);
    },
    I: function (e, t, n) {
        var r = (0, u.A)(e);
        return "Io" === t ? n.ordinalNumber(r, { unit: "week" }) : f(r, t.length);
    },
    d: function (e, t, n) {
        var r, i;
        return "do" === t
            ? n.ordinalNumber(e.getUTCDate(), { unit: "date" })
            : ((r = e), (i = t), f(r.getUTCDate(), i.length));
    },
    D: function (e, t, n) {
        var r = (function (e) {
            (0, o.A)(1, arguments);
            var t = (0, a.default)(e),
                n = t.getTime();
            return (t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0), Math.floor((n - t.getTime()) / 864e5) + 1);
        })(e);
        return "Do" === t ? n.ordinalNumber(r, { unit: "dayOfYear" }) : f(r, t.length);
    },
    E: function (e, t, n) {
        var r = e.getUTCDay();
        switch (t) {
            case "E":
            case "EE":
            case "EEE":
                return n.day(r, { width: "abbreviated", context: "formatting" });
            case "EEEEE":
                return n.day(r, { width: "narrow", context: "formatting" });
            case "EEEEEE":
                return n.day(r, { width: "short", context: "formatting" });
            default:
                return n.day(r, { width: "wide", context: "formatting" });
        }
    },
    e: function (e, t, n, r) {
        var i = e.getUTCDay(),
            a = (i - r.weekStartsOn + 8) % 7 || 7;
        switch (t) {
            case "e":
                return String(a);
            case "ee":
                return f(a, 2);
            case "eo":
                return n.ordinalNumber(a, { unit: "day" });
            case "eee":
                return n.day(i, { width: "abbreviated", context: "formatting" });
            case "eeeee":
                return n.day(i, { width: "narrow", context: "formatting" });
            case "eeeeee":
                return n.day(i, { width: "short", context: "formatting" });
            default:
                return n.day(i, { width: "wide", context: "formatting" });
        }
    },
    c: function (e, t, n, r) {
        var i = e.getUTCDay(),
            a = (i - r.weekStartsOn + 8) % 7 || 7;
        switch (t) {
            case "c":
                return String(a);
            case "cc":
                return f(a, t.length);
            case "co":
                return n.ordinalNumber(a, { unit: "day" });
            case "ccc":
                return n.day(i, { width: "abbreviated", context: "standalone" });
            case "ccccc":
                return n.day(i, { width: "narrow", context: "standalone" });
            case "cccccc":
                return n.day(i, { width: "short", context: "standalone" });
            default:
                return n.day(i, { width: "wide", context: "standalone" });
        }
    },
    i: function (e, t, n) {
        var r = e.getUTCDay(),
            i = 0 === r ? 7 : r;
        switch (t) {
            case "i":
                return String(i);
            case "ii":
                return f(i, t.length);
            case "io":
                return n.ordinalNumber(i, { unit: "day" });
            case "iii":
                return n.day(r, { width: "abbreviated", context: "formatting" });
            case "iiiii":
                return n.day(r, { width: "narrow", context: "formatting" });
            case "iiiiii":
                return n.day(r, { width: "short", context: "formatting" });
            default:
                return n.day(r, { width: "wide", context: "formatting" });
        }
    },
    a: function (e, t, n) {
        var r = e.getUTCHours() / 12 >= 1 ? "pm" : "am";
        switch (t) {
            case "a":
            case "aa":
                return n.dayPeriod(r, { width: "abbreviated", context: "formatting" });
            case "aaa":
                return n.dayPeriod(r, { width: "abbreviated", context: "formatting" }).toLowerCase();
            case "aaaaa":
                return n.dayPeriod(r, { width: "narrow", context: "formatting" });
            default:
                return n.dayPeriod(r, { width: "wide", context: "formatting" });
        }
    },
    b: function (e, t, n) {
        var r,
            i = e.getUTCHours();
        switch (((r = 12 === i ? "noon" : 0 === i ? "midnight" : i / 12 >= 1 ? "pm" : "am"), t)) {
            case "b":
            case "bb":
                return n.dayPeriod(r, { width: "abbreviated", context: "formatting" });
            case "bbb":
                return n.dayPeriod(r, { width: "abbreviated", context: "formatting" }).toLowerCase();
            case "bbbbb":
                return n.dayPeriod(r, { width: "narrow", context: "formatting" });
            default:
                return n.dayPeriod(r, { width: "wide", context: "formatting" });
        }
    },
    B: function (e, t, n) {
        var r,
            i = e.getUTCHours();
        switch (((r = i >= 17 ? "evening" : i >= 12 ? "afternoon" : i >= 4 ? "morning" : "night"), t)) {
            case "B":
            case "BB":
            case "BBB":
                return n.dayPeriod(r, { width: "abbreviated", context: "formatting" });
            case "BBBBB":
                return n.dayPeriod(r, { width: "narrow", context: "formatting" });
            default:
                return n.dayPeriod(r, { width: "wide", context: "formatting" });
        }
    },
    h: function (e, t, n) {
        if ("ho" === t) {
            var r,
                i,
                a = e.getUTCHours() % 12;
            return (0 === a && (a = 12), n.ordinalNumber(a, { unit: "hour" }));
        }
        return ((r = e), (i = t), f(r.getUTCHours() % 12 || 12, i.length));
    },
    H: function (e, t, n) {
        var r, i;
        return "Ho" === t
            ? n.ordinalNumber(e.getUTCHours(), { unit: "hour" })
            : ((r = e), (i = t), f(r.getUTCHours(), i.length));
    },
    K: function (e, t, n) {
        var r = e.getUTCHours() % 12;
        return "Ko" === t ? n.ordinalNumber(r, { unit: "hour" }) : f(r, t.length);
    },
    k: function (e, t, n) {
        var r = e.getUTCHours();
        return (0 === r && (r = 24), "ko" === t) ? n.ordinalNumber(r, { unit: "hour" }) : f(r, t.length);
    },
    m: function (e, t, n) {
        var r, i;
        return "mo" === t
            ? n.ordinalNumber(e.getUTCMinutes(), { unit: "minute" })
            : ((r = e), (i = t), f(r.getUTCMinutes(), i.length));
    },
    s: function (e, t, n) {
        var r, i;
        return "so" === t
            ? n.ordinalNumber(e.getUTCSeconds(), { unit: "second" })
            : ((r = e), (i = t), f(r.getUTCSeconds(), i.length));
    },
    S: function (e, t) {
        return p(e, t);
    },
    X: function (e, t, n, r) {
        var i = (r._originalDate || e).getTimezoneOffset();
        if (0 === i) return "Z";
        switch (t) {
            case "X":
                return y(i);
            case "XXXX":
            case "XX":
                return v(i);
            default:
                return v(i, ":");
        }
    },
    x: function (e, t, n, r) {
        var i = (r._originalDate || e).getTimezoneOffset();
        switch (t) {
            case "x":
                return y(i);
            case "xxxx":
            case "xx":
                return v(i);
            default:
                return v(i, ":");
        }
    },
    O: function (e, t, n, r) {
        var i = (r._originalDate || e).getTimezoneOffset();
        switch (t) {
            case "O":
            case "OO":
            case "OOO":
                return "GMT" + m(i, ":");
            default:
                return "GMT" + v(i, ":");
        }
    },
    z: function (e, t, n, r) {
        var i = (r._originalDate || e).getTimezoneOffset();
        switch (t) {
            case "z":
            case "zz":
            case "zzz":
                return "GMT" + m(i, ":");
            default:
                return "GMT" + v(i, ":");
        }
    },
    t: function (e, t, n, r) {
        return f(Math.floor((r._originalDate || e).getTime() / 1e3), t.length);
    },
    T: function (e, t, n, r) {
        return f((r._originalDate || e).getTime(), t.length);
    },
};
var b = n(291048),
    _ = n(84776),
    w = n(368617),
    k = n(998280),
    x = n(98430),
    S = n(728898),
    O = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
    E = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
    T = /^'([^]*?)'?$/,
    A = /''/g,
    P = /[a-zA-Z]/;
function C(e, t, n) {
    (0, o.A)(2, arguments);
    var u,
        s,
        l,
        c,
        f,
        d,
        h,
        p,
        m,
        y,
        v,
        C,
        R,
        j,
        D,
        M,
        z,
        N,
        L = String(t),
        I = (0, x.q)(),
        U = null != (u = null != (s = null == n ? void 0 : n.locale) ? s : I.locale) ? u : S.A,
        F = (0, k.A)(
            null !=
                (l =
                    null !=
                    (c =
                        null !=
                        (f =
                            null != (d = null == n ? void 0 : n.firstWeekContainsDate)
                                ? d
                                : null == n || null == (h = n.locale) || null == (p = h.options)
                                  ? void 0
                                  : p.firstWeekContainsDate)
                            ? f
                            : I.firstWeekContainsDate)
                        ? c
                        : null == (m = I.locale) || null == (y = m.options)
                          ? void 0
                          : y.firstWeekContainsDate)
                ? l
                : 1,
        );
    if (!(F >= 1 && F <= 7)) throw RangeError("firstWeekContainsDate must be between 1 and 7 inclusively");
    var Y = (0, k.A)(
        null !=
            (v =
                null !=
                (C =
                    null !=
                    (R =
                        null != (j = null == n ? void 0 : n.weekStartsOn)
                            ? j
                            : null == n || null == (D = n.locale) || null == (M = D.options)
                              ? void 0
                              : M.weekStartsOn)
                        ? R
                        : I.weekStartsOn)
                    ? C
                    : null == (z = I.locale) || null == (N = z.options)
                      ? void 0
                      : N.weekStartsOn)
            ? v
            : 0,
    );
    if (!(Y >= 0 && Y <= 6)) throw RangeError("weekStartsOn must be between 0 and 6 inclusively");
    if (!U.localize) throw RangeError("locale must contain localize property");
    if (!U.formatLong) throw RangeError("locale must contain formatLong property");
    var $ = (0, a.default)(e);
    if (!(0, r.default)($)) throw RangeError("Invalid time value");
    var Z = (0, _.A)($),
        W = (0, i.A)($, Z),
        B = { firstWeekContainsDate: F, weekStartsOn: Y, locale: U, _originalDate: $ };
    return L.match(E)
        .map(function (e) {
            var t = e[0];
            return "p" === t || "P" === t ? (0, b.A[t])(e, U.formatLong) : e;
        })
        .join("")
        .match(O)
        .map(function (r) {
            if ("''" === r) return "'";
            var i,
                a,
                o = r[0];
            if ("'" === o) {
                return (a = (i = r).match(T)) ? a[1].replace(A, "'") : i;
            }
            var u = g[o];
            if (u)
                return (
                    !(null != n && n.useAdditionalWeekYearTokens) && (0, w.xM)(r) && (0, w.lJ)(r, t, String(e)),
                    !(null != n && n.useAdditionalDayOfYearTokens) && (0, w.ef)(r) && (0, w.lJ)(r, t, String(e)),
                    u(W, r, U.localize, B)
                );
            if (o.match(P))
                throw RangeError("Format string contains an unescaped latin alphabet character `" + o + "`");
            return r;
        })
        .join("");
}
