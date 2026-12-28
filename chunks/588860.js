t.d(e, { default: () => I });
var r = t(477900);
t(582128);
var i = t(165862),
    l = t(477782),
    s = t(442433),
    d = t(847767),
    o = t(358367),
    c = t(468389),
    a = t(793574),
    A = t(657391),
    u = t(50268),
    x = t(106401),
    h = t(803664),
    j = t(29293),
    X = t(291247),
    _ = t(239211),
    b = t(949674),
    U = t(399476),
    g = t(889460),
    E = t(267102),
    C = t(652215),
    p = t(146587);
function O(n) {
    let { label: e, onAction: t } = n,
        i = (0, E.aL)();
    return (0, r.jsx)(l.Dr, {
        id: "user-profile-overlay",
        label: e ?? p.intl.string(p.t.LYju5J),
        action: () => {
            (t?.(), i.dispatch(C.jej.POPOUT_CLOSE));
        },
    });
}
var f = t(198229),
    m = t(972432),
    v = t(77544);
function N(n) {
    let {
            user: e,
            guildId: t,
            channelId: d,
            mediaEngineContext: o,
            onSelect: a,
            onShowProfile: E,
            onWatchStream: C,
            appContext: N,
        } = n,
        T = O({
            onAction: function () {
                E?.();
            },
        }),
        I = (0, b.A)({ user: e, context: N }),
        P = (0, j.A)({ user: e, appContext: N }),
        y = (0, v.A)(e.id, C),
        M = (0, m.A)(e.id),
        S = (0, f.A)(e.id, o),
        k = (0, g.A)({ user: e }),
        w = (0, c.A)(null, e),
        L = (0, h.A)({ user: e, appContext: N }),
        Y = (0, _.A)({ user: e, appContext: N }),
        J = (0, U.A)({ user: e, appContext: N }),
        Z = (0, u.A)({ id: e.id, label: p.intl.string(p.t["/AXYnE"]) }),
        q = (0, x.A)(e),
        B = (0, X.A)(e, t, d),
        F = (0, A.A)({ botUser: e, entryPoint: "bot_context_menu", location: "UserOverlayContextMenu" }),
        R = e.isNonUserBot();
    return (0, r.jsxs)(i.W, {
        "data-menu-migrated-auto": !0,
        navId: "user-context",
        onClose: s.Z_,
        "aria-label": p.intl.string(p.t.liqwPJ),
        onSelect: a,
        children: [
            !R &&
                (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)(l.rX, { children: q }),
                        (0, r.jsxs)(l.rX, { children: [T, F, I, P, y] }),
                        (0, r.jsx)(l.rX, { children: M }),
                        (0, r.jsx)(l.rX, { children: w }),
                        (0, r.jsxs)(l.rX, { children: [S, k, L, J, Y] }),
                        (0, r.jsx)(l.rX, { children: B }),
                    ],
                }),
            (0, r.jsx)(l.rX, { children: Z }),
        ],
    });
}
function T(n) {
    let { user: e, mediaEngineContext: t, onSelect: d, onShowProfile: o, onWatchStream: a, appContext: X } = n,
        E = O({
            onAction: function () {
                o?.();
            },
        }),
        C = (0, b.A)({ user: e, context: X }),
        N = (0, j.A)({ user: e, appContext: X }),
        T = (0, v.A)(e.id, a),
        I = (0, m.A)(e.id),
        P = (0, f.A)(e.id, t),
        y = (0, g.A)({ user: e }),
        M = (0, c.A)(null, e),
        S = (0, h.A)({ user: e, appContext: X }),
        k = (0, _.A)({ user: e, appContext: X }),
        w = (0, U.A)({ user: e, appContext: X }),
        L = (0, u.A)({ id: e.id, label: p.intl.string(p.t["/AXYnE"]) }),
        Y = (0, x.A)(e),
        J = (0, A.A)({ botUser: e, entryPoint: "bot_context_menu", location: "UserOverlayContextMenu" }),
        Z = e.isNonUserBot();
    return (0, r.jsxs)(i.W, {
        "data-menu-migrated-auto": !0,
        navId: "user-context",
        onClose: s.Z_,
        "aria-label": p.intl.string(p.t.liqwPJ),
        onSelect: d,
        children: [
            !Z &&
                (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)(l.rX, { children: Y }),
                        (0, r.jsxs)(l.rX, { children: [E, J, C, N, T] }),
                        (0, r.jsx)(l.rX, { children: I }),
                        (0, r.jsx)(l.rX, { children: M }),
                        (0, r.jsxs)(l.rX, { children: [P, y, S, w, k] }),
                    ],
                }),
            (0, r.jsx)(l.rX, { children: L }),
        ],
    });
}
let I = (0, o.A)(
    (0, d.A)(
        function (n) {
            let { guildId: e, channelId: t, ...i } = n;
            return null != e && null != t
                ? (0, r.jsx)(N, { ...i, guildId: e, channelId: t })
                : (0, r.jsx)(T, { ...i, guildId: e, channelId: t });
        },
        { object: C.ZSU.CONTEXT_MENU },
    ),
    [a.A.CONTEXT_MENU, a.A.USER_OVERLAY_CONTEXT_MENU],
);
