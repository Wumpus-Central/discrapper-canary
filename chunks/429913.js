var i = n(582128),
    r = n(435558),
    a = n.n(r),
    s = n(855986),
    l = n(52133),
    o = n(403362),
    d = n(627363),
    u = n(587895),
    c = n(652215);
function _(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        n = i.useRef([]);
    return (
        i.useEffect(() => {
            t &&
                !(0, l.v)(e, n.current) &&
                (d.Ay.fetchApplications(a()(e).filter(o.Vq).uniq().value(), !1).catch(c.tEg), (n.current = e));
        }, [e, t]),
        (0, s.yK)([u.A], () => e.map((e) => (null != e ? u.A.getApplication(e) : void 0)))
    );
}
n.d(
    t,
    {},
    {
        A: _,
        h: function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
            return _(null != e ? [e] : [], t)[0];
        },
    },
);
