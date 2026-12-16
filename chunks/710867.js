n.d(t, { A: () => iE });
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
    A = n(149468),
    y = n(263775),
    C = n(577383),
    I = n(200589),
    b = n(490035),
    N = n(156880),
    v = n(803901),
    T = n(750506),
    k = n(267102),
    _ = n(704591),
    j = n(700046),
    R = n(256449),
    O = n(898578),
    P = n(649852),
    L = n.n(P),
    w = n(462180),
    D = n(319060),
    M = n(289873),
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
    ef = n(146587),
    em = n(161975);
let ep = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_CATEGORY_LIST_PADDING),
    eg = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_SIZE),
    ex = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_MARGIN),
    eS = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_CATEGORY_UNICODE_ICON_SIZE),
    eE = (0, q.xI)(D.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_SIZE),
    eA = (0, q.xI)(D.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_MARGIN_VERTICAL),
    ey = [ep, ep, ep, ep],
    eC = (eg + ex) * 2 + ep,
    eI = eE + 2 * eA;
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
let eN = (e) => {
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
                            A = x.type === Z.Z2.PACK,
                            y = "",
                            C = null;
                        if (x.type === Z.Z2.GUILD || x.type === Z.Z2.EMPTY_GUILD_UPSELL) {
                            let e = eo.A.getGuild(x.id);
                            null != e &&
                                ((o = e.id),
                                (y = e.name),
                                (C = (0, l.jsx)(er.A, { guild: e, isSelected: p, isLocked: !0 === x.isNitroLocked })));
                        } else if (A) {
                            let e = O.A.getStickerPack(x.id);
                            null != e &&
                                ((y = e.name),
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
                                        text: y,
                                        children: (0, l.jsx)("div", {
                                            role: "listitem",
                                            "aria-setsize": m,
                                            "aria-posinset": r,
                                            children: (0, l.jsx)(eb, {
                                                ariaLabel: y,
                                                className: s()(em._0, { [em.ND]: A, [em.Ms]: g && A }),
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
        listPadding: ey,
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
var ev = n(534514),
    eT = n(834730),
    ek = n(43990),
    e_ = n(403581),
    ej = n(694080),
    eR = n(82498),
    eO = n(823894),
    eP = n(682901),
    eL = n(768857);
function ew() {
    (z.default.track(ed.HAw.PREMIUM_PROMOTION_OPENED, { location_section: ed.JJy.EMPTY_STICKER_PICKER_UPSELL }),
        (0, Q.U)(!0));
}
function eD(e) {
    let { className: t } = e;
    (0, R.XQ)();
    let { analyticsLocations: n } = (0, W.Ay)(V.A.EMPTY_STATE),
        r = (0, d.yK)([O.A], () => eO.vX.map((e) => O.A.getStickerById(e)));
    return (
        i.useEffect(() => {
            (z.default.track(ed.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eP.e.EMPTY_STICKER_PICKER_UPSELL,
                source: { section: ed.JJy.EMPTY_STICKER_PICKER_UPSELL },
                location_stack: n,
            }),
                (0, ej.sq)(ed.U7l.PREMIUM_UPSELL_VIEWED, n, () => (0, eR.uq)(eP.e.EMPTY_STICKER_PICKER_UPSELL)));
        }, [n]),
        (0, l.jsxs)("div", {
            className: s()(eL.p$, t),
            children: [
                (0, l.jsx)(ev.D, {
                    className: eL.wx,
                    variant: "heading-xl/semibold",
                    children: ef.intl.string(ef.t.HEm04J),
                }),
                (0, l.jsx)(eT.E, {
                    className: eL.VA,
                    color: "text-default",
                    variant: "body-md/normal",
                    children: ef.intl.string(ef.t.FnNud4),
                }),
                (0, l.jsx)("div", {
                    className: eL.l1,
                    children: r
                        .filter((e) => null != e)
                        .map((e) => (0, l.jsx)(ec.A, { sticker: e, className: eL.yI, size: 80 }, e?.id)),
                }),
                (0, l.jsx)(ek.$, {
                    variant: "expressive",
                    icon: e_.NitroWheelIcon,
                    text: ef.intl.string(ef.t["8Sh5fg"]),
                    onClick: ew,
                }),
            ],
        })
    );
}
var eM = n(361670);
function eU(e, t, n) {
    return e.stickers.filter((e) => (0, eM.W$)(e, t, n) !== eM.Ux.SENDABLE_WITH_BOOSTED_GUILD);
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
                                    l.stickers.every((e) => (0, eM.W$)(e, t, n) === eM.Ux.SENDABLE_WITH_PREMIUM))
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
    eK = n(286509),
    eG = n(414872),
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
            ((0, A.zV)(ed.HAw.PREMIUM_GUILD_UPSELL_VIEWED, {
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
                      (0, l.jsx)(eT.E, {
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
                      (0, l.jsx)(eT.E, {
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
                    type: eP.e.STICKER_PICKER_FLOATING_UPSELL,
                    location: d,
                    location_stack: h,
                }),
                (0, ej.sq)(ed.U7l.PREMIUM_UPSELL_VIEWED, h, () => (0, eR.uq)(eP.e.STICKER_PICKER_FLOATING_UPSELL)));
        }, [d, h, t, x]),
        t || u.Fr)
    )
        return { onScroll: g, upsell: null };
    let S = ef.intl.format(ef.t.eontIh, {
            nitroTierName: (0, eH.Dd)(eP.PremiumTypes.TIER_2),
            onClick: () => {
                (z.default.track(ed.HAw.PREMIUM_PROMOTION_OPENED, {
                    location_section: ed.JJy.STICKER_PICKER_FLOATING_UPSELL,
                }),
                    (0, Q.U)(!0));
            },
        }),
        E = (0, eH.LE)((0, e5.qD)(), eP.pe.TIER_2) ?? ef.intl.string(ef.t.BmJkbd);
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
var e4 = n(307301),
    e7 = n(371680),
    e9 = n(683522);
let te = (0, q.xI)(D.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_PRIMARY_DIMENSIONS),
    tt = (0, q.xI)(D.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_SECONDARY_DIMENSIONS),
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
                    let i = O.A.getStickerPack(e.pack_id);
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
                          className: e9.P,
                          children: (0, l.jsx)(e4.PlusSmallIcon, {
                              size: "md",
                              color: "currentColor",
                              className: e9.K,
                          }),
                      });
        return (0, l.jsx)(e7.A, {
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
            stickerDescriptors: A,
            stickerPadding: y,
            stickerSize: C,
            ownedStickerPacks: I,
            enlargeOnInteraction: b = !1,
            channel: N,
            currentUser: v,
            checkSendability: T = !0,
            isSectionNitroLocked: k = !1,
        } = e,
        { location: _ } = (0, U.p)(),
        j = C + 2 * y,
        R = i.useMemo(
            () => ({
                gridColumnGap: c,
                gridTemplateColumns: `repeat(auto-fill, ${j}px)`,
                height: j,
                paddingRight: t ? void 0 : j,
            }),
            [t, c, j],
        ),
        O = i.useMemo(() => ({ width: C, height: C, padding: y }), [y, C]),
        [P, L] = (0, ts.A)(null, 300);
    return (0, l.jsx)("div", {
        className: tu.nM,
        style: R,
        ...u?.(S),
        children: A.map((e) => {
            let u = e.visibleRowIndex === d?.rowIndex && e.columnIndex === d?.columnIndex,
                c = e.type === Z.op.STICKER && b && u,
                A = (0, a.throttle)(() => {
                    h?.current === !0 || p?.current === !0 || u || g?.(e);
                }, 250),
                { ref: y, tabIndex: j, onFocus: R, ...w } = o?.(e.columnIndex, S) ?? {};
            switch (e.type) {
                case Z.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...w,
                            children: (0, l.jsxs)(m.D, {
                                "aria-label": e.name,
                                className: s()(tu.wP, E, { [tu.Kj]: u }),
                                innerRef: y,
                                tabIndex: j,
                                onFocus: R ?? A,
                                onMouseMove: A,
                                onClick: function () {
                                    e.type === Z.op.CREATE_STICKER &&
                                        (z.default.track(ed.HAw.OPEN_MODAL, {
                                            type: ed.JJy.CREATE_STICKER_MODAL,
                                            location: _,
                                        }),
                                        (0, f.mM)(async () => {
                                            let { default: t } = await Promise.all([
                                                n.e(860350),
                                                n.e(646103),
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
                                style: O,
                                children: [
                                    !b && (0, l.jsx)("div", { className: tu.fw }),
                                    (0, l.jsx)("div", {
                                        className: tu.P0,
                                        children: (0, l.jsx)(e4.PlusSmallIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: tu.Kk,
                                        }),
                                    }),
                                    (0, l.jsx)(eT.E, {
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
                    let a = (T ? (0, eM.W$)(e.sticker, v, N) : eM.Ux.SENDABLE) !== eM.Ux.SENDABLE && !k,
                        o = t && null != I && (0, eu.FD)(e.sticker) && !I.has(e.sticker.pack_id);
                    return (0, i.createElement)(
                        "div",
                        { ...w, key: e.sticker.id },
                        (0, l.jsxs)(m.D, {
                            className: s()(tu.yI, E, { [tu.PV]: u, [tu.TV]: P === e.sticker.id }),
                            innerRef: y,
                            tabIndex: j,
                            onFocus: R ?? A,
                            onMouseMove: A,
                            onClick: function (t) {
                                if (h?.current === !0 || p?.current === !0) return;
                                let n = t.altKey;
                                (n && e.type === Z.op.STICKER && !(0, eu.o1)(e.sticker.id) && L(e.sticker.id),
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
                            style: O,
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
let tf = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tm = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    tp = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    tg = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    tx = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tS = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_BOTTOM),
    tE = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    tA = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    ty = (0, q.xI)(D.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    tC = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    tI = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    tb = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    tN = tC + 2 + tb,
    tv = tI + 2 + tb,
    tT = [tp, tx, tS, tE],
    tk = [tg, tx, tS, tE],
    t_ = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    tj = "sticker-search-nitro",
    tR = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function tO(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: th.yB,
        children: tR.map((e) =>
            (0, l.jsx)(
                m.D,
                {
                    className: th.x_,
                    onClick: () => t(e),
                    children: (0, l.jsx)(eT.E, { variant: "body-sm/normal", color: "text-default", children: e }),
                },
                e,
            ),
        ),
    });
}
function tP(e, t) {
    return null != t && 0 !== t.sendableWithPremium.length && e === +(t.sendable.length > 0);
}
function tL(e, t) {
    return null != t && 0 === e && t.sendable.length > 0 && t.sendableWithPremium.length > 0;
}
let tw = function (e) {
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
        A = i.useRef(null),
        [y, C] = F.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], w.x),
        { analyticsLocations: I } = (0, W.Ay)(V.A.STICKER_PICKER),
        b = (0, B.RQ)((e) => e.searchQuery),
        N = (0, d.bG)([O.A], () => O.A.getPremiumPacks()),
        v = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        T = eH.Ay.canUseCustomStickersEverywhere(v),
        [k, _] = i.useState(0),
        {
            renderRow: j,
            renderSection: R,
            renderSectionFooter: P,
            sectionFooterHeight: L,
            renderSectionHeader: D,
            sectionHeaderHeight: M,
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
                A = (0, U.p)(),
                { handleStickerInspect: y, handleSelect: C } = (function (e) {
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
                                (0, eM.W$)(a, l, n) !== eM.Ux.SENDABLE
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
                N = i.useCallback((e) => {
                    G.tP.updateSetting(Array.from(e));
                }, []),
                v = i.useCallback(
                    (e) => {
                        let t = f[e],
                            i = t?.[0]?.gridSectionIndex,
                            r = null != i && (tP(i, p) || (null == p && m[i]?.isNitroLocked === !0));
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
                                      onInspect: y,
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
                    [f, a, o, u, c, d, h, y, C, n, g, x, S, p, m],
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
                _ = i.useCallback(
                    (e, t) => {
                        let n = m[e],
                            i = tP(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && T(e));
                        return null == p || r
                            ? (0, l.jsx)(
                                  "div",
                                  { role: "rowgroup", className: s()({ [th.cW]: r, [th.fV]: a }), children: t },
                                  e,
                              )
                            : t;
                    },
                    [p, m, T],
                ),
                j = i.useCallback(
                    function (e) {
                        let { isStickerPack: n = !0 } =
                                arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                            l = new Set(t),
                            i = t.has(e);
                        (i ? l.delete(e) : l.add(e),
                            z.default.track(ed.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: A?.location,
                                tab: eh.kx.STICKER,
                                collapsed: !i,
                                sticker_pack_id: n ? e : null,
                            }),
                            N(l));
                    },
                    [A, t, N],
                ),
                R = i.useCallback(
                    (e) => {
                        let n = m[e];
                        if (null != p) {
                            let { sendable: n, sendableWithPremium: i } = p;
                            if (0 === e && n.length > 0) return null;
                            if (tP(e, p)) {
                                let n = E === e;
                                return (0, l.jsx)(
                                    eK.A,
                                    {
                                        className: s()(th.jH, th.M0, { [th.RA]: !n, [th.sp]: n }),
                                        "aria-label": ef.intl.string(ef.t.pAF6xE),
                                        icon: (0, l.jsx)(e_.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(tj),
                                        onClick: () => j(tj, { isStickerPack: !1 }),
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
                                        eK.A,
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
                                    eK.A,
                                    {
                                        className: r,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(ee.StarIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        onClick: () => j(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case Z.Z2.RECENT:
                                return (0, l.jsx)(
                                    eK.A,
                                    {
                                        className: r,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(et.ClockIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        onClick: () => j(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case Z.Z2.GUILD:
                            case Z.Z2.EMPTY_GUILD_UPSELL: {
                                let e = eo.A.getGuild(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    eK.A,
                                    {
                                        className: r,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(er.A, { guild: e, height: 16, width: 16 }),
                                        isCollapsed: t.has(e.id),
                                        onClick: () => j(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                            case Z.Z2.PACK: {
                                let e = O.A.getStickerPack(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    eK.A,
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
                                        onClick: () => j(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                        }
                    },
                    [E, t, p, m, j],
                ),
                P = i.useCallback(
                    (e) => {
                        if (null != p) {
                            let { sendable: t, sendableWithPremium: n } = p;
                            return 0 === e && t.length > 0
                                ? 0
                                : tP(e, p)
                                  ? ty + 16
                                  : ty + (t.length > 0 && n.length > 0 ? tA : 0);
                        }
                        return ty + 16 * (m[e]?.isNitroLocked === !0);
                    },
                    [p, m],
                );
            return {
                renderRow: v,
                renderSection: _,
                renderSectionHeader: R,
                sectionHeaderHeight: P,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return tP(e, p)
                                ? (0, l.jsx)("div", { className: th.pQ })
                                : tL(e, p)
                                  ? (0, l.jsx)(eG.A, { className: th.$2 })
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
                            k(e)
                                ? (s = (0, l.jsx)(eG.A, { className: th.$2 }))
                                : T(e) && (s = (0, l.jsx)("div", { className: th.pQ })),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [m, t, p, x, I, k, T],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return tP(e, p) ? 33 : 41 * !!tL(e, p);
                        let n = m[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== Z.Z2.EMPTY_GUILD_UPSELL || l || (i += t_),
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
        { onScroll: q, upsell: Q } = e3({
            canUseStickersEverywhere: T,
            listRef: A,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: M,
            sectionFooterHeight: L,
        });
    i.useEffect(() => {
        q(A.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [q, m]);
    let X = (0, K.Fk)({
            activeCategoryIndex: y,
            isScrolling: E,
            listRef: A,
            onActiveCategoryIndexChange: F.bM.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: b,
        }),
        J = i.useCallback((e) => {
            let t = A.current?.getSectionDescriptors();
            null == t ||
                _(
                    Math.max(
                        t.findLastIndex((t) => t.offset.top <= e),
                        0,
                    ),
                );
        }, []);
    i.useLayoutEffect(() => {
        J(A.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [J, r, m]);
    let en = i.useCallback(
        (e) => {
            (X(e), J(e), q(e));
        },
        [X, q, J],
    );
    return (
        (0, K.FV)({ searchQuery: b, activeCategoryIndex: y, listRef: A }),
        i.useImperativeHandle(
            S,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.scrollTo(...t);
                },
                scrollToSync: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.scrollToSync(...t);
                },
                getRowDescriptors: () => A.current?.getRowDescriptors() ?? [],
                getSectionDescriptors: () => A.current?.getSectionDescriptors() ?? [],
                scrollToSectionTop: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.scrollToSectionTop(...t);
                },
                scrollRowIntoView: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.scrollRowIntoView(...t);
                },
                getScrollerNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.getScrollerNode(...t);
                },
                scrollIntoViewNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.scrollIntoViewNode(...t);
                },
                getListDimensions: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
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
                                      suggestions: (0, l.jsx)(tO, { onSuggestionClick: (e) => (0, B.Ri)(e, !0) }),
                                  })
                                : (0, l.jsx)(eB.A, {
                                      role: "none presentation",
                                      listPadding: null != r ? tk : tT,
                                      onScroll: en,
                                      renderRow: j,
                                      renderSection: R,
                                      renderSectionHeader: D,
                                      renderSectionFooter: P,
                                      rowCount: f,
                                      rowCountBySection: m,
                                      rowHeight: n > tf ? tN : tv,
                                      sectionHeaderHeight: M,
                                      sectionFooterHeight: L,
                                      stickyHeaders: !0,
                                      ref: A,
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
var tD = n(602034),
    tM = n(683438),
    tU = n(909802);
let tV = function (e) {
    let { onKeyDown: t, stickersListRef: n, channel: r, defaultSearchPlaceholder: s, activeDescendant: a, ref: o } = e,
        u = (0, R.ZO)(r),
        c = i.useRef(null),
        { searchQuery: d, isSearchSuggestion: h } = (0, B.RQ)(
            (e) => ({ searchQuery: e.searchQuery, isSearchSuggestion: e.isSearchSuggestion }),
            w.x,
        ),
        f = F.bM.useStore((e) => e.searchPlaceholder),
        [m, p] = F.bM.useStore((e) => [e.inspectedExpressionPosition, e.hasInteracted], w.x),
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
            children: (0, l.jsx)(tM.I, {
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
                    "aria-controls": null != a ? (a.controlsId ?? void 0) : eO.lq,
                    "aria-expanded": !0,
                    ...(null != a
                        ? { "aria-activedescendant": a.id ?? void 0 }
                        : p
                          ? { "aria-activedescendant": (0, tD.Aq)(eO.lq, m.columnIndex, m.rowIndex) }
                          : void 0),
                },
            }),
        })
    );
};
var tW = n(633014),
    tF = n(984539),
    tB = n(970099);
let tK = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tG = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    tH = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tz = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    tq = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    tQ = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    t$ = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    tZ = tQ + 2,
    tX = t$ + 2,
    tY = L()($.Qz, 200),
    tJ = L()($.HA, 200);
function t0(e) {
    let { containerWidth: t, channel: r, onSelectSticker: s, closePopout: a, ref: o } = e,
        { location: u } = (0, U.p)(),
        { analyticsLocations: c } = (0, W.Ay)(V.A.STICKER_PICKER),
        h = i.useRef(null),
        m = i.useRef(null),
        p = i.useRef(null),
        g = (0, Q.P)((e) => e.showPremiumUpsell),
        [x, S] = (0, B.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], w.x),
        E = i.useRef("");
    i.useImperativeHandle(o, () => ({ onPickerOpen: eo }));
    let A = (0, R.pD)(r),
        y = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        C = eV(A, y, r),
        I = 0 === C.filter((e) => e.type !== Z.Z2.EMPTY_GUILD_UPSELL).length,
        b = (0, K.oV)({
            gridWrapperRef: h,
            containerWidth: t,
            showingEmptyState: I,
            listPaddingLeft: tG,
            listScrollbarWidth: 8,
        }),
        N = G.tP.useSetting(),
        v = i.useMemo(() => new Set(N), [N]),
        T = i.useMemo(() => (0, tW.y)(x, y, r), [x, y, r]),
        k = (0, R.Gc)(),
        _ = (0, R.UT)(),
        j = (0, d.cf)([O.A], () => O.A.getAllGuildStickers()),
        { sendable: P = [], sendableWithPremium: L = [] } = T ?? {},
        D = P.length + L.length,
        M = i.useCallback(
            (e) => {
                ("" === x ? (0, $.ry)(e) : (0, $.nQ)(e, x, D), s(e.sticker, Z.D6.STICKER_PICKER));
            },
            [s, x, D],
        ),
        q = null != b && b > tK,
        {
            rowCount: X,
            rowCountBySection: Y,
            stickersGrid: ee,
            gutterWidth: et,
            columnCounts: en,
        } = (0, R._c)({
            filteredStickers: T,
            stickersCategories: C,
            collapsedStickersCategories: v,
            collapsePremiumSearchSection: v.has(tj),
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
                                        n.e(646103),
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
                            (0, td.F)({ descriptor: e, currentUser: y, channel: r, onSelect: M });
                    }
                },
                [u, y, r, M],
            ),
            store: F.bM,
            setInspectedStickerPosition: F.bM.setInspectedExpressionPosition,
            gridNavigatorId: eO.lq,
        });
    function eo() {
        let e = r.getGuildId(),
            n = [];
        null !== e && (n = O.A.getStickersByGuildId(e) ?? []);
        let l = 0;
        (null != j &&
            [...j.values()].forEach((e) => {
                l += e.length;
            }),
            (0, $.p4)({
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
                (F.bM.resetStoreState(), (0, Q.U)(!1));
            },
            [],
        ),
        i.useEffect(() => {
            ("" === E.current && "" !== x && (0, $.Fg)(), (E.current = x));
        }, [x]),
        i.useEffect(() => {
            0 === D ? tY(x) : tJ(x, D, S);
        }, [x, D, S]),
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
                    ? (0, l.jsx)(eD, { className: tB.p$ })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)("div", {
                                  ref: h,
                                  className: tB.AD,
                                  id: eO.lq,
                                  ...er,
                                  children:
                                      null != b
                                          ? (0, l.jsx)(tw, {
                                                ref: m,
                                                collapsedStickersCategories: v,
                                                filteredStickers: T,
                                                getStickerItemProps: el,
                                                getStickerRowProps: ei,
                                                gridWidth: b,
                                                gutterWidth: et,
                                                isUsingKeyboardNavigation: ea,
                                                onSelectSticker: M,
                                                rowCount: X,
                                                rowCountBySection: Y,
                                                stickersCategories: C,
                                                stickersGrid: ee,
                                                channel: r,
                                            })
                                          : null,
                              }),
                              (0, l.jsx)(eN, { stickersListRef: m, stickersCategories: C }),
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
            id: eO.GX,
            "aria-labelledby": eO.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(M.y, { className: tB.Mz }) : (0, l.jsx)(t0, { ...n, ref: t }),
        })
    );
};
var t2 = n(964404),
    t5 = n(712687),
    t8 = n(203982),
    t3 = n(607180),
    t6 = n(49999),
    t4 = n(732139),
    t7 = n(307731),
    t9 = n(818625);
let ne = 498 + t4.as.MEDIUM,
    nt = i.memo(function (e) {
        let { isActive: t, className: n, viewType: i, autoFocus: r = !1, "aria-controls": a, ...o } = e;
        return (0, l.jsx)(m.D, {
            role: "tab",
            autoFocus: r,
            "aria-controls": t ? a : void 0,
            ...o,
            onClick: () => {
                (A.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: i, badged: !1 }), (0, B.U)(i));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(n, t9.oi, t9.pc, { [t9.Mv]: t }),
        });
    }),
    nn = i.memo(function (e) {
        let {
                returnRef: t,
                positionTargetRef: n,
                hideGifFavorites: r,
                onSelectGIF: a,
                onSelectEmoji: m,
                onSelectSticker: P,
                onSelectSound: L,
                channel: w,
                type: D,
                position: M,
                align: U,
                positionLayerClassName: V,
                closeOnModalOuterClick: W = !1,
                parentModalKey: F,
            } = e,
            K = i.useRef(null),
            G = i.useRef(!1),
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
                positionContainerRef: K,
                drawerRef: z,
                orientation: "left" === U ? E.R.HORIZONTAL_RIGHT : E.R.HORIZONTAL_LEFT,
            }),
            $ = (0, B.RQ)((e) => e.activeView),
            Z = (0, B.RQ)((e) => "" !== e.searchQuery);
        (0, t3.Ib)({ tab: $, hasSearchQuery: Z, location: t3.nZ });
        let X = (0, R.ZO)(w),
            { renderWindow: Y, windowDispatch: J } = i.useContext(k.Ay),
            ee = (0, d.bG)([O.A], () => !O.A.hasLoadedStickerPacks),
            et = (0, _.t)({ location: "expression_picker" }),
            en = (0, b.H)("expression_picker");
        i.useEffect(() => {
            en && (0, N.Fp)();
        }, [en]);
        let el = (0, B.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            ei = (0, d.bG)([t5.A], () => t5.A.isOpen()),
            er = null != F,
            es = (0, f.LA)(F ?? ""),
            ea = D.gifs?.allowSending && !u.Fr && null != a,
            eo = D.stickers?.allowSending && null != P,
            eu = !D.expressionPicker?.onlyEmojis && (ea || eo),
            ec = D.expressionPicker?.emojiIntention ?? t7.EmojiIntention.CHAT,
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
            (0, p.tj)(K, { returnRef: t }));
        let [eA, ey] = (0, y.kn)(et ? [h.M.SOUNDMOJI_BADGE] : []),
            [eC, eI] = i.useState(!1);
        (i.useEffect(() => {
            $ === eh.kx.SOUNDBOARD && eI(!0);
        }, [$]),
            i.useEffect(
                () => () => {
                    eC && ey(t6.i.TAKE_ACTION);
                },
                [eC, ey],
            ),
            i.useEffect(() => {
                (0, B.Ri)("");
            }, []),
            i.useEffect(() => {
                ((!er && (0, f.ue)()) || (er && !es)) && (0, B.v8)(void 0, void 0, "modal");
            }, [es, er]),
            i.useEffect(() => {
                null != z.current &&
                    !G.current &&
                    ($ === eh.kx.EMOJI
                        ? H?.current?.onPickerOpen != null && (H?.current?.onPickerOpen(), (G.current = !0))
                        : $ === eh.kx.STICKER
                          ? H?.current?.onPickerOpen == null || ee || (H?.current?.onPickerOpen(), (G.current = !0))
                          : (A.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_OPENED, {
                                width: z.current.offsetWidth,
                                tab: $,
                                badged: !1,
                            }),
                            (G.current = !0)));
            }));
        let eb = i.useCallback(
                (e, t) => {
                    ((0, t3.Kh)(), L?.(e, "soundboard_picker", t));
                },
                [L],
            ),
            eN = D.soundmoji?.allowSending === !0 && null != L,
            ev = "left" === U ? "right" : "left",
            eT = null != V ? V : "left" === U ? t9.sj : t9.Jg,
            ek = ea
                ? (0, l.jsx)(nt, {
                      id: t4.g9,
                      "aria-controls": t4.ni,
                      "aria-selected": $ === eh.kx.GIF,
                      isActive: $ === eh.kx.GIF,
                      viewType: eh.kx.GIF,
                      children: ef.intl.string(ef.t["6gUTsS"]),
                  })
                : null,
            e_ = eo
                ? (0, l.jsx)(nt, {
                      id: eO.LD,
                      "aria-controls": eO.GX,
                      "aria-selected": $ === eh.kx.STICKER,
                      isActive: $ === eh.kx.STICKER,
                      autoFocus: !X,
                      viewType: eh.kx.STICKER,
                      children: (0, l.jsx)("div", { className: t9.dG, children: ef.intl.string(ef.t.nf1s3u) }),
                  })
                : null,
            ej = (0, l.jsx)(nt, {
                id: t4.k1,
                "aria-controls": t4.Do,
                "aria-selected": $ === eh.kx.EMOJI,
                isActive: $ === eh.kx.EMOJI,
                viewType: eh.kx.EMOJI,
                children: ef.intl.string(ef.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ed.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(T.nE, {
                className: s()(t9.T8, eT),
                targetRef: n,
                position: M,
                align: U,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(t9.V6, { [t9.D0]: !eu }),
                        ref: K,
                        role: "dialog",
                        "aria-label": ef.intl.string(ef.t.Utlwvi),
                        children: t
                            ? (0, l.jsxs)("div", {
                                  className: t9.jP,
                                  style: { width: null == q ? void 0 : q, [U]: 0 },
                                  ref: z,
                                  children: [
                                      (0, l.jsx)("div", { className: t9.Di, onMouseDown: Q, style: { [ev]: -2 } }),
                                      (0, l.jsxs)("div", {
                                          className: s()(t9.FG, { [t9.$D]: ep }),
                                          children: [
                                              eg
                                                  ? (0, l.jsx)("nav", {
                                                        className: t9.C$,
                                                        children: (0, l.jsxs)("div", {
                                                            className: t9.CT,
                                                            role: "tablist",
                                                            "aria-label": ef.intl.string(ef.t["2j4Vgd"]),
                                                            children: [
                                                                ek,
                                                                e_,
                                                                ej,
                                                                et &&
                                                                    eN &&
                                                                    (0, l.jsx)(nt, {
                                                                        id: t4.N6,
                                                                        "aria-controls": t4.AA,
                                                                        "aria-selected": $ === eh.kx.SOUNDBOARD,
                                                                        isActive: $ === eh.kx.SOUNDBOARD,
                                                                        viewType: eh.kx.SOUNDBOARD,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: t9.sd,
                                                                            children: [
                                                                                ef.intl.string(ef.t.EHlAMc),
                                                                                null != eA &&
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
                                                        channel: w,
                                                        containerWidth: q,
                                                        onSelectSticker: P,
                                                        closePopout: eS,
                                                        ref: (e) => {
                                                            H.current = e;
                                                        },
                                                    })
                                                  : null,
                                              $ === eh.kx.GIF && ea
                                                  ? (0, l.jsx)(v.A, {
                                                        onSelectGIF: a,
                                                        hideFavorites: r,
                                                        persistSearch: !0,
                                                    })
                                                  : null,
                                              $ === eh.kx.EMOJI || D.expressionPicker?.onlyEmojis === !0
                                                  ? (0, l.jsx)(C.default, {
                                                        hasTabWrapper: !0,
                                                        persistSearch: !0,
                                                        channel: w,
                                                        containerWidth: q,
                                                        emojiSize: null != q && q < ne ? t4.as.MEDIUM : t4.as.LARGE,
                                                        pickerIntention: ec,
                                                        showAddEmojiButton: null == w || null != w.guild_id,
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
                                                        className: t9.z,
                                                        children: (0, l.jsx)(j.A, {
                                                            guildId: w.guild_id,
                                                            channel: w,
                                                            containerWidth: q,
                                                            onClose: eS,
                                                            onSelect: eb,
                                                            analyticsSource: "expression-picker",
                                                            renderHeader: (e) =>
                                                                (0, l.jsx)("div", { className: t9.BG, children: e }),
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
                n.e(646103),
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
function nA(e) {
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
        m = (0, d.bG)([eo.A, O.A], () => {
            var e, t;
            let l;
            return (
                (e = eo.A),
                (t = O.A),
                null == (l = e.getGuild(n)) || t.getStickersByGuildId(n).length < (0, eY.aG)(l.premiumTier, l)
            );
        }),
        p = ef.intl.string(nS.default.PwbnCt),
        g = (0, B.RQ)((e) => e.activeView),
        x = i.useCallback(() => {
            A.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_ADD_MENU_OPENED, { location: a, tab: g, num_options: 2 });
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
function ny(e) {
    let { channel: t, canAddStickers: n, closePopout: i } = e,
        r = t.guild_id,
        s = (0, d.bG)([eo.A, np.A], () => n && null != r && (0, eX.ie)(eo.A.getGuild(r), np.A).canCreateExpressions);
    return null != r && s
        ? (0, l.jsx)(nA, { channel: t, guildId: r, closePopout: i })
        : (0, l.jsx)(ng.A, { channel: t, closePopout: i });
}
var nC = n(728655),
    nI = n(780970),
    nb = n(580055),
    nN = n(646514),
    nv = n(996566),
    nT = n(884037),
    nk = n(821102),
    n_ = n(201087),
    nj = n(710790);
n(321073);
var nR = n(516521),
    nO = n(555704),
    nP = n(477155),
    nL = n(238399),
    nw = n(25277),
    nD = n(327143),
    nM = n(546117),
    nU = n(360627),
    nV = n(182694),
    nW = n(740527),
    nF = n(620632),
    nB = n(773669);
let nK = { status: "loading" },
    nG = { status: "failed" },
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
let nX = (0, q.xI)(nN.A.space.PX_40),
    nY = (0, q.xI)(nN.A.space.PX_16),
    nJ = (0, q.xI)(nN.A.space.PX_8),
    n0 = (0, q.xI)(nN.A.space.PX_8),
    n1 = (0, q.xI)(nN.A.space.PX_64),
    n2 = n1 + 2 * (n0 + 1) + 2 * nJ,
    n5 = { top: 0, bottom: n2, left: nY, right: nY },
    n8 = { ...n5, bottom: nJ },
    n3 = ":skeleton:",
    n6 = "gif-favorites";
function n4(e, t) {
    return `${e.id}:${(0, nW.se)(t)}`;
}
function n7(e) {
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
let n9 = i.memo(function (e) {
    let { category: t, isSelected: n, imagePool: r, videoPool: a, onSelect: o } = e,
        u = i.useCallback(() => o(t.name), [o, t.name]),
        c = i.useCallback(
            () =>
                (0, l.jsx)("div", {
                    className: nZ.Jm,
                    children: (0, l.jsx)(eT.E, {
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
        children: (0, l.jsx)(nT.uG, {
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
        A = i.useRef(null),
        { imagePool: y, videoPool: C } = (0, nT.d5)(),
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
                                                l = nk.A.getSelectedFormatType();
                                            (0, nr.Qh)(ed.dD.TRENDING_GIFS, t);
                                            try {
                                                let { body: i } = await nF.Bo.get({
                                                        url: ed.Rsh.GIFS_TRENDING_GIFS,
                                                        query: { media_format: nk.A.getSelectedFormat(), locale: e },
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
                                                return nG;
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
                nQ(t) ?? n.get(t) ?? nK
            );
        })(S),
        b = (0, d.bG)([nk.A], () => nk.A.getTrendingCategories());
    i.useEffect(() => {
        0 === b.length && (0, nr.k8)();
    }, [b.length]);
    let { collapsedSections: N, setCollapsedSections: v } =
        ((r = (0, d.bG)([t2.Ay], () => t2.Ay.gifPickerCollapsedSections)),
        {
            collapsedSections: i.useMemo(() => new Set(r), [r]),
            setCollapsedSections: i.useCallback((e) => {
                x.Ay.updatedUnsyncedSettings({ gifPickerCollapsedSections: [...e] });
            }, []),
        });
    ((t = !u && !N.has(n6)),
        (a = i.useRef(!1)),
        i.useEffect(() => {
            !a.current &&
                t &&
                0 !== c.length &&
                ((a.current = !0),
                (0, nr.Qh)(ed.dD.FAVORITES, S),
                (0, nr.H9)(c, ed.dD.FAVORITES, { limit: null, location: S }));
        }, [c, t, S]));
    let [T, k] = i.useState(null),
        _ = i.useMemo(() => {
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
                        icon: (0, l.jsx)(nO.AnalyticsIcon, { size: "xs", color: "currentColor" }),
                        resultType: ed.dD.TRENDING_GIFS,
                        items: "loaded" === I.status ? I.items : [],
                        isLoading: "loading" === I.status,
                    }),
                e
            );
        }, [u, c, I]);
    ((n = null == f && _[0]?.isLoading === !1),
        i.useEffect(() => {
            if (!n) return;
            let e = 0,
                t = requestAnimationFrame(function n() {
                    A.current?.focusFirst() === !0 || e >= 10 || ((e += 1), (t = requestAnimationFrame(n)));
                });
            return () => cancelAnimationFrame(t);
        }, [A, n]));
    let j = i.useCallback((e) => e.isCollapsible && N.has(e.id), [N]),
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
            toggleSection: O,
            isHeaderCollapsed: P,
            getSectionClassName: L,
            getPreview: w,
        } = (0, nV.Ay)({ listRef: R, collapsedSections: N, setCollapsedSections: v }),
        D = i.useCallback(
            (e) => {
                let t = _[e];
                return { [nV.uQ]: e, className: null != t ? L(t.id) : void 0 };
            },
            [_, L],
        ),
        M = i.useMemo(() => _.map((e) => (j(e) ? 0 : e.isLoading ? nW.WZ.length : e.items.length)), [_, j]),
        U = i.useMemo(() => b.filter((e) => e.type === ed.dD.TRENDING_CATEGORY), [b]),
        V = U.length > 0,
        W = i.useCallback(
            (e, t) => {
                let n = _[e];
                if (null == n) return null;
                if (n.isLoading) return `${n.id}${n3}${t}`;
                let l = n.items[t];
                return null == l ? null : n4(n, l);
            },
            [_],
        ),
        F = i.useCallback(
            (e, t, n) => {
                let l = _[e];
                if (null == l) return 0;
                if (l.isLoading) return nW.WZ[t % nW.WZ.length];
                let i = l.items[t];
                return null == i || i.width <= 0 ? n : Math.round((n * i.height) / i.width);
            },
            [_],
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
        K = i.useMemo(() => new Map(_.map((e) => [e.id, (t, n, l) => B(e, t, n, l)])), [_, B]),
        G = i.useCallback(
            (e, t, n, i) => {
                let r = _[e];
                if (null == r) return null;
                if (r.isLoading) return (0, l.jsx)(nW.ow, { style: n }, i);
                let s = r.items[t];
                return null == s
                    ? null
                    : (0, l.jsx)(
                          nT.uG,
                          {
                              item: s,
                              index: t,
                              format: s.format,
                              src: s.src,
                              coords: n,
                              onClick: K.get(r.id),
                              onContextMenu: nW.TB,
                              renderExtras: nW.Sb,
                              focused: i === T,
                              imagePool: y,
                              videoPool: C,
                              "aria-label": (0, nT.$A)(s.src, t),
                          },
                          i,
                      );
            },
            [_, K, T, y, C],
        ),
        H = i.useMemo(
            () =>
                new Map(
                    _.map((e, t) => [
                        e.id,
                        (n) => {
                            let l = O(e.id, t);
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
            [_, O, S],
        ),
        z = i.useCallback(
            (e, t, n) => {
                let i = _[e];
                if (null == i) return null;
                let r = w(i.id);
                return (0, l.jsx)(
                    nM.A,
                    {
                        className: s()(nZ.wx, n$.ln),
                        style: t,
                        icon: i.icon,
                        isCollapsed: i.isCollapsible ? P(i.id) : void 0,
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
            [_, P, w, H],
        ),
        q = i.useCallback(() => nX, []),
        Q = i.useCallback(() => E.current?.getItemGrid() ?? [], []),
        $ = i.useRef(null),
        Z = i.useCallback(() => {
            let e = E.current?.getCoordsMap() ?? {};
            if ($.current?.source === e) return $.current.absolute;
            let t = {};
            return (
                _.forEach((n, l) => {
                    let i = e[`__section__${l}`]?.top ?? 0;
                    for (let [l, r] of Object.entries(e))
                        null != r && l.startsWith(`${n.id}:`) && !l.includes(n3) && (t[l] = { ...r, top: r.top + i });
                }),
                ($.current = { source: e, absolute: t }),
                t
            );
        }, [_]),
        X = i.useCallback(
            (e) => {
                let t = Z()[e];
                (null != t && E.current?.scrollIntoViewRect({ start: t.top - nX - 10, end: t.top + t.height + 10 }),
                    k(e));
            },
            [Z],
        ),
        Y = i.useCallback(
            (e, t) => {
                for (let n of _) {
                    let l = n.items.findIndex((t) => n4(n, t) === e);
                    if (-1 !== l) return void B(n, n.items[l], l, t);
                }
            },
            [_, B],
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
                          (0, l.jsx)(nM.A, {
                              className: s()(nZ.wx, nZ.Km),
                              icon: (0, l.jsx)(nP.ArrowSmallLeftIcon, { size: "xs", color: "currentColor" }),
                              "aria-label": `${ef.intl.string(ef.t["13/7kX"])}, ${f}`,
                              onClick: p,
                              children: f,
                          }),
                          g,
                      ],
                  })
                : (0, l.jsx)(nw.A, {
                      ref: A,
                      getItemGrid: Q,
                      getCoordsMap: Z,
                      onFocus: X,
                      onSelect: Y,
                      children: (0, l.jsx)(nD.A, {
                          desiredItemWidth: 200,
                          maxColumns: 8,
                          children: (e) =>
                              (0, l.jsx)(nL.f, {
                                  ref: E,
                                  className: nZ.p_,
                                  sections: M,
                                  columns: e,
                                  itemGutter: nW.j$,
                                  padding: V ? n5 : n8,
                                  getItemKey: W,
                                  getItemHeight: F,
                                  getSectionHeight: q,
                                  renderSection: z,
                                  getSectionProps: D,
                                  renderItem: G,
                                  chunkSize: 128,
                              }),
                      }),
                  }),
            V
                ? (0, l.jsx)("div", {
                      className: nZ.Ec,
                      "data-gif-category-strip": !0,
                      children: (0, l.jsx)(n7, {
                          children: U.map((e) =>
                              (0, l.jsx)(
                                  n9,
                                  { category: e, isSelected: e.name === f, imagePool: y, videoPool: C, onSelect: J },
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
        u = (0, n_.vm)();
    return (0, l.jsx)(tM.I, {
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
let li = (0, q.xI)(nN.A.space.PX_16),
    lr = { top: (0, q.xI)(nN.A.space.PX_40), right: li, bottom: n2, left: li };
function ls(e) {
    return e.stopPropagation();
}
let la = { kind: "front" },
    lo = { kind: "search" };
class lu extends i.PureComponent {
    state = { view: la };
    componentDidMount() {
        ((0, nj.X)({ trackOpened: !0 }),
            document.addEventListener("keydown", this.backToFrontPage),
            this.focusSearchBar(),
            "" !== this.props.query &&
                (nk.A.getResultQuery() === this.props.query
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
        return (0, l.jsx)(nT.Ay, {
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
        let { hideFavorites: e, favorites: t, searchConfig: n } = this.props,
            { view: i } = this.state;
        return "search" === i.kind
            ? (0, l.jsx)(n_.Ay, {
                  ref: this.props.searchResultsRef,
                  channel: this.props.channel,
                  pickerIntention: t7.EmojiIntention.CHAT,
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
            id: t4.ni,
            role: "tabpanel",
            "aria-labelledby": t4.g9,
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
        } = (0, d.cf)([nk.A], () => ({
            resultQuery: nk.A.getResultQuery(),
            resultItems: nk.A.getResultItems(),
            suggestions: nk.A.getSuggestions(),
        })),
        c = (0, B.RQ)((e) => e.searchQuery),
        h = (0, nv.IE)(),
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
    lg = n(837381),
    lx = n(775602),
    lS = n(531685),
    lE = n(400041),
    lA = n(950979),
    ly = n(672868);
let lC = "sticker-picker-category-",
    { itemIdForIndex: lI } = (0, es.J)(lC);
function lb(e) {
    return e?.type === Z.Z2.GUILD || e?.type === Z.Z2.EMPTY_GUILD_UPSELL;
}
function lN(e, t) {
    let n = e[t + 1];
    return null != n && lb(e[t]) && !lb(n);
}
function lv(e) {
    let { category: t, categoryIndex: n, categories: r, activeIndex: a, shouldAnimate: o, onClick: u } = e,
        c = (0, U.p)(),
        d = (0, B.RQ)((e) => "" !== e.searchQuery),
        h = (0, lg.rm)(lI(n)),
        f = a === n,
        m = !d && f,
        p = t.type === Z.Z2.GUILD || t.type === Z.Z2.EMPTY_GUILD_UPSELL ? eo.A.getGuild(t.id) : null,
        g = t.type === Z.Z2.PACK ? O.A.getStickerPack(t.id) : null,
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
                            return O.A.getStickerPack(e.id)?.name ?? "";
                        default:
                            return "";
                    }
                })(t),
                isSelected: m,
                isGlyph: x,
                className: s()({ [ly.U]: null != g }),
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
                        ? (0, l.jsx)(lE.A, {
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
        u = (0, d.bG)([lx.Ay], () => lx.Ay.useReducedMotion),
        c = (0, d.bG)([lS.A], () => lS.A.isFocused()),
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
            updateScrollState: A,
            getScrollOffsetForIndex: y,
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
                    lv,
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
        onScroll: A,
        renderCategoryListItem: C,
        rowCount: r.length,
        categories: r,
        categoryHeight: I,
        getScrollOffsetForIndex: y,
        navId: "sticker-picker-categories",
        itemIdPrefix: lC,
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
var lk = n(745421),
    l_ = n(415078),
    lj = n(814174),
    lR = n(37925),
    lO = n(109365),
    lP = n(814750),
    lL = n(510366),
    lw = n(903326);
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
            stickerPadding: A,
            stickerSize: y,
            ownedStickerPacks: C,
            enlargeOnInteraction: I = !1,
            channel: b,
            currentUser: N,
            checkSendability: v = !0,
            isSectionNitroLocked: T = !1,
        } = e,
        { location: k } = (0, U.p)(),
        _ = y + 2 * A,
        j = i.useMemo(
            () => ({
                gridColumnGap: c,
                gridTemplateColumns: `repeat(auto-fill, ${_}px)`,
                height: _,
                paddingRight: t ? void 0 : _,
            }),
            [t, c, _],
        ),
        R = i.useMemo(() => ({ width: y, height: y, padding: A }), [A, y]),
        [O, P] = (0, ts.A)(null, 300);
    return (0, l.jsx)("div", {
        className: lw.nM,
        style: j,
        ...u?.(x),
        children: E.map((e) => {
            let u = e.visibleRowIndex === d?.rowIndex && e.columnIndex === d?.columnIndex,
                c = e.type === Z.op.STICKER && I && u,
                E = (0, a.throttle)(() => {
                    h?.current === !0 || f?.current === !0 || (u && d?.source != null) || p?.(e);
                }, 250),
                { ref: A, tabIndex: _, onFocus: j, ...L } = o?.(e.columnIndex, x) ?? {};
            switch (e.type) {
                case Z.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...L,
                            children: (0, l.jsxs)(m.D, {
                                "aria-label": e.name,
                                className: s()(lw.wP, S, { [lw.Kj]: u }),
                                innerRef: A,
                                tabIndex: _,
                                onFocus: j ?? E,
                                onMouseMove: E,
                                onClick: function () {
                                    e.type === Z.op.CREATE_STICKER && nx(e.guild_id, k);
                                },
                                style: R,
                                children: [
                                    !I && (0, l.jsx)("div", { className: lw.fw }),
                                    (0, l.jsx)("div", {
                                        className: lw.P0,
                                        children: (0, l.jsx)(e4.PlusSmallIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: lw.Kk,
                                        }),
                                    }),
                                    (0, l.jsx)(eT.E, {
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
                    let a = (v ? (0, eM.W$)(e.sticker, N, b) : eM.Ux.SENDABLE) !== eM.Ux.SENDABLE && !T,
                        o = t && null != C && (0, eu.FD)(e.sticker) && !C.has(e.sticker.pack_id);
                    return (0, i.createElement)(
                        "div",
                        { ...L, key: e.sticker.id },
                        (0, l.jsxs)(m.D, {
                            className: s()(lw.yI, lL._, S, { [lw.PV]: u, [lw.TV]: O === e.sticker.id, [lP.O]: a }),
                            innerRef: A,
                            tabIndex: _,
                            onFocus: j ?? E,
                            onMouseMove: E,
                            onClick: function (t) {
                                if (h?.current === !0 || f?.current === !0) return;
                                let n = t.altKey;
                                (n && e.type === Z.op.STICKER && !(0, eu.o1)(e.sticker.id) && P(e.sticker.id),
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
                                        !I && (0, l.jsx)("div", { className: lw.fw }),
                                        (0, l.jsx)(ec.A, {
                                            className: s()(lw.SI, {
                                                [lw.ot]:
                                                    I && !u && null != d && -1 !== d.rowIndex && -1 !== d.columnIndex,
                                                [lw.Q$]: c,
                                            }),
                                            disableAnimation: !u && !r,
                                            enlargeOnInteraction: I,
                                            isInteracting: u,
                                            maskAsset: u,
                                            sticker: e.sticker,
                                            size: y,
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
var lM = n(703305),
    lU = n(217608);
let lV = (0, q.xI)(nN.A.space.PX_16),
    lW = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    lF = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    lB = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    lK = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    lG = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    lH = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    lz = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    lq = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    lQ = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    l$ = lz + 2 + lQ,
    lZ = lq + 2 + lQ,
    lX = [lB, lG, 72, 0],
    lY = [lK, lG, 72, 0],
    lJ = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    l0 = "sticker-search-nitro",
    l1 = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function l2(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: lU.yB,
        children: l1.map((e) =>
            (0, l.jsx)(
                m.D,
                {
                    className: lU.x_,
                    onClick: () => t(e),
                    children: (0, l.jsx)(eT.E, { variant: "body-sm/normal", color: "text-default", children: e }),
                },
                e,
            ),
        ),
    });
}
function l5(e, t) {
    return null != t && 0 !== t.sendableWithPremium.length && e === +(t.sendable.length > 0);
}
function l8(e, t) {
    return null != t && 0 === e && t.sendable.length > 0 && t.sendableWithPremium.length > 0;
}
let l3 = function (e) {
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
        A = i.useRef(null),
        [y, C] = F.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], w.x),
        { analyticsLocations: I } = (0, W.Ay)(V.A.STICKER_PICKER),
        b = (0, B.RQ)((e) => e.searchQuery),
        N = (0, d.bG)([O.A], () => O.A.getPremiumPacks()),
        v = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        T = eH.Ay.canUseCustomStickersEverywhere(v),
        {
            renderRow: k,
            renderSection: _,
            renderSectionFooter: j,
            sectionFooterHeight: R,
            renderSectionHeader: P,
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
                    stickersGrid: f,
                    stickersCategories: m,
                    filteredStickers: p,
                    ownedStickerPacks: g,
                    channel: x,
                    currentUser: S,
                    listRef: E,
                } = e,
                A = (0, U.p)(),
                { handleStickerInspect: y, handleSelect: C } = (function (e) {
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
                                (0, eM.W$)(a, l, n) !== eM.Ux.SENDABLE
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
                N = i.useCallback((e) => {
                    G.tP.updateSetting(Array.from(e));
                }, []),
                v = i.useCallback(
                    (e) => {
                        let t = f[e],
                            i = t?.[0]?.gridSectionIndex,
                            r = null != i && (l5(i, p) || (null == p && m[i]?.isNitroLocked === !0));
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
                                      onInspect: y,
                                      onSelect: C,
                                      rowIndex: e,
                                      stickerClassName: lU.yI,
                                      stickerDescriptors: t,
                                      stickerSize: n > lW ? lz : lq,
                                      stickerPadding: 1,
                                      preferAnimation: n <= lF,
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
                    [f, a, o, u, c, d, h, y, C, n, g, x, S, p, m],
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
                    toggleSection: _,
                    isHeaderCollapsed: j,
                    getSectionClassName: R,
                    getPreview: P,
                } = (0, nV.Ay)({ listRef: E, collapsedSections: t, setCollapsedSections: N }),
                L = i.useCallback(
                    (e, t) => {
                        let n = m[e],
                            i = l5(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && T(e));
                        if (null != p && !r) return t;
                        let o = i || (r && (0 === e || m[e - 1]?.isNitroLocked !== !0));
                        return (0, l.jsx)(
                            "div",
                            {
                                role: "rowgroup",
                                [nV.uQ]: e,
                                className: s()(n$.uW, null == n || null != p ? void 0 : R(n.id), {
                                    [lM.ES]: r,
                                    [lM.yW]: o,
                                    [lM.Mk]: a,
                                }),
                                children: t,
                            },
                            e,
                        );
                    },
                    [p, m, R, T],
                ),
                w = i.useCallback(
                    (e, t, n) => {
                        let l = e === l0 ? null : m[t],
                            i = _(e, t),
                            r = l?.type === Z.Z2.GUILD || l?.type === Z.Z2.EMPTY_GUILD_UPSELL ? l.id : null;
                        (0, nU.sj)({
                            location: A?.location,
                            tab: eh.kx.STICKER,
                            collapsed: !i,
                            section: null == l ? "nitro_locked" : (0, nU.V$)(l.type),
                            sectionIndex: t,
                            source: (0, nU.zs)(n),
                            guildId: r,
                            stickerPackId: l?.type === Z.Z2.PACK ? e : null,
                        });
                    },
                    [A, m, _],
                ),
                D = i.useCallback(
                    (e) => {
                        let n = m[e];
                        if (null != p) {
                            let { sendable: n, sendableWithPremium: i } = p;
                            if (0 === e && n.length > 0) return null;
                            if (l5(e, p))
                                return (0, l.jsx)(
                                    nM.A,
                                    {
                                        className: s()(n$.ln, lM.bV),
                                        "aria-label": ef.intl.string(ef.t.pAF6xE),
                                        icon: (0, l.jsx)(e_.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(l0),
                                        onClick: (t) => w(l0, e, t),
                                        children: ef.intl.string(ef.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: lU.yF, children: (0, l.jsx)(eW.c, {}) }) : null,
                                    (0, l.jsx)(
                                        nM.A,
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
                        let i = s()(n$.ln, lM.bV),
                            r = j(n.id),
                            a = P(n.id),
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
                                    nM.A,
                                    {
                                        className: i,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(ee.StarIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: r,
                                        collapsedPreview: o,
                                        isPreviewShown: a.isVisible,
                                        onClick: (t) => w(n.id, e, t),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case Z.Z2.RECENT:
                                return (0, l.jsx)(
                                    nM.A,
                                    {
                                        className: i,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(et.ClockIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: r,
                                        collapsedPreview: o,
                                        isPreviewShown: a.isVisible,
                                        onClick: (t) => w(n.id, e, t),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case Z.Z2.GUILD:
                            case Z.Z2.EMPTY_GUILD_UPSELL: {
                                let t = eo.A.getGuild(n.id);
                                if (null == t) return null;
                                return (0, l.jsx)(
                                    nM.A,
                                    {
                                        className: i,
                                        "aria-label": ef.intl.formatToPlainString(ef.t["7lLCjZ"], {
                                            categoryName: t.name,
                                        }),
                                        icon: (0, l.jsx)(lE.A, {
                                            guild: t,
                                            size: lV,
                                            shouldAnimate: !1,
                                            className: n$.I4,
                                        }),
                                        isCollapsed: r,
                                        collapsedPreview: o,
                                        isPreviewShown: a.isVisible,
                                        onClick: (n) => w(t.id, e, n),
                                        children: t.name,
                                    },
                                    `h${t.id}`,
                                );
                            }
                            case Z.Z2.PACK: {
                                let t = O.A.getStickerPack(n.id);
                                if (null == t) return null;
                                return (0, l.jsx)(
                                    nM.A,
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
                                        onClick: (n) => w(t.id, e, n),
                                        children: t.name,
                                    },
                                    `h${t.id}`,
                                );
                            }
                        }
                    },
                    [t, p, m, j, P, w],
                ),
                M = i.useCallback(
                    (e) => {
                        if (null != p) {
                            let { sendable: t, sendableWithPremium: n } = p;
                            return 0 === e && t.length > 0
                                ? 0
                                : l5(e, p)
                                  ? 40
                                  : 40 + (t.length > 0 && n.length > 0 ? lH : 0);
                        }
                        return 40;
                    },
                    [p],
                );
            return {
                renderRow: v,
                renderSection: L,
                renderSectionHeader: D,
                sectionHeaderHeight: M,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return l5(e, p)
                                ? (0, l.jsx)(lR.v, {}, "nitro-end-divider")
                                : l8(e, p)
                                  ? (0, l.jsx)(lR.p, {}, "nitro-start-divider")
                                  : null;
                        let n = m[e],
                            i = t.has(n.id),
                            r =
                                n.type !== Z.Z2.EMPTY_GUILD_UPSELL || i
                                    ? null
                                    : (0, l.jsx)(
                                          e1,
                                          {
                                              className: lU.Ij,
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
                                ? (s = (0, l.jsx)(lR.p, {}, "nitro-start-divider"))
                                : T(e) && (s = (0, l.jsx)(lR.v, {}, "nitro-end-divider")),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [m, t, p, x, I, k, T],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return l5(e, p) ? 33 : 41 * !!l8(e, p);
                        let n = m[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== Z.Z2.EMPTY_GUILD_UPSELL || l || (i += lJ),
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
            listRef: A,
        }),
        { onScroll: D, upsell: M } = e3({
            canUseStickersEverywhere: T,
            listRef: A,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: L,
            sectionFooterHeight: R,
            className: lM.Kv,
        });
    i.useEffect(() => {
        D(A.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [D, m]);
    let z = (0, K.Fk)({
            activeCategoryIndex: y,
            isScrolling: E,
            listRef: A,
            onActiveCategoryIndexChange: F.bM.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: b,
        }),
        q = i.useCallback(
            (e) => {
                (z(e), D(e));
            },
            [z, D],
        );
    return (
        (0, K.FV)({ searchQuery: b, activeCategoryIndex: y, listRef: A }),
        i.useImperativeHandle(
            S,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.scrollTo(...t);
                },
                scrollToSync: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.scrollToSync(...t);
                },
                getRowDescriptors: () => A.current?.getRowDescriptors() ?? [],
                getSectionDescriptors: () => A.current?.getSectionDescriptors() ?? [],
                scrollToSectionTop: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.scrollToSectionTop(...t);
                },
                scrollRowIntoView: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.scrollRowIntoView(...t);
                },
                getScrollerNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.getScrollerNode(...t);
                },
                scrollIntoViewNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.scrollIntoViewNode(...t);
                },
                getListDimensions: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return A.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                },
            }),
            [],
        ),
        (0, l.jsx)(W.f5, {
            value: I,
            children: (0, l.jsx)("div", {
                className: lU.iE,
                children: (0, l.jsxs)("div", {
                    className: lU.AD,
                    children: [
                        null != r && 0 === r.sendable.length && 0 === r.sendableWithPremium.length
                            ? (0, l.jsx)(eF.A, {
                                  message: ef.intl.string(ef.t["zc+LQd"]),
                                  className: lU.BZ,
                                  suggestions: (0, l.jsx)(l2, { onSuggestionClick: (e) => (0, B.Ri)(e, !0) }),
                              })
                            : (0, l.jsx)(eB.A, {
                                  role: "none presentation",
                                  listPadding: null != r ? lY : lX,
                                  onScroll: q,
                                  renderRow: k,
                                  renderSection: _,
                                  renderSectionHeader: P,
                                  renderSectionFooter: j,
                                  rowCount: f,
                                  rowCountBySection: m,
                                  rowHeight: n > lW ? l$ : lZ,
                                  sectionHeaderHeight: L,
                                  sectionFooterHeight: R,
                                  stickyHeaders: !0,
                                  ref: A,
                              }),
                        (0, l.jsx)(lj.A, { children: M }),
                    ],
                }),
            }),
        })
    );
};
function l6(e) {
    let { isShowingSearchResults: t, ...n } = e,
        i = (0, n_.vm)();
    return (0, l.jsx)(tV, { ...n, activeDescendant: t ? i : void 0 });
}
var l4 = n(627167);
let l7 = { getId: (e) => e.id, getName: (e) => e.name, getUsageKey: (e) => e.id },
    l9 = new Set([Z.Z2.GUILD, Z.Z2.PACK, Z.Z2.FAVORITE, Z.Z2.RECENT]);
var ie = n(671644);
let it = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    il = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    ii = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    ir = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    is = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    ia = (0, q.xI)(D.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    io = is + 2,
    iu = ia + 2,
    ic = L()($.Qz, 200),
    id = L()($.HA, 200);
function ih(e) {
    let {
            containerWidth: t,
            channel: n,
            onSelectSticker: r,
            closePopout: s,
            searchConfig: a,
            defaultSearchPlaceholder: o,
            ref: u,
        } = e,
        { location: c } = (0, U.p)(),
        { analyticsLocations: h } = (0, W.Ay)(V.A.STICKER_PICKER),
        f = i.useRef(null),
        m = i.useRef(null),
        p = i.useRef(null),
        g = (0, Q.P)((e) => e.showPremiumUpsell),
        [x, S] = (0, B.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], w.x),
        E = i.useRef(x),
        A = (0, R.pD)(n),
        y = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        C = eV(A, y, n),
        I = (0, d.bG)([t2.Ay], () => t2.Ay.emojiPickerSortOrder),
        b = (0, d.bG)([lh.A], () => ((0, lp.P5)(I) ? lh.A.stickerFrecencyWithoutFetchingLatest.usageHistory : lp.Bi)),
        N = i.useMemo(
            () =>
                I === l4.h.DEFAULT
                    ? C
                    : C.map((e) => {
                          var t;
                          return l9.has(e.type) ? { ...e, stickers: ((t = e.stickers), (0, lp.Ez)(t, I, b, l7)) } : e;
                      }),
            [C, I, b],
        ),
        v = null != a,
        T = v && "" !== x,
        k = 0 === N.filter((e) => e.type !== Z.Z2.EMPTY_GUILD_UPSELL).length,
        _ = (0, K.oV)({
            gridWrapperRef: f,
            containerWidth: t,
            showingEmptyState: k || T,
            listPaddingLeft: 12,
            listScrollbarWidth: 8,
        }),
        j = G.tP.useSetting(),
        P = i.useMemo(() => new Set(j), [j]),
        L = i.useMemo(() => (0, tW.y)(v ? "" : x, y, n), [v, x, y, n]),
        D = i.useRef(null),
        M = i.useCallback(() => p.current?.focus(), []);
    (0, lm.A)(T, M);
    let z = (0, R.Gc)(),
        q = (0, R.UT)(),
        X = (0, d.cf)([O.A], () => O.A.getAllGuildStickers()),
        { sendable: Y = [], sendableWithPremium: ee = [] } = L ?? {},
        et = Y.length + ee.length,
        en = i.useCallback(
            (e) => {
                ("" === x ? (0, $.ry)(e) : (0, $.nQ)(e, x, et), r(e.sticker, Z.D6.STICKER_PICKER));
            },
            [r, x, et],
        ),
        el = null != _ && _ > it,
        {
            rowCount: ei,
            rowCountBySection: er,
            stickersGrid: es,
            gutterWidth: ea,
            columnCounts: eo,
        } = (0, R._c)({
            filteredStickers: L,
            stickersCategories: N,
            collapsedStickersCategories: P,
            collapsePremiumSearchSection: P.has(l0),
            listWidth: _,
            listPaddingRight: il,
            stickerNodeMargin: el ? ii : ir,
            stickerNodeWidth: el ? io : iu,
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
                            (0, td.F)({ descriptor: e, currentUser: y, channel: n, onSelect: en });
                    }
                },
                [c, y, n, en],
            ),
            store: F.bM,
            setInspectedStickerPosition: F.bM.setInspectedExpressionPosition,
            gridNavigatorId: eO.lq,
        });
    function em(e) {
        let l = n.getGuildId(),
            i = [];
        null !== l && (i = O.A.getStickersByGuildId(l) ?? []);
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
                extraProperties: { ...e, num_sections_collapsed: P.size },
            }));
    }
    return (
        i.useEffect(
            () => () => {
                (F.bM.resetStoreState(), (0, Q.U)(!1));
            },
            [],
        ),
        i.useImperativeHandle(u, () => ({ onPickerOpen: em })),
        i.useEffect(() => {
            ("" === E.current && "" !== x && (0, $.Fg)(), (E.current = x));
        }, [x]),
        i.useEffect(() => {
            v || (0 === et ? ic(x) : id(x, et, S));
        }, [v, x, et, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsxs)(W.f5, {
            value: h,
            children: [
                (0, l.jsx)("div", {
                    className: ie.wx,
                    children: (0, l.jsx)(l6, {
                        ref: p,
                        onKeyDown: (e) => {
                            T ? D.current?.handleKeyDown(e) : eh(e);
                        },
                        stickersListRef: m,
                        channel: n,
                        defaultSearchPlaceholder: o,
                        isShowingSearchResults: T,
                    }),
                }),
                T && null != a
                    ? (0, l.jsx)(n_.Ay, {
                          ref: D,
                          channel: n,
                          pickerIntention: t7.EmojiIntention.CHAT,
                          config: a,
                          primaryType: "sticker",
                          analyticsLocation: c,
                          closePopout: s,
                      })
                    : k
                      ? (0, l.jsx)(eD, { className: ie.p$ })
                      : (0, l.jsxs)(l.Fragment, {
                            children: [
                                (0, l.jsx)("div", {
                                    ref: f,
                                    className: ie.AD,
                                    id: eO.lq,
                                    onMouseLeave: () => (0, lf.Uf)(F.bM),
                                    onMouseMove: (e) => (0, lf.Hn)(F.bM, e),
                                    ...ed,
                                    children:
                                        null != _
                                            ? (0, l.jsx)(l3, {
                                                  ref: m,
                                                  collapsedStickersCategories: P,
                                                  filteredStickers: L,
                                                  getStickerItemProps: eu,
                                                  getStickerRowProps: ec,
                                                  gridWidth: _,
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
                                (0, l.jsx)(lT, { className: ie.jv, stickersListRef: m, stickersCategories: N }),
                                (0, l.jsx)(lk.A, { className: ie.qV, stickersGrid: es, channel: n, currentUser: y }),
                            ],
                        }),
                g && !T && (0, l.jsx)(tF.A, { onUpsellClicked: s }),
            ],
        })
    );
}
let im = function (e) {
    let { ref: t, ...n } = e;
    return (
        (0, R.XQ)(),
        (0, l.jsx)("div", {
            className: ie.iE,
            id: eO.GX,
            "aria-labelledby": eO.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(M.y, { className: ie.Mz }) : (0, l.jsx)(ih, { ...n, ref: t }),
        })
    );
};
function ip(e) {
    let t = e?.nextElementSibling;
    return (0, c.vq)(t, HTMLElement) ? t : null;
}
var ig = n(223705);
let ix = i.memo(function (e) {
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
                (A.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_TAB_CLICKED, {
                    tab: n,
                    badged: !1,
                    from_tab: i,
                    num_tabs_visible: r,
                }),
                    (0, B.U)(n));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(ig.Mf, { [ig.yR]: t }),
            children: (0, l.jsx)(eT.E, {
                variant: t ? "body-md/semibold" : "body-md/medium",
                color: "none",
                className: ig.Gn,
                children: u,
            }),
        });
    }),
    iS = i.memo(function (e) {
        let t,
            n,
            r,
            a,
            m,
            {
                returnRef: C,
                positionTargetRef: v,
                hideGifFavorites: j,
                onSelectGIF: P,
                onSelectEmoji: L,
                onSelectSticker: w,
                onSelectSound: D,
                channel: M,
                type: V,
                position: W,
                align: F,
                positionLayerClassName: K,
                closeOnModalOuterClick: G = !1,
                parentModalKey: H,
            } = e,
            z = i.useRef(null),
            q = i.useRef(!1),
            Q = i.useRef(null),
            $ = i.useRef(null),
            [Z, X] = i.useState(null),
            { renderWindow: Y, windowDispatch: J } = i.useContext(k.Ay),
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
                                (A.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_RESIZED, {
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
            })({ containerRef: z, positionTargetRef: v, renderWindow: Y, tab: ee }),
            ei = (0, R.ZO)(M),
            er = (0, d.bG)([O.A], () => !O.A.hasLoadedStickerPacks),
            es = (0, _.t)({ location: "expression_picker" }),
            ea = (0, b.H)("expression_picker");
        i.useEffect(() => {
            ea && (0, N.Fp)();
        }, [ea]);
        let eo = (0, B.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            eu = (0, d.bG)([t5.A], () => t5.A.isOpen()),
            ec = null != H,
            em = (0, f.LA)(H ?? ""),
            ep = V.gifs?.allowSending && !u.Fr && null != P,
            eg = V.stickers?.allowSending && null != w,
            ex = !V.expressionPicker?.onlyEmojis && (ep || eg),
            eS = V.expressionPicker?.emojiIntention ?? t7.EmojiIntention.CHAT,
            eE = ea && (0, I.z)(eS),
            eA = eE && eo,
            ey = (0, B.RQ)((e) => "" !== e.searchQuery);
        (0, t3.Ib)({ tab: ee, hasSearchQuery: ey, location: t3.nZ });
        let eC = (0, nl.T)("expression_picker"),
            eI = eC && !0 === ex && ey && !eA && ee !== eh.kx.SOUNDBOARD,
            eb =
                ((t = (0, d.bG)([lx.Ay], () => lx.Ay.useReducedMotion, [])),
                (n = i.useRef(null)),
                (r = i.useRef(null)),
                (a = i.useRef(null)),
                (m = i.useCallback((e) => {
                    ((n.current = e), (r.current = ip(e)?.offsetTop ?? null));
                }, [])),
                i.useLayoutEffect(() => {
                    let e = ip(n.current),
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
                            delay: 50 * !!eI,
                            fill: "backwards",
                        })));
                }, [eI, t]),
                i.useEffect(
                    () => () => {
                        a.current?.cancel();
                    },
                    [],
                ),
                m),
            eN = null != M.guild_id && eS !== t7.EmojiIntention.NO_CUSTOM_EMOJI,
            ev =
                ee === eh.kx.EMOJI
                    ? { type: "emoji", showSortOptions: (0, nb.M)(eS, M.guild_id) }
                    : ee === eh.kx.STICKER && eg
                      ? { type: "sticker" }
                      : null,
            eT = i.useCallback(
                (e) => {
                    if ((!ec && (0, f.ue)()) || (ec && !(em && G)) || eu || e.defaultPrevented) return;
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
                [G, em, ec, eu],
            ),
            ek = i.useCallback(() => {
                (0, B.v8)();
            }, []),
            e_ = i.useCallback(() => {
                (0, B.v8)(void 0, void 0, "escape");
            }, []),
            ej = i.useMemo(() => (!0 === eg && null != w ? { onSelect: w } : null), [eg, w]),
            eR = i.useMemo(() => (!0 === ep && null != P ? { onSelect: P } : null), [ep, P]),
            eP = i.useMemo(() => ({ onSelect: L }), [L]),
            eL = i.useMemo(
                () => (eC && ex ? { emoji: eP, stickers: ej, gifs: eR, isTabScoped: !1 } : void 0),
                [eC, ex, eP, ej, eR],
            ),
            ew = i.useMemo(
                () => eL ?? (ex ? { emoji: eP, stickers: null, gifs: null, isTabScoped: !0 } : void 0),
                [eL, ex, eP],
            ),
            eD = i.useMemo(() => eL ?? { emoji: null, stickers: ej, gifs: null, isTabScoped: !0 }, [eL, ej]),
            eM = i.useMemo(() => eL ?? { emoji: null, stickers: null, gifs: eR, isTabScoped: !0 }, [eL, eR]),
            eU = null != eL ? ef.intl.string(nS.default["5x+7Jv"]) : void 0;
        (i.useLayoutEffect(() => {
            function e() {
                ee === eh.kx.GIF && (0, B.v8)();
            }
            return (
                Y.addEventListener("mousedown", eT),
                Y.addEventListener("contextmenu", eT),
                J.subscribe(ed.jej.POPOUT_CLOSE, e_),
                t8._.subscribe(ed.jej.CLOSE_GIF_PICKER, e),
                () => {
                    (Y.removeEventListener("mousedown", eT),
                        Y.removeEventListener("contextmenu", eT),
                        J.unsubscribe(ed.jej.POPOUT_CLOSE, e_),
                        t8._.unsubscribe(ed.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [ee, e_, eT, Y, J]),
            (0, p.tj)(z, { returnRef: C }));
        let [eV, eW] = (0, y.kn)(es ? [h.M.SOUNDMOJI_BADGE] : []),
            [eF, eB] = i.useState(!1);
        (i.useEffect(() => {
            ee === eh.kx.SOUNDBOARD && eB(!0);
        }, [ee]),
            i.useEffect(
                () => () => {
                    eF && eW(t6.i.TAKE_ACTION);
                },
                [eF, eW],
            ),
            i.useEffect(
                () => (
                    (0, B.Ri)(""),
                    () => {
                        ((0, B.Ri)(""), nr.Se(), (0, nj.i)());
                    }
                ),
                [],
            ),
            i.useEffect(() => {
                ((!ec && (0, f.ue)()) || (ec && !em)) && (0, B.v8)(void 0, void 0, "modal");
            }, [em, ec]));
        let eK = V.soundmoji?.allowSending === !0 && null != D,
            eG = ex ? 1 + +!!eg + +!!ep + (es && eK ? 1 : 0) : 1,
            eH = (0, B.RQ)((e) => e.activeViewType?.analyticsName),
            ez = (0, d.bG)([t2.Ay], () => t2.Ay.emojiPickerSortOrder),
            eq = i.useMemo(
                () => ({ height: et, max_height: en, sort_order: ez, num_tabs_visible: eG, entrypoint: eH }),
                [et, en, ez, eG, eH],
            );
        i.useEffect(() => {
            null != $.current &&
                !q.current &&
                (ee === eh.kx.EMOJI
                    ? Q?.current?.onPickerOpen != null && (Q?.current?.onPickerOpen(eq), (q.current = !0))
                    : ee === eh.kx.STICKER
                      ? Q?.current?.onPickerOpen == null || er || (Q?.current?.onPickerOpen(eq), (q.current = !0))
                      : (A.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_OPENED, {
                            width: $.current.offsetWidth,
                            tab: ee,
                            badged: !1,
                            ...eq,
                        }),
                        (q.current = !0)));
        });
        let eQ = i.useCallback(
                (e, t) => {
                    ((0, t3.Kh)(), D?.(e, "soundboard_picker", t));
                },
                [D],
            ),
            e$ = null != K ? K : "left" === F ? ig.sj : ig.Jg,
            eZ = ep
                ? (0, l.jsx)(ix, {
                      id: t4.g9,
                      "aria-controls": t4.ni,
                      "aria-selected": ee === eh.kx.GIF,
                      isActive: ee === eh.kx.GIF,
                      viewType: eh.kx.GIF,
                      activeViewType: ee,
                      numTabsVisible: eG,
                      children: ef.intl.string(ef.t["6gUTsS"]),
                  })
                : null,
            eX = eg
                ? (0, l.jsx)(ix, {
                      id: eO.LD,
                      "aria-controls": eO.GX,
                      "aria-selected": ee === eh.kx.STICKER,
                      isActive: ee === eh.kx.STICKER,
                      autoFocus: !ei,
                      viewType: eh.kx.STICKER,
                      activeViewType: ee,
                      numTabsVisible: eG,
                      children: ef.intl.string(ef.t.nf1s3u),
                  })
                : null,
            eY = (0, l.jsx)(ix, {
                id: t4.k1,
                "aria-controls": t4.Do,
                "aria-selected": ee === eh.kx.EMOJI,
                isActive: ee === eh.kx.EMOJI,
                viewType: eh.kx.EMOJI,
                activeViewType: ee,
                numTabsVisible: eG,
                children: ef.intl.string(ef.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ed.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(T.nE, {
                className: s()(ig.T8, e$),
                targetRef: v,
                position: W,
                align: F,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(ig.V6, { [ig.D0]: !ex, [ig.zw]: "left" === F }),
                        ref: z,
                        style: { height: et },
                        role: "dialog",
                        "aria-label": ef.intl.string(ef.t.Utlwvi),
                        children: t
                            ? (0, l.jsx)("div", {
                                  className: ig.jP,
                                  style: { [F]: 0 },
                                  ref: $,
                                  children: (0, l.jsxs)("div", {
                                      ref: X,
                                      className: s()(ig.FG, { [ig.Tm]: eI }),
                                      children: [
                                          (0, l.jsx)("div", {
                                              className: ig.iT,
                                              onMouseDown: el,
                                              children: (0, l.jsx)("div", { className: ig.Di, "aria-hidden": !0 }),
                                          }),
                                          ex
                                              ? (0, l.jsxs)("nav", {
                                                    className: ig.C$,
                                                    ref: eb,
                                                    children: [
                                                        (0, l.jsxs)("div", {
                                                            className: ig.CT,
                                                            role: "tablist",
                                                            "aria-label": ef.intl.string(ef.t["2j4Vgd"]),
                                                            children: [
                                                                eY,
                                                                eX,
                                                                eZ,
                                                                es &&
                                                                    eK &&
                                                                    (0, l.jsx)(ix, {
                                                                        id: t4.N6,
                                                                        "aria-controls": t4.AA,
                                                                        "aria-selected": ee === eh.kx.SOUNDBOARD,
                                                                        isActive: ee === eh.kx.SOUNDBOARD,
                                                                        viewType: eh.kx.SOUNDBOARD,
                                                                        activeViewType: ee,
                                                                        numTabsVisible: eG,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: ig.sd,
                                                                            children: [
                                                                                ef.intl.string(nS.default.BYt55g),
                                                                                null != eV &&
                                                                                    (0, l.jsx)(g.E, {
                                                                                        type: "new",
                                                                                        variant: "primary",
                                                                                    }),
                                                                            ],
                                                                        }),
                                                                    }),
                                                            ],
                                                        }),
                                                        eN || null != ev
                                                            ? (0, l.jsxs)("div", {
                                                                  className: ig.hE,
                                                                  children: [
                                                                      null != ev
                                                                          ? (0, l.jsx)(nC.A, { options: ev })
                                                                          : null,
                                                                      eN
                                                                          ? (0, l.jsx)(ny, {
                                                                                channel: M,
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
                                              ? (0, l.jsx)(im, {
                                                    isLoading: er,
                                                    channel: M,
                                                    containerWidth: 544,
                                                    onSelectSticker: w,
                                                    closePopout: ek,
                                                    searchConfig: eD,
                                                    defaultSearchPlaceholder: eU,
                                                    ref: (e) => {
                                                        Q.current = e;
                                                    },
                                                })
                                              : null,
                                          ee === eh.kx.GIF && ep
                                              ? (0, l.jsx)(lc, {
                                                    onSelectGIF: P,
                                                    hideFavorites: j,
                                                    channel: M,
                                                    searchConfig: eM,
                                                    defaultSearchPlaceholder: eU ?? (0, ns.w)(),
                                                    closePopout: ek,
                                                })
                                              : null,
                                          ee === eh.kx.EMOJI || V.expressionPicker?.onlyEmojis === !0
                                              ? (0, l.jsx)(nI.A, {
                                                    hasTabWrapper: !0,
                                                    upsellContainer: Z,
                                                    persistSearch: !0,
                                                    channel: M,
                                                    containerWidth: 544,
                                                    pickerIntention: eS,
                                                    showAddEmojiButton: !ex && eN,
                                                    showOptionsButton: !ex,
                                                    closePopout: ek,
                                                    onSelectEmoji: L,
                                                    ref: (e) => {
                                                        Q.current = e;
                                                    },
                                                    isViewingEmojiPacks: eA,
                                                    onViewEmojiPacksChange: eE ? B.ke : void 0,
                                                    searchConfig: ew,
                                                    defaultSearchPlaceholder: eU,
                                                })
                                              : null,
                                          ee === eh.kx.SOUNDBOARD
                                              ? (0, l.jsx)(ld.A, {
                                                    guildId: M.guild_id,
                                                    channel: M,
                                                    containerWidth: 544,
                                                    onClose: ek,
                                                    onSelect: eQ,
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
function iE(e) {
    return (0, nl.G)("expression_picker") ? (0, l.jsx)(iS, { ...e }) : (0, l.jsx)(nn, { ...e });
}
