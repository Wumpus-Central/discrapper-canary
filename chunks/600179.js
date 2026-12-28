var r = n(582128);
if (221552 == n.j) var o = n(806163);
var a = n(855986),
    i = n(615890),
    l = n(751841),
    s = n(260498),
    _ = n(352571),
    c = n(313537),
    d = n(802645);
let u = 221552 == n.j ? [] : null;
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = (0, l.Xj)((0, o.zy)().pathname),
                p = (0, i.U)(() => (t ? (0, c.cR)(e) : u), [t, e]),
                m = (0, a.yK)([s.Ay], () => p.filter((e) => s.Ay.isRailProject(e)), [p]),
                g = (0, _.A)(m, n),
                h = (0, a.yK)(d.F4, () => p.filter((e) => (0, d.gM)(e.id)).map((e) => e.id), [p]),
                x = (0, a.yK)(d.F4, () => p.map((e) => (0, d._V)(e.id)), [p]),
                f = (function (e) {
                    let [t, n] = r.useState(Date.now),
                        o = e.reduce((e, n) => (null != n && n > t && n < e ? n : e), 1 / 0);
                    return (
                        r.useEffect(() => {
                            if (1 / 0 === o) return;
                            let e = setTimeout(() => n(Date.now()), o - Date.now());
                            return () => clearTimeout(e);
                        }, [o]),
                        t
                    );
                })(x);
            return r.useMemo(() => {
                let e = new Set(g),
                    t = new Set(h);
                return p.filter((r, o) => {
                    if (r.id === n) return !0;
                    let a = x[o];
                    return (null != a && a > f) || (e.has(r) && !t.has(r.id));
                });
            }, [p, g, h, x, f, n]);
        },
    },
);
