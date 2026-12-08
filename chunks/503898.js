t.d(n, { A: () => b });
var i = t(477900),
    r = t(855986),
    l = t(477782),
    a = t(993304),
    u = t(570287),
    o = t(734057),
    A = t(994500),
    s = t(287809),
    d = t(899360),
    g = t(242225),
    c = t(931937),
    f = t(149164),
    I = t(192308),
    m = t(291848),
    _ = t(792996);
let G = [];
function b(e) {
    let { user: n, location: b, source: N } = e,
        p = (0, c.A)(b),
        v = (0, r.bG)([s.default, A.A], () => (0, g.A)(n, s.default.getCurrentUser()?.id, A.A), [n]),
        y = (0, r.bG)([o.A], () => null != o.A.getDMFromUserId(n.id), [n.id]),
        E = (0, u.A)(n.id),
        T = p.length > 0 && v && (y || E),
        { data: O } = (0, f.s)(T ? p : G),
        S = (0, r.bG)([a.A], () => a.A.getConfigs());
    if (!T) return null;
    let h = (0, d.m$)((0, d.Ay)(O), S);
    return (0, i.jsx)(l.Dr, {
        id: "invite-to-linked-game-organization",
        label: _.intl.string(m.default["wkSug+"]),
        subtext: h,
        disabled: null != h,
        action: () => {
            var e;
            return (
                (e = n.id),
                void (0, I.mM)(async () => {
                    let { default: n } = await Promise.all([
                        t.e(672402),
                        t.e(740775),
                        t.e(229657),
                        t.e(635864),
                        t.e(248988),
                        t.e(184761),
                    ]).then(t.bind(t, 739103));
                    return (t) => (0, i.jsx)(n, { userId: e, source: N, ...t });
                })
            );
        },
    });
}
