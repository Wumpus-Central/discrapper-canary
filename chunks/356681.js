var n = r(319135),
    i = r(879618),
    a = r(142896),
    o = r(906046),
    s = r(267768),
    l = r(428495),
    u = o("Object.prototype.toString"),
    c = r(581070)(),
    d = "u" < typeof globalThis ? r.g : globalThis,
    f = i(),
    p = o("String.prototype.slice"),
    h =
        o("Array.prototype.indexOf", !0) ||
        function (e, t) {
            for (var r = 0; r < e.length; r += 1) if (e[r] === t) return r;
            return -1;
        },
    m = { __proto__: null };
c && s && l
    ? n(f, function (e) {
          var t = new d[e]();
          if (Symbol.toStringTag in t && l) {
              var r = l(t),
                  n = s(r, Symbol.toStringTag);
              (!n && r && (n = s(l(r), Symbol.toStringTag)), (m["$" + e] = a(n.get)));
          }
      })
    : n(f, function (e) {
          var t = new d[e](),
              r = t.slice || t.set;
          r && (m["$" + e] = a(r));
      });
var g = function (e) {
        var t = !1;
        return (
            n(m, function (r, n) {
                if (!t)
                    try {
                        "$" + r(e) === n && (t = p(n, 1));
                    } catch (e) {}
            }),
            t
        );
    },
    y = function (e) {
        var t = !1;
        return (
            n(m, function (r, n) {
                if (!t)
                    try {
                        (r(e), (t = p(n, 1)));
                    } catch (e) {}
            }),
            t
        );
    };
e.exports = function (e) {
    if (!e || "object" != typeof e) return !1;
    if (!c) {
        var t = p(u(e), 8, -1);
        return h(f, t) > -1 ? t : "Object" === t && y(e);
    }
    return s ? g(e) : null;
};
