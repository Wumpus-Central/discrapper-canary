((e.exports = o), (o.default = o), (o.stable = u), (o.stableStringify = u));
var t = "[...]",
    r = "[Circular]",
    n = [],
    i = [];
function a() {
    return { depthLimit: Number.MAX_SAFE_INTEGER, edgesLimit: Number.MAX_SAFE_INTEGER };
}
function o(e, o, l, u) {
    (void 0 === u && (u = a()),
        (function e(n, i, a, o, l, u, c) {
            if (((u += 1), "object" == typeof n && null !== n)) {
                for (d = 0; d < o.length; d++) if (o[d] === n) return void s(r, n, i, l);
                if ((void 0 !== c.depthLimit && u > c.depthLimit) || (void 0 !== c.edgesLimit && a + 1 > c.edgesLimit))
                    return void s(t, n, i, l);
                if ((o.push(n), Array.isArray(n))) for (d = 0; d < n.length; d++) e(n[d], d, d, o, n, u, c);
                else {
                    var d,
                        f = Object.keys(n);
                    for (d = 0; d < f.length; d++) {
                        var p = f[d];
                        e(n[p], p, d, o, n, u, c);
                    }
                }
                o.pop();
            }
        })(e, "", 0, [], void 0, 0, u));
    try {
        d = 0 === i.length ? JSON.stringify(e, o, l) : JSON.stringify(e, c(o), l);
    } catch (e) {
        return JSON.stringify("[unable to serialize, circular reference is too complex to analyze]");
    } finally {
        for (; 0 !== n.length;) {
            var d,
                f = n.pop();
            4 === f.length ? Object.defineProperty(f[0], f[1], f[3]) : (f[0][f[1]] = f[2]);
        }
    }
    return d;
}
function s(e, t, r, a) {
    var o = Object.getOwnPropertyDescriptor(a, r);
    void 0 !== o.get
        ? o.configurable
            ? (Object.defineProperty(a, r, { value: e }), n.push([a, r, t, o]))
            : i.push([t, r, e])
        : ((a[r] = e), n.push([a, r, t]));
}
function l(e, t) {
    return e < t ? -1 : +(e > t);
}
function u(e, o, u, d) {
    void 0 === d && (d = a());
    var f,
        p =
            (function e(i, a, o, u, c, d, f) {
                if (((d += 1), "object" == typeof i && null !== i)) {
                    for (p = 0; p < u.length; p++) if (u[p] === i) return void s(r, i, a, c);
                    try {
                        if ("function" == typeof i.toJSON) return;
                    } catch (e) {
                        return;
                    }
                    if (
                        (void 0 !== f.depthLimit && d > f.depthLimit) ||
                        (void 0 !== f.edgesLimit && o + 1 > f.edgesLimit)
                    )
                        return void s(t, i, a, c);
                    if ((u.push(i), Array.isArray(i))) for (p = 0; p < i.length; p++) e(i[p], p, p, u, i, d, f);
                    else {
                        var p,
                            h = {},
                            m = Object.keys(i).sort(l);
                        for (p = 0; p < m.length; p++) {
                            var g = m[p];
                            (e(i[g], g, p, u, i, d, f), (h[g] = i[g]));
                        }
                        if (void 0 === c) return h;
                        (n.push([c, a, i]), (c[a] = h));
                    }
                    u.pop();
                }
            })(e, "", 0, [], void 0, 0, d) || e;
    try {
        f = 0 === i.length ? JSON.stringify(p, o, u) : JSON.stringify(p, c(o), u);
    } catch (e) {
        return JSON.stringify("[unable to serialize, circular reference is too complex to analyze]");
    } finally {
        for (; 0 !== n.length;) {
            var h = n.pop();
            4 === h.length ? Object.defineProperty(h[0], h[1], h[3]) : (h[0][h[1]] = h[2]);
        }
    }
    return f;
}
function c(e) {
    return (
        (e =
            void 0 !== e
                ? e
                : function (e, t) {
                      return t;
                  }),
        function (t, r) {
            if (i.length > 0)
                for (var n = 0; n < i.length; n++) {
                    var a = i[n];
                    if (a[1] === t && a[0] === r) {
                        ((r = a[2]), i.splice(n, 1));
                        break;
                    }
                }
            return e.call(this, t, r);
        }
    );
}
