(r.r(t), r.d(t, { createStringInterpolator: () => A }));
var n,
    i = function () {
        return (i =
            Object.assign ||
            function (e) {
                for (var t, r = 1, n = arguments.length; r < n; r++)
                    for (var i in (t = arguments[r])) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
                return e;
            }).apply(this, arguments);
    },
    a = r(85402),
    o = r(929849),
    s = "[-+]?\\d*\\.?\\d+",
    l = s + "%";
function u() {
    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)";
}
var c = RegExp("rgb" + u(s, s, s)),
    d = RegExp("rgba" + u(s, s, s, s)),
    f = RegExp("hsl" + u(s, l, l)),
    h = RegExp("hsla" + u(s, l, l, s)),
    p = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
    m = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
    g = /^#([0-9a-fA-F]{6})$/,
    y = /^#([0-9a-fA-F]{8})$/,
    v = r(672722);
function b(e, t, r) {
    var n = (1 - Math.abs(2 * r - 1)) * t,
        i = n * (1 - Math.abs(((e / 60) % 2) - 1)),
        a = r - n / 2,
        o =
            e < 60
                ? [n, i, 0]
                : e < 120
                  ? [i, n, 0]
                  : e < 180
                    ? [0, n, i]
                    : e < 240
                      ? [0, i, n]
                      : e < 300
                        ? [i, 0, n]
                        : [n, 0, i];
    return (
        (Math.round((o[0] + a) * 255) << 24) |
        (Math.round((o[1] + a) * 255) << 16) |
        (Math.round((o[2] + a) * 255) << 8)
    );
}
function _(e) {
    var t = parseInt(e, 10);
    return t < 0 ? 0 : t > 255 ? 255 : t;
}
function w(e) {
    return (((parseFloat(e) % 360) + 360) % 360) / 360;
}
function E(e) {
    var t = parseFloat(e);
    return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t);
}
function x(e) {
    var t = parseFloat(e);
    return t < 0 ? 0 : t > 100 ? 1 : t / 100;
}
function T(e) {
    var t,
        r =
            "number" == typeof e
                ? e >>> 0 === e && e >= 0 && e <= 0xffffffff
                    ? e
                    : null
                : (t = g.exec(e))
                  ? parseInt(t[1] + "ff", 16) >>> 0
                  : v.colorNames && void 0 !== v.colorNames[e]
                    ? v.colorNames[e]
                    : (t = c.exec(e))
                      ? ((_(t[1]) << 24) | (_(t[2]) << 16) | (_(t[3]) << 8) | 255) >>> 0
                      : (t = d.exec(e))
                        ? ((_(t[1]) << 24) | (_(t[2]) << 16) | (_(t[3]) << 8) | E(t[4])) >>> 0
                        : (t = p.exec(e))
                          ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0
                          : (t = y.exec(e))
                            ? parseInt(t[1], 16) >>> 0
                            : (t = m.exec(e))
                              ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0
                              : (t = f.exec(e))
                                ? (255 | b(w(t[1]), x(t[2]), x(t[3]))) >>> 0
                                : (t = h.exec(e))
                                  ? (b(w(t[1]), x(t[2]), x(t[3])) | E(t[4])) >>> 0
                                  : null;
    return null === r
        ? e
        : "rgba(" +
              ((0xff000000 & (r = r || 0)) >>> 24) +
              ", " +
              ((0xff0000 & r) >>> 16) +
              ", " +
              ((65280 & r) >>> 8) +
              ", " +
              (255 & r) / 255 +
              ")";
}
var C = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
    P = /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi,
    S = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi,
    k = function (e, t, r, n, i) {
        return "rgba(" + Math.round(t) + ", " + Math.round(r) + ", " + Math.round(n) + ", " + i + ")";
    },
    A = function (e) {
        n || (n = v.colorNames ? RegExp("(" + Object.keys(v.colorNames).join("|") + ")", "g") : /^\b$/);
        var t = e.output.map(function (e) {
                return (0, a.oq)(e).replace(P, T).replace(n, T);
            }),
            r = t.map(function (e) {
                return e.match(C).map(Number);
            }),
            s = r[0]
                .map(function (e, t) {
                    return r.map(function (e) {
                        if (!(t in e)) throw Error('The arity of each "output" value must be equal');
                        return e[t];
                    });
                })
                .map(function (t) {
                    return (0, o.k)(i(i({}, e), { output: t }));
                });
        return function (e) {
            var r = 0;
            return t[0]
                .replace(C, function () {
                    return String(s[r++](e));
                })
                .replace(S, k);
        };
    };
