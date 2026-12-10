n.d(t, { A: () => iA });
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
    f = n(192308),
    m = n(939249),
    p = n(315710),
    g = n(805251),
    x = n(817281),
    S = n(820284),
    E = n(761929),
    y = n(149468),
    A = n(263775),
    C = n(577383),
    I = n(200589),
    b = n(490035),
    v = n(156880),
    N = n(803901),
    k = n(750506),
    T = n(267102),
    j = n(704591),
    _ = n(700046),
    R = n(256449),
    P = n(898578),
    O = n(649852),
    w = n.n(O),
    L = n(462180),
    M = n(319060),
    D = n(289873),
    U = n(212245),
    V = n(793574),
    W = n(688810),
    F = n(850992),
    B = n(151271),
    G = n(887695),
    K = n(253932),
    H = n(287809),
    z = n(129230),
    q = n(240248),
    Q = n(410558),
    $ = n(891090),
    Z = n(832628),
    X = n(788413),
    Y = n(60587);
function J(e) {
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
                a(e, t, Y.t.GRID_NAVIGATOR_EVENT);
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
        } = (0, G.Ff)({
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
                        l !== Y.t.GRID_NAVIGATOR_EVENT && h({ type: X.n.SET_FOCUSED_POSITION, x: t, y: n });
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
var ee = n(27232),
    et = n(406810),
    en = n(866665),
    el = n(797285),
    ei = n(713517),
    er = n(724511),
    es = n(318845),
    ea = n(941971),
    eo = n(71393),
    eu = n(378058),
    ec = n(148355),
    ed = n(652215),
    eh = n(698279),
    ef = n(792996),
    em = n(161975);
let ep = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_CATEGORY_LIST_PADDING),
    eg = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_SIZE),
    ex = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_MARGIN),
    eS = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_CATEGORY_UNICODE_ICON_SIZE),
    eE = (0, q.xI)(M.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_SIZE),
    ey = (0, q.xI)(M.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_MARGIN_VERTICAL),
    eA = [ep, ep, ep, ep],
    eC = (eg + ex) * 2 + ep,
    eI = eE + 2 * ey;
function eb(e) {
    let { ariaLabel: t, children: n, className: r, isSelected: s, onClick: a } = e,
        o = i.useRef(null),
        { isHoveringOrFocusing: u } = (0, ei.A)(o);
    return (0, l.jsxs)(m.D, {
        innerRef: o,
        "aria-label": t,
        className: r,
        onClick: a,
        children: [
            (0, l.jsx)("div", {
                className: em.a$,
                children: (0, l.jsx)(ea.A, { hovered: u, selected: s, size: "small" }),
            }),
            n,
        ],
    });
}
let ev = (e) => {
    let { stickersListRef: t, stickersCategories: n } = e,
        r = i.useRef(null),
        [a, o] = i.useState(!0),
        u = F.bM.useStore((e) => e.activeCategoryIndex),
        {
            firstStandardStickerCategoryIndex: c,
            firstStandardStickerCategoryOffsetTop: d,
            guildCategoryCount: h,
            hasFirstPartyStickerPacks: f,
        } = i.useMemo(() => {
            let e = n.filter((e) => e.type === Z.Z2.GUILD).length,
                t = e + +(n[0]?.type === Z.Z2.RECENT) + +(n[0]?.type === Z.Z2.FAVORITE),
                l = t * (eg + ex) - ex + eI;
            return {
                firstStandardStickerCategoryIndex: t + 1,
                firstStandardStickerCategoryOffsetTop: l,
                guildCategoryCount: e,
                hasFirstPartyStickerPacks: null != n.find((e) => e.type === Z.Z2.PACK),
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
                            d = n[0]?.type === Z.Z2.FAVORITE,
                            h = +!!d,
                            f = n[h]?.type === Z.Z2.RECENT,
                            m = n.length;
                        if (0 === r && d) {
                            let e = !c && 0 === t;
                            return (0, l.jsx)(
                                "div",
                                {
                                    role: "listitem",
                                    "aria-setsize": m,
                                    "aria-posinset": r,
                                    children: (0, l.jsx)(eb, {
                                        ariaLabel: ef.intl.string(ef.t.y3LQCG),
                                        className: s()(em._0, em.dC, { [em.k1]: e, [em.ls]: !f }),
                                        isSelected: e,
                                        onClick: a,
                                        children: (0, l.jsx)(ee.StarIcon, {
                                            size: "custom",
                                            color: "currentColor",
                                            className: em.AB,
                                            height: eS,
                                            width: eS,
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
                                    children: (0, l.jsx)(eb, {
                                        ariaLabel: ef.intl.string(ef.t.RxAmVC),
                                        className: s()(em._0, em.dC, em.ls, { [em.k1]: e }),
                                        isSelected: e,
                                        onClick: a,
                                        children: (0, l.jsx)(et.ClockIcon, {
                                            size: "custom",
                                            color: "currentColor",
                                            className: em.AB,
                                            height: eS,
                                            width: eS,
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
                            E = null != S && x.type === Z.Z2.GUILD && S.type !== Z.Z2.GUILD,
                            y = x.type === Z.Z2.PACK,
                            A = "",
                            C = null;
                        if (x.type === Z.Z2.GUILD || x.type === Z.Z2.EMPTY_GUILD_UPSELL) {
                            let e = eo.A.getGuild(x.id);
                            null != e &&
                                ((o = e.id),
                                (A = e.name),
                                (C = (0, l.jsx)(er.A, { guild: e, isSelected: p, isLocked: !0 === x.isNitroLocked })));
                        } else if (y) {
                            let e = P.A.getStickerPack(x.id);
                            null != e &&
                                ((A = e.name),
                                (C = (0, l.jsx)(ec.A, {
                                    disableAnimation: !p || c,
                                    size: eg,
                                    sticker: (0, eu.Id)(e),
                                })));
                        }
                        return (0, l.jsxs)(
                            i.Fragment,
                            {
                                children: [
                                    (0, l.jsx)(en.m, {
                                        position: "right",
                                        text: A,
                                        children: (0, l.jsx)("div", {
                                            role: "listitem",
                                            "aria-setsize": m,
                                            "aria-posinset": r,
                                            children: (0, l.jsx)(eb, {
                                                ariaLabel: A,
                                                className: s()(em._0, { [em.ND]: y, [em.Ms]: g && y }),
                                                isSelected: g,
                                                onClick: () => {
                                                    (x.type === Z.Z2.PACK &&
                                                        z.default.track(ed.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                                                            location: u?.location,
                                                            tab: eh.kx.STICKER,
                                                            sticker_pack_id: x.id,
                                                            guild_id: o,
                                                        }),
                                                        a());
                                                },
                                                children: C,
                                            }),
                                        }),
                                    }),
                                    E ? (0, l.jsx)("hr", { className: em.ny }, "separator") : null,
                                ],
                            },
                            x.id,
                        );
                    },
                    [t, u, c, n],
                ),
                h = i.useCallback((e, t) => (t ? eC : 0), []);
            return {
                getScrollOffsetForIndex: h,
                renderCategoryListItem: d,
                rowHeight: i.useCallback(
                    (e, t) => {
                        let l = n[t],
                            i = n[t + 1];
                        return eg + (null != i && l.type === Z.Z2.GUILD && i.type !== Z.Z2.GUILD ? eI : ex);
                    },
                    [n],
                ),
                onScroll: i.useCallback(
                    (e) => {
                        let t = r.current?.getListDimensions();
                        null == t || o(e + t.height - eE < a);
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
    return (0, l.jsx)(es.A, {
        className: em.jv,
        categoryListRef: r,
        expressionsListRef: t,
        store: F.bM,
        listPadding: eA,
        onScroll: x,
        renderCategoryListItem: p,
        rowCount: n.length,
        categories: n,
        categoryHeight: g,
        children: (e) =>
            f &&
            a &&
            (0, l.jsx)(m.D, {
                className: s()(em.Fe, { [em.Q6]: !a }),
                onClick: () => S(e),
                children: (0, l.jsx)(el.StickerIcon, { size: "md", color: "currentColor" }),
            }),
    });
};
var eN = n(534514),
    ek = n(834730),
    eT = n(43990),
    ej = n(403581),
    e_ = n(694080),
    eR = n(82498),
    eP = n(823894),
    eO = n(682901),
    ew = n(768857);
function eL() {
    (z.default.track(ed.HAw.PREMIUM_PROMOTION_OPENED, { location_section: ed.JJy.EMPTY_STICKER_PICKER_UPSELL }),
        (0, Q.U)(!0));
}
function eM(e) {
    let { className: t } = e;
    (0, R.XQ)();
    let { analyticsLocations: n } = (0, W.Ay)(V.A.EMPTY_STATE),
        r = (0, d.yK)([P.A], () => eP.vX.map((e) => P.A.getStickerById(e)));
    return (
        i.useEffect(() => {
            (z.default.track(ed.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eO.e.EMPTY_STICKER_PICKER_UPSELL,
                source: { section: ed.JJy.EMPTY_STICKER_PICKER_UPSELL },
                location_stack: n,
            }),
                (0, e_.sq)(ed.U7l.PREMIUM_UPSELL_VIEWED, n, () => (0, eR.uq)(eO.e.EMPTY_STICKER_PICKER_UPSELL)));
        }, [n]),
        (0, l.jsxs)("div", {
            className: s()(ew.p$, t),
            children: [
                (0, l.jsx)(eN.D, {
                    className: ew.wx,
                    variant: "heading-xl/semibold",
                    children: ef.intl.string(ef.t.HEm04J),
                }),
                (0, l.jsx)(ek.E, {
                    className: ew.VA,
                    color: "text-default",
                    variant: "body-md/normal",
                    children: ef.intl.string(ef.t.FnNud4),
                }),
                (0, l.jsx)("div", {
                    className: ew.l1,
                    children: r
                        .filter((e) => null != e)
                        .map((e) => (0, l.jsx)(ec.A, { sticker: e, className: ew.yI, size: 80 }, e?.id)),
                }),
                (0, l.jsx)(eT.$, {
                    variant: "expressive",
                    icon: ej.NitroWheelIcon,
                    text: ef.intl.string(ef.t["8Sh5fg"]),
                    onClick: eL,
                }),
            ],
        })
    );
}
var eD = n(361670);
function eU(e, t, n) {
    return e.stickers.filter((e) => (0, eD.W$)(e, t, n) !== eD.Ux.SENDABLE_WITH_BOOSTED_GUILD);
}
function eV(e, t, n) {
    return i.useMemo(
        () =>
            e.flatMap((e) => {
                let l = (function (e, t, n) {
                    switch (e.type) {
                        case Z.Z2.FAVORITE:
                        case Z.Z2.RECENT: {
                            let l = eU(e, t, n);
                            return 0 === l.length ? null : { ...e, stickers: l, isNitroLocked: !1 };
                        }
                        case Z.Z2.GUILD: {
                            var l;
                            let i = eU(e, t, n);
                            if (
                                i.length > 0 &&
                                ((l = { ...e, stickers: i }),
                                l.type === Z.Z2.GUILD &&
                                    0 !== l.stickers.length &&
                                    l.stickers.every((e) => (0, eD.W$)(e, t, n) === eD.Ux.SENDABLE_WITH_PREMIUM))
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
var eW = n(404778),
    eF = n(537652),
    eB = n(962125),
    eG = n(286509),
    eK = n(414872),
    eH = n(927578),
    ez = n(631576),
    eq = n(369163),
    eQ = n(123292),
    e$ = n(631305),
    eZ = n(727419),
    eX = n(931991),
    eY = n(473145),
    eJ = n(598933),
    e0 = n(136123);
let e1 = function (e) {
    let { className: t, guildId: n, channel: r, shouldTrackUpsellViewed: a, setTrackedUpsellViewed: o } = e,
        { location: u } = (0, U.p)(),
        { analyticsLocations: c } = (0, W.Ay)(),
        h = (0, d.bG)([eo.A], () => eo.A.getGuild(n)),
        { canManageAllExpressions: f } = (0, eX.nr)(h),
        m = null != h && 0 === (0, eY.aG)(h.premiumTier) && !h.features.has(ed.GuildFeatures.MORE_STICKERS);
    return (i.useEffect(() => {
        f &&
            m &&
            a &&
            ((0, y.zV)(ed.HAw.PREMIUM_GUILD_UPSELL_VIEWED, {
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
                  className: s()(e0.UX, t),
                  onKeyDown: (e) => e.stopPropagation(),
                  children: [
                      (0, l.jsx)(eq.BoostTier2SimpleIcon, { size: "md", color: "currentColor", className: e0.Kk }),
                      (0, l.jsx)(ek.E, {
                          color: "interactive-text-default",
                          className: e0.rf,
                          variant: "body-sm/normal",
                          children: ef.intl.format(ef.t.AXWla1, { count: (0, eY.aG)(ed.TVA.TIER_1) }),
                      }),
                      (0, l.jsx)(eQ.Q, {
                          variant: "primary",
                          text: ef.intl.string(ef.t["Gb+BJD"]),
                          onClick: function () {
                              null != h &&
                                  (0, e$.A)({
                                      analyticsLocations: c,
                                      analyticsSourceLocation: u,
                                      guild: h,
                                      perks: (0, eJ.q5)(),
                                  });
                          },
                      }),
                  ],
              })
            : (0, l.jsxs)("div", {
                  className: s()(e0.UX, t),
                  onKeyDown: (e) => e.stopPropagation(),
                  children: [
                      (0, l.jsx)(el.StickerIcon, {
                          size: "custom",
                          color: "currentColor",
                          className: e0.Kk,
                          width: 20,
                          height: 20,
                      }),
                      (0, l.jsx)(ek.E, {
                          color: "interactive-text-default",
                          className: e0.rf,
                          variant: "body-sm/normal",
                          children: ef.intl.string(ef.t.S83wgh),
                      }),
                      (0, l.jsx)(eQ.Q, {
                          variant: "primary",
                          text: ef.intl.string(ef.t.bwNjug),
                          onClick: function () {
                              ((0, B.v8)(), eZ.A.open(n, ed.BEX.STICKERS, u));
                          },
                      }),
                  ],
              })
        : null;
};
var e2 = n(240864),
    e5 = n(89366),
    e8 = n(202639);
function e3(e) {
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
        [f, m] = i.useState(!1),
        p = i.useMemo(() => s.map((e) => ({ isNitroLocked: !0 === e.isNitroLocked })), [s]),
        g = i.useCallback(
            (e) => {
                e6({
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
                (z.default.track(ed.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: eO.e.STICKER_PICKER_FLOATING_UPSELL,
                    location: d,
                    location_stack: h,
                }),
                (0, e_.sq)(ed.U7l.PREMIUM_UPSELL_VIEWED, h, () => (0, eR.uq)(eO.e.STICKER_PICKER_FLOATING_UPSELL)));
        }, [d, h, t, x]),
        t || u.Fr)
    )
        return { onScroll: g, upsell: null };
    let S = ef.intl.format(ef.t.eontIh, {
            nitroTierName: (0, eH.Dd)(eO.PremiumTypes.TIER_2),
            onClick: () => {
                (z.default.track(ed.HAw.PREMIUM_PROMOTION_OPENED, {
                    location_section: ed.JJy.STICKER_PICKER_FLOATING_UPSELL,
                }),
                    (0, Q.U)(!0));
            },
        }),
        E = (0, eH.LE)((0, e5.qD)(), eO.pe.TIER_2) ?? ef.intl.string(ef.t.BmJkbd);
    return {
        onScroll: g,
        upsell: (0, l.jsx)(e8.d, {
            className: c,
            showUpsell: x,
            text: S,
            button: E,
            buttonAnalyticsObject: { section: ed.JJy.STICKER_PICKER_FLOATING_UPSELL },
        }),
    };
}
let e6 = (0, a.throttle)(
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
            { areOnlyNitroLockedSectionsVisible: o } = (0, e2.s)({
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
var e7 = n(307301),
    e9 = n(371680),
    e4 = n(683522);
let te = (0, q.xI)(M.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_PRIMARY_DIMENSIONS),
    tt = (0, q.xI)(M.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_SECONDARY_DIMENSIONS),
    tn = i.memo(function (e) {
        let { stickersGrid: t } = e,
            n = F.bM.useStore((e) => e.inspectedExpressionPosition),
            r = i.useMemo(() => {
                let { rowIndex: e, columnIndex: l } = n,
                    i = t[e]?.[l];
                if (null == i) return null;
                switch (i.type) {
                    case Z.op.CREATE_STICKER:
                        return { guild_id: i.guild_id, name: i.name };
                    case Z.op.STICKER:
                        return i.sticker;
                    default:
                        return null;
                }
            }, [t, n]);
        if (null == r) return null;
        let { graphic: s, title: a } = (function (e) {
                let t = null,
                    n = null;
                if ((!(0, eu.FD)(e) && !(0, eu.Xw)(e)) || (0, eu.Xw)(e)) {
                    let i = eo.A.getGuild(e.guild_id);
                    null != i &&
                        ((t = ef.intl.format(ef.t.cZOkbs, { source: i.name })), (n = (0, l.jsx)(er.A, { guild: i })));
                } else if ((0, eu.FD)(e)) {
                    let i = P.A.getStickerPack(e.pack_id);
                    null != i &&
                        ((t = ef.intl.format(ef.t.cZOkbs, { source: i.name })),
                        (n = (0, l.jsx)(ec.A, { size: tt, sticker: (0, eu.Id)(i), disableAnimation: !0 })));
                }
                return { title: t, graphic: n };
            })(r),
            o =
                (0, eu.FD)(r) || (0, eu.Xw)(r)
                    ? (0, l.jsx)(ec.A, { isInteracting: !0, size: te, sticker: r, disableAnimation: !0 })
                    : (0, l.jsx)("div", {
                          className: e4.P,
                          children: (0, l.jsx)(e7.PlusSmallIcon, {
                              size: "md",
                              color: "currentColor",
                              className: e4.K,
                          }),
                      });
        return (0, l.jsx)(e9.A, {
            graphicPrimary: o,
            graphicSecondary: s,
            titlePrimary: r.name,
            titleSecondary: (0, eu.FD)(r) || (0, eu.Xw)(r) ? a : null,
        });
    });
var tl = n(140735),
    ti = n(194261),
    tr = n(442433),
    ts = n(304072),
    ta = n(513902);
let to = function (e) {
    let { size: t } = e;
    return (0, l.jsx)("div", {
        className: ta.G,
        style: { width: t, height: t },
        children: (0, l.jsx)(ti.LockIcon, { size: "xxs", color: "currentColor", className: ta.I }),
    });
};
var tu = n(777371);
let tc = i.memo(function (e) {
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
            stickerPadding: A,
            stickerSize: C,
            ownedStickerPacks: I,
            enlargeOnInteraction: b = !1,
            channel: v,
            currentUser: N,
            checkSendability: k = !0,
            isSectionNitroLocked: T = !1,
        } = e,
        { location: j } = (0, U.p)(),
        _ = C + 2 * A,
        R = i.useMemo(
            () => ({
                gridColumnGap: c,
                gridTemplateColumns: `repeat(auto-fill, ${_}px)`,
                height: _,
                paddingRight: t ? void 0 : _,
            }),
            [t, c, _],
        ),
        P = i.useMemo(() => ({ width: C, height: C, padding: A }), [A, C]),
        [O, w] = (0, ts.A)(null, 300);
    return (0, l.jsx)("div", {
        className: tu.nM,
        style: R,
        ...u?.(S),
        children: y.map((e) => {
            let u = e.visibleRowIndex === d?.rowIndex && e.columnIndex === d?.columnIndex,
                c = e.type === Z.op.STICKER && b && u,
                y = (0, a.throttle)(() => {
                    h?.current === !0 || p?.current === !0 || u || g?.(e);
                }, 250),
                { ref: A, tabIndex: _, onFocus: R, ...L } = o?.(e.columnIndex, S) ?? {};
            switch (e.type) {
                case Z.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...L,
                            children: (0, l.jsxs)(m.D, {
                                "aria-label": e.name,
                                className: s()(tu.wP, E, { [tu.Kj]: u }),
                                innerRef: A,
                                tabIndex: _,
                                onFocus: R ?? y,
                                onMouseMove: y,
                                onClick: function () {
                                    e.type === Z.op.CREATE_STICKER &&
                                        (z.default.track(ed.HAw.OPEN_MODAL, {
                                            type: ed.JJy.CREATE_STICKER_MODAL,
                                            location: j,
                                        }),
                                        (0, f.mM)(async () => {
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
                                style: P,
                                children: [
                                    !b && (0, l.jsx)("div", { className: tu.fw }),
                                    (0, l.jsx)("div", {
                                        className: tu.P0,
                                        children: (0, l.jsx)(e7.PlusSmallIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: tu.Kk,
                                        }),
                                    }),
                                    (0, l.jsx)(ek.E, {
                                        color: "interactive-text-active",
                                        variant: "body-xs/normal",
                                        children: ef.intl.string(ef.t["+nEuqr"]),
                                    }),
                                ],
                            }),
                        },
                        e.guild_id,
                    );
                case Z.op.STICKER: {
                    let a = (k ? (0, eD.W$)(e.sticker, N, v) : eD.Ux.SENDABLE) !== eD.Ux.SENDABLE && !T,
                        o = t && null != I && (0, eu.FD)(e.sticker) && !I.has(e.sticker.pack_id);
                    return (0, i.createElement)(
                        "div",
                        { ...L, key: e.sticker.id },
                        (0, l.jsxs)(m.D, {
                            className: s()(tu.yI, E, { [tu.PV]: u, [tu.TV]: O === e.sticker.id }),
                            innerRef: A,
                            tabIndex: _,
                            onFocus: R ?? y,
                            onMouseMove: y,
                            onClick: function (t) {
                                if (h?.current === !0 || p?.current === !0) return;
                                let n = t.altKey;
                                (n && e.type === Z.op.STICKER && !(0, eu.o1)(e.sticker.id) && w(e.sticker.id),
                                    x?.(e, n));
                            },
                            onContextMenu: function (e) {
                                (0, tr.L3)(e, async () => {
                                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                        n.bind(n, 233503),
                                    );
                                    return (t) => (0, l.jsx)(e, { ...t });
                                });
                            },
                            style: P,
                            "data-type": Y.g.STICKER,
                            "data-id": e.sticker.id,
                            "data-name": e.sticker.name,
                            "data-format-type": e.sticker.format_type,
                            children: [
                                (0, l.jsx)(tl.A, { children: (0, ec.h)(e.sticker) }),
                                (0, l.jsxs)("div", {
                                    "aria-hidden": !0,
                                    children: [
                                        !b && (0, l.jsx)("div", { className: tu.fw }),
                                        (0, l.jsx)(ec.A, {
                                            className: s()(tu.SI, {
                                                [tu.ot]:
                                                    b && !u && null != d && -1 !== d.rowIndex && -1 !== d.columnIndex,
                                                [tu.Q$]: c,
                                                [tu.UK]: a,
                                            }),
                                            disableAnimation: !u && !r,
                                            enlargeOnInteraction: b,
                                            isInteracting: u,
                                            maskAsset: u,
                                            sticker: e.sticker,
                                            size: C,
                                        }),
                                        o ? (0, l.jsx)(to, { size: 20 }) : null,
                                        a
                                            ? (0, l.jsx)("div", {
                                                  className: tu.MC,
                                                  children: (0, l.jsx)(ti.LockIcon, {
                                                      size: "xs",
                                                      color: "currentColor",
                                                      className: tu.hz,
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
var td = n(172552),
    th = n(457231);
let tf = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tm = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    tp = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    tg = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    tx = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tS = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_BOTTOM),
    tE = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    ty = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    tA = (0, q.xI)(M.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    tC = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    tI = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    tb = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    tv = tC + 2 + tb,
    tN = tI + 2 + tb,
    tk = [tp, tx, tS, tE],
    tT = [tg, tx, tS, tE],
    tj = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    t_ = "sticker-search-nitro",
    tR = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function tP(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: th.yB,
        children: tR.map((e) =>
            (0, l.jsx)(
                m.D,
                {
                    className: th.x_,
                    onClick: () => t(e),
                    children: (0, l.jsx)(ek.E, { variant: "body-sm/normal", color: "text-default", children: e }),
                },
                e,
            ),
        ),
    });
}
function tO(e, t) {
    return null != t && 0 !== t.sendableWithPremium.length && e === +(t.sendable.length > 0);
}
function tw(e, t) {
    return null != t && 0 === e && t.sendable.length > 0 && t.sendableWithPremium.length > 0;
}
let tL = function (e) {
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
        [A, C] = F.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], L.x),
        { analyticsLocations: I } = (0, W.Ay)(V.A.STICKER_PICKER),
        b = (0, B.RQ)((e) => e.searchQuery),
        v = (0, d.bG)([P.A], () => P.A.getPremiumPacks()),
        N = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        k = eH.Ay.canUseCustomStickersEverywhere(N),
        [T, j] = i.useState(0),
        {
            renderRow: _,
            renderSection: R,
            renderSectionFooter: O,
            sectionFooterHeight: w,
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
                    stickersGrid: f,
                    stickersCategories: m,
                    filteredStickers: p,
                    ownedStickerPacks: g,
                    channel: x,
                    currentUser: S,
                    activeSectionIndex: E,
                } = e,
                y = (0, U.p)(),
                { handleStickerInspect: A, handleSelect: C } = (function (e) {
                    let { onSelectSticker: t, channel: n, currentUser: l } = e,
                        r = (0, U.p)(),
                        s = (0, B.RQ)((e) => e.searchQuery);
                    return {
                        handleStickerInspect: i.useCallback((e) => {
                            let { visibleRowIndex: t, columnIndex: n, gridSectionIndex: l } = e;
                            (F.bM.setActiveCategoryIndex(l),
                                F.bM.setInspectedExpressionPosition(n, t, Y.t.MOUSE_EVENT),
                                e.type === Z.op.STICKER && F.bM.setSearchPlaceholder(e.sticker.name));
                        }, []),
                        handleSelect: i.useCallback(
                            (e, i) => {
                                if (e.type !== Z.op.STICKER) return;
                                let { sticker: a } = e;
                                if (null == a) return;
                                let o = {
                                    ...r.location,
                                    object: "" === s ? ed.ZSU.STICKER_PICKER_VIEW_ALL : ed.ZSU.STICKER_SEARCH_VIEW_ALL,
                                };
                                (0, eD.W$)(a, l, n) !== eD.Ux.SENDABLE
                                    ? (0, td.F)({ descriptor: e, currentUser: l, channel: n, onSelect: t })
                                    : i
                                      ? (0, eu.o1)(a.id)
                                          ? (0, ez.vr)(a.id)
                                          : ((0, $.Dt)({ sticker: a, location: { ...o, object: ed.ZSU.STICKER } }),
                                            (0, ez.uK)(a.id))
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
                        let t = f[e],
                            i = t?.[0]?.gridSectionIndex,
                            r = null != i && (tO(i, p) || (null == p && m[i]?.isNitroLocked === !0));
                        return null != t
                            ? (0, l.jsx)(
                                  tc,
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
                                      stickerClassName: th.yI,
                                      stickerDescriptors: t,
                                      stickerSize: n > tf ? tC : tI,
                                      stickerPadding: 1,
                                      preferAnimation: n <= tm,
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
                k = i.useCallback(
                    (e) => {
                        let t = m[e],
                            n = m[e + 1];
                        return t?.isNitroLocked === !0 && (null == n || !0 !== n.isNitroLocked);
                    },
                    [m],
                ),
                T = i.useCallback(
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
                            i = tO(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && k(e));
                        return null == p || r
                            ? (0, l.jsx)(
                                  "div",
                                  { role: "rowgroup", className: s()({ [th.cW]: r, [th.fV]: a }), children: t },
                                  e,
                              )
                            : t;
                    },
                    [p, m, k],
                ),
                _ = i.useCallback(
                    function (e) {
                        let { isStickerPack: n = !0 } =
                                arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                            l = new Set(t),
                            i = t.has(e);
                        (i ? l.delete(e) : l.add(e),
                            z.default.track(ed.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: y?.location,
                                tab: eh.kx.STICKER,
                                collapsed: !i,
                                sticker_pack_id: n ? e : null,
                            }),
                            v(l));
                    },
                    [y, t, v],
                ),
                R = i.useCallback(
                    (e) => {
                        let n = m[e];
                        if (null != p) {
                            let { sendable: n, sendableWithPremium: i } = p;
                            if (0 === e && n.length > 0) return null;
                            if (tO(e, p)) {
                                let n = E === e;
                                return (0, l.jsx)(
                                    eG.A,
                                    {
                                        className: s()(th.jH, th.M0, { [th.RA]: !n, [th.sp]: n }),
                                        "aria-label": ef.intl.string(ef.t.pAF6xE),
                                        icon: (0, l.jsx)(ej.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(t_),
                                        onClick: () => _(t_, { isStickerPack: !1 }),
                                        children: ef.intl.string(ef.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            }
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: th.yF, children: (0, l.jsx)(eW.c, {}) }) : null,
                                    (0, l.jsx)(
                                        eG.A,
                                        {
                                            className: th.jH,
                                            "aria-label": ef.intl.string(ef.t.wbfJFh),
                                            children: ef.intl.string(ef.t["05Z/0l"]),
                                        },
                                        "stickers-you-might-like-header",
                                    ),
                                ],
                            });
                        }
                        let i = m[e]?.isNitroLocked === !0,
                            r = s()(th.jH, th.M0, { [th.RA]: i && E !== e, [th.sp]: i && E === e });
                        switch (n.type) {
                            case Z.Z2.FAVORITE:
                                return (0, l.jsx)(
                                    eG.A,
                                    {
                                        className: r,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(ee.StarIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        onClick: () => _(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case Z.Z2.RECENT:
                                return (0, l.jsx)(
                                    eG.A,
                                    {
                                        className: r,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(et.ClockIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        onClick: () => _(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case Z.Z2.GUILD:
                            case Z.Z2.EMPTY_GUILD_UPSELL: {
                                let e = eo.A.getGuild(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    eG.A,
                                    {
                                        className: r,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(er.A, { guild: e, height: 16, width: 16 }),
                                        isCollapsed: t.has(e.id),
                                        onClick: () => _(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                            case Z.Z2.PACK: {
                                let e = P.A.getStickerPack(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    eG.A,
                                    {
                                        className: r,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(ec.A, {
                                            disableAnimation: !0,
                                            size: 12,
                                            sticker: (0, eu.Id)(e),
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
                    [E, t, p, m, _],
                ),
                O = i.useCallback(
                    (e) => {
                        if (null != p) {
                            let { sendable: t, sendableWithPremium: n } = p;
                            return 0 === e && t.length > 0
                                ? 0
                                : tO(e, p)
                                  ? tA + 16
                                  : tA + (t.length > 0 && n.length > 0 ? ty : 0);
                        }
                        return tA + 16 * (m[e]?.isNitroLocked === !0);
                    },
                    [p, m],
                );
            return {
                renderRow: N,
                renderSection: j,
                renderSectionHeader: R,
                sectionHeaderHeight: O,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return tO(e, p)
                                ? (0, l.jsx)("div", { className: th.pQ })
                                : tw(e, p)
                                  ? (0, l.jsx)(eK.A, { className: th.$2 })
                                  : null;
                        let n = m[e],
                            i = t.has(n.id),
                            r =
                                n.type !== Z.Z2.EMPTY_GUILD_UPSELL || i
                                    ? null
                                    : (0, l.jsx)(
                                          e1,
                                          {
                                              className: th.Ij,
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
                                ? (s = (0, l.jsx)(eK.A, { className: th.$2 }))
                                : k(e) && (s = (0, l.jsx)("div", { className: th.pQ })),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [m, t, p, x, I, T, k],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return tO(e, p) ? 33 : 41 * !!tw(e, p);
                        let n = m[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== Z.Z2.EMPTY_GUILD_UPSELL || l || (i += tj),
                            T(e) ? (i += 41) : k(e) && (i += 33),
                            i
                        );
                    },
                    [p, m, t, T, k],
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
            ownedStickerPacks: i.useMemo(() => new Set(v.map((e) => e.id)), [v]),
            channel: x,
            currentUser: N,
            activeSectionIndex: T,
        }),
        { onScroll: q, upsell: Q } = e3({
            canUseStickersEverywhere: k,
            listRef: y,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: D,
            sectionFooterHeight: w,
        });
    i.useEffect(() => {
        q(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [q, m]);
    let X = (0, G.Fk)({
            activeCategoryIndex: A,
            isScrolling: E,
            listRef: y,
            onActiveCategoryIndexChange: F.bM.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: b,
        }),
        J = i.useCallback((e) => {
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
        J(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [J, r, m]);
    let en = i.useCallback(
        (e) => {
            (X(e), J(e), q(e));
        },
        [X, q, J],
    );
    return (
        (0, G.FV)({ searchQuery: b, activeCategoryIndex: A, listRef: y }),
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
        (0, l.jsx)(W.f5, {
            value: I,
            children: (0, l.jsxs)("div", {
                className: th.iE,
                children: [
                    (0, l.jsxs)("div", {
                        className: th.AD,
                        children: [
                            null != r && 0 === r.sendable.length && 0 === r.sendableWithPremium.length
                                ? (0, l.jsx)(eF.A, {
                                      message: ef.intl.string(ef.t["zc+LQd"]),
                                      className: th.__invalid_noSearchResultsContainer,
                                      suggestions: (0, l.jsx)(tP, { onSuggestionClick: (e) => (0, B.Ri)(e, !0) }),
                                  })
                                : (0, l.jsx)(eB.A, {
                                      role: "none presentation",
                                      listPadding: null != r ? tT : tk,
                                      onScroll: en,
                                      renderRow: _,
                                      renderSection: R,
                                      renderSectionHeader: M,
                                      renderSectionFooter: O,
                                      rowCount: f,
                                      rowCountBySection: m,
                                      rowHeight: n > tf ? tv : tN,
                                      sectionHeaderHeight: D,
                                      sectionFooterHeight: w,
                                      stickyHeaders: !0,
                                      ref: y,
                                  }),
                            Q,
                        ],
                    }),
                    (0, l.jsx)(tn, { stickersGrid: g }),
                ],
            }),
        })
    );
};
var tM = n(602034),
    tD = n(683438),
    tU = n(909802);
let tV = function (e) {
    let { onKeyDown: t, stickersListRef: n, channel: r, defaultSearchPlaceholder: s, activeDescendant: a, ref: o } = e,
        u = (0, R.ZO)(r),
        c = i.useRef(null),
        { searchQuery: d, isSearchSuggestion: h } = (0, B.RQ)(
            (e) => ({ searchQuery: e.searchQuery, isSearchSuggestion: e.isSearchSuggestion }),
            L.x,
        ),
        f = F.bM.useStore((e) => e.searchPlaceholder),
        [m, p] = F.bM.useStore((e) => [e.inspectedExpressionPosition, e.hasInteracted], L.x),
        g = i.useCallback(
            (e) => {
                (F.bM.setActiveCategoryIndex("" === e ? 0 : -1),
                    F.bM.setInspectedExpressionPosition(0, 0),
                    F.bM.setSearchPlaceholder(null),
                    (0, B.Ri)(e),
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
            className: tU.i,
            children: (0, l.jsx)(tD.I, {
                autoFocus: u,
                disabled: !u,
                query: d,
                ref: c,
                placeholder: f ?? (u ? (s ?? ef.intl.string(ef.t.dt5h1C)) : ef.intl.string(ef.t["Pck/4U"])),
                onClear: x,
                onKeyDown: t,
                onChange: g,
                inputProps: {
                    "aria-haspopup": null != a ? "listbox" : "grid",
                    "aria-controls": null != a ? (a.controlsId ?? void 0) : eP.lq,
                    "aria-expanded": !0,
                    ...(null != a
                        ? { "aria-activedescendant": a.id ?? void 0 }
                        : p
                          ? { "aria-activedescendant": (0, tM.Aq)(eP.lq, m.columnIndex, m.rowIndex) }
                          : void 0),
                },
            }),
        })
    );
};
var tW = n(633014),
    tF = n(984539),
    tB = n(970099);
let tG = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tK = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    tH = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tz = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    tq = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    tQ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    t$ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    tZ = tQ + 2,
    tX = t$ + 2,
    tY = w()($.Qz, 200),
    tJ = w()($.HA, 200);
function t0(e) {
    let { containerWidth: t, channel: r, onSelectSticker: s, closePopout: a, ref: o } = e,
        { location: u } = (0, U.p)(),
        { analyticsLocations: c } = (0, W.Ay)(V.A.STICKER_PICKER),
        h = i.useRef(null),
        m = i.useRef(null),
        p = i.useRef(null),
        g = (0, Q.P)((e) => e.showPremiumUpsell),
        [x, S] = (0, B.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], L.x),
        E = i.useRef("");
    i.useImperativeHandle(o, () => ({ onPickerOpen: eo }));
    let y = (0, R.pD)(r),
        A = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        C = eV(y, A, r),
        I = 0 === C.filter((e) => e.type !== Z.Z2.EMPTY_GUILD_UPSELL).length,
        b = (0, G.oV)({
            gridWrapperRef: h,
            containerWidth: t,
            showingEmptyState: I,
            listPaddingLeft: tK,
            listScrollbarWidth: 8,
        }),
        v = K.tP.useSetting(),
        N = i.useMemo(() => new Set(v), [v]),
        k = i.useMemo(() => (0, tW.y)(x, A, r), [x, A, r]),
        T = (0, R.Gc)(),
        j = (0, R.UT)(),
        _ = (0, d.cf)([P.A], () => P.A.getAllGuildStickers()),
        { sendable: O = [], sendableWithPremium: w = [] } = k ?? {},
        M = O.length + w.length,
        D = i.useCallback(
            (e) => {
                ("" === x ? (0, $.ry)(e) : (0, $.nQ)(e, x, M), s(e.sticker, Z.D6.STICKER_PICKER));
            },
            [s, x, M],
        ),
        q = null != b && b > tG,
        {
            rowCount: X,
            rowCountBySection: Y,
            stickersGrid: ee,
            gutterWidth: et,
            columnCounts: en,
        } = (0, R._c)({
            filteredStickers: k,
            stickersCategories: C,
            collapsedStickersCategories: N,
            collapsePremiumSearchSection: N.has(t_),
            listWidth: b,
            listPaddingRight: tH,
            stickerNodeMargin: q ? tz : tq,
            stickerNodeWidth: q ? tZ : tX,
        }),
        {
            getItemProps: el,
            getRowProps: ei,
            gridContainerProps: er,
            handleGridContainerKeyDown: es,
            isUsingKeyboardNavigation: ea,
        } = J({
            columnCounts: en,
            stickersListRef: m,
            stickersGrid: ee,
            onGridItemSelect: i.useCallback(
                (e, t) => {
                    let { location: i } = t;
                    switch (e.type) {
                        case Z.op.CREATE_STICKER:
                            (z.default.track(ed.HAw.OPEN_MODAL, { type: ed.JJy.CREATE_STICKER_MODAL, location: u }),
                                (0, f.mM)(async () => {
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
                        case Z.op.STICKER:
                            if (null == e.sticker) break;
                            (0, td.F)({ descriptor: e, currentUser: A, channel: r, onSelect: D });
                    }
                },
                [u, A, r, D],
            ),
            store: F.bM,
            setInspectedStickerPosition: F.bM.setInspectedExpressionPosition,
            gridNavigatorId: eP.lq,
        });
    function eo() {
        let e = r.getGuildId(),
            n = [];
        null !== e && (n = P.A.getStickersByGuildId(e) ?? []);
        let l = 0;
        (null != _ &&
            [..._.values()].forEach((e) => {
                l += e.length;
            }),
            (0, $.p4)({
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
                (F.bM.resetStoreState(), (0, Q.U)(!1));
            },
            [],
        ),
        i.useEffect(() => {
            ("" === E.current && "" !== x && (0, $.Fg)(), (E.current = x));
        }, [x]),
        i.useEffect(() => {
            0 === M ? tY(x) : tJ(x, M, S);
        }, [x, M, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsxs)(W.f5, {
            value: c,
            children: [
                (0, l.jsx)("div", {
                    className: tB.wx,
                    children: (0, l.jsx)(tV, { ref: p, onKeyDown: es, stickersListRef: m, channel: r }),
                }),
                I
                    ? (0, l.jsx)(eM, { className: tB.p$ })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)("div", {
                                  ref: h,
                                  className: tB.AD,
                                  id: eP.lq,
                                  ...er,
                                  children:
                                      null != b
                                          ? (0, l.jsx)(tL, {
                                                ref: m,
                                                collapsedStickersCategories: N,
                                                filteredStickers: k,
                                                getStickerItemProps: el,
                                                getStickerRowProps: ei,
                                                gridWidth: b,
                                                gutterWidth: et,
                                                isUsingKeyboardNavigation: ea,
                                                onSelectSticker: D,
                                                rowCount: X,
                                                rowCountBySection: Y,
                                                stickersCategories: C,
                                                stickersGrid: ee,
                                                channel: r,
                                            })
                                          : null,
                              }),
                              (0, l.jsx)(ev, { stickersListRef: m, stickersCategories: C }),
                          ],
                      }),
                g && (0, l.jsx)(tF.A, { onUpsellClicked: a }),
            ],
        })
    );
}
let t1 = function (e) {
    let { ref: t, ...n } = e;
    return (
        (0, R.XQ)(),
        (0, l.jsx)("div", {
            className: tB.iE,
            id: eP.GX,
            "aria-labelledby": eP.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(D.y, { className: tB.Mz }) : (0, l.jsx)(t0, { ...n, ref: t }),
        })
    );
};
var t2 = n(964404),
    t5 = n(712687),
    t8 = n(203982),
    t3 = n(607180),
    t6 = n(49999),
    t7 = n(732139),
    t9 = n(307731),
    t4 = n(818625);
let ne = 498 + t7.as.MEDIUM,
    nt = i.memo(function (e) {
        let { isActive: t, className: n, viewType: i, autoFocus: r = !1, "aria-controls": a, ...o } = e;
        return (0, l.jsx)(m.D, {
            role: "tab",
            autoFocus: r,
            "aria-controls": t ? a : void 0,
            ...o,
            onClick: () => {
                (y.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: i, badged: !1 }), (0, B.U)(i));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(n, t4.oi, t4.pc, { [t4.Mv]: t }),
        });
    }),
    nn = i.memo(function (e) {
        let {
                returnRef: t,
                positionTargetRef: n,
                hideGifFavorites: r,
                onSelectGIF: a,
                onSelectEmoji: m,
                onSelectSticker: O,
                onSelectSound: w,
                channel: L,
                type: M,
                position: D,
                align: U,
                positionLayerClassName: V,
                closeOnModalOuterClick: W = !1,
                parentModalKey: F,
            } = e,
            G = i.useRef(null),
            K = i.useRef(!1),
            H = i.useRef(null),
            z = i.useRef(null),
            { drawerWidth: q, handleDrawerResizeHandleMouseDown: Q } = (function (e) {
                let { positionContainerRef: t, drawerRef: n, orientation: l } = e,
                    r = (0, d.bG)([t2.Ay], () => t2.Ay.expressionPickerWidth),
                    [s, a] = i.useState(window.innerWidth),
                    [u, c] = i.useState(r ?? eh.wp.MIN),
                    h = i.useMemo(() => {
                        switch (u) {
                            case eh.wp.MIN:
                                return 498;
                            case eh.wp.MAX:
                                return null;
                            default:
                                return u;
                        }
                    }, [u]),
                    f = i.useCallback(
                        (e) => {
                            let t = e >= s ? eh.wp.MAX : e <= 498 ? eh.wp.MIN : e;
                            (null == t && null != n.current && (n.current.style.width = ""),
                                x.Ay.updatedUnsyncedSettings({ expressionPickerWidth: t }),
                                c(t));
                        },
                        [n, s],
                    ),
                    m = (0, E.A)({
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
                positionContainerRef: G,
                drawerRef: z,
                orientation: "left" === U ? E.R.HORIZONTAL_RIGHT : E.R.HORIZONTAL_LEFT,
            }),
            $ = (0, B.RQ)((e) => e.activeView),
            Z = (0, B.RQ)((e) => "" !== e.searchQuery);
        (0, t3.Ib)({ tab: $, hasSearchQuery: Z, location: t3.nZ });
        let X = (0, R.ZO)(L),
            { renderWindow: Y, windowDispatch: J } = i.useContext(T.Ay),
            ee = (0, d.bG)([P.A], () => !P.A.hasLoadedStickerPacks),
            et = (0, j.t)({ location: "expression_picker" }),
            en = (0, b.H)("expression_picker");
        i.useEffect(() => {
            en && (0, v.Fp)();
        }, [en]);
        let el = (0, B.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            ei = (0, d.bG)([t5.A], () => t5.A.isOpen()),
            er = null != F,
            es = (0, f.LA)(F ?? ""),
            ea = M.gifs?.allowSending && !u.Fr && null != a,
            eo = M.stickers?.allowSending && null != O,
            eu = !M.expressionPicker?.onlyEmojis && (ea || eo),
            ec = M.expressionPicker?.emojiIntention ?? t9.EmojiIntention.CHAT,
            em = en && (0, I.z)(ec),
            ep = em && el,
            eg = eu && !ep,
            ex = i.useCallback(
                (e) => {
                    if ((!er && (0, f.ue)()) || (er && !(es && W)) || ei || e.defaultPrevented) return;
                    let { target: t } = e;
                    if ((0, c.vq)(t) && null != t.closest("." + eh.VQ)) return;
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
                        (0, B.v8)(void 0, void 0, "click_outside"));
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && t8._.dispatchToLastSubscribed(ed.jej.TEXTAREA_FOCUS);
                },
                [W, es, er, ei],
            ),
            eS = i.useCallback(() => {
                (0, B.v8)();
            }, []),
            eE = i.useCallback(() => {
                (0, B.v8)(void 0, void 0, "escape");
            }, []);
        (i.useLayoutEffect(() => {
            function e() {
                $ === eh.kx.GIF && (0, B.v8)();
            }
            return (
                Y.addEventListener("mousedown", ex),
                Y.addEventListener("contextmenu", ex),
                J.subscribe(ed.jej.POPOUT_CLOSE, eE),
                t8._.subscribe(ed.jej.CLOSE_GIF_PICKER, e),
                () => {
                    (Y.removeEventListener("mousedown", ex),
                        Y.removeEventListener("contextmenu", ex),
                        J.unsubscribe(ed.jej.POPOUT_CLOSE, eE),
                        t8._.unsubscribe(ed.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [$, eE, ex, Y, J]),
            (0, p.tj)(G, { returnRef: t }));
        let [ey, eA] = (0, A.kn)(et ? [h.M.SOUNDMOJI_BADGE] : []),
            [eC, eI] = i.useState(!1);
        (i.useEffect(() => {
            $ === eh.kx.SOUNDBOARD && eI(!0);
        }, [$]),
            i.useEffect(
                () => () => {
                    eC && eA(t6.i.TAKE_ACTION);
                },
                [eC, eA],
            ),
            i.useEffect(() => {
                (0, B.Ri)("");
            }, []),
            i.useEffect(() => {
                ((!er && (0, f.ue)()) || (er && !es)) && (0, B.v8)(void 0, void 0, "modal");
            }, [es, er]),
            i.useEffect(() => {
                null != z.current &&
                    !K.current &&
                    ($ === eh.kx.EMOJI
                        ? H?.current?.onPickerOpen != null && (H?.current?.onPickerOpen(), (K.current = !0))
                        : $ === eh.kx.STICKER
                          ? H?.current?.onPickerOpen == null || ee || (H?.current?.onPickerOpen(), (K.current = !0))
                          : (y.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_OPENED, {
                                width: z.current.offsetWidth,
                                tab: $,
                                badged: !1,
                            }),
                            (K.current = !0)));
            }));
        let eb = i.useCallback(
                (e, t) => {
                    ((0, t3.Kh)(), w?.(e, "soundboard_picker", t));
                },
                [w],
            ),
            ev = M.soundmoji?.allowSending === !0 && null != w,
            eN = "left" === U ? "right" : "left",
            ek = null != V ? V : "left" === U ? t4.sj : t4.Jg,
            eT = ea
                ? (0, l.jsx)(nt, {
                      id: t7.g9,
                      "aria-controls": t7.ni,
                      "aria-selected": $ === eh.kx.GIF,
                      isActive: $ === eh.kx.GIF,
                      viewType: eh.kx.GIF,
                      children: ef.intl.string(ef.t["6gUTsS"]),
                  })
                : null,
            ej = eo
                ? (0, l.jsx)(nt, {
                      id: eP.LD,
                      "aria-controls": eP.GX,
                      "aria-selected": $ === eh.kx.STICKER,
                      isActive: $ === eh.kx.STICKER,
                      autoFocus: !X,
                      viewType: eh.kx.STICKER,
                      children: (0, l.jsx)("div", { className: t4.dG, children: ef.intl.string(ef.t.nf1s3u) }),
                  })
                : null,
            e_ = (0, l.jsx)(nt, {
                id: t7.k1,
                "aria-controls": t7.Do,
                "aria-selected": $ === eh.kx.EMOJI,
                isActive: $ === eh.kx.EMOJI,
                viewType: eh.kx.EMOJI,
                children: ef.intl.string(ef.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ed.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(k.nE, {
                className: s()(t4.T8, ek),
                targetRef: n,
                position: D,
                align: U,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(t4.V6, { [t4.D0]: !eu }),
                        ref: G,
                        role: "dialog",
                        "aria-label": ef.intl.string(ef.t.Utlwvi),
                        children: t
                            ? (0, l.jsxs)("div", {
                                  className: t4.jP,
                                  style: { width: null == q ? void 0 : q, [U]: 0 },
                                  ref: z,
                                  children: [
                                      (0, l.jsx)("div", { className: t4.Di, onMouseDown: Q, style: { [eN]: -2 } }),
                                      (0, l.jsxs)("div", {
                                          className: s()(t4.FG, { [t4.$D]: ep }),
                                          children: [
                                              eg
                                                  ? (0, l.jsx)("nav", {
                                                        className: t4.C$,
                                                        children: (0, l.jsxs)("div", {
                                                            className: t4.CT,
                                                            role: "tablist",
                                                            "aria-label": ef.intl.string(ef.t["2j4Vgd"]),
                                                            children: [
                                                                eT,
                                                                ej,
                                                                e_,
                                                                et &&
                                                                    ev &&
                                                                    (0, l.jsx)(nt, {
                                                                        id: t7.N6,
                                                                        "aria-controls": t7.AA,
                                                                        "aria-selected": $ === eh.kx.SOUNDBOARD,
                                                                        isActive: $ === eh.kx.SOUNDBOARD,
                                                                        viewType: eh.kx.SOUNDBOARD,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: t4.sd,
                                                                            children: [
                                                                                ef.intl.string(ef.t.EHlAMc),
                                                                                null != ey &&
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
                                              $ === eh.kx.STICKER && eo
                                                  ? (0, l.jsx)(t1, {
                                                        isLoading: ee,
                                                        channel: L,
                                                        containerWidth: q,
                                                        onSelectSticker: O,
                                                        closePopout: eS,
                                                        ref: (e) => {
                                                            H.current = e;
                                                        },
                                                    })
                                                  : null,
                                              $ === eh.kx.GIF && ea
                                                  ? (0, l.jsx)(N.A, {
                                                        onSelectGIF: a,
                                                        hideFavorites: r,
                                                        persistSearch: !0,
                                                    })
                                                  : null,
                                              $ === eh.kx.EMOJI || M.expressionPicker?.onlyEmojis === !0
                                                  ? (0, l.jsx)(C.default, {
                                                        hasTabWrapper: !0,
                                                        persistSearch: !0,
                                                        channel: L,
                                                        containerWidth: q,
                                                        emojiSize: null != q && q < ne ? t7.as.MEDIUM : t7.as.LARGE,
                                                        pickerIntention: ec,
                                                        showAddEmojiButton: null == L || null != L.guild_id,
                                                        closePopout: eS,
                                                        onSelectEmoji: m,
                                                        ref: (e) => {
                                                            H.current = e;
                                                        },
                                                        isViewingEmojiPacks: ep,
                                                        onViewEmojiPacksChange: em ? B.ke : void 0,
                                                    })
                                                  : null,
                                              $ === eh.kx.SOUNDBOARD
                                                  ? (0, l.jsx)("div", {
                                                        className: t4.z,
                                                        children: (0, l.jsx)(_.A, {
                                                            guildId: L.guild_id,
                                                            channel: L,
                                                            containerWidth: q,
                                                            onClose: eS,
                                                            onSelect: eb,
                                                            analyticsSource: "expression-picker",
                                                            renderHeader: (e) =>
                                                                (0, l.jsx)("div", { className: t4.BG, children: e }),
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
var nl = n(830314),
    ni = n(623646),
    nr = n(497685),
    ns = n(336807),
    na = n(265872),
    no = n(165862),
    nu = n(477782),
    nc = n(460905),
    nd = n(408278),
    nh = n(663341),
    nf = n(121681),
    nm = n(492494),
    np = n(576705),
    ng = n(802455);
function nx(e, t) {
    (z.default.track(ed.HAw.OPEN_MODAL, { type: ed.JJy.CREATE_STICKER_MODAL, location: t }),
        (0, f.mM)(async () => {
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
var nS = n(522174),
    nE = n(54939);
function ny(e) {
    let { channel: t, guildId: n, closePopout: r } = e,
        s = i.useRef(null),
        { location: a } = (0, U.p)(),
        { openFilePicker: o, loading: u, isOverlay: c, fileInput: h } = (0, ng.a)({ channel: t, closePopout: r }),
        f = (0, d.bG)([eo.A, nf.Ay], () =>
            (function (e, t, n) {
                let l = t.getGuild(e);
                if (null == l) return !0;
                let i = n.getGuildEmoji(e).filter((t) => !t.managed && !(0, nm.Eg)(t, e)),
                    r = i.filter((e) => e.animated).length,
                    s = (0, eY.sN)(l);
                return i.length - r < s || r < s;
            })(n, eo.A, nf.Ay),
        ),
        m = (0, d.bG)([eo.A, P.A], () => {
            var e, t;
            let l;
            return (
                (e = eo.A),
                (t = P.A),
                null == (l = e.getGuild(n)) || t.getStickersByGuildId(n).length < (0, eY.aG)(l.premiumTier, l)
            );
        }),
        p = ef.intl.string(nS.default.PwbnCt),
        g = (0, B.RQ)((e) => e.activeView),
        x = i.useCallback(() => {
            y.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_ADD_MENU_OPENED, { location: a, tab: g, num_options: 2 });
        }, [a, g]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(na.Y, {
                targetElementRef: s,
                position: "bottom",
                align: "right",
                onRequestOpen: x,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (0, l.jsx)(no.W, {
                        navId: "expression-picker-add",
                        onClose: t,
                        onSelect: void 0,
                        "aria-label": ef.intl.string(ef.t.OYkgVk),
                        children: (0, l.jsxs)(nu.rX, {
                            children: [
                                (0, l.jsx)(nu.Dr, {
                                    id: "add-emoji",
                                    label: ef.intl.string(ef.t.iMJO37),
                                    iconLeft: nc.ReactionIcon,
                                    leadingAccessory: { type: "icon", icon: nc.ReactionIcon },
                                    subtext: c ? ef.intl.string(ef.t.RMbedC) : f ? void 0 : p,
                                    disabled: u || c || !f,
                                    action: () => {
                                        (t(), o("add_menu"));
                                    },
                                }),
                                (0, l.jsx)(nu.Dr, {
                                    id: "add-sticker",
                                    label: ef.intl.string(ef.t["+nEuqr"]),
                                    iconLeft: el.StickerIcon,
                                    leadingAccessory: { type: "icon", icon: el.StickerIcon },
                                    subtext: m ? void 0 : p,
                                    disabled: !m,
                                    action: () => {
                                        (t(), nx(n, a));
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
                        className: nE.F,
                        children: (0, l.jsx)(en.m, {
                            text: ef.intl.string(ef.t.OYkgVk),
                            position: "top",
                            shouldShow: !n,
                            ariaHidden: !0,
                            children: (0, l.jsx)(nd.K, {
                                ...e,
                                icon: nh.PlusLargeIcon,
                                variant: "icon-only",
                                size: "sm",
                                "aria-label": ef.intl.string(ef.t.OYkgVk),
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
function nA(e) {
    let { channel: t, canAddStickers: n, closePopout: i } = e,
        r = t.guild_id,
        s = (0, d.bG)([eo.A, np.A], () => n && null != r && (0, eX.ie)(eo.A.getGuild(r), np.A).canCreateExpressions);
    return null != r && s
        ? (0, l.jsx)(ny, { channel: t, guildId: r, closePopout: i })
        : (0, l.jsx)(ng.A, { channel: t, closePopout: i });
}
var nC = n(728655),
    nI = n(780970),
    nb = n(580055),
    nv = n(646514),
    nN = n(996566),
    nk = n(884037),
    nT = n(821102),
    nj = n(201087),
    n_ = n(710790);
n(321073);
var nR = n(516521),
    nP = n(555704),
    nO = n(477155),
    nw = n(238399),
    nL = n(25277),
    nM = n(327143),
    nD = n(546117),
    nU = n(360627),
    nV = n(182694),
    nW = n(740527),
    nF = n(620632),
    nB = n(773669);
let nG = { status: "loading" },
    nK = { status: "failed" },
    nH = null,
    nz = null;
function nq(e) {
    return e.replace(/^https?:/, "");
}
function nQ(e) {
    return null == nH || nH.locale !== e || (null != nH.expiresAt && nH.expiresAt <= Date.now()) ? null : nH.state;
}
var n$ = n(524177),
    nZ = n(358726);
let nX = (0, q.xI)(nv.A.space.PX_40),
    nY = (0, q.xI)(nv.A.space.PX_16),
    nJ = (0, q.xI)(nv.A.space.PX_8),
    n0 = (0, q.xI)(nv.A.space.PX_8),
    n1 = (0, q.xI)(nv.A.space.PX_64),
    n2 = n1 + 2 * (n0 + 1) + 2 * nJ,
    n5 = { top: 0, bottom: n2, left: nY, right: nY },
    n8 = { ...n5, bottom: nJ },
    n3 = ":skeleton:",
    n6 = "gif-favorites";
function n7(e, t) {
    return `${e.id}:${(0, nW.se)(t)}`;
}
function n9(e) {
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
            className: s()(nZ.BA, { [nZ.tS]: r.start, [nZ.Yp]: r.end }),
            onWheel: c,
            children: (0, l.jsx)(nR.zC, {
                ref: n,
                orientation: "horizontal",
                className: nZ.Te,
                onScroll: u,
                children: t,
            }),
        })
    );
}
let n4 = i.memo(function (e) {
    let { category: t, isSelected: n, imagePool: r, videoPool: a, onSelect: o } = e,
        u = i.useCallback(() => o(t.name), [o, t.name]),
        c = i.useCallback(
            () =>
                (0, l.jsx)("div", {
                    className: nZ.Jm,
                    children: (0, l.jsx)(ek.E, {
                        variant: "body-sm/semibold",
                        color: "text-overlay-light",
                        lineClamp: 1,
                        children: t.name,
                    }),
                }),
            [t.name],
        );
    return (0, l.jsx)("div", {
        className: s()(nZ.z9, { [nZ.Q3]: n }),
        children: (0, l.jsx)(nk.uG, {
            item: t,
            index: 0,
            format: t.format,
            src: t.src,
            coords: { position: "absolute", top: 0, left: 0, width: 112, height: n1 },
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
function le(e) {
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
            onCloseCategory: p,
            categoryContent: g,
            analyticsLocation: S,
        } = e,
        E = i.useRef(null),
        y = i.useRef(null),
        { imagePool: A, videoPool: C } = (0, nk.d5)(),
        I = (function (e) {
            let t = (0, d.bG)([nB.default], () => nB.default.locale),
                [n, l] = i.useState(() => new Map());
            return (
                i.useEffect(() => {
                    if (null != nQ(t)) return;
                    let n = !0;
                    return (
                        !(async function () {
                            let i = await (async function (e, t) {
                                (null == nz || nz.locale !== e) &&
                                    (nz = {
                                        locale: e,
                                        promise: (async function (e, t) {
                                            let n = Date.now(),
                                                l = nT.A.getSelectedFormatType();
                                            (0, nr.Qh)(ed.dD.TRENDING_GIFS, t);
                                            try {
                                                let { body: i } = await nF.Bo.get({
                                                        url: ed.Rsh.GIFS_TRENDING_GIFS,
                                                        query: { media_format: nT.A.getSelectedFormat(), locale: e },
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
                                                            src: nq(i),
                                                            gifSrc: nq(r),
                                                            url: s,
                                                            id: a,
                                                            format: l,
                                                        };
                                                    });
                                                return (
                                                    (0, nr.H9)(r, ed.dD.TRENDING_GIFS, {
                                                        startTime: n,
                                                        limit: null,
                                                        location: t,
                                                    }),
                                                    { status: "loaded", items: r }
                                                );
                                            } catch {
                                                return nK;
                                            }
                                        })(e, t),
                                    });
                                let n = nz;
                                try {
                                    let t = await n.promise;
                                    return (
                                        (nH = {
                                            locale: e,
                                            state: t,
                                            expiresAt: "failed" === t.status ? Date.now() + 3e4 : null,
                                        }),
                                        t
                                    );
                                } finally {
                                    nz === n && (nz = null);
                                }
                            })(t, e);
                            n && l((e) => new Map(e).set(t, i));
                        })(),
                        () => {
                            n = !1;
                        }
                    );
                }, [t, e]),
                nQ(t) ?? n.get(t) ?? nG
            );
        })(S),
        b = (0, d.bG)([nT.A], () => nT.A.getTrendingCategories());
    i.useEffect(() => {
        0 === b.length && (0, nr.k8)();
    }, [b.length]);
    let { collapsedSections: v, setCollapsedSections: N } =
        ((r = (0, d.bG)([t2.Ay], () => t2.Ay.gifPickerCollapsedSections)),
        {
            collapsedSections: i.useMemo(() => new Set(r), [r]),
            setCollapsedSections: i.useCallback((e) => {
                x.Ay.updatedUnsyncedSettings({ gifPickerCollapsedSections: [...e] });
            }, []),
        });
    ((t = !u && !v.has(n6)),
        (a = i.useRef(!1)),
        i.useEffect(() => {
            !a.current &&
                t &&
                0 !== c.length &&
                ((a.current = !0),
                (0, nr.Qh)(ed.dD.FAVORITES, S),
                (0, nr.H9)(c, ed.dD.FAVORITES, { limit: null, location: S }));
        }, [c, t, S]));
    let [k, T] = i.useState(null),
        j = i.useMemo(() => {
            let e = [];
            return (
                !u &&
                    c.length > 0 &&
                    e.push({
                        id: n6,
                        isCollapsible: !0,
                        name: ef.intl.string(ef.t.y3LQCG),
                        icon: (0, l.jsx)(ee.StarIcon, { size: "xs", color: "currentColor" }),
                        resultType: ed.dD.FAVORITES,
                        items: c,
                        isLoading: !1,
                    }),
                "failed" !== I.status &&
                    e.push({
                        id: "gif-trending",
                        isCollapsible: !1,
                        name: ef.intl.string(ef.t.H6zNFz),
                        icon: (0, l.jsx)(nP.AnalyticsIcon, { size: "xs", color: "currentColor" }),
                        resultType: ed.dD.TRENDING_GIFS,
                        items: "loaded" === I.status ? I.items : [],
                        isLoading: "loading" === I.status,
                    }),
                e
            );
        }, [u, c, I]);
    ((n = null == f && j[0]?.isLoading === !1),
        i.useEffect(() => {
            if (!n) return;
            let e = 0,
                t = requestAnimationFrame(function n() {
                    y.current?.focusFirst() === !0 || e >= 10 || ((e += 1), (t = requestAnimationFrame(n)));
                });
            return () => cancelAnimationFrame(t);
        }, [y, n]));
    let _ = i.useCallback((e) => e.isCollapsible && v.has(e.id), [v]),
        R =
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
                        for (let n of e()?.querySelectorAll(`[${nV.uQ}]`) ?? [])
                            t[Number(n.getAttribute(nV.uQ))] = { offset: { top: n.offsetTop } };
                        return t;
                    },
                };
            }, [E]),
            o),
        {
            toggleSection: P,
            isHeaderCollapsed: O,
            getSectionClassName: w,
            getPreview: L,
        } = (0, nV.Ay)({ listRef: R, collapsedSections: v, setCollapsedSections: N }),
        M = i.useCallback(
            (e) => {
                let t = j[e];
                return { [nV.uQ]: e, className: null != t ? w(t.id) : void 0 };
            },
            [j, w],
        ),
        D = i.useMemo(() => j.map((e) => (_(e) ? 0 : e.isLoading ? nW.WZ.length : e.items.length)), [j, _]),
        U = i.useMemo(() => b.filter((e) => e.type === ed.dD.TRENDING_CATEGORY), [b]),
        V = U.length > 0,
        W = i.useCallback(
            (e, t) => {
                let n = j[e];
                if (null == n) return null;
                if (n.isLoading) return `${n.id}${n3}${t}`;
                let l = n.items[t];
                return null == l ? null : n7(n, l);
            },
            [j],
        ),
        F = i.useCallback(
            (e, t, n) => {
                let l = j[e];
                if (null == l) return 0;
                if (l.isLoading) return nW.WZ[t % nW.WZ.length];
                let i = l.items[t];
                return null == i || i.width <= 0 ? n : Math.round((n * i.height) / i.width);
            },
            [j],
        ),
        B = i.useCallback(
            (e, t, n, l) => {
                (h(t, l),
                    (0, nr.g4)({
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
        G = i.useMemo(() => new Map(j.map((e) => [e.id, (t, n, l) => B(e, t, n, l)])), [j, B]),
        K = i.useCallback(
            (e, t, n, i) => {
                let r = j[e];
                if (null == r) return null;
                if (r.isLoading) return (0, l.jsx)(nW.ow, { style: n }, i);
                let s = r.items[t];
                return null == s
                    ? null
                    : (0, l.jsx)(
                          nk.uG,
                          {
                              item: s,
                              index: t,
                              format: s.format,
                              src: s.src,
                              coords: n,
                              onClick: G.get(r.id),
                              onContextMenu: nW.TB,
                              renderExtras: nW.Sb,
                              focused: i === k,
                              imagePool: A,
                              videoPool: C,
                              "aria-label": (0, nk.$A)(s.src, t),
                          },
                          i,
                      );
            },
            [j, G, k, A, C],
        ),
        H = i.useMemo(
            () =>
                new Map(
                    j.map((e, t) => [
                        e.id,
                        (n) => {
                            let l = P(e.id, t);
                            (0, nU.sj)({
                                location: S,
                                tab: eh.kx.GIF,
                                collapsed: !l,
                                section: e.id === n6 ? "gif_favorites" : "gif_trending",
                                sectionIndex: t,
                                source: (0, nU.zs)(n),
                                numExpressions: e.items.length,
                            });
                        },
                    ]),
                ),
            [j, P, S],
        ),
        z = i.useCallback(
            (e, t, n) => {
                let i = j[e];
                if (null == i) return null;
                let r = L(i.id);
                return (0, l.jsx)(
                    nD.A,
                    {
                        className: s()(nZ.wx, n$.ln),
                        style: t,
                        icon: i.icon,
                        isCollapsed: i.isCollapsible ? O(i.id) : void 0,
                        onClick: i.isCollapsible ? H.get(i.id) : void 0,
                        isPreviewShown: i.isCollapsible && r.isVisible,
                        collapsedPreview: i.isCollapsible
                            ? (0, l.jsx)(nW.JB, { items: i.items, className: r.className })
                            : void 0,
                        children: i.name,
                    },
                    n,
                );
            },
            [j, O, L, H],
        ),
        q = i.useCallback(() => nX, []),
        Q = i.useCallback(() => E.current?.getItemGrid() ?? [], []),
        $ = i.useRef(null),
        Z = i.useCallback(() => {
            let e = E.current?.getCoordsMap() ?? {};
            if ($.current?.source === e) return $.current.absolute;
            let t = {};
            return (
                j.forEach((n, l) => {
                    let i = e[`__section__${l}`]?.top ?? 0;
                    for (let [l, r] of Object.entries(e))
                        null != r && l.startsWith(`${n.id}:`) && !l.includes(n3) && (t[l] = { ...r, top: r.top + i });
                }),
                ($.current = { source: e, absolute: t }),
                t
            );
        }, [j]),
        X = i.useCallback(
            (e) => {
                let t = Z()[e];
                (null != t && E.current?.scrollIntoViewRect({ start: t.top - nX - 10, end: t.top + t.height + 10 }),
                    T(e));
            },
            [Z],
        ),
        Y = i.useCallback(
            (e, t) => {
                for (let n of j) {
                    let l = n.items.findIndex((t) => n7(n, t) === e);
                    if (-1 !== l) return void B(n, n.items[l], l, t);
                }
            },
            [j, B],
        ),
        J = i.useCallback(
            (e) => {
                e === f ? p() : m(e);
            },
            [f, m, p],
        );
    return (0, l.jsxs)("div", {
        className: s()(nZ.DY, { [nZ.HE]: V }),
        children: [
            null != g
                ? (0, l.jsxs)("div", {
                      className: nZ.Yq,
                      children: [
                          (0, l.jsx)(nD.A, {
                              className: s()(nZ.wx, nZ.Km),
                              icon: (0, l.jsx)(nO.ArrowSmallLeftIcon, { size: "xs", color: "currentColor" }),
                              "aria-label": `${ef.intl.string(ef.t["13/7kX"])}, ${f}`,
                              onClick: p,
                              children: f,
                          }),
                          g,
                      ],
                  })
                : (0, l.jsx)(nL.A, {
                      ref: y,
                      getItemGrid: Q,
                      getCoordsMap: Z,
                      onFocus: X,
                      onSelect: Y,
                      children: (0, l.jsx)(nM.A, {
                          desiredItemWidth: 200,
                          maxColumns: 8,
                          children: (e) =>
                              (0, l.jsx)(nw.f, {
                                  ref: E,
                                  className: nZ.p_,
                                  sections: D,
                                  columns: e,
                                  itemGutter: nW.j$,
                                  padding: V ? n5 : n8,
                                  getItemKey: W,
                                  getItemHeight: F,
                                  getSectionHeight: q,
                                  renderSection: z,
                                  getSectionProps: M,
                                  renderItem: K,
                                  chunkSize: 128,
                              }),
                      }),
                  }),
            V
                ? (0, l.jsx)("div", {
                      className: nZ.Ec,
                      "data-gif-category-strip": !0,
                      children: (0, l.jsx)(n9, {
                          children: U.map((e) =>
                              (0, l.jsx)(
                                  n4,
                                  { category: e, isSelected: e.name === f, imagePool: A, videoPool: C, onSelect: J },
                                  e.name,
                              ),
                          ),
                      }),
                  })
                : null,
        ],
    });
}
function lt(e) {
    let { query: t, placeholder: n, isShowingSearchResults: i, onChange: r, onClear: s, onKeyDown: a, ref: o } = e,
        u = (0, nj.vm)();
    return (0, l.jsx)(tD.I, {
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
var ln = n(650583),
    ll = n(343592);
let li = (0, q.xI)(nv.A.space.PX_16),
    lr = { top: (0, q.xI)(nv.A.space.PX_40), right: li, bottom: n2, left: li };
function ls(e) {
    return e.stopPropagation();
}
let la = { kind: "front" },
    lo = { kind: "search" };
class lu extends i.PureComponent {
    state = { view: la };
    componentDidMount() {
        ((0, n_.X)({ trackOpened: !0 }),
            document.addEventListener("keydown", this.backToFrontPage),
            this.focusSearchBar(),
            "" !== this.props.query &&
                (nT.A.getResultQuery() === this.props.query
                    ? this.setState({ view: lo })
                    : this.search(this.props.query, ed.dD.SEARCH)));
    }
    componentDidUpdate(e) {
        let { view: t } = this.state;
        ("" === e.query && "" !== this.props.query && "front" === t.kind && this.search(this.props.query, ed.dD.SEARCH),
            "" !== e.query && "" === this.props.query && "search" === t.kind && this.setState({ view: la }));
    }
    componentWillUnmount() {
        document.removeEventListener("keydown", this.backToFrontPage);
    }
    search(e, t, n) {
        (nr.$P(e, t, n, void 0, this.props.analyticsLocation), this.setState({ view: "" === e ? la : lo }));
    }
    handleSelectGIF = (e, t) => {
        document.activeElement?.closest("[data-gif-category-strip]") != null
            ? document.activeElement?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }))
            : this.props.onSelectGIF(e, t);
    };
    backToFrontPage = (e) => {
        e.key !== ln.dh.ESCAPE ||
            "front" === this.state.view.kind ||
            e.defaultPrevented ||
            (0, f.ue)() ||
            t5.A.isOpen() ||
            (e.stopPropagation(), e.preventDefault(), this.handleClearQuery());
    };
    focusSearchBar() {
        this.props.searchBarRef.current?.focus();
    }
    handleChangeQuery = (e) => {
        ((0, B.Ri)(e), this.search(e, ed.dD.SEARCH));
    };
    handleSearchBarKeyDown = (e) => {
        "search" === this.state.view.kind && this.props.searchResultsRef.current?.handleKeyDown(e);
    };
    handleSelectSuggestion = (e) => {
        ((0, B.Ri)(""), nr.Se(), this.search(e, ed.dD.SEARCH_SUGGESTION, !0));
    };
    handleClearQuery = () => {
        ((0, B.Ri)(""), nr.Se(), this.setState({ view: la }, () => this.focusSearchBar()));
    };
    handleSelectCategory = (e) => {
        (nr.Se(),
            nr.$P(e, ed.dD.TRENDING_CATEGORY, !0, void 0, this.props.analyticsLocation),
            this.setState({ view: { kind: "category", name: e } }, () => this.focusSearchBar()));
    };
    handleCloseCategory = () => {
        (nr.Se(), this.setState({ view: la }, () => this.focusSearchBar()));
    };
    renderHeader() {
        let { view: e } = this.state,
            t = this.props.defaultSearchPlaceholder;
        return (0, l.jsx)("div", {
            className: ll.wx,
            children: (0, l.jsx)("div", {
                className: ll.ON,
                children: (0, l.jsx)(lt, {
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
        return (0, l.jsx)(nk.Ay, {
            className: ll.Xv,
            padding: n,
            itemGutter: nW.j$,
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
            onContextMenu: nW.TB,
        });
    }
    renderContent() {
        let { hideFavorites: e, favorites: t, combinedSearch: n } = this.props,
            { view: i } = this.state;
        return "search" === i.kind
            ? (0, l.jsx)(nj.Ay, {
                  ref: this.props.searchResultsRef,
                  channel: this.props.channel,
                  pickerIntention: t9.EmojiIntention.CHAT,
                  config: n,
                  primaryType: "gif",
                  analyticsLocation: this.props.analyticsLocation,
                  closePopout: this.props.closePopout,
              })
            : (0, l.jsx)(le, {
                  hideFavorites: e,
                  favorites: t,
                  onSelectGIF: this.handleSelectGIF,
                  selectedCategory: "category" === i.kind ? i.name : null,
                  onSelectCategory: this.handleSelectCategory,
                  onCloseCategory: this.handleCloseCategory,
                  analyticsLocation: this.props.analyticsLocation,
                  categoryContent:
                      "category" === i.kind ? this.renderResults(ed.dD.TRENDING_CATEGORY, i.name, lr) : null,
              });
    }
    render() {
        return (0, l.jsxs)("div", {
            id: t7.ni,
            role: "tabpanel",
            "aria-labelledby": t7.g9,
            className: ll.iE,
            onClick: ls,
            ref: this.props.forwardedRef,
            children: [
                this.renderHeader(),
                (0, l.jsx)("div", {
                    className: s()(ll.Qs, { [ll.eF]: "search" === this.state.view.kind }),
                    children: this.renderContent(),
                }),
            ],
        });
    }
}
function lc(e) {
    let { ref: t, ...n } = e,
        { location: r } = (0, U.p)(),
        s = i.useRef(null),
        {
            resultQuery: a,
            resultItems: o,
            suggestions: u,
        } = (0, d.cf)([nT.A], () => ({
            resultQuery: nT.A.getResultQuery(),
            resultItems: nT.A.getResultItems(),
            suggestions: nT.A.getSuggestions(),
        })),
        c = (0, B.RQ)((e) => e.searchQuery),
        h = (0, nN.IE)(),
        f = i.useRef(null);
    return (0, l.jsx)(lu, {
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
var ld = n(421302),
    lh = n(931959),
    lf = n(126136),
    lm = n(595631),
    lp = n(773506),
    lg = n(803246),
    lx = n(837381),
    lS = n(775602),
    lE = n(531685),
    ly = n(400041),
    lA = n(950979),
    lC = n(672868);
let lI = "sticker-picker-category-",
    { itemIdForIndex: lb } = (0, es.J)(lI);
function lv(e) {
    return e?.type === Z.Z2.GUILD || e?.type === Z.Z2.EMPTY_GUILD_UPSELL;
}
function lN(e, t) {
    let n = e[t + 1];
    return null != n && lv(e[t]) && !lv(n);
}
function lk(e) {
    let { category: t, categoryIndex: n, categories: r, activeIndex: a, shouldAnimate: o, onClick: u } = e,
        c = (0, U.p)(),
        d = (0, B.RQ)((e) => "" !== e.searchQuery),
        h = (0, lx.rm)(lb(n)),
        f = a === n,
        m = !d && f,
        p = t.type === Z.Z2.GUILD || t.type === Z.Z2.EMPTY_GUILD_UPSELL ? eo.A.getGuild(t.id) : null,
        g = t.type === Z.Z2.PACK ? P.A.getStickerPack(t.id) : null,
        x = t.type === Z.Z2.FAVORITE || t.type === Z.Z2.RECENT;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsxs)(lA.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case Z.Z2.FAVORITE:
                            return ef.intl.string(ef.t.y3LQCG);
                        case Z.Z2.RECENT:
                            return ef.intl.string(ef.t.RxAmVC);
                        case Z.Z2.GUILD:
                        case Z.Z2.EMPTY_GUILD_UPSELL:
                            return eo.A.getGuild(e.id)?.name ?? "";
                        case Z.Z2.PACK:
                            return P.A.getStickerPack(e.id)?.name ?? "";
                        default:
                            return "";
                    }
                })(t),
                isSelected: m,
                isGlyph: x,
                className: s()({ [lC.U]: null != g }),
                listItemProps: h,
                onClick: (e) => {
                    ((0, nU.t_)(e, {
                        location: c?.location,
                        tab: eh.kx.STICKER,
                        section: (0, nU.V$)(t.type),
                        categoryIndex: n,
                        numCategories: r.length,
                        guildId: p?.id ?? null,
                        stickerPackId: t.type === Z.Z2.PACK ? t.id : null,
                    }),
                        u());
                },
                children: [
                    t.type === Z.Z2.FAVORITE
                        ? (0, l.jsx)(ee.StarIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: lA.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    t.type === Z.Z2.RECENT
                        ? (0, l.jsx)(et.ClockIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: lA.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    null != p
                        ? (0, l.jsx)(ly.A, {
                              guild: p,
                              isSelected: f,
                              shouldAnimate: o,
                              isLocked: !0 === t.isNitroLocked,
                          })
                        : null,
                    null != g
                        ? (0, l.jsx)(ec.A, { disableAnimation: !f || d || !o, size: 40, sticker: (0, eu.Id)(g) })
                        : null,
                ],
            }),
            lN(r, n) ? (0, l.jsx)(lA.iQ, {}) : null,
        ],
    });
}
let lT = (e) => {
    let { className: t, stickersListRef: n, stickersCategories: r } = e,
        a = i.useRef(null),
        o = F.bM.useStore((e) => e.activeCategoryIndex),
        u = (0, d.bG)([lS.Ay], () => lS.Ay.useReducedMotion),
        c = (0, d.bG)([lE.A], () => lE.A.isFocused()),
        h = !u && c,
        {
            firstPackIndex: f,
            firstPackOffsetTop: m,
            nonPackCategoryCount: p,
        } = i.useMemo(() => {
            let e = r.findIndex((e) => e.type === Z.Z2.PACK),
                t = -1 === e ? r.length : e,
                n = 0;
            for (let e = 0; e < t; e++) n += 52 + 13 * !!lN(r, e);
            return { firstPackIndex: e, firstPackOffsetTop: n, nonPackCategoryCount: t };
        }, [r]),
        g = i.useCallback(() => m, [m]),
        x = i.useCallback((e) => lN(r, e), [r]),
        {
            railClassName: S,
            isShowingShortcut: E,
            updateScrollState: y,
            getScrollOffsetForIndex: A,
        } = (0, lA.gc)({
            categoryListRef: a,
            categoryCount: r.length,
            hasShortcut: -1 !== f && p >= 7,
            getShortcutTop: g,
            hasSeparatorAt: x,
        }),
        C = i.useCallback(
            (e, t, n) =>
                (0, l.jsx)(
                    lk,
                    { category: r[t], categoryIndex: t, categories: r, activeIndex: o, shouldAnimate: h, onClick: n },
                    r[t].id,
                ),
            [o, h, r],
        ),
        I = i.useCallback((e, t) => 52 + 13 * !!x(t), [x]);
    return (0, l.jsx)(es.A, {
        className: s()(t, S),
        categoryListRef: a,
        expressionsListRef: n,
        store: F.bM,
        listPadding: lA.yq,
        onScroll: y,
        renderCategoryListItem: C,
        rowCount: r.length,
        categories: r,
        categoryHeight: I,
        getScrollOffsetForIndex: A,
        navId: "sticker-picker-categories",
        itemIdPrefix: lI,
        children: (e) =>
            E
                ? (0, l.jsx)(lA.V$, {
                      icon: el.StickerIcon,
                      label: ef.intl.string(nS.default.eMPWlT),
                      onClick: () => {
                          (e(f), a.current?.scrollTo(m));
                      },
                  })
                : null,
    });
};
var lj = n(745421),
    l_ = n(415078),
    lR = n(814174),
    lP = n(37925),
    lO = n(109365),
    lw = n(814750),
    lL = n(510366),
    lM = n(903326);
let lD = i.memo(function (e) {
    let {
            isDisplayingIndividualStickers: t = !1,
            preferAnimation: r = !0,
            getStickerItemProps: o,
            getStickerRowProps: u,
            gutterWidth: c,
            inspectedStickerPosition: d,
            isScrolling: h,
            isUsingKeyboardNavigation: f,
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
            currentUser: v,
            checkSendability: N = !0,
            isSectionNitroLocked: k = !1,
        } = e,
        { location: T } = (0, U.p)(),
        j = A + 2 * y,
        _ = i.useMemo(
            () => ({
                gridColumnGap: c,
                gridTemplateColumns: `repeat(auto-fill, ${j}px)`,
                height: j,
                paddingRight: t ? void 0 : j,
            }),
            [t, c, j],
        ),
        R = i.useMemo(() => ({ width: A, height: A, padding: y }), [y, A]),
        [P, O] = (0, ts.A)(null, 300);
    return (0, l.jsx)("div", {
        className: lM.nM,
        style: _,
        ...u?.(x),
        children: E.map((e) => {
            let u = e.visibleRowIndex === d?.rowIndex && e.columnIndex === d?.columnIndex,
                c = e.type === Z.op.STICKER && I && u,
                E = (0, a.throttle)(() => {
                    h?.current === !0 || f?.current === !0 || (u && (0, lg.I)(d)) || p?.(e);
                }, 250),
                { ref: y, tabIndex: j, onFocus: _, ...w } = o?.(e.columnIndex, x) ?? {};
            switch (e.type) {
                case Z.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...w,
                            children: (0, l.jsxs)(m.D, {
                                "aria-label": e.name,
                                className: s()(lM.wP, S, { [lM.Kj]: u }),
                                innerRef: y,
                                tabIndex: j,
                                onFocus: _ ?? E,
                                onMouseMove: E,
                                onClick: function () {
                                    e.type === Z.op.CREATE_STICKER && nx(e.guild_id, T);
                                },
                                style: R,
                                children: [
                                    !I && (0, l.jsx)("div", { className: lM.fw }),
                                    (0, l.jsx)("div", {
                                        className: lM.P0,
                                        children: (0, l.jsx)(e7.PlusSmallIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: lM.Kk,
                                        }),
                                    }),
                                    (0, l.jsx)(ek.E, {
                                        color: "interactive-text-active",
                                        variant: "body-xs/normal",
                                        children: ef.intl.string(ef.t["+nEuqr"]),
                                    }),
                                ],
                            }),
                        },
                        e.guild_id,
                    );
                case Z.op.STICKER: {
                    let a = (N ? (0, eD.W$)(e.sticker, v, b) : eD.Ux.SENDABLE) !== eD.Ux.SENDABLE && !k,
                        o = t && null != C && (0, eu.FD)(e.sticker) && !C.has(e.sticker.pack_id);
                    return (0, i.createElement)(
                        "div",
                        { ...w, key: e.sticker.id },
                        (0, l.jsxs)(m.D, {
                            className: s()(lM.yI, lL._, S, { [lM.PV]: u, [lM.TV]: P === e.sticker.id, [lw.O]: a }),
                            innerRef: y,
                            tabIndex: j,
                            onFocus: _ ?? E,
                            onMouseMove: E,
                            onClick: function (t) {
                                if (h?.current === !0 || f?.current === !0) return;
                                let n = t.altKey;
                                (n && e.type === Z.op.STICKER && !(0, eu.o1)(e.sticker.id) && O(e.sticker.id),
                                    g?.(e, n));
                            },
                            onContextMenu: function (e) {
                                (0, tr.L3)(e, async () => {
                                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                        n.bind(n, 233503),
                                    );
                                    return (t) => (0, l.jsx)(e, { ...t });
                                });
                            },
                            style: R,
                            "data-type": Y.g.STICKER,
                            "data-id": e.sticker.id,
                            "data-name": e.sticker.name,
                            "data-format-type": e.sticker.format_type,
                            children: [
                                (0, l.jsx)(tl.A, {
                                    children: a
                                        ? `${(0, ec.h)(e.sticker)}, ${ef.intl.string(nS.default.q1D42l)}`
                                        : (0, ec.h)(e.sticker),
                                }),
                                (0, l.jsxs)("div", {
                                    "aria-hidden": !0,
                                    children: [
                                        !I && (0, l.jsx)("div", { className: lM.fw }),
                                        (0, l.jsx)(ec.A, {
                                            className: s()(lM.SI, {
                                                [lM.ot]:
                                                    I && !u && null != d && -1 !== d.rowIndex && -1 !== d.columnIndex,
                                                [lM.Q$]: c,
                                            }),
                                            disableAnimation: !u && !r,
                                            enlargeOnInteraction: I,
                                            isInteracting: u,
                                            maskAsset: u,
                                            sticker: e.sticker,
                                            size: A,
                                        }),
                                        o ? (0, l.jsx)(to, { size: 20 }) : null,
                                    ],
                                }),
                                a ? (0, l.jsx)(lO.A, {}) : null,
                            ],
                        }),
                    );
                }
            }
        }),
    });
});
var lU = n(703305),
    lV = n(217608);
let lW = (0, q.xI)(nv.A.space.PX_16),
    lF = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    lB = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    lG = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    lK = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    lH = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    lz = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    lq = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    lQ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    l$ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    lZ = lq + 2 + l$,
    lX = lQ + 2 + l$,
    lY = [lG, lH, 72, 0],
    lJ = [lK, lH, 72, 0],
    l0 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    l1 = "sticker-search-nitro",
    l2 = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function l5(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: lV.yB,
        children: l2.map((e) =>
            (0, l.jsx)(
                m.D,
                {
                    className: lV.x_,
                    onClick: () => t(e),
                    children: (0, l.jsx)(ek.E, { variant: "body-sm/normal", color: "text-default", children: e }),
                },
                e,
            ),
        ),
    });
}
function l8(e, t) {
    return null != t && 0 !== t.sendableWithPremium.length && e === +(t.sendable.length > 0);
}
function l3(e, t) {
    return null != t && 0 === e && t.sendable.length > 0 && t.sendableWithPremium.length > 0;
}
let l6 = function (e) {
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
        [A, C] = F.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], L.x),
        { analyticsLocations: I } = (0, W.Ay)(V.A.STICKER_PICKER),
        b = (0, B.RQ)((e) => e.searchQuery),
        v = (0, d.bG)([P.A], () => P.A.getPremiumPacks()),
        N = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        k = eH.Ay.canUseCustomStickersEverywhere(N),
        {
            renderRow: T,
            renderSection: j,
            renderSectionFooter: _,
            sectionFooterHeight: R,
            renderSectionHeader: O,
            sectionHeaderHeight: w,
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
                y = (0, U.p)(),
                { handleStickerInspect: A, handleSelect: C } = (function (e) {
                    let { onSelectSticker: t, channel: n, currentUser: l } = e,
                        r = (0, U.p)(),
                        s = (0, B.RQ)((e) => e.searchQuery);
                    return {
                        handleStickerInspect: i.useCallback((e) => {
                            let { visibleRowIndex: t, columnIndex: n, gridSectionIndex: l } = e;
                            (F.bM.setActiveCategoryIndex(l),
                                F.bM.setInspectedExpressionPosition(n, t, Y.t.MOUSE_EVENT),
                                e.type === Z.op.STICKER && F.bM.setSearchPlaceholder(e.sticker.name));
                        }, []),
                        handleSelect: i.useCallback(
                            (e, i) => {
                                if (e.type !== Z.op.STICKER) return;
                                let { sticker: a } = e;
                                if (null == a) return;
                                let o = {
                                    ...r.location,
                                    object: "" === s ? ed.ZSU.STICKER_PICKER_VIEW_ALL : ed.ZSU.STICKER_SEARCH_VIEW_ALL,
                                };
                                (0, eD.W$)(a, l, n) !== eD.Ux.SENDABLE
                                    ? (0, td.F)({ descriptor: e, currentUser: l, channel: n, onSelect: t })
                                    : i
                                      ? (0, eu.o1)(a.id)
                                          ? (0, ez.vr)(a.id)
                                          : ((0, $.Dt)({ sticker: a, location: { ...o, object: ed.ZSU.STICKER } }),
                                            (0, ez.uK)(a.id))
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
                        let t = f[e],
                            i = t?.[0]?.gridSectionIndex,
                            r = null != i && (l8(i, p) || (null == p && m[i]?.isNitroLocked === !0));
                        return null != t
                            ? (0, l.jsx)(
                                  lD,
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
                                      stickerClassName: lV.yI,
                                      stickerDescriptors: t,
                                      stickerSize: n > lF ? lq : lQ,
                                      stickerPadding: 1,
                                      preferAnimation: n <= lB,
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
                k = i.useCallback(
                    (e) => {
                        let t = m[e],
                            n = m[e + 1];
                        return t?.isNitroLocked === !0 && (null == n || !0 !== n.isNitroLocked);
                    },
                    [m],
                ),
                T = i.useCallback(
                    (e) => {
                        let t = m[e],
                            n = m[e + 1];
                        return t?.isNitroLocked !== !0 && n?.isNitroLocked === !0;
                    },
                    [m],
                ),
                {
                    toggleSection: j,
                    isHeaderCollapsed: _,
                    getSectionClassName: R,
                    getPreview: O,
                } = (0, nV.Ay)({ listRef: E, collapsedSections: t, setCollapsedSections: v }),
                w = i.useCallback(
                    (e, t) => {
                        let n = m[e],
                            i = l8(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && k(e));
                        if (null != p && !r) return t;
                        let o = i || (r && (0 === e || m[e - 1]?.isNitroLocked !== !0));
                        return (0, l.jsx)(
                            "div",
                            {
                                role: "rowgroup",
                                [nV.uQ]: e,
                                className: s()(n$.uW, null == n || null != p ? void 0 : R(n.id), {
                                    [lU.ES]: r,
                                    [lU.yW]: o,
                                    [lU.Mk]: a,
                                }),
                                children: t,
                            },
                            e,
                        );
                    },
                    [p, m, R, k],
                ),
                L = i.useCallback(
                    (e, t, n) => {
                        let l = e === l1 ? null : m[t],
                            i = j(e, t),
                            r = l?.type === Z.Z2.GUILD || l?.type === Z.Z2.EMPTY_GUILD_UPSELL ? l.id : null;
                        (0, nU.sj)({
                            location: y?.location,
                            tab: eh.kx.STICKER,
                            collapsed: !i,
                            section: null == l ? "nitro_locked" : (0, nU.V$)(l.type),
                            sectionIndex: t,
                            source: (0, nU.zs)(n),
                            guildId: r,
                            stickerPackId: l?.type === Z.Z2.PACK ? e : null,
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
                            if (l8(e, p))
                                return (0, l.jsx)(
                                    nD.A,
                                    {
                                        className: s()(n$.ln, lU.bV),
                                        "aria-label": ef.intl.string(ef.t.pAF6xE),
                                        icon: (0, l.jsx)(ej.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(l1),
                                        onClick: (t) => L(l1, e, t),
                                        children: ef.intl.string(ef.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: lV.yF, children: (0, l.jsx)(eW.c, {}) }) : null,
                                    (0, l.jsx)(
                                        nD.A,
                                        {
                                            className: n$.ln,
                                            "aria-label": ef.intl.string(ef.t.wbfJFh),
                                            children: ef.intl.string(ef.t["05Z/0l"]),
                                        },
                                        "stickers-you-might-like-header",
                                    ),
                                ],
                            });
                        }
                        let i = s()(n$.ln, lU.bV),
                            r = _(n.id),
                            a = O(n.id),
                            o =
                                a.isVisible && n.stickers.length > 0
                                    ? (0, l.jsx)(l_.A, {
                                          items: n.stickers
                                              .slice(0, 3)
                                              .map((e) =>
                                                  (0, l.jsx)(
                                                      ec.A,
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
                            case Z.Z2.FAVORITE:
                                return (0, l.jsx)(
                                    nD.A,
                                    {
                                        className: i,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(ee.StarIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: r,
                                        collapsedPreview: o,
                                        isPreviewShown: a.isVisible,
                                        onClick: (t) => L(n.id, e, t),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case Z.Z2.RECENT:
                                return (0, l.jsx)(
                                    nD.A,
                                    {
                                        className: i,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(et.ClockIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: r,
                                        collapsedPreview: o,
                                        isPreviewShown: a.isVisible,
                                        onClick: (t) => L(n.id, e, t),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case Z.Z2.GUILD:
                            case Z.Z2.EMPTY_GUILD_UPSELL: {
                                let t = eo.A.getGuild(n.id);
                                if (null == t) return null;
                                return (0, l.jsx)(
                                    nD.A,
                                    {
                                        className: i,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: t.name,
                                        }),
                                        icon: (0, l.jsx)(ly.A, {
                                            guild: t,
                                            size: lW,
                                            shouldAnimate: !1,
                                            className: n$.I4,
                                        }),
                                        isCollapsed: r,
                                        collapsedPreview: o,
                                        isPreviewShown: a.isVisible,
                                        onClick: (n) => L(t.id, e, n),
                                        children: t.name,
                                    },
                                    `h${t.id}`,
                                );
                            }
                            case Z.Z2.PACK: {
                                let t = P.A.getStickerPack(n.id);
                                if (null == t) return null;
                                return (0, l.jsx)(
                                    nD.A,
                                    {
                                        className: i,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: t.name,
                                        }),
                                        icon: (0, l.jsx)(ec.A, {
                                            disableAnimation: !0,
                                            size: 16,
                                            sticker: (0, eu.Id)(t),
                                        }),
                                        isCollapsed: r,
                                        collapsedPreview: o,
                                        isPreviewShown: a.isVisible,
                                        onClick: (n) => L(t.id, e, n),
                                        children: t.name,
                                    },
                                    `h${t.id}`,
                                );
                            }
                        }
                    },
                    [t, p, m, _, O, L],
                ),
                D = i.useCallback(
                    (e) => {
                        if (null != p) {
                            let { sendable: t, sendableWithPremium: n } = p;
                            return 0 === e && t.length > 0
                                ? 0
                                : l8(e, p)
                                  ? 40
                                  : 40 + (t.length > 0 && n.length > 0 ? lz : 0);
                        }
                        return 40;
                    },
                    [p],
                );
            return {
                renderRow: N,
                renderSection: w,
                renderSectionHeader: M,
                sectionHeaderHeight: D,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return l8(e, p)
                                ? (0, l.jsx)(lP.v, {}, "nitro-end-divider")
                                : l3(e, p)
                                  ? (0, l.jsx)(lP.p, {}, "nitro-start-divider")
                                  : null;
                        let n = m[e],
                            i = t.has(n.id),
                            r =
                                n.type !== Z.Z2.EMPTY_GUILD_UPSELL || i
                                    ? null
                                    : (0, l.jsx)(
                                          e1,
                                          {
                                              className: lV.Ij,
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
                                ? (s = (0, l.jsx)(lP.p, {}, "nitro-start-divider"))
                                : k(e) && (s = (0, l.jsx)(lP.v, {}, "nitro-end-divider")),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [m, t, p, x, I, T, k],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return l8(e, p) ? 33 : 41 * !!l3(e, p);
                        let n = m[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== Z.Z2.EMPTY_GUILD_UPSELL || l || (i += l0),
                            T(e) ? (i += 41) : k(e) && (i += 33),
                            i
                        );
                    },
                    [p, m, t, T, k],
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
            ownedStickerPacks: i.useMemo(() => new Set(v.map((e) => e.id)), [v]),
            channel: x,
            currentUser: N,
            listRef: y,
        }),
        { onScroll: M, upsell: D } = e3({
            canUseStickersEverywhere: k,
            listRef: y,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: w,
            sectionFooterHeight: R,
            className: lU.Kv,
        });
    i.useEffect(() => {
        M(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [M, m]);
    let z = (0, G.Fk)({
            activeCategoryIndex: A,
            isScrolling: E,
            listRef: y,
            onActiveCategoryIndexChange: F.bM.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: b,
        }),
        q = i.useCallback(
            (e) => {
                (z(e), M(e));
            },
            [z, M],
        );
    return (
        (0, G.FV)({ searchQuery: b, activeCategoryIndex: A, listRef: y }),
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
        (0, l.jsx)(W.f5, {
            value: I,
            children: (0, l.jsx)("div", {
                className: lV.iE,
                children: (0, l.jsxs)("div", {
                    className: lV.AD,
                    children: [
                        null != r && 0 === r.sendable.length && 0 === r.sendableWithPremium.length
                            ? (0, l.jsx)(eF.A, {
                                  message: ef.intl.string(ef.t["zc+LQd"]),
                                  className: lV.BZ,
                                  suggestions: (0, l.jsx)(l5, { onSuggestionClick: (e) => (0, B.Ri)(e, !0) }),
                              })
                            : (0, l.jsx)(eB.A, {
                                  role: "none presentation",
                                  listPadding: null != r ? lJ : lY,
                                  onScroll: q,
                                  renderRow: T,
                                  renderSection: j,
                                  renderSectionHeader: O,
                                  renderSectionFooter: _,
                                  rowCount: f,
                                  rowCountBySection: m,
                                  rowHeight: n > lF ? lZ : lX,
                                  sectionHeaderHeight: w,
                                  sectionFooterHeight: R,
                                  stickyHeaders: !0,
                                  ref: y,
                              }),
                        (0, l.jsx)(lR.A, { children: D }),
                    ],
                }),
            }),
        })
    );
};
function l7(e) {
    let { isShowingSearchResults: t, ...n } = e,
        i = (0, nj.vm)();
    return (0, l.jsx)(tV, { ...n, activeDescendant: t ? i : void 0 });
}
var l9 = n(627167);
let l4 = { getId: (e) => e.id, getName: (e) => e.name, getUsageKey: (e) => e.id },
    ie = new Set([Z.Z2.GUILD, Z.Z2.PACK, Z.Z2.FAVORITE, Z.Z2.RECENT]);
var it = n(671644);
let il = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    ii = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    ir = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    is = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    ia = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    io = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    iu = ia + 2,
    ic = io + 2,
    id = w()($.Qz, 200),
    ih = w()($.HA, 200);
function im(e) {
    let {
            containerWidth: t,
            channel: n,
            onSelectSticker: r,
            closePopout: s,
            combinedSearch: a,
            defaultSearchPlaceholder: o,
            ref: u,
        } = e,
        { location: c } = (0, U.p)(),
        { analyticsLocations: h } = (0, W.Ay)(V.A.STICKER_PICKER),
        f = i.useRef(null),
        m = i.useRef(null),
        p = i.useRef(null),
        g = (0, Q.P)((e) => e.showPremiumUpsell),
        [x, S] = (0, B.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], L.x),
        E = i.useRef(""),
        y = (0, R.pD)(n),
        A = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        C = eV(y, A, n),
        I = (0, d.bG)([t2.Ay], () => t2.Ay.emojiPickerSortOrder),
        b = (0, d.bG)([lh.A], () => ((0, lp.P5)(I) ? lh.A.stickerFrecencyWithoutFetchingLatest.usageHistory : lp.Bi)),
        v = i.useMemo(
            () =>
                I === l9.h.DEFAULT
                    ? C
                    : C.map((e) => {
                          var t;
                          return ie.has(e.type) ? { ...e, stickers: ((t = e.stickers), (0, lp.Ez)(t, I, b, l4)) } : e;
                      }),
            [C, I, b],
        ),
        N = null != a,
        k = N && "" !== x,
        T = 0 === v.filter((e) => e.type !== Z.Z2.EMPTY_GUILD_UPSELL).length,
        j = (0, G.oV)({
            gridWrapperRef: f,
            containerWidth: t,
            showingEmptyState: T || k,
            listPaddingLeft: 12,
            listScrollbarWidth: 8,
        }),
        _ = K.tP.useSetting(),
        O = i.useMemo(() => new Set(_), [_]),
        w = i.useMemo(() => (0, tW.y)(N ? "" : x, A, n), [N, x, A, n]),
        M = i.useRef(null),
        D = i.useCallback(() => p.current?.focus(), []);
    (0, lm.A)(k, D);
    let z = (0, R.Gc)(),
        q = (0, R.UT)(),
        X = (0, d.cf)([P.A], () => P.A.getAllGuildStickers()),
        { sendable: Y = [], sendableWithPremium: ee = [] } = w ?? {},
        et = Y.length + ee.length,
        en = i.useCallback(
            (e) => {
                ("" === x ? (0, $.ry)(e) : (0, $.nQ)(e, x, et), r(e.sticker, Z.D6.STICKER_PICKER));
            },
            [r, x, et],
        ),
        el = null != j && j > il,
        {
            rowCount: ei,
            rowCountBySection: er,
            stickersGrid: es,
            gutterWidth: ea,
            columnCounts: eo,
        } = (0, R._c)({
            filteredStickers: w,
            stickersCategories: v,
            collapsedStickersCategories: O,
            collapsePremiumSearchSection: O.has(l1),
            listWidth: j,
            listPaddingRight: ii,
            stickerNodeMargin: el ? ir : is,
            stickerNodeWidth: el ? iu : ic,
        }),
        {
            getItemProps: eu,
            getRowProps: ec,
            gridContainerProps: ed,
            handleGridContainerKeyDown: eh,
            isUsingKeyboardNavigation: ef,
        } = J({
            columnCounts: eo,
            stickersListRef: m,
            stickersGrid: es,
            onGridItemSelect: i.useCallback(
                (e, t) => {
                    let { location: l } = t;
                    switch (e.type) {
                        case Z.op.CREATE_STICKER:
                            nx(e.guild_id, c);
                            break;
                        case Z.op.STICKER:
                            if (null == e.sticker) break;
                            (0, td.F)({ descriptor: e, currentUser: A, channel: n, onSelect: en });
                    }
                },
                [c, A, n, en],
            ),
            store: F.bM,
            setInspectedStickerPosition: F.bM.setInspectedExpressionPosition,
            gridNavigatorId: eP.lq,
        });
    function em(e) {
        let l = n.getGuildId(),
            i = [];
        null !== l && (i = P.A.getStickersByGuildId(l) ?? []);
        let r = 0;
        (null != X &&
            [...X.values()].forEach((e) => {
                r += e.length;
            }),
            (0, $.p4)({
                containerWidth: t,
                favoriteStickers: z,
                frequentlyUsedStickers: q,
                guildStickers: i,
                stickersTotal: r,
                extraProperties: { ...e, num_sections_collapsed: O.size },
            }));
    }
    return (
        i.useEffect(
            () => () => {
                (F.bM.resetStoreState(), (0, Q.U)(!1));
            },
            [],
        ),
        (0, lg.A)(es[0]?.[0] != null, F.bM.setInitialExpressionPosition),
        i.useImperativeHandle(u, () => ({ onPickerOpen: em })),
        i.useEffect(() => {
            ("" === E.current && "" !== x && (0, $.Fg)(), (E.current = x));
        }, [x]),
        i.useEffect(() => {
            N || (0 === et ? id(x) : ih(x, et, S));
        }, [N, x, et, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsxs)(W.f5, {
            value: h,
            children: [
                (0, l.jsx)("div", {
                    className: it.wx,
                    children: (0, l.jsx)(l7, {
                        ref: p,
                        onKeyDown: (e) => {
                            k ? M.current?.handleKeyDown(e) : eh(e);
                        },
                        stickersListRef: m,
                        channel: n,
                        defaultSearchPlaceholder: o,
                        isShowingSearchResults: k,
                    }),
                }),
                k && null != a
                    ? (0, l.jsx)(nj.Ay, {
                          ref: M,
                          channel: n,
                          pickerIntention: t9.EmojiIntention.CHAT,
                          config: a,
                          primaryType: "sticker",
                          analyticsLocation: c,
                          closePopout: s,
                      })
                    : T
                      ? (0, l.jsx)(eM, { className: it.p$ })
                      : (0, l.jsxs)(l.Fragment, {
                            children: [
                                (0, l.jsx)("div", {
                                    ref: f,
                                    className: it.AD,
                                    id: eP.lq,
                                    onMouseLeave: () => (0, lf.Uf)(F.bM),
                                    onMouseMove: (e) => (0, lf.Hn)(F.bM, e),
                                    ...ed,
                                    children:
                                        null != j
                                            ? (0, l.jsx)(l6, {
                                                  ref: m,
                                                  collapsedStickersCategories: O,
                                                  filteredStickers: w,
                                                  getStickerItemProps: eu,
                                                  getStickerRowProps: ec,
                                                  gridWidth: j,
                                                  gutterWidth: ea,
                                                  isUsingKeyboardNavigation: ef,
                                                  onSelectSticker: en,
                                                  rowCount: ei,
                                                  rowCountBySection: er,
                                                  stickersCategories: v,
                                                  stickersGrid: es,
                                                  channel: n,
                                              })
                                            : null,
                                }),
                                (0, l.jsx)(lT, { className: it.jv, stickersListRef: m, stickersCategories: v }),
                                (0, l.jsx)(lj.A, { className: it.qV, stickersGrid: es, channel: n, currentUser: A }),
                            ],
                        }),
                g && !k && (0, l.jsx)(tF.A, { onUpsellClicked: s }),
            ],
        })
    );
}
let ip = function (e) {
    let { ref: t, ...n } = e;
    return (
        (0, R.XQ)(),
        (0, l.jsx)("div", {
            className: it.iE,
            id: eP.GX,
            "aria-labelledby": eP.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(D.y, { className: it.Mz }) : (0, l.jsx)(im, { ...n, ref: t }),
        })
    );
};
function ig(e) {
    let t = e?.nextElementSibling;
    return (0, c.vq)(t, HTMLElement) ? t : null;
}
var ix = n(223705);
let iS = i.memo(function (e) {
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
        return (0, l.jsx)(m.D, {
            role: "tab",
            autoFocus: a,
            "aria-controls": t ? o : void 0,
            ...c,
            onClick: () => {
                (y.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_TAB_CLICKED, {
                    tab: n,
                    badged: !1,
                    from_tab: i,
                    num_tabs_visible: r,
                }),
                    (0, B.U)(n));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(ix.Mf, { [ix.yR]: t }),
            children: (0, l.jsx)(ek.E, {
                variant: t ? "body-md/semibold" : "body-md/medium",
                color: "none",
                className: ix.Gn,
                children: u,
            }),
        });
    }),
    iE = { onSelectEmoji: () => {}, stickers: null, gifs: null },
    iy = i.memo(function (e) {
        let t,
            n,
            r,
            a,
            m,
            {
                returnRef: C,
                positionTargetRef: N,
                hideGifFavorites: _,
                onSelectGIF: O,
                onSelectEmoji: w,
                onSelectSticker: L,
                onSelectSound: M,
                channel: D,
                type: V,
                position: W,
                align: F,
                positionLayerClassName: G,
                closeOnModalOuterClick: K = !1,
                parentModalKey: H,
            } = e,
            z = i.useRef(null),
            q = i.useRef(!1),
            Q = i.useRef(null),
            $ = i.useRef(null),
            [Z, X] = i.useState(null),
            { renderWindow: Y, windowDispatch: J } = i.useContext(T.Ay),
            ee = (0, B.RQ)((e) => e.activeView),
            {
                height: et,
                maxHeight: en,
                handleResizeHandleMouseDown: el,
            } = (function (e) {
                let { containerRef: t, positionTargetRef: n, renderWindow: l, tab: r } = e,
                    { location: s } = (0, U.p)(),
                    a = i.useMemo(() => ({ ...s, section: ed.JJy.EXPRESSION_PICKER }), [s]),
                    u = (0, d.bG)([t2.Ay], () => t2.Ay.expressionPickerHeight) ?? 600,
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
                    p = o().clamp(u, m, c),
                    g = i.useCallback(
                        (e) => {
                            e !== p &&
                                (y.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_RESIZED, {
                                    location: a,
                                    start_height: p,
                                    end_height: e,
                                    min_height: m,
                                    max_height: c,
                                    tab: r,
                                }),
                                x.Ay.updatedUnsyncedSettings({ expressionPickerHeight: e }));
                        },
                        [p, m, c, r, a],
                    ),
                    S = (0, E.A)({
                        initialElementDimension: u,
                        maxDimension: c,
                        minDimension: m,
                        resizableDomNodeRef: t,
                        onElementResizeEnd: g,
                        orientation: E.R.VERTICAL_TOP,
                    });
                return {
                    height: p,
                    maxHeight: c,
                    handleResizeHandleMouseDown: i.useCallback(
                        (e) => {
                            (f(), S(e));
                        },
                        [f, S],
                    ),
                };
            })({ containerRef: z, positionTargetRef: N, renderWindow: Y, tab: ee }),
            ei = (0, R.ZO)(D),
            er = (0, d.bG)([P.A], () => !P.A.hasLoadedStickerPacks),
            es = (0, j.t)({ location: "expression_picker" }),
            ea = (0, b.H)("expression_picker");
        i.useEffect(() => {
            ea && (0, v.Fp)();
        }, [ea]);
        let eo = (0, B.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            eu = (0, d.bG)([t5.A], () => t5.A.isOpen()),
            ec = null != H,
            em = (0, f.LA)(H ?? ""),
            ep = V.gifs?.allowSending && !u.Fr && null != O,
            eg = V.stickers?.allowSending && null != L,
            ex = !V.expressionPicker?.onlyEmojis && (ep || eg),
            eS = V.expressionPicker?.emojiIntention ?? t9.EmojiIntention.CHAT,
            eE = ea && (0, I.z)(eS),
            ey = eE && eo,
            eA = (0, B.RQ)((e) => "" !== e.searchQuery);
        (0, t3.Ib)({ tab: ee, hasSearchQuery: eA, location: t3.nZ });
        let eC = !0 === ex && eA && !ey && ee !== eh.kx.SOUNDBOARD,
            eI =
                ((t = (0, d.bG)([lS.Ay], () => lS.Ay.useReducedMotion, [])),
                (n = i.useRef(null)),
                (r = i.useRef(null)),
                (a = i.useRef(null)),
                (m = i.useCallback((e) => {
                    ((n.current = e), (r.current = ig(e)?.offsetTop ?? null));
                }, [])),
                i.useLayoutEffect(() => {
                    let e = ig(n.current),
                        l = e?.offsetTop ?? null,
                        i = r.current;
                    if (((r.current = l), null == e || null == l || null == i || t)) return;
                    let s = i - l;
                    if (1 > Math.abs(s)) return;
                    let o = new DOMMatrix(getComputedStyle(e).transform).m42;
                    (a.current?.cancel(),
                        (a.current = e.animate([{ transform: `translateY(${s + o}px)` }, { transform: "none" }], {
                            duration: 250,
                            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                            delay: 50 * !!eC,
                            fill: "backwards",
                        })));
                }, [eC, t]),
                i.useEffect(
                    () => () => {
                        a.current?.cancel();
                    },
                    [],
                ),
                m),
            eb = null != D.guild_id && eS !== t9.EmojiIntention.NO_CUSTOM_EMOJI,
            ev =
                ee === eh.kx.EMOJI
                    ? { type: "emoji", showSortOptions: (0, nb.M)(eS, D.guild_id) }
                    : ee === eh.kx.STICKER && eg
                      ? { type: "sticker" }
                      : null,
            eN = i.useCallback(
                (e) => {
                    if ((!ec && (0, f.ue)()) || (ec && !(em && K)) || eu || e.defaultPrevented) return;
                    let { target: t } = e;
                    if (
                        ((0, c.vq)(t) && null != t.closest("." + eh.VQ)) ||
                        ((0, c.vq)(t) && null != $.current && (0, ni.H)($.current, t))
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
                        null != $.current &&
                        e.target.contains($.current) &&
                        e.preventDefault(),
                        (0, B.v8)(void 0, void 0, "click_outside"));
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && t8._.dispatchToLastSubscribed(ed.jej.TEXTAREA_FOCUS);
                },
                [K, em, ec, eu],
            ),
            ek = i.useCallback(() => {
                (0, B.v8)();
            }, []),
            eT = i.useCallback(() => {
                (0, B.v8)(void 0, void 0, "escape");
            }, []),
            ej = i.useMemo(() => (!0 === eg && null != L ? { onSelect: L } : null), [eg, L]),
            e_ = i.useMemo(() => (!0 === ep && null != O ? { onSelect: O } : null), [ep, O]),
            eR = i.useMemo(() => (ex ? { onSelectEmoji: w, stickers: ej, gifs: e_ } : void 0), [ex, w, ej, e_]),
            eO = ex ? ef.intl.string(nS.default["5x+7Jv"]) : void 0;
        (i.useLayoutEffect(() => {
            function e() {
                ee === eh.kx.GIF && (0, B.v8)();
            }
            return (
                Y.addEventListener("mousedown", eN),
                Y.addEventListener("contextmenu", eN),
                J.subscribe(ed.jej.POPOUT_CLOSE, eT),
                t8._.subscribe(ed.jej.CLOSE_GIF_PICKER, e),
                () => {
                    (Y.removeEventListener("mousedown", eN),
                        Y.removeEventListener("contextmenu", eN),
                        J.unsubscribe(ed.jej.POPOUT_CLOSE, eT),
                        t8._.unsubscribe(ed.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [ee, eT, eN, Y, J]),
            (0, p.tj)(z, { returnRef: C }));
        let [ew, eL] = (0, A.kn)(es ? [h.M.SOUNDMOJI_BADGE] : []),
            [eM, eD] = i.useState(!1);
        (i.useEffect(() => {
            ee === eh.kx.SOUNDBOARD && eD(!0);
        }, [ee]),
            i.useEffect(
                () => () => {
                    eM && eL(t6.i.TAKE_ACTION);
                },
                [eM, eL],
            ),
            i.useEffect(
                () => (
                    (0, B.Ri)(""),
                    () => {
                        ((0, B.Ri)(""), nr.Se(), (0, n_.i)());
                    }
                ),
                [],
            ),
            i.useEffect(() => {
                ((!ec && (0, f.ue)()) || (ec && !em)) && (0, B.v8)(void 0, void 0, "modal");
            }, [em, ec]));
        let eU = V.soundmoji?.allowSending === !0 && null != M,
            eV = ex ? 1 + +!!eg + +!!ep + (es && eU ? 1 : 0) : 1,
            eW = (0, B.RQ)((e) => e.activeViewType?.analyticsName),
            eF = (0, d.bG)([t2.Ay], () => t2.Ay.emojiPickerSortOrder),
            eB = i.useMemo(
                () => ({ height: et, max_height: en, sort_order: eF, num_tabs_visible: eV, entrypoint: eW }),
                [et, en, eF, eV, eW],
            );
        i.useEffect(() => {
            null != $.current &&
                !q.current &&
                (ee === eh.kx.EMOJI
                    ? Q?.current?.onPickerOpen != null && (Q?.current?.onPickerOpen(eB), (q.current = !0))
                    : ee === eh.kx.STICKER
                      ? Q?.current?.onPickerOpen == null || er || (Q?.current?.onPickerOpen(eB), (q.current = !0))
                      : (y.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_OPENED, {
                            width: $.current.offsetWidth,
                            tab: ee,
                            badged: !1,
                            ...eB,
                        }),
                        (q.current = !0)));
        });
        let eG = i.useCallback(
                (e, t) => {
                    ((0, t3.Kh)(), M?.(e, "soundboard_picker", t));
                },
                [M],
            ),
            eK = null != G ? G : "left" === F ? ix.sj : ix.Jg,
            eH = ep
                ? (0, l.jsx)(iS, {
                      id: t7.g9,
                      "aria-controls": t7.ni,
                      "aria-selected": ee === eh.kx.GIF,
                      isActive: ee === eh.kx.GIF,
                      viewType: eh.kx.GIF,
                      activeViewType: ee,
                      numTabsVisible: eV,
                      children: ef.intl.string(ef.t["6gUTsS"]),
                  })
                : null,
            ez = eg
                ? (0, l.jsx)(iS, {
                      id: eP.LD,
                      "aria-controls": eP.GX,
                      "aria-selected": ee === eh.kx.STICKER,
                      isActive: ee === eh.kx.STICKER,
                      autoFocus: !ei,
                      viewType: eh.kx.STICKER,
                      activeViewType: ee,
                      numTabsVisible: eV,
                      children: ef.intl.string(ef.t.nf1s3u),
                  })
                : null,
            eq = (0, l.jsx)(iS, {
                id: t7.k1,
                "aria-controls": t7.Do,
                "aria-selected": ee === eh.kx.EMOJI,
                isActive: ee === eh.kx.EMOJI,
                viewType: eh.kx.EMOJI,
                activeViewType: ee,
                numTabsVisible: eV,
                children: ef.intl.string(ef.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ed.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(k.nE, {
                className: s()(ix.T8, eK),
                targetRef: N,
                position: W,
                align: F,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(ix.V6, { [ix.D0]: !ex, [ix.zw]: "left" === F }),
                        ref: z,
                        style: { height: et },
                        role: "dialog",
                        "aria-label": ef.intl.string(ef.t.Utlwvi),
                        children: t
                            ? (0, l.jsx)("div", {
                                  className: ix.jP,
                                  style: { [F]: 0 },
                                  ref: $,
                                  children: (0, l.jsxs)("div", {
                                      ref: X,
                                      className: s()(ix.FG, { [ix.Tm]: eC }),
                                      children: [
                                          (0, l.jsx)("div", {
                                              className: ix.iT,
                                              onMouseDown: el,
                                              children: (0, l.jsx)("div", { className: ix.Di, "aria-hidden": !0 }),
                                          }),
                                          ex
                                              ? (0, l.jsxs)("nav", {
                                                    className: ix.C$,
                                                    ref: eI,
                                                    children: [
                                                        (0, l.jsxs)("div", {
                                                            className: ix.CT,
                                                            role: "tablist",
                                                            "aria-label": ef.intl.string(ef.t["2j4Vgd"]),
                                                            children: [
                                                                eq,
                                                                ez,
                                                                eH,
                                                                es &&
                                                                    eU &&
                                                                    (0, l.jsx)(iS, {
                                                                        id: t7.N6,
                                                                        "aria-controls": t7.AA,
                                                                        "aria-selected": ee === eh.kx.SOUNDBOARD,
                                                                        isActive: ee === eh.kx.SOUNDBOARD,
                                                                        viewType: eh.kx.SOUNDBOARD,
                                                                        activeViewType: ee,
                                                                        numTabsVisible: eV,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: ix.sd,
                                                                            children: [
                                                                                ef.intl.string(nS.default.BYt55g),
                                                                                null != ew &&
                                                                                    (0, l.jsx)(g.E, {
                                                                                        type: "new",
                                                                                        variant: "primary",
                                                                                    }),
                                                                            ],
                                                                        }),
                                                                    }),
                                                            ],
                                                        }),
                                                        eb || null != ev
                                                            ? (0, l.jsxs)("div", {
                                                                  className: ix.hE,
                                                                  children: [
                                                                      null != ev
                                                                          ? (0, l.jsx)(nC.A, { options: ev })
                                                                          : null,
                                                                      eb
                                                                          ? (0, l.jsx)(nA, {
                                                                                channel: D,
                                                                                canAddStickers: !0 === eg,
                                                                                closePopout: ek,
                                                                            })
                                                                          : null,
                                                                  ],
                                                              })
                                                            : null,
                                                    ],
                                                })
                                              : null,
                                          ee === eh.kx.STICKER && eg
                                              ? (0, l.jsx)(ip, {
                                                    isLoading: er,
                                                    channel: D,
                                                    containerWidth: 544,
                                                    onSelectSticker: L,
                                                    closePopout: ek,
                                                    combinedSearch: eR,
                                                    defaultSearchPlaceholder: eO,
                                                    ref: (e) => {
                                                        Q.current = e;
                                                    },
                                                })
                                              : null,
                                          ee === eh.kx.GIF && ep
                                              ? (0, l.jsx)(lc, {
                                                    onSelectGIF: O,
                                                    hideFavorites: _,
                                                    channel: D,
                                                    combinedSearch: eR ?? iE,
                                                    defaultSearchPlaceholder: eO ?? (0, ns.w)(),
                                                    closePopout: ek,
                                                })
                                              : null,
                                          ee === eh.kx.EMOJI || V.expressionPicker?.onlyEmojis === !0
                                              ? (0, l.jsx)(nI.A, {
                                                    hasTabWrapper: !0,
                                                    upsellContainer: Z,
                                                    persistSearch: !0,
                                                    channel: D,
                                                    containerWidth: 544,
                                                    pickerIntention: eS,
                                                    showAddEmojiButton: !ex && eb,
                                                    showOptionsButton: !ex,
                                                    closePopout: ek,
                                                    onSelectEmoji: w,
                                                    ref: (e) => {
                                                        Q.current = e;
                                                    },
                                                    isViewingEmojiPacks: ey,
                                                    onViewEmojiPacksChange: eE ? B.ke : void 0,
                                                    combinedSearch: eR,
                                                    defaultSearchPlaceholder: eO,
                                                })
                                              : null,
                                          ee === eh.kx.SOUNDBOARD
                                              ? (0, l.jsx)(ld.A, {
                                                    guildId: D.guild_id,
                                                    channel: D,
                                                    containerWidth: 544,
                                                    onClose: ek,
                                                    onSelect: eG,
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
function iA(e) {
    return (0, nl.G)("expression_picker") ? (0, l.jsx)(iy, { ...e }) : (0, l.jsx)(nn, { ...e });
}
