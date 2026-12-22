n.d(t, { A: () => ik });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(435558),
    o = n.n(a),
    u = n(607399),
    c = n(621466),
    d = n(855986),
    h = n(192308),
    f = n(939249),
    m = n(315710),
    p = n(817281),
    g = n(820284),
    x = n(761929),
    S = n(149468),
    E = n(577383),
    y = n(200589),
    A = n(490035),
    C = n(156880),
    I = n(803901),
    b = n(750506),
    N = n(267102),
    v = n(704591),
    T = n(700046),
    k = n(256449),
    _ = n(898578),
    j = n(732787),
    R = n.n(j),
    O = n(462180),
    P = n(319060),
    w = n(289873),
    L = n(212245),
    D = n(793574),
    M = n(688810),
    U = n(850992),
    V = n(151271),
    F = n(887695),
    W = n(253932),
    B = n(287809),
    G = n(129230),
    K = n(240248),
    H = n(410558),
    z = n(891090),
    q = n(832628),
    Q = n(788413),
    $ = n(60587);
function Z(e) {
    let {
            columnCounts: t,
            stickersGrid: n,
            stickersListRef: l,
            store: r,
            gridNavigatorId: s,
            setInspectedStickerPosition: a,
            onGridItemSelect: o,
        } = e,
        u = (0, L.p)(),
        c = i.useCallback(
            (e) => {
                o(e, u);
            },
            [o, u],
        ),
        d = i.useCallback(
            (e, t) => {
                a(e, t, $.t.GRID_NAVIGATOR_EVENT);
            },
            [a],
        ),
        {
            gridDispatch: h,
            getItemProps: f,
            getRowProps: m,
            gridContainerProps: p,
            handleGridContainerKeyDown: g,
            isUsingKeyboardNavigation: x,
        } = (0, F.Ff)({
            columnCounts: t,
            gridNavigatorId: s,
            itemGrid: n,
            itemList: l,
            onGridNavigatorItemSelect: c,
            onGridNavigatorPositionChange: d,
        });
    return (
        i.useEffect(
            () =>
                r.subscribe(
                    (e) => e.inspectedExpressionPosition,
                    (e) => {
                        if (null == e) return;
                        let { columnIndex: t, rowIndex: n, source: l } = e;
                        l !== $.t.GRID_NAVIGATOR_EVENT && h({ type: Q.n.SET_FOCUSED_POSITION, x: t, y: n });
                    },
                ),
            [h, r],
        ),
        {
            getItemProps: f,
            getRowProps: m,
            gridContainerProps: p,
            handleGridContainerKeyDown: g,
            isUsingKeyboardNavigation: x,
        }
    );
}
var X = n(27232),
    Y = n(406810),
    J = n(866665),
    ee = n(797285),
    et = n(713517),
    en = n(724511),
    el = n(318845),
    ei = n(941971),
    er = n(71393),
    es = n(378058),
    ea = n(148355),
    eo = n(652215),
    eu = n(698279),
    ec = n(146587),
    ed = n(161975);
let eh = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_CATEGORY_LIST_PADDING),
    ef = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_SIZE),
    em = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_MARGIN),
    ep = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_CATEGORY_UNICODE_ICON_SIZE),
    eg = (0, K.xI)(P.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_SIZE),
    ex = (0, K.xI)(P.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_MARGIN_VERTICAL),
    eS = [eh, eh, eh, eh],
    eE = (ef + em) * 2 + eh,
    ey = eg + 2 * ex;
function eA(e) {
    let { ariaLabel: t, children: n, className: r, isSelected: s, onClick: a } = e,
        o = i.useRef(null),
        { isHoveringOrFocusing: u } = (0, et.A)(o);
    return (0, l.jsxs)(f.D, {
        innerRef: o,
        "aria-label": t,
        className: r,
        onClick: a,
        children: [
            (0, l.jsx)("div", {
                className: ed.a$,
                children: (0, l.jsx)(ei.A, { hovered: u, selected: s, size: "small" }),
            }),
            n,
        ],
    });
}
let eC = (e) => {
    let { stickersListRef: t, stickersCategories: n } = e,
        r = i.useRef(null),
        [a, o] = i.useState(!0),
        u = U.bM.useStore((e) => e.activeCategoryIndex),
        {
            firstStandardStickerCategoryIndex: c,
            firstStandardStickerCategoryOffsetTop: d,
            guildCategoryCount: h,
            hasFirstPartyStickerPacks: m,
        } = i.useMemo(() => {
            let e = n.filter((e) => e.type === q.Z2.GUILD).length,
                t = e + +(n[0]?.type === q.Z2.RECENT) + +(n[0]?.type === q.Z2.FAVORITE),
                l = t * (ef + em) - em + ey;
            return {
                firstStandardStickerCategoryIndex: t + 1,
                firstStandardStickerCategoryOffsetTop: l,
                guildCategoryCount: e,
                hasFirstPartyStickerPacks: null != n.find((e) => e.type === q.Z2.PACK),
            };
        }, [n]);
    i.useLayoutEffect(() => {
        o(h >= 7);
    }, [h]);
    let {
            renderCategoryListItem: p,
            rowHeight: g,
            onScroll: x,
        } = (function (e) {
            let {
                    activeIndex: t,
                    stickerPickerCategories: n,
                    categoryListRef: r,
                    firstStandardStickerCategoryOffsetTop: a,
                    setShouldRenderShortcut: o,
                } = e,
                u = (0, L.p)(),
                c = (0, V.RQ)((e) => "" !== e.searchQuery),
                d = i.useCallback(
                    (e, r, a) => {
                        let o,
                            d = n[0]?.type === q.Z2.FAVORITE,
                            h = +!!d,
                            f = n[h]?.type === q.Z2.RECENT,
                            m = n.length;
                        if (0 === r && d) {
                            let e = !c && 0 === t;
                            return (0, l.jsx)(
                                "div",
                                {
                                    role: "listitem",
                                    "aria-setsize": m,
                                    "aria-posinset": r,
                                    children: (0, l.jsx)(eA, {
                                        ariaLabel: ec.intl.string(ec.t.y3LQCG),
                                        className: s()(ed._0, ed.dC, { [ed.k1]: e, [ed.ls]: !f }),
                                        isSelected: e,
                                        onClick: a,
                                        children: (0, l.jsx)(X.StarIcon, {
                                            size: "custom",
                                            color: "currentColor",
                                            className: ed.AB,
                                            height: ep,
                                            width: ep,
                                        }),
                                    }),
                                },
                                "favorites",
                            );
                        }
                        if (r === h && f) {
                            let e = !c && t === h;
                            return (0, l.jsx)(
                                "div",
                                {
                                    role: "listitem",
                                    "aria-setsize": m,
                                    "aria-posinset": r,
                                    children: (0, l.jsx)(eA, {
                                        ariaLabel: ec.intl.string(ec.t.RxAmVC),
                                        className: s()(ed._0, ed.dC, ed.ls, { [ed.k1]: e }),
                                        isSelected: e,
                                        onClick: a,
                                        children: (0, l.jsx)(Y.ClockIcon, {
                                            size: "custom",
                                            color: "currentColor",
                                            className: ed.AB,
                                            height: ep,
                                            width: ep,
                                        }),
                                    }),
                                },
                                "recent",
                            );
                        }
                        let p = t === r,
                            g = !c && p,
                            x = n[r],
                            S = n[r + 1],
                            E = null != S && x.type === q.Z2.GUILD && S.type !== q.Z2.GUILD,
                            y = x.type === q.Z2.PACK,
                            A = "",
                            C = null;
                        if (x.type === q.Z2.GUILD || x.type === q.Z2.EMPTY_GUILD_UPSELL) {
                            let e = er.A.getGuild(x.id);
                            null != e &&
                                ((o = e.id),
                                (A = e.name),
                                (C = (0, l.jsx)(en.A, { guild: e, isSelected: p, isLocked: !0 === x.isNitroLocked })));
                        } else if (y) {
                            let e = _.A.getStickerPack(x.id);
                            null != e &&
                                ((A = e.name),
                                (C = (0, l.jsx)(ea.A, {
                                    disableAnimation: !p || c,
                                    size: ef,
                                    sticker: (0, es.Id)(e),
                                })));
                        }
                        return (0, l.jsxs)(
                            i.Fragment,
                            {
                                children: [
                                    (0, l.jsx)(J.m, {
                                        position: "right",
                                        text: A,
                                        children: (0, l.jsx)("div", {
                                            role: "listitem",
                                            "aria-setsize": m,
                                            "aria-posinset": r,
                                            children: (0, l.jsx)(eA, {
                                                ariaLabel: A,
                                                className: s()(ed._0, { [ed.ND]: y, [ed.Ms]: g && y }),
                                                isSelected: g,
                                                onClick: () => {
                                                    (x.type === q.Z2.PACK &&
                                                        G.default.track(eo.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                                                            location: u?.location,
                                                            tab: eu.kx.STICKER,
                                                            sticker_pack_id: x.id,
                                                            guild_id: o,
                                                        }),
                                                        a());
                                                },
                                                children: C,
                                            }),
                                        }),
                                    }),
                                    E ? (0, l.jsx)("hr", { className: ed.ny }, "separator") : null,
                                ],
                            },
                            x.id,
                        );
                    },
                    [t, u, c, n],
                ),
                h = i.useCallback((e, t) => (t ? eE : 0), []);
            return {
                getScrollOffsetForIndex: h,
                renderCategoryListItem: d,
                rowHeight: i.useCallback(
                    (e, t) => {
                        let l = n[t],
                            i = n[t + 1];
                        return ef + (null != i && l.type === q.Z2.GUILD && i.type !== q.Z2.GUILD ? ey : em);
                    },
                    [n],
                ),
                onScroll: i.useCallback(
                    (e) => {
                        let t = r.current?.getListDimensions();
                        null == t || o(e + t.height - eg < a);
                    },
                    [a, r, o],
                ),
            };
        })({
            activeIndex: u,
            stickerPickerCategories: n,
            categoryListRef: r,
            firstStandardStickerCategoryOffsetTop: d,
            setShouldRenderShortcut: o,
        }),
        S = i.useCallback(
            (e) => {
                (e(c), r.current?.scrollTo(d));
            },
            [c, d],
        );
    return (0, l.jsx)(el.A, {
        className: ed.jv,
        categoryListRef: r,
        expressionsListRef: t,
        store: U.bM,
        listPadding: eS,
        onScroll: x,
        renderCategoryListItem: p,
        rowCount: n.length,
        categories: n,
        categoryHeight: g,
        children: (e) =>
            m &&
            a &&
            (0, l.jsx)(f.D, {
                className: s()(ed.Fe, { [ed.Q6]: !a }),
                onClick: () => S(e),
                children: (0, l.jsx)(ee.StickerIcon, { size: "md", color: "currentColor" }),
            }),
    });
};
var eI = n(534514),
    eb = n(834730),
    eN = n(43990),
    ev = n(403581),
    eT = n(694080),
    ek = n(82498),
    e_ = n(823894),
    ej = n(682901),
    eR = n(768857);
function eO() {
    (G.default.track(eo.HAw.PREMIUM_PROMOTION_OPENED, { location_section: eo.JJy.EMPTY_STICKER_PICKER_UPSELL }),
        (0, H.U)(!0));
}
function eP(e) {
    let { className: t } = e;
    (0, k.XQ)();
    let { analyticsLocations: n } = (0, M.Ay)(D.A.EMPTY_STATE),
        r = (0, d.yK)([_.A], () => e_.vX.map((e) => _.A.getStickerById(e)));
    return (
        i.useEffect(() => {
            (G.default.track(eo.HAw.PREMIUM_UPSELL_VIEWED, {
                type: ej.e.EMPTY_STICKER_PICKER_UPSELL,
                source: { section: eo.JJy.EMPTY_STICKER_PICKER_UPSELL },
                location_stack: n,
            }),
                (0, eT.sq)(eo.U7l.PREMIUM_UPSELL_VIEWED, n, () => (0, ek.uq)(ej.e.EMPTY_STICKER_PICKER_UPSELL)));
        }, [n]),
        (0, l.jsxs)("div", {
            className: s()(eR.p$, t),
            children: [
                (0, l.jsx)(eI.D, {
                    className: eR.wx,
                    variant: "heading-xl/semibold",
                    children: ec.intl.string(ec.t.HEm04J),
                }),
                (0, l.jsx)(eb.E, {
                    className: eR.VA,
                    color: "text-default",
                    variant: "body-md/normal",
                    children: ec.intl.string(ec.t.FnNud4),
                }),
                (0, l.jsx)("div", {
                    className: eR.l1,
                    children: r
                        .filter((e) => null != e)
                        .map((e) => (0, l.jsx)(ea.A, { sticker: e, className: eR.yI, size: 80 }, e?.id)),
                }),
                (0, l.jsx)(eN.$, {
                    variant: "expressive",
                    icon: ev.NitroWheelIcon,
                    text: ec.intl.string(ec.t["8Sh5fg"]),
                    onClick: eO,
                }),
            ],
        })
    );
}
var ew = n(361670);
function eL(e, t, n) {
    return e.stickers.filter((e) => (0, ew.W$)(e, t, n) !== ew.Ux.SENDABLE_WITH_BOOSTED_GUILD);
}
function eD(e, t, n) {
    return i.useMemo(
        () =>
            e.flatMap((e) => {
                let l = (function (e, t, n) {
                    switch (e.type) {
                        case q.Z2.FAVORITE:
                        case q.Z2.RECENT: {
                            let l = eL(e, t, n);
                            return 0 === l.length ? null : { ...e, stickers: l, isNitroLocked: !1 };
                        }
                        case q.Z2.GUILD: {
                            var l;
                            let i = eL(e, t, n);
                            if (
                                i.length > 0 &&
                                ((l = { ...e, stickers: i }),
                                l.type === q.Z2.GUILD &&
                                    0 !== l.stickers.length &&
                                    l.stickers.every((e) => (0, ew.W$)(e, t, n) === ew.Ux.SENDABLE_WITH_PREMIUM))
                            )
                                return { ...e, stickers: i, isNitroLocked: !0 };
                            return { ...e, isNitroLocked: !1 };
                        }
                        default:
                            return { ...e, isNitroLocked: !1 };
                    }
                })(e, t, n);
                return null != l ? [l] : [];
            }),
        [e, n, t],
    );
}
n(30146);
var eM = n(404778),
    eU = n(537652),
    eV = n(962125),
    eF = n(286509),
    eW = n(414872),
    eB = n(927578),
    eG = n(631576),
    eK = n(369163),
    eH = n(123292),
    ez = n(631305),
    eq = n(727419),
    eQ = n(931991),
    e$ = n(473145),
    eZ = n(598933),
    eX = n(136123);
let eY = function (e) {
    let { className: t, guildId: n, channel: r, shouldTrackUpsellViewed: a, setTrackedUpsellViewed: o } = e,
        { location: u } = (0, L.p)(),
        { analyticsLocations: c } = (0, M.Ay)(),
        h = (0, d.bG)([er.A], () => er.A.getGuild(n)),
        { canManageAllExpressions: f } = (0, eQ.nr)(h),
        m = null != h && 0 === (0, e$.aG)(h.premiumTier) && !h.features.has(eo.GuildFeatures.MORE_STICKERS);
    return (i.useEffect(() => {
        f &&
            m &&
            a &&
            ((0, S.zV)(eo.HAw.PREMIUM_GUILD_UPSELL_VIEWED, {
                location: u,
                guild_id: h?.id,
                channel_id: r?.id,
                type: "Expression Picker Inline Sticker Upsell",
                location_stack: c,
            }),
            o(!0));
    }, [m, h, r, u, a, o, c, f]),
    null != h && f)
        ? m
            ? (0, l.jsxs)("div", {
                  className: s()(eX.UX, t),
                  onKeyDown: (e) => e.stopPropagation(),
                  children: [
                      (0, l.jsx)(eK.BoostTier2SimpleIcon, { size: "md", color: "currentColor", className: eX.Kk }),
                      (0, l.jsx)(eb.E, {
                          color: "interactive-text-default",
                          className: eX.rf,
                          variant: "body-sm/normal",
                          children: ec.intl.format(ec.t.AXWla1, { count: (0, e$.aG)(eo.TVA.TIER_1) }),
                      }),
                      (0, l.jsx)(eH.Q, {
                          variant: "primary",
                          text: ec.intl.string(ec.t["Gb+BJD"]),
                          onClick: function () {
                              null != h &&
                                  (0, ez.A)({
                                      analyticsLocations: c,
                                      analyticsSourceLocation: u,
                                      guild: h,
                                      perks: (0, eZ.q5)(),
                                  });
                          },
                      }),
                  ],
              })
            : (0, l.jsxs)("div", {
                  className: s()(eX.UX, t),
                  onKeyDown: (e) => e.stopPropagation(),
                  children: [
                      (0, l.jsx)(ee.StickerIcon, {
                          size: "custom",
                          color: "currentColor",
                          className: eX.Kk,
                          width: 20,
                          height: 20,
                      }),
                      (0, l.jsx)(eb.E, {
                          color: "interactive-text-default",
                          className: eX.rf,
                          variant: "body-sm/normal",
                          children: ec.intl.string(ec.t.S83wgh),
                      }),
                      (0, l.jsx)(eH.Q, {
                          variant: "primary",
                          text: ec.intl.string(ec.t.bwNjug),
                          onClick: function () {
                              ((0, V.v8)(), eq.A.open(n, eo.BEX.STICKERS, u));
                          },
                      }),
                  ],
              })
        : null;
};
var eJ = n(240864),
    e0 = n(89366),
    e1 = n(202639);
function e2(e) {
    let {
            canUseStickersEverywhere: t,
            listRef: n,
            searchQuery: r,
            categories: s,
            sectionHeaderHeight: a,
            sectionFooterHeight: o,
            className: c,
        } = e,
        { location: d } = (0, L.p)(),
        { analyticsLocations: h } = (0, M.Ay)(D.A.STICKER_PICKER),
        [f, m] = i.useState(!1),
        p = i.useMemo(() => s.map((e) => ({ isNitroLocked: !0 === e.isNitroLocked })), [s]),
        g = i.useCallback(
            (e) => {
                e5({
                    listRef: n,
                    searchQuery: r,
                    nitroLockedSectionStates: p,
                    scrollTop: e,
                    sectionHeaderHeight: a,
                    sectionFooterHeight: o,
                    setShowUpsell: m,
                });
            },
            [n, p, r, o, a],
        ),
        x = f && "" === r;
    if (
        (i.useEffect(() => {
            !x ||
                t ||
                u.Fr ||
                (G.default.track(eo.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: ej.e.STICKER_PICKER_FLOATING_UPSELL,
                    location: d,
                    location_stack: h,
                }),
                (0, eT.sq)(eo.U7l.PREMIUM_UPSELL_VIEWED, h, () => (0, ek.uq)(ej.e.STICKER_PICKER_FLOATING_UPSELL)));
        }, [d, h, t, x]),
        t || u.Fr)
    )
        return { onScroll: g, upsell: null };
    let S = ec.intl.format(ec.t.eontIh, {
            nitroTierName: (0, eB.Dd)(ej.PremiumTypes.TIER_2),
            onClick: () => {
                (G.default.track(eo.HAw.PREMIUM_PROMOTION_OPENED, {
                    location_section: eo.JJy.STICKER_PICKER_FLOATING_UPSELL,
                }),
                    (0, H.U)(!0));
            },
        }),
        E = (0, eB.LE)((0, e0.qD)(), ej.pe.TIER_2) ?? ec.intl.string(ec.t.BmJkbd);
    return {
        onScroll: g,
        upsell: (0, l.jsx)(e1.d, {
            className: c,
            showUpsell: x,
            text: S,
            button: E,
            buttonAnalyticsObject: { section: eo.JJy.STICKER_PICKER_FLOATING_UPSELL },
        }),
    };
}
let e5 = (0, a.throttle)(
    function (e) {
        let {
                listRef: t,
                searchQuery: n,
                nitroLockedSectionStates: l,
                scrollTop: i,
                sectionHeaderHeight: r,
                sectionFooterHeight: s,
                setShowUpsell: a,
            } = e,
            { areOnlyNitroLockedSectionsVisible: o } = (0, eJ.s)({
                listRef: t,
                searchQuery: n,
                nitroLockedSectionStates: l,
                scrollTop: i,
                sectionHeaderHeight: r,
                sectionFooterHeight: s,
            });
        a(o);
    },
    300,
    { leading: !1, trailing: !0 },
);
var e8 = n(307301),
    e3 = n(371680),
    e6 = n(683522);
let e4 = (0, K.xI)(P.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_PRIMARY_DIMENSIONS),
    e7 = (0, K.xI)(P.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_SECONDARY_DIMENSIONS),
    e9 = i.memo(function (e) {
        let { stickersGrid: t } = e,
            n = U.bM.useStore((e) => e.inspectedExpressionPosition),
            r = i.useMemo(() => {
                let { rowIndex: e, columnIndex: l } = n,
                    i = t[e]?.[l];
                if (null == i) return null;
                switch (i.type) {
                    case q.op.CREATE_STICKER:
                        return { guild_id: i.guild_id, name: i.name };
                    case q.op.STICKER:
                        return i.sticker;
                    default:
                        return null;
                }
            }, [t, n]);
        if (null == r) return null;
        let { graphic: s, title: a } = (function (e) {
                let t = null,
                    n = null;
                if ((!(0, es.FD)(e) && !(0, es.Xw)(e)) || (0, es.Xw)(e)) {
                    let i = er.A.getGuild(e.guild_id);
                    null != i &&
                        ((t = ec.intl.format(ec.t.cZOkbs, { source: i.name })), (n = (0, l.jsx)(en.A, { guild: i })));
                } else if ((0, es.FD)(e)) {
                    let i = _.A.getStickerPack(e.pack_id);
                    null != i &&
                        ((t = ec.intl.format(ec.t.cZOkbs, { source: i.name })),
                        (n = (0, l.jsx)(ea.A, { size: e7, sticker: (0, es.Id)(i), disableAnimation: !0 })));
                }
                return { title: t, graphic: n };
            })(r),
            o =
                (0, es.FD)(r) || (0, es.Xw)(r)
                    ? (0, l.jsx)(ea.A, { isInteracting: !0, size: e4, sticker: r, disableAnimation: !0 })
                    : (0, l.jsx)("div", {
                          className: e6.P,
                          children: (0, l.jsx)(e8.PlusSmallIcon, {
                              size: "md",
                              color: "currentColor",
                              className: e6.K,
                          }),
                      });
        return (0, l.jsx)(e3.A, {
            graphicPrimary: o,
            graphicSecondary: s,
            titlePrimary: r.name,
            titleSecondary: (0, es.FD)(r) || (0, es.Xw)(r) ? a : null,
        });
    });
var te = n(140735),
    tt = n(194261),
    tn = n(442433),
    tl = n(304072),
    ti = n(513902);
let tr = function (e) {
    let { size: t } = e;
    return (0, l.jsx)("div", {
        className: ti.G,
        style: { width: t, height: t },
        children: (0, l.jsx)(tt.LockIcon, { size: "xxs", color: "currentColor", className: ti.I }),
    });
};
var ts = n(777371);
let ta = i.memo(function (e) {
    let {
            isDisplayingIndividualStickers: t = !1,
            preferAnimation: r = !0,
            getStickerItemProps: o,
            getStickerRowProps: u,
            gutterWidth: c,
            inspectedStickerPosition: d,
            isScrolling: m,
            isUsingKeyboardNavigation: p,
            onInspect: g,
            onSelect: x,
            rowIndex: S,
            stickerClassName: E,
            stickerDescriptors: y,
            stickerPadding: A,
            stickerSize: C,
            ownedStickerPacks: I,
            enlargeOnInteraction: b = !1,
            channel: N,
            currentUser: v,
            checkSendability: T = !0,
            isSectionNitroLocked: k = !1,
        } = e,
        { location: _ } = (0, L.p)(),
        j = C + 2 * A,
        R = i.useMemo(
            () => ({
                gridColumnGap: c,
                gridTemplateColumns: `repeat(auto-fill, ${j}px)`,
                height: j,
                paddingRight: t ? void 0 : j,
            }),
            [t, c, j],
        ),
        O = i.useMemo(() => ({ width: C, height: C, padding: A }), [A, C]),
        [P, w] = (0, tl.A)(null, 300);
    return (0, l.jsx)("div", {
        className: ts.nM,
        style: R,
        ...u?.(S),
        children: y.map((e) => {
            let u = e.visibleRowIndex === d?.rowIndex && e.columnIndex === d?.columnIndex,
                c = e.type === q.op.STICKER && b && u,
                y = (0, a.throttle)(() => {
                    m?.current === !0 || p?.current === !0 || u || g?.(e);
                }, 250),
                { ref: A, tabIndex: j, onFocus: R, ...L } = o?.(e.columnIndex, S) ?? {};
            switch (e.type) {
                case q.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...L,
                            children: (0, l.jsxs)(f.D, {
                                "aria-label": e.name,
                                className: s()(ts.wP, E, { [ts.Kj]: u }),
                                innerRef: A,
                                tabIndex: j,
                                onFocus: R ?? y,
                                onMouseMove: y,
                                onClick: function () {
                                    e.type === q.op.CREATE_STICKER &&
                                        (G.default.track(eo.HAw.OPEN_MODAL, {
                                            type: eo.JJy.CREATE_STICKER_MODAL,
                                            location: _,
                                        }),
                                        (0, h.mM)(async () => {
                                            let { default: t } = await Promise.all([
                                                n.e(564787),
                                                n.e(646103),
                                                n.e(207998),
                                                n.e(699733),
                                                n.e(689827),
                                                n.e(268582),
                                                n.e(480436),
                                                n.e(848625),
                                                n.e(883952),
                                                n.e(508263),
                                                n.e(66580),
                                                n.e(50342),
                                                n.e(420643),
                                                n.e(602406),
                                                n.e(429143),
                                            ]).then(n.bind(n, 445002));
                                            return (n) => (0, l.jsx)(t, { guildId: e.guild_id, ...n });
                                        }));
                                },
                                style: O,
                                children: [
                                    !b && (0, l.jsx)("div", { className: ts.fw }),
                                    (0, l.jsx)("div", {
                                        className: ts.P0,
                                        children: (0, l.jsx)(e8.PlusSmallIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: ts.Kk,
                                        }),
                                    }),
                                    (0, l.jsx)(eb.E, {
                                        color: "interactive-text-active",
                                        variant: "body-xs/normal",
                                        children: ec.intl.string(ec.t["+nEuqr"]),
                                    }),
                                ],
                            }),
                        },
                        e.guild_id,
                    );
                case q.op.STICKER: {
                    let a = (T ? (0, ew.W$)(e.sticker, v, N) : ew.Ux.SENDABLE) !== ew.Ux.SENDABLE && !k,
                        o = t && null != I && (0, es.FD)(e.sticker) && !I.has(e.sticker.pack_id);
                    return (0, i.createElement)(
                        "div",
                        { ...L, key: e.sticker.id },
                        (0, l.jsxs)(f.D, {
                            className: s()(ts.yI, E, { [ts.PV]: u, [ts.TV]: P === e.sticker.id }),
                            innerRef: A,
                            tabIndex: j,
                            onFocus: R ?? y,
                            onMouseMove: y,
                            onClick: function (t) {
                                if (m?.current === !0 || p?.current === !0) return;
                                let n = t.altKey;
                                (n && e.type === q.op.STICKER && !(0, es.o1)(e.sticker.id) && w(e.sticker.id),
                                    x?.(e, n));
                            },
                            onContextMenu: function (e) {
                                (0, tn.L3)(e, async () => {
                                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                        n.bind(n, 233503),
                                    );
                                    return (t) => (0, l.jsx)(e, { ...t });
                                });
                            },
                            style: O,
                            "data-type": $.g.STICKER,
                            "data-id": e.sticker.id,
                            "data-name": e.sticker.name,
                            "data-format-type": e.sticker.format_type,
                            children: [
                                (0, l.jsx)(te.A, { children: (0, ea.h)(e.sticker) }),
                                (0, l.jsxs)("div", {
                                    "aria-hidden": !0,
                                    children: [
                                        !b && (0, l.jsx)("div", { className: ts.fw }),
                                        (0, l.jsx)(ea.A, {
                                            className: s()(ts.SI, {
                                                [ts.ot]:
                                                    b && !u && null != d && -1 !== d.rowIndex && -1 !== d.columnIndex,
                                                [ts.Q$]: c,
                                                [ts.UK]: a,
                                            }),
                                            disableAnimation: !u && !r,
                                            enlargeOnInteraction: b,
                                            isInteracting: u,
                                            maskAsset: u,
                                            sticker: e.sticker,
                                            size: C,
                                        }),
                                        o ? (0, l.jsx)(tr, { size: 20 }) : null,
                                        a
                                            ? (0, l.jsx)("div", {
                                                  className: ts.MC,
                                                  children: (0, l.jsx)(tt.LockIcon, {
                                                      size: "xs",
                                                      color: "currentColor",
                                                      className: ts.hz,
                                                  }),
                                              })
                                            : null,
                                    ],
                                }),
                            ],
                        }),
                    );
                }
            }
        }),
    });
});
var to = n(172552),
    tu = n(457231);
let tc = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    td = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    th = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    tf = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    tm = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tp = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_BOTTOM),
    tg = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    tx = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    tS = (0, K.xI)(P.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    tE = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    ty = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    tA = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    tC = tE + 2 + tA,
    tI = ty + 2 + tA,
    tb = [th, tm, tp, tg],
    tN = [tf, tm, tp, tg],
    tv = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    tT = "sticker-search-nitro",
    tk = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function t_(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: tu.yB,
        children: tk.map((e) =>
            (0, l.jsx)(
                f.D,
                {
                    className: tu.x_,
                    onClick: () => t(e),
                    children: (0, l.jsx)(eb.E, { variant: "body-sm/normal", color: "text-default", children: e }),
                },
                e,
            ),
        ),
    });
}
function tj(e, t) {
    return null != t && 0 !== t.sendableWithPremium.length && e === +(t.sendable.length > 0);
}
function tR(e, t) {
    return null != t && 0 === e && t.sendable.length > 0 && t.sendableWithPremium.length > 0;
}
let tO = function (e) {
    let {
            collapsedStickersCategories: t,
            gridWidth: n,
            filteredStickers: r,
            getStickerItemProps: a,
            getStickerRowProps: o,
            gutterWidth: u,
            isUsingKeyboardNavigation: c,
            onSelectSticker: h,
            rowCount: f,
            rowCountBySection: m,
            stickersCategories: p,
            stickersGrid: g,
            channel: x,
            ref: S,
        } = e,
        E = i.useRef(!1),
        y = i.useRef(null),
        [A, C] = U.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], O.x),
        { analyticsLocations: I } = (0, M.Ay)(D.A.STICKER_PICKER),
        b = (0, V.RQ)((e) => e.searchQuery),
        N = (0, d.bG)([_.A], () => _.A.getPremiumPacks()),
        v = (0, d.bG)([B.default], () => B.default.getCurrentUser()),
        T = eB.Ay.canUseCustomStickersEverywhere(v),
        [k, j] = i.useState(0),
        {
            renderRow: R,
            renderSection: P,
            renderSectionFooter: w,
            sectionFooterHeight: K,
            renderSectionHeader: H,
            sectionHeaderHeight: Q,
        } = (function (e) {
            let {
                    collapsedStickersCategories: t,
                    gridWidth: n,
                    onSelectSticker: r,
                    getStickerItemProps: a,
                    getStickerRowProps: o,
                    gutterWidth: u,
                    inspectedStickerPosition: c,
                    isScrolling: d,
                    isUsingKeyboardNavigation: h,
                    stickersGrid: f,
                    stickersCategories: m,
                    filteredStickers: p,
                    ownedStickerPacks: g,
                    channel: x,
                    currentUser: S,
                    activeSectionIndex: E,
                } = e,
                y = (0, L.p)(),
                { handleStickerInspect: A, handleSelect: C } = (function (e) {
                    let { onSelectSticker: t, channel: n, currentUser: l } = e,
                        r = (0, L.p)(),
                        s = (0, V.RQ)((e) => e.searchQuery);
                    return {
                        handleStickerInspect: i.useCallback((e) => {
                            let { visibleRowIndex: t, columnIndex: n, gridSectionIndex: l } = e;
                            (U.bM.setActiveCategoryIndex(l),
                                U.bM.setInspectedExpressionPosition(n, t, $.t.MOUSE_EVENT),
                                e.type === q.op.STICKER && U.bM.setSearchPlaceholder(e.sticker.name));
                        }, []),
                        handleSelect: i.useCallback(
                            (e, i) => {
                                if (e.type !== q.op.STICKER) return;
                                let { sticker: a } = e;
                                if (null == a) return;
                                let o = {
                                    ...r.location,
                                    object: "" === s ? eo.ZSU.STICKER_PICKER_VIEW_ALL : eo.ZSU.STICKER_SEARCH_VIEW_ALL,
                                };
                                (0, ew.W$)(a, l, n) !== ew.Ux.SENDABLE
                                    ? (0, to.F)({ descriptor: e, currentUser: l, channel: n, onSelect: t })
                                    : i
                                      ? (0, es.o1)(a.id)
                                          ? (0, eG.vr)(a.id)
                                          : ((0, z.Dt)({ sticker: a, location: { ...o, object: eo.ZSU.STICKER } }),
                                            (0, eG.uK)(a.id))
                                      : t(e);
                            },
                            [r.location, s, l, n, t],
                        ),
                    };
                })({ onSelectSticker: r, channel: x, currentUser: S }),
                [I, b] = i.useState(!1),
                N = i.useCallback((e) => {
                    W.tP.updateSetting(Array.from(e));
                }, []),
                v = i.useCallback(
                    (e) => {
                        let t = f[e],
                            i = t?.[0]?.gridSectionIndex,
                            r = null != i && (tj(i, p) || (null == p && m[i]?.isNitroLocked === !0));
                        return null != t
                            ? (0, l.jsx)(
                                  ta,
                                  {
                                      getStickerItemProps: a,
                                      getStickerRowProps: o,
                                      gutterWidth: u,
                                      inspectedStickerPosition: c,
                                      isScrolling: d,
                                      isUsingKeyboardNavigation: h,
                                      onInspect: A,
                                      onSelect: C,
                                      rowIndex: e,
                                      stickerClassName: tu.yI,
                                      stickerDescriptors: t,
                                      stickerSize: n > tc ? tE : ty,
                                      stickerPadding: 1,
                                      preferAnimation: n <= td,
                                      ownedStickerPacks: g,
                                      isDisplayingIndividualStickers: !0,
                                      channel: x,
                                      currentUser: S,
                                      isSectionNitroLocked: r,
                                  },
                                  e,
                              )
                            : null;
                    },
                    [f, a, o, u, c, d, h, A, C, n, g, x, S, p, m],
                ),
                T = i.useCallback(
                    (e) => {
                        let t = m[e],
                            n = m[e + 1];
                        return t?.isNitroLocked === !0 && (null == n || !0 !== n.isNitroLocked);
                    },
                    [m],
                ),
                k = i.useCallback(
                    (e) => {
                        let t = m[e],
                            n = m[e + 1];
                        return t?.isNitroLocked !== !0 && n?.isNitroLocked === !0;
                    },
                    [m],
                ),
                j = i.useCallback(
                    (e, t) => {
                        let n = m[e],
                            i = tj(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && T(e));
                        return null == p || r
                            ? (0, l.jsx)(
                                  "div",
                                  { role: "rowgroup", className: s()({ [tu.cW]: r, [tu.fV]: a }), children: t },
                                  e,
                              )
                            : t;
                    },
                    [p, m, T],
                ),
                R = i.useCallback(
                    function (e) {
                        let { isStickerPack: n = !0 } =
                                arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                            l = new Set(t),
                            i = t.has(e);
                        (i ? l.delete(e) : l.add(e),
                            G.default.track(eo.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: y?.location,
                                tab: eu.kx.STICKER,
                                collapsed: !i,
                                sticker_pack_id: n ? e : null,
                            }),
                            N(l));
                    },
                    [y, t, N],
                ),
                O = i.useCallback(
                    (e) => {
                        let n = m[e];
                        if (null != p) {
                            let { sendable: n, sendableWithPremium: i } = p;
                            if (0 === e && n.length > 0) return null;
                            if (tj(e, p)) {
                                let n = E === e;
                                return (0, l.jsx)(
                                    eF.A,
                                    {
                                        className: s()(tu.jH, tu.M0, { [tu.RA]: !n, [tu.sp]: n }),
                                        "aria-label": ec.intl.string(ec.t.pAF6xE),
                                        icon: (0, l.jsx)(ev.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(tT),
                                        onClick: () => R(tT, { isStickerPack: !1 }),
                                        children: ec.intl.string(ec.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            }
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: tu.yF, children: (0, l.jsx)(eM.c, {}) }) : null,
                                    (0, l.jsx)(
                                        eF.A,
                                        {
                                            className: tu.jH,
                                            "aria-label": ec.intl.string(ec.t.wbfJFh),
                                            children: ec.intl.string(ec.t["05Z/0l"]),
                                        },
                                        "stickers-you-might-like-header",
                                    ),
                                ],
                            });
                        }
                        let i = m[e]?.isNitroLocked === !0,
                            r = s()(tu.jH, tu.M0, { [tu.RA]: i && E !== e, [tu.sp]: i && E === e });
                        switch (n.type) {
                            case q.Z2.FAVORITE:
                                return (0, l.jsx)(
                                    eF.A,
                                    {
                                        className: r,
                                        "aria-label": ec.intl.formatToPlainString(ec.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(X.StarIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        onClick: () => R(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case q.Z2.RECENT:
                                return (0, l.jsx)(
                                    eF.A,
                                    {
                                        className: r,
                                        "aria-label": ec.intl.formatToPlainString(ec.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(Y.ClockIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        onClick: () => R(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case q.Z2.GUILD:
                            case q.Z2.EMPTY_GUILD_UPSELL: {
                                let e = er.A.getGuild(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    eF.A,
                                    {
                                        className: r,
                                        "aria-label": ec.intl.formatToPlainString(ec.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(en.A, { guild: e, height: 16, width: 16 }),
                                        isCollapsed: t.has(e.id),
                                        onClick: () => R(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                            case q.Z2.PACK: {
                                let e = _.A.getStickerPack(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    eF.A,
                                    {
                                        className: r,
                                        "aria-label": ec.intl.formatToPlainString(ec.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(ea.A, {
                                            disableAnimation: !0,
                                            size: 12,
                                            sticker: (0, es.Id)(e),
                                        }),
                                        isCollapsed: t.has(e.id),
                                        onClick: () => R(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                        }
                    },
                    [E, t, p, m, R],
                ),
                P = i.useCallback(
                    (e) => {
                        if (null != p) {
                            let { sendable: t, sendableWithPremium: n } = p;
                            return 0 === e && t.length > 0
                                ? 0
                                : tj(e, p)
                                  ? tS + 16
                                  : tS + (t.length > 0 && n.length > 0 ? tx : 0);
                        }
                        return tS + 16 * (m[e]?.isNitroLocked === !0);
                    },
                    [p, m],
                );
            return {
                renderRow: v,
                renderSection: j,
                renderSectionHeader: O,
                sectionHeaderHeight: P,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return tj(e, p)
                                ? (0, l.jsx)("div", { className: tu.pQ })
                                : tR(e, p)
                                  ? (0, l.jsx)(eW.A, { className: tu.$2 })
                                  : null;
                        let n = m[e],
                            i = t.has(n.id),
                            r =
                                n.type !== q.Z2.EMPTY_GUILD_UPSELL || i
                                    ? null
                                    : (0, l.jsx)(
                                          eY,
                                          {
                                              className: tu.Ij,
                                              guildId: n.id,
                                              channel: x,
                                              shouldTrackUpsellViewed: !I,
                                              setTrackedUpsellViewed: b,
                                          },
                                          `sticker-picker-empty-guild-inline-upsell-${n.id}`,
                                      ),
                            s = null;
                        return (
                            k(e)
                                ? (s = (0, l.jsx)(eW.A, { className: tu.$2 }))
                                : T(e) && (s = (0, l.jsx)("div", { className: tu.pQ })),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [m, t, p, x, I, k, T],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return tj(e, p) ? 33 : 41 * !!tR(e, p);
                        let n = m[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== q.Z2.EMPTY_GUILD_UPSELL || l || (i += tv),
                            k(e) ? (i += 41) : T(e) && (i += 33),
                            i
                        );
                    },
                    [p, m, t, k, T],
                ),
            };
        })({
            collapsedStickersCategories: t,
            gridWidth: n,
            stickersCategories: p,
            stickersGrid: g,
            isScrolling: E,
            isUsingKeyboardNavigation: c,
            onSelectSticker: h,
            getStickerItemProps: a,
            getStickerRowProps: o,
            gutterWidth: u,
            inspectedStickerPosition: C,
            filteredStickers: r,
            ownedStickerPacks: i.useMemo(() => new Set(N.map((e) => e.id)), [N]),
            channel: x,
            currentUser: v,
            activeSectionIndex: k,
        }),
        { onScroll: Z, upsell: J } = e2({
            canUseStickersEverywhere: T,
            listRef: y,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: Q,
            sectionFooterHeight: K,
        });
    i.useEffect(() => {
        Z(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [Z, m]);
    let ee = (0, F.Fk)({
            activeCategoryIndex: A,
            isScrolling: E,
            listRef: y,
            onActiveCategoryIndexChange: U.bM.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: b,
        }),
        et = i.useCallback((e) => {
            let t = y.current?.getSectionDescriptors();
            null == t ||
                j(
                    Math.max(
                        t.findLastIndex((t) => t.offset.top <= e),
                        0,
                    ),
                );
        }, []);
    i.useLayoutEffect(() => {
        et(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [et, r, m]);
    let el = i.useCallback(
        (e) => {
            (ee(e), et(e), Z(e));
        },
        [ee, Z, et],
    );
    return (
        (0, F.FV)({ searchQuery: b, activeCategoryIndex: A, listRef: y }),
        i.useImperativeHandle(
            S,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.scrollTo(...t);
                },
                scrollToSync: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.scrollToSync(...t);
                },
                getRowDescriptors: () => y.current?.getRowDescriptors() ?? [],
                getSectionDescriptors: () => y.current?.getSectionDescriptors() ?? [],
                scrollToSectionTop: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.scrollToSectionTop(...t);
                },
                scrollRowIntoView: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.scrollRowIntoView(...t);
                },
                getScrollerNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.getScrollerNode(...t);
                },
                scrollIntoViewNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.scrollIntoViewNode(...t);
                },
                getListDimensions: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                },
            }),
            [],
        ),
        (0, l.jsx)(M.f5, {
            value: I,
            children: (0, l.jsxs)("div", {
                className: tu.iE,
                children: [
                    (0, l.jsxs)("div", {
                        className: tu.AD,
                        children: [
                            null != r && 0 === r.sendable.length && 0 === r.sendableWithPremium.length
                                ? (0, l.jsx)(eU.A, {
                                      message: ec.intl.string(ec.t["zc+LQd"]),
                                      className: tu.__invalid_noSearchResultsContainer,
                                      suggestions: (0, l.jsx)(t_, { onSuggestionClick: (e) => (0, V.Ri)(e, !0) }),
                                  })
                                : (0, l.jsx)(eV.A, {
                                      role: "none presentation",
                                      listPadding: null != r ? tN : tb,
                                      onScroll: el,
                                      renderRow: R,
                                      renderSection: P,
                                      renderSectionHeader: H,
                                      renderSectionFooter: w,
                                      rowCount: f,
                                      rowCountBySection: m,
                                      rowHeight: n > tc ? tC : tI,
                                      sectionHeaderHeight: Q,
                                      sectionFooterHeight: K,
                                      stickyHeaders: !0,
                                      ref: y,
                                  }),
                            J,
                        ],
                    }),
                    (0, l.jsx)(e9, { stickersGrid: g }),
                ],
            }),
        })
    );
};
var tP = n(602034),
    tw = n(683438),
    tL = n(909802);
let tD = function (e) {
    let { onKeyDown: t, stickersListRef: n, channel: r, defaultSearchPlaceholder: s, activeDescendant: a, ref: o } = e,
        u = (0, k.ZO)(r),
        c = i.useRef(null),
        { searchQuery: d, isSearchSuggestion: h } = (0, V.RQ)(
            (e) => ({ searchQuery: e.searchQuery, isSearchSuggestion: e.isSearchSuggestion }),
            O.x,
        ),
        f = U.bM.useStore((e) => e.searchPlaceholder),
        [m, p] = U.bM.useStore((e) => [e.inspectedExpressionPosition, e.hasInteracted], O.x),
        g = i.useCallback(
            (e) => {
                (U.bM.setActiveCategoryIndex("" === e ? 0 : -1),
                    U.bM.setInspectedExpressionPosition(0, 0),
                    U.bM.setSearchPlaceholder(null),
                    (0, V.Ri)(e),
                    n.current?.scrollTo(0));
            },
            [n],
        ),
        x = i.useCallback(() => {
            g("");
        }, [g]);
    return (
        i.useImperativeHandle(o, () => ({ focus: () => c.current?.focus() })),
        i.useLayoutEffect(() => {
            h && c.current?.focus();
        }, [h]),
        (0, l.jsx)("div", {
            className: tL.i,
            children: (0, l.jsx)(tw.I, {
                autoFocus: u,
                disabled: !u,
                query: d,
                ref: c,
                placeholder: f ?? (u ? (s ?? ec.intl.string(ec.t.dt5h1C)) : ec.intl.string(ec.t["Pck/4U"])),
                onClear: x,
                onKeyDown: t,
                onChange: g,
                inputProps: {
                    "aria-haspopup": null != a ? "listbox" : "grid",
                    "aria-controls": null != a ? (a.controlsId ?? void 0) : e_.lq,
                    "aria-expanded": !0,
                    ...(null != a
                        ? { "aria-activedescendant": a.id ?? void 0 }
                        : p
                          ? { "aria-activedescendant": (0, tP.Aq)(e_.lq, m.columnIndex, m.rowIndex) }
                          : void 0),
                },
            }),
        })
    );
};
var tM = n(633014),
    tU = n(984539),
    tV = n(970099);
let tF = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tW = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    tB = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tG = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    tK = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    tH = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    tz = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    tq = tH + 2,
    tQ = tz + 2,
    t$ = R()(z.Qz, 200),
    tZ = R()(z.HA, 200);
function tX(e) {
    let { containerWidth: t, channel: r, onSelectSticker: s, closePopout: a, ref: o } = e,
        { location: u } = (0, L.p)(),
        { analyticsLocations: c } = (0, M.Ay)(D.A.STICKER_PICKER),
        f = i.useRef(null),
        m = i.useRef(null),
        p = i.useRef(null),
        g = (0, H.P)((e) => e.showPremiumUpsell),
        [x, S] = (0, V.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], O.x),
        E = i.useRef("");
    i.useImperativeHandle(o, () => ({ onPickerOpen: eu }));
    let y = (0, k.pD)(r),
        A = (0, d.bG)([B.default], () => B.default.getCurrentUser()),
        C = eD(y, A, r),
        I = 0 === C.filter((e) => e.type !== q.Z2.EMPTY_GUILD_UPSELL).length,
        b = (0, F.oV)({
            gridWrapperRef: f,
            containerWidth: t,
            showingEmptyState: I,
            listPaddingLeft: tW,
            listScrollbarWidth: 8,
        }),
        N = W.tP.useSetting(),
        v = i.useMemo(() => new Set(N), [N]),
        T = i.useMemo(() => (0, tM.y)(x, A, r), [x, A, r]),
        j = (0, k.Gc)(),
        R = (0, k.UT)(),
        P = (0, d.cf)([_.A], () => _.A.getAllGuildStickers()),
        { sendable: w = [], sendableWithPremium: K = [] } = T ?? {},
        Q = w.length + K.length,
        $ = i.useCallback(
            (e) => {
                ("" === x ? (0, z.ry)(e) : (0, z.nQ)(e, x, Q), s(e.sticker, q.D6.STICKER_PICKER));
            },
            [s, x, Q],
        ),
        X = null != b && b > tF,
        {
            rowCount: Y,
            rowCountBySection: J,
            stickersGrid: ee,
            gutterWidth: et,
            columnCounts: en,
        } = (0, k._c)({
            filteredStickers: T,
            stickersCategories: C,
            collapsedStickersCategories: v,
            collapsePremiumSearchSection: v.has(tT),
            listWidth: b,
            listPaddingRight: tB,
            stickerNodeMargin: X ? tG : tK,
            stickerNodeWidth: X ? tq : tQ,
        }),
        {
            getItemProps: el,
            getRowProps: ei,
            gridContainerProps: er,
            handleGridContainerKeyDown: es,
            isUsingKeyboardNavigation: ea,
        } = Z({
            columnCounts: en,
            stickersListRef: m,
            stickersGrid: ee,
            onGridItemSelect: i.useCallback(
                (e, t) => {
                    let { location: i } = t;
                    switch (e.type) {
                        case q.op.CREATE_STICKER:
                            (G.default.track(eo.HAw.OPEN_MODAL, { type: eo.JJy.CREATE_STICKER_MODAL, location: u }),
                                (0, h.mM)(async () => {
                                    let { default: t } = await Promise.all([
                                        n.e(564787),
                                        n.e(646103),
                                        n.e(207998),
                                        n.e(699733),
                                        n.e(689827),
                                        n.e(268582),
                                        n.e(480436),
                                        n.e(848625),
                                        n.e(883952),
                                        n.e(508263),
                                        n.e(66580),
                                        n.e(50342),
                                        n.e(420643),
                                        n.e(602406),
                                        n.e(429143),
                                    ]).then(n.bind(n, 445002));
                                    return (n) => (0, l.jsx)(t, { guildId: e.guild_id, ...n });
                                }));
                            break;
                        case q.op.STICKER:
                            if (null == e.sticker) break;
                            (0, to.F)({ descriptor: e, currentUser: A, channel: r, onSelect: $ });
                    }
                },
                [u, A, r, $],
            ),
            store: U.bM,
            setInspectedStickerPosition: U.bM.setInspectedExpressionPosition,
            gridNavigatorId: e_.lq,
        });
    function eu() {
        let e = r.getGuildId(),
            n = [];
        null !== e && (n = _.A.getStickersByGuildId(e) ?? []);
        let l = 0;
        (null != P &&
            [...P.values()].forEach((e) => {
                l += e.length;
            }),
            (0, z.p4)({
                containerWidth: t,
                favoriteStickers: j,
                frequentlyUsedStickers: R,
                guildStickers: n,
                stickersTotal: l,
            }));
    }
    return (
        i.useEffect(
            () => () => {
                (U.bM.resetStoreState(), (0, H.U)(!1));
            },
            [],
        ),
        i.useEffect(() => {
            ("" === E.current && "" !== x && (0, z.Fg)(), (E.current = x));
        }, [x]),
        i.useEffect(() => {
            0 === Q ? t$(x) : tZ(x, Q, S);
        }, [x, Q, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsxs)(M.f5, {
            value: c,
            children: [
                (0, l.jsx)("div", {
                    className: tV.wx,
                    children: (0, l.jsx)(tD, { ref: p, onKeyDown: es, stickersListRef: m, channel: r }),
                }),
                I
                    ? (0, l.jsx)(eP, { className: tV.p$ })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)("div", {
                                  ref: f,
                                  className: tV.AD,
                                  id: e_.lq,
                                  ...er,
                                  children:
                                      null != b
                                          ? (0, l.jsx)(tO, {
                                                ref: m,
                                                collapsedStickersCategories: v,
                                                filteredStickers: T,
                                                getStickerItemProps: el,
                                                getStickerRowProps: ei,
                                                gridWidth: b,
                                                gutterWidth: et,
                                                isUsingKeyboardNavigation: ea,
                                                onSelectSticker: $,
                                                rowCount: Y,
                                                rowCountBySection: J,
                                                stickersCategories: C,
                                                stickersGrid: ee,
                                                channel: r,
                                            })
                                          : null,
                              }),
                              (0, l.jsx)(eC, { stickersListRef: m, stickersCategories: C }),
                          ],
                      }),
                g && (0, l.jsx)(tU.A, { onUpsellClicked: a }),
            ],
        })
    );
}
let tY = function (e) {
    let { ref: t, ...n } = e;
    return (
        (0, k.XQ)(),
        (0, l.jsx)("div", {
            className: tV.iE,
            id: e_.GX,
            "aria-labelledby": e_.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(w.y, { className: tV.Mz }) : (0, l.jsx)(tX, { ...n, ref: t }),
        })
    );
};
var tJ = n(964404),
    t0 = n(712687),
    t1 = n(203982),
    t2 = n(607180),
    t5 = n(732139),
    t8 = n(307731),
    t3 = n(818625);
let t6 = 498 + t5.as.MEDIUM,
    t4 = i.memo(function (e) {
        let { isActive: t, className: n, viewType: i, autoFocus: r = !1, "aria-controls": a, ...o } = e;
        return (0, l.jsx)(f.D, {
            role: "tab",
            autoFocus: r,
            "aria-controls": t ? a : void 0,
            ...o,
            onClick: () => {
                (S.Ay.trackWithMetadata(eo.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: i, badged: !1 }), (0, V.U)(i));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(n, t3.oi, t3.pc, { [t3.Mv]: t }),
        });
    }),
    t7 = i.memo(function (e) {
        let {
                returnRef: t,
                positionTargetRef: n,
                hideGifFavorites: r,
                onSelectGIF: a,
                onSelectEmoji: f,
                onSelectSticker: j,
                onSelectSound: R,
                channel: O,
                type: P,
                position: w,
                align: L,
                positionLayerClassName: D,
                closeOnModalOuterClick: M = !1,
                parentModalKey: U,
            } = e,
            F = i.useRef(null),
            W = i.useRef(!1),
            B = i.useRef(null),
            G = i.useRef(null),
            { drawerWidth: K, handleDrawerResizeHandleMouseDown: H } = (function (e) {
                let { positionContainerRef: t, drawerRef: n, orientation: l } = e,
                    r = (0, d.bG)([tJ.Ay], () => tJ.Ay.expressionPickerWidth),
                    [s, a] = i.useState(window.innerWidth),
                    [u, c] = i.useState(r ?? eu.wp.MIN),
                    h = i.useMemo(() => {
                        switch (u) {
                            case eu.wp.MIN:
                                return 498;
                            case eu.wp.MAX:
                                return null;
                            default:
                                return u;
                        }
                    }, [u]),
                    f = i.useCallback(
                        (e) => {
                            let t = e >= s ? eu.wp.MAX : e <= 498 ? eu.wp.MIN : e;
                            (null == t && null != n.current && (n.current.style.width = ""),
                                p.Ay.updatedUnsyncedSettings({ expressionPickerWidth: t }),
                                c(t));
                        },
                        [n, s],
                    ),
                    m = (0, x.A)({
                        initialElementDimension: h,
                        maxDimension: s,
                        minDimension: 498,
                        resizableDomNodeRef: n,
                        onElementResize: f,
                        orientation: l,
                    });
                return (
                    i.useEffect(() => {
                        let e = o().debounce(() => {
                            null != t.current && a(t.current.offsetWidth);
                        }, 500);
                        return (
                            window.addEventListener("resize", e),
                            () => {
                                window.removeEventListener("resize", e);
                            }
                        );
                    }, [t]),
                    i.useLayoutEffect(() => {
                        null != t.current && a(t.current.offsetWidth);
                    }, [t]),
                    {
                        drawerWidth: h,
                        handleDrawerResizeHandleMouseDown: i.useCallback(
                            (e) => {
                                (e.stopPropagation(), null != t.current && a(t.current.offsetWidth), m(e));
                            },
                            [t, m],
                        ),
                    }
                );
            })({
                positionContainerRef: F,
                drawerRef: G,
                orientation: "left" === L ? x.R.HORIZONTAL_RIGHT : x.R.HORIZONTAL_LEFT,
            }),
            z = (0, V.RQ)((e) => e.activeView),
            q = (0, V.RQ)((e) => "" !== e.searchQuery);
        (0, t2.Ib)({ tab: z, hasSearchQuery: q, location: t2.nZ });
        let Q = (0, k.ZO)(O),
            { renderWindow: $, windowDispatch: Z } = i.useContext(N.Ay),
            X = (0, d.bG)([_.A], () => !_.A.hasLoadedStickerPacks),
            Y = (0, v.t)({ location: "expression_picker" }),
            J = (0, A.H)("expression_picker");
        i.useEffect(() => {
            J && (0, C.Fp)();
        }, [J]);
        let ee = (0, V.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            et = (0, d.bG)([t0.A], () => t0.A.isOpen()),
            en = null != U,
            el = (0, h.LA)(U ?? ""),
            ei = P.gifs?.allowSending && !u.Fr && null != a,
            er = P.stickers?.allowSending && null != j,
            es = !P.expressionPicker?.onlyEmojis && (ei || er),
            ea = P.expressionPicker?.emojiIntention ?? t8.EmojiIntention.CHAT,
            ed = J && (0, y.z)(ea),
            eh = ed && ee,
            ef = es && !eh,
            em = i.useCallback(
                (e) => {
                    if ((!en && (0, h.ue)()) || (en && !(el && M)) || et || e.defaultPrevented) return;
                    let { target: t } = e;
                    if ((0, c.vq)(t) && null != t.closest("." + eu.VQ)) return;
                    for (; (0, c.vq)(t);) {
                        if (
                            t === G.current ||
                            "true" === t.getAttribute("data-menu-item") ||
                            "true" === t.getAttribute("data-premium-tutorial-expression-picker-tooltip") ||
                            "true" === t.getAttribute("data-premium-tutorial-persistent-coachmark-emoji-step")
                        )
                            return;
                        t = t.parentNode;
                    }
                    ("mousedown" === e.type &&
                        (0, c.vq)(e.target) &&
                        null != G.current &&
                        e.target.contains(G.current) &&
                        e.preventDefault(),
                        (0, V.v8)(void 0, void 0, "click_outside"));
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && t1._.dispatchToLastSubscribed(eo.jej.TEXTAREA_FOCUS);
                },
                [M, el, en, et],
            ),
            ep = i.useCallback(() => {
                (0, V.v8)();
            }, []),
            eg = i.useCallback(() => {
                (0, V.v8)(void 0, void 0, "escape");
            }, []);
        (i.useLayoutEffect(() => {
            function e() {
                z === eu.kx.GIF && (0, V.v8)();
            }
            return (
                $.addEventListener("mousedown", em),
                $.addEventListener("contextmenu", em),
                Z.subscribe(eo.jej.POPOUT_CLOSE, eg),
                t1._.subscribe(eo.jej.CLOSE_GIF_PICKER, e),
                () => {
                    ($.removeEventListener("mousedown", em),
                        $.removeEventListener("contextmenu", em),
                        Z.unsubscribe(eo.jej.POPOUT_CLOSE, eg),
                        t1._.unsubscribe(eo.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [z, eg, em, $, Z]),
            (0, m.tj)(F, { returnRef: t }),
            i.useEffect(() => {
                (0, V.Ri)("");
            }, []),
            i.useEffect(() => {
                ((!en && (0, h.ue)()) || (en && !el)) && (0, V.v8)(void 0, void 0, "modal");
            }, [el, en]),
            i.useEffect(() => {
                null != G.current &&
                    !W.current &&
                    (z === eu.kx.EMOJI
                        ? B?.current?.onPickerOpen != null && (B?.current?.onPickerOpen(), (W.current = !0))
                        : z === eu.kx.STICKER
                          ? B?.current?.onPickerOpen == null || X || (B?.current?.onPickerOpen(), (W.current = !0))
                          : (S.Ay.trackWithMetadata(eo.HAw.EXPRESSION_PICKER_OPENED, {
                                width: G.current.offsetWidth,
                                tab: z,
                                badged: !1,
                            }),
                            (W.current = !0)));
            }));
        let ex = i.useCallback(
                (e, t) => {
                    ((0, t2.Kh)(), R?.(e, "soundboard_picker", t));
                },
                [R],
            ),
            eS = P.soundmoji?.allowSending === !0 && null != R,
            eE = "left" === L ? "right" : "left",
            ey = null != D ? D : "left" === L ? t3.sj : t3.Jg,
            eA = ei
                ? (0, l.jsx)(t4, {
                      id: t5.g9,
                      "aria-controls": t5.ni,
                      "aria-selected": z === eu.kx.GIF,
                      isActive: z === eu.kx.GIF,
                      viewType: eu.kx.GIF,
                      children: ec.intl.string(ec.t["6gUTsS"]),
                  })
                : null,
            eC = er
                ? (0, l.jsx)(t4, {
                      id: e_.LD,
                      "aria-controls": e_.GX,
                      "aria-selected": z === eu.kx.STICKER,
                      isActive: z === eu.kx.STICKER,
                      autoFocus: !Q,
                      viewType: eu.kx.STICKER,
                      children: (0, l.jsx)("div", { className: t3.dG, children: ec.intl.string(ec.t.nf1s3u) }),
                  })
                : null,
            eI = (0, l.jsx)(t4, {
                id: t5.k1,
                "aria-controls": t5.Do,
                "aria-selected": z === eu.kx.EMOJI,
                isActive: z === eu.kx.EMOJI,
                viewType: eu.kx.EMOJI,
                children: ec.intl.string(ec.t.Xu3wE3),
            });
        return (0, l.jsx)(g.A, {
            section: eo.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(b.nE, {
                className: s()(t3.T8, ey),
                targetRef: n,
                position: w,
                align: L,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(t3.V6, { [t3.D0]: !es }),
                        ref: F,
                        role: "dialog",
                        "aria-label": ec.intl.string(ec.t.Utlwvi),
                        children: t
                            ? (0, l.jsxs)("div", {
                                  className: t3.jP,
                                  style: { width: null == K ? void 0 : K, [L]: 0 },
                                  ref: G,
                                  children: [
                                      (0, l.jsx)("div", { className: t3.Di, onMouseDown: H, style: { [eE]: -2 } }),
                                      (0, l.jsxs)("div", {
                                          className: s()(t3.FG, { [t3.$D]: eh }),
                                          children: [
                                              ef
                                                  ? (0, l.jsx)("nav", {
                                                        className: t3.C$,
                                                        children: (0, l.jsxs)("div", {
                                                            className: t3.CT,
                                                            role: "tablist",
                                                            "aria-label": ec.intl.string(ec.t["2j4Vgd"]),
                                                            children: [
                                                                eA,
                                                                eC,
                                                                eI,
                                                                Y &&
                                                                    eS &&
                                                                    (0, l.jsx)(t4, {
                                                                        id: t5.N6,
                                                                        "aria-controls": t5.AA,
                                                                        "aria-selected": z === eu.kx.SOUNDBOARD,
                                                                        isActive: z === eu.kx.SOUNDBOARD,
                                                                        viewType: eu.kx.SOUNDBOARD,
                                                                        children: ec.intl.string(ec.t.EHlAMc),
                                                                    }),
                                                            ],
                                                        }),
                                                    })
                                                  : null,
                                              z === eu.kx.STICKER && er
                                                  ? (0, l.jsx)(tY, {
                                                        isLoading: X,
                                                        channel: O,
                                                        containerWidth: K,
                                                        onSelectSticker: j,
                                                        closePopout: ep,
                                                        ref: (e) => {
                                                            B.current = e;
                                                        },
                                                    })
                                                  : null,
                                              z === eu.kx.GIF && ei
                                                  ? (0, l.jsx)(I.A, {
                                                        onSelectGIF: a,
                                                        hideFavorites: r,
                                                        persistSearch: !0,
                                                    })
                                                  : null,
                                              z === eu.kx.EMOJI || P.expressionPicker?.onlyEmojis === !0
                                                  ? (0, l.jsx)(E.default, {
                                                        hasTabWrapper: !0,
                                                        persistSearch: !0,
                                                        channel: O,
                                                        containerWidth: K,
                                                        emojiSize: null != K && K < t6 ? t5.as.MEDIUM : t5.as.LARGE,
                                                        pickerIntention: ea,
                                                        showAddEmojiButton: null == O || null != O.guild_id,
                                                        closePopout: ep,
                                                        onSelectEmoji: f,
                                                        ref: (e) => {
                                                            B.current = e;
                                                        },
                                                        isViewingEmojiPacks: eh,
                                                        onViewEmojiPacksChange: ed ? V.ke : void 0,
                                                    })
                                                  : null,
                                              z === eu.kx.SOUNDBOARD
                                                  ? (0, l.jsx)("div", {
                                                        className: t3.z,
                                                        children: (0, l.jsx)(T.A, {
                                                            guildId: O.guild_id,
                                                            channel: O,
                                                            containerWidth: K,
                                                            onClose: ep,
                                                            onSelect: ex,
                                                            analyticsSource: "expression-picker",
                                                            renderHeader: (e) =>
                                                                (0, l.jsx)("div", { className: t3.BG, children: e }),
                                                            inExpressionPicker: !0,
                                                            shouldValidateSelectedSound: !0,
                                                        }),
                                                    })
                                                  : null,
                                          ],
                                      }),
                                  ],
                              })
                            : null,
                    });
                },
            }),
        });
    });
var t9 = n(830314),
    ne = n(623646),
    nt = n(497685),
    nn = n(336807),
    nl = n(73153),
    ni = n(954040),
    nr = n(165862),
    ns = n(477782),
    na = n(460905),
    no = n(408278),
    nu = n(663341),
    nc = n(121681),
    nd = n(492494),
    nh = n(576705),
    nf = n(802455);
function nm(e, t) {
    (G.default.track(eo.HAw.OPEN_MODAL, { type: eo.JJy.CREATE_STICKER_MODAL, location: t }),
        (0, h.mM)(async () => {
            let { default: t } = await Promise.all([
                n.e(564787),
                n.e(646103),
                n.e(207998),
                n.e(699733),
                n.e(689827),
                n.e(268582),
                n.e(480436),
                n.e(848625),
                n.e(883952),
                n.e(508263),
                n.e(66580),
                n.e(50342),
                n.e(420643),
                n.e(602406),
                n.e(429143),
            ]).then(n.bind(n, 445002));
            return (n) => (0, l.jsx)(t, { guildId: e, ...n });
        }));
}
var np = n(299194),
    ng = n(54939);
function nx(e) {
    let { channel: t, guildId: n, closePopout: r } = e,
        s = i.useRef(null),
        { location: a } = (0, L.p)(),
        { openFilePicker: o, loading: u, isOverlay: c, fileInput: h } = (0, nf.a)({ channel: t, closePopout: r }),
        f = (0, d.bG)([er.A, nc.Ay], () =>
            (function (e, t, n) {
                let l = t.getGuild(e);
                if (null == l) return !0;
                let i = n.getGuildEmoji(e).filter((t) => !t.managed && !(0, nd.Eg)(t, e)),
                    r = i.filter((e) => e.animated).length,
                    s = (0, e$.sN)(l);
                return i.length - r < s || r < s;
            })(n, er.A, nc.Ay),
        ),
        m = (0, d.bG)([er.A, _.A], () => {
            var e, t;
            let l;
            return (
                (e = er.A),
                (t = _.A),
                null == (l = e.getGuild(n)) || t.getStickersByGuildId(n).length < (0, e$.aG)(l.premiumTier, l)
            );
        }),
        p = ec.intl.string(np.default.PwbnCt),
        g = (0, V.RQ)((e) => e.activeView),
        x = i.useCallback(() => {
            S.Ay.trackWithMetadata(eo.HAw.EXPRESSION_PICKER_ADD_MENU_OPENED, { location: a, tab: g, num_options: 2 });
        }, [a, g]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ni.Y, {
                targetElementRef: s,
                position: "bottom",
                align: "right",
                onRequestOpen: x,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (0, l.jsx)(nr.W, {
                        navId: "expression-picker-add",
                        onClose: t,
                        onSelect: void 0,
                        "aria-label": ec.intl.string(ec.t.OYkgVk),
                        children: (0, l.jsxs)(ns.rX, {
                            children: [
                                (0, l.jsx)(ns.Dr, {
                                    id: "add-emoji",
                                    label: ec.intl.string(ec.t.iMJO37),
                                    iconLeft: na.ReactionIcon,
                                    leadingAccessory: { type: "icon", icon: na.ReactionIcon },
                                    subtext: c ? ec.intl.string(ec.t.RMbedC) : f ? void 0 : p,
                                    disabled: u || c || !f,
                                    action: () => {
                                        (t(), o("add_menu"));
                                    },
                                }),
                                (0, l.jsx)(ns.Dr, {
                                    id: "add-sticker",
                                    label: ec.intl.string(ec.t["+nEuqr"]),
                                    iconLeft: ee.StickerIcon,
                                    leadingAccessory: { type: "icon", icon: ee.StickerIcon },
                                    subtext: m ? void 0 : p,
                                    disabled: !m,
                                    action: () => {
                                        (t(), nm(n, a));
                                    },
                                }),
                            ],
                        }),
                    });
                },
                children: (e, t) => {
                    let { isShown: n } = t;
                    return (0, l.jsx)("div", {
                        ref: s,
                        className: ng.FW,
                        children: (0, l.jsx)(J.m, {
                            text: ec.intl.string(ec.t.OYkgVk),
                            position: "top",
                            shouldShow: !n,
                            ariaHidden: !0,
                            children: (0, l.jsx)(no.K, {
                                ...e,
                                icon: nu.PlusLargeIcon,
                                variant: "icon-only",
                                size: "sm",
                                "aria-label": ec.intl.string(ec.t.OYkgVk),
                                "aria-haspopup": "menu",
                            }),
                        }),
                    });
                },
            }),
            h,
        ],
    });
}
function nS(e) {
    let { channel: t, canAddStickers: n, closePopout: i } = e,
        r = t.guild_id,
        s = (0, d.bG)([er.A, nh.A], () => n && null != r && (0, eQ.ie)(er.A.getGuild(r), nh.A).canCreateExpressions);
    return null != r && s
        ? (0, l.jsx)(nx, { channel: t, guildId: r, closePopout: i })
        : (0, l.jsx)(nf.A, { channel: t, closePopout: i });
}
var nE = n(728655),
    ny = n(418205),
    nA = n(580055),
    nC = n(646514),
    nI = n(996566),
    nb = n(884037),
    nN = n(821102),
    nv = n(463180),
    nT = n(710790);
n(321073);
var nk = n(516521),
    n_ = n(555704),
    nj = n(477155),
    nR = n(238399),
    nO = n(25277),
    nP = n(327143),
    nw = n(283047);
let nL = {},
    nD = new nw.A({ computeBonus: () => 100, lookupKey: (e) => nL[e], afterCompute: () => {}, numFrequentlyItems: 6 });
class nM extends d.Ay.PersistedStore {
    static displayName = "FrequentGIFStore";
    static persistKey = "FrequentGIFStore";
    initialize(e) {
        null != e && ((nL = { ...e.gifs }), nD.overwriteHistory(e.usageHistory));
    }
    getState() {
        return { usageHistory: nD.usageHistory, gifs: nL };
    }
    getFrequentGIFs() {
        return nD.frequently;
    }
}
let nU = new nM(nl.h, {
    GIF_PICKER_GIF_USED: function (e) {
        let { gif: t } = e;
        ((nL = { ...nL, [t.url]: t }),
            nD.track(t.url),
            (function () {
                let e = Object.keys(nD.usageHistory);
                if (!(e.length <= 60)) {
                    for (let [t] of e
                        .map((e) => [e, nD.getEntry(e)?.frecency ?? 0])
                        .sort((e, t) => {
                            let [, n] = e,
                                [, l] = t;
                            return l - n;
                        })
                        .slice(60))
                        (delete nD.usageHistory[t], delete nL[t]);
                    nD.markDirty();
                }
            })());
    },
});
var nV = n(546117),
    nF = n(360627),
    nW = n(182694),
    nB = n(740527),
    nG = n(620632),
    nK = n(773669);
let nH = { status: "loading" },
    nz = { status: "failed" },
    nq = null,
    nQ = null;
function n$(e) {
    return e.replace(/^https?:/, "");
}
function nZ(e) {
    return null == nq || nq.locale !== e || (null != nq.expiresAt && nq.expiresAt <= Date.now()) ? null : nq.state;
}
var nX = n(524177),
    nY = n(358726);
let nJ = (0, K.xI)(nC.A.space.PX_40),
    n0 = (0, K.xI)(nC.A.space.PX_16),
    n1 = (0, K.xI)(nC.A.space.PX_8),
    n2 = (0, K.xI)(nC.A.space.PX_8),
    n5 = (0, K.xI)(nC.A.space.PX_64),
    n8 = n5 + 2 * (n2 + 1) + 2 * n1,
    n3 = { top: 0, bottom: n8, left: n0, right: n0 },
    n6 = { ...n3, bottom: n1 },
    n4 = ":skeleton:",
    n7 = "gif-favorites",
    n9 = "gif-frequent";
function le(e, t) {
    return `${e.id}:${(0, nB.se)(t)}`;
}
function lt(e) {
    let { children: t } = e,
        n = i.useRef(null),
        [r, a] = i.useState({ start: !1, end: !1 }),
        o = i.useCallback(() => n.current?.getScrollerNode() ?? null, []),
        u = i.useCallback(() => {
            let e = o();
            if (null == e) return;
            let t = Math.abs(e.scrollLeft),
                n = t > 0,
                l = t + e.clientWidth < e.scrollWidth - 1;
            a((e) => (e.start === n && e.end === l ? e : { start: n, end: l }));
        }, [o]),
        c = i.useCallback(
            (e) => {
                let t = o();
                if (null == t || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
                let n = "rtl" === getComputedStyle(t).direction ? -1 : 1;
                t.scrollLeft += n * e.deltaY;
            },
            [o],
        );
    return (
        i.useLayoutEffect(() => {
            let e = o();
            if (null == e) return;
            let t = new ResizeObserver(u);
            return (t.observe(e), () => t.disconnect());
        }, [o, u]),
        (0, l.jsx)("div", {
            className: s()(nY.BA, { [nY.tS]: r.start, [nY.Yp]: r.end }),
            onWheel: c,
            children: (0, l.jsx)(nk.zC, {
                ref: n,
                orientation: "horizontal",
                className: nY.Te,
                onScroll: u,
                children: t,
            }),
        })
    );
}
let ln = i.memo(function (e) {
    let { category: t, isSelected: n, imagePool: r, videoPool: a, onSelect: o } = e,
        u = i.useCallback(() => o(t.name), [o, t.name]),
        c = i.useCallback(
            () =>
                (0, l.jsx)("div", {
                    className: nY.Jm,
                    children: (0, l.jsx)(eb.E, {
                        variant: "body-sm/semibold",
                        color: "text-overlay-light",
                        lineClamp: 1,
                        children: t.name,
                    }),
                }),
            [t.name],
        );
    return (0, l.jsx)("div", {
        className: s()(nY.z9, { [nY.Q3]: n }),
        children: (0, l.jsx)(nb.uG, {
            item: t,
            index: 0,
            format: t.format,
            src: t.src,
            coords: { position: "absolute", top: 0, left: 0, width: 112, height: n5 },
            onClick: u,
            renderExtras: c,
            focused: !1,
            selected: n,
            tabIndex: 0,
            "aria-pressed": n,
            imagePool: r,
            videoPool: a,
            "aria-label": t.name,
        }),
    });
});
function ll(e) {
    var t, n;
    let r,
        a,
        o,
        {
            hideFavorites: u = !1,
            favorites: c,
            onSelectGIF: h,
            selectedCategory: f,
            onSelectCategory: m,
            onCloseCategory: g,
            categoryContent: x,
            analyticsLocation: S,
        } = e,
        E = i.useRef(null),
        y = i.useRef(null),
        { imagePool: A, videoPool: C } = (0, nb.d5)(),
        I = (function (e) {
            let t = (0, d.bG)([nK.default], () => nK.default.locale),
                [n, l] = i.useState(() => new Map());
            return (
                i.useEffect(() => {
                    if (null != nZ(t)) return;
                    let n = !0;
                    return (
                        !(async function () {
                            let i = await (async function (e, t) {
                                (null == nQ || nQ.locale !== e) &&
                                    (nQ = {
                                        locale: e,
                                        promise: (async function (e, t) {
                                            let n = Date.now(),
                                                l = nN.A.getSelectedFormatType();
                                            (0, nt.Qh)(eo.dD.TRENDING_GIFS, t);
                                            try {
                                                let { body: i } = await nG.Bo.get({
                                                        url: eo.Rsh.GIFS_TRENDING_GIFS,
                                                        query: { media_format: nN.A.getSelectedFormat(), locale: e },
                                                        rejectWithError: !0,
                                                    }),
                                                    r = i.map((e) => {
                                                        let {
                                                            width: t,
                                                            height: n,
                                                            src: i,
                                                            gif_src: r,
                                                            url: s,
                                                            id: a,
                                                        } = e;
                                                        return {
                                                            width: t,
                                                            height: n,
                                                            src: n$(i),
                                                            gifSrc: n$(r),
                                                            url: s,
                                                            id: a,
                                                            format: l,
                                                        };
                                                    });
                                                return (
                                                    (0, nt.H9)(r, eo.dD.TRENDING_GIFS, {
                                                        startTime: n,
                                                        limit: null,
                                                        location: t,
                                                    }),
                                                    { status: "loaded", items: r }
                                                );
                                            } catch {
                                                return nz;
                                            }
                                        })(e, t),
                                    });
                                let n = nQ;
                                try {
                                    let t = await n.promise;
                                    return (
                                        (nq = {
                                            locale: e,
                                            state: t,
                                            expiresAt: "failed" === t.status ? Date.now() + 3e4 : null,
                                        }),
                                        t
                                    );
                                } finally {
                                    nQ === n && (nQ = null);
                                }
                            })(t, e);
                            n && l((e) => new Map(e).set(t, i));
                        })(),
                        () => {
                            n = !1;
                        }
                    );
                }, [t, e]),
                nZ(t) ?? n.get(t) ?? nH
            );
        })(S),
        b = (0, d.bG)([nN.A], () => nN.A.getTrendingCategories());
    i.useEffect(() => {
        0 === b.length && (0, nt.k8)();
    }, [b.length]);
    let { collapsedSections: N, setCollapsedSections: v } =
        ((r = (0, d.bG)([tJ.Ay], () => tJ.Ay.gifPickerCollapsedSections)),
        {
            collapsedSections: i.useMemo(() => new Set(r), [r]),
            setCollapsedSections: i.useCallback((e) => {
                p.Ay.updatedUnsyncedSettings({ gifPickerCollapsedSections: [...e] });
            }, []),
        });
    ((t = !u && !N.has(n7)),
        (a = i.useRef(!1)),
        i.useEffect(() => {
            !a.current &&
                t &&
                0 !== c.length &&
                ((a.current = !0),
                (0, nt.Qh)(eo.dD.FAVORITES, S),
                (0, nt.H9)(c, eo.dD.FAVORITES, { limit: null, location: S }));
        }, [c, t, S]));
    let [T, k] = i.useState(null),
        _ = (0, d.bG)([nU], () => nU.getFrequentGIFs()),
        j = i.useMemo(() => {
            let e = [];
            return (
                !u &&
                    c.length > 0 &&
                    e.push({
                        id: n7,
                        isCollapsible: !0,
                        name: ec.intl.string(ec.t.y3LQCG),
                        icon: (0, l.jsx)(X.StarIcon, { size: "xs", color: "currentColor" }),
                        resultType: eo.dD.FAVORITES,
                        items: c,
                        isLoading: !1,
                    }),
                _.length > 0 &&
                    e.push({
                        id: n9,
                        isCollapsible: !0,
                        name: ec.intl.string(ec.t["+cGVV6"]),
                        icon: (0, l.jsx)(Y.ClockIcon, { size: "xs", color: "currentColor" }),
                        resultType: eo.dD.FREQUENTLY_USED,
                        items: _,
                        isLoading: !1,
                    }),
                "failed" !== I.status &&
                    e.push({
                        id: "gif-trending",
                        isCollapsible: !1,
                        name: ec.intl.string(ec.t.H6zNFz),
                        icon: (0, l.jsx)(n_.AnalyticsIcon, { size: "xs", color: "currentColor" }),
                        resultType: eo.dD.TRENDING_GIFS,
                        items: "loaded" === I.status ? I.items : [],
                        isLoading: "loading" === I.status,
                    }),
                e
            );
        }, [u, c, _, I]);
    ((n = null == f && j[0]?.isLoading === !1),
        i.useEffect(() => {
            if (!n) return;
            let e = 0,
                t = requestAnimationFrame(function n() {
                    y.current?.focusFirst() === !0 || e >= 10 || ((e += 1), (t = requestAnimationFrame(n)));
                });
            return () => cancelAnimationFrame(t);
        }, [y, n]));
    let R = i.useCallback((e) => e.isCollapsible && N.has(e.id), [N]),
        O =
            ((o = i.useRef(null)),
            i.useLayoutEffect(() => {
                function e() {
                    return E.current?.getScrollerNode() ?? null;
                }
                o.current = {
                    getScrollerNode: e,
                    getListDimensions: () => {
                        let t = e();
                        return { height: t?.clientHeight ?? 0, totalHeight: t?.scrollHeight ?? 0 };
                    },
                    scrollToSync: (t) => {
                        let n = e();
                        null != n && (n.scrollTop = t);
                    },
                    getSectionDescriptors: () => {
                        let t = [];
                        for (let n of e()?.querySelectorAll(`[${nW.uQ}]`) ?? [])
                            t[Number(n.getAttribute(nW.uQ))] = { offset: { top: n.offsetTop } };
                        return t;
                    },
                };
            }, [E]),
            o),
        {
            toggleSection: P,
            isHeaderCollapsed: w,
            getSectionClassName: L,
            getPreview: D,
        } = (0, nW.Ay)({ listRef: O, collapsedSections: N, setCollapsedSections: v }),
        M = i.useCallback(
            (e) => {
                let t = j[e];
                return { [nW.uQ]: e, className: null != t ? L(t.id) : void 0 };
            },
            [j, L],
        ),
        U = i.useMemo(() => j.map((e) => (R(e) ? 0 : e.isLoading ? nB.WZ.length : e.items.length)), [j, R]),
        V = i.useMemo(() => b.filter((e) => e.type === eo.dD.TRENDING_CATEGORY), [b]),
        F = V.length > 0,
        W = i.useCallback(
            (e, t) => {
                let n = j[e];
                if (null == n) return null;
                if (n.isLoading) return `${n.id}${n4}${t}`;
                let l = n.items[t];
                return null == l ? null : le(n, l);
            },
            [j],
        ),
        B = i.useCallback(
            (e, t, n) => {
                let l = j[e];
                if (null == l) return 0;
                if (l.isLoading) return nB.WZ[t % nB.WZ.length];
                let i = l.items[t];
                return null == i || i.width <= 0 ? n : Math.round((n * i.height) / i.width);
            },
            [j],
        ),
        G = i.useCallback(
            (e, t, n, l) => {
                (h(t, l),
                    (0, nt.g4)({
                        type: e.resultType,
                        index: n,
                        offset: 0,
                        limit: null,
                        results: e.items.length,
                        totalResults: e.items.length,
                        query: "",
                        gifId: t.id,
                        location: S,
                    }));
            },
            [h, S],
        ),
        K = i.useMemo(() => new Map(j.map((e) => [e.id, (t, n, l) => G(e, t, n, l)])), [j, G]),
        H = i.useCallback(
            (e, t, n, i) => {
                let r = j[e];
                if (null == r) return null;
                if (r.isLoading) return (0, l.jsx)(nB.ow, { style: n }, i);
                let s = r.items[t];
                return null == s
                    ? null
                    : (0, l.jsx)(
                          nb.uG,
                          {
                              item: s,
                              index: t,
                              format: s.format,
                              src: s.src,
                              coords: n,
                              onClick: K.get(r.id),
                              onContextMenu: nB.TB,
                              renderExtras: nB.Sb,
                              focused: i === T,
                              imagePool: A,
                              videoPool: C,
                              "aria-label": (0, nb.$A)(s.src, t),
                          },
                          i,
                      );
            },
            [j, K, T, A, C],
        ),
        z = i.useMemo(
            () =>
                new Map(
                    j.map((e, t) => [
                        e.id,
                        (n) => {
                            let l = P(e.id, t);
                            (0, nF.sj)({
                                location: S,
                                tab: eu.kx.GIF,
                                collapsed: !l,
                                section: (function (e) {
                                    switch (e) {
                                        case n7:
                                            return "gif_favorites";
                                        case n9:
                                            return "gif_frequent";
                                        default:
                                            return "gif_trending";
                                    }
                                })(e.id),
                                sectionIndex: t,
                                source: (0, nF.zs)(n),
                                numExpressions: e.items.length,
                            });
                        },
                    ]),
                ),
            [j, P, S],
        ),
        q = i.useCallback(
            (e, t, n) => {
                let i = j[e];
                if (null == i) return null;
                let r = D(i.id);
                return (0, l.jsx)(
                    nV.Ay,
                    {
                        className: s()(nY.wx, nY.gr, nX.ln),
                        style: R(i) ? { ...t, position: "relative" } : t,
                        icon: i.icon,
                        isCollapsed: i.isCollapsible ? w(i.id) : void 0,
                        onClick: i.isCollapsible ? z.get(i.id) : void 0,
                        isPreviewShown: i.isCollapsible && r.isVisible,
                        collapsedPreview: i.isCollapsible
                            ? (0, l.jsx)(nB.JB, { items: i.items, className: r.className })
                            : void 0,
                        children: i.name,
                    },
                    n,
                );
            },
            [j, w, R, D, z],
        ),
        Q = i.useCallback(() => nJ - nB.j$, []),
        $ = i.useCallback(() => E.current?.getItemGrid() ?? [], []),
        Z = i.useRef(null),
        J = i.useCallback(() => {
            let e = E.current?.getCoordsMap() ?? {};
            if (Z.current?.source === e) return Z.current.absolute;
            let t = {};
            return (
                j.forEach((n, l) => {
                    let i = e[`__section__${l}`]?.top ?? 0;
                    for (let [l, r] of Object.entries(e))
                        null != r && l.startsWith(`${n.id}:`) && !l.includes(n4) && (t[l] = { ...r, top: r.top + i });
                }),
                (Z.current = { source: e, absolute: t }),
                t
            );
        }, [j]),
        ee = i.useCallback(
            (e, t) => {
                let n = J()[e];
                (null != n &&
                    t?.isInitial !== !0 &&
                    E.current?.scrollIntoViewRect({ start: n.top - nJ - 10, end: n.top + n.height + 10 }),
                    k(e));
            },
            [J],
        ),
        et = i.useCallback(
            (e, t) => {
                for (let n of j) {
                    let l = n.items.findIndex((t) => le(n, t) === e);
                    if (-1 !== l) return void G(n, n.items[l], l, t);
                }
            },
            [j, G],
        ),
        en = i.useCallback(
            (e) => {
                e === f ? g() : m(e);
            },
            [f, m, g],
        );
    return (0, l.jsxs)("div", {
        className: s()(nY.DY, { [nY.HE]: F }),
        children: [
            null != x
                ? (0, l.jsxs)("div", {
                      className: nY.Yq,
                      children: [
                          (0, l.jsx)(nV.Ay, {
                              className: s()(nY.wx, nY.Km),
                              icon: (0, l.jsx)(nj.ArrowSmallLeftIcon, { size: "xs", color: "currentColor" }),
                              "aria-label": `${ec.intl.string(ec.t["13/7kX"])}, ${f}`,
                              onClick: g,
                              children: f,
                          }),
                          x,
                      ],
                  })
                : (0, l.jsx)(nO.A, {
                      ref: y,
                      getItemGrid: $,
                      getCoordsMap: J,
                      onFocus: ee,
                      onSelect: et,
                      children: (0, l.jsx)(nP.A, {
                          desiredItemWidth: 200,
                          maxColumns: 8,
                          children: (e) =>
                              (0, l.jsx)(nR.f, {
                                  ref: E,
                                  className: nY.p_,
                                  sections: U,
                                  columns: e,
                                  itemGutter: nB.j$,
                                  padding: F ? n3 : n6,
                                  getItemKey: W,
                                  getItemHeight: B,
                                  getSectionHeight: Q,
                                  renderSection: q,
                                  getSectionProps: M,
                                  renderItem: H,
                                  chunkSize: 128,
                              }),
                      }),
                  }),
            F
                ? (0, l.jsx)("div", {
                      className: nY.Ec,
                      "data-gif-category-strip": !0,
                      children: (0, l.jsx)(lt, {
                          children: V.map((e) =>
                              (0, l.jsx)(
                                  ln,
                                  { category: e, isSelected: e.name === f, imagePool: A, videoPool: C, onSelect: en },
                                  e.name,
                              ),
                          ),
                      }),
                  })
                : null,
        ],
    });
}
function li(e) {
    let { query: t, placeholder: n, isShowingSearchResults: i, onChange: r, onClear: s, onKeyDown: a, ref: o } = e,
        u = (0, nv.vm)();
    return (0, l.jsx)(tw.I, {
        query: t,
        onChange: r,
        onClear: s,
        onKeyDown: a,
        placeholder: n,
        "aria-label": n,
        ref: o,
        autoFocus: !0,
        inputProps: {
            role: "combobox",
            "aria-haspopup": "listbox",
            "aria-expanded": i,
            "aria-controls": i ? (u.controlsId ?? void 0) : void 0,
            "aria-activedescendant": i ? (u.id ?? void 0) : void 0,
        },
    });
}
var lr = n(650583),
    ls = n(343592);
let la = (0, K.xI)(nC.A.space.PX_16),
    lo = { top: (0, K.xI)(nC.A.space.PX_40), right: la, bottom: n8, left: la };
function lu(e) {
    return e.stopPropagation();
}
let lc = { kind: "front" },
    ld = { kind: "search" };
class lh extends i.PureComponent {
    state = { view: lc };
    componentDidMount() {
        ((0, nT.X)({ trackOpened: !0 }),
            document.addEventListener("keydown", this.backToFrontPage),
            this.focusSearchBar(),
            "" !== this.props.query &&
                (nN.A.getResultQuery() === this.props.query
                    ? this.setState({ view: ld })
                    : this.search(this.props.query, eo.dD.SEARCH)));
    }
    componentDidUpdate(e) {
        let { view: t } = this.state;
        ("" === e.query && "" !== this.props.query && "front" === t.kind && this.search(this.props.query, eo.dD.SEARCH),
            "" !== e.query && "" === this.props.query && "search" === t.kind && this.setState({ view: lc }));
    }
    componentWillUnmount() {
        document.removeEventListener("keydown", this.backToFrontPage);
    }
    search(e, t, n) {
        (nt.$P(e, t, n, void 0, this.props.analyticsLocation), this.setState({ view: "" === e ? lc : ld }));
    }
    handleSelectGIF = (e, t) => {
        document.activeElement?.closest("[data-gif-category-strip]") != null
            ? document.activeElement?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }))
            : this.props.onSelectGIF(e, t);
    };
    backToFrontPage = (e) => {
        e.key !== lr.dh.ESCAPE ||
            "front" === this.state.view.kind ||
            e.defaultPrevented ||
            (0, h.ue)() ||
            t0.A.isOpen() ||
            (e.stopPropagation(), e.preventDefault(), this.handleClearQuery());
    };
    focusSearchBar() {
        this.props.searchBarRef.current?.focus();
    }
    handleChangeQuery = (e) => {
        ((0, V.Ri)(e), this.search(e, eo.dD.SEARCH));
    };
    handleSearchBarKeyDown = (e) => {
        "search" === this.state.view.kind && this.props.searchResultsRef.current?.handleKeyDown(e);
    };
    handleSelectSuggestion = (e) => {
        ((0, V.Ri)(""), nt.Se(), this.search(e, eo.dD.SEARCH_SUGGESTION, !0));
    };
    handleClearQuery = () => {
        ((0, V.Ri)(""), nt.Se(), this.setState({ view: lc }, () => this.focusSearchBar()));
    };
    handleSelectCategory = (e) => {
        (nt.Se(),
            nt.$P(e, eo.dD.TRENDING_CATEGORY, !0, void 0, this.props.analyticsLocation),
            this.setState({ view: { kind: "category", name: e } }, () => this.focusSearchBar()));
    };
    handleCloseCategory = () => {
        (nt.Se(), this.setState({ view: lc }, () => this.focusSearchBar()));
    };
    renderHeader() {
        let { view: e } = this.state,
            t = this.props.defaultSearchPlaceholder;
        return (0, l.jsx)("div", {
            className: ls.wx,
            children: (0, l.jsx)("div", {
                className: ls.ON,
                children: (0, l.jsx)(li, {
                    query: "category" === e.kind ? "" : this.props.query,
                    onChange: this.handleChangeQuery,
                    onClear: this.handleClearQuery,
                    onKeyDown: this.handleSearchBarKeyDown,
                    placeholder: t,
                    isShowingSearchResults: "search" === e.kind,
                    ref: this.props.searchBarRef,
                }),
            }),
        });
    }
    renderResults(e, t, n) {
        let { resultItems: i, resultQuery: r, suggestions: s } = this.props;
        return (0, l.jsx)(nb.Ay, {
            className: ls.Xv,
            padding: n,
            itemGutter: nB.j$,
            data: i,
            onSelectGIF: this.handleSelectGIF,
            resultType: e,
            resultQuery: r,
            query: t,
            searchOffset: 0,
            searchLimit: null,
            searchTotalResults: i.length,
            suggestions: s,
            onSelectSuggestion: this.handleSelectSuggestion,
            analyticsLocation: this.props.analyticsLocation,
            onContextMenu: nB.TB,
        });
    }
    renderContent() {
        let { hideFavorites: e, favorites: t, searchConfig: n } = this.props,
            { view: i } = this.state;
        return "search" === i.kind
            ? (0, l.jsx)(nv.Ay, {
                  ref: this.props.searchResultsRef,
                  channel: this.props.channel,
                  pickerIntention: t8.EmojiIntention.CHAT,
                  config: n,
                  primaryType: "gif",
                  hasRail: !0,
                  analyticsLocation: this.props.analyticsLocation,
                  closePopout: this.props.closePopout,
              })
            : (0, l.jsx)(ll, {
                  hideFavorites: e,
                  favorites: t,
                  onSelectGIF: this.handleSelectGIF,
                  selectedCategory: "category" === i.kind ? i.name : null,
                  onSelectCategory: this.handleSelectCategory,
                  onCloseCategory: this.handleCloseCategory,
                  analyticsLocation: this.props.analyticsLocation,
                  categoryContent:
                      "category" === i.kind ? this.renderResults(eo.dD.TRENDING_CATEGORY, i.name, lo) : null,
              });
    }
    render() {
        return (0, l.jsxs)("div", {
            id: t5.ni,
            role: "tabpanel",
            "aria-labelledby": t5.g9,
            className: ls.iE,
            onClick: lu,
            ref: this.props.forwardedRef,
            children: [
                this.renderHeader(),
                (0, l.jsx)("div", {
                    className: s()(ls.Qs, { [ls.eF]: "search" === this.state.view.kind }),
                    children: this.renderContent(),
                }),
            ],
        });
    }
}
function lf(e) {
    let { ref: t, ...n } = e,
        { location: r } = (0, L.p)(),
        s = i.useRef(null),
        {
            resultQuery: a,
            resultItems: o,
            suggestions: u,
        } = (0, d.cf)([nN.A], () => ({
            resultQuery: nN.A.getResultQuery(),
            resultItems: nN.A.getResultItems(),
            suggestions: nN.A.getSuggestions(),
        })),
        c = (0, V.RQ)((e) => e.searchQuery),
        h = (0, nI.IE)(),
        f = i.useRef(null);
    return (0, l.jsx)(lh, {
        ...n,
        forwardedRef: t,
        query: c,
        resultQuery: a,
        resultItems: o,
        suggestions: u,
        favorites: h,
        searchBarRef: f,
        analyticsLocation: r,
        searchResultsRef: s,
    });
}
var lm = n(421302),
    lp = n(931959),
    lg = n(974504),
    lx = n(225076),
    lS = n(126136),
    lE = n(595631),
    ly = n(773506),
    lA = n(837381),
    lC = n(775602),
    lI = n(531685),
    lb = n(400041),
    lN = n(950979),
    lv = n(515293),
    lT = n(972802),
    lk = n(672868);
let l_ = "sticker-picker-category-",
    { itemIdForIndex: lj } = (0, el.J)(l_);
function lR(e) {
    return e?.type === q.Z2.GUILD || e?.type === q.Z2.EMPTY_GUILD_UPSELL;
}
function lO(e, t) {
    let n = e[t + 1];
    return null != n && lR(e[t]) && !lR(n);
}
let lP = [];
function lw(e) {
    return e.id;
}
function lL(e) {
    let { category: t, categoryIndex: n, categories: r, activeIndex: a, shouldAnimate: o, onClick: u } = e,
        c = (0, L.p)(),
        d = (0, V.RQ)((e) => "" !== e.searchQuery),
        h = (0, lA.rm)(lj(n)),
        f = (0, k.Gc)(),
        m = (0, lv.S5)(t.type === q.Z2.FAVORITE ? f : lP, lw),
        [p, g] = i.useState(!1);
    null == m || p || g(!0);
    let x = a === n,
        S = !d && x,
        E = t.type === q.Z2.GUILD || t.type === q.Z2.EMPTY_GUILD_UPSELL ? er.A.getGuild(t.id) : null,
        y = t.type === q.Z2.PACK ? _.A.getStickerPack(t.id) : null,
        A = t.type === q.Z2.FAVORITE || t.type === q.Z2.RECENT;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsxs)(lN.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case q.Z2.FAVORITE:
                            return ec.intl.string(ec.t.y3LQCG);
                        case q.Z2.RECENT:
                            return ec.intl.string(ec.t.RxAmVC);
                        case q.Z2.GUILD:
                        case q.Z2.EMPTY_GUILD_UPSELL:
                            return er.A.getGuild(e.id)?.name ?? "";
                        case q.Z2.PACK:
                            return _.A.getStickerPack(e.id)?.name ?? "";
                        default:
                            return "";
                    }
                })(t),
                isSelected: S,
                isGlyph: A,
                className: s()({ [lk.U]: null != y }),
                listItemProps: h,
                onClick: (e) => {
                    ((0, nF.t_)(e, {
                        location: c?.location,
                        tab: eu.kx.STICKER,
                        section: (0, nF.V$)(t.type),
                        categoryIndex: n,
                        numCategories: r.length,
                        guildId: E?.id ?? null,
                        stickerPackId: t.type === q.Z2.PACK ? t.id : null,
                    }),
                        u());
                },
                children: [
                    t.type === q.Z2.FAVORITE && null != m
                        ? (0, l.jsx)(
                              "div",
                              {
                                  className: s()(lT.iF, lT.gl),
                                  children: (0, l.jsx)(ea.A, { disableAnimation: !o, size: 24, sticker: m }),
                              },
                              `favorited-${m.id}`,
                          )
                        : t.type === q.Z2.FAVORITE
                          ? (0, l.jsx)(X.StarIcon, {
                                size: "custom",
                                color: "currentColor",
                                className: s()(lN.FB.categoryIcon, { [lT.Rx]: p }),
                                height: 20,
                                width: 20,
                            })
                          : null,
                    t.type === q.Z2.RECENT
                        ? (0, l.jsx)(Y.ClockIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: lN.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    null != E
                        ? (0, l.jsx)(lb.A, {
                              guild: E,
                              isSelected: x,
                              shouldAnimate: o,
                              isLocked: !0 === t.isNitroLocked,
                          })
                        : null,
                    null != y
                        ? (0, l.jsx)(ea.A, { disableAnimation: !x || d || !o, size: 40, sticker: (0, es.Id)(y) })
                        : null,
                ],
            }),
            lO(r, n) ? (0, l.jsx)(lN.iQ, {}) : null,
        ],
    });
}
let lD = (e) => {
    let { className: t, stickersListRef: n, stickersCategories: r } = e,
        a = i.useRef(null),
        o = U.bM.useStore((e) => e.activeCategoryIndex),
        u = (0, d.bG)([lC.Ay], () => lC.Ay.useReducedMotion),
        c = (0, d.bG)([lI.A], () => lI.A.isFocused()),
        h = !u && c,
        {
            firstPackIndex: f,
            firstPackOffsetTop: m,
            nonPackCategoryCount: p,
        } = i.useMemo(() => {
            let e = r.findIndex((e) => e.type === q.Z2.PACK),
                t = -1 === e ? r.length : e,
                n = 0;
            for (let e = 0; e < t; e++) n += 52 + 13 * !!lO(r, e);
            return { firstPackIndex: e, firstPackOffsetTop: n, nonPackCategoryCount: t };
        }, [r]),
        g = i.useCallback(() => m, [m]),
        x = i.useCallback((e) => lO(r, e), [r]),
        {
            railClassName: S,
            isShowingShortcut: E,
            updateScrollState: y,
            getScrollOffsetForIndex: A,
        } = (0, lN.gc)({
            categoryListRef: a,
            categoryCount: r.length,
            hasShortcut: -1 !== f && p >= 7,
            getShortcutTop: g,
            hasSeparatorAt: x,
        }),
        C = i.useCallback(
            (e, t, n) =>
                (0, l.jsx)(
                    lL,
                    { category: r[t], categoryIndex: t, categories: r, activeIndex: o, shouldAnimate: h, onClick: n },
                    r[t].id,
                ),
            [o, h, r],
        ),
        I = i.useCallback((e, t) => 52 + 13 * !!x(t), [x]);
    return (0, l.jsx)(el.A, {
        className: s()(t, S),
        categoryListRef: a,
        expressionsListRef: n,
        store: U.bM,
        listPadding: lN.yq,
        onScroll: y,
        renderCategoryListItem: C,
        rowCount: r.length,
        categories: r,
        categoryHeight: I,
        getScrollOffsetForIndex: A,
        navId: "sticker-picker-categories",
        itemIdPrefix: l_,
        children: (e) =>
            E
                ? (0, l.jsx)(lN.V$, {
                      icon: ee.StickerIcon,
                      label: ec.intl.string(np.default.eMPWlT),
                      onClick: () => {
                          (e(f), a.current?.scrollTo(m));
                      },
                  })
                : null,
    });
};
var lM = n(745421),
    lU = n(415078),
    lV = n(814174),
    lF = n(37925),
    lW = n(109365),
    lB = n(814750),
    lG = n(510366),
    lK = n(903326);
let lH = i.memo(function (e) {
    let {
            isDisplayingIndividualStickers: t = !1,
            preferAnimation: r = !0,
            getStickerItemProps: o,
            getStickerRowProps: u,
            gutterWidth: c,
            inspectedStickerPosition: d,
            isScrolling: h,
            isUsingKeyboardNavigation: m,
            onInspect: p,
            onSelect: g,
            rowIndex: x,
            stickerClassName: S,
            stickerDescriptors: E,
            stickerPadding: y,
            stickerSize: A,
            ownedStickerPacks: C,
            enlargeOnInteraction: I = !1,
            channel: b,
            currentUser: N,
            checkSendability: v = !0,
            isSectionNitroLocked: T = !1,
        } = e,
        { location: k } = (0, L.p)(),
        _ = A + 2 * y,
        j = i.useMemo(
            () => ({
                gridColumnGap: c,
                gridTemplateColumns: `repeat(auto-fill, ${_}px)`,
                height: _,
                paddingRight: t ? void 0 : _,
            }),
            [t, c, _],
        ),
        R = i.useMemo(() => ({ width: A, height: A, padding: y }), [y, A]),
        [O, P] = (0, tl.A)(null, 300);
    return (0, l.jsx)("div", {
        className: lK.nM,
        style: j,
        ...u?.(x),
        children: E.map((e) => {
            let u = e.visibleRowIndex === d?.rowIndex && e.columnIndex === d?.columnIndex,
                c = e.type === q.op.STICKER && I && u,
                E = (0, a.throttle)(() => {
                    h?.current === !0 || m?.current === !0 || (u && d?.source != null) || p?.(e);
                }, 250),
                { ref: y, tabIndex: _, onFocus: j, ...w } = o?.(e.columnIndex, x) ?? {};
            switch (e.type) {
                case q.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...w,
                            children: (0, l.jsxs)(f.D, {
                                "aria-label": e.name,
                                className: s()(lK.wP, S, { [lK.Kj]: u }),
                                innerRef: y,
                                tabIndex: _,
                                onFocus: j ?? E,
                                onMouseMove: E,
                                onClick: function () {
                                    e.type === q.op.CREATE_STICKER && nm(e.guild_id, k);
                                },
                                style: R,
                                children: [
                                    !I && (0, l.jsx)("div", { className: lK.fw }),
                                    (0, l.jsx)("div", {
                                        className: lK.P0,
                                        children: (0, l.jsx)(e8.PlusSmallIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: lK.Kk,
                                        }),
                                    }),
                                    (0, l.jsx)(eb.E, {
                                        color: "interactive-text-active",
                                        variant: "body-xs/normal",
                                        children: ec.intl.string(ec.t["+nEuqr"]),
                                    }),
                                ],
                            }),
                        },
                        e.guild_id,
                    );
                case q.op.STICKER: {
                    let a = (v ? (0, ew.W$)(e.sticker, N, b) : ew.Ux.SENDABLE) !== ew.Ux.SENDABLE && !T,
                        o = t && null != C && (0, es.FD)(e.sticker) && !C.has(e.sticker.pack_id);
                    return (0, i.createElement)(
                        "div",
                        { ...w, key: e.sticker.id },
                        (0, l.jsxs)(f.D, {
                            className: s()(lK.yI, lG._, S, { [lK.PV]: u, [lK.TV]: O === e.sticker.id, [lB.O]: a }),
                            innerRef: y,
                            tabIndex: _,
                            onFocus: j ?? E,
                            onMouseMove: E,
                            onClick: function (t) {
                                if (h?.current === !0 || m?.current === !0) return;
                                let n = t.altKey;
                                (n && e.type === q.op.STICKER && !(0, es.o1)(e.sticker.id) && P(e.sticker.id),
                                    g?.(e, n));
                            },
                            onContextMenu: function (e) {
                                (0, tn.L3)(e, async () => {
                                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                        n.bind(n, 233503),
                                    );
                                    return (t) => (0, l.jsx)(e, { ...t });
                                });
                            },
                            style: R,
                            "data-type": $.g.STICKER,
                            "data-id": e.sticker.id,
                            "data-name": e.sticker.name,
                            "data-format-type": e.sticker.format_type,
                            children: [
                                (0, l.jsx)(te.A, {
                                    children: a
                                        ? `${(0, ea.h)(e.sticker)}, ${ec.intl.string(np.default.q1D42l)}`
                                        : (0, ea.h)(e.sticker),
                                }),
                                (0, l.jsxs)("div", {
                                    "aria-hidden": !0,
                                    children: [
                                        !I && (0, l.jsx)("div", { className: lK.fw }),
                                        (0, l.jsx)(ea.A, {
                                            className: s()(lK.SI, {
                                                [lK.ot]:
                                                    I && !u && null != d && -1 !== d.rowIndex && -1 !== d.columnIndex,
                                                [lK.Q$]: c,
                                            }),
                                            disableAnimation: !u && !r,
                                            enlargeOnInteraction: I,
                                            isInteracting: u,
                                            maskAsset: u,
                                            sticker: e.sticker,
                                            size: A,
                                        }),
                                        o ? (0, l.jsx)(tr, { size: 20 }) : null,
                                    ],
                                }),
                                a ? (0, l.jsx)(lW.A, {}) : null,
                            ],
                        }),
                    );
                }
            }
        }),
    });
});
var lz = n(703305),
    lq = n(217608);
let lQ = (0, K.xI)(nC.A.space.PX_16),
    l$ = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    lZ = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    lX = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    lY = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    lJ = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    l0 = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    l1 = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    l2 = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    l5 = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    l8 = l1 + 2 + l5,
    l3 = l2 + 2 + l5,
    l6 = [lX, lJ, 72, 0],
    l4 = [lY, lJ, 72, 0],
    l7 = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    l9 = "sticker-search-nitro",
    ie = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function it(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: lq.yB,
        children: ie.map((e) =>
            (0, l.jsx)(
                f.D,
                {
                    className: lq.x_,
                    onClick: () => t(e),
                    children: (0, l.jsx)(eb.E, { variant: "body-sm/normal", color: "text-default", children: e }),
                },
                e,
            ),
        ),
    });
}
function il(e, t) {
    return null != t && 0 !== t.sendableWithPremium.length && e === +(t.sendable.length > 0);
}
function ii(e, t) {
    return null != t && 0 === e && t.sendable.length > 0 && t.sendableWithPremium.length > 0;
}
let ir = function (e) {
    let {
            collapsedStickersCategories: t,
            gridWidth: n,
            filteredStickers: r,
            getStickerItemProps: a,
            getStickerRowProps: o,
            gutterWidth: u,
            isUsingKeyboardNavigation: c,
            onSelectSticker: h,
            rowCount: f,
            rowCountBySection: m,
            stickersCategories: p,
            stickersGrid: g,
            channel: x,
            ref: S,
        } = e,
        E = i.useRef(!1),
        y = i.useRef(null),
        [A, C] = U.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], O.x),
        { analyticsLocations: I } = (0, M.Ay)(D.A.STICKER_PICKER),
        b = (0, V.RQ)((e) => e.searchQuery),
        N = (0, d.bG)([_.A], () => _.A.getPremiumPacks()),
        v = (0, d.bG)([B.default], () => B.default.getCurrentUser()),
        T = eB.Ay.canUseCustomStickersEverywhere(v),
        {
            renderRow: k,
            renderSection: j,
            renderSectionFooter: R,
            sectionFooterHeight: P,
            renderSectionHeader: w,
            sectionHeaderHeight: G,
        } = (function (e) {
            let {
                    collapsedStickersCategories: t,
                    gridWidth: n,
                    onSelectSticker: r,
                    getStickerItemProps: a,
                    getStickerRowProps: o,
                    gutterWidth: u,
                    inspectedStickerPosition: c,
                    isScrolling: d,
                    isUsingKeyboardNavigation: h,
                    stickersGrid: f,
                    stickersCategories: m,
                    filteredStickers: p,
                    ownedStickerPacks: g,
                    channel: x,
                    currentUser: S,
                    listRef: E,
                } = e,
                y = (0, L.p)(),
                { handleStickerInspect: A, handleSelect: C } = (function (e) {
                    let { onSelectSticker: t, channel: n, currentUser: l } = e,
                        r = (0, L.p)(),
                        s = (0, V.RQ)((e) => e.searchQuery);
                    return {
                        handleStickerInspect: i.useCallback((e) => {
                            let { visibleRowIndex: t, columnIndex: n, gridSectionIndex: l } = e;
                            (U.bM.setActiveCategoryIndex(l),
                                U.bM.setInspectedExpressionPosition(n, t, $.t.MOUSE_EVENT),
                                e.type === q.op.STICKER && U.bM.setSearchPlaceholder(e.sticker.name));
                        }, []),
                        handleSelect: i.useCallback(
                            (e, i) => {
                                if (e.type !== q.op.STICKER) return;
                                let { sticker: a } = e;
                                if (null == a) return;
                                let o = {
                                    ...r.location,
                                    object: "" === s ? eo.ZSU.STICKER_PICKER_VIEW_ALL : eo.ZSU.STICKER_SEARCH_VIEW_ALL,
                                };
                                (0, ew.W$)(a, l, n) !== ew.Ux.SENDABLE
                                    ? (0, to.F)({ descriptor: e, currentUser: l, channel: n, onSelect: t })
                                    : i
                                      ? (0, es.o1)(a.id)
                                          ? (0, eG.vr)(a.id)
                                          : ((0, z.Dt)({ sticker: a, location: { ...o, object: eo.ZSU.STICKER } }),
                                            (0, eG.uK)(a.id))
                                      : t(e);
                            },
                            [r.location, s, l, n, t],
                        ),
                    };
                })({ onSelectSticker: r, channel: x, currentUser: S }),
                [I, b] = i.useState(!1),
                N = i.useCallback((e) => {
                    W.tP.updateSetting(Array.from(e));
                }, []),
                v = i.useCallback(
                    (e) => {
                        let t = f[e],
                            i = t?.[0]?.gridSectionIndex,
                            r = null != i && (il(i, p) || (null == p && m[i]?.isNitroLocked === !0));
                        return null != t
                            ? (0, l.jsx)(
                                  lH,
                                  {
                                      getStickerItemProps: a,
                                      getStickerRowProps: o,
                                      gutterWidth: u,
                                      inspectedStickerPosition: c,
                                      isScrolling: d,
                                      isUsingKeyboardNavigation: h,
                                      onInspect: A,
                                      onSelect: C,
                                      rowIndex: e,
                                      stickerClassName: lq.yI,
                                      stickerDescriptors: t,
                                      stickerSize: n > l$ ? l1 : l2,
                                      stickerPadding: 1,
                                      preferAnimation: n <= lZ,
                                      ownedStickerPacks: g,
                                      isDisplayingIndividualStickers: !0,
                                      channel: x,
                                      currentUser: S,
                                      isSectionNitroLocked: r,
                                  },
                                  e,
                              )
                            : null;
                    },
                    [f, a, o, u, c, d, h, A, C, n, g, x, S, p, m],
                ),
                T = i.useCallback(
                    (e) => {
                        let t = m[e],
                            n = m[e + 1];
                        return t?.isNitroLocked === !0 && (null == n || !0 !== n.isNitroLocked);
                    },
                    [m],
                ),
                k = i.useCallback(
                    (e) => {
                        let t = m[e],
                            n = m[e + 1];
                        return t?.isNitroLocked !== !0 && n?.isNitroLocked === !0;
                    },
                    [m],
                ),
                {
                    toggleSection: j,
                    isHeaderCollapsed: R,
                    getSectionClassName: O,
                    getPreview: P,
                } = (0, nW.Ay)({ listRef: E, collapsedSections: t, setCollapsedSections: N }),
                w = i.useCallback(
                    (e, t) => {
                        let n = m[e],
                            i = il(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && T(e));
                        if (null != p && !r) return t;
                        let o = i || (r && (0 === e || m[e - 1]?.isNitroLocked !== !0));
                        return (0, l.jsx)(
                            "div",
                            {
                                role: "rowgroup",
                                [nW.uQ]: e,
                                className: s()(nX.uW, null == n || null != p ? void 0 : O(n.id), {
                                    [lz.ES]: r,
                                    [lz.yW]: o,
                                    [lz.Mk]: a,
                                }),
                                children: t,
                            },
                            e,
                        );
                    },
                    [p, m, O, T],
                ),
                D = i.useCallback(
                    (e, t, n) => {
                        let l = e === l9 ? null : m[t],
                            i = j(e, t),
                            r = l?.type === q.Z2.GUILD || l?.type === q.Z2.EMPTY_GUILD_UPSELL ? l.id : null;
                        (0, nF.sj)({
                            location: y?.location,
                            tab: eu.kx.STICKER,
                            collapsed: !i,
                            section: null == l ? "nitro_locked" : (0, nF.V$)(l.type),
                            sectionIndex: t,
                            source: (0, nF.zs)(n),
                            guildId: r,
                            stickerPackId: l?.type === q.Z2.PACK ? e : null,
                        });
                    },
                    [y, m, j],
                ),
                M = i.useCallback(
                    (e) => {
                        let n = m[e];
                        if (null != p) {
                            let { sendable: n, sendableWithPremium: i } = p;
                            if (0 === e && n.length > 0) return null;
                            if (il(e, p))
                                return (0, l.jsx)(
                                    nV.Ay,
                                    {
                                        className: s()(nX.ln, lz.bV),
                                        "aria-label": ec.intl.string(ec.t.pAF6xE),
                                        icon: (0, l.jsx)(ev.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(l9),
                                        onClick: (t) => D(l9, e, t),
                                        children: ec.intl.string(ec.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: lq.yF, children: (0, l.jsx)(eM.c, {}) }) : null,
                                    (0, l.jsx)(
                                        nV.Ay,
                                        {
                                            className: nX.ln,
                                            "aria-label": ec.intl.string(ec.t.wbfJFh),
                                            children: ec.intl.string(ec.t["05Z/0l"]),
                                        },
                                        "stickers-you-might-like-header",
                                    ),
                                ],
                            });
                        }
                        let i = s()(nX.ln, lz.bV),
                            r = R(n.id),
                            a = P(n.id),
                            o =
                                a.isVisible && n.stickers.length > 0
                                    ? (0, l.jsx)(lU.A, {
                                          items: n.stickers
                                              .slice(0, 3)
                                              .map((e) =>
                                                  (0, l.jsx)(
                                                      ea.A,
                                                      { disableAnimation: !0, size: 20, sticker: e },
                                                      e.id,
                                                  ),
                                              ),
                                          totalCount: n.stickers.length,
                                          framed: !0,
                                          className: a.className,
                                      })
                                    : null;
                        switch (n.type) {
                            case q.Z2.FAVORITE:
                                return (0, l.jsx)(
                                    nV.Ay,
                                    {
                                        className: i,
                                        "aria-label": ec.intl.formatToPlainString(ec.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(X.StarIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: r,
                                        collapsedPreview: o,
                                        isPreviewShown: a.isVisible,
                                        onClick: (t) => D(n.id, e, t),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case q.Z2.RECENT:
                                return (0, l.jsx)(
                                    nV.Ay,
                                    {
                                        className: i,
                                        "aria-label": ec.intl.formatToPlainString(ec.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(Y.ClockIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: r,
                                        collapsedPreview: o,
                                        isPreviewShown: a.isVisible,
                                        onClick: (t) => D(n.id, e, t),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case q.Z2.GUILD:
                            case q.Z2.EMPTY_GUILD_UPSELL: {
                                let t = er.A.getGuild(n.id);
                                if (null == t) return null;
                                return (0, l.jsx)(
                                    nV.Ay,
                                    {
                                        className: i,
                                        "aria-label": ec.intl.formatToPlainString(ec.t["7lLCjZ"], {
                                            categoryName: t.name,
                                        }),
                                        icon: (0, l.jsx)(lb.A, {
                                            guild: t,
                                            size: lQ,
                                            shouldAnimate: !1,
                                            className: nX.I4,
                                        }),
                                        isCollapsed: r,
                                        collapsedPreview: o,
                                        isPreviewShown: a.isVisible,
                                        onClick: (n) => D(t.id, e, n),
                                        children: t.name,
                                    },
                                    `h${t.id}`,
                                );
                            }
                            case q.Z2.PACK: {
                                let t = _.A.getStickerPack(n.id);
                                if (null == t) return null;
                                return (0, l.jsx)(
                                    nV.Ay,
                                    {
                                        className: i,
                                        "aria-label": ec.intl.formatToPlainString(ec.t["7lLCjZ"], {
                                            categoryName: t.name,
                                        }),
                                        icon: (0, l.jsx)(ea.A, {
                                            disableAnimation: !0,
                                            size: 16,
                                            sticker: (0, es.Id)(t),
                                        }),
                                        isCollapsed: r,
                                        collapsedPreview: o,
                                        isPreviewShown: a.isVisible,
                                        onClick: (n) => D(t.id, e, n),
                                        children: t.name,
                                    },
                                    `h${t.id}`,
                                );
                            }
                        }
                    },
                    [t, p, m, R, P, D],
                ),
                F = i.useCallback(
                    (e) => {
                        if (null != p) {
                            let { sendable: t, sendableWithPremium: n } = p;
                            return 0 === e && t.length > 0
                                ? 0
                                : il(e, p)
                                  ? 40
                                  : 40 + (t.length > 0 && n.length > 0 ? l0 : 0);
                        }
                        return 40;
                    },
                    [p],
                );
            return {
                renderRow: v,
                renderSection: w,
                renderSectionHeader: M,
                sectionHeaderHeight: F,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return il(e, p)
                                ? (0, l.jsx)(lF.v, {}, "nitro-end-divider")
                                : ii(e, p)
                                  ? (0, l.jsx)(lF.p, {}, "nitro-start-divider")
                                  : null;
                        let n = m[e],
                            i = t.has(n.id),
                            r =
                                n.type !== q.Z2.EMPTY_GUILD_UPSELL || i
                                    ? null
                                    : (0, l.jsx)(
                                          eY,
                                          {
                                              className: lq.Ij,
                                              guildId: n.id,
                                              channel: x,
                                              shouldTrackUpsellViewed: !I,
                                              setTrackedUpsellViewed: b,
                                          },
                                          `sticker-picker-empty-guild-inline-upsell-${n.id}`,
                                      ),
                            s = null;
                        return (
                            k(e)
                                ? (s = (0, l.jsx)(lF.p, {}, "nitro-start-divider"))
                                : T(e) && (s = (0, l.jsx)(lF.v, {}, "nitro-end-divider")),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [m, t, p, x, I, k, T],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return il(e, p) ? 33 : 41 * !!ii(e, p);
                        let n = m[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== q.Z2.EMPTY_GUILD_UPSELL || l || (i += l7),
                            k(e) ? (i += 41) : T(e) && (i += 33),
                            i
                        );
                    },
                    [p, m, t, k, T],
                ),
            };
        })({
            collapsedStickersCategories: t,
            gridWidth: n,
            stickersCategories: p,
            stickersGrid: g,
            isScrolling: E,
            isUsingKeyboardNavigation: c,
            onSelectSticker: h,
            getStickerItemProps: a,
            getStickerRowProps: o,
            gutterWidth: u,
            inspectedStickerPosition: C,
            filteredStickers: r,
            ownedStickerPacks: i.useMemo(() => new Set(N.map((e) => e.id)), [N]),
            channel: x,
            currentUser: v,
            listRef: y,
        }),
        { onScroll: K, upsell: H } = e2({
            canUseStickersEverywhere: T,
            listRef: y,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: G,
            sectionFooterHeight: P,
            className: lz.Kv,
        });
    i.useEffect(() => {
        K(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [K, m]);
    let Q = (0, F.Fk)({
            activeCategoryIndex: A,
            isScrolling: E,
            listRef: y,
            onActiveCategoryIndexChange: U.bM.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: b,
        }),
        Z = i.useCallback(
            (e) => {
                (Q(e), K(e));
            },
            [Q, K],
        );
    return (
        (0, F.FV)({ searchQuery: b, activeCategoryIndex: A, listRef: y }),
        i.useImperativeHandle(
            S,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.scrollTo(...t);
                },
                scrollToSync: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.scrollToSync(...t);
                },
                getRowDescriptors: () => y.current?.getRowDescriptors() ?? [],
                getSectionDescriptors: () => y.current?.getSectionDescriptors() ?? [],
                scrollToSectionTop: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.scrollToSectionTop(...t);
                },
                scrollRowIntoView: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.scrollRowIntoView(...t);
                },
                getScrollerNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.getScrollerNode(...t);
                },
                scrollIntoViewNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.scrollIntoViewNode(...t);
                },
                getListDimensions: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                },
            }),
            [],
        ),
        (0, l.jsx)(M.f5, {
            value: I,
            children: (0, l.jsx)("div", {
                className: lq.iE,
                children: (0, l.jsxs)("div", {
                    className: lq.AD,
                    children: [
                        null != r && 0 === r.sendable.length && 0 === r.sendableWithPremium.length
                            ? (0, l.jsx)(eU.A, {
                                  message: ec.intl.string(ec.t["zc+LQd"]),
                                  className: lq.BZ,
                                  suggestions: (0, l.jsx)(it, { onSuggestionClick: (e) => (0, V.Ri)(e, !0) }),
                              })
                            : (0, l.jsx)(eV.A, {
                                  role: "none presentation",
                                  listPadding: null != r ? l4 : l6,
                                  onScroll: Z,
                                  renderRow: k,
                                  renderSection: j,
                                  renderSectionHeader: w,
                                  renderSectionFooter: R,
                                  rowCount: f,
                                  rowCountBySection: m,
                                  rowHeight: n > l$ ? l8 : l3,
                                  sectionHeaderHeight: G,
                                  sectionFooterHeight: P,
                                  stickyHeaders: !0,
                                  ref: y,
                              }),
                        (0, l.jsx)(lV.A, { children: H }),
                    ],
                }),
            }),
        })
    );
};
function is(e) {
    let { isShowingSearchResults: t, ...n } = e,
        i = (0, nv.vm)();
    return (0, l.jsx)(tD, { ...n, activeDescendant: t ? i : void 0 });
}
var ia = n(627167);
let io = { getId: (e) => e.id, getName: (e) => e.name, getUsageKey: (e) => e.id },
    iu = new Set([q.Z2.GUILD, q.Z2.PACK, q.Z2.FAVORITE, q.Z2.RECENT]);
var ic = n(671644);
let id = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    ih = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    im = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    ip = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    ig = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    ix = (0, K.xI)(P.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    iS = ig + 2,
    iE = ix + 2,
    iy = R()(z.Qz, 200),
    iA = R()(z.HA, 200);
function iC(e) {
    let {
            containerWidth: t,
            channel: n,
            onSelectSticker: r,
            closePopout: s,
            searchConfig: a,
            defaultSearchPlaceholder: o,
            ref: u,
        } = e,
        { location: c } = (0, L.p)(),
        { analyticsLocations: h } = (0, M.Ay)(D.A.STICKER_PICKER),
        f = i.useRef(null),
        m = i.useRef(null),
        p = i.useRef(null),
        g = (0, H.P)((e) => e.showPremiumUpsell),
        [x, S] = (0, V.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], O.x),
        E = i.useRef(x),
        y = (0, k.pD)(n),
        A = (0, d.bG)([B.default], () => B.default.getCurrentUser()),
        C = eD(y, A, n),
        I = (0, d.bG)([tJ.Ay], () => tJ.Ay.emojiPickerSortOrder),
        b = (0, d.bG)([lp.A], () => ((0, ly.P5)(I) ? lp.A.stickerFrecencyWithoutFetchingLatest.usageHistory : ly.Bi)),
        N = i.useMemo(
            () =>
                I === ia.h.DEFAULT || I === ia.h.POPULAR
                    ? C
                    : C.map((e) => {
                          var t;
                          return iu.has(e.type) ? { ...e, stickers: ((t = e.stickers), (0, ly.Ez)(t, I, b, io)) } : e;
                      }),
            [C, I, b],
        ),
        v = null != a,
        T = v && "" !== x,
        j = 0 === N.filter((e) => e.type !== q.Z2.EMPTY_GUILD_UPSELL).length,
        R = (0, F.oV)({
            gridWrapperRef: f,
            containerWidth: t,
            showingEmptyState: j || T,
            listPaddingLeft: 12,
            listScrollbarWidth: 8,
        }),
        P = W.tP.useSetting(),
        w = i.useMemo(() => new Set(P), [P]),
        G = i.useMemo(() => (0, tM.y)(v ? "" : x, A, n), [v, x, A, n]),
        K = i.useRef(null),
        Q = i.useCallback(() => p.current?.focus(), []);
    (0, lE.A)(T, Q);
    let $ = (0, k.Gc)(),
        X = (0, k.UT)(),
        Y = (0, d.cf)([_.A], () => _.A.getAllGuildStickers()),
        { sendable: J = [], sendableWithPremium: ee = [] } = G ?? {},
        et = J.length + ee.length,
        en = i.useCallback(
            (e) => {
                ("" === x ? (0, z.ry)(e) : (0, z.nQ)(e, x, et), r(e.sticker, q.D6.STICKER_PICKER));
            },
            [r, x, et],
        ),
        el = null != R && R > id,
        {
            rowCount: ei,
            rowCountBySection: er,
            stickersGrid: es,
            gutterWidth: ea,
            columnCounts: eo,
        } = (0, k._c)({
            filteredStickers: G,
            stickersCategories: N,
            collapsedStickersCategories: w,
            collapsePremiumSearchSection: w.has(l9),
            listWidth: R,
            listPaddingRight: ih,
            stickerNodeMargin: el ? im : ip,
            stickerNodeWidth: el ? iS : iE,
        }),
        {
            getItemProps: eu,
            getRowProps: ec,
            gridContainerProps: ed,
            handleGridContainerKeyDown: eh,
            isUsingKeyboardNavigation: ef,
        } = Z({
            columnCounts: eo,
            stickersListRef: m,
            stickersGrid: es,
            onGridItemSelect: i.useCallback(
                (e, t) => {
                    let { location: l } = t;
                    switch (e.type) {
                        case q.op.CREATE_STICKER:
                            nm(e.guild_id, c);
                            break;
                        case q.op.STICKER:
                            if (null == e.sticker) break;
                            (0, to.F)({ descriptor: e, currentUser: A, channel: n, onSelect: en });
                    }
                },
                [c, A, n, en],
            ),
            store: U.bM,
            setInspectedStickerPosition: U.bM.setInspectedExpressionPosition,
            gridNavigatorId: e_.lq,
        });
    function em(e) {
        let l = n.getGuildId(),
            i = [];
        null !== l && (i = _.A.getStickersByGuildId(l) ?? []);
        let r = 0;
        (null != Y &&
            [...Y.values()].forEach((e) => {
                r += e.length;
            }),
            (0, z.p4)({
                containerWidth: t,
                favoriteStickers: $,
                frequentlyUsedStickers: X,
                guildStickers: i,
                stickersTotal: r,
                extraProperties: { ...e, num_sections_collapsed: w.size },
            }));
    }
    return (
        i.useEffect(
            () => () => {
                (U.bM.resetStoreState(), (0, H.U)(!1));
            },
            [],
        ),
        i.useImperativeHandle(u, () => ({ onPickerOpen: em })),
        i.useEffect(() => {
            ("" === E.current && "" !== x && (0, z.Fg)(), (E.current = x));
        }, [x]),
        i.useEffect(() => {
            v || (0 === et ? iy(x) : iA(x, et, S));
        }, [v, x, et, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsx)(M.f5, {
            value: h,
            children: (0, l.jsxs)(lx.$W, {
                children: [
                    (0, l.jsx)("div", {
                        className: ic.wx,
                        children: (0, l.jsx)(is, {
                            ref: p,
                            onKeyDown: (e) => {
                                T ? K.current?.handleKeyDown(e) : eh(e);
                            },
                            stickersListRef: m,
                            channel: n,
                            defaultSearchPlaceholder: o,
                            isShowingSearchResults: T,
                        }),
                    }),
                    T && null != a
                        ? (0, l.jsx)(nv.Ay, {
                              ref: K,
                              channel: n,
                              pickerIntention: t8.EmojiIntention.CHAT,
                              config: a,
                              primaryType: "sticker",
                              hasRail: !0,
                              analyticsLocation: c,
                              closePopout: s,
                          })
                        : j
                          ? (0, l.jsx)(eP, { className: ic.p$ })
                          : (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)("div", {
                                        ref: f,
                                        className: ic.AD,
                                        id: e_.lq,
                                        onMouseLeave: () => (0, lS.Uf)(U.bM),
                                        onMouseMove: (e) => (0, lS.Hn)(U.bM, e),
                                        ...ed,
                                        children:
                                            null != R
                                                ? (0, l.jsx)(ir, {
                                                      ref: m,
                                                      collapsedStickersCategories: w,
                                                      filteredStickers: G,
                                                      getStickerItemProps: eu,
                                                      getStickerRowProps: ec,
                                                      gridWidth: R,
                                                      gutterWidth: ea,
                                                      isUsingKeyboardNavigation: ef,
                                                      onSelectSticker: en,
                                                      rowCount: ei,
                                                      rowCountBySection: er,
                                                      stickersCategories: N,
                                                      stickersGrid: es,
                                                      channel: n,
                                                  })
                                                : null,
                                    }),
                                    (0, l.jsx)(lD, { className: ic.jv, stickersListRef: m, stickersCategories: N }),
                                    (0, l.jsx)(lM.A, {
                                        className: ic.qV,
                                        stickersGrid: es,
                                        channel: n,
                                        currentUser: A,
                                    }),
                                ],
                            }),
                    (0, l.jsx)(lg.dR, { className: ic.qV }),
                    g && !T && (0, l.jsx)(tU.A, { onUpsellClicked: s }),
                ],
            }),
        })
    );
}
let iI = function (e) {
    let { ref: t, ...n } = e;
    return (
        (0, k.XQ)(),
        (0, l.jsx)("div", {
            className: ic.iE,
            id: e_.GX,
            "aria-labelledby": e_.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(w.y, { className: ic.Mz }) : (0, l.jsx)(iC, { ...n, ref: t }),
        })
    );
};
function ib(e) {
    let t = e?.nextElementSibling;
    return (0, c.vq)(t, HTMLElement) ? t : null;
}
var iN = n(223705);
let iv = i.memo(function (e) {
        let {
            isActive: t,
            viewType: n,
            activeViewType: i,
            numTabsVisible: r,
            autoFocus: a = !1,
            "aria-controls": o,
            children: u,
            ...c
        } = e;
        return (0, l.jsx)(f.D, {
            role: "tab",
            autoFocus: a,
            "aria-controls": t ? o : void 0,
            ...c,
            onClick: () => {
                (S.Ay.trackWithMetadata(eo.HAw.EXPRESSION_PICKER_TAB_CLICKED, {
                    tab: n,
                    badged: !1,
                    from_tab: i,
                    num_tabs_visible: r,
                }),
                    (0, V.U)(n));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(iN.Mf, { [iN.yR]: t }),
            children: (0, l.jsx)(eb.E, {
                variant: t ? "body-md/semibold" : "body-md/medium",
                color: "none",
                className: iN.Gn,
                children: u,
            }),
        });
    }),
    iT = i.memo(function (e) {
        let t,
            n,
            r,
            a,
            f,
            {
                returnRef: E,
                positionTargetRef: I,
                hideGifFavorites: T,
                onSelectGIF: j,
                onSelectEmoji: R,
                onSelectSticker: O,
                onSelectSound: P,
                channel: w,
                type: D,
                position: M,
                align: U,
                positionLayerClassName: F,
                closeOnModalOuterClick: W = !1,
                parentModalKey: B,
            } = e,
            G = i.useRef(null),
            K = i.useRef(!1),
            H = i.useRef(null),
            z = i.useRef(null),
            [q, Q] = i.useState(null),
            { renderWindow: $, windowDispatch: Z } = i.useContext(N.Ay),
            X = (0, V.RQ)((e) => e.activeView),
            {
                height: Y,
                maxHeight: J,
                handleResizeHandleMouseDown: ee,
            } = (function (e) {
                let { containerRef: t, positionTargetRef: n, renderWindow: l, tab: r } = e,
                    { location: s } = (0, L.p)(),
                    a = i.useMemo(() => ({ ...s, section: eo.JJy.EXPRESSION_PICKER }), [s]),
                    u = (0, d.bG)([tJ.Ay], () => tJ.Ay.expressionPickerHeight) ?? 600,
                    [c, h] = i.useState(l.innerHeight - 16),
                    f = i.useCallback(() => {
                        let e = n.current;
                        null == e || h(Math.max(0, e.getBoundingClientRect().top - 8 - 16));
                    }, [n]);
                (i.useLayoutEffect(f, [f]),
                    i.useEffect(() => {
                        let e = o().debounce(f, 250);
                        return (
                            l.addEventListener("resize", e),
                            () => {
                                (l.removeEventListener("resize", e), e.cancel());
                            }
                        );
                    }, [f, l]));
                let m = Math.min(480, c),
                    g = o().clamp(u, m, c),
                    E = i.useCallback(
                        (e) => {
                            e !== g &&
                                (S.Ay.trackWithMetadata(eo.HAw.EXPRESSION_PICKER_RESIZED, {
                                    location: a,
                                    start_height: g,
                                    end_height: e,
                                    min_height: m,
                                    max_height: c,
                                    tab: r,
                                }),
                                p.Ay.updatedUnsyncedSettings({ expressionPickerHeight: e }));
                        },
                        [g, m, c, r, a],
                    ),
                    y = (0, x.A)({
                        initialElementDimension: u,
                        maxDimension: c,
                        minDimension: m,
                        resizableDomNodeRef: t,
                        onElementResizeEnd: E,
                        orientation: x.R.VERTICAL_TOP,
                    });
                return {
                    height: g,
                    maxHeight: c,
                    handleResizeHandleMouseDown: i.useCallback(
                        (e) => {
                            (f(), y(e));
                        },
                        [f, y],
                    ),
                };
            })({ containerRef: G, positionTargetRef: I, renderWindow: $, tab: X }),
            et = (0, k.ZO)(w),
            en = (0, d.bG)([_.A], () => !_.A.hasLoadedStickerPacks),
            el = (0, v.t)({ location: "expression_picker" }),
            ei = (0, A.H)("expression_picker");
        i.useEffect(() => {
            ei && (0, C.Fp)();
        }, [ei]);
        let er = (0, V.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            es = (0, d.bG)([t0.A], () => t0.A.isOpen()),
            ea = null != B,
            ed = (0, h.LA)(B ?? ""),
            eh = D.gifs?.allowSending && !u.Fr && null != j,
            ef = D.stickers?.allowSending && null != O,
            em = !D.expressionPicker?.onlyEmojis && (eh || ef),
            ep = D.expressionPicker?.emojiIntention ?? t8.EmojiIntention.CHAT,
            eg = ei && (0, y.z)(ep),
            ex = eg && er,
            eS = (0, V.RQ)((e) => "" !== e.searchQuery);
        (0, t2.Ib)({ tab: X, hasSearchQuery: eS, location: t2.nZ });
        let eE = (0, t9.T)("expression_picker"),
            ey = eE && !0 === em && eS && !ex && X !== eu.kx.SOUNDBOARD,
            eA =
                ((t = (0, d.bG)([lC.Ay], () => lC.Ay.useReducedMotion, [])),
                (n = i.useRef(null)),
                (r = i.useRef(null)),
                (a = i.useRef(null)),
                (f = i.useCallback((e) => {
                    ((n.current = e), (r.current = ib(e)?.offsetTop ?? null));
                }, [])),
                i.useLayoutEffect(() => {
                    let e = ib(n.current),
                        l = e?.offsetTop ?? null,
                        i = r.current;
                    if (((r.current = l), null == e || null == l || null == i || t)) return;
                    let s = i - l;
                    if (1 > Math.abs(s)) return;
                    let o = s + new DOMMatrix(getComputedStyle(e).transform).m42;
                    (a.current?.cancel(),
                        (a.current = e.animate(
                            [
                                { transform: `translateY(${o}px)`, height: `calc(100% - ${o}px)` },
                                { transform: "none", height: "100%" },
                            ],
                            {
                                duration: 250,
                                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                                delay: 50 * !!ey,
                                fill: "backwards",
                            },
                        )));
                }, [ey, t]),
                i.useEffect(
                    () => () => {
                        a.current?.cancel();
                    },
                    [],
                ),
                f),
            eC = null != w.guild_id && ep !== t8.EmojiIntention.NO_CUSTOM_EMOJI,
            eI =
                X === eu.kx.EMOJI
                    ? { type: "emoji", showSortOptions: (0, nA.M)(ep, w.guild_id) }
                    : X === eu.kx.STICKER && ef
                      ? { type: "sticker" }
                      : null,
            eb = i.useCallback(
                (e) => {
                    if ((!ea && (0, h.ue)()) || (ea && !(ed && W)) || es || e.defaultPrevented) return;
                    let { target: t } = e;
                    if (
                        ((0, c.vq)(t) && null != t.closest("." + eu.VQ)) ||
                        ((0, c.vq)(t) && null != z.current && (0, ne.H)(z.current, t))
                    )
                        return;
                    for (; (0, c.vq)(t);) {
                        if (
                            "true" === t.getAttribute("data-menu-item") ||
                            "true" === t.getAttribute("data-premium-tutorial-expression-picker-tooltip") ||
                            "true" === t.getAttribute("data-premium-tutorial-persistent-coachmark-emoji-step")
                        )
                            return;
                        t = t.parentNode;
                    }
                    ("mousedown" === e.type &&
                        (0, c.vq)(e.target) &&
                        null != z.current &&
                        e.target.contains(z.current) &&
                        e.preventDefault(),
                        (0, V.v8)(void 0, void 0, "click_outside"));
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && t1._.dispatchToLastSubscribed(eo.jej.TEXTAREA_FOCUS);
                },
                [W, ed, ea, es],
            ),
            eN = i.useCallback(() => {
                (0, V.v8)();
            }, []),
            ev = i.useCallback(() => {
                (0, V.v8)(void 0, void 0, "escape");
            }, []),
            eT = i.useMemo(() => (!0 === ef && null != O ? { onSelect: O } : null), [ef, O]),
            ek = i.useCallback(
                (e, t) => {
                    (nl.h.dispatch({ type: "GIF_PICKER_GIF_USED", gif: e }), j?.(e, t));
                },
                [j],
            ),
            ej = i.useMemo(() => (!0 === eh ? { onSelect: ek } : null), [eh, ek]),
            eR = i.useMemo(() => ({ onSelect: R }), [R]),
            eO = i.useMemo(
                () => (eE && em ? { emoji: eR, stickers: eT, gifs: ej, isTabScoped: !1 } : void 0),
                [eE, em, eR, eT, ej],
            ),
            eP = i.useMemo(
                () => eO ?? (em ? { emoji: eR, stickers: null, gifs: null, isTabScoped: !0 } : void 0),
                [eO, em, eR],
            ),
            ew = i.useMemo(() => eO ?? { emoji: null, stickers: eT, gifs: null, isTabScoped: !0 }, [eO, eT]),
            eL = i.useMemo(() => eO ?? { emoji: null, stickers: null, gifs: ej, isTabScoped: !0 }, [eO, ej]),
            eD = null != eO ? ec.intl.string(np.default["5x+7Jv"]) : void 0;
        (i.useLayoutEffect(() => {
            function e() {
                X === eu.kx.GIF && (0, V.v8)();
            }
            return (
                $.addEventListener("mousedown", eb),
                $.addEventListener("contextmenu", eb),
                Z.subscribe(eo.jej.POPOUT_CLOSE, ev),
                t1._.subscribe(eo.jej.CLOSE_GIF_PICKER, e),
                () => {
                    ($.removeEventListener("mousedown", eb),
                        $.removeEventListener("contextmenu", eb),
                        Z.unsubscribe(eo.jej.POPOUT_CLOSE, ev),
                        t1._.unsubscribe(eo.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [X, ev, eb, $, Z]),
            (0, m.tj)(G, { returnRef: E }),
            i.useEffect(
                () => (
                    (0, V.Ri)(""),
                    () => {
                        ((0, V.Ri)(""), nt.Se(), (0, nT.i)());
                    }
                ),
                [],
            ),
            i.useEffect(() => {
                ((!ea && (0, h.ue)()) || (ea && !ed)) && (0, V.v8)(void 0, void 0, "modal");
            }, [ed, ea]));
        let eM = D.soundmoji?.allowSending === !0 && null != P,
            eU = em ? 1 + +!!ef + +!!eh + (el && eM ? 1 : 0) : 1,
            eV = (0, V.RQ)((e) => e.activeViewType?.analyticsName),
            eF = (0, d.bG)([tJ.Ay], () => tJ.Ay.emojiPickerSortOrder),
            eW = i.useMemo(
                () => ({ height: Y, max_height: J, sort_order: eF, num_tabs_visible: eU, entrypoint: eV }),
                [Y, J, eF, eU, eV],
            );
        i.useEffect(() => {
            null != z.current &&
                !K.current &&
                (X === eu.kx.EMOJI
                    ? H?.current?.onPickerOpen != null && (H?.current?.onPickerOpen(eW), (K.current = !0))
                    : X === eu.kx.STICKER
                      ? H?.current?.onPickerOpen == null || en || (H?.current?.onPickerOpen(eW), (K.current = !0))
                      : (S.Ay.trackWithMetadata(eo.HAw.EXPRESSION_PICKER_OPENED, {
                            width: z.current.offsetWidth,
                            tab: X,
                            badged: !1,
                            ...eW,
                        }),
                        (K.current = !0)));
        });
        let eB = i.useCallback(
                (e, t) => {
                    ((0, t2.Kh)(), P?.(e, "soundboard_picker", t));
                },
                [P],
            ),
            eG = null != F ? F : "left" === U ? iN.sj : iN.Jg,
            eK = eh
                ? (0, l.jsx)(iv, {
                      id: t5.g9,
                      "aria-controls": t5.ni,
                      "aria-selected": X === eu.kx.GIF,
                      isActive: X === eu.kx.GIF,
                      viewType: eu.kx.GIF,
                      activeViewType: X,
                      numTabsVisible: eU,
                      children: ec.intl.string(ec.t["6gUTsS"]),
                  })
                : null,
            eH = ef
                ? (0, l.jsx)(iv, {
                      id: e_.LD,
                      "aria-controls": e_.GX,
                      "aria-selected": X === eu.kx.STICKER,
                      isActive: X === eu.kx.STICKER,
                      autoFocus: !et,
                      viewType: eu.kx.STICKER,
                      activeViewType: X,
                      numTabsVisible: eU,
                      children: ec.intl.string(ec.t.nf1s3u),
                  })
                : null,
            ez = (0, l.jsx)(iv, {
                id: t5.k1,
                "aria-controls": t5.Do,
                "aria-selected": X === eu.kx.EMOJI,
                isActive: X === eu.kx.EMOJI,
                viewType: eu.kx.EMOJI,
                activeViewType: X,
                numTabsVisible: eU,
                children: ec.intl.string(ec.t.Xu3wE3),
            });
        return (0, l.jsx)(g.A, {
            section: eo.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(b.nE, {
                className: s()(iN.T8, eG),
                targetRef: I,
                position: M,
                align: U,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(iN.V6, { [iN.D0]: !em, [iN.zw]: "left" === U }),
                        ref: G,
                        style: { height: Y },
                        role: "dialog",
                        "aria-label": ec.intl.string(ec.t.Utlwvi),
                        children: t
                            ? (0, l.jsx)("div", {
                                  className: iN.jP,
                                  style: { [U]: 0 },
                                  ref: z,
                                  children: (0, l.jsxs)("div", {
                                      ref: Q,
                                      className: s()(iN.FG, { [iN.Tm]: ey }),
                                      children: [
                                          (0, l.jsx)("div", {
                                              className: iN.iT,
                                              onMouseDown: ee,
                                              children: (0, l.jsx)("div", { className: iN.Di, "aria-hidden": !0 }),
                                          }),
                                          em
                                              ? (0, l.jsxs)("nav", {
                                                    className: iN.C$,
                                                    ref: eA,
                                                    children: [
                                                        (0, l.jsxs)("div", {
                                                            className: iN.CT,
                                                            role: "tablist",
                                                            "aria-label": ec.intl.string(ec.t["2j4Vgd"]),
                                                            children: [
                                                                ez,
                                                                eH,
                                                                eK,
                                                                el &&
                                                                    eM &&
                                                                    (0, l.jsx)(iv, {
                                                                        id: t5.N6,
                                                                        "aria-controls": t5.AA,
                                                                        "aria-selected": X === eu.kx.SOUNDBOARD,
                                                                        isActive: X === eu.kx.SOUNDBOARD,
                                                                        viewType: eu.kx.SOUNDBOARD,
                                                                        activeViewType: X,
                                                                        numTabsVisible: eU,
                                                                        children: ec.intl.string(np.default.BYt55g),
                                                                    }),
                                                            ],
                                                        }),
                                                        eC || null != eI
                                                            ? (0, l.jsxs)("div", {
                                                                  className: iN.hE,
                                                                  children: [
                                                                      null != eI
                                                                          ? (0, l.jsx)(nE.A, { options: eI })
                                                                          : null,
                                                                      eC
                                                                          ? (0, l.jsx)(nS, {
                                                                                channel: w,
                                                                                canAddStickers: !0 === ef,
                                                                                closePopout: eN,
                                                                            })
                                                                          : null,
                                                                  ],
                                                              })
                                                            : null,
                                                    ],
                                                })
                                              : null,
                                          X === eu.kx.STICKER && ef
                                              ? (0, l.jsx)(iI, {
                                                    isLoading: en,
                                                    channel: w,
                                                    containerWidth: 544,
                                                    onSelectSticker: O,
                                                    closePopout: eN,
                                                    searchConfig: ew,
                                                    defaultSearchPlaceholder: eD,
                                                    ref: (e) => {
                                                        H.current = e;
                                                    },
                                                })
                                              : null,
                                          X === eu.kx.GIF && eh
                                              ? (0, l.jsx)(lf, {
                                                    onSelectGIF: ek,
                                                    hideFavorites: T,
                                                    channel: w,
                                                    searchConfig: eL,
                                                    defaultSearchPlaceholder: eD ?? (0, nn.w)(),
                                                    closePopout: eN,
                                                })
                                              : null,
                                          X === eu.kx.EMOJI || D.expressionPicker?.onlyEmojis === !0
                                              ? (0, l.jsx)(ny.A, {
                                                    hasTabWrapper: !0,
                                                    upsellContainer: q,
                                                    persistSearch: !0,
                                                    channel: w,
                                                    containerWidth: 544,
                                                    pickerIntention: ep,
                                                    showAddEmojiButton: !em && eC,
                                                    showOptionsButton: !em,
                                                    closePopout: eN,
                                                    onSelectEmoji: R,
                                                    ref: (e) => {
                                                        H.current = e;
                                                    },
                                                    isViewingEmojiPacks: ex,
                                                    onViewEmojiPacksChange: eg ? V.ke : void 0,
                                                    searchConfig: eP,
                                                    defaultSearchPlaceholder: eD,
                                                })
                                              : null,
                                          X === eu.kx.SOUNDBOARD
                                              ? (0, l.jsx)(lm.A, {
                                                    guildId: w.guild_id,
                                                    channel: w,
                                                    containerWidth: 544,
                                                    onClose: eN,
                                                    onSelect: eB,
                                                    analyticsSource: "expression-picker",
                                                })
                                              : null,
                                      ],
                                  }),
                              })
                            : null,
                    });
                },
            }),
        });
    });
function ik(e) {
    return (0, t9.G)("expression_picker") ? (0, l.jsx)(iT, { ...e }) : (0, l.jsx)(t7, { ...e });
}
