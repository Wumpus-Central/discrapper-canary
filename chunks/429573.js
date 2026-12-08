n.d(t, { A: () => V });
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(855986),
    o = n(331322),
    c = n(866665),
    u = n(408278),
    d = n(477155),
    m = n(403581),
    f = n(646514),
    h = n(534514),
    g = n(805251),
    E = n(95362),
    I = n(311364),
    p = n(151271),
    A = n(465794),
    x = n(683973),
    y = n(287809),
    j = n(474090),
    _ = n(186280),
    N = n(156880),
    C = n(956396),
    S = n(118057),
    b = n(834730),
    v = n(847374),
    O = n(320448),
    R = n(834040),
    T = n(499373),
    k = n(559106),
    L = n(442433),
    P = n(565645),
    M = n(915089),
    w = n(60587),
    D = n(997758),
    U = n(792996),
    G = n(126904);
let F = l.memo(function (e) {
    let {
            pack: t,
            isViewSetTarget: s,
            sectionRef: a,
            isPinned: d,
            onAddPack: m,
            onRemovePack: f,
            onSelectEmoji: g,
        } = e,
        E = l.useId(),
        I = l.useId(),
        [p, A] = l.useState(s),
        x = U.intl.string(p ? U.t.iTcuma : U.t.dcl9MQ),
        y = U.intl.string(d ? D.default["2zxYCx"] : D.default.Tvdb5N),
        j = l.useMemo(() => t.emojis.filter((e) => e.available), [t.emojis]),
        _ = l.useMemo(() => [j.length], [j.length]),
        N = (0, M.GV)(),
        {
            getContainerProps: C,
            getItemProps: F,
            getRowProps: K,
        } = (0, S.A)({
            navId: N,
            columnCounts: _,
            onSelect: (e, n, i) => {
                let l = j[e];
                null != l && t.available && g(l, e, { isFinalSelection: !i.shiftKey, toggleFavorite: i.altKey });
            },
        }),
        J = C();
    return (0, i.jsxs)("section", {
        "aria-labelledby": E,
        className: G.nM,
        ref: a,
        children: [
            (0, i.jsxs)(o.B, {
                align: "center",
                direction: "horizontal",
                gap: 4,
                justify: "space-between",
                children: [
                    (0, i.jsxs)(o.B, {
                        align: "center",
                        className: G.DD,
                        direction: "horizontal",
                        gap: 4,
                        children: [
                            (0, i.jsx)(h.D, { className: G.UU, id: E, variant: "body-sm/semibold", children: t.name }),
                            (0, i.jsx)(b.E, {
                                color: "text-subtle",
                                variant: "body-sm/medium",
                                children: U.intl.format(D.default.UA8cNe, { count: j.length }),
                            }),
                            (0, i.jsx)(c.m, {
                                text: x,
                                children: (0, i.jsx)(u.K, {
                                    autoFocus: s,
                                    "aria-controls": I,
                                    "aria-describedby": E,
                                    "aria-expanded": p,
                                    "aria-label": x,
                                    icon: p ? v.ChevronSmallDownIcon : O.ChevronSmallRightIcon,
                                    onClick: () => A((e) => !e),
                                    size: "sm",
                                    variant: "icon-only",
                                }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(c.m, {
                        text: y,
                        children: (0, i.jsx)(u.K, {
                            "aria-label": y,
                            icon: d ? R.MinusIcon : T.PlusMediumIcon,
                            onClick: () => (d ? f(t) : m(t)),
                            size: "sm",
                            variant: "secondary",
                        }),
                    }),
                ],
            }),
            (0, i.jsx)("div", {
                id: I,
                ...J,
                "aria-label": t.name,
                className: r()(G.gm, { [G.jE]: p }),
                tabIndex: t.available && j.length > 0 ? J.tabIndex : -1,
                children: (0, i.jsx)("div", {
                    className: G.nI,
                    ...K(0),
                    children: j.map((e, l) => {
                        let { ref: s, ...r } = F(l, 0);
                        return (0, i.jsx)(
                            c.m,
                            {
                                text: `:${e.name}:`,
                                ariaHidden: !0,
                                asContainer: !0,
                                children: (0, i.jsx)(k.vN, {
                                    children: (0, i.jsx)("button", {
                                        ...r,
                                        ref: s,
                                        "aria-label": `:${e.name}:`,
                                        className: G.Z8,
                                        "data-type": w.g.EMOJI,
                                        "data-id": e.id,
                                        "data-name": e.name,
                                        "data-animated": e.animated ? "true" : null,
                                        disabled: !t.available,
                                        onClick: (t) => {
                                            (t.stopPropagation(),
                                                g(e, l, { isFinalSelection: !t.shiftKey, toggleFavorite: t.altKey }));
                                        },
                                        onContextMenu: (e) => {
                                            let t = e.currentTarget;
                                            (0, L.L3)(e, async () => {
                                                let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                                    n.bind(n, 233503),
                                                );
                                                return (n) => (0, i.jsx)(e, { ...n, target: t, showFavoriteOnly: !0 });
                                            });
                                        },
                                        type: "button",
                                        children: (0, i.jsx)(P.A, {
                                            animated: e.animated,
                                            alt: "",
                                            className: G.Zg,
                                            emojiId: e.id,
                                            emojiName: e.name,
                                        }),
                                    }),
                                }),
                            },
                            e.id,
                        );
                    }),
                }),
            }),
        ],
    });
});
var K = n(682901),
    J = n(429800);
function V(e) {
    let { onBack: t, onSelectEmoji: n, listClassName: s } = e,
        S = U.intl.string(D.default.Nwj3fK),
        b = l.useRef(null),
        v = l.useRef(null),
        O = (0, p.RQ)((e) => e.showSelectedEmojiPackId),
        R = (0, a.bG)([C.A], () => C.A.getPacks()),
        T = null != O && R.some((e) => e.id === O),
        k = (0, a.bG)([y.default], () => y.default.getCurrentUser()),
        L = (0, j.ki)(k, K.PremiumTypes.TIER_2),
        P = null != t;
    (l.useLayoutEffect(() => {
        T
            ? (v.current?.scrollIntoView({ block: "start" }),
              v.current?.querySelector("button[aria-expanded]")?.focus({ preventScroll: !0 }))
            : P || b.current?.querySelector("button[aria-expanded]")?.focus({ preventScroll: !0 });
    }, [T, O, P]),
        (0, _.i3)(L),
        (0, _.$W)("emoji_picker", L));
    let M = (0, x.k)().pinnedEmojiPacks?.packIds,
        w = l.useCallback((e) => {
            (0, N.Ls)(e.id);
        }, []),
        G = l.useCallback((e) => {
            (0, N.M5)(e.id);
        }, []);
    return (0, i.jsxs)("div", {
        className: J.kL,
        ref: b,
        children: [
            (0, i.jsx)("div", { "aria-hidden": !0, className: J.Tp }),
            (0, i.jsx)("div", {
                className: J.wx,
                children: (0, i.jsxs)(o.B, {
                    align: "center",
                    direction: "horizontal",
                    gap: 8,
                    justify: "space-between",
                    wrap: !0,
                    children: [
                        (0, i.jsxs)(o.B, {
                            align: "center",
                            direction: "horizontal",
                            gap: 10,
                            fullWidth: !1,
                            children: [
                                null != t
                                    ? (0, i.jsx)(c.m, {
                                          position: "right",
                                          text: S,
                                          children: (0, i.jsx)(u.K, {
                                              autoFocus: !T,
                                              "aria-label": S,
                                              icon: d.ArrowSmallLeftIcon,
                                              onClick: t,
                                              size: "sm",
                                              variant: "icon-only",
                                          }),
                                      })
                                    : null,
                                (0, i.jsxs)(o.B, {
                                    align: "center",
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    children: [
                                        (0, i.jsx)(m.NitroWheelIcon, { color: f.A.colors.TEXT_DEFAULT, size: "xs" }),
                                        (0, i.jsxs)(o.B, {
                                            align: "center",
                                            direction: "horizontal",
                                            gap: 8,
                                            fullWidth: !1,
                                            children: [
                                                (0, i.jsx)(h.D, {
                                                    variant: "heading-sm/semibold",
                                                    children: U.intl.string(D.default["0+5+Oy"]),
                                                }),
                                                (0, i.jsx)(g.E, { type: "beta", variant: "primary" }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        L
                            ? null
                            : (0, i.jsx)(I.Y, {
                                  newLocations: [_.Vg.emoji_picker.location],
                                  children: (0, i.jsx)(A.A, {
                                      buttonTextOverride: U.intl.string(U.t.hIVbiP),
                                      size: "sm",
                                      subscriptionTier: K.pe.TIER_2,
                                  }),
                              }),
                    ],
                }),
            }),
            (0, i.jsx)(E.d_, {
                className: r()(J.p_, s),
                scrollbarGutter: !1,
                children: R.map((e, t) =>
                    (0, i.jsxs)(
                        l.Fragment,
                        {
                            children: [
                                t > 0 ? (0, i.jsx)("hr", { className: J.yF }) : null,
                                (0, i.jsx)(
                                    F,
                                    {
                                        sectionRef: e.id === O ? v : void 0,
                                        isViewSetTarget: e.id === O,
                                        isPinned: M?.includes(e.id) === !0,
                                        pack: e,
                                        onAddPack: w,
                                        onRemovePack: G,
                                        onSelectEmoji: n,
                                    },
                                    `${e.id}:${e.id === O}`,
                                ),
                            ],
                        },
                        e.id,
                    ),
                ),
            }),
        ],
    });
}
