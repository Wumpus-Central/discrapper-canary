n.d(t, { A: () => ly });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(435558),
    o = n.n(a),
    u = n(607399),
    c = n(621466),
    d = n(855986),
    h = n(554146),
    m = n(192308),
    f = n(939249),
    p = n(315710),
    g = n(805251),
    x = n(817281),
    S = n(820284),
    E = n(761929),
    y = n(149468),
    C = n(263775),
    A = n(279548),
    I = n(200589),
    b = n(490035),
    N = n(156880),
    v = n(649529),
    T = n(750506),
    k = n(267102),
    _ = n(704591),
    j = n(327289),
    R = n(256449),
    w = n(898578),
    O = n(649852),
    L = n.n(O),
    P = n(462180),
    M = n(319060),
    D = n(289873),
    U = n(212245),
    V = n(793574),
    W = n(688810),
    F = n(850992),
    B = n(151271),
    K = n(887695),
    G = n(253932),
    H = n(287809),
    z = n(129230),
    q = n(240248),
    Z = n(196765),
    $ = n(121894);
let Q = Object.freeze({ showPremiumUpsell: !1 }),
    Y = (0, Z.v)((e) => Q);
function X(e) {
    (0, $.r)(() => Y.setState({ showPremiumUpsell: e }));
}
var J = n(891090),
    ee = n(832628),
    et = n(788413),
    en = n(60587);
function el(e) {
    let {
            columnCounts: t,
            stickersGrid: n,
            stickersListRef: l,
            store: r,
            gridNavigatorId: s,
            setInspectedStickerPosition: a,
            onGridItemSelect: o,
        } = e,
        u = (0, U.p)(),
        c = i.useCallback(
            (e) => {
                o(e, u);
            },
            [o, u],
        ),
        d = i.useCallback(
            (e, t) => {
                a(e, t, en.t.GRID_NAVIGATOR_EVENT);
            },
            [a],
        ),
        {
            gridDispatch: h,
            getItemProps: m,
            getRowProps: f,
            gridContainerProps: p,
            handleGridContainerKeyDown: g,
            isUsingKeyboardNavigation: x,
        } = (0, K.Ff)({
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
                        l !== en.t.GRID_NAVIGATOR_EVENT && h({ type: et.n.SET_FOCUSED_POSITION, x: t, y: n });
                    },
                ),
            [h, r],
        ),
        {
            getItemProps: m,
            getRowProps: f,
            gridContainerProps: p,
            handleGridContainerKeyDown: g,
            isUsingKeyboardNavigation: x,
        }
    );
}
var ei = n(27232),
    er = n(406810),
    es = n(866665),
    ea = n(797285),
    eo = n(713517),
    eu = n(724511),
    ec = n(318845),
    ed = n(941971),
    eh = n(71393),
    em = n(378058),
    ef = n(148355),
    ep = n(652215),
    eg = n(698279),
    ex = n(792996),
    eS = n(161975);
let eE = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_CATEGORY_LIST_PADDING),
    ey = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_SIZE),
    eC = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_MARGIN),
    eA = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_CATEGORY_UNICODE_ICON_SIZE),
    eI = (0, q.xI)(M.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_SIZE),
    eb = (0, q.xI)(M.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_MARGIN_VERTICAL),
    eN = [eE, eE, eE, eE],
    ev = (ey + eC) * 2 + eE,
    eT = eI + 2 * eb;
function ek(e) {
    let { ariaLabel: t, children: n, className: r, isSelected: s, onClick: a } = e,
        o = i.useRef(null),
        { isHoveringOrFocusing: u } = (0, eo.A)(o);
    return (0, l.jsxs)(f.D, {
        innerRef: o,
        "aria-label": t,
        className: r,
        onClick: a,
        children: [
            (0, l.jsx)("div", {
                className: eS.a$,
                children: (0, l.jsx)(ed.A, { hovered: u, selected: s, size: "small" }),
            }),
            n,
        ],
    });
}
let e_ = (e) => {
    let { stickersListRef: t, stickersCategories: n } = e,
        r = i.useRef(null),
        [a, o] = i.useState(!0),
        u = F.bM.useStore((e) => e.activeCategoryIndex),
        {
            firstStandardStickerCategoryIndex: c,
            firstStandardStickerCategoryOffsetTop: d,
            guildCategoryCount: h,
            hasFirstPartyStickerPacks: m,
        } = i.useMemo(() => {
            let e = n.filter((e) => e.type === ee.Z2.GUILD).length,
                t = e + +(n[0]?.type === ee.Z2.RECENT) + +(n[0]?.type === ee.Z2.FAVORITE),
                l = t * (ey + eC) - eC + eT;
            return {
                firstStandardStickerCategoryIndex: t + 1,
                firstStandardStickerCategoryOffsetTop: l,
                guildCategoryCount: e,
                hasFirstPartyStickerPacks: null != n.find((e) => e.type === ee.Z2.PACK),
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
                u = (0, U.p)(),
                c = (0, B.RQ)((e) => "" !== e.searchQuery),
                d = i.useCallback(
                    (e, r, a) => {
                        let o,
                            d = n[0]?.type === ee.Z2.FAVORITE,
                            h = +!!d,
                            m = n[h]?.type === ee.Z2.RECENT,
                            f = n.length;
                        if (0 === r && d) {
                            let e = !c && 0 === t;
                            return (0, l.jsx)(
                                "div",
                                {
                                    role: "listitem",
                                    "aria-setsize": f,
                                    "aria-posinset": r,
                                    children: (0, l.jsx)(ek, {
                                        ariaLabel: ex.intl.string(ex.t.y3LQCG),
                                        className: s()(eS._0, eS.dC, { [eS.k1]: e, [eS.ls]: !m }),
                                        isSelected: e,
                                        onClick: a,
                                        children: (0, l.jsx)(ei.StarIcon, {
                                            size: "custom",
                                            color: "currentColor",
                                            className: eS.AB,
                                            height: eA,
                                            width: eA,
                                        }),
                                    }),
                                },
                                "favorites",
                            );
                        }
                        if (r === h && m) {
                            let e = !c && t === h;
                            return (0, l.jsx)(
                                "div",
                                {
                                    role: "listitem",
                                    "aria-setsize": f,
                                    "aria-posinset": r,
                                    children: (0, l.jsx)(ek, {
                                        ariaLabel: ex.intl.string(ex.t.RxAmVC),
                                        className: s()(eS._0, eS.dC, eS.ls, { [eS.k1]: e }),
                                        isSelected: e,
                                        onClick: a,
                                        children: (0, l.jsx)(er.ClockIcon, {
                                            size: "custom",
                                            color: "currentColor",
                                            className: eS.AB,
                                            height: eA,
                                            width: eA,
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
                            E = null != S && x.type === ee.Z2.GUILD && S.type !== ee.Z2.GUILD,
                            y = x.type === ee.Z2.PACK,
                            C = "",
                            A = null;
                        if (x.type === ee.Z2.GUILD || x.type === ee.Z2.EMPTY_GUILD_UPSELL) {
                            let e = eh.A.getGuild(x.id);
                            null != e &&
                                ((o = e.id),
                                (C = e.name),
                                (A = (0, l.jsx)(eu.A, { guild: e, isSelected: p, isLocked: !0 === x.isNitroLocked })));
                        } else if (y) {
                            let e = w.A.getStickerPack(x.id);
                            null != e &&
                                ((C = e.name),
                                (A = (0, l.jsx)(ef.A, {
                                    disableAnimation: !p || c,
                                    size: ey,
                                    sticker: (0, em.Id)(e),
                                })));
                        }
                        return (0, l.jsxs)(
                            i.Fragment,
                            {
                                children: [
                                    (0, l.jsx)(es.m, {
                                        position: "right",
                                        text: C,
                                        children: (0, l.jsx)("div", {
                                            role: "listitem",
                                            "aria-setsize": f,
                                            "aria-posinset": r,
                                            children: (0, l.jsx)(ek, {
                                                ariaLabel: C,
                                                className: s()(eS._0, { [eS.ND]: y, [eS.Ms]: g && y }),
                                                isSelected: g,
                                                onClick: () => {
                                                    (x.type === ee.Z2.PACK &&
                                                        z.default.track(ep.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                                                            location: u?.location,
                                                            tab: eg.kx.STICKER,
                                                            sticker_pack_id: x.id,
                                                            guild_id: o,
                                                        }),
                                                        a());
                                                },
                                                children: A,
                                            }),
                                        }),
                                    }),
                                    E ? (0, l.jsx)("hr", { className: eS.ny }, "separator") : null,
                                ],
                            },
                            x.id,
                        );
                    },
                    [t, u, c, n],
                ),
                h = i.useCallback((e, t) => (t ? ev : 0), []);
            return {
                getScrollOffsetForIndex: h,
                renderCategoryListItem: d,
                rowHeight: i.useCallback(
                    (e, t) => {
                        let l = n[t],
                            i = n[t + 1];
                        return ey + (null != i && l.type === ee.Z2.GUILD && i.type !== ee.Z2.GUILD ? eT : eC);
                    },
                    [n],
                ),
                onScroll: i.useCallback(
                    (e) => {
                        let t = r.current?.getListDimensions();
                        null == t || o(e + t.height - eI < a);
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
    return (0, l.jsx)(ec.A, {
        className: eS.jv,
        categoryListRef: r,
        expressionsListRef: t,
        store: F.bM,
        listPadding: eN,
        onScroll: x,
        renderCategoryListItem: p,
        rowCount: n.length,
        categories: n,
        categoryHeight: g,
        children: (e) =>
            m &&
            a &&
            (0, l.jsx)(f.D, {
                className: s()(eS.Fe, { [eS.Q6]: !a }),
                onClick: () => S(e),
                children: (0, l.jsx)(ea.StickerIcon, { size: "md", color: "currentColor" }),
            }),
    });
};
var ej = n(534514),
    eR = n(834730),
    ew = n(821609),
    eO = n(403581),
    eL = n(694080),
    eP = n(82498),
    eM = n(823894),
    eD = n(682901),
    eU = n(768857);
function eV() {
    (z.default.track(ep.HAw.PREMIUM_PROMOTION_OPENED, { location_section: ep.JJy.EMPTY_STICKER_PICKER_UPSELL }), X(!0));
}
function eW(e) {
    let { className: t } = e;
    (0, R.XQ)();
    let { analyticsLocations: n } = (0, W.Ay)(V.A.EMPTY_STATE),
        r = (0, d.yK)([w.A], () => eM.vX.map((e) => w.A.getStickerById(e)));
    return (
        i.useEffect(() => {
            (z.default.track(ep.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eD.e.EMPTY_STICKER_PICKER_UPSELL,
                source: { section: ep.JJy.EMPTY_STICKER_PICKER_UPSELL },
                location_stack: n,
            }),
                (0, eL.sq)(ep.U7l.PREMIUM_UPSELL_VIEWED, n, () => (0, eP.uq)(eD.e.EMPTY_STICKER_PICKER_UPSELL)));
        }, [n]),
        (0, l.jsxs)("div", {
            className: s()(eU.p$, t),
            children: [
                (0, l.jsx)(ej.D, {
                    className: eU.wx,
                    variant: "heading-xl/semibold",
                    children: ex.intl.string(ex.t.HEm04J),
                }),
                (0, l.jsx)(eR.E, {
                    className: eU.VA,
                    color: "text-default",
                    variant: "body-md/normal",
                    children: ex.intl.string(ex.t.FnNud4),
                }),
                (0, l.jsx)("div", {
                    className: eU.l1,
                    children: r
                        .filter((e) => null != e)
                        .map((e) => (0, l.jsx)(ef.A, { sticker: e, className: eU.yI, size: 80 }, e?.id)),
                }),
                (0, l.jsx)(ew.$, {
                    variant: "expressive",
                    icon: eO.NitroWheelIcon,
                    text: ex.intl.string(ex.t["8Sh5fg"]),
                    onClick: eV,
                }),
            ],
        })
    );
}
var eF = n(361670);
function eB(e, t, n) {
    return e.stickers.filter((e) => (0, eF.W$)(e, t, n) !== eF.Ux.SENDABLE_WITH_BOOSTED_GUILD);
}
function eK(e, t, n) {
    return i.useMemo(
        () =>
            e.flatMap((e) => {
                let l = (function (e, t, n) {
                    switch (e.type) {
                        case ee.Z2.FAVORITE:
                        case ee.Z2.RECENT: {
                            let l = eB(e, t, n);
                            return 0 === l.length ? null : { ...e, stickers: l, isNitroLocked: !1 };
                        }
                        case ee.Z2.GUILD: {
                            var l;
                            let i = eB(e, t, n);
                            if (
                                i.length > 0 &&
                                ((l = { ...e, stickers: i }),
                                l.type === ee.Z2.GUILD &&
                                    0 !== l.stickers.length &&
                                    l.stickers.every((e) => (0, eF.W$)(e, t, n) === eF.Ux.SENDABLE_WITH_PREMIUM))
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
var eG = n(404778),
    eH = n(537652),
    ez = n(962125),
    eq = n(286509),
    eZ = n(414872),
    e$ = n(448645),
    eQ = n(631576),
    eY = n(369163),
    eX = n(123292),
    eJ = n(631305),
    e0 = n(727419),
    e1 = n(931991),
    e2 = n(473145),
    e5 = n(598933),
    e3 = n(136123);
let e8 = function (e) {
    let { className: t, guildId: n, channel: r, shouldTrackUpsellViewed: a, setTrackedUpsellViewed: o } = e,
        { location: u } = (0, U.p)(),
        { analyticsLocations: c } = (0, W.Ay)(),
        h = (0, d.bG)([eh.A], () => eh.A.getGuild(n)),
        { canManageAllExpressions: m } = (0, e1.nr)(h),
        f = null != h && 0 === (0, e2.aG)(h.premiumTier) && !h.features.has(ep.GuildFeatures.MORE_STICKERS);
    return (i.useEffect(() => {
        m &&
            f &&
            a &&
            ((0, y.zV)(ep.HAw.PREMIUM_GUILD_UPSELL_VIEWED, {
                location: u,
                guild_id: h?.id,
                channel_id: r?.id,
                type: "Expression Picker Inline Sticker Upsell",
                location_stack: c,
            }),
            o(!0));
    }, [f, h, r, u, a, o, c, m]),
    null != h && m)
        ? f
            ? (0, l.jsxs)("div", {
                  className: s()(e3.UX, t),
                  onKeyDown: (e) => e.stopPropagation(),
                  children: [
                      (0, l.jsx)(eY.BoostTier2SimpleIcon, { size: "md", color: "currentColor", className: e3.Kk }),
                      (0, l.jsx)(eR.E, {
                          color: "interactive-text-default",
                          className: e3.rf,
                          variant: "body-sm/normal",
                          children: ex.intl.format(ex.t.AXWla1, { count: (0, e2.aG)(ep.TVA.TIER_1) }),
                      }),
                      (0, l.jsx)(eX.Q, {
                          variant: "primary",
                          text: ex.intl.string(ex.t["Gb+BJD"]),
                          onClick: function () {
                              null != h &&
                                  (0, eJ.A)({
                                      analyticsLocations: c,
                                      analyticsSourceLocation: u,
                                      guild: h,
                                      perks: (0, e5.q5)(),
                                  });
                          },
                      }),
                  ],
              })
            : (0, l.jsxs)("div", {
                  className: s()(e3.UX, t),
                  onKeyDown: (e) => e.stopPropagation(),
                  children: [
                      (0, l.jsx)(ea.StickerIcon, {
                          size: "custom",
                          color: "currentColor",
                          className: e3.Kk,
                          width: 20,
                          height: 20,
                      }),
                      (0, l.jsx)(eR.E, {
                          color: "interactive-text-default",
                          className: e3.rf,
                          variant: "body-sm/normal",
                          children: ex.intl.string(ex.t.S83wgh),
                      }),
                      (0, l.jsx)(eX.Q, {
                          variant: "primary",
                          text: ex.intl.string(ex.t.bwNjug),
                          onClick: function () {
                              ((0, B.v8)(), e0.A.open(n, ep.BEX.STICKERS, u));
                          },
                      }),
                  ],
              })
        : null;
};
var e6 = n(240864),
    e4 = n(89366),
    e7 = n(202639);
function e9(e) {
    let {
            canUseStickersEverywhere: t,
            listRef: n,
            searchQuery: r,
            categories: s,
            sectionHeaderHeight: a,
            sectionFooterHeight: o,
            className: c,
        } = e,
        { location: d } = (0, U.p)(),
        { analyticsLocations: h } = (0, W.Ay)(V.A.STICKER_PICKER),
        [m, f] = i.useState(!1),
        p = i.useMemo(() => s.map((e) => ({ isNitroLocked: !0 === e.isNitroLocked })), [s]),
        g = i.useCallback(
            (e) => {
                te({
                    listRef: n,
                    searchQuery: r,
                    nitroLockedSectionStates: p,
                    scrollTop: e,
                    sectionHeaderHeight: a,
                    sectionFooterHeight: o,
                    setShowUpsell: f,
                });
            },
            [n, p, r, o, a],
        ),
        x = m && "" === r;
    if (
        (i.useEffect(() => {
            !x ||
                t ||
                u.Fr ||
                (z.default.track(ep.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: eD.e.STICKER_PICKER_FLOATING_UPSELL,
                    location: d,
                    location_stack: h,
                }),
                (0, eL.sq)(ep.U7l.PREMIUM_UPSELL_VIEWED, h, () => (0, eP.uq)(eD.e.STICKER_PICKER_FLOATING_UPSELL)));
        }, [d, h, t, x]),
        t || u.Fr)
    )
        return { onScroll: g, upsell: null };
    let S = ex.intl.format(ex.t.eontIh, {
            nitroTierName: (0, e$.Dd)(eD.PremiumTypes.TIER_2),
            onClick: () => {
                (z.default.track(ep.HAw.PREMIUM_PROMOTION_OPENED, {
                    location_section: ep.JJy.STICKER_PICKER_FLOATING_UPSELL,
                }),
                    X(!0));
            },
        }),
        E = (0, e$.LE)((0, e4.qD)(), eD.pe.TIER_2) ?? ex.intl.string(ex.t.BmJkbd);
    return {
        onScroll: g,
        upsell: (0, l.jsx)(e7.d, {
            className: c,
            showUpsell: x,
            text: S,
            button: E,
            buttonAnalyticsObject: { section: ep.JJy.STICKER_PICKER_FLOATING_UPSELL },
        }),
    };
}
let te = (0, a.throttle)(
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
            { areOnlyNitroLockedSectionsVisible: o } = (0, e6.s)({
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
var tt = n(307301),
    tn = n(371680),
    tl = n(683522);
let ti = (0, q.xI)(M.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_PRIMARY_DIMENSIONS),
    tr = (0, q.xI)(M.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_SECONDARY_DIMENSIONS),
    ts = i.memo(function (e) {
        let { stickersGrid: t } = e,
            n = F.bM.useStore((e) => e.inspectedExpressionPosition),
            r = i.useMemo(() => {
                let { rowIndex: e, columnIndex: l } = n,
                    i = t[e]?.[l];
                if (null == i) return null;
                switch (i.type) {
                    case ee.op.CREATE_STICKER:
                        return { guild_id: i.guild_id, name: i.name };
                    case ee.op.STICKER:
                        return i.sticker;
                    default:
                        return null;
                }
            }, [t, n]);
        if (null == r) return null;
        let { graphic: s, title: a } = (function (e) {
                let t = null,
                    n = null;
                if ((!(0, em.FD)(e) && !(0, em.Xw)(e)) || (0, em.Xw)(e)) {
                    let i = eh.A.getGuild(e.guild_id);
                    null != i &&
                        ((t = ex.intl.format(ex.t.cZOkbs, { source: i.name })), (n = (0, l.jsx)(eu.A, { guild: i })));
                } else if ((0, em.FD)(e)) {
                    let i = w.A.getStickerPack(e.pack_id);
                    null != i &&
                        ((t = ex.intl.format(ex.t.cZOkbs, { source: i.name })),
                        (n = (0, l.jsx)(ef.A, { size: tr, sticker: (0, em.Id)(i), disableAnimation: !0 })));
                }
                return { title: t, graphic: n };
            })(r),
            o =
                (0, em.FD)(r) || (0, em.Xw)(r)
                    ? (0, l.jsx)(ef.A, { isInteracting: !0, size: ti, sticker: r, disableAnimation: !0 })
                    : (0, l.jsx)("div", {
                          className: tl.P,
                          children: (0, l.jsx)(tt.PlusSmallIcon, {
                              size: "md",
                              color: "currentColor",
                              className: tl.K,
                          }),
                      });
        return (0, l.jsx)(tn.A, {
            graphicPrimary: o,
            graphicSecondary: s,
            titlePrimary: r.name,
            titleSecondary: (0, em.FD)(r) || (0, em.Xw)(r) ? a : null,
        });
    });
var ta = n(140735),
    to = n(194261),
    tu = n(442433),
    tc = n(304072),
    td = n(513902);
let th = function (e) {
    let { size: t } = e;
    return (0, l.jsx)("div", {
        className: td.G,
        style: { width: t, height: t },
        children: (0, l.jsx)(to.LockIcon, { size: "xxs", color: "currentColor", className: td.I }),
    });
};
var tm = n(777371);
let tf = i.memo(function (e) {
    let {
            isDisplayingIndividualStickers: t = !1,
            preferAnimation: r = !0,
            getStickerItemProps: o,
            getStickerRowProps: u,
            gutterWidth: c,
            inspectedStickerPosition: d,
            isScrolling: h,
            isUsingKeyboardNavigation: p,
            onInspect: g,
            onSelect: x,
            rowIndex: S,
            stickerClassName: E,
            stickerDescriptors: y,
            stickerPadding: C,
            stickerSize: A,
            ownedStickerPacks: I,
            enlargeOnInteraction: b = !1,
            channel: N,
            currentUser: v,
            checkSendability: T = !0,
            isSectionNitroLocked: k = !1,
        } = e,
        { location: _ } = (0, U.p)(),
        j = A + 2 * C,
        R = i.useMemo(
            () => ({
                gridColumnGap: c,
                gridTemplateColumns: `repeat(auto-fill, ${j}px)`,
                height: j,
                paddingRight: t ? void 0 : j,
            }),
            [t, c, j],
        ),
        w = i.useMemo(() => ({ width: A, height: A, padding: C }), [C, A]),
        [O, L] = (0, tc.A)(null, 300);
    return (0, l.jsx)("div", {
        className: tm.nM,
        style: R,
        ...u?.(S),
        children: y.map((e) => {
            let u = e.visibleRowIndex === d?.rowIndex && e.columnIndex === d?.columnIndex,
                c = e.type === ee.op.STICKER && b && u,
                y = (0, a.throttle)(() => {
                    h?.current === !0 || p?.current === !0 || u || g?.(e);
                }, 250),
                { ref: C, tabIndex: j, onFocus: R, ...P } = o?.(e.columnIndex, S) ?? {};
            switch (e.type) {
                case ee.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...P,
                            children: (0, l.jsxs)(f.D, {
                                "aria-label": e.name,
                                className: s()(tm.wP, E, { [tm.Kj]: u }),
                                innerRef: C,
                                tabIndex: j,
                                onFocus: R ?? y,
                                onMouseMove: y,
                                onClick: function () {
                                    e.type === ee.op.CREATE_STICKER &&
                                        (z.default.track(ep.HAw.OPEN_MODAL, {
                                            type: ep.JJy.CREATE_STICKER_MODAL,
                                            location: _,
                                        }),
                                        (0, m.mM)(async () => {
                                            let { default: t } = await Promise.all([
                                                n.e(860350),
                                                n.e(142753),
                                                n.e(207998),
                                                n.e(699733),
                                                n.e(689827),
                                                n.e(268582),
                                                n.e(480436),
                                                n.e(848625),
                                                n.e(883952),
                                                n.e(66580),
                                                n.e(50342),
                                                n.e(420643),
                                                n.e(1795),
                                                n.e(429143),
                                            ]).then(n.bind(n, 445002));
                                            return (n) => (0, l.jsx)(t, { guildId: e.guild_id, ...n });
                                        }));
                                },
                                style: w,
                                children: [
                                    !b && (0, l.jsx)("div", { className: tm.fw }),
                                    (0, l.jsx)("div", {
                                        className: tm.P0,
                                        children: (0, l.jsx)(tt.PlusSmallIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: tm.Kk,
                                        }),
                                    }),
                                    (0, l.jsx)(eR.E, {
                                        color: "interactive-text-active",
                                        variant: "body-xs/normal",
                                        children: ex.intl.string(ex.t["+nEuqr"]),
                                    }),
                                ],
                            }),
                        },
                        e.guild_id,
                    );
                case ee.op.STICKER: {
                    let a = (T ? (0, eF.W$)(e.sticker, v, N) : eF.Ux.SENDABLE) !== eF.Ux.SENDABLE && !k,
                        o = t && null != I && (0, em.FD)(e.sticker) && !I.has(e.sticker.pack_id);
                    return (0, i.createElement)(
                        "div",
                        { ...P, key: e.sticker.id },
                        (0, l.jsxs)(f.D, {
                            className: s()(tm.yI, E, { [tm.PV]: u, [tm.TV]: O === e.sticker.id }),
                            innerRef: C,
                            tabIndex: j,
                            onFocus: R ?? y,
                            onMouseMove: y,
                            onClick: function (t) {
                                if (h?.current === !0 || p?.current === !0) return;
                                let n = t.altKey;
                                (n && e.type === ee.op.STICKER && !(0, em.o1)(e.sticker.id) && L(e.sticker.id),
                                    x?.(e, n));
                            },
                            onContextMenu: function (e) {
                                (0, tu.L3)(e, async () => {
                                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                        n.bind(n, 233503),
                                    );
                                    return (t) => (0, l.jsx)(e, { ...t });
                                });
                            },
                            style: w,
                            "data-type": en.g.STICKER,
                            "data-id": e.sticker.id,
                            "data-name": e.sticker.name,
                            "data-format-type": e.sticker.format_type,
                            children: [
                                (0, l.jsx)(ta.A, { children: (0, ef.h)(e.sticker) }),
                                (0, l.jsxs)("div", {
                                    "aria-hidden": !0,
                                    children: [
                                        !b && (0, l.jsx)("div", { className: tm.fw }),
                                        (0, l.jsx)(ef.A, {
                                            className: s()(tm.SI, {
                                                [tm.ot]:
                                                    b && !u && null != d && -1 !== d.rowIndex && -1 !== d.columnIndex,
                                                [tm.Q$]: c,
                                                [tm.UK]: a,
                                            }),
                                            disableAnimation: !u && !r,
                                            enlargeOnInteraction: b,
                                            isInteracting: u,
                                            maskAsset: u,
                                            sticker: e.sticker,
                                            size: A,
                                        }),
                                        o ? (0, l.jsx)(th, { size: 20 }) : null,
                                        a
                                            ? (0, l.jsx)("div", {
                                                  className: tm.MC,
                                                  children: (0, l.jsx)(to.LockIcon, {
                                                      size: "xs",
                                                      color: "currentColor",
                                                      className: tm.hz,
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
function tp(e) {
    let { descriptor: t, currentUser: n, channel: l, onSelect: i } = e;
    switch ((0, eF.W$)(t.sticker, n, l)) {
        case eF.Ux.SENDABLE:
            i(t);
            break;
        case eF.Ux.SENDABLE_WITH_PREMIUM:
            (z.default.track(ep.HAw.PREMIUM_PROMOTION_OPENED, {
                location_section: ep.JJy.STICKER_PICKER_UPSELL,
                location_object: ep.ZSU.STICKER,
            }),
                X(!0));
        case eF.Ux.SENDABLE_WITH_BOOSTED_GUILD:
        case eF.Ux.NONSENDABLE:
    }
}
var tg = n(457231);
let tx = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tS = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    tE = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    ty = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    tC = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tA = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_BOTTOM),
    tI = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    tb = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    tN = (0, q.xI)(M.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    tv = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    tT = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    tk = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    t_ = tv + 2 + tk,
    tj = tT + 2 + tk,
    tR = [tE, tC, tA, tI],
    tw = [ty, tC, tA, tI],
    tO = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    tL = "sticker-search-nitro",
    tP = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function tM(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: tg.yB,
        children: tP.map((e) =>
            (0, l.jsx)(
                f.D,
                {
                    className: tg.x_,
                    onClick: () => t(e),
                    children: (0, l.jsx)(eR.E, { variant: "body-sm/normal", color: "text-default", children: e }),
                },
                e,
            ),
        ),
    });
}
function tD(e, t) {
    return null != t && 0 !== t.sendableWithPremium.length && e === +(t.sendable.length > 0);
}
function tU(e, t) {
    return null != t && 0 === e && t.sendable.length > 0 && t.sendableWithPremium.length > 0;
}
let tV = function (e) {
    let {
            collapsedStickersCategories: t,
            gridWidth: n,
            filteredStickers: r,
            getStickerItemProps: a,
            getStickerRowProps: o,
            gutterWidth: u,
            isUsingKeyboardNavigation: c,
            onSelectSticker: h,
            rowCount: m,
            rowCountBySection: f,
            stickersCategories: p,
            stickersGrid: g,
            channel: x,
            ref: S,
        } = e,
        E = i.useRef(!1),
        y = i.useRef(null),
        [C, A] = F.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], P.x),
        { analyticsLocations: I } = (0, W.Ay)(V.A.STICKER_PICKER),
        b = (0, B.RQ)((e) => e.searchQuery),
        N = (0, d.bG)([w.A], () => w.A.getPremiumPacks()),
        v = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        T = e$.Ay.canUseCustomStickersEverywhere(v),
        [k, _] = i.useState(0),
        {
            renderRow: j,
            renderSection: R,
            renderSectionFooter: O,
            sectionFooterHeight: L,
            renderSectionHeader: M,
            sectionHeaderHeight: D,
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
                    stickersGrid: m,
                    stickersCategories: f,
                    filteredStickers: p,
                    ownedStickerPacks: g,
                    channel: x,
                    currentUser: S,
                    activeSectionIndex: E,
                } = e,
                y = (0, U.p)(),
                { handleStickerInspect: C, handleSelect: A } = (function (e) {
                    let { onSelectSticker: t, channel: n, currentUser: l } = e,
                        r = (0, U.p)(),
                        s = (0, B.RQ)((e) => e.searchQuery);
                    return {
                        handleStickerInspect: i.useCallback((e) => {
                            let { visibleRowIndex: t, columnIndex: n, gridSectionIndex: l } = e;
                            (F.bM.setActiveCategoryIndex(l),
                                F.bM.setInspectedExpressionPosition(n, t, en.t.MOUSE_EVENT),
                                e.type === ee.op.STICKER && F.bM.setSearchPlaceholder(e.sticker.name));
                        }, []),
                        handleSelect: i.useCallback(
                            (e, i) => {
                                if (e.type !== ee.op.STICKER) return;
                                let { sticker: a } = e;
                                if (null == a) return;
                                let o = {
                                    ...r.location,
                                    object: "" === s ? ep.ZSU.STICKER_PICKER_VIEW_ALL : ep.ZSU.STICKER_SEARCH_VIEW_ALL,
                                };
                                (0, eF.W$)(a, l, n) !== eF.Ux.SENDABLE
                                    ? tp({ descriptor: e, currentUser: l, channel: n, onSelect: t })
                                    : i
                                      ? (0, em.o1)(a.id)
                                          ? (0, eQ.vr)(a.id)
                                          : ((0, J.Dt)({ sticker: a, location: { ...o, object: ep.ZSU.STICKER } }),
                                            (0, eQ.uK)(a.id))
                                      : t(e);
                            },
                            [r.location, s, l, n, t],
                        ),
                    };
                })({ onSelectSticker: r, channel: x, currentUser: S }),
                [I, b] = i.useState(!1),
                N = i.useCallback((e) => {
                    G.tP.updateSetting(Array.from(e));
                }, []),
                v = i.useCallback(
                    (e) => {
                        let t = m[e],
                            i = t?.[0]?.gridSectionIndex,
                            r = null != i && (tD(i, p) || (null == p && f[i]?.isNitroLocked === !0));
                        return null != t
                            ? (0, l.jsx)(
                                  tf,
                                  {
                                      getStickerItemProps: a,
                                      getStickerRowProps: o,
                                      gutterWidth: u,
                                      inspectedStickerPosition: c,
                                      isScrolling: d,
                                      isUsingKeyboardNavigation: h,
                                      onInspect: C,
                                      onSelect: A,
                                      rowIndex: e,
                                      stickerClassName: tg.yI,
                                      stickerDescriptors: t,
                                      stickerSize: n > tx ? tv : tT,
                                      stickerPadding: 1,
                                      preferAnimation: n <= tS,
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
                    [m, a, o, u, c, d, h, C, A, n, g, x, S, p, f],
                ),
                T = i.useCallback(
                    (e) => {
                        let t = f[e],
                            n = f[e + 1];
                        return t?.isNitroLocked === !0 && (null == n || !0 !== n.isNitroLocked);
                    },
                    [f],
                ),
                k = i.useCallback(
                    (e) => {
                        let t = f[e],
                            n = f[e + 1];
                        return t?.isNitroLocked !== !0 && n?.isNitroLocked === !0;
                    },
                    [f],
                ),
                _ = i.useCallback(
                    (e, t) => {
                        let n = f[e],
                            i = tD(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && T(e));
                        return null == p || r
                            ? (0, l.jsx)(
                                  "div",
                                  { role: "rowgroup", className: s()({ [tg.cW]: r, [tg.fV]: a }), children: t },
                                  e,
                              )
                            : t;
                    },
                    [p, f, T],
                ),
                j = i.useCallback(
                    function (e) {
                        let { isStickerPack: n = !0 } =
                                arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                            l = new Set(t),
                            i = t.has(e);
                        (i ? l.delete(e) : l.add(e),
                            z.default.track(ep.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: y?.location,
                                tab: eg.kx.STICKER,
                                collapsed: !i,
                                sticker_pack_id: n ? e : null,
                            }),
                            N(l));
                    },
                    [y, t, N],
                ),
                R = i.useCallback(
                    (e) => {
                        let n = f[e];
                        if (null != p) {
                            let { sendable: n, sendableWithPremium: i } = p;
                            if (0 === e && n.length > 0) return null;
                            if (tD(e, p)) {
                                let n = E === e;
                                return (0, l.jsx)(
                                    eq.A,
                                    {
                                        className: s()(tg.jH, tg.M0, { [tg.RA]: !n, [tg.sp]: n }),
                                        "aria-label": ex.intl.string(ex.t.pAF6xE),
                                        icon: (0, l.jsx)(eO.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(tL),
                                        onClick: () => j(tL, { isStickerPack: !1 }),
                                        children: ex.intl.string(ex.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            }
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: tg.yF, children: (0, l.jsx)(eG.c, {}) }) : null,
                                    (0, l.jsx)(
                                        eq.A,
                                        {
                                            className: tg.jH,
                                            "aria-label": ex.intl.string(ex.t.wbfJFh),
                                            children: ex.intl.string(ex.t["05Z/0l"]),
                                        },
                                        "stickers-you-might-like-header",
                                    ),
                                ],
                            });
                        }
                        let i = f[e]?.isNitroLocked === !0,
                            r = s()(tg.jH, tg.M0, { [tg.RA]: i && E !== e, [tg.sp]: i && E === e });
                        switch (n.type) {
                            case ee.Z2.FAVORITE:
                                return (0, l.jsx)(
                                    eq.A,
                                    {
                                        className: r,
                                        "aria-label": ex.intl.formatToPlainString(ex.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(ei.StarIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        onClick: () => j(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case ee.Z2.RECENT:
                                return (0, l.jsx)(
                                    eq.A,
                                    {
                                        className: r,
                                        "aria-label": ex.intl.formatToPlainString(ex.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(er.ClockIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        onClick: () => j(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case ee.Z2.GUILD:
                            case ee.Z2.EMPTY_GUILD_UPSELL: {
                                let e = eh.A.getGuild(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    eq.A,
                                    {
                                        className: r,
                                        "aria-label": ex.intl.formatToPlainString(ex.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(eu.A, { guild: e, height: 16, width: 16 }),
                                        isCollapsed: t.has(e.id),
                                        onClick: () => j(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                            case ee.Z2.PACK: {
                                let e = w.A.getStickerPack(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    eq.A,
                                    {
                                        className: r,
                                        "aria-label": ex.intl.formatToPlainString(ex.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(ef.A, {
                                            disableAnimation: !0,
                                            size: 12,
                                            sticker: (0, em.Id)(e),
                                        }),
                                        isCollapsed: t.has(e.id),
                                        onClick: () => j(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                        }
                    },
                    [E, t, p, f, j],
                ),
                O = i.useCallback(
                    (e) => {
                        if (null != p) {
                            let { sendable: t, sendableWithPremium: n } = p;
                            return 0 === e && t.length > 0
                                ? 0
                                : tD(e, p)
                                  ? tN + 16
                                  : tN + (t.length > 0 && n.length > 0 ? tb : 0);
                        }
                        return tN + 16 * (f[e]?.isNitroLocked === !0);
                    },
                    [p, f],
                );
            return {
                renderRow: v,
                renderSection: _,
                renderSectionHeader: R,
                sectionHeaderHeight: O,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return tD(e, p)
                                ? (0, l.jsx)("div", { className: tg.pQ })
                                : tU(e, p)
                                  ? (0, l.jsx)(eZ.A, { className: tg.$2 })
                                  : null;
                        let n = f[e],
                            i = t.has(n.id),
                            r =
                                n.type !== ee.Z2.EMPTY_GUILD_UPSELL || i
                                    ? null
                                    : (0, l.jsx)(
                                          e8,
                                          {
                                              className: tg.Ij,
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
                                ? (s = (0, l.jsx)(eZ.A, { className: tg.$2 }))
                                : T(e) && (s = (0, l.jsx)("div", { className: tg.pQ })),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [f, t, p, x, I, k, T],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return tD(e, p) ? 33 : 41 * !!tU(e, p);
                        let n = f[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== ee.Z2.EMPTY_GUILD_UPSELL || l || (i += tO),
                            k(e) ? (i += 41) : T(e) && (i += 33),
                            i
                        );
                    },
                    [p, f, t, k, T],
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
            inspectedStickerPosition: A,
            filteredStickers: r,
            ownedStickerPacks: i.useMemo(() => new Set(N.map((e) => e.id)), [N]),
            channel: x,
            currentUser: v,
            activeSectionIndex: k,
        }),
        { onScroll: q, upsell: Z } = e9({
            canUseStickersEverywhere: T,
            listRef: y,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: D,
            sectionFooterHeight: L,
        });
    i.useEffect(() => {
        q(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [q, f]);
    let $ = (0, K.Fk)({
            activeCategoryIndex: C,
            isScrolling: E,
            listRef: y,
            onActiveCategoryIndexChange: F.bM.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: b,
        }),
        Q = i.useCallback((e) => {
            let t = y.current?.getSectionDescriptors();
            null == t ||
                _(
                    Math.max(
                        t.findLastIndex((t) => t.offset.top <= e),
                        0,
                    ),
                );
        }, []);
    i.useLayoutEffect(() => {
        Q(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [Q, r, f]);
    let Y = i.useCallback(
        (e) => {
            ($(e), Q(e), q(e));
        },
        [$, q, Q],
    );
    return (
        (0, K.FV)({ searchQuery: b, activeCategoryIndex: C, listRef: y }),
        i.useImperativeHandle(
            S,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.scrollTo(...t);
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
        (0, l.jsx)(W.f5, {
            value: I,
            children: (0, l.jsxs)("div", {
                className: tg.iE,
                children: [
                    (0, l.jsxs)("div", {
                        className: tg.AD,
                        children: [
                            null != r && 0 === r.sendable.length && 0 === r.sendableWithPremium.length
                                ? (0, l.jsx)(eH.A, {
                                      message: ex.intl.string(ex.t["zc+LQd"]),
                                      className: tg.__invalid_noSearchResultsContainer,
                                      suggestions: (0, l.jsx)(tM, { onSuggestionClick: (e) => (0, B.Ri)(e, !0) }),
                                  })
                                : (0, l.jsx)(ez.A, {
                                      role: "none presentation",
                                      listPadding: null != r ? tw : tR,
                                      onScroll: Y,
                                      renderRow: j,
                                      renderSection: R,
                                      renderSectionHeader: M,
                                      renderSectionFooter: O,
                                      rowCount: m,
                                      rowCountBySection: f,
                                      rowHeight: n > tx ? t_ : tj,
                                      sectionHeaderHeight: D,
                                      sectionFooterHeight: L,
                                      stickyHeaders: !0,
                                      ref: y,
                                  }),
                            Z,
                        ],
                    }),
                    (0, l.jsx)(ts, { stickersGrid: g }),
                ],
            }),
        })
    );
};
var tW = n(602034),
    tF = n(683438),
    tB = n(909802);
let tK = function (e) {
    let { onKeyDown: t, stickersListRef: n, channel: r, ref: s } = e,
        a = (0, R.ZO)(r),
        o = i.useRef(null),
        { searchQuery: u, isSearchSuggestion: c } = (0, B.RQ)(
            (e) => ({ searchQuery: e.searchQuery, isSearchSuggestion: e.isSearchSuggestion }),
            P.x,
        ),
        d = F.bM.useStore((e) => e.searchPlaceholder),
        [h, m] = F.bM.useStore((e) => [e.inspectedExpressionPosition, e.hasInteracted], P.x),
        f = i.useCallback(
            (e) => {
                (F.bM.setActiveCategoryIndex("" === e ? 0 : -1),
                    F.bM.setInspectedExpressionPosition(0, 0),
                    F.bM.setSearchPlaceholder(null),
                    (0, B.Ri)(e),
                    n.current?.scrollTo(0));
            },
            [n],
        ),
        p = i.useCallback(() => {
            f("");
        }, [f]);
    return (
        i.useImperativeHandle(s, () => ({ focus: () => o.current?.focus() })),
        i.useLayoutEffect(() => {
            c && o.current?.focus();
        }, [c]),
        (0, l.jsx)("div", {
            className: tB.i,
            children: (0, l.jsx)(tF.I, {
                autoFocus: a,
                disabled: !a,
                query: u,
                ref: o,
                placeholder: d ?? (a ? ex.intl.string(ex.t.dt5h1C) : ex.intl.string(ex.t["Pck/4U"])),
                onClear: p,
                onKeyDown: t,
                onChange: f,
                inputProps: {
                    "aria-haspopup": "grid",
                    "aria-controls": eM.lq,
                    "aria-expanded": !0,
                    ...(m ? { "aria-activedescendant": (0, tW.Aq)(eM.lq, h.columnIndex, h.rowIndex) } : void 0),
                },
            }),
        })
    );
};
n(321073);
var tG = n(53799);
function tH(e, t, n) {
    if ("" === e) return null;
    let l = [],
        i = [];
    return (
        tG.Ay.queryStickers([e], !0)
            .map((e) => {
                let { sticker: t } = e;
                return t;
            })
            .forEach((e) => {
                let r = (0, eF.W$)(e, t, n);
                r === eF.Ux.SENDABLE ? l.push(e) : r === eF.Ux.SENDABLE_WITH_PREMIUM && i.push(e);
            }),
        { sendable: l, sendableWithPremium: i }
    );
}
var tz = n(95278),
    tq = n(401507);
function tZ(e) {
    let { onUpsellClicked: t } = e,
        { location: n } = (0, U.p)(),
        { analyticsLocations: i } = (0, W.Ay)(V.A.STICKER_PICKER),
        r = (0, B.RQ)((e) => e.searchQuery);
    return (0, l.jsx)(tq.A, {
        title: ex.intl.string(ex.t.Eukdgl),
        description: ex.intl.string(ex.t.sMmd7s),
        analyticsLocationSection: ep.JJy.STICKER_PICKER_UPSELL,
        onClose: () => X(!1),
        onUpsellClicked: t,
        upsellViewedTrackingData: {
            type: eD.e.STICKER_PICKER_UPSELL,
            location: { ...n, object: ep.ZSU.STICKER },
            location_stack: i,
            sku_id: (0, e$.mH)(e$.Ay.getSkuIdForPremiumType(eD.PremiumTypes.TIER_2)),
            has_search_query: "" !== r,
        },
        graphic: (0, l.jsx)(tz.n, { alt: "", ariaHidden: !0 }),
        useNitroGradient: !0,
    });
}
var t$ = n(970099);
let tQ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tY = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    tX = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tJ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    t0 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    t1 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    t2 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    t5 = t1 + 2,
    t3 = t2 + 2,
    t8 = L()(J.Qz, 200),
    t6 = L()(J.HA, 200);
function t4(e) {
    let { containerWidth: t, channel: r, onSelectSticker: s, closePopout: a, ref: o } = e,
        { location: u } = (0, U.p)(),
        { analyticsLocations: c } = (0, W.Ay)(V.A.STICKER_PICKER),
        h = i.useRef(null),
        f = i.useRef(null),
        p = i.useRef(null),
        g = Y((e) => e.showPremiumUpsell),
        [x, S] = (0, B.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], P.x),
        E = i.useRef("");
    i.useImperativeHandle(o, () => ({ onPickerOpen: eu }));
    let y = (0, R.pD)(r),
        C = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        A = eK(y, C, r),
        I = 0 === A.filter((e) => e.type !== ee.Z2.EMPTY_GUILD_UPSELL).length,
        b = (0, K.oV)({
            gridWrapperRef: h,
            containerWidth: t,
            showingEmptyState: I,
            listPaddingLeft: tY,
            listScrollbarWidth: 8,
        }),
        N = G.tP.useSetting(),
        v = i.useMemo(() => new Set(N), [N]),
        T = i.useMemo(() => tH(x, C, r), [x, C, r]),
        k = (0, R.Gc)(),
        _ = (0, R.UT)(),
        j = (0, d.cf)([w.A], () => w.A.getAllGuildStickers()),
        { sendable: O = [], sendableWithPremium: L = [] } = T ?? {},
        M = O.length + L.length,
        D = i.useCallback(
            (e) => {
                ("" === x ? (0, J.ry)(e) : (0, J.nQ)(e, x, M), s(e.sticker, ee.D6.STICKER_PICKER));
            },
            [s, x, M],
        ),
        q = null != b && b > tQ,
        {
            rowCount: Z,
            rowCountBySection: $,
            stickersGrid: Q,
            gutterWidth: et,
            columnCounts: en,
        } = (0, R._c)({
            filteredStickers: T,
            stickersCategories: A,
            collapsedStickersCategories: v,
            collapsePremiumSearchSection: v.has(tL),
            listWidth: b,
            listPaddingRight: tX,
            stickerNodeMargin: q ? tJ : t0,
            stickerNodeWidth: q ? t5 : t3,
        }),
        {
            getItemProps: ei,
            getRowProps: er,
            gridContainerProps: es,
            handleGridContainerKeyDown: ea,
            isUsingKeyboardNavigation: eo,
        } = el({
            columnCounts: en,
            stickersListRef: f,
            stickersGrid: Q,
            onGridItemSelect: i.useCallback(
                (e, t) => {
                    let { location: i } = t;
                    switch (e.type) {
                        case ee.op.CREATE_STICKER:
                            (z.default.track(ep.HAw.OPEN_MODAL, { type: ep.JJy.CREATE_STICKER_MODAL, location: u }),
                                (0, m.mM)(async () => {
                                    let { default: t } = await Promise.all([
                                        n.e(860350),
                                        n.e(142753),
                                        n.e(207998),
                                        n.e(699733),
                                        n.e(689827),
                                        n.e(268582),
                                        n.e(480436),
                                        n.e(848625),
                                        n.e(883952),
                                        n.e(66580),
                                        n.e(50342),
                                        n.e(420643),
                                        n.e(1795),
                                        n.e(429143),
                                    ]).then(n.bind(n, 445002));
                                    return (n) => (0, l.jsx)(t, { guildId: e.guild_id, ...n });
                                }));
                            break;
                        case ee.op.STICKER:
                            if (null == e.sticker) break;
                            tp({ descriptor: e, currentUser: C, channel: r, onSelect: D });
                    }
                },
                [u, C, r, D],
            ),
            store: F.bM,
            setInspectedStickerPosition: F.bM.setInspectedExpressionPosition,
            gridNavigatorId: eM.lq,
        });
    function eu() {
        let e = r.getGuildId(),
            n = [];
        null !== e && (n = w.A.getStickersByGuildId(e) ?? []);
        let l = 0;
        (null != j &&
            [...j.values()].forEach((e) => {
                l += e.length;
            }),
            (0, J.p4)({
                containerWidth: t,
                favoriteStickers: k,
                frequentlyUsedStickers: _,
                guildStickers: n,
                stickersTotal: l,
            }));
    }
    return (
        i.useEffect(
            () => () => {
                (F.bM.resetStoreState(), X(!1));
            },
            [],
        ),
        i.useEffect(() => {
            ("" === E.current && "" !== x && (0, J.Fg)(), (E.current = x));
        }, [x]),
        i.useEffect(() => {
            0 === M ? t8(x) : t6(x, M, S);
        }, [x, M, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsxs)(W.f5, {
            value: c,
            children: [
                (0, l.jsx)("div", {
                    className: t$.wx,
                    children: (0, l.jsx)(tK, { ref: p, onKeyDown: ea, stickersListRef: f, channel: r }),
                }),
                I
                    ? (0, l.jsx)(eW, { className: t$.p$ })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)("div", {
                                  ref: h,
                                  className: t$.AD,
                                  id: eM.lq,
                                  ...es,
                                  children:
                                      null != b
                                          ? (0, l.jsx)(tV, {
                                                ref: f,
                                                collapsedStickersCategories: v,
                                                filteredStickers: T,
                                                getStickerItemProps: ei,
                                                getStickerRowProps: er,
                                                gridWidth: b,
                                                gutterWidth: et,
                                                isUsingKeyboardNavigation: eo,
                                                onSelectSticker: D,
                                                rowCount: Z,
                                                rowCountBySection: $,
                                                stickersCategories: A,
                                                stickersGrid: Q,
                                                channel: r,
                                            })
                                          : null,
                              }),
                              (0, l.jsx)(e_, { stickersListRef: f, stickersCategories: A }),
                          ],
                      }),
                g && (0, l.jsx)(tZ, { onUpsellClicked: a }),
            ],
        })
    );
}
let t7 = function (e) {
    let { ref: t, ...n } = e;
    return (
        (0, R.XQ)(),
        (0, l.jsx)("div", {
            className: t$.iE,
            id: eM.GX,
            "aria-labelledby": eM.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(D.y, { className: t$.Mz }) : (0, l.jsx)(t4, { ...n, ref: t }),
        })
    );
};
var t9 = n(964404),
    ne = n(712687),
    nt = n(188567),
    nn = n(49999),
    nl = n(732139),
    ni = n(307731),
    nr = n(818625);
let ns = 498 + nl.as.MEDIUM,
    na = i.memo(function (e) {
        let { isActive: t, className: n, viewType: i, autoFocus: r = !1, "aria-controls": a, ...o } = e;
        return (0, l.jsx)(f.D, {
            role: "tab",
            autoFocus: r,
            "aria-controls": t ? a : void 0,
            ...o,
            onClick: () => {
                (y.Ay.trackWithMetadata(ep.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: i, badged: !1 }), (0, B.U)(i));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(n, nr.oi, nr.pc, { [nr.Mv]: t }),
        });
    }),
    no = i.memo(function (e) {
        let {
                returnRef: t,
                positionTargetRef: n,
                hideGifFavorites: r,
                onSelectGIF: a,
                onSelectEmoji: f,
                onSelectSticker: O,
                onSelectSound: L,
                channel: P,
                type: M,
                position: D,
                align: U,
                positionLayerClassName: V,
                closeOnModalOuterClick: W = !1,
                parentModalKey: F,
            } = e,
            K = i.useRef(null),
            G = i.useRef(!1),
            H = i.useRef(null),
            z = i.useRef(null),
            { drawerWidth: q, handleDrawerResizeHandleMouseDown: Z } = (function (e) {
                let { positionContainerRef: t, drawerRef: n, orientation: l } = e,
                    r = (0, d.bG)([t9.Ay], () => t9.Ay.expressionPickerWidth),
                    [s, a] = i.useState(window.innerWidth),
                    [u, c] = i.useState(r ?? eg.wp.MIN),
                    h = i.useMemo(() => {
                        switch (u) {
                            case eg.wp.MIN:
                                return 498;
                            case eg.wp.MAX:
                                return null;
                            default:
                                return u;
                        }
                    }, [u]),
                    m = i.useCallback(
                        (e) => {
                            let t = e >= s ? eg.wp.MAX : e <= 498 ? eg.wp.MIN : e;
                            (null == t && null != n.current && (n.current.style.width = ""),
                                x.Ay.updatedUnsyncedSettings({ expressionPickerWidth: t }),
                                c(t));
                        },
                        [n, s],
                    ),
                    f = (0, E.A)({
                        initialElementDimension: h,
                        maxDimension: s,
                        minDimension: 498,
                        resizableDomNodeRef: n,
                        onElementResize: m,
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
                                (e.stopPropagation(), null != t.current && a(t.current.offsetWidth), f(e));
                            },
                            [t, f],
                        ),
                    }
                );
            })({
                positionContainerRef: K,
                drawerRef: z,
                orientation: "left" === U ? E.R.HORIZONTAL_RIGHT : E.R.HORIZONTAL_LEFT,
            }),
            $ = (0, B.RQ)((e) => e.activeView),
            Q = (0, R.ZO)(P),
            { renderWindow: Y, windowDispatch: X } = i.useContext(k.Ay),
            J = (0, d.bG)([w.A], () => !w.A.hasLoadedStickerPacks),
            ee = (0, _.t)({ location: "expression_picker" }),
            et = (0, b.H)("expression_picker");
        i.useEffect(() => {
            et && (0, N.Fp)();
        }, [et]);
        let en = (0, B.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            el = (0, d.bG)([ne.A], () => ne.A.isOpen()),
            ei = null != F,
            er = (0, m.LA)(F ?? ""),
            es = M.gifs?.allowSending && !u.Fr && null != a,
            ea = M.stickers?.allowSending && null != O,
            eo = !M.expressionPicker?.onlyEmojis && (es || ea),
            eu = M.expressionPicker?.emojiIntention ?? ni.EmojiIntention.CHAT,
            ec = et && (0, I.z)(eu),
            ed = ec && en,
            eh = eo && !ed,
            em = i.useCallback(
                (e) => {
                    if ((!ei && (0, m.ue)()) || (ei && !(er && W)) || el || e.defaultPrevented) return;
                    let { target: t } = e;
                    if ((0, c.vq)(t) && null != t.closest("." + eg.VQ)) return;
                    for (; (0, c.vq)(t);) {
                        if (
                            t === z.current ||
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
                        (0, B.v8)());
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && nt._.dispatchToLastSubscribed(ep.jej.TEXTAREA_FOCUS);
                },
                [W, er, ei, el],
            ),
            ef = i.useCallback(() => {
                (0, B.v8)();
            }, []);
        (i.useLayoutEffect(() => {
            function e() {
                $ === eg.kx.GIF && (0, B.v8)();
            }
            return (
                Y.addEventListener("mousedown", em),
                Y.addEventListener("contextmenu", em),
                X.subscribe(ep.jej.POPOUT_CLOSE, ef),
                nt._.subscribe(ep.jej.CLOSE_GIF_PICKER, e),
                () => {
                    (Y.removeEventListener("mousedown", em),
                        Y.removeEventListener("contextmenu", em),
                        X.unsubscribe(ep.jej.POPOUT_CLOSE, ef),
                        nt._.unsubscribe(ep.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [$, ef, em, Y, X]),
            (0, p.tj)(K, { returnRef: t }));
        let [eS, eE] = (0, C.kn)(ee ? [h.M.SOUNDMOJI_BADGE] : []),
            [ey, eC] = i.useState(!1);
        (i.useEffect(() => {
            $ === eg.kx.SOUNDBOARD && eC(!0);
        }, [$]),
            i.useEffect(
                () => () => {
                    ey && eE(nn.i.TAKE_ACTION);
                },
                [ey, eE],
            ),
            i.useEffect(() => {
                (0, B.Ri)("");
            }, []),
            i.useEffect(() => {
                ((!ei && (0, m.ue)()) || (ei && !er)) && (0, B.v8)();
            }, [er, ei]),
            i.useEffect(() => {
                null != z.current &&
                    !G.current &&
                    ($ === eg.kx.EMOJI
                        ? H?.current?.onPickerOpen != null && (H?.current?.onPickerOpen(), (G.current = !0))
                        : $ === eg.kx.STICKER
                          ? H?.current?.onPickerOpen == null || J || (H?.current?.onPickerOpen(), (G.current = !0))
                          : (y.Ay.trackWithMetadata(ep.HAw.EXPRESSION_PICKER_OPENED, {
                                width: z.current.offsetWidth,
                                tab: $,
                                badged: !1,
                            }),
                            (G.current = !0)));
            }));
        let eA = i.useCallback((e, t) => L?.(e, "soundboard_picker", t), [L]),
            eI = M.soundmoji?.allowSending === !0 && null != L,
            eb = "left" === U ? "right" : "left",
            eN = null != V ? V : "left" === U ? nr.sj : nr.Jg,
            ev = es
                ? (0, l.jsx)(na, {
                      id: nl.g9,
                      "aria-controls": nl.ni,
                      "aria-selected": $ === eg.kx.GIF,
                      isActive: $ === eg.kx.GIF,
                      viewType: eg.kx.GIF,
                      children: ex.intl.string(ex.t["6gUTsS"]),
                  })
                : null,
            eT = ea
                ? (0, l.jsx)(na, {
                      id: eM.LD,
                      "aria-controls": eM.GX,
                      "aria-selected": $ === eg.kx.STICKER,
                      isActive: $ === eg.kx.STICKER,
                      autoFocus: !Q,
                      viewType: eg.kx.STICKER,
                      children: (0, l.jsx)("div", { className: nr.dG, children: ex.intl.string(ex.t.nf1s3u) }),
                  })
                : null,
            ek = (0, l.jsx)(na, {
                id: nl.k1,
                "aria-controls": nl.Do,
                "aria-selected": $ === eg.kx.EMOJI,
                isActive: $ === eg.kx.EMOJI,
                viewType: eg.kx.EMOJI,
                children: ex.intl.string(ex.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ep.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(T.nE, {
                className: s()(nr.T8, eN),
                targetRef: n,
                position: D,
                align: U,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(nr.V6, { [nr.D0]: !eo }),
                        ref: K,
                        role: "dialog",
                        "aria-label": ex.intl.string(ex.t.Utlwvi),
                        children: t
                            ? (0, l.jsxs)("div", {
                                  className: nr.jP,
                                  style: { width: null == q ? void 0 : q, [U]: 0 },
                                  ref: z,
                                  children: [
                                      (0, l.jsx)("div", { className: nr.Di, onMouseDown: Z, style: { [eb]: -2 } }),
                                      (0, l.jsxs)("div", {
                                          className: s()(nr.FG, { [nr.$D]: ed }),
                                          children: [
                                              eh
                                                  ? (0, l.jsx)("nav", {
                                                        className: nr.C$,
                                                        children: (0, l.jsxs)("div", {
                                                            className: nr.CT,
                                                            role: "tablist",
                                                            "aria-label": ex.intl.string(ex.t["2j4Vgd"]),
                                                            children: [
                                                                ev,
                                                                eT,
                                                                ek,
                                                                ee &&
                                                                    eI &&
                                                                    (0, l.jsx)(na, {
                                                                        id: nl.N6,
                                                                        "aria-controls": nl.AA,
                                                                        "aria-selected": $ === eg.kx.SOUNDBOARD,
                                                                        isActive: $ === eg.kx.SOUNDBOARD,
                                                                        viewType: eg.kx.SOUNDBOARD,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: nr.sd,
                                                                            children: [
                                                                                ex.intl.string(ex.t.EHlAMc),
                                                                                null != eS &&
                                                                                    (0, l.jsx)(g.E, {
                                                                                        type: "new",
                                                                                        variant: "primary",
                                                                                    }),
                                                                            ],
                                                                        }),
                                                                    }),
                                                            ],
                                                        }),
                                                    })
                                                  : null,
                                              $ === eg.kx.STICKER && ea
                                                  ? (0, l.jsx)(t7, {
                                                        isLoading: J,
                                                        channel: P,
                                                        containerWidth: q,
                                                        onSelectSticker: O,
                                                        closePopout: ef,
                                                        ref: (e) => {
                                                            H.current = e;
                                                        },
                                                    })
                                                  : null,
                                              $ === eg.kx.GIF && es
                                                  ? (0, l.jsx)(v.A, {
                                                        onSelectGIF: a,
                                                        hideFavorites: r,
                                                        persistSearch: !0,
                                                    })
                                                  : null,
                                              $ === eg.kx.EMOJI || M.expressionPicker?.onlyEmojis === !0
                                                  ? (0, l.jsx)(A.default, {
                                                        hasTabWrapper: !0,
                                                        persistSearch: !0,
                                                        channel: P,
                                                        containerWidth: q,
                                                        emojiSize: null != q && q < ns ? nl.as.MEDIUM : nl.as.LARGE,
                                                        pickerIntention: eu,
                                                        showAddEmojiButton: null == P || null != P.guild_id,
                                                        closePopout: ef,
                                                        onSelectEmoji: f,
                                                        ref: (e) => {
                                                            H.current = e;
                                                        },
                                                        isViewingEmojiPacks: ed,
                                                        onViewEmojiPacksChange: ec ? B.ke : void 0,
                                                    })
                                                  : null,
                                              $ === eg.kx.SOUNDBOARD
                                                  ? (0, l.jsx)("div", {
                                                        className: nr.z,
                                                        children: (0, l.jsx)(j.A, {
                                                            guildId: P.guild_id,
                                                            channel: P,
                                                            containerWidth: q,
                                                            onClose: ef,
                                                            onSelect: eA,
                                                            analyticsSource: "expression-picker",
                                                            renderHeader: (e) =>
                                                                (0, l.jsx)("div", { className: nr.BG, children: e }),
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
var nu = n(830314),
    nc = n(623646),
    nd = n(728655),
    nh = n(802455),
    nm = n(262177),
    nf = n(580055),
    np = n(931959),
    ng = n(126136),
    nx = n(773506),
    nS = n(837381),
    nE = n(775602),
    ny = n(531685),
    nC = n(400041),
    nA = n(950979),
    nI = n(522174),
    nb = n(672868);
let nN = "sticker-picker-category-",
    { itemIdForIndex: nv } = (0, ec.J)(nN);
function nT(e) {
    return e?.type === ee.Z2.GUILD || e?.type === ee.Z2.EMPTY_GUILD_UPSELL;
}
function nk(e, t) {
    let n = e[t + 1];
    return null != n && nT(e[t]) && !nT(n);
}
function n_(e) {
    let { category: t, categoryIndex: n, categories: r, activeIndex: a, shouldAnimate: o, onClick: u } = e,
        c = (0, U.p)(),
        d = (0, B.RQ)((e) => "" !== e.searchQuery),
        h = (0, nS.rm)(nv(n)),
        m = a === n,
        f = !d && m,
        p = t.type === ee.Z2.GUILD || t.type === ee.Z2.EMPTY_GUILD_UPSELL ? eh.A.getGuild(t.id) : null,
        g = t.type === ee.Z2.PACK ? w.A.getStickerPack(t.id) : null,
        x = t.type === ee.Z2.FAVORITE || t.type === ee.Z2.RECENT;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsxs)(nA.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case ee.Z2.FAVORITE:
                            return ex.intl.string(ex.t.y3LQCG);
                        case ee.Z2.RECENT:
                            return ex.intl.string(ex.t.RxAmVC);
                        case ee.Z2.GUILD:
                        case ee.Z2.EMPTY_GUILD_UPSELL:
                            return eh.A.getGuild(e.id)?.name ?? "";
                        case ee.Z2.PACK:
                            return w.A.getStickerPack(e.id)?.name ?? "";
                        default:
                            return "";
                    }
                })(t),
                isSelected: f,
                isGlyph: x,
                className: s()({ [nb.U]: null != g }),
                listItemProps: h,
                onClick: () => {
                    (t.type === ee.Z2.PACK &&
                        z.default.track(ep.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                            location: c?.location,
                            tab: eg.kx.STICKER,
                            sticker_pack_id: t.id,
                        }),
                        u());
                },
                children: [
                    t.type === ee.Z2.FAVORITE
                        ? (0, l.jsx)(ei.StarIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: nA.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    t.type === ee.Z2.RECENT
                        ? (0, l.jsx)(er.ClockIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: nA.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    null != p
                        ? (0, l.jsx)(nC.A, {
                              guild: p,
                              isSelected: m,
                              shouldAnimate: o,
                              isLocked: !0 === t.isNitroLocked,
                          })
                        : null,
                    null != g
                        ? (0, l.jsx)(ef.A, { disableAnimation: !m || d || !o, size: 40, sticker: (0, em.Id)(g) })
                        : null,
                ],
            }),
            nk(r, n) ? (0, l.jsx)(nA.iQ, {}) : null,
        ],
    });
}
let nj = (e) => {
    let { className: t, stickersListRef: n, stickersCategories: r } = e,
        a = i.useRef(null),
        o = F.bM.useStore((e) => e.activeCategoryIndex),
        u = (0, d.bG)([nE.Ay], () => nE.Ay.useReducedMotion),
        c = (0, d.bG)([ny.A], () => ny.A.isFocused()),
        h = !u && c,
        {
            firstPackIndex: m,
            firstPackOffsetTop: f,
            nonPackCategoryCount: p,
        } = i.useMemo(() => {
            let e = r.findIndex((e) => e.type === ee.Z2.PACK),
                t = -1 === e ? r.length : e,
                n = 0;
            for (let e = 0; e < t; e++) n += 52 + 25 * !!nk(r, e);
            return { firstPackIndex: e, firstPackOffsetTop: n, nonPackCategoryCount: t };
        }, [r]),
        g = i.useCallback(() => f, [f]),
        x = i.useCallback((e) => nk(r, e), [r]),
        {
            railClassName: S,
            isShowingShortcut: E,
            updateScrollState: y,
            getScrollOffsetForIndex: C,
        } = (0, nA.gc)({
            categoryListRef: a,
            categoryCount: r.length,
            hasShortcut: -1 !== m && p >= 7,
            getShortcutTop: g,
            hasSeparatorAt: x,
        }),
        A = i.useCallback(
            (e, t, n) =>
                (0, l.jsx)(
                    n_,
                    { category: r[t], categoryIndex: t, categories: r, activeIndex: o, shouldAnimate: h, onClick: n },
                    r[t].id,
                ),
            [o, h, r],
        ),
        I = i.useCallback((e, t) => 52 + 25 * !!x(t), [x]);
    return (0, l.jsx)(ec.A, {
        className: s()(t, S),
        categoryListRef: a,
        expressionsListRef: n,
        store: F.bM,
        listPadding: nA.yq,
        onScroll: y,
        renderCategoryListItem: A,
        rowCount: r.length,
        categories: r,
        categoryHeight: I,
        getScrollOffsetForIndex: C,
        navId: "sticker-picker-categories",
        itemIdPrefix: nN,
        children: (e) =>
            E
                ? (0, l.jsx)(nA.V$, {
                      icon: ea.StickerIcon,
                      label: ex.intl.string(nI.default.eMPWlT),
                      onClick: () => {
                          (e(m), a.current?.scrollTo(f));
                      },
                  })
                : null,
    });
};
var nR = n(974504),
    nw = n(998304),
    nO = n(515718),
    nL = n(85883),
    nP = n(492479);
let nM = i.memo(function (e) {
    var t;
    let n,
        r,
        { stickersGrid: s, channel: a, currentUser: o, className: u } = e,
        c = F.bM.useStore((e) => e.inspectedExpressionPosition),
        d = s[c.rowIndex]?.[c.columnIndex],
        h = d?.type === ee.op.STICKER ? d.sticker : null,
        m =
            ((n =
                null != (t = null != c.source ? h : null) && t.format_type !== ee.TG.LOTTIE
                    ? (0, em.zg)(t, { isPreview: !0, size: 32 })
                    : null),
            (r = i.useCallback(
                async () =>
                    null == n
                        ? []
                        : ((await (0, nO.S4)(n)) ?? []).map((e) => {
                              let [t, n, l] = e;
                              return (0, nw.Ob)(t, n, l);
                          }),
                [n],
            )),
            (0, nL.A)(n, r));
    if (null == d || null == c.source) return null;
    if (d.type === ee.op.CREATE_STICKER)
        return (0, l.jsx)(nR.A, {
            className: u,
            graphicPrimary: (0, l.jsx)("div", {
                className: nP.P,
                children: (0, l.jsx)(tt.PlusSmallIcon, { size: "md", color: "currentColor", className: nP.K }),
            }),
            titlePrimary: d.name,
        });
    if (null == h) return null;
    let { graphic: f, title: p } = (function (e) {
            if ((0, em.Xw)(e) || !(0, em.FD)(e)) {
                let t = eh.A.getGuild(e.guild_id);
                return null == t
                    ? { title: null, graphic: null }
                    : {
                          title: ex.intl.format(ex.t.cZOkbs, { source: t.name }),
                          graphic: (0, l.jsx)(nC.A, { guild: t, size: 32, shouldAnimate: !1 }),
                      };
            }
            let t = w.A.getStickerPack(e.pack_id);
            return null == t
                ? { title: null, graphic: null }
                : {
                      title: ex.intl.format(ex.t.cZOkbs, { source: t.name }),
                      graphic: (0, l.jsx)(ef.A, { size: 32, sticker: (0, em.Id)(t), disableAnimation: !0 }),
                  };
        })(h),
        g = (0, eF.W$)(h, o, a) !== eF.Ux.SENDABLE;
    return (0, l.jsx)(nR.A, {
        className: u,
        graphicPrimary: (0, l.jsx)(ef.A, { isInteracting: !0, size: 40, sticker: h, disableAnimation: !0 }),
        graphicSecondary: f,
        titlePrimary: h.name,
        titleSecondary: p,
        isLocked: g,
        glowColors: m,
    });
});
var nD = n(415078),
    nU = n(546117),
    nV = n(814750),
    nW = n(903326);
let nF = i.memo(function (e) {
    let {
            isDisplayingIndividualStickers: t = !1,
            preferAnimation: r = !0,
            getStickerItemProps: o,
            getStickerRowProps: u,
            gutterWidth: c,
            inspectedStickerPosition: d,
            isScrolling: h,
            isUsingKeyboardNavigation: p,
            onInspect: g,
            onSelect: x,
            rowIndex: S,
            stickerClassName: E,
            stickerDescriptors: y,
            stickerPadding: C,
            stickerSize: A,
            ownedStickerPacks: I,
            enlargeOnInteraction: b = !1,
            channel: N,
            currentUser: v,
            checkSendability: T = !0,
            isSectionNitroLocked: k = !1,
        } = e,
        { location: _ } = (0, U.p)(),
        j = A + 2 * C,
        R = i.useMemo(
            () => ({
                gridColumnGap: c,
                gridTemplateColumns: `repeat(auto-fill, ${j}px)`,
                height: j,
                paddingRight: t ? void 0 : j,
            }),
            [t, c, j],
        ),
        w = i.useMemo(() => ({ width: A, height: A, padding: C }), [C, A]),
        [O, L] = (0, tc.A)(null, 300);
    return (0, l.jsx)("div", {
        className: nW.nM,
        style: R,
        ...u?.(S),
        children: y.map((e) => {
            let u = e.visibleRowIndex === d?.rowIndex && e.columnIndex === d?.columnIndex,
                c = e.type === ee.op.STICKER && b && u,
                y = (0, a.throttle)(() => {
                    h?.current === !0 || p?.current === !0 || (u && d?.source != null) || g?.(e);
                }, 250),
                { ref: C, tabIndex: j, onFocus: R, ...P } = o?.(e.columnIndex, S) ?? {};
            switch (e.type) {
                case ee.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...P,
                            children: (0, l.jsxs)(f.D, {
                                "aria-label": e.name,
                                className: s()(nW.wP, E, { [nW.Kj]: u }),
                                innerRef: C,
                                tabIndex: j,
                                onFocus: R ?? y,
                                onMouseMove: y,
                                onClick: function () {
                                    e.type === ee.op.CREATE_STICKER &&
                                        (z.default.track(ep.HAw.OPEN_MODAL, {
                                            type: ep.JJy.CREATE_STICKER_MODAL,
                                            location: _,
                                        }),
                                        (0, m.mM)(async () => {
                                            let { default: t } = await Promise.all([
                                                n.e(860350),
                                                n.e(142753),
                                                n.e(207998),
                                                n.e(699733),
                                                n.e(689827),
                                                n.e(268582),
                                                n.e(480436),
                                                n.e(848625),
                                                n.e(883952),
                                                n.e(66580),
                                                n.e(50342),
                                                n.e(420643),
                                                n.e(1795),
                                                n.e(429143),
                                            ]).then(n.bind(n, 445002));
                                            return (n) => (0, l.jsx)(t, { guildId: e.guild_id, ...n });
                                        }));
                                },
                                style: w,
                                children: [
                                    !b && (0, l.jsx)("div", { className: nW.fw }),
                                    (0, l.jsx)("div", {
                                        className: nW.P0,
                                        children: (0, l.jsx)(tt.PlusSmallIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: nW.Kk,
                                        }),
                                    }),
                                    (0, l.jsx)(eR.E, {
                                        color: "interactive-text-active",
                                        variant: "body-xs/normal",
                                        children: ex.intl.string(ex.t["+nEuqr"]),
                                    }),
                                ],
                            }),
                        },
                        e.guild_id,
                    );
                case ee.op.STICKER: {
                    let a = (T ? (0, eF.W$)(e.sticker, v, N) : eF.Ux.SENDABLE) !== eF.Ux.SENDABLE && !k,
                        o = t && null != I && (0, em.FD)(e.sticker) && !I.has(e.sticker.pack_id);
                    return (0, i.createElement)(
                        "div",
                        { ...P, key: e.sticker.id },
                        (0, l.jsxs)(f.D, {
                            className: s()(nW.yI, E, { [nW.PV]: u, [nW.TV]: O === e.sticker.id, [nV.O]: a }),
                            innerRef: C,
                            tabIndex: j,
                            onFocus: R ?? y,
                            onMouseMove: y,
                            onClick: function (t) {
                                if (h?.current === !0 || p?.current === !0) return;
                                let n = t.altKey;
                                (n && e.type === ee.op.STICKER && !(0, em.o1)(e.sticker.id) && L(e.sticker.id),
                                    x?.(e, n));
                            },
                            onContextMenu: function (e) {
                                (0, tu.L3)(e, async () => {
                                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                        n.bind(n, 233503),
                                    );
                                    return (t) => (0, l.jsx)(e, { ...t });
                                });
                            },
                            style: w,
                            "data-type": en.g.STICKER,
                            "data-id": e.sticker.id,
                            "data-name": e.sticker.name,
                            "data-format-type": e.sticker.format_type,
                            children: [
                                (0, l.jsx)(ta.A, {
                                    children: a
                                        ? `${(0, ef.h)(e.sticker)}, ${ex.intl.string(nI.default.q1D42l)}`
                                        : (0, ef.h)(e.sticker),
                                }),
                                (0, l.jsxs)("div", {
                                    "aria-hidden": !0,
                                    children: [
                                        !b && (0, l.jsx)("div", { className: nW.fw }),
                                        (0, l.jsx)(ef.A, {
                                            className: s()(nW.SI, {
                                                [nW.ot]:
                                                    b && !u && null != d && -1 !== d.rowIndex && -1 !== d.columnIndex,
                                                [nW.Q$]: c,
                                            }),
                                            disableAnimation: !u && !r,
                                            enlargeOnInteraction: b,
                                            isInteracting: u,
                                            maskAsset: u,
                                            sticker: e.sticker,
                                            size: A,
                                        }),
                                        o ? (0, l.jsx)(th, { size: 20 }) : null,
                                    ],
                                }),
                                a
                                    ? (0, l.jsx)("span", {
                                          className: nV.N,
                                          children: (0, l.jsx)(to.LockIcon, {
                                              size: "custom",
                                              color: "currentColor",
                                              width: 10,
                                              height: 10,
                                          }),
                                      })
                                    : null,
                            ],
                        }),
                    );
                }
            }
        }),
    });
});
var nB = n(524177),
    nK = n(703305),
    nG = n(217608);
let nH = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    nz = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    nq = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    nZ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    n$ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    nQ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    nY = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    nX = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    nJ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    n0 = nY + 2 + nJ,
    n1 = nX + 2 + nJ,
    n2 = [nq, n$, 72, 0],
    n5 = [nZ, n$, 72, 0],
    n3 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    n8 = "sticker-search-nitro",
    n6 = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function n4(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: nG.yB,
        children: n6.map((e) =>
            (0, l.jsx)(
                f.D,
                {
                    className: nG.x_,
                    onClick: () => t(e),
                    children: (0, l.jsx)(eR.E, { variant: "body-sm/normal", color: "text-default", children: e }),
                },
                e,
            ),
        ),
    });
}
function n7(e, t) {
    return null != t && 0 !== t.sendableWithPremium.length && e === +(t.sendable.length > 0);
}
function n9(e, t) {
    return null != t && 0 === e && t.sendable.length > 0 && t.sendableWithPremium.length > 0;
}
let le = function (e) {
    let {
            collapsedStickersCategories: t,
            gridWidth: n,
            filteredStickers: r,
            getStickerItemProps: a,
            getStickerRowProps: o,
            gutterWidth: u,
            isUsingKeyboardNavigation: c,
            onSelectSticker: h,
            rowCount: m,
            rowCountBySection: f,
            stickersCategories: p,
            stickersGrid: g,
            channel: x,
            ref: S,
        } = e,
        E = i.useRef(!1),
        y = i.useRef(null),
        [C, A] = F.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], P.x),
        { analyticsLocations: I } = (0, W.Ay)(V.A.STICKER_PICKER),
        b = (0, B.RQ)((e) => e.searchQuery),
        N = (0, d.bG)([w.A], () => w.A.getPremiumPacks()),
        v = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        T = e$.Ay.canUseCustomStickersEverywhere(v),
        {
            renderRow: k,
            renderSection: _,
            renderSectionFooter: j,
            sectionFooterHeight: R,
            renderSectionHeader: O,
            sectionHeaderHeight: L,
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
                    stickersGrid: m,
                    stickersCategories: f,
                    filteredStickers: p,
                    ownedStickerPacks: g,
                    channel: x,
                    currentUser: S,
                } = e,
                E = (0, U.p)(),
                { handleStickerInspect: y, handleSelect: C } = (function (e) {
                    let { onSelectSticker: t, channel: n, currentUser: l } = e,
                        r = (0, U.p)(),
                        s = (0, B.RQ)((e) => e.searchQuery);
                    return {
                        handleStickerInspect: i.useCallback((e) => {
                            let { visibleRowIndex: t, columnIndex: n, gridSectionIndex: l } = e;
                            (F.bM.setActiveCategoryIndex(l),
                                F.bM.setInspectedExpressionPosition(n, t, en.t.MOUSE_EVENT),
                                e.type === ee.op.STICKER && F.bM.setSearchPlaceholder(e.sticker.name));
                        }, []),
                        handleSelect: i.useCallback(
                            (e, i) => {
                                if (e.type !== ee.op.STICKER) return;
                                let { sticker: a } = e;
                                if (null == a) return;
                                let o = {
                                    ...r.location,
                                    object: "" === s ? ep.ZSU.STICKER_PICKER_VIEW_ALL : ep.ZSU.STICKER_SEARCH_VIEW_ALL,
                                };
                                (0, eF.W$)(a, l, n) !== eF.Ux.SENDABLE
                                    ? tp({ descriptor: e, currentUser: l, channel: n, onSelect: t })
                                    : i
                                      ? (0, em.o1)(a.id)
                                          ? (0, eQ.vr)(a.id)
                                          : ((0, J.Dt)({ sticker: a, location: { ...o, object: ep.ZSU.STICKER } }),
                                            (0, eQ.uK)(a.id))
                                      : t(e);
                            },
                            [r.location, s, l, n, t],
                        ),
                    };
                })({ onSelectSticker: r, channel: x, currentUser: S }),
                [A, I] = i.useState(!1),
                b = i.useCallback((e) => {
                    G.tP.updateSetting(Array.from(e));
                }, []),
                N = i.useCallback(
                    (e) => {
                        let t = m[e],
                            i = t?.[0]?.gridSectionIndex,
                            r = null != i && (n7(i, p) || (null == p && f[i]?.isNitroLocked === !0));
                        return null != t
                            ? (0, l.jsx)(
                                  nF,
                                  {
                                      getStickerItemProps: a,
                                      getStickerRowProps: o,
                                      gutterWidth: u,
                                      inspectedStickerPosition: c,
                                      isScrolling: d,
                                      isUsingKeyboardNavigation: h,
                                      onInspect: y,
                                      onSelect: C,
                                      rowIndex: e,
                                      stickerClassName: nG.yI,
                                      stickerDescriptors: t,
                                      stickerSize: n > nH ? nY : nX,
                                      stickerPadding: 1,
                                      preferAnimation: n <= nz,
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
                    [m, a, o, u, c, d, h, y, C, n, g, x, S, p, f],
                ),
                v = i.useCallback(
                    (e) => {
                        let t = f[e],
                            n = f[e + 1];
                        return t?.isNitroLocked === !0 && (null == n || !0 !== n.isNitroLocked);
                    },
                    [f],
                ),
                T = i.useCallback(
                    (e) => {
                        let t = f[e],
                            n = f[e + 1];
                        return t?.isNitroLocked !== !0 && n?.isNitroLocked === !0;
                    },
                    [f],
                ),
                k = i.useCallback(
                    (e, t) => {
                        let n = f[e],
                            i = n7(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && v(e));
                        if (null != p && !r) return t;
                        let o = i || (r && (0 === e || f[e - 1]?.isNitroLocked !== !0));
                        return (0, l.jsx)(
                            "div",
                            {
                                role: "rowgroup",
                                className: s()(nB.uW, { [nK.ES]: r, [nK.yW]: o, [nK.Mk]: a }),
                                children: t,
                            },
                            e,
                        );
                    },
                    [p, f, v],
                ),
                _ = i.useCallback(
                    function (e) {
                        let { isStickerPack: n = !0 } =
                                arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                            l = new Set(t),
                            i = t.has(e);
                        (i ? l.delete(e) : l.add(e),
                            z.default.track(ep.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: E?.location,
                                tab: eg.kx.STICKER,
                                collapsed: !i,
                                sticker_pack_id: n ? e : null,
                            }),
                            b(l));
                    },
                    [E, t, b],
                ),
                j = i.useCallback(
                    (e) => {
                        let n = f[e];
                        if (null != p) {
                            let { sendable: n, sendableWithPremium: i } = p;
                            if (0 === e && n.length > 0) return null;
                            if (n7(e, p))
                                return (0, l.jsx)(
                                    nU.A,
                                    {
                                        className: s()(nB.ln, nK.bV),
                                        "aria-label": ex.intl.string(ex.t.pAF6xE),
                                        icon: (0, l.jsx)(eO.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n8),
                                        onClick: () => _(n8, { isStickerPack: !1 }),
                                        children: ex.intl.string(ex.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: nG.yF, children: (0, l.jsx)(eG.c, {}) }) : null,
                                    (0, l.jsx)(
                                        nU.A,
                                        {
                                            className: nB.ln,
                                            "aria-label": ex.intl.string(ex.t.wbfJFh),
                                            children: ex.intl.string(ex.t["05Z/0l"]),
                                        },
                                        "stickers-you-might-like-header",
                                    ),
                                ],
                            });
                        }
                        let i = s()(nB.ln, nK.bV),
                            r =
                                t.has(n.id) && n.stickers.length > 0
                                    ? (0, l.jsx)(nD.A, {
                                          items: n.stickers
                                              .slice(0, 3)
                                              .map((e) =>
                                                  (0, l.jsx)(
                                                      ef.A,
                                                      { disableAnimation: !0, size: 20, sticker: e },
                                                      e.id,
                                                  ),
                                              ),
                                          totalCount: n.stickers.length,
                                          framed: !0,
                                      })
                                    : null;
                        switch (n.type) {
                            case ee.Z2.FAVORITE:
                                return (0, l.jsx)(
                                    nU.A,
                                    {
                                        className: i,
                                        "aria-label": ex.intl.formatToPlainString(ex.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(ei.StarIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        collapsedPreview: r,
                                        onClick: () => _(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case ee.Z2.RECENT:
                                return (0, l.jsx)(
                                    nU.A,
                                    {
                                        className: i,
                                        "aria-label": ex.intl.formatToPlainString(ex.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(er.ClockIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        collapsedPreview: r,
                                        onClick: () => _(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case ee.Z2.GUILD:
                            case ee.Z2.EMPTY_GUILD_UPSELL: {
                                let e = eh.A.getGuild(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    nU.A,
                                    {
                                        className: i,
                                        "aria-label": ex.intl.formatToPlainString(ex.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(nC.A, { guild: e, shouldAnimate: !1, className: nB.I4 }),
                                        isCollapsed: t.has(e.id),
                                        collapsedPreview: r,
                                        onClick: () => _(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                            case ee.Z2.PACK: {
                                let e = w.A.getStickerPack(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    nU.A,
                                    {
                                        className: i,
                                        "aria-label": ex.intl.formatToPlainString(ex.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(ef.A, {
                                            disableAnimation: !0,
                                            size: 16,
                                            sticker: (0, em.Id)(e),
                                        }),
                                        isCollapsed: t.has(e.id),
                                        collapsedPreview: r,
                                        onClick: () => _(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                        }
                    },
                    [t, p, f, _],
                ),
                R = i.useCallback(
                    (e) => {
                        if (null != p) {
                            let { sendable: t, sendableWithPremium: n } = p;
                            return 0 === e && t.length > 0
                                ? 0
                                : n7(e, p)
                                  ? 40
                                  : 40 + (t.length > 0 && n.length > 0 ? nQ : 0);
                        }
                        return 40;
                    },
                    [p],
                );
            return {
                renderRow: N,
                renderSection: k,
                renderSectionHeader: j,
                sectionHeaderHeight: R,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return n7(e, p)
                                ? (0, l.jsx)("div", { className: nK.pQ }, "nitro-end-divider")
                                : n9(e, p)
                                  ? (0, l.jsx)(
                                        "div",
                                        {
                                            className: nK.X7,
                                            children: (0, l.jsx)("div", {
                                                className: nK.GG,
                                                children: (0, l.jsx)(to.LockIcon, {
                                                    size: "xs",
                                                    color: "currentColor",
                                                }),
                                            }),
                                        },
                                        "nitro-start-divider",
                                    )
                                  : null;
                        let n = f[e],
                            i = t.has(n.id),
                            r =
                                n.type !== ee.Z2.EMPTY_GUILD_UPSELL || i
                                    ? null
                                    : (0, l.jsx)(
                                          e8,
                                          {
                                              className: nG.Ij,
                                              guildId: n.id,
                                              channel: x,
                                              shouldTrackUpsellViewed: !A,
                                              setTrackedUpsellViewed: I,
                                          },
                                          `sticker-picker-empty-guild-inline-upsell-${n.id}`,
                                      ),
                            s = null;
                        return (
                            T(e)
                                ? (s = (0, l.jsx)(
                                      "div",
                                      {
                                          className: nK.X7,
                                          children: (0, l.jsx)("div", {
                                              className: nK.GG,
                                              children: (0, l.jsx)(to.LockIcon, { size: "xs", color: "currentColor" }),
                                          }),
                                      },
                                      "nitro-start-divider",
                                  ))
                                : v(e) && (s = (0, l.jsx)("div", { className: nK.pQ }, "nitro-end-divider")),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [f, t, p, x, A, T, v],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return n7(e, p) ? 33 : 41 * !!n9(e, p);
                        let n = f[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== ee.Z2.EMPTY_GUILD_UPSELL || l || (i += n3),
                            T(e) ? (i += 41) : v(e) && (i += 33),
                            i
                        );
                    },
                    [p, f, t, T, v],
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
            inspectedStickerPosition: A,
            filteredStickers: r,
            ownedStickerPacks: i.useMemo(() => new Set(N.map((e) => e.id)), [N]),
            channel: x,
            currentUser: v,
        }),
        { onScroll: M, upsell: D } = e9({
            canUseStickersEverywhere: T,
            listRef: y,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: L,
            sectionFooterHeight: R,
            className: nK.Kv,
        });
    i.useEffect(() => {
        M(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [M, f]);
    let q = (0, K.Fk)({
            activeCategoryIndex: C,
            isScrolling: E,
            listRef: y,
            onActiveCategoryIndexChange: F.bM.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: b,
        }),
        Z = i.useCallback(
            (e) => {
                (q(e), M(e));
            },
            [q, M],
        );
    return (
        (0, K.FV)({ searchQuery: b, activeCategoryIndex: C, listRef: y }),
        i.useImperativeHandle(
            S,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return y.current?.scrollTo(...t);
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
        (0, l.jsx)(W.f5, {
            value: I,
            children: (0, l.jsx)("div", {
                className: nG.iE,
                children: (0, l.jsxs)("div", {
                    className: nG.AD,
                    children: [
                        null != r && 0 === r.sendable.length && 0 === r.sendableWithPremium.length
                            ? (0, l.jsx)(eH.A, {
                                  message: ex.intl.string(ex.t["zc+LQd"]),
                                  className: nG.BZ,
                                  suggestions: (0, l.jsx)(n4, { onSuggestionClick: (e) => (0, B.Ri)(e, !0) }),
                              })
                            : (0, l.jsx)(ez.A, {
                                  role: "none presentation",
                                  listPadding: null != r ? n5 : n2,
                                  onScroll: Z,
                                  renderRow: k,
                                  renderSection: _,
                                  renderSectionHeader: O,
                                  renderSectionFooter: j,
                                  rowCount: m,
                                  rowCountBySection: f,
                                  rowHeight: n > nH ? n0 : n1,
                                  sectionHeaderHeight: L,
                                  sectionFooterHeight: R,
                                  stickyHeaders: !0,
                                  ref: y,
                              }),
                        D,
                    ],
                }),
            }),
        })
    );
};
var lt = n(627167);
let ln = { getId: (e) => e.id, getName: (e) => e.name, getUsageKey: (e) => e.id },
    ll = new Set([ee.Z2.GUILD, ee.Z2.PACK, ee.Z2.FAVORITE, ee.Z2.RECENT]);
var li = n(671644);
let lr = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    ls = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    la = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    lo = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    lu = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    lc = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    ld = lu + 2,
    lh = lc + 2,
    lm = L()(J.Qz, 200),
    lf = L()(J.HA, 200);
function lp(e) {
    let { containerWidth: t, channel: r, onSelectSticker: s, closePopout: a, ref: o } = e,
        { location: u } = (0, U.p)(),
        { analyticsLocations: c } = (0, W.Ay)(V.A.STICKER_PICKER),
        h = i.useRef(null),
        f = i.useRef(null),
        p = i.useRef(null),
        g = Y((e) => e.showPremiumUpsell),
        [x, S] = (0, B.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], P.x),
        E = i.useRef("");
    i.useImperativeHandle(o, () => ({ onPickerOpen: eh }));
    let y = (0, R.pD)(r),
        C = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        A = eK(y, C, r),
        I = (0, d.bG)([t9.Ay], () => t9.Ay.emojiPickerSortOrder),
        b = (0, d.bG)([np.A], () => ((0, nx.P5)(I) ? np.A.stickerFrecencyWithoutFetchingLatest.usageHistory : nx.Bi)),
        N = i.useMemo(
            () =>
                I === lt.h.DEFAULT
                    ? A
                    : A.map((e) => {
                          var t;
                          return ll.has(e.type) ? { ...e, stickers: ((t = e.stickers), (0, nx.Ez)(t, I, b, ln)) } : e;
                      }),
            [A, I, b],
        ),
        v = 0 === N.filter((e) => e.type !== ee.Z2.EMPTY_GUILD_UPSELL).length,
        T = (0, K.oV)({
            gridWrapperRef: h,
            containerWidth: t,
            showingEmptyState: v,
            listPaddingLeft: 12,
            listScrollbarWidth: 8,
        }),
        k = G.tP.useSetting(),
        _ = i.useMemo(() => new Set(k), [k]),
        j = i.useMemo(() => tH(x, C, r), [x, C, r]),
        O = (0, R.Gc)(),
        L = (0, R.UT)(),
        M = (0, d.cf)([w.A], () => w.A.getAllGuildStickers()),
        { sendable: D = [], sendableWithPremium: q = [] } = j ?? {},
        Z = D.length + q.length,
        $ = i.useCallback(
            (e) => {
                ("" === x ? (0, J.ry)(e) : (0, J.nQ)(e, x, Z), s(e.sticker, ee.D6.STICKER_PICKER));
            },
            [s, x, Z],
        ),
        Q = null != T && T > lr,
        {
            rowCount: et,
            rowCountBySection: en,
            stickersGrid: ei,
            gutterWidth: er,
            columnCounts: es,
        } = (0, R._c)({
            filteredStickers: j,
            stickersCategories: N,
            collapsedStickersCategories: _,
            collapsePremiumSearchSection: _.has(n8),
            listWidth: T,
            listPaddingRight: ls,
            stickerNodeMargin: Q ? la : lo,
            stickerNodeWidth: Q ? ld : lh,
        }),
        {
            getItemProps: ea,
            getRowProps: eo,
            gridContainerProps: eu,
            handleGridContainerKeyDown: ec,
            isUsingKeyboardNavigation: ed,
        } = el({
            columnCounts: es,
            stickersListRef: f,
            stickersGrid: ei,
            onGridItemSelect: i.useCallback(
                (e, t) => {
                    let { location: i } = t;
                    switch (e.type) {
                        case ee.op.CREATE_STICKER:
                            (z.default.track(ep.HAw.OPEN_MODAL, { type: ep.JJy.CREATE_STICKER_MODAL, location: u }),
                                (0, m.mM)(async () => {
                                    let { default: t } = await Promise.all([
                                        n.e(860350),
                                        n.e(142753),
                                        n.e(207998),
                                        n.e(699733),
                                        n.e(689827),
                                        n.e(268582),
                                        n.e(480436),
                                        n.e(848625),
                                        n.e(883952),
                                        n.e(66580),
                                        n.e(50342),
                                        n.e(420643),
                                        n.e(1795),
                                        n.e(429143),
                                    ]).then(n.bind(n, 445002));
                                    return (n) => (0, l.jsx)(t, { guildId: e.guild_id, ...n });
                                }));
                            break;
                        case ee.op.STICKER:
                            if (null == e.sticker) break;
                            tp({ descriptor: e, currentUser: C, channel: r, onSelect: $ });
                    }
                },
                [u, C, r, $],
            ),
            store: F.bM,
            setInspectedStickerPosition: F.bM.setInspectedExpressionPosition,
            gridNavigatorId: eM.lq,
        });
    function eh() {
        let e = r.getGuildId(),
            n = [];
        null !== e && (n = w.A.getStickersByGuildId(e) ?? []);
        let l = 0;
        (null != M &&
            [...M.values()].forEach((e) => {
                l += e.length;
            }),
            (0, J.p4)({
                containerWidth: t,
                favoriteStickers: O,
                frequentlyUsedStickers: L,
                guildStickers: n,
                stickersTotal: l,
            }));
    }
    return (
        i.useEffect(
            () => () => {
                (F.bM.resetStoreState(), X(!1));
            },
            [],
        ),
        i.useEffect(() => {
            ("" === E.current && "" !== x && (0, J.Fg)(), (E.current = x));
        }, [x]),
        i.useEffect(() => {
            0 === Z ? lm(x) : lf(x, Z, S);
        }, [x, Z, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsxs)(W.f5, {
            value: c,
            children: [
                (0, l.jsx)("div", {
                    className: li.wx,
                    children: (0, l.jsx)(tK, { ref: p, onKeyDown: ec, stickersListRef: f, channel: r }),
                }),
                v
                    ? (0, l.jsx)(eW, { className: li.p$ })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)("div", {
                                  ref: h,
                                  className: li.AD,
                                  id: eM.lq,
                                  onMouseLeave: () => (0, ng.Uf)(F.bM),
                                  onMouseMove: (e) => (0, ng.Hn)(F.bM, e),
                                  ...eu,
                                  children:
                                      null != T
                                          ? (0, l.jsx)(le, {
                                                ref: f,
                                                collapsedStickersCategories: _,
                                                filteredStickers: j,
                                                getStickerItemProps: ea,
                                                getStickerRowProps: eo,
                                                gridWidth: T,
                                                gutterWidth: er,
                                                isUsingKeyboardNavigation: ed,
                                                onSelectSticker: $,
                                                rowCount: et,
                                                rowCountBySection: en,
                                                stickersCategories: N,
                                                stickersGrid: ei,
                                                channel: r,
                                            })
                                          : null,
                              }),
                              (0, l.jsx)(nj, { className: li.jv, stickersListRef: f, stickersCategories: N }),
                              (0, l.jsx)(nM, { className: li.qV, stickersGrid: ei, channel: r, currentUser: C }),
                          ],
                      }),
                g && (0, l.jsx)(tZ, { onUpsellClicked: a }),
            ],
        })
    );
}
let lg = function (e) {
    let { ref: t, ...n } = e;
    return (
        (0, R.XQ)(),
        (0, l.jsx)("div", {
            className: li.iE,
            id: eM.GX,
            "aria-labelledby": eM.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(D.y, { className: li.Mz }) : (0, l.jsx)(lp, { ...n, ref: t }),
        })
    );
};
var lx = n(223705);
let lS = i.memo(function (e) {
        let { isActive: t, viewType: n, autoFocus: i = !1, "aria-controls": r, children: a, ...o } = e;
        return (0, l.jsx)(f.D, {
            role: "tab",
            autoFocus: i,
            "aria-controls": t ? r : void 0,
            ...o,
            onClick: () => {
                (y.Ay.trackWithMetadata(ep.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: n, badged: !1 }), (0, B.U)(n));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(lx.Mf, { [lx.yR]: t }),
            children: (0, l.jsx)(eR.E, {
                variant: t ? "body-md/semibold" : "body-md/medium",
                color: "none",
                className: lx.Gn,
                children: a,
            }),
        });
    }),
    lE = i.memo(function (e) {
        let {
                returnRef: t,
                positionTargetRef: n,
                hideGifFavorites: r,
                onSelectGIF: a,
                onSelectEmoji: f,
                onSelectSticker: A,
                onSelectSound: O,
                channel: L,
                type: P,
                position: M,
                align: D,
                positionLayerClassName: U,
                closeOnModalOuterClick: V = !1,
                parentModalKey: W,
            } = e,
            F = i.useRef(null),
            K = i.useRef(!1),
            G = i.useRef(null),
            H = i.useRef(null),
            { renderWindow: z, windowDispatch: q } = i.useContext(k.Ay),
            { height: Z, handleResizeHandleMouseDown: $ } = (function (e) {
                let { containerRef: t, positionTargetRef: n, renderWindow: l } = e,
                    r = (0, d.bG)([t9.Ay], () => t9.Ay.expressionPickerHeight) ?? 600,
                    [s, a] = i.useState(l.innerHeight - 16),
                    u = i.useCallback(() => {
                        let e = n.current;
                        null == e || a(Math.max(0, e.getBoundingClientRect().top - 8 - 16));
                    }, [n]);
                (i.useLayoutEffect(u, [u]),
                    i.useEffect(() => {
                        let e = o().debounce(u, 250);
                        return (
                            l.addEventListener("resize", e),
                            () => {
                                (l.removeEventListener("resize", e), e.cancel());
                            }
                        );
                    }, [u, l]));
                let c = Math.min(480, s),
                    h = o().clamp(r, c, s),
                    m = i.useCallback(
                        (e) => {
                            e !== h && x.Ay.updatedUnsyncedSettings({ expressionPickerHeight: e });
                        },
                        [h],
                    ),
                    f = (0, E.A)({
                        initialElementDimension: r,
                        maxDimension: s,
                        minDimension: c,
                        resizableDomNodeRef: t,
                        onElementResizeEnd: m,
                        orientation: E.R.VERTICAL_TOP,
                    });
                return {
                    height: h,
                    handleResizeHandleMouseDown: i.useCallback(
                        (e) => {
                            (u(), f(e));
                        },
                        [u, f],
                    ),
                };
            })({ containerRef: F, positionTargetRef: n, renderWindow: z }),
            Q = (0, B.RQ)((e) => e.activeView),
            Y = (0, R.ZO)(L),
            X = (0, d.bG)([w.A], () => !w.A.hasLoadedStickerPacks),
            J = (0, _.t)({ location: "expression_picker" }),
            ee = (0, b.H)("expression_picker");
        i.useEffect(() => {
            ee && (0, N.Fp)();
        }, [ee]);
        let et = (0, B.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            en = (0, d.bG)([ne.A], () => ne.A.isOpen()),
            el = null != W,
            ei = (0, m.LA)(W ?? ""),
            er = P.gifs?.allowSending && !u.Fr && null != a,
            es = P.stickers?.allowSending && null != A,
            ea = !P.expressionPicker?.onlyEmojis && (er || es),
            eo = P.expressionPicker?.emojiIntention ?? ni.EmojiIntention.CHAT,
            eu = ee && (0, I.z)(eo),
            ec = eu && et,
            ed = ea && !ec,
            eh = null != L.guild_id && eo !== ni.EmojiIntention.NO_CUSTOM_EMOJI,
            em =
                Q === eg.kx.EMOJI
                    ? { type: "emoji", showSortOptions: (0, nf.M)(eo, L.guild_id) }
                    : Q === eg.kx.STICKER && es
                      ? { type: "sticker" }
                      : null,
            ef = i.useCallback(
                (e) => {
                    if ((!el && (0, m.ue)()) || (el && !(ei && V)) || en || e.defaultPrevented) return;
                    let { target: t } = e;
                    if (
                        ((0, c.vq)(t) && null != t.closest("." + eg.VQ)) ||
                        ((0, c.vq)(t) && null != H.current && (0, nc.H)(H.current, t))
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
                        null != H.current &&
                        e.target.contains(H.current) &&
                        e.preventDefault(),
                        (0, B.v8)());
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && nt._.dispatchToLastSubscribed(ep.jej.TEXTAREA_FOCUS);
                },
                [V, ei, el, en],
            ),
            eS = i.useCallback(() => {
                (0, B.v8)();
            }, []);
        (i.useLayoutEffect(() => {
            function e() {
                Q === eg.kx.GIF && (0, B.v8)();
            }
            return (
                z.addEventListener("mousedown", ef),
                z.addEventListener("contextmenu", ef),
                q.subscribe(ep.jej.POPOUT_CLOSE, eS),
                nt._.subscribe(ep.jej.CLOSE_GIF_PICKER, e),
                () => {
                    (z.removeEventListener("mousedown", ef),
                        z.removeEventListener("contextmenu", ef),
                        q.unsubscribe(ep.jej.POPOUT_CLOSE, eS),
                        nt._.unsubscribe(ep.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [Q, eS, ef, z, q]),
            (0, p.tj)(F, { returnRef: t }));
        let [eE, ey] = (0, C.kn)(J ? [h.M.SOUNDMOJI_BADGE] : []),
            [eC, eA] = i.useState(!1);
        (i.useEffect(() => {
            Q === eg.kx.SOUNDBOARD && eA(!0);
        }, [Q]),
            i.useEffect(
                () => () => {
                    eC && ey(nn.i.TAKE_ACTION);
                },
                [eC, ey],
            ),
            i.useEffect(() => {
                (0, B.Ri)("");
            }, []),
            i.useEffect(() => {
                ((!el && (0, m.ue)()) || (el && !ei)) && (0, B.v8)();
            }, [ei, el]),
            i.useEffect(() => {
                null != H.current &&
                    !K.current &&
                    (Q === eg.kx.EMOJI
                        ? G?.current?.onPickerOpen != null && (G?.current?.onPickerOpen(), (K.current = !0))
                        : Q === eg.kx.STICKER
                          ? G?.current?.onPickerOpen == null || X || (G?.current?.onPickerOpen(), (K.current = !0))
                          : (y.Ay.trackWithMetadata(ep.HAw.EXPRESSION_PICKER_OPENED, {
                                width: H.current.offsetWidth,
                                tab: Q,
                                badged: !1,
                            }),
                            (K.current = !0)));
            }));
        let eI = i.useCallback((e, t) => O?.(e, "soundboard_picker", t), [O]),
            eb = P.soundmoji?.allowSending === !0 && null != O,
            eN = null != U ? U : "left" === D ? lx.sj : lx.Jg,
            ev = er
                ? (0, l.jsx)(lS, {
                      id: nl.g9,
                      "aria-controls": nl.ni,
                      "aria-selected": Q === eg.kx.GIF,
                      isActive: Q === eg.kx.GIF,
                      viewType: eg.kx.GIF,
                      children: ex.intl.string(ex.t["6gUTsS"]),
                  })
                : null,
            eT = es
                ? (0, l.jsx)(lS, {
                      id: eM.LD,
                      "aria-controls": eM.GX,
                      "aria-selected": Q === eg.kx.STICKER,
                      isActive: Q === eg.kx.STICKER,
                      autoFocus: !Y,
                      viewType: eg.kx.STICKER,
                      children: ex.intl.string(ex.t.nf1s3u),
                  })
                : null,
            ek = (0, l.jsx)(lS, {
                id: nl.k1,
                "aria-controls": nl.Do,
                "aria-selected": Q === eg.kx.EMOJI,
                isActive: Q === eg.kx.EMOJI,
                viewType: eg.kx.EMOJI,
                children: ex.intl.string(ex.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ep.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(T.nE, {
                className: s()(lx.T8, eN),
                targetRef: n,
                position: M,
                align: D,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(lx.V6, { [lx.D0]: !ea, [lx.zw]: "left" === D }),
                        ref: F,
                        style: { height: Z },
                        role: "dialog",
                        "aria-label": ex.intl.string(ex.t.Utlwvi),
                        children: t
                            ? (0, l.jsx)("div", {
                                  className: lx.jP,
                                  style: { [D]: 0 },
                                  ref: H,
                                  children: (0, l.jsxs)("div", {
                                      className: s()(lx.FG, { [lx.$D]: ec }),
                                      children: [
                                          (0, l.jsx)("div", {
                                              className: lx.iT,
                                              onMouseDown: $,
                                              children: (0, l.jsx)("div", { className: lx.Di, "aria-hidden": !0 }),
                                          }),
                                          ed
                                              ? (0, l.jsxs)("nav", {
                                                    className: lx.C$,
                                                    children: [
                                                        (0, l.jsxs)("div", {
                                                            className: lx.CT,
                                                            role: "tablist",
                                                            "aria-label": ex.intl.string(ex.t["2j4Vgd"]),
                                                            children: [
                                                                ek,
                                                                eT,
                                                                ev,
                                                                J &&
                                                                    eb &&
                                                                    (0, l.jsx)(lS, {
                                                                        id: nl.N6,
                                                                        "aria-controls": nl.AA,
                                                                        "aria-selected": Q === eg.kx.SOUNDBOARD,
                                                                        isActive: Q === eg.kx.SOUNDBOARD,
                                                                        viewType: eg.kx.SOUNDBOARD,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: lx.sd,
                                                                            children: [
                                                                                ex.intl.string(nI.default.BYt55g),
                                                                                null != eE &&
                                                                                    (0, l.jsx)(g.E, {
                                                                                        type: "new",
                                                                                        variant: "primary",
                                                                                    }),
                                                                            ],
                                                                        }),
                                                                    }),
                                                            ],
                                                        }),
                                                        eh || null != em
                                                            ? (0, l.jsxs)("div", {
                                                                  className: lx.hE,
                                                                  children: [
                                                                      null != em
                                                                          ? (0, l.jsx)(nd.A, { options: em })
                                                                          : null,
                                                                      eh
                                                                          ? (0, l.jsx)(nh.A, {
                                                                                channel: L,
                                                                                closePopout: eS,
                                                                            })
                                                                          : null,
                                                                  ],
                                                              })
                                                            : null,
                                                    ],
                                                })
                                              : null,
                                          Q === eg.kx.STICKER && es
                                              ? (0, l.jsx)(lg, {
                                                    isLoading: X,
                                                    channel: L,
                                                    containerWidth: 544,
                                                    onSelectSticker: A,
                                                    closePopout: eS,
                                                    ref: (e) => {
                                                        G.current = e;
                                                    },
                                                })
                                              : null,
                                          Q === eg.kx.GIF && er
                                              ? (0, l.jsx)(v.A, { onSelectGIF: a, hideFavorites: r, persistSearch: !0 })
                                              : null,
                                          Q === eg.kx.EMOJI || P.expressionPicker?.onlyEmojis === !0
                                              ? (0, l.jsx)(nm.A, {
                                                    hasTabWrapper: !0,
                                                    persistSearch: !0,
                                                    channel: L,
                                                    containerWidth: 544,
                                                    pickerIntention: eo,
                                                    showAddEmojiButton: !ed && eh,
                                                    showOptionsButton: !ed,
                                                    closePopout: eS,
                                                    onSelectEmoji: f,
                                                    ref: (e) => {
                                                        G.current = e;
                                                    },
                                                    isViewingEmojiPacks: ec,
                                                    onViewEmojiPacksChange: eu ? B.ke : void 0,
                                                })
                                              : null,
                                          Q === eg.kx.SOUNDBOARD
                                              ? (0, l.jsx)("div", {
                                                    className: lx.z,
                                                    children: (0, l.jsx)(j.A, {
                                                        guildId: L.guild_id,
                                                        channel: L,
                                                        containerWidth: 544,
                                                        onClose: eS,
                                                        onSelect: eI,
                                                        analyticsSource: "expression-picker",
                                                        renderHeader: (e) =>
                                                            (0, l.jsx)("div", { className: lx.BG, children: e }),
                                                        inExpressionPicker: !0,
                                                        shouldValidateSelectedSound: !0,
                                                    }),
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
function ly(e) {
    return (0, nu.G)("expression_picker") ? (0, l.jsx)(lE, { ...e }) : (0, l.jsx)(no, { ...e });
}
