var l = n(477900),
    r = n(582128),
    a = n(855986),
    i = n(46653),
    s = n(609425),
    d = n(245175);
let u = r.createContext(d.yw.OFF);
function o() {
    return r.useContext(u);
}
function c(e) {
    let { location: t, children: n } = e,
        { placement: r } = d.fM.useConfig({ location: t });
    return (0, l.jsx)(u.Provider, { value: r, children: n });
}
n.d(
    t,
    {},
    {
        ZQ: function (e) {
            let { user: t, guildId: n, location: r, children: d } = e,
                u = (0, a.bG)([i.default], () => i.default.getId() === t.id),
                o = (0, s.A)({ userId: t.id, guildId: n });
            return u || null == o ? d : (0, l.jsx)(c, { location: r, children: d });
        },
        sn: function () {
            return !(0, d.rA)(o(), d.yw.OFF);
        },
        uh: o,
    },
);
