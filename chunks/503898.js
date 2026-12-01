n.d(t, { A: () => N });
var a = n(477900),
    i = n(855986),
    r = n(477782),
    l = n(570287),
    u = n(734057),
    A = n(994500),
    o = n(287809),
    s = n(899360),
    d = n(242225),
    c = n(931937),
    I = n(149164),
    g = n(192308),
    f = n(291848),
    p = n(792996);
let G = [];
function N(e) {
    let { user: t, location: N, source: m } = e,
        O = (0, c.A)(N),
        _ = (0, i.bG)([o.default, A.A], () => (0, d.A)(t, o.default.getCurrentUser()?.id, A.A), [t]),
        y = (0, i.bG)([u.A], () => null != u.A.getDMFromUserId(t.id), [t.id]),
        E = (0, l.A)(t.id),
        b = O.length > 0 && _ && (y || E),
        { data: S } = (0, I.s)(b ? O : G);
    if (!b) return null;
    let T = (0, s.m$)((0, s.Ay)(S));
    return (0, a.jsx)(r.Dr, {
        id: "invite-to-linked-game-organization",
        label: p.intl.string(f.default["wkSug+"]),
        subtext: T,
        disabled: null != T,
        action: () => {
            var e;
            return (
                (e = t.id),
                void (0, g.mM)(async () => {
                    let { default: t } = await Promise.all([
                        n.e(672402),
                        n.e(740775),
                        n.e(229657),
                        n.e(635864),
                        n.e(248988),
                        n.e(184761),
                    ]).then(n.bind(n, 739103));
                    return (n) => (0, a.jsx)(t, { userId: e, source: m, ...n });
                })
            );
        },
    });
}
