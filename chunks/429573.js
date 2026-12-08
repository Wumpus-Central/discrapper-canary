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
    p = n(311364),
    I = n(151271),
    A = n(465794),
    y = n(683973),
    x = n(287809),
    j = n(474090),
    N = n(186280),
    C = n(156880),
    S = n(956396),
    _ = n(118057),
    v = n(834730),
    b = n(847374),
    R = n(320448),
    O = n(834040),
    T = n(499373),
    k = n(559106),
    L = n(442433),
    P = n(565645),
    w = n(915089),
    M = n(60587),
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
        p = l.useId(),
        [I, A] = l.useState(s),
        y = U.intl.string(I ? U.t.iTcuma : U.t.dcl9MQ),
        x = U.intl.string(d ? D.default["2zxYCx"] : D.default.Tvdb5N),
        j = l.useMemo(() => t.emojis.filter((e) => e.available), [t.emojis]),
        N = l.useMemo(() => [j.length], [j.length]),
        C = (0, w.GV)(),
        {
            getContainerProps: S,
            getItemProps: F,
            getRowProps: K,
        } = (0, _.A)({
            navId: C,
            columnCounts: N,
            onSelect: (e, n, i) => {
                let l = j[e];
                null != l && t.available && g(l, e, { isFinalSelection: !i.shiftKey, toggleFavorite: i.altKey });
            },
        }),
        J = S(),
        V = (function (e) {
            let [t, n] = l.useState(null),
                [i, s] = l.useState({ before: !1, after: !1 }),
                r = l.useCallback(() => {
                    if (null == t) return;
                    let e = Math.abs(t.scrollLeft),
                        n = e > 0,
                        i = e + t.clientWidth < t.scrollWidth - 1;
                    s((e) => (e.before === n && e.after === i ? e : { before: n, after: i }));
                }, [t]);
            return (
                l.useLayoutEffect(() => {
                    if (!e || null == t || "u" < typeof ResizeObserver) return;
                    let n = new ResizeObserver(r);
                    return (
                        n.observe(t),
                        null != t.firstElementChild && n.observe(t.firstElementChild),
                        () => n.disconnect()
                    );
                }, [e, t, r]),
                { ref: n, onScroll: r, overflow: e ? i : { before: !1, after: !1 } }
            );
        })(!I);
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
                            (0, i.jsx)(v.E, {
                                color: "text-subtle",
                                variant: "body-sm/medium",
                                children: U.intl.format(D.default.UA8cNe, { count: j.length }),
                            }),
                            (0, i.jsx)(c.m, {
                                text: y,
                                children: (0, i.jsx)(u.K, {
                                    autoFocus: s,
                                    "aria-controls": p,
                                    "aria-describedby": E,
                                    "aria-expanded": I,
                                    "aria-label": y,
                                    icon: I ? b.ChevronSmallDownIcon : R.ChevronSmallRightIcon,
                                    onClick: () => A((e) => !e),
                                    size: "sm",
                                    variant: "icon-only",
                                }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(c.m, {
                        text: x,
                        children: (0, i.jsx)(u.K, {
                            "aria-label": x,
                            icon: d ? O.MinusIcon : T.PlusMediumIcon,
                            onClick: () => (d ? f(t) : m(t)),
                            size: "sm",
                            variant: "secondary",
                        }),
                    }),
                ],
            }),
            (0, i.jsx)("div", {
                id: p,
                ...J,
                ref: V.ref,
                onScroll: V.onScroll,
                "data-overflow-before": V.overflow.before || void 0,
                "data-overflow-after": V.overflow.after || void 0,
                "aria-label": t.name,
                className: r()(G.gm, { [G.jE]: I }),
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
                                        "data-type": M.g.EMOJI,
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
    let { onBack: t, onSelectEmoji: n, listClassName: s, headerClassName: _ } = e,
        v = U.intl.string(D.default.Nwj3fK),
        b = l.useRef(null),
        R = l.useRef(null),
        O = (0, I.RQ)((e) => e.showSelectedEmojiPackId),
        T = (0, a.bG)([S.A], () => S.A.getPacks()),
        k = null != O && T.some((e) => e.id === O),
        L = (0, a.bG)([x.default], () => x.default.getCurrentUser()),
        P = (0, j.ki)(L, K.PremiumTypes.TIER_2),
        w = null != t;
    (l.useLayoutEffect(() => {
        k
            ? (R.current?.scrollIntoView({ block: "start" }),
              R.current?.querySelector("button[aria-expanded]")?.focus({ preventScroll: !0 }))
            : w || b.current?.querySelector("button[aria-expanded]")?.focus({ preventScroll: !0 });
    }, [k, O, w]),
        (0, N.i3)(P),
        (0, N.$W)("emoji_picker", P));
    let M = (0, y.k)().pinnedEmojiPacks?.packIds,
        G = l.useCallback((e) => {
            (0, C.Ls)(e.id);
        }, []),
        V = l.useCallback((e) => {
            (0, C.M5)(e.id);
        }, []);
    return (0, i.jsxs)("div", {
        className: J.kL,
        ref: b,
        children: [
            (0, i.jsx)("div", { "aria-hidden": !0, className: J.Tp }),
            (0, i.jsx)("div", {
                className: r()(J.wx, _),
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
                                          text: v,
                                          children: (0, i.jsx)(u.K, {
                                              autoFocus: !k,
                                              "aria-label": v,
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
                        P
                            ? null
                            : (0, i.jsx)(p.Y, {
                                  newLocations: [N.Vg.emoji_picker.location],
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
                children: T.map((e, t) =>
                    (0, i.jsxs)(
                        l.Fragment,
                        {
                            children: [
                                t > 0 ? (0, i.jsx)("hr", { className: J.yF }) : null,
                                (0, i.jsx)(
                                    F,
                                    {
                                        sectionRef: e.id === O ? R : void 0,
                                        isViewSetTarget: e.id === O,
                                        isPinned: M?.includes(e.id) === !0,
                                        pack: e,
                                        onAddPack: G,
                                        onRemovePack: V,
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
