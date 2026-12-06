l.d(t, { P: () => O });
var n = l(477900),
    i = l(582128),
    s = l(503698),
    a = l.n(s),
    r = l(855986),
    d = l(866665),
    o = l(408278),
    c = l(22231),
    u = l(241326),
    m = l(331322),
    x = l(834730),
    h = l(104510),
    f = l(646514),
    g = l(43990),
    p = l(645619),
    j = l(915667),
    v = l(451395),
    b = l(49303),
    _ = l(393750);
let N = [
    { avatar: l(583710), topBarWidth: "68%", bottomBarWidths: ["26%", "55%"] },
    { avatar: l(420437), topBarWidth: "48%", bottomBarWidths: ["26%", "100%"] },
    { avatar: l(508812), topBarWidth: "96%", bottomBarWidths: ["26%", "24%"] },
];
function y(e) {
    let { width: t } = e;
    return (0, n.jsx)("div", { className: _.M0, style: { width: t } });
}
function A(e) {
    let { rank: t, row: l } = e;
    return (0, n.jsxs)("div", {
        className: _.nM,
        children: [
            (0, n.jsx)("div", {
                className: _.Tm,
                "aria-hidden": !0,
                children: (0, n.jsx)(x.E, {
                    variant: "body-xs/medium",
                    color: "text-muted",
                    className: _._k,
                    children: t,
                }),
            }),
            (0, n.jsx)("img", { className: _.my, src: l.avatar, alt: "", "aria-hidden": !0 }),
            (0, n.jsxs)("div", {
                className: _.n_,
                "aria-hidden": !0,
                children: [
                    (0, n.jsx)(y, { width: l.topBarWidth }),
                    (0, n.jsxs)("div", {
                        className: _.O3,
                        children: [
                            (0, n.jsx)(y, { width: l.bottomBarWidths[0] }),
                            (0, n.jsx)(y, { width: l.bottomBarWidths[1] }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function I() {
    return (0, n.jsx)("div", { className: _.kL, children: N.map((e, t) => (0, n.jsx)(A, { rank: t + 1, row: e }, t)) });
}
var C = l(562073),
    E = l(77593),
    S = l(404938),
    k = l(192308),
    w = l(220744),
    T = l(338532),
    R = l(925440),
    M = l(792996),
    D = l(397462);
function L(e) {
    let {
        title: t,
        widgetName: l,
        titleIcon: i,
        accessory: s,
        disabled: r = !1,
        dragHandleRef: m,
        canEdit: x = !1,
        onEdit: h,
        onRemove: f,
    } = e;
    return (0, n.jsxs)("div", {
        className: a()(D.wx, { [D.kZ]: null != m }),
        children: [
            (0, n.jsx)("div", {
                ref: m,
                className: D.T_,
                "data-dnd-name": l,
                children: (0, n.jsxs)("div", {
                    className: D.i8,
                    children: [
                        null != m &&
                            (0, n.jsx)("div", {
                                className: D.BU,
                                children: (0, n.jsx)(v.jV, {
                                    iconSize: "xs",
                                    "aria-label": M.intl.formatToPlainString(R.default.NV85DR, { widgetName: l }),
                                }),
                            }),
                        null != i && (0, n.jsx)("div", { className: D.gr, children: i }),
                        t,
                        s,
                    ],
                }),
            }),
            (0, n.jsxs)("div", {
                className: D.o1,
                children: [
                    x &&
                        (0, n.jsx)(d.m, {
                            text: M.intl.string(M.t.bt75uw),
                            children: (0, n.jsx)(o.K, {
                                variant: "icon-only",
                                size: "sm",
                                icon: c.PencilIcon,
                                "aria-label": M.intl.string(M.t.bt75uw),
                                disabled: r,
                                onClick: h,
                            }),
                        }),
                    null != f &&
                        (0, n.jsx)(d.m, {
                            text: M.intl.string(M.t.Mm07Yc),
                            children: (0, n.jsx)(o.K, {
                                variant: "icon-only",
                                size: "sm",
                                icon: u.TrashIcon,
                                "aria-label":
                                    "" === l
                                        ? M.intl.string(M.t.Mm07Yc)
                                        : M.intl.formatToPlainString(R.default.hmNYxk, { widgetName: l }),
                                disabled: r,
                                onClick: f,
                            }),
                        }),
                ],
            }),
        ],
    });
}
function U(e) {
    let { title: t, titleIcon: l, accessory: i, trailing: s, actions: a } = e;
    return (0, n.jsxs)("div", {
        className: D.wx,
        children: [
            (0, n.jsxs)("div", {
                className: D.i8,
                children: [null != l && (0, n.jsx)("div", { className: D.gr, children: l }), t, i],
            }),
            (null != s || null != a) &&
                (0, n.jsxs)("div", {
                    className: D.Bo,
                    children: [
                        null != s && (0, n.jsx)("div", { className: D.o5, children: s }),
                        null != a && (0, n.jsx)("div", { className: D.o1, children: a }),
                    ],
                }),
        ],
    });
}
function G() {
    return ((0, T.R)(b.b_), null);
}
function P(e) {
    let { title: t, boostPrice: l, powerupSkuId: i, LockedPreview: s, guildId: a } = e,
        d = (0, r.bG)([p.A], () => (null != i ? p.A.getStateForGuild(a)?.allPowerups[i] : void 0), [a, i]);
    return (0, n.jsxs)(m.B, {
        className: D.xt,
        align: "center",
        justify: "center",
        gap: 32,
        children: [
            (0, n.jsxs)(m.B, {
                align: "center",
                gap: 16,
                children: [
                    (0, n.jsx)("div", {
                        className: D.$x,
                        children: null != s ? (0, n.jsx)(s, { alt: "", ariaHidden: !0 }) : (0, n.jsx)(I, {}),
                    }),
                    (0, n.jsxs)(m.B, {
                        align: "center",
                        gap: 8,
                        children: [
                            (0, n.jsx)(x.E, {
                                variant: "body-md/semibold",
                                color: "text-default",
                                children: M.intl.formatToPlainString(R.default.G5zCGV, { widgetName: t }),
                            }),
                            null != l &&
                                l > 0 &&
                                (0, n.jsxs)(m.B, {
                                    direction: "horizontal",
                                    align: "center",
                                    justify: "center",
                                    gap: 4,
                                    children: [
                                        (0, n.jsx)(h.BoostGemIcon, {
                                            size: "sm",
                                            color: f.A.unsafe_rawColors.GUILD_BOOSTING_PINK,
                                        }),
                                        (0, n.jsx)(x.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: M.intl.format(R.default["8wD0Un"], { boostPrice: l }),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                ],
            }),
            (0, n.jsx)(g.$, {
                variant: "expressive",
                size: "sm",
                icon: h.BoostGemIcon,
                text: M.intl.string(M.t["+7XY31"]),
                disabled: null == d,
                loading: null != i && null == d,
                onClick: function () {
                    null != d && (0, j.A)(a, d);
                },
            }),
        ],
    });
}
function O(e) {
    let {
            guildId: t,
            widget: l,
            guildSpaceMode: s,
            hydration: a,
            onRemove: r,
            onCommitConfig: d,
            dragHandleRef: o,
            disabled: c = !1,
            lock: u,
            loadId: m,
            column: x,
            order: h,
        } = e,
        f = w.m[l.type],
        g = i.useRef(null),
        p = i.useCallback(() => {
            f?.Edit != null &&
                null != d &&
                null == u &&
                ((0, b.Nv)(t, l.type, l.id),
                (function (e) {
                    let { widget: t, Edit: l, onCommit: i } = e,
                        s = (e) =>
                            (0, n.jsx)(S.a, {
                                title: t.default_title ?? void 0,
                                actions: [],
                                ...e,
                                children: (0, n.jsx)(l, {
                                    widget: t,
                                    commit: function (t) {
                                        (i(t), e.onClose());
                                    },
                                    cancel: function () {
                                        e.onClose();
                                    },
                                }),
                            });
                    (0, k.mM)(() => Promise.resolve(s), { modalKey: "guild-space-widget-edit" });
                })({ widget: l, Edit: f.Edit, onCommit: d }));
        }, [l, f, d, u, t]);
    if (null == f) return null;
    let { View: j, Edit: v, HeaderAccessory: _, HeaderActions: N, Title: y, TitleIcon: A, ViewHeaderTrailing: I } = f,
        T = "edit" === s,
        R = null != v && null != d && null == u,
        M = null != _ ? (0, n.jsx)(_, { hydration: a, guildId: t }) : null,
        O = null != A ? (0, n.jsx)(A, { hydration: a }) : null,
        B = null == u && null != N ? (0, n.jsx)(N, { hydration: a, guildId: t, column: l.position.column }) : null,
        F = l.default_title ?? "",
        z =
            null != y && null == u
                ? (0, n.jsx)(y, { widget: l, hydration: a, guildSpaceMode: s, guildId: t, disabled: c })
                : (0, n.jsx)(C.q, { children: F });
    return (0, n.jsxs)("div", {
        ref: g,
        className: D.kL,
        "data-guild-space-widget": "",
        children: [
            T
                ? (0, n.jsx)(L, {
                      title: z,
                      widgetName: F,
                      titleIcon: O,
                      accessory: M,
                      disabled: c,
                      dragHandleRef: o,
                      canEdit: R,
                      onEdit: p,
                      onRemove: r,
                  })
                : (0, n.jsx)(U, {
                      title: z,
                      titleIcon: O,
                      accessory: M,
                      trailing:
                          null != I && null == u
                              ? (0, n.jsx)(I, { widget: l, hydration: a, title: F, guildId: t })
                              : null,
                      actions: B,
                  }),
            (0, n.jsx)("div", {
                className: D.rf,
                children: (0, n.jsxs)(E.m, {
                    guildId: t,
                    widget: l,
                    loadId: "view" === s ? m : void 0,
                    column: x,
                    order: h,
                    elementRef: g,
                    children: [
                        (0, n.jsx)(G, {}),
                        null != u
                            ? (0, n.jsx)(P, {
                                  title: F,
                                  boostPrice: u.boostPrice,
                                  powerupSkuId: u.powerupSkuId,
                                  LockedPreview: f.LockedPreview,
                                  guildId: t,
                              })
                            : (0, n.jsx)(j, {
                                  widget: l,
                                  hydration: a,
                                  guildSpaceMode: s,
                                  guildId: t,
                                  onEdit: T && R ? p : void 0,
                                  disabled: c,
                              }),
                    ],
                }),
            }),
        ],
    });
}
