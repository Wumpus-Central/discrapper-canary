n.d(t, { A: () => h });
var s = n(806163),
    l = n(751841),
    r = n(582128),
    i = n(855986),
    u = n(281091),
    a = n(260498),
    o = n(352571),
    c = n(313537),
    d = n(802645);
let f = [];
function h(e, t) {
    let n,
        h,
        A,
        m,
        E,
        x,
        _ = (0, l.Xj)((0, s.zy)().pathname);
    return (
        (n = (0, u.U)(() => (t ? (0, c.cR)(e) : f), [t, e])),
        (h = (0, i.yK)([a.Ay], () => n.filter((e) => a.Ay.isRailProject(e)), [n])),
        (A = (0, o.A)(h, _)),
        (m = (0, i.yK)(d.F4, () => n.filter((e) => (0, d.gM)(e.id)).map((e) => e.id), [n])),
        (x = (function (e) {
            let [t, n] = r.useState(Date.now),
                s = e.reduce((e, n) => (null != n && n > t && n < e ? n : e), 1 / 0);
            return (
                r.useEffect(() => {
                    if (1 / 0 === s) return;
                    let e = setTimeout(() => n(Date.now()), s - Date.now());
                    return () => clearTimeout(e);
                }, [s]),
                t
            );
        })((E = (0, i.yK)(d.F4, () => n.map((e) => (0, d._V)(e.id)), [n])))),
        r.useMemo(() => {
            let e = new Set(A),
                t = new Set(m);
            return n.filter((n, s) => {
                if (n.id === _) return !0;
                let l = E[s];
                return (null != l && l > x) || (e.has(n) && !t.has(n.id));
            });
        }, [n, A, m, E, x, _])
    );
}
