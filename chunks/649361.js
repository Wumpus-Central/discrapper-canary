var n = l(477900),
    r = l(582128),
    i = l(503698),
    a = l.n(i),
    s = l(855986),
    u = l(778712),
    d = l(97808),
    o = l(834730),
    c = l(140735),
    f = l(866665),
    p = l(939249),
    m = l(342296),
    A = l(427262),
    g = l(372423),
    h = l(29630),
    x = l(437093),
    v = l(723678),
    j = l(215380),
    I = l(146587),
    y = l(497147);
let b = { sm: u._3.SIZE_16, md: u._3.SIZE_24 };
function _(e) {
    let {
            users: t,
            projectId: l,
            guildId: i,
            size: s = "md",
            maxAvatars: f = 4,
            interactive: p = !0,
            presenceByUserId: m,
            ariaLabel: A,
            className: g,
        } = e,
        h = r.useRef(null),
        [x, v] = r.useState(0),
        _ = r.useCallback((e) => {
            v((t) => Math.max(0, t + (e ? 1 : -1)));
        }, []),
        E = Math.max(1, f),
        P = t.length > E ? t.slice(0, E - 1) : t,
        N = P.map((e) => e.id).join(",");
    if (
        (r.useEffect(() => {
            let e = h.current?.getAnimations?.({ subtree: !0 });
            if (null != e && 0 !== e.length) for (let t of e) t.currentTime = 0;
        }, [N]),
        0 === t.length)
    )
        return null;
    let S = b[s],
        T = t.length - P.length,
        R = A ?? (p ? I.intl.string(j.default.pQZqMA) : void 0);
    return (0, n.jsxs)("div", {
        ref: h,
        className: a()(y.WM, "sm" === s && y.g3, g),
        "data-paused": x > 0 ? "true" : void 0,
        role: null != R ? "group" : void 0,
        "aria-label": R,
        "aria-hidden": null == R || void 0,
        children: [
            P.map((e) =>
                (0, n.jsx)(
                    "div",
                    {
                        className: y.h$,
                        children: p
                            ? (0, n.jsx)(C, {
                                  projectId: l,
                                  user: e,
                                  guildId: i,
                                  avatarSize: S,
                                  previewActivity: m?.get(e.id) ?? null,
                                  onProfileOpenChange: _,
                              })
                            : (0, n.jsx)(d.eu, { src: e.getAvatarURL(i, (0, u.FT)(S)), size: S, "aria-hidden": !0 }),
                    },
                    e.id,
                ),
            ),
            T > 0
                ? (0, n.jsxs)(o.E, {
                      variant: "body-xs/medium",
                      color: "interactive-text-default",
                      className: a()(y.OS, "sm" === s && y.Uj),
                      children: [
                          null != R
                              ? (0, n.jsx)(c.A, { children: I.intl.formatToPlainString(I.t.RGr9tj, { count: T }) })
                              : null,
                          (0, n.jsx)("span", { "aria-hidden": !0, children: T > 99 ? ">99" : `+${T}` }),
                      ],
                  })
                : null,
        ],
    });
}
function C(e) {
    let { projectId: t, user: l, guildId: i, avatarSize: a, previewActivity: s, onProfileOpenChange: u } = e,
        d = r.useRef(null);
    return (0, n.jsx)(m.A, {
        targetElementRef: d,
        user: l,
        guildId: i,
        position: "bottom",
        clickTrap: !0,
        renderPreviewActivity:
            null != t && null != s
                ? (e) => (0, n.jsx)(x.A, { projectId: t, user: l, activity: s, isSelf: !1, onClose: e })
                : void 0,
        children: (e, t) => {
            let { isShown: r } = t;
            return (0, n.jsx)(E, {
                user: l,
                guildId: i,
                avatarSize: a,
                previewActivity: s,
                buttonRef: d,
                popoutProps: e,
                profileOpen: r,
                onProfileOpenChange: u,
            });
        },
    });
}
function E(e) {
    let {
        user: t,
        guildId: l,
        avatarSize: i,
        previewActivity: a,
        buttonRef: s,
        popoutProps: o,
        profileOpen: c,
        onProfileOpenChange: m,
    } = e;
    r.useEffect(() => {
        if (c) return (m(!0), () => m(!1));
    }, [m, c]);
    let g = (0, A.mG)(t),
        x = null != a ? `${g}: ${(0, h.oF)(a)}` : g;
    return (0, n.jsx)(f.m, {
        text: c ? null : x,
        position: "bottom",
        ariaHidden: !0,
        children: (0, n.jsxs)(p.D, {
            ...o,
            innerRef: s,
            className: y.KI,
            "aria-label": x,
            "aria-haspopup": "dialog",
            "aria-expanded": c,
            children: [
                (0, n.jsx)(d.eu, { src: t.getAvatarURL(l, (0, u.FT)(i)), size: i, "aria-hidden": !0 }),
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
                i = (0, v.Ay)(t, l),
                a = (0, s.bG)([g.A], () => g.A.getRemoteEntries(t), [t]),
                u = r.useMemo(() => {
                    let e = new Map();
                    for (let t of a) e.set(t.userId, t.activity);
                    return e;
                }, [a]);
            return (0, n.jsx)(_, { users: i, projectId: t, guildId: l, presenceByUserId: u });
        },
        n: _,
    },
);
