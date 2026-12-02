n.d(t, { A: () => V });
var i = n(477900),
    s = n(582128),
    l = n(855986),
    r = n(331322),
    o = n(866665),
    a = n(408278),
    c = n(477155),
    u = n(403581),
    d = n(646514),
    m = n(534514),
    E = n(805251),
    f = n(95362),
    I = n(311364),
    g = n(151271),
    h = n(465794),
    A = n(683973),
    p = n(287809),
    N = n(474090),
    _ = n(186280),
    C = n(156880),
    j = n(956396),
    y = n(503698),
    x = n.n(y),
    S = n(118057),
    O = n(834730),
    b = n(847374),
    v = n(320448),
    T = n(834040),
    R = n(499373),
    L = n(559106),
    P = n(442433),
    M = n(565645),
    D = n(915089),
    w = n(60587),
    k = n(997758),
    U = n(792996),
    G = n(126904);
let F = s.memo(function (e) {
    let {
            pack: t,
            isViewSetTarget: l,
            sectionRef: c,
            isPinned: u,
            onAddPack: d,
            onRemovePack: E,
            onSelectEmoji: f,
        } = e,
        I = s.useId(),
        g = s.useId(),
        [h, A] = s.useState(l),
        p = U.intl.string(h ? U.t.iTcuma : U.t.dcl9MQ),
        N = U.intl.string(u ? k.default["2zxYCx"] : k.default.Tvdb5N),
        _ = s.useMemo(() => t.emojis.filter((e) => e.available), [t.emojis]),
        C = s.useMemo(() => [_.length], [_.length]),
        j = (0, D.GV)(),
        {
            getContainerProps: y,
            getItemProps: F,
            getRowProps: J,
        } = (0, S.A)({
            navId: j,
            columnCounts: C,
            onSelect: (e, n, i) => {
                let s = _[e];
                null != s && t.available && f(s, e, { isFinalSelection: !i.shiftKey, toggleFavorite: i.altKey });
            },
        }),
        K = y();
    return (0, i.jsxs)("section", {
        "aria-labelledby": I,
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
                            (0, i.jsx)(m.D, { className: G.UU, id: I, variant: "body-sm/semibold", children: t.name }),
                            (0, i.jsx)(O.E, {
                                color: "text-subtle",
                                variant: "body-sm/medium",
                                children: U.intl.format(k.default.UA8cNe, { count: _.length }),
                            }),
                            (0, i.jsx)(o.m, {
                                text: p,
                                children: (0, i.jsx)(a.K, {
                                    autoFocus: l,
                                    "aria-controls": g,
                                    "aria-describedby": I,
                                    "aria-expanded": h,
                                    "aria-label": p,
                                    icon: h ? b.ChevronSmallDownIcon : v.ChevronSmallRightIcon,
                                    onClick: () => A((e) => !e),
                                    size: "sm",
                                    variant: "icon-only",
                                }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(o.m, {
                        text: N,
                        children: (0, i.jsx)(a.K, {
                            "aria-label": N,
                            icon: u ? T.MinusIcon : R.PlusMediumIcon,
                            onClick: () => (u ? E(t) : d(t)),
                            size: "sm",
                            variant: "secondary",
                        }),
                    }),
                ],
            }),
            (0, i.jsx)("div", {
                id: g,
                ...K,
                "aria-label": t.name,
                className: x()(G.gm, { [G.jE]: h }),
                tabIndex: t.available && _.length > 0 ? K.tabIndex : -1,
                children: (0, i.jsx)("div", {
                    className: G.nI,
                    ...J(0),
                    children: _.map((e, s) => {
                        let { ref: l, ...r } = F(s, 0);
                        return (0, i.jsx)(
                            o.m,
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
                                        "data-type": w.g.EMOJI,
                                        "data-id": e.id,
                                        "data-name": e.name,
                                        "data-animated": e.animated ? "true" : null,
                                        disabled: !t.available,
                                        onClick: (t) => {
                                            (t.stopPropagation(),
                                                f(e, s, { isFinalSelection: !t.shiftKey, toggleFavorite: t.altKey }));
                                        },
                                        onContextMenu: (e) => {
                                            let t = e.currentTarget;
                                            (0, P.L3)(e, async () => {
                                                let { default: e } = await Promise.all([
                                                    n.e(73500),
                                                    n.e(496715),
                                                    n.e(904774),
                                                    n.e(446132),
                                                ]).then(n.bind(n, 233503));
                                                return (n) => (0, i.jsx)(e, { ...n, target: t, showFavoriteOnly: !0 });
                                            });
                                        },
                                        type: "button",
                                        children: (0, i.jsx)(M.A, {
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
var J = n(682901),
    K = n(429800);
function V(e) {
    let { onBack: t, onSelectEmoji: n } = e,
        y = U.intl.string(k.default.Nwj3fK),
        x = s.useRef(null),
        S = (0, g.RQ)((e) => e.showSelectedEmojiPackId),
        O = (0, l.bG)([j.A], () => j.A.getPacks()),
        b = null != S && O.some((e) => e.id === S),
        v = (0, l.bG)([p.default], () => p.default.getCurrentUser()),
        T = (0, N.ki)(v, J.PremiumTypes.TIER_2);
    (s.useLayoutEffect(() => {
        b &&
            (x.current?.scrollIntoView({ block: "start" }),
            x.current?.querySelector("button[aria-expanded]")?.focus({ preventScroll: !0 }));
    }, [b, S]),
        (0, _.i3)(T),
        (0, _.$W)("emoji_picker", T));
    let R = (0, A.k)().pinnedEmojiPacks?.packIds,
        L = s.useCallback((e) => {
            (0, C.Ls)(e.id);
        }, []),
        P = s.useCallback((e) => {
            (0, C.M5)(e.id);
        }, []);
    return (0, i.jsxs)("div", {
        className: K.kL,
        children: [
            (0, i.jsx)("div", { "aria-hidden": !0, className: K.Tp }),
            (0, i.jsx)("div", {
                className: K.wx,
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
                                (0, i.jsx)(o.m, {
                                    position: "right",
                                    text: y,
                                    children: (0, i.jsx)(a.K, {
                                        autoFocus: !b,
                                        "aria-label": y,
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
                                                    children: U.intl.string(k.default["0+5+Oy"]),
                                                }),
                                                (0, i.jsx)(E.E, { type: "beta", variant: "primary" }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        T
                            ? null
                            : (0, i.jsx)(I.Y, {
                                  newLocations: [_.Vg.emoji_picker.location],
                                  children: (0, i.jsx)(h.A, {
                                      buttonTextOverride: U.intl.string(U.t.hIVbiP),
                                      size: "sm",
                                      subscriptionTier: J.pe.TIER_2,
                                  }),
                              }),
                    ],
                }),
            }),
            (0, i.jsx)(f.d_, {
                className: K.p_,
                scrollbarGutter: !1,
                children: O.map((e, t) =>
                    (0, i.jsxs)(
                        s.Fragment,
                        {
                            children: [
                                t > 0 ? (0, i.jsx)("hr", { className: K.yF }) : null,
                                (0, i.jsx)(
                                    F,
                                    {
                                        sectionRef: e.id === S ? x : void 0,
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
