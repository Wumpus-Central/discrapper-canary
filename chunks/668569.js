var i = t(477900);
t(582128);
var r = t(165862),
    s = t(477782),
    c = t(442433),
    d = t(820284),
    l = t(468389),
    A = t(793574),
    o = t(688810),
    a = t(657391),
    u = t(50268),
    h = t(106401),
    x = t(803664),
    j = t(29293),
    E = t(509302),
    X = t(497600),
    _ = t(239211),
    U = t(949674),
    b = t(399476),
    p = t(889460),
    C = t(301541),
    N = t(460597),
    T = t(198229),
    f = t(243949),
    g = t(972432),
    k = t(77544),
    m = t(652215),
    v = t(146587);
function I(n) {
    let {
            user: e,
            guildId: t,
            channelId: d,
            showMediaItems: A = !1,
            mediaEngineContext: o,
            onSelect: I,
            onInteraction: M,
            appContext: P = m.BRT.APP,
        } = n,
        w = (0, f.A)({ userId: e.id, guildId: t, channelId: d }),
        y = (0, C.A)(e.id, P),
        R = (0, U.A)({ user: e }),
        S = (0, X.A)({ user: e, guildId: t, channelId: d, context: P }),
        B = (0, j.A)({ user: e }),
        G = (0, k.A)(e.id),
        O = (0, g.A)(e.id),
        Z = (0, T.A)(e.id, o),
        q = (0, p.A)({ user: e }),
        F = (0, l.A)(null, e),
        J = (0, x.A)({ user: e }),
        L = (0, E.A)({ user: e }),
        W = (0, N.A)({ user: e }),
        Y = (0, _.A)({ user: e }),
        z = (0, b.A)({ user: e }),
        D = (0, u.A)({ id: e.id, label: v.intl.string(v.t["/AXYnE"]) }),
        H = (0, h.A)(e),
        K = (0, a.A)({ botUser: e, entryPoint: "bot_context_menu", location: "UserGenericContextMenu" }),
        Q = e.isNonUserBot();
    return (0, i.jsxs)(r.W, {
        "data-menu-migrated": !0,
        navId: "user-context",
        onClose: c.Z_,
        "aria-label": v.intl.string(v.t.liqwPJ),
        onSelect: I,
        onInteraction: M,
        children: [
            !Q &&
                (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(s.rX, { children: H }),
                        (0, i.jsxs)(s.rX, { children: [w, K, y, R, S, B, G] }),
                        A && (0, i.jsx)(s.rX, { children: O }),
                        (0, i.jsx)(s.rX, { children: F }),
                        (0, i.jsxs)(s.rX, { children: [A && Z, q, J, L, W, z, Y] }),
                    ],
                }),
            (0, i.jsx)(s.rX, { children: D }),
        ],
    });
}
t.d(
    e,
    {},
    {
        default: function (n) {
            let { analyticsLocations: e } = (0, o.Ay)(
                n.analyticsLocations ?? [],
                A.A.CONTEXT_MENU,
                A.A.USER_GENERIC_MENU,
            );
            return (0, i.jsx)(o.f5, {
                value: e,
                children: (0, i.jsx)(d.A, { object: m.ZSU.CONTEXT_MENU, children: (0, i.jsx)(I, { ...n }) }),
            });
        },
    },
);
