t.d(n, { A: () => p });
var l = t(477900),
    i = t(855986),
    r = t(477782),
    a = t(570287),
    u = t(734057),
    o = t(994500),
    A = t(287809),
    s = t(899360),
    d = t(242225),
    c = t(931937),
    f = t(149164),
    g = t(192308),
    I = t(291848),
    _ = t(792996);
let m = [];
function p(e) {
    let { user: n, location: p, source: y } = e,
        N = (0, c.A)(p),
        b = (0, i.bG)([A.default, o.A], () => (0, d.A)(n, A.default.getCurrentUser()?.id, o.A), [n]),
        v = (0, i.bG)([u.A], () => null != u.A.getDMFromUserId(n.id), [n.id]),
        E = (0, a.A)(n.id),
        G = N.length > 0 && b && (v || E),
        { data: T } = (0, f.s)(G ? N : m);
    if (!G) return null;
    let O = (0, s.m$)((0, s.Ay)(T));
    return (0, l.jsx)(r.Dr, {
        id: "invite-to-linked-game-organization",
        label: _.intl.string(I.default["wkSug+"]),
        subtext: O,
        disabled: null != O,
        action: () => {
            var e;
            return (
                (e = n.id),
                void (0, g.mM)(async () => {
                    let { default: n } = await Promise.all([
                        t.e(672402),
                        t.e(740775),
                        t.e(229657),
                        t.e(635864),
                        t.e(248988),
                        t.e(184761),
                    ]).then(t.bind(t, 739103));
                    return (t) => (0, l.jsx)(n, { userId: e, source: y, ...t });
                })
            );
        },
    });
}
