n(321073);
var l = n(582128),
    r = n(174947);
function i(e) {
    if (!(0, r.xZ)(e) || null == e.shopUnpublishedAt) return null;
    let t = e.shopUnpublishedAt.getTime();
    return Number.isFinite(t) ? t : null;
}
function u(e, t) {
    let n = i(e);
    return null != n && n > t ? n : null;
}
n.d(
    t,
    {},
    {
        Ay: function (e, t) {
            let [n, a] = l.useState(Date.now);
            return (
                l.useEffect(() => {
                    if (!t) return;
                    let l = Date.now(),
                        s = (function (e, t) {
                            let n = null;
                            for (let l of e) {
                                let e = u(l, t);
                                if (null == e) continue;
                                let i = e - r.G3,
                                    a = i > t ? i : e;
                                (null == n || a < n) && (n = a);
                            }
                            return n;
                        })(e, l),
                        o =
                            !(l <= n) &&
                            e.some((e) => {
                                let t = i(e);
                                if (null == t) return !1;
                                let u = t - r.G3;
                                return (u > n && u <= l) || (t > n && t <= l);
                            })
                                ? 0
                                : null == s
                                  ? null
                                  : Math.min(s - l, 0x7fffffff);
                    if (null == o) return;
                    let d = setTimeout(() => a(Date.now()), o);
                    return () => clearTimeout(d);
                }, [e, t, n]),
                l.useMemo(
                    () =>
                        t
                            ? (function (e) {
                                  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
                                      n = [],
                                      l = [];
                                  return (
                                      e.forEach((e, i) => {
                                          let a = u(e, t);
                                          null != a && a - t <= r.G3
                                              ? n.push({ item: e, deadline: a, index: i })
                                              : l.push(e);
                                      }),
                                      n.sort((e, t) => {
                                          let n = e.deadline - t.deadline;
                                          return 0 !== n ? n : e.index - t.index;
                                      }),
                                      [
                                          ...n.map((e) => {
                                              let { item: t } = e;
                                              return t;
                                          }),
                                          ...l,
                                      ]
                                  );
                              })(e, n)
                            : e,
                    [e, t, n],
                )
            );
        },
        Oh: function (e, t, n) {
            let l = e.slice(0, n).filter((e) => null != e.sku),
                r = t.slice(0, n).filter((e) => null != e.sku);
            return l.length !== r.length || l.some((e, t) => e !== r[t]);
        },
    },
);
