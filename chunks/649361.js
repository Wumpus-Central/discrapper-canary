var r = n(477900),
    o = n(582128),
    a = n(503698),
    i = n.n(a),
    l = n(855986),
    s = n(778712),
    _ = n(97808),
    c = n(834730),
    d = n(140735),
    u = n(866665),
    p = n(939249),
    m = n(342296),
    g = n(427262),
    h = n(372423),
    x = n(29630),
    f = n(437093),
    C = n(723678),
    v = n(215380),
    b = n(146587),
    A = n(497147);
let I = { sm: s._3.SIZE_16, md: s._3.SIZE_24 };
function y(e) {
    let {
            users: t,
            projectId: n,
            guildId: a,
            size: l = "md",
            maxAvatars: u = 4,
            interactive: p = !0,
            presenceByUserId: m,
            ariaLabel: g,
            className: h,
        } = e,
        x = o.useRef(null),
        [f, C] = o.useState(0),
        y = o.useCallback((e) => {
            C((t) => Math.max(0, t + (e ? 1 : -1)));
        }, []),
        w = Math.max(1, u),
        S = t.length > w ? t.slice(0, w - 1) : t,
        T = S.map((e) => e.id).join(",");
    if (
        (o.useEffect(() => {
            let e = x.current?.getAnimations?.({ subtree: !0 });
            if (null != e && 0 !== e.length) for (let t of e) t.currentTime = 0;
        }, [T]),
        0 === t.length)
    )
        return null;
    let L = I[l],
        j = t.length - S.length,
        E = g ?? (p ? b.intl.string(v.default.pQZqMA) : void 0);
    return (0, r.jsxs)("div", {
        ref: x,
        className: i()(A.WM, "sm" === l && A.g3, h),
        "data-paused": f > 0 ? "true" : void 0,
        role: null != E ? "group" : void 0,
        "aria-label": E,
        "aria-hidden": null == E || void 0,
        children: [
            S.map((e) =>
                (0, r.jsx)(
                    "div",
                    {
                        className: A.h$,
                        children: p
                            ? (0, r.jsx)(k, {
                                  projectId: n,
                                  user: e,
                                  guildId: a,
                                  avatarSize: L,
                                  previewActivity: m?.get(e.id) ?? null,
                                  onProfileOpenChange: y,
                              })
                            : (0, r.jsx)(_.eu, { src: e.getAvatarURL(a, (0, s.FT)(L)), size: L, "aria-hidden": !0 }),
                    },
                    e.id,
                ),
            ),
            j > 0
                ? (0, r.jsxs)(c.E, {
                      variant: "body-xs/medium",
                      color: "interactive-text-default",
                      className: i()(A.OS, "sm" === l && A.Uj),
                      children: [
                          null != E
                              ? (0, r.jsx)(d.A, { children: b.intl.formatToPlainString(b.t.RGr9tj, { count: j }) })
                              : null,
                          (0, r.jsx)("span", { "aria-hidden": !0, children: j > 99 ? ">99" : `+${j}` }),
                      ],
                  })
                : null,
        ],
    });
}
function k(e) {
    let { projectId: t, user: n, guildId: a, avatarSize: i, previewActivity: l, onProfileOpenChange: s } = e,
        _ = o.useRef(null);
    return (0, r.jsx)(m.A, {
        targetElementRef: _,
        user: n,
        guildId: a,
        position: "bottom",
        clickTrap: !0,
        renderPreviewActivity:
            null != t && null != l
                ? (e) => (0, r.jsx)(f.A, { projectId: t, user: n, activity: l, isSelf: !1, onClose: e })
                : void 0,
        children: (e, t) => {
            let { isShown: o } = t;
            return (0, r.jsx)(w, {
                user: n,
                guildId: a,
                avatarSize: i,
                previewActivity: l,
                buttonRef: _,
                popoutProps: e,
                profileOpen: o,
                onProfileOpenChange: s,
            });
        },
    });
}
function w(e) {
    let {
        user: t,
        guildId: n,
        avatarSize: a,
        previewActivity: i,
        buttonRef: l,
        popoutProps: c,
        profileOpen: d,
        onProfileOpenChange: m,
    } = e;
    o.useEffect(() => {
        if (d) return (m(!0), () => m(!1));
    }, [m, d]);
    let h = (0, g.mG)(t),
        f = null != i ? `${h}: ${(0, x.oF)(i)}` : h;
    return (0, r.jsx)(u.m, {
        text: d ? null : f,
        position: "bottom",
        ariaHidden: !0,
        children: (0, r.jsxs)(p.D, {
            ...c,
            innerRef: l,
            className: A.KI,
            "aria-label": f,
            "aria-haspopup": "dialog",
            "aria-expanded": d,
            children: [
                (0, r.jsx)(_.eu, { src: t.getAvatarURL(n, (0, s.FT)(a)), size: a, "aria-hidden": !0 }),
                null != i ? (0, r.jsx)("span", { "aria-hidden": !0, className: A.tv }) : null,
            ],
        }),
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { projectId: t, guildId: n } = e,
                a = (0, C.Ay)(t, n),
                i = (0, l.bG)([h.A], () => h.A.getRemoteEntries(t), [t]),
                s = o.useMemo(() => {
                    let e = new Map();
                    for (let t of i) e.set(t.userId, t.activity);
                    return e;
                }, [i]);
            return (0, r.jsx)(y, { users: a, projectId: t, guildId: n, presenceByUserId: s });
        },
        n: y,
    },
);
