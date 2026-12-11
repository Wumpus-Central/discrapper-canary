t.d(n, { A: () => G });
var i = t(477900),
    l = t(855986),
    r = t(477782),
    a = t(993304),
    u = t(570287),
    o = t(734057),
    A = t(994500),
    d = t(287809),
    s = t(899360),
    g = t(242225),
    c = t(931937),
    f = t(149164),
    I = t(192308),
    m = t(291848),
    _ = t(146587);
let y = [];
function G(e) {
    let { user: n, location: G, source: b } = e,
        N = (0, c.A)(G),
        p = (0, l.bG)([d.default, A.A], () => (0, g.A)(n, d.default.getCurrentUser()?.id, A.A), [n]),
        v = (0, l.bG)([o.A], () => null != o.A.getDMFromUserId(n.id), [n.id]),
        E = (0, u.A)(n.id),
        T = N.length > 0 && p && (v || E),
        { data: O } = (0, f.sX)(T ? N : y),
        S = (0, l.bG)([a.A], () => a.A.getConfigs());
    if (!T || O?.length === 0) return null;
    let h = (0, s.m$)((0, s.Ay)(O), S);
    return (0, i.jsx)(r.Dr, {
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
                        t.e(936614),
                        t.e(635864),
                        t.e(248988),
                        t.e(184761),
                    ]).then(t.bind(t, 739103));
                    return (t) => (0, i.jsx)(n, { userId: e, source: b, ...t });
                })
            );
        },
    });
}
