let i = new WeakMap(),
    r = new WeakMap(),
    a = new WeakMap(),
    s = new WeakMap();
function l(e) {
    let { config: t } = e;
    if (null == t) return e;
    let n = (function e(t) {
        return "function" == typeof t
            ? (function (t) {
                  let n = r.get(t);
                  if (null != n) return n;
                  function i() {
                      for (var n = arguments.length, i = Array(n), r = 0; r < n; r++) i[r] = arguments[r];
                      let a = t(...i);
                      return null == a ? a : e(a);
                  }
                  return (r.set(t, i), i);
              })(t)
            : (function (e) {
                  if (null == e.stiffness) return e;
                  let t = i.get(e);
                  if (null != t) return t;
                  let { stiffness: n, damping: r, velocity: a, ...s } = e,
                      l = { ...s };
                  return (
                      null == l.tension && null != n && (l.tension = n),
                      null != r && (null != l.frequency ? (l.damping = r) : null == l.friction && (l.friction = r)),
                      null != a && (l.velocity = Array.isArray(a) ? a.map((e) => e / 1e3) : a / 1e3),
                      i.set(e, l),
                      l
                  );
              })(t);
    })(t);
    return n === t ? e : { ...e, config: n };
}
let o = ["enter", "leave", "update"];
function d(e) {
    if (null == e || "object" != typeof e || Array.isArray(e)) return e;
    let t = a.get(e);
    if (null != t) return t;
    let n = l(e);
    return (n !== e && a.set(e, n), n);
}
n.d(
    t,
    {},
    {
        Uj: function (e) {
            let t = l(e);
            for (let n of o) {
                let i = e[n],
                    r =
                        "function" == typeof i
                            ? (function (e) {
                                  let t = s.get(e);
                                  if (null != t) return t;
                                  let n = function () {
                                      for (var t = arguments.length, n = Array(t), i = 0; i < t; i++)
                                          n[i] = arguments[i];
                                      return d(e(...n));
                                  };
                                  return (s.set(e, n), n);
                              })(i)
                            : d(i);
                r !== i && (t === e && (t = { ...e }), (t[n] = r));
            }
            return t;
        },
        Vj: l,
    },
);
