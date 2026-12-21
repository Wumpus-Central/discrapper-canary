r.d(n, { default: () => B });
var t = r(477900);
r(582128);
var i = r(165862),
    s = r(477782),
    l = r(442433),
    d = r(358367),
    a = r(793574),
    c = r(244637),
    A = r(171599),
    o = r(50268),
    h = r(93055),
    x = r(438653),
    u = r(687340),
    j = r(182061),
    X = r(886393),
    g = r(307623),
    C = r(511904),
    v = r(660273),
    b = r(40389),
    f = r(804006),
    p = r(707792),
    M = r(41402),
    m = r(855986),
    _ = r(969043),
    N = r(226698),
    T = r(374710),
    k = r(146587),
    D = r(177451),
    E = r(271456),
    I = r(200273),
    S = r(565846),
    W = r(57907),
    Z = r(375500),
    q = r(707653);
function w(e) {
    let { channel: n, onSelect: r } = e,
        d = (0, X.A)(n),
        a = (0, C.A)(n),
        h = (0, c.tM)(n),
        u = (0, c.Tn)(n),
        g = (0, A.A)(n),
        p = (0, W.A)(n),
        M = (0, j.A)(n),
        m = (0, Z.A)(n),
        _ = (0, o.A)({ id: n.id, label: k.intl.string(k.t.DQ797g) }),
        N = (0, x.z)(n),
        T = (0, v.A)(n, "Context Menu"),
        D = (0, f.A)(n, "Context Menu"),
        I = (0, b.A)(n),
        S = (0, E.A)(n),
        q = (0, x.C)(n);
    return (0, t.jsxs)(i.W, {
        "data-menu-migrated": !0,
        navId: "thread-context",
        onClose: l.Z_,
        "aria-label": k.intl.string(k.t["1NBjqb"]),
        onSelect: r,
        children: [
            (0, t.jsx)(s.rX, { children: a }, "mark-as-read-or-favorite"),
            (0, t.jsxs)(s.rX, { children: [h, u, g] }),
            (0, t.jsx)(s.rX, { children: N }),
            (0, t.jsxs)(s.rX, { children: [T, I, M, null == g && d] }, "thread-actions"),
            (0, t.jsxs)(s.rX, { children: [p, m] }, "notifications"),
            (0, t.jsx)(s.rX, { children: S }),
            (0, t.jsxs)(s.rX, { children: [D, q] }),
            (0, t.jsx)(s.rX, { children: _ }, "developer-actions"),
        ],
    });
}
function z(e) {
    let { channel: n, onSelect: r } = e,
        d = (0, X.A)(n),
        a = (0, C.A)(n),
        h = (0, c.tM)(n),
        w = (0, c.Tn)(n),
        z = (0, A.A)(n),
        B = (0, W.A)(n),
        H = (0, j.A)(n),
        L = (0, p.A)(n),
        Q = (0, g.A)(n),
        U = (0, o.A)({ id: n.id, label: k.intl.string(k.t.DQ797g) }),
        y = (0, v.A)(n, "Context Menu"),
        F = (0, f.A)(n, "Context Menu"),
        G = (0, M.A)(n),
        K = (0, E.A)(n),
        O = (0, Z.A)(n),
        R = (0, I.A)(n),
        J = (0, S.A)(n.id),
        P = (0, b.A)(n),
        V = (0, q.A)(n),
        Y = (0, x.z)(n),
        $ = (0, x.C)(n),
        ee = (function (e) {
            let n = e.isArchivedThread(),
                r = (0, T.uW)(e),
                { firstMessage: i } = (0, m.bG)([_.A], () => _.A.getMessage(e.id), [e.id]);
            return !r || n || null == i
                ? null
                : (0, t.jsx)(s.Dr, {
                      id: "resolve-report",
                      label: k.intl.string(D.default["8yIKem"]),
                      action: () => N.A.resolveFlag(e.id),
                  });
        })(n),
        en = (0, u.A)(n);
    return (0, t.jsxs)(i.W, {
        "data-menu-migrated": !0,
        navId: "thread-context",
        onClose: l.Z_,
        "aria-label": k.intl.string(k.t["1NBjqb"]),
        onSelect: r,
        children: [
            (0, t.jsx)(s.rX, { children: a }, "mark-as-read-or-favorite"),
            (0, t.jsxs)(s.rX, { children: [h, w, z] }),
            (0, t.jsx)(s.rX, { children: Y }),
            (0, t.jsxs)(s.rX, { children: [en, y, P, H, L, R, J, null == z && d] }, "thread-actions"),
            (0, t.jsxs)(s.rX, { children: [B, O] }, "notifications"),
            (0, t.jsxs)(s.rX, { children: [V, G, ee, K, Q] }, "admin-actions"),
            (0, t.jsxs)(s.rX, { children: [F, $] }),
            (0, t.jsx)(s.rX, { children: U }, "developer-actions"),
        ],
    });
}
let B = (0, d.A)(
    function (e) {
        return (0, h.DZ)() ? (0, t.jsx)(w, { ...e }) : (0, t.jsx)(z, { ...e });
    },
    [a.A.CONTEXT_MENU, a.A.CHANNEL_LIST_THREAD_MENU],
);
