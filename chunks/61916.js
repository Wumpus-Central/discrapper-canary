var n = s(477900),
    a = s(582128),
    l = s(536637),
    i = s.n(l),
    r = s(855986),
    u = s(778712),
    o = s(56059),
    d = s(276293),
    c = s(646514),
    m = s(834730),
    b = s(658675),
    g = s(966327),
    A = s(662090),
    f = s(47167),
    p = s(598104),
    h = s(255266),
    E = s(72563),
    C = s(223863),
    L = s(734057),
    S = s(71393),
    x = s(290863),
    _ = s(217366),
    I = s(994500),
    D = s(287809),
    N = s(5377),
    P = s(403362),
    y = s(427262),
    j = s(513480),
    v = s(359378),
    G = s(790782),
    T = s(837695);
function z(e, t) {
    if (null != e) return "string" == typeof t && "" !== t ? `${e}, ${t}` : e;
}
function M(e) {
    let { user: t, subLabel: s, ...a } = e,
        l = y.Ay.useName(t),
        i = y.Ay.useUserTag(t, { decoration: "never" }),
        o = (0, r.bG)([I.A], () => I.A.getNickname(t.id)),
        d = (0, r.bG)([x.A], () => x.A.getStatus(t.id)),
        c = o ?? l,
        m = a["aria-label"] ?? z(c, s ?? i);
    return (0, n.jsx)(v.A, {
        listItemId: a.destination.id,
        icon: (0, n.jsx)(g.A, { "aria-hidden": !0, size: u._3.SIZE_32, user: t, status: d }),
        label: c,
        subLabel: s ?? i,
        subLabelLineClamp: a.subLabelLineClamp,
        selected: a.selected,
        disabled: a.disabled,
        trailing: a.trailing,
        onPress: null != a.onPressDestination ? () => a.onPressDestination?.(a.destination, c) : void 0,
        "aria-label": m,
        "aria-setsize": a["aria-setsize"],
        "aria-posinset": a["aria-posinset"],
        className: a.className,
    });
}
function H(e) {
    let { channel: t, subLabel: s, ...a } = e,
        l = (0, f.Ay)(t),
        i = (0, E.i)(t),
        r = l ?? void 0,
        o = a["aria-label"] ?? z(r, s ?? i);
    return (0, n.jsx)(v.A, {
        listItemId: a.destination.id,
        icon: (0, n.jsx)(p.A, { "aria-hidden": !0, size: u._3.SIZE_32, channel: t }),
        label: l,
        subLabel: s ?? i,
        subLabelLineClamp: a.subLabelLineClamp,
        selected: a.selected,
        disabled: a.disabled,
        trailing: a.trailing,
        onPress: null != a.onPressDestination ? () => a.onPressDestination?.(a.destination, r) : void 0,
        "aria-label": o,
        "aria-setsize": a["aria-setsize"],
        "aria-posinset": a["aria-posinset"],
        className: a.className,
    });
}
function R(e) {
    let { channel: t, subLabel: s, ...a } = e,
        l = (0, r.bG)([S.A], () => S.A.getGuild(t?.guild_id)),
        u = (0, f.Ay)(t),
        b = (0, r.bG)([L.A, D.default, I.A], () => {
            let e = L.A.getChannel(t.parent_id);
            return null == e ? null : (0, f.m1)(e, D.default, I.A, !1);
        }),
        g = (0, r.bG)([_.Ay], () => _.Ay.lastMessageTimestamp(t.id, G.P.CHANNEL)),
        A = l?.name,
        p = l?.name;
    if (t.isThread() || t.isForumPost()) {
        let e = t.isForumPost() ? o.ForumIcon : d.TextIcon;
        ((A = (0, n.jsxs)("div", {
            className: T.vr,
            children: [
                (0, n.jsx)(e, { color: c.A.colors.TEXT_SUBTLE, className: T.Q9 }),
                (0, n.jsx)(m.E, { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: b }),
                null != g
                    ? (0, n.jsxs)(n.Fragment, {
                          children: [
                              (0, n.jsx)(m.E, {
                                  className: T.Ql,
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  children: "\u2022",
                              }),
                              (0, n.jsx)(m.E, {
                                  variant: "body-xs/medium",
                                  color: "text-subtle",
                                  children: (0, N.Fe)(i()(g)),
                              }),
                          ],
                      })
                    : null,
            ],
        })),
            (p = b));
    }
    let E = u ?? void 0,
        C = a["aria-label"] ?? z(E, s ?? p);
    return (0, n.jsx)(v.A, {
        listItemId: a.destination.id,
        icon: (0, n.jsx)(h.A, { size: h.q.SMALL_32, guild: l, channel: t }),
        label: u,
        subLabel: s ?? A,
        subLabelLineClamp: a.subLabelLineClamp,
        selected: a.selected,
        disabled: a.disabled,
        trailing: a.trailing,
        onPress: null != a.onPressDestination ? () => a.onPressDestination?.(a.destination, E) : void 0,
        "aria-label": C,
        "aria-setsize": a["aria-setsize"],
        "aria-posinset": a["aria-posinset"],
        className: a.className,
    });
}
function U(e) {
    let { result: t, ...s } = e,
        { type: a, record: l } = t;
    if (a === A.rD.HEADER) return null;
    let i = (0, C.hY)(t);
    switch (a) {
        case A.rD.USER:
            return (0, n.jsx)(M, { user: l, destination: i, ...s });
        case A.rD.GROUP_DM:
            return (0, n.jsx)(H, { channel: l, destination: i, ...s });
        case A.rD.TEXT_CHANNEL:
        case A.rD.VOICE_CHANNEL:
            return (0, n.jsx)(R, { channel: l, destination: i, ...s });
        default:
            return (0, P.xb)(a);
    }
}
s.d(
    t,
    {},
    {
        N: U,
        s: function (e) {
            let {
                    rowData: t,
                    message: s,
                    originChannel: l,
                    selectedDestinations: i,
                    handleToggleDestination: r,
                    disableSelection: u,
                    rowClassName: o,
                    validateDestination: d,
                } = e,
                c = a.useMemo(() => i?.map(C.I) ?? [], [i]),
                m = a.useCallback(
                    (e) => {
                        let { section: a, row: i } = e;
                        if (a > 0) return;
                        let m = t[i],
                            { type: g, record: f } = m;
                        if (g === A.rD.HEADER) return;
                        let p = (0, C.I)((0, C.hY)(m)),
                            h = (0, j.pE)(s, l, f, d),
                            E = c.includes(p),
                            L = (u && !E) || null != h;
                        return (0, n.jsx)(
                            U,
                            {
                                result: m,
                                subLabel: null != h ? h.label : void 0,
                                subLabelLineClamp: h?.lineClamp,
                                disabled: L,
                                selected: E,
                                trailing: (0, n.jsx)(b.P, { checked: E, disabled: L }),
                                onPressDestination: r,
                                "aria-posinset": i + 1,
                                "aria-setsize": t.length,
                                className: o,
                            },
                            p,
                        );
                    },
                    [u, r, s, l, t, c, o, d],
                );
            return { sections: [t.length], sectionHeight: 0, rowHeight: 48, renderRow: m };
        },
    },
);
