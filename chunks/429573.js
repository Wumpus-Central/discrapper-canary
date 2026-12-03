n.d(t, { A: () => V });
var i = n(477900),
    s = n(582128),
    l = n(855986),
    r = n(331322),
    a = n(866665),
    o = n(408278),
    c = n(477155),
    u = n(403581),
    d = n(646514),
    m = n(534514),
    f = n(805251),
    E = n(95362),
    h = n(311364),
    g = n(151271),
    I = n(465794),
    p = n(683973),
    A = n(287809),
    _ = n(474090),
    y = n(186280),
    x = n(156880),
    N = n(956396),
    j = n(503698),
    C = n.n(j),
    S = n(118057),
    v = n(834730),
    b = n(847374),
    O = n(320448),
    T = n(834040),
    R = n(499373),
    L = n(559106),
    P = n(442433),
    k = n(565645),
    M = n(915089),
    D = n(60587),
    w = n(997758),
    U = n(792996),
    G = n(126904);
let F = s.memo(function (e) {
    let {
            pack: t,
            isViewSetTarget: l,
            sectionRef: c,
            isPinned: u,
            onAddPack: d,
            onRemovePack: f,
            onSelectEmoji: E,
        } = e,
        h = s.useId(),
        g = s.useId(),
        [I, p] = s.useState(l),
        A = U.intl.string(I ? U.t.iTcuma : U.t.dcl9MQ),
        _ = U.intl.string(u ? w.default["2zxYCx"] : w.default.Tvdb5N),
        y = s.useMemo(() => t.emojis.filter((e) => e.available), [t.emojis]),
        x = s.useMemo(() => [y.length], [y.length]),
        N = (0, M.GV)(),
        {
            getContainerProps: j,
            getItemProps: F,
            getRowProps: K,
        } = (0, S.A)({
            navId: N,
            columnCounts: x,
            onSelect: (e, n, i) => {
                let s = y[e];
                null != s && t.available && E(s, e, { isFinalSelection: !i.shiftKey, toggleFavorite: i.altKey });
            },
        }),
        J = j();
    return (0, i.jsxs)("section", {
        "aria-labelledby": h,
        className: G.nM,
        ref: c,
        children: [
            (0, i.jsxs)(r.B, {
                align: "center",
                direction: "horizontal",
                gap: 4,
                justify: "space-between",
                children: [
                    (0, i.jsxs)(r.B, {
                        align: "center",
                        className: G.DD,
                        direction: "horizontal",
                        gap: 4,
                        children: [
                            (0, i.jsx)(m.D, { className: G.UU, id: h, variant: "body-sm/semibold", children: t.name }),
                            (0, i.jsx)(v.E, {
                                color: "text-subtle",
                                variant: "body-sm/medium",
                                children: U.intl.format(w.default.UA8cNe, { count: y.length }),
                            }),
                            (0, i.jsx)(a.m, {
                                text: A,
                                children: (0, i.jsx)(o.K, {
                                    autoFocus: l,
                                    "aria-controls": g,
                                    "aria-describedby": h,
                                    "aria-expanded": I,
                                    "aria-label": A,
                                    icon: I ? b.ChevronSmallDownIcon : O.ChevronSmallRightIcon,
                                    onClick: () => p((e) => !e),
                                    size: "sm",
                                    variant: "icon-only",
                                }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(a.m, {
                        text: _,
                        children: (0, i.jsx)(o.K, {
                            "aria-label": _,
                            icon: u ? T.MinusIcon : R.PlusMediumIcon,
                            onClick: () => (u ? f(t) : d(t)),
                            size: "sm",
                            variant: "secondary",
                        }),
                    }),
                ],
            }),
            (0, i.jsx)("div", {
                id: g,
                ...J,
                "aria-label": t.name,
                className: C()(G.gm, { [G.jE]: I }),
                tabIndex: t.available && y.length > 0 ? J.tabIndex : -1,
                children: (0, i.jsx)("div", {
                    className: G.nI,
                    ...K(0),
                    children: y.map((e, s) => {
                        let { ref: l, ...r } = F(s, 0);
                        return (0, i.jsx)(
                            a.m,
                            {
                                text: `:${e.name}:`,
                                ariaHidden: !0,
                                asContainer: !0,
                                children: (0, i.jsx)(L.vN, {
                                    children: (0, i.jsx)("button", {
                                        ...r,
                                        ref: l,
                                        "aria-label": `:${e.name}:`,
                                        className: G.Z8,
                                        "data-type": D.g.EMOJI,
                                        "data-id": e.id,
                                        "data-name": e.name,
                                        "data-animated": e.animated ? "true" : null,
                                        disabled: !t.available,
                                        onClick: (t) => {
                                            (t.stopPropagation(),
                                                E(e, s, { isFinalSelection: !t.shiftKey, toggleFavorite: t.altKey }));
                                        },
                                        onContextMenu: (e) => {
                                            let t = e.currentTarget;
                                            (0, P.L3)(e, async () => {
                                                let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                                    n.bind(n, 233503),
                                                );
                                                return (n) => (0, i.jsx)(e, { ...n, target: t, showFavoriteOnly: !0 });
                                            });
                                        },
                                        type: "button",
                                        children: (0, i.jsx)(k.A, {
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
    let { onBack: t, onSelectEmoji: n } = e,
        j = U.intl.string(w.default.Nwj3fK),
        C = s.useRef(null),
        S = (0, g.RQ)((e) => e.showSelectedEmojiPackId),
        v = (0, l.bG)([N.A], () => N.A.getPacks()),
        b = null != S && v.some((e) => e.id === S),
        O = (0, l.bG)([A.default], () => A.default.getCurrentUser()),
        T = (0, _.ki)(O, K.PremiumTypes.TIER_2);
    (s.useLayoutEffect(() => {
        b &&
            (C.current?.scrollIntoView({ block: "start" }),
            C.current?.querySelector("button[aria-expanded]")?.focus({ preventScroll: !0 }));
    }, [b, S]),
        (0, y.i3)(T),
        (0, y.$W)("emoji_picker", T));
    let R = (0, p.k)().pinnedEmojiPacks?.packIds,
        L = s.useCallback((e) => {
            (0, x.Ls)(e.id);
        }, []),
        P = s.useCallback((e) => {
            (0, x.M5)(e.id);
        }, []);
    return (0, i.jsxs)("div", {
        className: J.kL,
        children: [
            (0, i.jsx)("div", { "aria-hidden": !0, className: J.Tp }),
            (0, i.jsx)("div", {
                className: J.wx,
                children: (0, i.jsxs)(r.B, {
                    align: "center",
                    direction: "horizontal",
                    gap: 8,
                    justify: "space-between",
                    wrap: !0,
                    children: [
                        (0, i.jsxs)(r.B, {
                            align: "center",
                            direction: "horizontal",
                            gap: 10,
                            fullWidth: !1,
                            children: [
                                (0, i.jsx)(a.m, {
                                    position: "right",
                                    text: j,
                                    children: (0, i.jsx)(o.K, {
                                        autoFocus: !b,
                                        "aria-label": j,
                                        icon: c.ArrowSmallLeftIcon,
                                        onClick: t,
                                        size: "sm",
                                        variant: "icon-only",
                                    }),
                                }),
                                (0, i.jsxs)(r.B, {
                                    align: "center",
                                    direction: "horizontal",
                                    gap: 4,
                                    fullWidth: !1,
                                    children: [
                                        (0, i.jsx)(u.NitroWheelIcon, { color: d.A.colors.TEXT_DEFAULT, size: "xs" }),
                                        (0, i.jsxs)(r.B, {
                                            align: "center",
                                            direction: "horizontal",
                                            gap: 8,
                                            fullWidth: !1,
                                            children: [
                                                (0, i.jsx)(m.D, {
                                                    variant: "heading-sm/semibold",
                                                    children: U.intl.string(w.default["0+5+Oy"]),
                                                }),
                                                (0, i.jsx)(f.E, { type: "beta", variant: "primary" }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        T
                            ? null
                            : (0, i.jsx)(h.Y, {
                                  newLocations: [y.Vg.emoji_picker.location],
                                  children: (0, i.jsx)(I.A, {
                                      buttonTextOverride: U.intl.string(U.t.hIVbiP),
                                      size: "sm",
                                      subscriptionTier: K.pe.TIER_2,
                                  }),
                              }),
                    ],
                }),
            }),
            (0, i.jsx)(E.d_, {
                className: J.p_,
                scrollbarGutter: !1,
                children: v.map((e, t) =>
                    (0, i.jsxs)(
                        s.Fragment,
                        {
                            children: [
                                t > 0 ? (0, i.jsx)("hr", { className: J.yF }) : null,
                                (0, i.jsx)(
                                    F,
                                    {
                                        sectionRef: e.id === S ? C : void 0,
                                        isViewSetTarget: e.id === S,
                                        isPinned: R?.includes(e.id) === !0,
                                        pack: e,
                                        onAddPack: L,
                                        onRemovePack: P,
                                        onSelectEmoji: n,
                                    },
                                    `${e.id}:${e.id === S}`,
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
