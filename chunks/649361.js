var n = l(477900),
    i = l(582128),
    r = l(503698),
    a = l.n(r),
    s = l(855986),
    u = l(778712),
    o = l(97808),
    d = l(834730),
    c = l(140735),
    f = l(866665),
    m = l(939249),
    p = l(342296),
    A = l(427262),
    x = l(372423),
    h = l(29630),
    g = l(437093),
    v = l(723678),
    j = l(215380),
    I = l(146587),
    y = l(497147);
let b = { sm: u._3.SIZE_16, md: u._3.SIZE_24 };
function N(e) {
    let {
            users: t,
            projectId: l,
            guildId: r,
            size: s = "md",
            maxAvatars: f = 4,
            interactive: m = !0,
            presenceByUserId: p,
            ariaLabel: A,
            className: x,
        } = e,
        h = i.useRef(null),
        [g, v] = i.useState(0),
        N = i.useCallback((e) => {
            v((t) => Math.max(0, t + (e ? 1 : -1)));
        }, []),
        C = Math.max(1, f),
        _ = t.length > C ? t.slice(0, C - 1) : t,
        R = _.map((e) => e.id).join(",");
    if (
        (i.useEffect(() => {
            let e = h.current?.getAnimations?.({ subtree: !0 });
            if (null != e && 0 !== e.length) for (let t of e) t.currentTime = 0;
        }, [R]),
        0 === t.length)
    )
        return null;
    let T = b[s],
        O = t.length - _.length,
        P = A ?? (m ? I.intl.string(j.default.pQZqMA) : void 0);
    return (0, n.jsxs)("div", {
        ref: h,
        className: a()(y.WM, "sm" === s && y.g3, x),
        "data-paused": g > 0 ? "true" : void 0,
        role: null != P ? "group" : void 0,
        "aria-label": P,
        "aria-hidden": null == P || void 0,
        children: [
            _.map((e) =>
                (0, n.jsx)(
                    "div",
                    {
                        className: y.h$,
                        children: m
                            ? (0, n.jsx)(E, {
                                  projectId: l,
                                  user: e,
                                  guildId: r,
                                  avatarSize: T,
                                  previewActivity: p?.get(e.id) ?? null,
                                  onProfileOpenChange: N,
                              })
                            : (0, n.jsx)(o.eu, { src: e.getAvatarURL(r, (0, u.FT)(T)), size: T, "aria-hidden": !0 }),
                    },
                    e.id,
                ),
            ),
            O > 0
                ? (0, n.jsxs)(d.E, {
                      variant: "body-xs/medium",
                      color: "interactive-text-default",
                      className: a()(y.OS, "sm" === s && y.Uj),
                      children: [
                          null != P
                              ? (0, n.jsx)(c.A, { children: I.intl.formatToPlainString(I.t.RGr9tj, { count: O }) })
                              : null,
                          (0, n.jsx)("span", { "aria-hidden": !0, children: O > 99 ? ">99" : `+${O}` }),
                      ],
                  })
                : null,
        ],
    });
}
function E(e) {
    let { projectId: t, user: l, guildId: r, avatarSize: a, previewActivity: s, onProfileOpenChange: u } = e,
        o = i.useRef(null);
    return (0, n.jsx)(p.A, {
        targetElementRef: o,
        user: l,
        guildId: r,
        position: "bottom",
        clickTrap: !0,
        renderPreviewActivity:
            null != t && null != s
                ? (e) => (0, n.jsx)(g.A, { projectId: t, user: l, activity: s, isSelf: !1, onClose: e })
                : void 0,
        children: (e, t) => {
            let { isShown: i } = t;
            return (0, n.jsx)(C, {
                user: l,
                guildId: r,
                avatarSize: a,
                previewActivity: s,
                buttonRef: o,
                popoutProps: e,
                profileOpen: i,
                onProfileOpenChange: u,
            });
        },
    });
}
function C(e) {
    let {
        user: t,
        guildId: l,
        avatarSize: r,
        previewActivity: a,
        buttonRef: s,
        popoutProps: d,
        profileOpen: c,
        onProfileOpenChange: p,
    } = e;
    i.useEffect(() => {
        if (c) return (p(!0), () => p(!1));
    }, [p, c]);
    let x = (0, A.mG)(t),
        g = null != a ? `${x}: ${(0, h.oF)(a)}` : x;
    return (0, n.jsx)(f.m, {
        text: c ? null : g,
        position: "bottom",
        ariaHidden: !0,
        children: (0, n.jsxs)(m.D, {
            ...d,
            innerRef: s,
            className: y.KI,
            "aria-label": g,
            "aria-haspopup": "dialog",
            "aria-expanded": c,
            children: [
                (0, n.jsx)(o.eu, { src: t.getAvatarURL(l, (0, u.FT)(r)), size: r, "aria-hidden": !0 }),
                null != a ? (0, n.jsx)("span", { "aria-hidden": !0, className: y.tv }) : null,
            ],
        }),
    });
}
l.d(
    t,
    {},
    {
        A: function (e) {
            let { projectId: t, guildId: l } = e,
                r = (0, v.Ay)(t, l),
                a = (0, s.bG)([x.A], () => x.A.getRemoteEntries(t), [t]),
                u = i.useMemo(() => {
                    let e = new Map();
                    for (let t of a) e.set(t.userId, t.activity);
                    return e;
                }, [a]);
            return (0, n.jsx)(N, { users: r, projectId: t, guildId: l, presenceByUserId: u });
        },
        n: N,
    },
);
