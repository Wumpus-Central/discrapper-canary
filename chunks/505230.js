n.d(t, { A: () => iN });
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
    v = n(156880),
    N = n(649529),
    k = n(750506),
    T = n(267102),
    j = n(704591),
    _ = n(344354),
    R = n(256449),
    w = n(898578),
    O = n(649852),
    P = n.n(O),
    M = n(462180),
    L = n(319060),
    D = n(289873),
    U = n(212245),
    V = n(793574),
    W = n(688810),
    F = n(850992),
    G = n(151271),
    B = n(887695),
    K = n(253932),
    H = n(287809),
    z = n(129230),
    q = n(240248),
    Q = n(196765),
    $ = n(121894);
let Z = Object.freeze({ showPremiumUpsell: !1 }),
    Y = (0, Q.v)((e) => Z);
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
        } = (0, B.Ff)({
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
let eE = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_CATEGORY_LIST_PADDING),
    ey = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_SIZE),
    eC = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_MARGIN),
    eA = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_CATEGORY_UNICODE_ICON_SIZE),
    eI = (0, q.xI)(L.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_SIZE),
    eb = (0, q.xI)(L.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_MARGIN_VERTICAL),
    ev = [eE, eE, eE, eE],
    eN = (ey + eC) * 2 + eE,
    ek = eI + 2 * eb;
function eT(e) {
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
let ej = (e) => {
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
                l = t * (ey + eC) - eC + ek;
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
                c = (0, G.RQ)((e) => "" !== e.searchQuery),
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
                                    children: (0, l.jsx)(eT, {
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
                                    children: (0, l.jsx)(eT, {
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
                                            children: (0, l.jsx)(eT, {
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
                h = i.useCallback((e, t) => (t ? eN : 0), []);
            return {
                getScrollOffsetForIndex: h,
                renderCategoryListItem: d,
                rowHeight: i.useCallback(
                    (e, t) => {
                        let l = n[t],
                            i = n[t + 1];
                        return ey + (null != i && l.type === ee.Z2.GUILD && i.type !== ee.Z2.GUILD ? ek : eC);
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
        listPadding: ev,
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
var e_ = n(534514),
    eR = n(834730),
    ew = n(821609),
    eO = n(403581),
    eP = n(694080),
    eM = n(82498),
    eL = n(823894),
    eD = n(682901),
    eU = n(768857);
function eV() {
    (z.default.track(ep.HAw.PREMIUM_PROMOTION_OPENED, { location_section: ep.JJy.EMPTY_STICKER_PICKER_UPSELL }), X(!0));
}
function eW(e) {
    let { className: t } = e;
    (0, R.XQ)();
    let { analyticsLocations: n } = (0, W.Ay)(V.A.EMPTY_STATE),
        r = (0, d.yK)([w.A], () => eL.vX.map((e) => w.A.getStickerById(e)));
    return (
        i.useEffect(() => {
            (z.default.track(ep.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eD.e.EMPTY_STICKER_PICKER_UPSELL,
                source: { section: ep.JJy.EMPTY_STICKER_PICKER_UPSELL },
                location_stack: n,
            }),
                (0, eP.sq)(ep.U7l.PREMIUM_UPSELL_VIEWED, n, () => (0, eM.uq)(eD.e.EMPTY_STICKER_PICKER_UPSELL)));
        }, [n]),
        (0, l.jsxs)("div", {
            className: s()(eU.p$, t),
            children: [
                (0, l.jsx)(e_.D, {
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
function eG(e, t, n) {
    return e.stickers.filter((e) => (0, eF.W$)(e, t, n) !== eF.Ux.SENDABLE_WITH_BOOSTED_GUILD);
}
function eB(e, t, n) {
    return i.useMemo(
        () =>
            e.flatMap((e) => {
                let l = (function (e, t, n) {
                    switch (e.type) {
                        case ee.Z2.FAVORITE:
                        case ee.Z2.RECENT: {
                            let l = eG(e, t, n);
                            return 0 === l.length ? null : { ...e, stickers: l, isNitroLocked: !1 };
                        }
                        case ee.Z2.GUILD: {
                            var l;
                            let i = eG(e, t, n);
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
var eK = n(404778),
    eH = n(537652),
    ez = n(962125),
    eq = n(286509),
    eQ = n(414872),
    e$ = n(463057),
    eZ = n(631576),
    eY = n(369163),
    eX = n(123292),
    eJ = n(631305),
    e0 = n(727419),
    e1 = n(931991),
    e2 = n(473145),
    e5 = n(598933),
    e3 = n(136123);
let e6 = function (e) {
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
                              ((0, G.v8)(), e0.A.open(n, ep.BEX.STICKERS, u));
                          },
                      }),
                  ],
              })
        : null;
};
var e8 = n(240864),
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
                (0, eP.sq)(ep.U7l.PREMIUM_UPSELL_VIEWED, h, () => (0, eM.uq)(eD.e.STICKER_PICKER_FLOATING_UPSELL)));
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
            { areOnlyNitroLockedSectionsVisible: o } = (0, e8.s)({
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
let ti = (0, q.xI)(L.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_PRIMARY_DIMENSIONS),
    tr = (0, q.xI)(L.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_SECONDARY_DIMENSIONS),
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
            channel: v,
            currentUser: N,
            checkSendability: k = !0,
            isSectionNitroLocked: T = !1,
        } = e,
        { location: j } = (0, U.p)(),
        _ = A + 2 * C,
        R = i.useMemo(
            () => ({
                gridColumnGap: c,
                gridTemplateColumns: `repeat(auto-fill, ${_}px)`,
                height: _,
                paddingRight: t ? void 0 : _,
            }),
            [t, c, _],
        ),
        w = i.useMemo(() => ({ width: A, height: A, padding: C }), [C, A]),
        [O, P] = (0, tc.A)(null, 300);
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
                { ref: C, tabIndex: _, onFocus: R, ...M } = o?.(e.columnIndex, S) ?? {};
            switch (e.type) {
                case ee.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...M,
                            children: (0, l.jsxs)(f.D, {
                                "aria-label": e.name,
                                className: s()(tm.wP, E, { [tm.Kj]: u }),
                                innerRef: C,
                                tabIndex: _,
                                onFocus: R ?? y,
                                onMouseMove: y,
                                onClick: function () {
                                    e.type === ee.op.CREATE_STICKER &&
                                        (z.default.track(ep.HAw.OPEN_MODAL, {
                                            type: ep.JJy.CREATE_STICKER_MODAL,
                                            location: j,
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
                    let a = (k ? (0, eF.W$)(e.sticker, N, v) : eF.Ux.SENDABLE) !== eF.Ux.SENDABLE && !T,
                        o = t && null != I && (0, em.FD)(e.sticker) && !I.has(e.sticker.pack_id);
                    return (0, i.createElement)(
                        "div",
                        { ...M, key: e.sticker.id },
                        (0, l.jsxs)(f.D, {
                            className: s()(tm.yI, E, { [tm.PV]: u, [tm.TV]: O === e.sticker.id }),
                            innerRef: C,
                            tabIndex: _,
                            onFocus: R ?? y,
                            onMouseMove: y,
                            onClick: function (t) {
                                if (h?.current === !0 || p?.current === !0) return;
                                let n = t.altKey;
                                (n && e.type === ee.op.STICKER && !(0, em.o1)(e.sticker.id) && P(e.sticker.id),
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
let tx = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tS = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    tE = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    ty = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    tC = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tA = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_BOTTOM),
    tI = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    tb = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    tv = (0, q.xI)(L.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    tN = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    tk = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    tT = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    tj = tN + 2 + tT,
    t_ = tk + 2 + tT,
    tR = [tE, tC, tA, tI],
    tw = [ty, tC, tA, tI],
    tO = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    tP = "sticker-search-nitro",
    tM = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function tL(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: tg.yB,
        children: tM.map((e) =>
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
        [C, A] = F.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], M.x),
        { analyticsLocations: I } = (0, W.Ay)(V.A.STICKER_PICKER),
        b = (0, G.RQ)((e) => e.searchQuery),
        v = (0, d.bG)([w.A], () => w.A.getPremiumPacks()),
        N = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        k = e$.Ay.canUseCustomStickersEverywhere(N),
        [T, j] = i.useState(0),
        {
            renderRow: _,
            renderSection: R,
            renderSectionFooter: O,
            sectionFooterHeight: P,
            renderSectionHeader: L,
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
                        s = (0, G.RQ)((e) => e.searchQuery);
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
                                          ? (0, eZ.vr)(a.id)
                                          : ((0, J.Dt)({ sticker: a, location: { ...o, object: ep.ZSU.STICKER } }),
                                            (0, eZ.uK)(a.id))
                                      : t(e);
                            },
                            [r.location, s, l, n, t],
                        ),
                    };
                })({ onSelectSticker: r, channel: x, currentUser: S }),
                [I, b] = i.useState(!1),
                v = i.useCallback((e) => {
                    K.tP.updateSetting(Array.from(e));
                }, []),
                N = i.useCallback(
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
                                      stickerSize: n > tx ? tN : tk,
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
                k = i.useCallback(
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
                j = i.useCallback(
                    (e, t) => {
                        let n = f[e],
                            i = tD(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && k(e));
                        return null == p || r
                            ? (0, l.jsx)(
                                  "div",
                                  { role: "rowgroup", className: s()({ [tg.cW]: r, [tg.fV]: a }), children: t },
                                  e,
                              )
                            : t;
                    },
                    [p, f, k],
                ),
                _ = i.useCallback(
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
                            v(l));
                    },
                    [y, t, v],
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
                                        isCollapsed: t.has(tP),
                                        onClick: () => _(tP, { isStickerPack: !1 }),
                                        children: ex.intl.string(ex.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            }
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: tg.yF, children: (0, l.jsx)(eK.c, {}) }) : null,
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
                                        onClick: () => _(n.id, { isStickerPack: !1 }),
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
                                    eq.A,
                                    {
                                        className: r,
                                        "aria-label": ex.intl.formatToPlainString(ex.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(eu.A, { guild: e, height: 16, width: 16 }),
                                        isCollapsed: t.has(e.id),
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
                                        onClick: () => _(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                        }
                    },
                    [E, t, p, f, _],
                ),
                O = i.useCallback(
                    (e) => {
                        if (null != p) {
                            let { sendable: t, sendableWithPremium: n } = p;
                            return 0 === e && t.length > 0
                                ? 0
                                : tD(e, p)
                                  ? tv + 16
                                  : tv + (t.length > 0 && n.length > 0 ? tb : 0);
                        }
                        return tv + 16 * (f[e]?.isNitroLocked === !0);
                    },
                    [p, f],
                );
            return {
                renderRow: N,
                renderSection: j,
                renderSectionHeader: R,
                sectionHeaderHeight: O,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return tD(e, p)
                                ? (0, l.jsx)("div", { className: tg.pQ })
                                : tU(e, p)
                                  ? (0, l.jsx)(eQ.A, { className: tg.$2 })
                                  : null;
                        let n = f[e],
                            i = t.has(n.id),
                            r =
                                n.type !== ee.Z2.EMPTY_GUILD_UPSELL || i
                                    ? null
                                    : (0, l.jsx)(
                                          e6,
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
                            T(e)
                                ? (s = (0, l.jsx)(eQ.A, { className: tg.$2 }))
                                : k(e) && (s = (0, l.jsx)("div", { className: tg.pQ })),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [f, t, p, x, I, T, k],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return tD(e, p) ? 33 : 41 * !!tU(e, p);
                        let n = f[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== ee.Z2.EMPTY_GUILD_UPSELL || l || (i += tO),
                            T(e) ? (i += 41) : k(e) && (i += 33),
                            i
                        );
                    },
                    [p, f, t, T, k],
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
            ownedStickerPacks: i.useMemo(() => new Set(v.map((e) => e.id)), [v]),
            channel: x,
            currentUser: N,
            activeSectionIndex: T,
        }),
        { onScroll: q, upsell: Q } = e9({
            canUseStickersEverywhere: k,
            listRef: y,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: D,
            sectionFooterHeight: P,
        });
    i.useEffect(() => {
        q(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [q, f]);
    let $ = (0, B.Fk)({
            activeCategoryIndex: C,
            isScrolling: E,
            listRef: y,
            onActiveCategoryIndexChange: F.bM.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: b,
        }),
        Z = i.useCallback((e) => {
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
        Z(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [Z, r, f]);
    let Y = i.useCallback(
        (e) => {
            ($(e), Z(e), q(e));
        },
        [$, q, Z],
    );
    return (
        (0, B.FV)({ searchQuery: b, activeCategoryIndex: C, listRef: y }),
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
                                      suggestions: (0, l.jsx)(tL, { onSuggestionClick: (e) => (0, G.Ri)(e, !0) }),
                                  })
                                : (0, l.jsx)(ez.A, {
                                      role: "none presentation",
                                      listPadding: null != r ? tw : tR,
                                      onScroll: Y,
                                      renderRow: _,
                                      renderSection: R,
                                      renderSectionHeader: L,
                                      renderSectionFooter: O,
                                      rowCount: m,
                                      rowCountBySection: f,
                                      rowHeight: n > tx ? tj : t_,
                                      sectionHeaderHeight: D,
                                      sectionFooterHeight: P,
                                      stickyHeaders: !0,
                                      ref: y,
                                  }),
                            Q,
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
    tG = n(909802);
let tB = function (e) {
    let { onKeyDown: t, stickersListRef: n, channel: r, ref: s } = e,
        a = (0, R.ZO)(r),
        o = i.useRef(null),
        { searchQuery: u, isSearchSuggestion: c } = (0, G.RQ)(
            (e) => ({ searchQuery: e.searchQuery, isSearchSuggestion: e.isSearchSuggestion }),
            M.x,
        ),
        d = F.bM.useStore((e) => e.searchPlaceholder),
        [h, m] = F.bM.useStore((e) => [e.inspectedExpressionPosition, e.hasInteracted], M.x),
        f = i.useCallback(
            (e) => {
                (F.bM.setActiveCategoryIndex("" === e ? 0 : -1),
                    F.bM.setInspectedExpressionPosition(0, 0),
                    F.bM.setSearchPlaceholder(null),
                    (0, G.Ri)(e),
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
            className: tG.i,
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
                    "aria-controls": eL.lq,
                    "aria-expanded": !0,
                    ...(m ? { "aria-activedescendant": (0, tW.Aq)(eL.lq, h.columnIndex, h.rowIndex) } : void 0),
                },
            }),
        })
    );
};
n(321073);
var tK = n(53799);
function tH(e, t, n) {
    if ("" === e) return null;
    let l = [],
        i = [];
    return (
        tK.Ay.queryStickers([e], !0)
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
function tQ(e) {
    let { onUpsellClicked: t } = e,
        { location: n } = (0, U.p)(),
        { analyticsLocations: i } = (0, W.Ay)(V.A.STICKER_PICKER),
        r = (0, G.RQ)((e) => e.searchQuery);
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
let tZ = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tY = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    tX = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tJ = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    t0 = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    t1 = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    t2 = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    t5 = t1 + 2,
    t3 = t2 + 2,
    t6 = P()(J.Qz, 200),
    t8 = P()(J.HA, 200);
function t4(e) {
    let { containerWidth: t, channel: r, onSelectSticker: s, closePopout: a, ref: o } = e,
        { location: u } = (0, U.p)(),
        { analyticsLocations: c } = (0, W.Ay)(V.A.STICKER_PICKER),
        h = i.useRef(null),
        f = i.useRef(null),
        p = i.useRef(null),
        g = Y((e) => e.showPremiumUpsell),
        [x, S] = (0, G.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], M.x),
        E = i.useRef("");
    i.useImperativeHandle(o, () => ({ onPickerOpen: eu }));
    let y = (0, R.pD)(r),
        C = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        A = eB(y, C, r),
        I = 0 === A.filter((e) => e.type !== ee.Z2.EMPTY_GUILD_UPSELL).length,
        b = (0, B.oV)({
            gridWrapperRef: h,
            containerWidth: t,
            showingEmptyState: I,
            listPaddingLeft: tY,
            listScrollbarWidth: 8,
        }),
        v = K.tP.useSetting(),
        N = i.useMemo(() => new Set(v), [v]),
        k = i.useMemo(() => tH(x, C, r), [x, C, r]),
        T = (0, R.Gc)(),
        j = (0, R.UT)(),
        _ = (0, d.cf)([w.A], () => w.A.getAllGuildStickers()),
        { sendable: O = [], sendableWithPremium: P = [] } = k ?? {},
        L = O.length + P.length,
        D = i.useCallback(
            (e) => {
                ("" === x ? (0, J.ry)(e) : (0, J.nQ)(e, x, L), s(e.sticker, ee.D6.STICKER_PICKER));
            },
            [s, x, L],
        ),
        q = null != b && b > tZ,
        {
            rowCount: Q,
            rowCountBySection: $,
            stickersGrid: Z,
            gutterWidth: et,
            columnCounts: en,
        } = (0, R._c)({
            filteredStickers: k,
            stickersCategories: A,
            collapsedStickersCategories: N,
            collapsePremiumSearchSection: N.has(tP),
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
            stickersGrid: Z,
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
            gridNavigatorId: eL.lq,
        });
    function eu() {
        let e = r.getGuildId(),
            n = [];
        null !== e && (n = w.A.getStickersByGuildId(e) ?? []);
        let l = 0;
        (null != _ &&
            [..._.values()].forEach((e) => {
                l += e.length;
            }),
            (0, J.p4)({
                containerWidth: t,
                favoriteStickers: T,
                frequentlyUsedStickers: j,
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
            0 === L ? t6(x) : t8(x, L, S);
        }, [x, L, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsxs)(W.f5, {
            value: c,
            children: [
                (0, l.jsx)("div", {
                    className: t$.wx,
                    children: (0, l.jsx)(tB, { ref: p, onKeyDown: ea, stickersListRef: f, channel: r }),
                }),
                I
                    ? (0, l.jsx)(eW, { className: t$.p$ })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)("div", {
                                  ref: h,
                                  className: t$.AD,
                                  id: eL.lq,
                                  ...es,
                                  children:
                                      null != b
                                          ? (0, l.jsx)(tV, {
                                                ref: f,
                                                collapsedStickersCategories: N,
                                                filteredStickers: k,
                                                getStickerItemProps: ei,
                                                getStickerRowProps: er,
                                                gridWidth: b,
                                                gutterWidth: et,
                                                isUsingKeyboardNavigation: eo,
                                                onSelectSticker: D,
                                                rowCount: Q,
                                                rowCountBySection: $,
                                                stickersCategories: A,
                                                stickersGrid: Z,
                                                channel: r,
                                            })
                                          : null,
                              }),
                              (0, l.jsx)(ej, { stickersListRef: f, stickersCategories: A }),
                          ],
                      }),
                g && (0, l.jsx)(tQ, { onUpsellClicked: a }),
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
            id: eL.GX,
            "aria-labelledby": eL.LD,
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
                (y.Ay.trackWithMetadata(ep.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: i, badged: !1 }), (0, G.U)(i));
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
                onSelectSound: P,
                channel: M,
                type: L,
                position: D,
                align: U,
                positionLayerClassName: V,
                closeOnModalOuterClick: W = !1,
                parentModalKey: F,
            } = e,
            B = i.useRef(null),
            K = i.useRef(!1),
            H = i.useRef(null),
            z = i.useRef(null),
            { drawerWidth: q, handleDrawerResizeHandleMouseDown: Q } = (function (e) {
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
                positionContainerRef: B,
                drawerRef: z,
                orientation: "left" === U ? E.R.HORIZONTAL_RIGHT : E.R.HORIZONTAL_LEFT,
            }),
            $ = (0, G.RQ)((e) => e.activeView),
            Z = (0, R.ZO)(M),
            { renderWindow: Y, windowDispatch: X } = i.useContext(T.Ay),
            J = (0, d.bG)([w.A], () => !w.A.hasLoadedStickerPacks),
            ee = (0, j.t)({ location: "expression_picker" }),
            et = (0, b.H)("expression_picker");
        i.useEffect(() => {
            et && (0, v.Fp)();
        }, [et]);
        let en = (0, G.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            el = (0, d.bG)([ne.A], () => ne.A.isOpen()),
            ei = null != F,
            er = (0, m.LA)(F ?? ""),
            es = L.gifs?.allowSending && !u.Fr && null != a,
            ea = L.stickers?.allowSending && null != O,
            eo = !L.expressionPicker?.onlyEmojis && (es || ea),
            eu = L.expressionPicker?.emojiIntention ?? ni.EmojiIntention.CHAT,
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
                        (0, G.v8)());
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && nt._.dispatchToLastSubscribed(ep.jej.TEXTAREA_FOCUS);
                },
                [W, er, ei, el],
            ),
            ef = i.useCallback(() => {
                (0, G.v8)();
            }, []);
        (i.useLayoutEffect(() => {
            function e() {
                $ === eg.kx.GIF && (0, G.v8)();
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
            (0, p.tj)(B, { returnRef: t }));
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
                (0, G.Ri)("");
            }, []),
            i.useEffect(() => {
                ((!ei && (0, m.ue)()) || (ei && !er)) && (0, G.v8)();
            }, [er, ei]),
            i.useEffect(() => {
                null != z.current &&
                    !K.current &&
                    ($ === eg.kx.EMOJI
                        ? H?.current?.onPickerOpen != null && (H?.current?.onPickerOpen(), (K.current = !0))
                        : $ === eg.kx.STICKER
                          ? H?.current?.onPickerOpen == null || J || (H?.current?.onPickerOpen(), (K.current = !0))
                          : (y.Ay.trackWithMetadata(ep.HAw.EXPRESSION_PICKER_OPENED, {
                                width: z.current.offsetWidth,
                                tab: $,
                                badged: !1,
                            }),
                            (K.current = !0)));
            }));
        let eA = i.useCallback((e, t) => P?.(e, "soundboard_picker", t), [P]),
            eI = L.soundmoji?.allowSending === !0 && null != P,
            eb = "left" === U ? "right" : "left",
            ev = null != V ? V : "left" === U ? nr.sj : nr.Jg,
            eN = es
                ? (0, l.jsx)(na, {
                      id: nl.g9,
                      "aria-controls": nl.ni,
                      "aria-selected": $ === eg.kx.GIF,
                      isActive: $ === eg.kx.GIF,
                      viewType: eg.kx.GIF,
                      children: ex.intl.string(ex.t["6gUTsS"]),
                  })
                : null,
            ek = ea
                ? (0, l.jsx)(na, {
                      id: eL.LD,
                      "aria-controls": eL.GX,
                      "aria-selected": $ === eg.kx.STICKER,
                      isActive: $ === eg.kx.STICKER,
                      autoFocus: !Z,
                      viewType: eg.kx.STICKER,
                      children: (0, l.jsx)("div", { className: nr.dG, children: ex.intl.string(ex.t.nf1s3u) }),
                  })
                : null,
            eT = (0, l.jsx)(na, {
                id: nl.k1,
                "aria-controls": nl.Do,
                "aria-selected": $ === eg.kx.EMOJI,
                isActive: $ === eg.kx.EMOJI,
                viewType: eg.kx.EMOJI,
                children: ex.intl.string(ex.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ep.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(k.nE, {
                className: s()(nr.T8, ev),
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
                        ref: B,
                        role: "dialog",
                        "aria-label": ex.intl.string(ex.t.Utlwvi),
                        children: t
                            ? (0, l.jsxs)("div", {
                                  className: nr.jP,
                                  style: { width: null == q ? void 0 : q, [U]: 0 },
                                  ref: z,
                                  children: [
                                      (0, l.jsx)("div", { className: nr.Di, onMouseDown: Q, style: { [eb]: -2 } }),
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
                                                                eN,
                                                                ek,
                                                                eT,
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
                                                        channel: M,
                                                        containerWidth: q,
                                                        onSelectSticker: O,
                                                        closePopout: ef,
                                                        ref: (e) => {
                                                            H.current = e;
                                                        },
                                                    })
                                                  : null,
                                              $ === eg.kx.GIF && es
                                                  ? (0, l.jsx)(N.A, {
                                                        onSelectGIF: a,
                                                        hideFavorites: r,
                                                        persistSearch: !0,
                                                    })
                                                  : null,
                                              $ === eg.kx.EMOJI || L.expressionPicker?.onlyEmojis === !0
                                                  ? (0, l.jsx)(A.default, {
                                                        hasTabWrapper: !0,
                                                        persistSearch: !0,
                                                        channel: M,
                                                        containerWidth: q,
                                                        emojiSize: null != q && q < ns ? nl.as.MEDIUM : nl.as.LARGE,
                                                        pickerIntention: eu,
                                                        showAddEmojiButton: null == M || null != M.guild_id,
                                                        closePopout: ef,
                                                        onSelectEmoji: f,
                                                        ref: (e) => {
                                                            H.current = e;
                                                        },
                                                        isViewingEmojiPacks: ed,
                                                        onViewEmojiPacksChange: ec ? G.ke : void 0,
                                                    })
                                                  : null,
                                              $ === eg.kx.SOUNDBOARD
                                                  ? (0, l.jsx)("div", {
                                                        className: nr.z,
                                                        children: (0, l.jsx)(_.A, {
                                                            guildId: M.guild_id,
                                                            channel: M,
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
    nd = n(265872),
    nh = n(165862),
    nm = n(477782),
    nf = n(460905),
    np = n(408278),
    ng = n(663341),
    nx = n(121681),
    nS = n(492494),
    nE = n(576705),
    ny = n(802455);
function nC(e, t) {
    (z.default.track(ep.HAw.OPEN_MODAL, { type: ep.JJy.CREATE_STICKER_MODAL, location: t }),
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
            return (n) => (0, l.jsx)(t, { guildId: e, ...n });
        }));
}
var nA = n(522174);
function nI(e) {
    let { channel: t, guildId: n, closePopout: r } = e,
        s = i.useRef(null),
        { location: a } = (0, U.p)(),
        { openFilePicker: o, loading: u, isOverlay: c, fileInput: h } = (0, ny.a)({ channel: t, closePopout: r }),
        m = (0, d.bG)([eh.A, nx.Ay], () =>
            (function (e, t, n) {
                let l = t.getGuild(e);
                if (null == l) return !0;
                let i = n.getGuildEmoji(e).filter((t) => !t.managed && !(0, nS.Eg)(t, e)),
                    r = i.filter((e) => e.animated).length,
                    s = (0, e2.sN)(l);
                return i.length - r < s || r < s;
            })(n, eh.A, nx.Ay),
        ),
        f = (0, d.bG)([eh.A, w.A], () => {
            var e, t;
            let l;
            return (
                (e = eh.A),
                (t = w.A),
                null == (l = e.getGuild(n)) || t.getStickersByGuildId(n).length < (0, e2.aG)(l.premiumTier, l)
            );
        }),
        p = ex.intl.string(nA.default.PwbnCt);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(nd.Y, {
                targetElementRef: s,
                position: "bottom",
                align: "right",
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (0, l.jsx)(nh.W, {
                        navId: "expression-picker-add",
                        onClose: t,
                        onSelect: void 0,
                        "aria-label": ex.intl.string(ex.t.OYkgVk),
                        children: (0, l.jsxs)(nm.rX, {
                            children: [
                                (0, l.jsx)(nm.Dr, {
                                    id: "add-emoji",
                                    label: ex.intl.string(ex.t.iMJO37),
                                    iconLeft: nf.ReactionIcon,
                                    leadingAccessory: { type: "icon", icon: nf.ReactionIcon },
                                    subtext: c ? ex.intl.string(ex.t.RMbedC) : m ? void 0 : p,
                                    disabled: u || c || !m,
                                    action: () => {
                                        (t(), o());
                                    },
                                }),
                                (0, l.jsx)(nm.Dr, {
                                    id: "add-sticker",
                                    label: ex.intl.string(ex.t["+nEuqr"]),
                                    iconLeft: ea.StickerIcon,
                                    leadingAccessory: { type: "icon", icon: ea.StickerIcon },
                                    subtext: f ? void 0 : p,
                                    disabled: !f,
                                    action: () => {
                                        (t(), nC(n, a));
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
                        children: (0, l.jsx)(es.m, {
                            text: ex.intl.string(ex.t.OYkgVk),
                            shouldShow: !n,
                            ariaHidden: !0,
                            children: (0, l.jsx)(np.K, {
                                ...e,
                                icon: ng.PlusLargeIcon,
                                variant: "icon-only",
                                size: "sm",
                                "aria-label": ex.intl.string(ex.t.OYkgVk),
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
function nb(e) {
    let { channel: t, canAddStickers: n, closePopout: i } = e,
        r = t.guild_id,
        s = (0, d.bG)([eh.A, nE.A], () => n && null != r && (0, e1.ie)(eh.A.getGuild(r), nE.A).canCreateExpressions);
    return null != r && s
        ? (0, l.jsx)(nI, { channel: t, guildId: r, closePopout: i })
        : (0, l.jsx)(ny.A, { channel: t, closePopout: i });
}
var nv = n(728655),
    nN = n(262177),
    nk = n(580055),
    nT = n(646514),
    nj = n(477155),
    n_ = n(497685),
    nR = n(996566),
    nw = n(336807),
    nO = n(884037),
    nP = n(821102),
    nM = n(803805),
    nL = n(516521),
    nD = n(555704),
    nU = n(297778),
    nV = n(25277),
    nW = n(607470),
    nF = n(327143),
    nG = n(439401),
    nB = n(957565),
    nK = n(415078),
    nH = n(546117),
    nz = n(620632),
    nq = n(773669);
let nQ = { status: "loading" },
    n$ = { status: "failed" },
    nZ = null,
    nY = null;
function nX(e) {
    return e.replace(/^https?:/, "");
}
function nJ(e) {
    return null == nZ || nZ.locale !== e || (null != nZ.expiresAt && nZ.expiresAt <= Date.now()) ? null : nZ.state;
}
var n0 = n(358726),
    n1 = n(801601);
let n2 = (0, q.xI)(nT.A.space.PX_40),
    n5 = (0, q.xI)(nT.A.space.PX_8),
    n3 = (0, q.xI)(nT.A.space.PX_16),
    n6 = (0, q.xI)(nT.A.space.PX_8),
    n8 = (0, q.xI)(nT.A.space.PX_8),
    n4 = (0, q.xI)(nT.A.space.PX_64),
    n7 = n4 + 2 * (n8 + 1) + 2 * n6,
    n9 = { top: 0, bottom: n7, left: n3, right: n3 },
    le = { ...n9, bottom: n6 },
    lt = [133, 100, 56, 100, 120, 80, 100, 60, 133, 100, 90, 110],
    ln = ":skeleton:",
    ll = "gif-favorites";
function li(e, t) {
    return `${e.id}:${t.id ?? t.url}`;
}
function lr(e, t) {
    nB.p5 &&
        (0, tu.L3)(e, async () => {
            let { default: e } = await n.e(22282).then(n.bind(n, 400017));
            return (n) => (0, l.jsx)(e, { ...n, link: t.url });
        });
}
function ls(e) {
    return (0, l.jsx)(nG.A, { className: n1.uJ, ...e });
}
function la(e) {
    let { item: t } = e;
    return t.format === nM.TL.VIDEO && null == t.gifSrc
        ? (0, l.jsx)(nW.A, { className: n0.kH, src: t.src, muted: !0, playsInline: !0, preload: "metadata" })
        : (0, l.jsx)("img", { className: n0.kH, src: t.gifSrc ?? t.src, alt: "" });
}
function lo(e) {
    let { items: t } = e;
    return (0, l.jsx)(nK.A, {
        items: t.slice(0, 3).map((e) => (0, l.jsx)(la, { item: e }, e.id ?? e.url)),
        totalCount: t.length,
        framed: !0,
    });
}
function lu(e) {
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
            className: s()(n0.BA, { [n0.tS]: r.start, [n0.Yp]: r.end }),
            onWheel: c,
            children: (0, l.jsx)(nL.zC, {
                ref: n,
                orientation: "horizontal",
                className: n0.Te,
                onScroll: u,
                children: t,
            }),
        })
    );
}
let lc = i.memo(function (e) {
    let { category: t, isSelected: n, imagePool: r, videoPool: a, onSelect: o } = e,
        u = i.useCallback(() => o(t.name), [o, t.name]),
        c = i.useCallback(
            () =>
                (0, l.jsx)("div", {
                    className: n0.Jm,
                    children: (0, l.jsx)(eR.E, {
                        variant: "body-sm/semibold",
                        color: "text-overlay-light",
                        lineClamp: 1,
                        children: t.name,
                    }),
                }),
            [t.name],
        );
    return (0, l.jsx)("div", {
        className: s()(n0.z9, { [n0.Q3]: n }),
        children: (0, l.jsx)(nO.uG, {
            item: t,
            index: 0,
            format: t.format,
            src: t.src,
            coords: { position: "absolute", top: 0, left: 0, width: 112, height: n4 },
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
function ld(e) {
    var t;
    let n,
        r,
        a,
        {
            hideFavorites: o = !1,
            favorites: u,
            onSelectGIF: c,
            selectedCategory: h,
            onSelectCategory: m,
            onCloseCategory: f,
            categoryContent: p,
        } = e,
        g = i.useRef(null),
        { imagePool: S, videoPool: E } = (0, nO.d5)(),
        y = (function () {
            let e = (0, d.bG)([nq.default], () => nq.default.locale),
                [t, n] = i.useState(() => new Map());
            return (
                i.useEffect(() => {
                    if (null != nJ(e)) return;
                    let t = !0;
                    return (
                        !(async function () {
                            let l = await (async function (e) {
                                (null == nY || nY.locale !== e) &&
                                    (nY = {
                                        locale: e,
                                        promise: (async function (e) {
                                            let t = Date.now(),
                                                n = nP.A.getSelectedFormatType();
                                            (0, n_.Qh)(ep.dD.TRENDING_GIFS);
                                            try {
                                                let { body: l } = await nz.Bo.get({
                                                        url: ep.Rsh.GIFS_TRENDING_GIFS,
                                                        query: { media_format: nP.A.getSelectedFormat(), locale: e },
                                                        rejectWithError: !0,
                                                    }),
                                                    i = l.map((e) => {
                                                        let {
                                                            width: t,
                                                            height: l,
                                                            src: i,
                                                            gif_src: r,
                                                            url: s,
                                                            id: a,
                                                        } = e;
                                                        return {
                                                            width: t,
                                                            height: l,
                                                            src: nX(i),
                                                            gifSrc: nX(r),
                                                            url: s,
                                                            id: a,
                                                            format: n,
                                                        };
                                                    });
                                                return (
                                                    (0, n_.H9)(i, ep.dD.TRENDING_GIFS, { startTime: t, limit: null }),
                                                    { status: "loaded", items: i }
                                                );
                                            } catch {
                                                return n$;
                                            }
                                        })(e),
                                    });
                                let t = nY;
                                try {
                                    let n = await t.promise;
                                    return (
                                        (nZ = {
                                            locale: e,
                                            state: n,
                                            expiresAt: "failed" === n.status ? Date.now() + 3e4 : null,
                                        }),
                                        n
                                    );
                                } finally {
                                    nY === t && (nY = null);
                                }
                            })(e);
                            t && n((t) => new Map(t).set(e, l));
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e]),
                nJ(e) ?? t.get(e) ?? nQ
            );
        })(),
        C = (0, d.bG)([nP.A], () => nP.A.getTrendingCategories());
    i.useEffect(() => {
        0 === C.length && (0, n_.k8)();
    }, [C.length]);
    let { collapsedSections: A, toggleSection: I } =
        ((n = (0, d.bG)([t9.Ay], () => t9.Ay.gifPickerCollapsedSections)),
        (r = i.useCallback(
            (e) => {
                let t = n.includes(e) ? n.filter((t) => t !== e) : [...n, e];
                x.Ay.updatedUnsyncedSettings({ gifPickerCollapsedSections: t });
            },
            [n],
        )),
        { collapsedSections: n, toggleSection: r });
    ((t = !o && !A.includes(ll)),
        (a = i.useRef(!1)),
        i.useEffect(() => {
            !a.current &&
                t &&
                0 !== u.length &&
                ((a.current = !0), (0, n_.Qh)(ep.dD.FAVORITES), (0, n_.H9)(u, ep.dD.FAVORITES, { limit: null }));
        }, [u, t]));
    let [b, v] = i.useState(null),
        N = i.useMemo(() => {
            let e = [];
            return (
                !o &&
                    u.length > 0 &&
                    e.push({
                        id: ll,
                        isCollapsible: !0,
                        name: ex.intl.string(ex.t.y3LQCG),
                        icon: (0, l.jsx)(ei.StarIcon, { size: "xs", color: "currentColor" }),
                        resultType: ep.dD.FAVORITES,
                        items: u,
                        isLoading: !1,
                    }),
                "failed" !== y.status &&
                    e.push({
                        id: "gif-trending",
                        isCollapsible: !1,
                        name: ex.intl.string(ex.t.H6zNFz),
                        icon: (0, l.jsx)(nD.AnalyticsIcon, { size: "xs", color: "currentColor" }),
                        resultType: ep.dD.TRENDING_GIFS,
                        items: "loaded" === y.status ? y.items : [],
                        isLoading: "loading" === y.status,
                    }),
                e
            );
        }, [o, u, y]),
        k = i.useCallback((e) => e.isCollapsible && A.includes(e.id), [A]),
        T = i.useMemo(() => N.map((e) => (k(e) ? 0 : e.isLoading ? lt.length : e.items.length)), [N, k]),
        j = i.useMemo(() => C.filter((e) => e.type === ep.dD.TRENDING_CATEGORY), [C]),
        _ = j.length > 0,
        R = i.useCallback(
            (e, t) => {
                let n = N[e];
                if (null == n) return null;
                if (n.isLoading) return `${n.id}${ln}${t}`;
                let l = n.items[t];
                return null == l ? null : li(n, l);
            },
            [N],
        ),
        w = i.useCallback(
            (e, t, n) => {
                let l = N[e];
                if (null == l) return 0;
                if (l.isLoading) return lt[t % lt.length];
                let i = l.items[t];
                return null == i || i.width <= 0 ? n : Math.round((n * i.height) / i.width);
            },
            [N],
        ),
        O = i.useCallback(
            (e, t, n, l) => {
                (c(t, l),
                    (0, n_.g4)({
                        type: e.resultType,
                        index: n,
                        offset: 0,
                        limit: null,
                        results: e.items.length,
                        totalResults: e.items.length,
                        query: "",
                        gifId: t.id,
                    }));
            },
            [c],
        ),
        P = i.useMemo(() => new Map(N.map((e) => [e.id, (t, n, l) => O(e, t, n, l)])), [N, O]),
        M = i.useCallback(
            (e, t, n, i) => {
                let r = N[e];
                if (null == r) return null;
                if (r.isLoading) return (0, l.jsx)("div", { className: n0.kk, style: n }, i);
                let s = r.items[t];
                return null == s
                    ? null
                    : (0, l.jsx)(
                          nO.uG,
                          {
                              item: s,
                              index: t,
                              format: s.format,
                              src: s.src,
                              coords: n,
                              onClick: P.get(r.id),
                              onContextMenu: lr,
                              renderExtras: ls,
                              focused: i === b,
                              imagePool: S,
                              videoPool: E,
                              "aria-label": (0, nO.$A)(s.src, t),
                          },
                          i,
                      );
            },
            [N, P, b, S, E],
        ),
        L = i.useMemo(() => new Map(N.map((e) => [e.id, () => I(e.id)])), [N, I]),
        D = i.useCallback(
            (e, t, n) => {
                let i = N[e];
                if (null == i) return null;
                let r = k(i);
                return (0, l.jsx)(
                    nH.A,
                    {
                        className: n0.wx,
                        style: t,
                        icon: i.icon,
                        isCollapsed: i.isCollapsible ? r : void 0,
                        onClick: i.isCollapsible ? L.get(i.id) : void 0,
                        collapsedPreview: r ? (0, l.jsx)(lo, { items: i.items }) : void 0,
                        children: i.name,
                    },
                    n,
                );
            },
            [N, k, L],
        ),
        U = i.useCallback(() => n2, []),
        V = i.useCallback(() => g.current?.getItemGrid() ?? [], []),
        W = i.useRef(null),
        F = i.useCallback(() => {
            let e = g.current?.getCoordsMap() ?? {};
            if (W.current?.source === e) return W.current.absolute;
            let t = {};
            return (
                N.forEach((n, l) => {
                    let i = e[`__section__${l}`]?.top ?? 0;
                    for (let [l, r] of Object.entries(e))
                        null != r && l.startsWith(`${n.id}:`) && !l.includes(ln) && (t[l] = { ...r, top: r.top + i });
                }),
                (W.current = { source: e, absolute: t }),
                t
            );
        }, [N]),
        G = i.useCallback(
            (e) => {
                let t = F()[e];
                (null != t && g.current?.scrollIntoViewRect({ start: t.top - n2 - 10, end: t.top + t.height + 10 }),
                    v(e));
            },
            [F],
        ),
        B = i.useCallback(
            (e, t) => {
                for (let n of N) {
                    let l = n.items.findIndex((t) => li(n, t) === e);
                    if (-1 !== l) return void O(n, n.items[l], l, t);
                }
            },
            [N, O],
        ),
        K = i.useCallback(
            (e) => {
                e === h ? f() : m(e);
            },
            [h, m, f],
        );
    return (0, l.jsxs)("div", {
        className: s()(n0.DY, { [n0.HE]: _ }),
        children: [
            null != p
                ? (0, l.jsxs)("div", {
                      className: n0.Yq,
                      children: [
                          (0, l.jsxs)("div", {
                              className: n0.bV,
                              children: [
                                  (0, l.jsx)(np.K, {
                                      variant: "secondary",
                                      size: "sm",
                                      icon: nj.ArrowSmallLeftIcon,
                                      "aria-label": ex.intl.string(ex.t["13/7kX"]),
                                      onClick: f,
                                  }),
                                  (0, l.jsx)(e_.D, {
                                      variant: "heading-sm/semibold",
                                      color: "text-default",
                                      lineClamp: 1,
                                      children: h,
                                  }),
                              ],
                          }),
                          p,
                      ],
                  })
                : (0, l.jsx)(nV.A, {
                      getItemGrid: V,
                      getCoordsMap: F,
                      onFocus: G,
                      onSelect: B,
                      children: (0, l.jsx)(nF.A, {
                          desiredItemWidth: 200,
                          maxColumns: 8,
                          children: (e) =>
                              (0, l.jsx)(nU.f, {
                                  ref: g,
                                  className: n0.p_,
                                  sections: T,
                                  columns: e,
                                  itemGutter: n5,
                                  padding: _ ? n9 : le,
                                  getItemKey: R,
                                  getItemHeight: w,
                                  getSectionHeight: U,
                                  renderSection: D,
                                  renderItem: M,
                                  chunkSize: 128,
                              }),
                      }),
                  }),
            _
                ? (0, l.jsx)("div", {
                      className: n0.Ec,
                      "data-gif-category-strip": !0,
                      children: (0, l.jsx)(lu, {
                          children: j.map((e) =>
                              (0, l.jsx)(
                                  lc,
                                  { category: e, isSelected: e.name === h, imagePool: S, videoPool: E, onSelect: K },
                                  e.name,
                              ),
                          ),
                      }),
                  })
                : null,
        ],
    });
}
var lh = n(650583),
    lm = n(343592);
let lf = (0, q.xI)(nT.A.space.PX_16),
    lp = { top: lf, right: lf, bottom: lf, left: lf },
    lg = { top: 0, right: lf, bottom: n7, left: lf };
function lx(e) {
    return e.stopPropagation();
}
let lS = { kind: "front" },
    lE = { kind: "search" };
class ly extends i.PureComponent {
    state = { view: lS };
    componentDidMount() {
        (n_.V$(),
            document.addEventListener("keydown", this.backToFrontPage),
            "" !== this.props.query && this.search(this.props.query, ep.dD.SEARCH));
    }
    componentDidUpdate(e) {
        let { view: t } = this.state;
        ("" === e.query && "" !== this.props.query && "front" === t.kind && this.search(this.props.query, ep.dD.SEARCH),
            "" !== e.query && "" === this.props.query && "search" === t.kind && this.setState({ view: lS }));
    }
    componentWillUnmount() {
        (n_.Se(), document.removeEventListener("keydown", this.backToFrontPage));
    }
    search(e, t, n) {
        (n_.$P(e, t, n), this.setState({ view: "" === e ? lS : lE }));
    }
    handleSelectGIF = (e, t) => {
        document.activeElement?.closest("[data-gif-category-strip]") != null
            ? document.activeElement?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }))
            : this.props.onSelectGIF(e, t);
    };
    backToFrontPage = (e) => {
        e.key !== lh.dh.ESCAPE ||
            ("front" !== this.state.view.kind && (e.stopPropagation(), e.preventDefault(), this.handleClearQuery()));
    };
    focusSearchBar() {
        this.props.searchBarRef.current?.focus();
    }
    handleChangeQuery = (e) => {
        ((0, G.Ri)(e), this.search(e, ep.dD.SEARCH));
    };
    handleSelectSuggestion = (e) => {
        ((0, G.Ri)(""), n_.Se(), this.search(e, ep.dD.SEARCH_SUGGESTION, !0));
    };
    handleClearQuery = () => {
        ((0, G.Ri)(""), n_.Se(), this.setState({ view: lS }, () => this.focusSearchBar()));
    };
    handleSelectCategory = (e) => {
        (n_.Se(),
            n_.$P(e, ep.dD.TRENDING_CATEGORY, !0),
            this.setState({ view: { kind: "category", name: e } }, () => this.focusSearchBar()));
    };
    handleCloseCategory = () => {
        (n_.Se(), this.setState({ view: lS }, () => this.focusSearchBar()));
    };
    renderHeader() {
        let { view: e } = this.state,
            t = (0, nw.w)();
        return (0, l.jsxs)("div", {
            className: lm.wx,
            children: [
                "search" === e.kind
                    ? (0, l.jsx)(np.K, {
                          variant: "icon-only",
                          size: "sm",
                          icon: nj.ArrowSmallLeftIcon,
                          "aria-label": ex.intl.string(ex.t["13/7kX"]),
                          onClick: this.handleClearQuery,
                      })
                    : null,
                (0, l.jsx)("div", {
                    className: lm.ON,
                    children: (0, l.jsx)(tF.I, {
                        query: "category" === e.kind ? "" : this.props.query,
                        onChange: this.handleChangeQuery,
                        onClear: this.handleClearQuery,
                        placeholder: t,
                        "aria-label": t,
                        ref: this.props.searchBarRef,
                        autoFocus: !0,
                    }),
                }),
            ],
        });
    }
    renderResults(e, t, n) {
        let { resultItems: i, resultQuery: r, suggestions: s } = this.props;
        return (0, l.jsx)(nO.Ay, {
            className: lm.Xv,
            padding: n,
            itemGutter: n5,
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
        });
    }
    renderContent() {
        let { hideFavorites: e, favorites: t, query: n } = this.props,
            { view: i } = this.state;
        return "search" === i.kind
            ? this.renderResults(ep.dD.SEARCH, n, lp)
            : (0, l.jsx)(ld, {
                  hideFavorites: e,
                  favorites: t,
                  onSelectGIF: this.handleSelectGIF,
                  selectedCategory: "category" === i.kind ? i.name : null,
                  onSelectCategory: this.handleSelectCategory,
                  onCloseCategory: this.handleCloseCategory,
                  categoryContent:
                      "category" === i.kind ? this.renderResults(ep.dD.TRENDING_CATEGORY, i.name, lg) : null,
              });
    }
    render() {
        return (0, l.jsxs)("div", {
            id: nl.ni,
            role: "tabpanel",
            "aria-labelledby": nl.g9,
            className: lm.iE,
            onClick: lx,
            ref: this.props.forwardedRef,
            children: [this.renderHeader(), (0, l.jsx)("div", { className: lm.Qs, children: this.renderContent() })],
        });
    }
}
function lC(e) {
    let { ref: t, ...n } = e,
        {
            query: r,
            resultQuery: s,
            resultItems: a,
            suggestions: o,
        } = (0, d.cf)([nP.A], () => ({
            query: nP.A.getQuery(),
            resultQuery: nP.A.getResultQuery(),
            resultItems: nP.A.getResultItems(),
            suggestions: nP.A.getSuggestions(),
        })),
        u = (0, G.RQ)((e) => e.searchQuery),
        c = (0, nR.IE)(),
        h = i.useRef(null);
    return (0, l.jsx)(ly, {
        ...n,
        forwardedRef: t,
        query: null != r && "" !== r ? r : u,
        resultQuery: s,
        resultItems: a,
        suggestions: o,
        favorites: c,
        searchBarRef: h,
    });
}
var lA = n(931959),
    lI = n(126136),
    lb = n(773506),
    lv = n(837381),
    lN = n(775602),
    lk = n(531685),
    lT = n(400041),
    lj = n(950979),
    l_ = n(672868);
let lR = "sticker-picker-category-",
    { itemIdForIndex: lw } = (0, ec.J)(lR);
function lO(e) {
    return e?.type === ee.Z2.GUILD || e?.type === ee.Z2.EMPTY_GUILD_UPSELL;
}
function lP(e, t) {
    let n = e[t + 1];
    return null != n && lO(e[t]) && !lO(n);
}
function lM(e) {
    let { category: t, categoryIndex: n, categories: r, activeIndex: a, shouldAnimate: o, onClick: u } = e,
        c = (0, U.p)(),
        d = (0, G.RQ)((e) => "" !== e.searchQuery),
        h = (0, lv.rm)(lw(n)),
        m = a === n,
        f = !d && m,
        p = t.type === ee.Z2.GUILD || t.type === ee.Z2.EMPTY_GUILD_UPSELL ? eh.A.getGuild(t.id) : null,
        g = t.type === ee.Z2.PACK ? w.A.getStickerPack(t.id) : null,
        x = t.type === ee.Z2.FAVORITE || t.type === ee.Z2.RECENT;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsxs)(lj.tC, {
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
                className: s()({ [l_.U]: null != g }),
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
                              className: lj.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    t.type === ee.Z2.RECENT
                        ? (0, l.jsx)(er.ClockIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: lj.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    null != p
                        ? (0, l.jsx)(lT.A, {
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
            lP(r, n) ? (0, l.jsx)(lj.iQ, {}) : null,
        ],
    });
}
let lL = (e) => {
    let { className: t, stickersListRef: n, stickersCategories: r } = e,
        a = i.useRef(null),
        o = F.bM.useStore((e) => e.activeCategoryIndex),
        u = (0, d.bG)([lN.Ay], () => lN.Ay.useReducedMotion),
        c = (0, d.bG)([lk.A], () => lk.A.isFocused()),
        h = !u && c,
        {
            firstPackIndex: m,
            firstPackOffsetTop: f,
            nonPackCategoryCount: p,
        } = i.useMemo(() => {
            let e = r.findIndex((e) => e.type === ee.Z2.PACK),
                t = -1 === e ? r.length : e,
                n = 0;
            for (let e = 0; e < t; e++) n += 52 + 25 * !!lP(r, e);
            return { firstPackIndex: e, firstPackOffsetTop: n, nonPackCategoryCount: t };
        }, [r]),
        g = i.useCallback(() => f, [f]),
        x = i.useCallback((e) => lP(r, e), [r]),
        {
            railClassName: S,
            isShowingShortcut: E,
            updateScrollState: y,
            getScrollOffsetForIndex: C,
        } = (0, lj.gc)({
            categoryListRef: a,
            categoryCount: r.length,
            hasShortcut: -1 !== m && p >= 7,
            getShortcutTop: g,
            hasSeparatorAt: x,
        }),
        A = i.useCallback(
            (e, t, n) =>
                (0, l.jsx)(
                    lM,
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
        listPadding: lj.yq,
        onScroll: y,
        renderCategoryListItem: A,
        rowCount: r.length,
        categories: r,
        categoryHeight: I,
        getScrollOffsetForIndex: C,
        navId: "sticker-picker-categories",
        itemIdPrefix: lR,
        children: (e) =>
            E
                ? (0, l.jsx)(lj.V$, {
                      icon: ea.StickerIcon,
                      label: ex.intl.string(nA.default.eMPWlT),
                      onClick: () => {
                          (e(m), a.current?.scrollTo(f));
                      },
                  })
                : null,
    });
};
var lD = n(974504),
    lU = n(998304),
    lV = n(515718),
    lW = n(85883),
    lF = n(492479);
let lG = i.memo(function (e) {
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
                        : ((await (0, lV.S4)(n)) ?? []).map((e) => {
                              let [t, n, l] = e;
                              return (0, lU.Ob)(t, n, l);
                          }),
                [n],
            )),
            (0, lW.A)(n, r));
    if (null == d || null == c.source) return null;
    if (d.type === ee.op.CREATE_STICKER)
        return (0, l.jsx)(lD.A, {
            className: u,
            graphicPrimary: (0, l.jsx)("div", {
                className: lF.P,
                children: (0, l.jsx)(tt.PlusSmallIcon, { size: "md", color: "currentColor", className: lF.K }),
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
                          graphic: (0, l.jsx)(lT.A, { guild: t, size: 32, shouldAnimate: !1 }),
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
    return (0, l.jsx)(lD.A, {
        className: u,
        graphicPrimary: (0, l.jsx)(ef.A, { isInteracting: !0, size: 40, sticker: h, disableAnimation: !0 }),
        graphicSecondary: f,
        titlePrimary: h.name,
        titleSecondary: p,
        isLocked: g,
        glowColors: m,
    });
});
var lB = n(814750),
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
            stickerSize: C,
            ownedStickerPacks: A,
            enlargeOnInteraction: I = !1,
            channel: b,
            currentUser: v,
            checkSendability: N = !0,
            isSectionNitroLocked: k = !1,
        } = e,
        { location: T } = (0, U.p)(),
        j = C + 2 * y,
        _ = i.useMemo(
            () => ({
                gridColumnGap: c,
                gridTemplateColumns: `repeat(auto-fill, ${j}px)`,
                height: j,
                paddingRight: t ? void 0 : j,
            }),
            [t, c, j],
        ),
        R = i.useMemo(() => ({ width: C, height: C, padding: y }), [y, C]),
        [w, O] = (0, tc.A)(null, 300);
    return (0, l.jsx)("div", {
        className: lK.nM,
        style: _,
        ...u?.(x),
        children: E.map((e) => {
            let u = e.visibleRowIndex === d?.rowIndex && e.columnIndex === d?.columnIndex,
                c = e.type === ee.op.STICKER && I && u,
                E = (0, a.throttle)(() => {
                    h?.current === !0 || m?.current === !0 || (u && d?.source != null) || p?.(e);
                }, 250),
                { ref: y, tabIndex: j, onFocus: _, ...P } = o?.(e.columnIndex, x) ?? {};
            switch (e.type) {
                case ee.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...P,
                            children: (0, l.jsxs)(f.D, {
                                "aria-label": e.name,
                                className: s()(lK.wP, S, { [lK.Kj]: u }),
                                innerRef: y,
                                tabIndex: j,
                                onFocus: _ ?? E,
                                onMouseMove: E,
                                onClick: function () {
                                    e.type === ee.op.CREATE_STICKER && nC(e.guild_id, T);
                                },
                                style: R,
                                children: [
                                    !I && (0, l.jsx)("div", { className: lK.fw }),
                                    (0, l.jsx)("div", {
                                        className: lK.P0,
                                        children: (0, l.jsx)(tt.PlusSmallIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: lK.Kk,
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
                    let a = (N ? (0, eF.W$)(e.sticker, v, b) : eF.Ux.SENDABLE) !== eF.Ux.SENDABLE && !k,
                        o = t && null != A && (0, em.FD)(e.sticker) && !A.has(e.sticker.pack_id);
                    return (0, i.createElement)(
                        "div",
                        { ...P, key: e.sticker.id },
                        (0, l.jsxs)(f.D, {
                            className: s()(lK.yI, S, { [lK.PV]: u, [lK.TV]: w === e.sticker.id, [lB.O]: a }),
                            innerRef: y,
                            tabIndex: j,
                            onFocus: _ ?? E,
                            onMouseMove: E,
                            onClick: function (t) {
                                if (h?.current === !0 || m?.current === !0) return;
                                let n = t.altKey;
                                (n && e.type === ee.op.STICKER && !(0, em.o1)(e.sticker.id) && O(e.sticker.id),
                                    g?.(e, n));
                            },
                            onContextMenu: function (e) {
                                (0, tu.L3)(e, async () => {
                                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                        n.bind(n, 233503),
                                    );
                                    return (t) => (0, l.jsx)(e, { ...t });
                                });
                            },
                            style: R,
                            "data-type": en.g.STICKER,
                            "data-id": e.sticker.id,
                            "data-name": e.sticker.name,
                            "data-format-type": e.sticker.format_type,
                            children: [
                                (0, l.jsx)(ta.A, {
                                    children: a
                                        ? `${(0, ef.h)(e.sticker)}, ${ex.intl.string(nA.default.q1D42l)}`
                                        : (0, ef.h)(e.sticker),
                                }),
                                (0, l.jsxs)("div", {
                                    "aria-hidden": !0,
                                    children: [
                                        !I && (0, l.jsx)("div", { className: lK.fw }),
                                        (0, l.jsx)(ef.A, {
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
                                            size: C,
                                        }),
                                        o ? (0, l.jsx)(th, { size: 20 }) : null,
                                    ],
                                }),
                                a
                                    ? (0, l.jsx)("span", {
                                          className: lB.N,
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
var lz = n(524177),
    lq = n(703305),
    lQ = n(217608);
let l$ = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    lZ = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    lY = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    lX = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    lJ = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    l0 = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    l1 = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    l2 = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    l5 = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    l3 = l1 + 2 + l5,
    l6 = l2 + 2 + l5,
    l8 = [lY, lJ, 72, 0],
    l4 = [lX, lJ, 72, 0],
    l7 = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    l9 = "sticker-search-nitro",
    ie = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function it(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: lQ.yB,
        children: ie.map((e) =>
            (0, l.jsx)(
                f.D,
                {
                    className: lQ.x_,
                    onClick: () => t(e),
                    children: (0, l.jsx)(eR.E, { variant: "body-sm/normal", color: "text-default", children: e }),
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
            rowCount: m,
            rowCountBySection: f,
            stickersCategories: p,
            stickersGrid: g,
            channel: x,
            ref: S,
        } = e,
        E = i.useRef(!1),
        y = i.useRef(null),
        [C, A] = F.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], M.x),
        { analyticsLocations: I } = (0, W.Ay)(V.A.STICKER_PICKER),
        b = (0, G.RQ)((e) => e.searchQuery),
        v = (0, d.bG)([w.A], () => w.A.getPremiumPacks()),
        N = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        k = e$.Ay.canUseCustomStickersEverywhere(N),
        {
            renderRow: T,
            renderSection: j,
            renderSectionFooter: _,
            sectionFooterHeight: R,
            renderSectionHeader: O,
            sectionHeaderHeight: P,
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
                        s = (0, G.RQ)((e) => e.searchQuery);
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
                                          ? (0, eZ.vr)(a.id)
                                          : ((0, J.Dt)({ sticker: a, location: { ...o, object: ep.ZSU.STICKER } }),
                                            (0, eZ.uK)(a.id))
                                      : t(e);
                            },
                            [r.location, s, l, n, t],
                        ),
                    };
                })({ onSelectSticker: r, channel: x, currentUser: S }),
                [A, I] = i.useState(!1),
                b = i.useCallback((e) => {
                    K.tP.updateSetting(Array.from(e));
                }, []),
                v = i.useCallback(
                    (e) => {
                        let t = m[e],
                            i = t?.[0]?.gridSectionIndex,
                            r = null != i && (il(i, p) || (null == p && f[i]?.isNitroLocked === !0));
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
                                      onInspect: y,
                                      onSelect: C,
                                      rowIndex: e,
                                      stickerClassName: lQ.yI,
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
                    [m, a, o, u, c, d, h, y, C, n, g, x, S, p, f],
                ),
                N = i.useCallback(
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
                T = i.useCallback(
                    (e, t) => {
                        let n = f[e],
                            i = il(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && N(e));
                        if (null != p && !r) return t;
                        let o = i || (r && (0 === e || f[e - 1]?.isNitroLocked !== !0));
                        return (0, l.jsx)(
                            "div",
                            {
                                role: "rowgroup",
                                className: s()(lz.uW, { [lq.ES]: r, [lq.yW]: o, [lq.Mk]: a }),
                                children: t,
                            },
                            e,
                        );
                    },
                    [p, f, N],
                ),
                j = i.useCallback(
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
                _ = i.useCallback(
                    (e) => {
                        let n = f[e];
                        if (null != p) {
                            let { sendable: n, sendableWithPremium: i } = p;
                            if (0 === e && n.length > 0) return null;
                            if (il(e, p))
                                return (0, l.jsx)(
                                    nH.A,
                                    {
                                        className: s()(lz.ln, lq.bV),
                                        "aria-label": ex.intl.string(ex.t.pAF6xE),
                                        icon: (0, l.jsx)(eO.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(l9),
                                        onClick: () => j(l9, { isStickerPack: !1 }),
                                        children: ex.intl.string(ex.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: lQ.yF, children: (0, l.jsx)(eK.c, {}) }) : null,
                                    (0, l.jsx)(
                                        nH.A,
                                        {
                                            className: lz.ln,
                                            "aria-label": ex.intl.string(ex.t.wbfJFh),
                                            children: ex.intl.string(ex.t["05Z/0l"]),
                                        },
                                        "stickers-you-might-like-header",
                                    ),
                                ],
                            });
                        }
                        let i = s()(lz.ln, lq.bV),
                            r =
                                t.has(n.id) && n.stickers.length > 0
                                    ? (0, l.jsx)(nK.A, {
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
                                    nH.A,
                                    {
                                        className: i,
                                        "aria-label": ex.intl.formatToPlainString(ex.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(ei.StarIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        collapsedPreview: r,
                                        onClick: () => j(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case ee.Z2.RECENT:
                                return (0, l.jsx)(
                                    nH.A,
                                    {
                                        className: i,
                                        "aria-label": ex.intl.formatToPlainString(ex.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(er.ClockIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        collapsedPreview: r,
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
                                    nH.A,
                                    {
                                        className: i,
                                        "aria-label": ex.intl.formatToPlainString(ex.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(lT.A, { guild: e, shouldAnimate: !1, className: lz.I4 }),
                                        isCollapsed: t.has(e.id),
                                        collapsedPreview: r,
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
                                    nH.A,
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
                                        onClick: () => j(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                        }
                    },
                    [t, p, f, j],
                ),
                R = i.useCallback(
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
                renderSection: T,
                renderSectionHeader: _,
                sectionHeaderHeight: R,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return il(e, p)
                                ? (0, l.jsx)("div", { className: lq.pQ }, "nitro-end-divider")
                                : ii(e, p)
                                  ? (0, l.jsx)(
                                        "div",
                                        {
                                            className: lq.X7,
                                            children: (0, l.jsx)("div", {
                                                className: lq.GG,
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
                                          e6,
                                          {
                                              className: lQ.Ij,
                                              guildId: n.id,
                                              channel: x,
                                              shouldTrackUpsellViewed: !A,
                                              setTrackedUpsellViewed: I,
                                          },
                                          `sticker-picker-empty-guild-inline-upsell-${n.id}`,
                                      ),
                            s = null;
                        return (
                            k(e)
                                ? (s = (0, l.jsx)(
                                      "div",
                                      {
                                          className: lq.X7,
                                          children: (0, l.jsx)("div", {
                                              className: lq.GG,
                                              children: (0, l.jsx)(to.LockIcon, { size: "xs", color: "currentColor" }),
                                          }),
                                      },
                                      "nitro-start-divider",
                                  ))
                                : N(e) && (s = (0, l.jsx)("div", { className: lq.pQ }, "nitro-end-divider")),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [f, t, p, x, A, k, N],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return il(e, p) ? 33 : 41 * !!ii(e, p);
                        let n = f[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== ee.Z2.EMPTY_GUILD_UPSELL || l || (i += l7),
                            k(e) ? (i += 41) : N(e) && (i += 33),
                            i
                        );
                    },
                    [p, f, t, k, N],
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
            ownedStickerPacks: i.useMemo(() => new Set(v.map((e) => e.id)), [v]),
            channel: x,
            currentUser: N,
        }),
        { onScroll: L, upsell: D } = e9({
            canUseStickersEverywhere: k,
            listRef: y,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: P,
            sectionFooterHeight: R,
            className: lq.Kv,
        });
    i.useEffect(() => {
        L(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [L, f]);
    let q = (0, B.Fk)({
            activeCategoryIndex: C,
            isScrolling: E,
            listRef: y,
            onActiveCategoryIndexChange: F.bM.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: b,
        }),
        Q = i.useCallback(
            (e) => {
                (q(e), L(e));
            },
            [q, L],
        );
    return (
        (0, B.FV)({ searchQuery: b, activeCategoryIndex: C, listRef: y }),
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
                className: lQ.iE,
                children: (0, l.jsxs)("div", {
                    className: lQ.AD,
                    children: [
                        null != r && 0 === r.sendable.length && 0 === r.sendableWithPremium.length
                            ? (0, l.jsx)(eH.A, {
                                  message: ex.intl.string(ex.t["zc+LQd"]),
                                  className: lQ.BZ,
                                  suggestions: (0, l.jsx)(it, { onSuggestionClick: (e) => (0, G.Ri)(e, !0) }),
                              })
                            : (0, l.jsx)(ez.A, {
                                  role: "none presentation",
                                  listPadding: null != r ? l4 : l8,
                                  onScroll: Q,
                                  renderRow: T,
                                  renderSection: j,
                                  renderSectionHeader: O,
                                  renderSectionFooter: _,
                                  rowCount: m,
                                  rowCountBySection: f,
                                  rowHeight: n > l$ ? l3 : l6,
                                  sectionHeaderHeight: P,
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
var is = n(627167);
let ia = { getId: (e) => e.id, getName: (e) => e.name, getUsageKey: (e) => e.id },
    io = new Set([ee.Z2.GUILD, ee.Z2.PACK, ee.Z2.FAVORITE, ee.Z2.RECENT]);
var iu = n(671644);
let ic = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    id = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    ih = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    im = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    ip = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    ig = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    ix = ip + 2,
    iS = ig + 2,
    iE = P()(J.Qz, 200),
    iy = P()(J.HA, 200);
function iC(e) {
    let { containerWidth: t, channel: n, onSelectSticker: r, closePopout: s, ref: a } = e,
        { location: o } = (0, U.p)(),
        { analyticsLocations: u } = (0, W.Ay)(V.A.STICKER_PICKER),
        c = i.useRef(null),
        h = i.useRef(null),
        m = i.useRef(null),
        f = Y((e) => e.showPremiumUpsell),
        [p, g] = (0, G.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], M.x),
        x = i.useRef(""),
        S = (0, R.pD)(n),
        E = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        y = eB(S, E, n),
        C = (0, d.bG)([t9.Ay], () => t9.Ay.emojiPickerSortOrder),
        A = (0, d.bG)([lA.A], () => ((0, lb.P5)(C) ? lA.A.stickerFrecencyWithoutFetchingLatest.usageHistory : lb.Bi)),
        I = i.useMemo(
            () =>
                C === is.h.DEFAULT
                    ? y
                    : y.map((e) => {
                          var t;
                          return io.has(e.type) ? { ...e, stickers: ((t = e.stickers), (0, lb.Ez)(t, C, A, ia)) } : e;
                      }),
            [y, C, A],
        ),
        b = 0 === I.filter((e) => e.type !== ee.Z2.EMPTY_GUILD_UPSELL).length,
        v = (0, B.oV)({
            gridWrapperRef: c,
            containerWidth: t,
            showingEmptyState: b,
            listPaddingLeft: 12,
            listScrollbarWidth: 8,
        }),
        N = K.tP.useSetting(),
        k = i.useMemo(() => new Set(N), [N]),
        T = i.useMemo(() => tH(p, E, n), [p, E, n]),
        j = (0, R.Gc)(),
        _ = (0, R.UT)(),
        O = (0, d.cf)([w.A], () => w.A.getAllGuildStickers()),
        { sendable: P = [], sendableWithPremium: L = [] } = T ?? {},
        D = P.length + L.length,
        z = i.useCallback(
            (e) => {
                ("" === p ? (0, J.ry)(e) : (0, J.nQ)(e, p, D), r(e.sticker, ee.D6.STICKER_PICKER));
            },
            [r, p, D],
        ),
        q = null != v && v > ic,
        {
            rowCount: Q,
            rowCountBySection: $,
            stickersGrid: Z,
            gutterWidth: et,
            columnCounts: en,
        } = (0, R._c)({
            filteredStickers: T,
            stickersCategories: I,
            collapsedStickersCategories: k,
            collapsePremiumSearchSection: k.has(l9),
            listWidth: v,
            listPaddingRight: id,
            stickerNodeMargin: q ? ih : im,
            stickerNodeWidth: q ? ix : iS,
        }),
        {
            getItemProps: ei,
            getRowProps: er,
            gridContainerProps: es,
            handleGridContainerKeyDown: ea,
            isUsingKeyboardNavigation: eo,
        } = el({
            columnCounts: en,
            stickersListRef: h,
            stickersGrid: Z,
            onGridItemSelect: i.useCallback(
                (e, t) => {
                    let { location: l } = t;
                    switch (e.type) {
                        case ee.op.CREATE_STICKER:
                            nC(e.guild_id, o);
                            break;
                        case ee.op.STICKER:
                            if (null == e.sticker) break;
                            tp({ descriptor: e, currentUser: E, channel: n, onSelect: z });
                    }
                },
                [o, E, n, z],
            ),
            store: F.bM,
            setInspectedStickerPosition: F.bM.setInspectedExpressionPosition,
            gridNavigatorId: eL.lq,
        });
    function eu() {
        let e = n.getGuildId(),
            l = [];
        null !== e && (l = w.A.getStickersByGuildId(e) ?? []);
        let i = 0;
        (null != O &&
            [...O.values()].forEach((e) => {
                i += e.length;
            }),
            (0, J.p4)({
                containerWidth: t,
                favoriteStickers: j,
                frequentlyUsedStickers: _,
                guildStickers: l,
                stickersTotal: i,
            }));
    }
    return (
        i.useEffect(
            () => () => {
                (F.bM.resetStoreState(), X(!1));
            },
            [],
        ),
        i.useImperativeHandle(a, () => ({ onPickerOpen: eu })),
        i.useEffect(() => {
            ("" === x.current && "" !== p && (0, J.Fg)(), (x.current = p));
        }, [p]),
        i.useEffect(() => {
            0 === D ? iE(p) : iy(p, D, g);
        }, [p, D, g]),
        i.useLayoutEffect(() => {
            m.current?.focus();
        }, []),
        (0, l.jsxs)(W.f5, {
            value: u,
            children: [
                (0, l.jsx)("div", {
                    className: iu.wx,
                    children: (0, l.jsx)(tB, { ref: m, onKeyDown: ea, stickersListRef: h, channel: n }),
                }),
                b
                    ? (0, l.jsx)(eW, { className: iu.p$ })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)("div", {
                                  ref: c,
                                  className: iu.AD,
                                  id: eL.lq,
                                  onMouseLeave: () => (0, lI.Uf)(F.bM),
                                  onMouseMove: (e) => (0, lI.Hn)(F.bM, e),
                                  ...es,
                                  children:
                                      null != v
                                          ? (0, l.jsx)(ir, {
                                                ref: h,
                                                collapsedStickersCategories: k,
                                                filteredStickers: T,
                                                getStickerItemProps: ei,
                                                getStickerRowProps: er,
                                                gridWidth: v,
                                                gutterWidth: et,
                                                isUsingKeyboardNavigation: eo,
                                                onSelectSticker: z,
                                                rowCount: Q,
                                                rowCountBySection: $,
                                                stickersCategories: I,
                                                stickersGrid: Z,
                                                channel: n,
                                            })
                                          : null,
                              }),
                              (0, l.jsx)(lL, { className: iu.jv, stickersListRef: h, stickersCategories: I }),
                              (0, l.jsx)(lG, { className: iu.qV, stickersGrid: Z, channel: n, currentUser: E }),
                          ],
                      }),
                f && (0, l.jsx)(tQ, { onUpsellClicked: s }),
            ],
        })
    );
}
let iA = function (e) {
    let { ref: t, ...n } = e;
    return (
        (0, R.XQ)(),
        (0, l.jsx)("div", {
            className: iu.iE,
            id: eL.GX,
            "aria-labelledby": eL.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(D.y, { className: iu.Mz }) : (0, l.jsx)(iC, { ...n, ref: t }),
        })
    );
};
var iI = n(223705);
let ib = i.memo(function (e) {
        let { isActive: t, viewType: n, autoFocus: i = !1, "aria-controls": r, children: a, ...o } = e;
        return (0, l.jsx)(f.D, {
            role: "tab",
            autoFocus: i,
            "aria-controls": t ? r : void 0,
            ...o,
            onClick: () => {
                (y.Ay.trackWithMetadata(ep.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: n, badged: !1 }), (0, G.U)(n));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(iI.Mf, { [iI.yR]: t }),
            children: (0, l.jsx)(eR.E, {
                variant: t ? "body-md/semibold" : "body-md/medium",
                color: "none",
                className: iI.Gn,
                children: a,
            }),
        });
    }),
    iv = i.memo(function (e) {
        let {
                returnRef: t,
                positionTargetRef: n,
                hideGifFavorites: r,
                onSelectGIF: a,
                onSelectEmoji: f,
                onSelectSticker: A,
                onSelectSound: N,
                channel: O,
                type: P,
                position: M,
                align: L,
                positionLayerClassName: D,
                closeOnModalOuterClick: U = !1,
                parentModalKey: V,
            } = e,
            W = i.useRef(null),
            F = i.useRef(!1),
            B = i.useRef(null),
            K = i.useRef(null),
            { renderWindow: H, windowDispatch: z } = i.useContext(T.Ay),
            { height: q, handleResizeHandleMouseDown: Q } = (function (e) {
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
            })({ containerRef: W, positionTargetRef: n, renderWindow: H }),
            $ = (0, G.RQ)((e) => e.activeView),
            Z = (0, R.ZO)(O),
            Y = (0, d.bG)([w.A], () => !w.A.hasLoadedStickerPacks),
            X = (0, j.t)({ location: "expression_picker" }),
            J = (0, b.H)("expression_picker");
        i.useEffect(() => {
            J && (0, v.Fp)();
        }, [J]);
        let ee = (0, G.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            et = (0, d.bG)([ne.A], () => ne.A.isOpen()),
            en = null != V,
            el = (0, m.LA)(V ?? ""),
            ei = P.gifs?.allowSending && !u.Fr && null != a,
            er = P.stickers?.allowSending && null != A,
            es = !P.expressionPicker?.onlyEmojis && (ei || er),
            ea = P.expressionPicker?.emojiIntention ?? ni.EmojiIntention.CHAT,
            eo = J && (0, I.z)(ea),
            eu = eo && ee,
            ec = null != O.guild_id && ea !== ni.EmojiIntention.NO_CUSTOM_EMOJI,
            ed =
                $ === eg.kx.EMOJI
                    ? { type: "emoji", showSortOptions: (0, nk.M)(ea, O.guild_id) }
                    : $ === eg.kx.STICKER && er
                      ? { type: "sticker" }
                      : null,
            eh = i.useCallback(
                (e) => {
                    if ((!en && (0, m.ue)()) || (en && !(el && U)) || et || e.defaultPrevented) return;
                    let { target: t } = e;
                    if (
                        ((0, c.vq)(t) && null != t.closest("." + eg.VQ)) ||
                        ((0, c.vq)(t) && null != K.current && (0, nc.H)(K.current, t))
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
                        null != K.current &&
                        e.target.contains(K.current) &&
                        e.preventDefault(),
                        (0, G.v8)());
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && nt._.dispatchToLastSubscribed(ep.jej.TEXTAREA_FOCUS);
                },
                [U, el, en, et],
            ),
            em = i.useCallback(() => {
                (0, G.v8)();
            }, []);
        (i.useLayoutEffect(() => {
            function e() {
                $ === eg.kx.GIF && (0, G.v8)();
            }
            return (
                H.addEventListener("mousedown", eh),
                H.addEventListener("contextmenu", eh),
                z.subscribe(ep.jej.POPOUT_CLOSE, em),
                nt._.subscribe(ep.jej.CLOSE_GIF_PICKER, e),
                () => {
                    (H.removeEventListener("mousedown", eh),
                        H.removeEventListener("contextmenu", eh),
                        z.unsubscribe(ep.jej.POPOUT_CLOSE, em),
                        nt._.unsubscribe(ep.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [$, em, eh, H, z]),
            (0, p.tj)(W, { returnRef: t }));
        let [ef, eS] = (0, C.kn)(X ? [h.M.SOUNDMOJI_BADGE] : []),
            [eE, ey] = i.useState(!1);
        (i.useEffect(() => {
            $ === eg.kx.SOUNDBOARD && ey(!0);
        }, [$]),
            i.useEffect(
                () => () => {
                    eE && eS(nn.i.TAKE_ACTION);
                },
                [eE, eS],
            ),
            i.useEffect(() => {
                (0, G.Ri)("");
            }, []),
            i.useEffect(() => {
                ((!en && (0, m.ue)()) || (en && !el)) && (0, G.v8)();
            }, [el, en]),
            i.useEffect(() => {
                null != K.current &&
                    !F.current &&
                    ($ === eg.kx.EMOJI
                        ? B?.current?.onPickerOpen != null && (B?.current?.onPickerOpen(), (F.current = !0))
                        : $ === eg.kx.STICKER
                          ? B?.current?.onPickerOpen == null || Y || (B?.current?.onPickerOpen(), (F.current = !0))
                          : (y.Ay.trackWithMetadata(ep.HAw.EXPRESSION_PICKER_OPENED, {
                                width: K.current.offsetWidth,
                                tab: $,
                                badged: !1,
                            }),
                            (F.current = !0)));
            }));
        let eC = i.useCallback((e, t) => N?.(e, "soundboard_picker", t), [N]),
            eA = P.soundmoji?.allowSending === !0 && null != N,
            eI = null != D ? D : "left" === L ? iI.sj : iI.Jg,
            eb = ei
                ? (0, l.jsx)(ib, {
                      id: nl.g9,
                      "aria-controls": nl.ni,
                      "aria-selected": $ === eg.kx.GIF,
                      isActive: $ === eg.kx.GIF,
                      viewType: eg.kx.GIF,
                      children: ex.intl.string(ex.t["6gUTsS"]),
                  })
                : null,
            ev = er
                ? (0, l.jsx)(ib, {
                      id: eL.LD,
                      "aria-controls": eL.GX,
                      "aria-selected": $ === eg.kx.STICKER,
                      isActive: $ === eg.kx.STICKER,
                      autoFocus: !Z,
                      viewType: eg.kx.STICKER,
                      children: ex.intl.string(ex.t.nf1s3u),
                  })
                : null,
            eN = (0, l.jsx)(ib, {
                id: nl.k1,
                "aria-controls": nl.Do,
                "aria-selected": $ === eg.kx.EMOJI,
                isActive: $ === eg.kx.EMOJI,
                viewType: eg.kx.EMOJI,
                children: ex.intl.string(ex.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ep.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(k.nE, {
                className: s()(iI.T8, eI),
                targetRef: n,
                position: M,
                align: L,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(iI.V6, { [iI.D0]: !es, [iI.zw]: "left" === L }),
                        ref: W,
                        style: { height: q },
                        role: "dialog",
                        "aria-label": ex.intl.string(ex.t.Utlwvi),
                        children: t
                            ? (0, l.jsx)("div", {
                                  className: iI.jP,
                                  style: { [L]: 0 },
                                  ref: K,
                                  children: (0, l.jsxs)("div", {
                                      className: iI.FG,
                                      children: [
                                          (0, l.jsx)("div", {
                                              className: iI.iT,
                                              onMouseDown: Q,
                                              children: (0, l.jsx)("div", { className: iI.Di, "aria-hidden": !0 }),
                                          }),
                                          es
                                              ? (0, l.jsxs)("nav", {
                                                    className: iI.C$,
                                                    children: [
                                                        (0, l.jsxs)("div", {
                                                            className: iI.CT,
                                                            role: "tablist",
                                                            "aria-label": ex.intl.string(ex.t["2j4Vgd"]),
                                                            children: [
                                                                eN,
                                                                ev,
                                                                eb,
                                                                X &&
                                                                    eA &&
                                                                    (0, l.jsx)(ib, {
                                                                        id: nl.N6,
                                                                        "aria-controls": nl.AA,
                                                                        "aria-selected": $ === eg.kx.SOUNDBOARD,
                                                                        isActive: $ === eg.kx.SOUNDBOARD,
                                                                        viewType: eg.kx.SOUNDBOARD,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: iI.sd,
                                                                            children: [
                                                                                ex.intl.string(nA.default.BYt55g),
                                                                                null != ef &&
                                                                                    (0, l.jsx)(g.E, {
                                                                                        type: "new",
                                                                                        variant: "primary",
                                                                                    }),
                                                                            ],
                                                                        }),
                                                                    }),
                                                            ],
                                                        }),
                                                        ec || null != ed
                                                            ? (0, l.jsxs)("div", {
                                                                  className: iI.hE,
                                                                  children: [
                                                                      null != ed
                                                                          ? (0, l.jsx)(nv.A, { options: ed })
                                                                          : null,
                                                                      ec
                                                                          ? (0, l.jsx)(nb, {
                                                                                channel: O,
                                                                                canAddStickers: !0 === er,
                                                                                closePopout: em,
                                                                            })
                                                                          : null,
                                                                  ],
                                                              })
                                                            : null,
                                                    ],
                                                })
                                              : null,
                                          $ === eg.kx.STICKER && er
                                              ? (0, l.jsx)(iA, {
                                                    isLoading: Y,
                                                    channel: O,
                                                    containerWidth: 544,
                                                    onSelectSticker: A,
                                                    closePopout: em,
                                                    ref: (e) => {
                                                        B.current = e;
                                                    },
                                                })
                                              : null,
                                          $ === eg.kx.GIF && ei
                                              ? (0, l.jsx)(lC, { onSelectGIF: a, hideFavorites: r })
                                              : null,
                                          $ === eg.kx.EMOJI || P.expressionPicker?.onlyEmojis === !0
                                              ? (0, l.jsx)(nN.A, {
                                                    hasTabWrapper: !0,
                                                    persistSearch: !0,
                                                    channel: O,
                                                    containerWidth: 544,
                                                    pickerIntention: ea,
                                                    showAddEmojiButton: !es && ec,
                                                    showOptionsButton: !es,
                                                    closePopout: em,
                                                    onSelectEmoji: f,
                                                    ref: (e) => {
                                                        B.current = e;
                                                    },
                                                    isViewingEmojiPacks: eu,
                                                    onViewEmojiPacksChange: eo ? G.ke : void 0,
                                                })
                                              : null,
                                          $ === eg.kx.SOUNDBOARD
                                              ? (0, l.jsx)("div", {
                                                    className: iI.z,
                                                    children: (0, l.jsx)(_.A, {
                                                        guildId: O.guild_id,
                                                        channel: O,
                                                        containerWidth: 544,
                                                        onClose: em,
                                                        onSelect: eC,
                                                        analyticsSource: "expression-picker",
                                                        renderHeader: (e) =>
                                                            (0, l.jsx)("div", { className: iI.BG, children: e }),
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
function iN(e) {
    return (0, nu.G)("expression_picker") ? (0, l.jsx)(iv, { ...e }) : (0, l.jsx)(no, { ...e });
}
