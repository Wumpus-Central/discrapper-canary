e.d(t, { A: () => O, t: () => P });
var i = e(477900),
    r = e(582128),
    a = e(435558),
    l = e.n(a),
    o = e(855986);
if (221552 == e.j) var s = e(265872);
if (221552 == e.j) var d = e(365199);
var c = e(477782);
if (221552 == e.j) var u = e(165862);
var h = e(182061),
    A = e(886393),
    p = e(307623),
    j = e(660273),
    g = e(40389),
    f = e(966608),
    b = e(56562),
    m = e(146587),
    v = e(804006),
    x = e(707792),
    I = e(41402),
    C = e(271456),
    k = e(200273),
    S = e(565846),
    T = e(707653),
    X = e(50268),
    _ = e(438653),
    w = e(58736),
    y = e(253932),
    N = e(734057),
    D = e(977997),
    E = e(747926),
    G = e(652215);
function O(n) {
    let { channel: t, additionalItems: e, copyLinkItem: a } = n,
        [l, o] = r.useState(!1),
        c = r.useRef(null);
    function u() {
        o((n) => !n);
    }
    let h = m.intl.string(m.t["UKOtz+"]);
    return (0, i.jsx)(s.Y, {
        targetElementRef: c,
        shouldShow: l,
        animation: s.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        autoInvert: !1,
        onRequestClose: () => o(!1),
        renderPopout: function (n) {
            return (0, i.jsx)(z, { ...n, channel: t, additionalItems: e, copyLinkItem: a });
        },
        children: (n, t) => {
            let { isShown: e } = t;
            return (0, i.jsx)(w.Ay.Icon, {
                ...n,
                ref: c,
                onClick: u,
                tooltip: e ? null : h,
                icon: d.MoreHorizontalIcon,
                "aria-label": h,
                selected: e,
            });
        },
    });
}
function P(n) {
    let {
            copyLinkItem: t,
            includeCopyLink: e = !0,
            includeLeave: r = !0,
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        a = (0, h.A)(n),
        s = (0, x.A)(n),
        d = (0, S.A)(n.id),
        u = (0, k.A)(n),
        w = (0, X.A)({ id: n.id, label: m.intl.string(m.t.DQ797g) }),
        O = (0, A.A)(n),
        P = (0, p.A)(n),
        z = (0, j.A)(n, "Toolbar Overflow"),
        R = (0, v.A)(n, "Toolbar Overflow"),
        Y = (0, I.A)(n),
        q = (0, g.A)(n),
        F = (0, T.A)(n),
        L = (0, C.A)(n),
        M = n.isThread()
            ? (0, i.jsx)(c.Dr, {
                  id: "jump-to-top",
                  label: m.intl.string(m.t.nFP4oa),
                  action: function () {
                      f.A.jumpToMessage({ channelId: n.id, messageId: "0", jumpType: b.vx.INSTANT });
                  },
              })
            : null,
        U = (0, _.z)(n),
        B = (0, _.C)(n),
        H = y.SY.useSetting(),
        J = (0, o.bG)([D.A], () => !l().isEmpty(D.A.getVoiceStatesForChannel(n.id))),
        K = (0, o.bG)([N.A], () => null != n.parent_id && N.A.getChannel(n.parent_id)?.type === G.rbe.GUILD_APP, [
            n.parent_id,
        ]);
    return [
        (0, i.jsxs)(c.rX, { children: [z, q] }, "thread-join"),
        (0, i.jsxs)(
            c.rX,
            {
                children: [
                    M,
                    u,
                    Y,
                    d,
                    !H || J || K
                        ? null
                        : (0, i.jsx)(c.Dr, {
                              id: "open",
                              label: m.intl.string(m.t.bX7EaG),
                              action: function () {
                                  (0, E.JA)(n);
                              },
                          }),
                    L,
                ],
            },
            "thread-navigation",
        ),
        (0, i.jsx)(c.rX, { children: U }, "thread-favorites"),
        (0, i.jsxs)(c.rX, { children: [F, a, s, P] }, "thread-management"),
        (0, i.jsxs)(c.rX, { children: [r && R, B] }, "thread-leave"),
        (0, i.jsxs)(c.rX, { children: [e && (t ?? O), w] }, "thread-links"),
    ];
}
function z(n) {
    let { channel: t, closePopout: e, onSelect: r, additionalItems: a, copyLinkItem: l } = n,
        o = P(t, { copyLinkItem: l });
    return (0, i.jsxs)(u.W, {
        "data-menu-migrated": !0,
        navId: "thread-context",
        onClose: e,
        "aria-label": m.intl.string(m.t["1NBjqb"]),
        onSelect: r,
        children: [a ?? null, o],
    });
}
