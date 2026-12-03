n.d(t, { A: () => iS });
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
    F = n(688810),
    W = n(850992),
    G = n(151271),
    B = n(887695),
    K = n(253932),
    H = n(287809),
    z = n(129230),
    q = n(240248),
    Q = n(410558),
    $ = n(891090),
    Z = n(832628),
    Y = n(788413),
    X = n(60587);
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
                a(e, t, X.t.GRID_NAVIGATOR_EVENT);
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
                        l !== X.t.GRID_NAVIGATOR_EVENT && h({ type: Y.n.SET_FOCUSED_POSITION, x: t, y: n });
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
    em = n(792996),
    ef = n(161975);
let ep = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_CATEGORY_LIST_PADDING),
    eg = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_SIZE),
    ex = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_MARGIN),
    eS = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_CATEGORY_UNICODE_ICON_SIZE),
    eE = (0, q.xI)(L.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_SIZE),
    ey = (0, q.xI)(L.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_MARGIN_VERTICAL),
    eC = [ep, ep, ep, ep],
    eA = (eg + ex) * 2 + ep,
    eI = eE + 2 * ey;
function eb(e) {
    let { ariaLabel: t, children: n, className: r, isSelected: s, onClick: a } = e,
        o = i.useRef(null),
        { isHoveringOrFocusing: u } = (0, ei.A)(o);
    return (0, l.jsxs)(f.D, {
        innerRef: o,
        "aria-label": t,
        className: r,
        onClick: a,
        children: [
            (0, l.jsx)("div", {
                className: ef.a$,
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
        u = W.bM.useStore((e) => e.activeCategoryIndex),
        {
            firstStandardStickerCategoryIndex: c,
            firstStandardStickerCategoryOffsetTop: d,
            guildCategoryCount: h,
            hasFirstPartyStickerPacks: m,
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
                c = (0, G.RQ)((e) => "" !== e.searchQuery),
                d = i.useCallback(
                    (e, r, a) => {
                        let o,
                            d = n[0]?.type === Z.Z2.FAVORITE,
                            h = +!!d,
                            m = n[h]?.type === Z.Z2.RECENT,
                            f = n.length;
                        if (0 === r && d) {
                            let e = !c && 0 === t;
                            return (0, l.jsx)(
                                "div",
                                {
                                    role: "listitem",
                                    "aria-setsize": f,
                                    "aria-posinset": r,
                                    children: (0, l.jsx)(eb, {
                                        ariaLabel: em.intl.string(em.t.y3LQCG),
                                        className: s()(ef._0, ef.dC, { [ef.k1]: e, [ef.ls]: !m }),
                                        isSelected: e,
                                        onClick: a,
                                        children: (0, l.jsx)(ee.StarIcon, {
                                            size: "custom",
                                            color: "currentColor",
                                            className: ef.AB,
                                            height: eS,
                                            width: eS,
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
                                    children: (0, l.jsx)(eb, {
                                        ariaLabel: em.intl.string(em.t.RxAmVC),
                                        className: s()(ef._0, ef.dC, ef.ls, { [ef.k1]: e }),
                                        isSelected: e,
                                        onClick: a,
                                        children: (0, l.jsx)(et.ClockIcon, {
                                            size: "custom",
                                            color: "currentColor",
                                            className: ef.AB,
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
                            C = "",
                            A = null;
                        if (x.type === Z.Z2.GUILD || x.type === Z.Z2.EMPTY_GUILD_UPSELL) {
                            let e = eo.A.getGuild(x.id);
                            null != e &&
                                ((o = e.id),
                                (C = e.name),
                                (A = (0, l.jsx)(er.A, { guild: e, isSelected: p, isLocked: !0 === x.isNitroLocked })));
                        } else if (y) {
                            let e = w.A.getStickerPack(x.id);
                            null != e &&
                                ((C = e.name),
                                (A = (0, l.jsx)(ec.A, {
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
                                        text: C,
                                        children: (0, l.jsx)("div", {
                                            role: "listitem",
                                            "aria-setsize": f,
                                            "aria-posinset": r,
                                            children: (0, l.jsx)(eb, {
                                                ariaLabel: C,
                                                className: s()(ef._0, { [ef.ND]: y, [ef.Ms]: g && y }),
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
                                                children: A,
                                            }),
                                        }),
                                    }),
                                    E ? (0, l.jsx)("hr", { className: ef.ny }, "separator") : null,
                                ],
                            },
                            x.id,
                        );
                    },
                    [t, u, c, n],
                ),
                h = i.useCallback((e, t) => (t ? eA : 0), []);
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
        className: ef.jv,
        categoryListRef: r,
        expressionsListRef: t,
        store: W.bM,
        listPadding: eC,
        onScroll: x,
        renderCategoryListItem: p,
        rowCount: n.length,
        categories: n,
        categoryHeight: g,
        children: (e) =>
            m &&
            a &&
            (0, l.jsx)(f.D, {
                className: s()(ef.Fe, { [ef.Q6]: !a }),
                onClick: () => S(e),
                children: (0, l.jsx)(el.StickerIcon, { size: "md", color: "currentColor" }),
            }),
    });
};
var eN = n(534514),
    ek = n(834730),
    eT = n(821609),
    ej = n(403581),
    e_ = n(694080),
    eR = n(82498),
    ew = n(823894),
    eO = n(682901),
    eP = n(768857);
function eM() {
    (z.default.track(ed.HAw.PREMIUM_PROMOTION_OPENED, { location_section: ed.JJy.EMPTY_STICKER_PICKER_UPSELL }),
        (0, Q.U)(!0));
}
function eL(e) {
    let { className: t } = e;
    (0, R.XQ)();
    let { analyticsLocations: n } = (0, F.Ay)(V.A.EMPTY_STATE),
        r = (0, d.yK)([w.A], () => ew.vX.map((e) => w.A.getStickerById(e)));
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
            className: s()(eP.p$, t),
            children: [
                (0, l.jsx)(eN.D, {
                    className: eP.wx,
                    variant: "heading-xl/semibold",
                    children: em.intl.string(em.t.HEm04J),
                }),
                (0, l.jsx)(ek.E, {
                    className: eP.VA,
                    color: "text-default",
                    variant: "body-md/normal",
                    children: em.intl.string(em.t.FnNud4),
                }),
                (0, l.jsx)("div", {
                    className: eP.l1,
                    children: r
                        .filter((e) => null != e)
                        .map((e) => (0, l.jsx)(ec.A, { sticker: e, className: eP.yI, size: 80 }, e?.id)),
                }),
                (0, l.jsx)(eT.$, {
                    variant: "expressive",
                    icon: ej.NitroWheelIcon,
                    text: em.intl.string(em.t["8Sh5fg"]),
                    onClick: eM,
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
var eF = n(404778),
    eW = n(537652),
    eG = n(962125),
    eB = n(286509),
    eK = n(414872),
    eH = n(463057),
    ez = n(631576),
    eq = n(369163),
    eQ = n(123292),
    e$ = n(631305),
    eZ = n(727419),
    eY = n(931991),
    eX = n(473145),
    eJ = n(598933),
    e0 = n(136123);
let e1 = function (e) {
    let { className: t, guildId: n, channel: r, shouldTrackUpsellViewed: a, setTrackedUpsellViewed: o } = e,
        { location: u } = (0, U.p)(),
        { analyticsLocations: c } = (0, F.Ay)(),
        h = (0, d.bG)([eo.A], () => eo.A.getGuild(n)),
        { canManageAllExpressions: m } = (0, eY.nr)(h),
        f = null != h && 0 === (0, eX.aG)(h.premiumTier) && !h.features.has(ed.GuildFeatures.MORE_STICKERS);
    return (i.useEffect(() => {
        m &&
            f &&
            a &&
            ((0, y.zV)(ed.HAw.PREMIUM_GUILD_UPSELL_VIEWED, {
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
                  className: s()(e0.UX, t),
                  onKeyDown: (e) => e.stopPropagation(),
                  children: [
                      (0, l.jsx)(eq.BoostTier2SimpleIcon, { size: "md", color: "currentColor", className: e0.Kk }),
                      (0, l.jsx)(ek.E, {
                          color: "interactive-text-default",
                          className: e0.rf,
                          variant: "body-sm/normal",
                          children: em.intl.format(em.t.AXWla1, { count: (0, eX.aG)(ed.TVA.TIER_1) }),
                      }),
                      (0, l.jsx)(eQ.Q, {
                          variant: "primary",
                          text: em.intl.string(em.t["Gb+BJD"]),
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
                          children: em.intl.string(em.t.S83wgh),
                      }),
                      (0, l.jsx)(eQ.Q, {
                          variant: "primary",
                          text: em.intl.string(em.t.bwNjug),
                          onClick: function () {
                              ((0, G.v8)(), eZ.A.open(n, ed.BEX.STICKERS, u));
                          },
                      }),
                  ],
              })
        : null;
};
var e2 = n(240864),
    e5 = n(89366),
    e3 = n(202639);
function e6(e) {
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
        { analyticsLocations: h } = (0, F.Ay)(V.A.STICKER_PICKER),
        [m, f] = i.useState(!1),
        p = i.useMemo(() => s.map((e) => ({ isNitroLocked: !0 === e.isNitroLocked })), [s]),
        g = i.useCallback(
            (e) => {
                e8({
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
    let S = em.intl.format(em.t.eontIh, {
            nitroTierName: (0, eH.Dd)(eO.PremiumTypes.TIER_2),
            onClick: () => {
                (z.default.track(ed.HAw.PREMIUM_PROMOTION_OPENED, {
                    location_section: ed.JJy.STICKER_PICKER_FLOATING_UPSELL,
                }),
                    (0, Q.U)(!0));
            },
        }),
        E = (0, eH.LE)((0, e5.qD)(), eO.pe.TIER_2) ?? em.intl.string(em.t.BmJkbd);
    return {
        onScroll: g,
        upsell: (0, l.jsx)(e3.d, {
            className: c,
            showUpsell: x,
            text: S,
            button: E,
            buttonAnalyticsObject: { section: ed.JJy.STICKER_PICKER_FLOATING_UPSELL },
        }),
    };
}
let e8 = (0, a.throttle)(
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
    e4 = n(371680),
    e9 = n(683522);
let te = (0, q.xI)(L.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_PRIMARY_DIMENSIONS),
    tt = (0, q.xI)(L.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_SECONDARY_DIMENSIONS),
    tn = i.memo(function (e) {
        let { stickersGrid: t } = e,
            n = W.bM.useStore((e) => e.inspectedExpressionPosition),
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
                        ((t = em.intl.format(em.t.cZOkbs, { source: i.name })), (n = (0, l.jsx)(er.A, { guild: i })));
                } else if ((0, eu.FD)(e)) {
                    let i = w.A.getStickerPack(e.pack_id);
                    null != i &&
                        ((t = em.intl.format(em.t.cZOkbs, { source: i.name })),
                        (n = (0, l.jsx)(ec.A, { size: tt, sticker: (0, eu.Id)(i), disableAnimation: !0 })));
                }
                return { title: t, graphic: n };
            })(r),
            o =
                (0, eu.FD)(r) || (0, eu.Xw)(r)
                    ? (0, l.jsx)(ec.A, { isInteracting: !0, size: te, sticker: r, disableAnimation: !0 })
                    : (0, l.jsx)("div", {
                          className: e9.P,
                          children: (0, l.jsx)(e7.PlusSmallIcon, {
                              size: "md",
                              color: "currentColor",
                              className: e9.K,
                          }),
                      });
        return (0, l.jsx)(e4.A, {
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
        [O, P] = (0, ts.A)(null, 300);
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
                { ref: C, tabIndex: _, onFocus: R, ...M } = o?.(e.columnIndex, S) ?? {};
            switch (e.type) {
                case Z.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...M,
                            children: (0, l.jsxs)(f.D, {
                                "aria-label": e.name,
                                className: s()(tu.wP, E, { [tu.Kj]: u }),
                                innerRef: C,
                                tabIndex: _,
                                onFocus: R ?? y,
                                onMouseMove: y,
                                onClick: function () {
                                    e.type === Z.op.CREATE_STICKER &&
                                        (z.default.track(ed.HAw.OPEN_MODAL, {
                                            type: ed.JJy.CREATE_STICKER_MODAL,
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
                                        children: em.intl.string(em.t["+nEuqr"]),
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
                        { ...M, key: e.sticker.id },
                        (0, l.jsxs)(f.D, {
                            className: s()(tu.yI, E, { [tu.PV]: u, [tu.TV]: O === e.sticker.id }),
                            innerRef: C,
                            tabIndex: _,
                            onFocus: R ?? y,
                            onMouseMove: y,
                            onClick: function (t) {
                                if (h?.current === !0 || p?.current === !0) return;
                                let n = t.altKey;
                                (n && e.type === Z.op.STICKER && !(0, eu.o1)(e.sticker.id) && P(e.sticker.id),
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
                            style: w,
                            "data-type": X.g.STICKER,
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
                                            size: A,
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
let tm = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tf = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    tp = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    tg = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    tx = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tS = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_BOTTOM),
    tE = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    ty = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    tC = (0, q.xI)(L.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    tA = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    tI = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    tb = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    tv = tA + 2 + tb,
    tN = tI + 2 + tb,
    tk = [tp, tx, tS, tE],
    tT = [tg, tx, tS, tE],
    tj = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    t_ = "sticker-search-nitro",
    tR = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function tw(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: th.yB,
        children: tR.map((e) =>
            (0, l.jsx)(
                f.D,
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
function tP(e, t) {
    return null != t && 0 === e && t.sendable.length > 0 && t.sendableWithPremium.length > 0;
}
let tM = function (e) {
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
        [C, A] = W.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], M.x),
        { analyticsLocations: I } = (0, F.Ay)(V.A.STICKER_PICKER),
        b = (0, G.RQ)((e) => e.searchQuery),
        v = (0, d.bG)([w.A], () => w.A.getPremiumPacks()),
        N = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        k = eH.Ay.canUseCustomStickersEverywhere(N),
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
                            (W.bM.setActiveCategoryIndex(l),
                                W.bM.setInspectedExpressionPosition(n, t, X.t.MOUSE_EVENT),
                                e.type === Z.op.STICKER && W.bM.setSearchPlaceholder(e.sticker.name));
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
                        let t = m[e],
                            i = t?.[0]?.gridSectionIndex,
                            r = null != i && (tO(i, p) || (null == p && f[i]?.isNitroLocked === !0));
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
                                      onInspect: C,
                                      onSelect: A,
                                      rowIndex: e,
                                      stickerClassName: th.yI,
                                      stickerDescriptors: t,
                                      stickerSize: n > tm ? tA : tI,
                                      stickerPadding: 1,
                                      preferAnimation: n <= tf,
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
                    [p, f, k],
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
                        let n = f[e];
                        if (null != p) {
                            let { sendable: n, sendableWithPremium: i } = p;
                            if (0 === e && n.length > 0) return null;
                            if (tO(e, p)) {
                                let n = E === e;
                                return (0, l.jsx)(
                                    eB.A,
                                    {
                                        className: s()(th.jH, th.M0, { [th.RA]: !n, [th.sp]: n }),
                                        "aria-label": em.intl.string(em.t.pAF6xE),
                                        icon: (0, l.jsx)(ej.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(t_),
                                        onClick: () => _(t_, { isStickerPack: !1 }),
                                        children: em.intl.string(em.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            }
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: th.yF, children: (0, l.jsx)(eF.c, {}) }) : null,
                                    (0, l.jsx)(
                                        eB.A,
                                        {
                                            className: th.jH,
                                            "aria-label": em.intl.string(em.t.wbfJFh),
                                            children: em.intl.string(em.t["05Z/0l"]),
                                        },
                                        "stickers-you-might-like-header",
                                    ),
                                ],
                            });
                        }
                        let i = f[e]?.isNitroLocked === !0,
                            r = s()(th.jH, th.M0, { [th.RA]: i && E !== e, [th.sp]: i && E === e });
                        switch (n.type) {
                            case Z.Z2.FAVORITE:
                                return (0, l.jsx)(
                                    eB.A,
                                    {
                                        className: r,
                                        "aria-label": em.intl.formatToPlainString(em.t["7lLCjZ"], {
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
                                    eB.A,
                                    {
                                        className: r,
                                        "aria-label": em.intl.formatToPlainString(em.t["7lLCjZ"], {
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
                                    eB.A,
                                    {
                                        className: r,
                                        "aria-label": em.intl.formatToPlainString(em.t["7lLCjZ"], {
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
                                let e = w.A.getStickerPack(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    eB.A,
                                    {
                                        className: r,
                                        "aria-label": em.intl.formatToPlainString(em.t["7lLCjZ"], {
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
                    [E, t, p, f, _],
                ),
                O = i.useCallback(
                    (e) => {
                        if (null != p) {
                            let { sendable: t, sendableWithPremium: n } = p;
                            return 0 === e && t.length > 0
                                ? 0
                                : tO(e, p)
                                  ? tC + 16
                                  : tC + (t.length > 0 && n.length > 0 ? ty : 0);
                        }
                        return tC + 16 * (f[e]?.isNitroLocked === !0);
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
                            return tO(e, p)
                                ? (0, l.jsx)("div", { className: th.pQ })
                                : tP(e, p)
                                  ? (0, l.jsx)(eK.A, { className: th.$2 })
                                  : null;
                        let n = f[e],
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
                    [f, t, p, x, I, T, k],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return tO(e, p) ? 33 : 41 * !!tP(e, p);
                        let n = f[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== Z.Z2.EMPTY_GUILD_UPSELL || l || (i += tj),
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
        { onScroll: q, upsell: Q } = e6({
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
    let Y = (0, B.Fk)({
            activeCategoryIndex: C,
            isScrolling: E,
            listRef: y,
            onActiveCategoryIndexChange: W.bM.setActiveCategoryIndex,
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
    }, [J, r, f]);
    let en = i.useCallback(
        (e) => {
            (Y(e), J(e), q(e));
        },
        [Y, q, J],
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
        (0, l.jsx)(F.f5, {
            value: I,
            children: (0, l.jsxs)("div", {
                className: th.iE,
                children: [
                    (0, l.jsxs)("div", {
                        className: th.AD,
                        children: [
                            null != r && 0 === r.sendable.length && 0 === r.sendableWithPremium.length
                                ? (0, l.jsx)(eW.A, {
                                      message: em.intl.string(em.t["zc+LQd"]),
                                      className: th.__invalid_noSearchResultsContainer,
                                      suggestions: (0, l.jsx)(tw, { onSuggestionClick: (e) => (0, G.Ri)(e, !0) }),
                                  })
                                : (0, l.jsx)(eG.A, {
                                      role: "none presentation",
                                      listPadding: null != r ? tT : tk,
                                      onScroll: en,
                                      renderRow: _,
                                      renderSection: R,
                                      renderSectionHeader: L,
                                      renderSectionFooter: O,
                                      rowCount: m,
                                      rowCountBySection: f,
                                      rowHeight: n > tm ? tv : tN,
                                      sectionHeaderHeight: D,
                                      sectionFooterHeight: P,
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
var tL = n(602034),
    tD = n(683438),
    tU = n(909802);
let tV = function (e) {
    let { onKeyDown: t, stickersListRef: n, channel: r, defaultSearchPlaceholder: s, ref: a } = e,
        o = (0, R.ZO)(r),
        u = i.useRef(null),
        { searchQuery: c, isSearchSuggestion: d } = (0, G.RQ)(
            (e) => ({ searchQuery: e.searchQuery, isSearchSuggestion: e.isSearchSuggestion }),
            M.x,
        ),
        h = W.bM.useStore((e) => e.searchPlaceholder),
        [m, f] = W.bM.useStore((e) => [e.inspectedExpressionPosition, e.hasInteracted], M.x),
        p = i.useCallback(
            (e) => {
                (W.bM.setActiveCategoryIndex("" === e ? 0 : -1),
                    W.bM.setInspectedExpressionPosition(0, 0),
                    W.bM.setSearchPlaceholder(null),
                    (0, G.Ri)(e),
                    n.current?.scrollTo(0));
            },
            [n],
        ),
        g = i.useCallback(() => {
            p("");
        }, [p]);
    return (
        i.useImperativeHandle(a, () => ({ focus: () => u.current?.focus() })),
        i.useLayoutEffect(() => {
            d && u.current?.focus();
        }, [d]),
        (0, l.jsx)("div", {
            className: tU.i,
            children: (0, l.jsx)(tD.I, {
                autoFocus: o,
                disabled: !o,
                query: c,
                ref: u,
                placeholder: h ?? (o ? (s ?? em.intl.string(em.t.dt5h1C)) : em.intl.string(em.t["Pck/4U"])),
                onClear: g,
                onKeyDown: t,
                onChange: p,
                inputProps: {
                    "aria-haspopup": "grid",
                    "aria-controls": ew.lq,
                    "aria-expanded": !0,
                    ...(f ? { "aria-activedescendant": (0, tL.Aq)(ew.lq, m.columnIndex, m.rowIndex) } : void 0),
                },
            }),
        })
    );
};
var tF = n(633014),
    tW = n(984539),
    tG = n(970099);
let tB = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tK = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    tH = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tz = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    tq = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    tQ = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    t$ = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    tZ = tQ + 2,
    tY = t$ + 2,
    tX = P()($.Qz, 200),
    tJ = P()($.HA, 200);
function t0(e) {
    let { containerWidth: t, channel: r, onSelectSticker: s, closePopout: a, ref: o } = e,
        { location: u } = (0, U.p)(),
        { analyticsLocations: c } = (0, F.Ay)(V.A.STICKER_PICKER),
        h = i.useRef(null),
        f = i.useRef(null),
        p = i.useRef(null),
        g = (0, Q.P)((e) => e.showPremiumUpsell),
        [x, S] = (0, G.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], M.x),
        E = i.useRef("");
    i.useImperativeHandle(o, () => ({ onPickerOpen: eo }));
    let y = (0, R.pD)(r),
        C = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        A = eV(y, C, r),
        I = 0 === A.filter((e) => e.type !== Z.Z2.EMPTY_GUILD_UPSELL).length,
        b = (0, B.oV)({
            gridWrapperRef: h,
            containerWidth: t,
            showingEmptyState: I,
            listPaddingLeft: tK,
            listScrollbarWidth: 8,
        }),
        v = K.tP.useSetting(),
        N = i.useMemo(() => new Set(v), [v]),
        k = i.useMemo(() => (0, tF.y)(x, C, r), [x, C, r]),
        T = (0, R.Gc)(),
        j = (0, R.UT)(),
        _ = (0, d.cf)([w.A], () => w.A.getAllGuildStickers()),
        { sendable: O = [], sendableWithPremium: P = [] } = k ?? {},
        L = O.length + P.length,
        D = i.useCallback(
            (e) => {
                ("" === x ? (0, $.ry)(e) : (0, $.nQ)(e, x, L), s(e.sticker, Z.D6.STICKER_PICKER));
            },
            [s, x, L],
        ),
        q = null != b && b > tB,
        {
            rowCount: Y,
            rowCountBySection: X,
            stickersGrid: ee,
            gutterWidth: et,
            columnCounts: en,
        } = (0, R._c)({
            filteredStickers: k,
            stickersCategories: A,
            collapsedStickersCategories: N,
            collapsePremiumSearchSection: N.has(t_),
            listWidth: b,
            listPaddingRight: tH,
            stickerNodeMargin: q ? tz : tq,
            stickerNodeWidth: q ? tZ : tY,
        }),
        {
            getItemProps: el,
            getRowProps: ei,
            gridContainerProps: er,
            handleGridContainerKeyDown: es,
            isUsingKeyboardNavigation: ea,
        } = J({
            columnCounts: en,
            stickersListRef: f,
            stickersGrid: ee,
            onGridItemSelect: i.useCallback(
                (e, t) => {
                    let { location: i } = t;
                    switch (e.type) {
                        case Z.op.CREATE_STICKER:
                            (z.default.track(ed.HAw.OPEN_MODAL, { type: ed.JJy.CREATE_STICKER_MODAL, location: u }),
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
                        case Z.op.STICKER:
                            if (null == e.sticker) break;
                            (0, td.F)({ descriptor: e, currentUser: C, channel: r, onSelect: D });
                    }
                },
                [u, C, r, D],
            ),
            store: W.bM,
            setInspectedStickerPosition: W.bM.setInspectedExpressionPosition,
            gridNavigatorId: ew.lq,
        });
    function eo() {
        let e = r.getGuildId(),
            n = [];
        null !== e && (n = w.A.getStickersByGuildId(e) ?? []);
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
                (W.bM.resetStoreState(), (0, Q.U)(!1));
            },
            [],
        ),
        i.useEffect(() => {
            ("" === E.current && "" !== x && (0, $.Fg)(), (E.current = x));
        }, [x]),
        i.useEffect(() => {
            0 === L ? tX(x) : tJ(x, L, S);
        }, [x, L, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsxs)(F.f5, {
            value: c,
            children: [
                (0, l.jsx)("div", {
                    className: tG.wx,
                    children: (0, l.jsx)(tV, { ref: p, onKeyDown: es, stickersListRef: f, channel: r }),
                }),
                I
                    ? (0, l.jsx)(eL, { className: tG.p$ })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)("div", {
                                  ref: h,
                                  className: tG.AD,
                                  id: ew.lq,
                                  ...er,
                                  children:
                                      null != b
                                          ? (0, l.jsx)(tM, {
                                                ref: f,
                                                collapsedStickersCategories: N,
                                                filteredStickers: k,
                                                getStickerItemProps: el,
                                                getStickerRowProps: ei,
                                                gridWidth: b,
                                                gutterWidth: et,
                                                isUsingKeyboardNavigation: ea,
                                                onSelectSticker: D,
                                                rowCount: Y,
                                                rowCountBySection: X,
                                                stickersCategories: A,
                                                stickersGrid: ee,
                                                channel: r,
                                            })
                                          : null,
                              }),
                              (0, l.jsx)(ev, { stickersListRef: f, stickersCategories: A }),
                          ],
                      }),
                g && (0, l.jsx)(tW.A, { onUpsellClicked: a }),
            ],
        })
    );
}
let t1 = function (e) {
    let { ref: t, ...n } = e;
    return (
        (0, R.XQ)(),
        (0, l.jsx)("div", {
            className: tG.iE,
            id: ew.GX,
            "aria-labelledby": ew.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(D.y, { className: tG.Mz }) : (0, l.jsx)(t0, { ...n, ref: t }),
        })
    );
};
var t2 = n(964404),
    t5 = n(712687),
    t3 = n(188567),
    t6 = n(49999),
    t8 = n(732139),
    t7 = n(307731),
    t4 = n(818625);
let t9 = 498 + t8.as.MEDIUM,
    ne = i.memo(function (e) {
        let { isActive: t, className: n, viewType: i, autoFocus: r = !1, "aria-controls": a, ...o } = e;
        return (0, l.jsx)(f.D, {
            role: "tab",
            autoFocus: r,
            "aria-controls": t ? a : void 0,
            ...o,
            onClick: () => {
                (y.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: i, badged: !1 }), (0, G.U)(i));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(n, t4.oi, t4.pc, { [t4.Mv]: t }),
        });
    }),
    nt = i.memo(function (e) {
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
                closeOnModalOuterClick: F = !1,
                parentModalKey: W,
            } = e,
            B = i.useRef(null),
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
                    m = i.useCallback(
                        (e) => {
                            let t = e >= s ? eh.wp.MAX : e <= 498 ? eh.wp.MIN : e;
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
            el = (0, d.bG)([t5.A], () => t5.A.isOpen()),
            ei = null != W,
            er = (0, m.LA)(W ?? ""),
            es = L.gifs?.allowSending && !u.Fr && null != a,
            ea = L.stickers?.allowSending && null != O,
            eo = !L.expressionPicker?.onlyEmojis && (es || ea),
            eu = L.expressionPicker?.emojiIntention ?? t7.EmojiIntention.CHAT,
            ec = et && (0, I.z)(eu),
            ef = ec && en,
            ep = eo && !ef,
            eg = i.useCallback(
                (e) => {
                    if ((!ei && (0, m.ue)()) || (ei && !(er && F)) || el || e.defaultPrevented) return;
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
                        (0, G.v8)());
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && t3._.dispatchToLastSubscribed(ed.jej.TEXTAREA_FOCUS);
                },
                [F, er, ei, el],
            ),
            ex = i.useCallback(() => {
                (0, G.v8)();
            }, []);
        (i.useLayoutEffect(() => {
            function e() {
                $ === eh.kx.GIF && (0, G.v8)();
            }
            return (
                Y.addEventListener("mousedown", eg),
                Y.addEventListener("contextmenu", eg),
                X.subscribe(ed.jej.POPOUT_CLOSE, ex),
                t3._.subscribe(ed.jej.CLOSE_GIF_PICKER, e),
                () => {
                    (Y.removeEventListener("mousedown", eg),
                        Y.removeEventListener("contextmenu", eg),
                        X.unsubscribe(ed.jej.POPOUT_CLOSE, ex),
                        t3._.unsubscribe(ed.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [$, ex, eg, Y, X]),
            (0, p.tj)(B, { returnRef: t }));
        let [eS, eE] = (0, C.kn)(ee ? [h.M.SOUNDMOJI_BADGE] : []),
            [ey, eC] = i.useState(!1);
        (i.useEffect(() => {
            $ === eh.kx.SOUNDBOARD && eC(!0);
        }, [$]),
            i.useEffect(
                () => () => {
                    ey && eE(t6.i.TAKE_ACTION);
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
                    ($ === eh.kx.EMOJI
                        ? H?.current?.onPickerOpen != null && (H?.current?.onPickerOpen(), (K.current = !0))
                        : $ === eh.kx.STICKER
                          ? H?.current?.onPickerOpen == null || J || (H?.current?.onPickerOpen(), (K.current = !0))
                          : (y.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_OPENED, {
                                width: z.current.offsetWidth,
                                tab: $,
                                badged: !1,
                            }),
                            (K.current = !0)));
            }));
        let eA = i.useCallback((e, t) => P?.(e, "soundboard_picker", t), [P]),
            eI = L.soundmoji?.allowSending === !0 && null != P,
            eb = "left" === U ? "right" : "left",
            ev = null != V ? V : "left" === U ? t4.sj : t4.Jg,
            eN = es
                ? (0, l.jsx)(ne, {
                      id: t8.g9,
                      "aria-controls": t8.ni,
                      "aria-selected": $ === eh.kx.GIF,
                      isActive: $ === eh.kx.GIF,
                      viewType: eh.kx.GIF,
                      children: em.intl.string(em.t["6gUTsS"]),
                  })
                : null,
            ek = ea
                ? (0, l.jsx)(ne, {
                      id: ew.LD,
                      "aria-controls": ew.GX,
                      "aria-selected": $ === eh.kx.STICKER,
                      isActive: $ === eh.kx.STICKER,
                      autoFocus: !Z,
                      viewType: eh.kx.STICKER,
                      children: (0, l.jsx)("div", { className: t4.dG, children: em.intl.string(em.t.nf1s3u) }),
                  })
                : null,
            eT = (0, l.jsx)(ne, {
                id: t8.k1,
                "aria-controls": t8.Do,
                "aria-selected": $ === eh.kx.EMOJI,
                isActive: $ === eh.kx.EMOJI,
                viewType: eh.kx.EMOJI,
                children: em.intl.string(em.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ed.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(k.nE, {
                className: s()(t4.T8, ev),
                targetRef: n,
                position: D,
                align: U,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(t4.V6, { [t4.D0]: !eo }),
                        ref: B,
                        role: "dialog",
                        "aria-label": em.intl.string(em.t.Utlwvi),
                        children: t
                            ? (0, l.jsxs)("div", {
                                  className: t4.jP,
                                  style: { width: null == q ? void 0 : q, [U]: 0 },
                                  ref: z,
                                  children: [
                                      (0, l.jsx)("div", { className: t4.Di, onMouseDown: Q, style: { [eb]: -2 } }),
                                      (0, l.jsxs)("div", {
                                          className: s()(t4.FG, { [t4.$D]: ef }),
                                          children: [
                                              ep
                                                  ? (0, l.jsx)("nav", {
                                                        className: t4.C$,
                                                        children: (0, l.jsxs)("div", {
                                                            className: t4.CT,
                                                            role: "tablist",
                                                            "aria-label": em.intl.string(em.t["2j4Vgd"]),
                                                            children: [
                                                                eN,
                                                                ek,
                                                                eT,
                                                                ee &&
                                                                    eI &&
                                                                    (0, l.jsx)(ne, {
                                                                        id: t8.N6,
                                                                        "aria-controls": t8.AA,
                                                                        "aria-selected": $ === eh.kx.SOUNDBOARD,
                                                                        isActive: $ === eh.kx.SOUNDBOARD,
                                                                        viewType: eh.kx.SOUNDBOARD,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: t4.sd,
                                                                            children: [
                                                                                em.intl.string(em.t.EHlAMc),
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
                                              $ === eh.kx.STICKER && ea
                                                  ? (0, l.jsx)(t1, {
                                                        isLoading: J,
                                                        channel: M,
                                                        containerWidth: q,
                                                        onSelectSticker: O,
                                                        closePopout: ex,
                                                        ref: (e) => {
                                                            H.current = e;
                                                        },
                                                    })
                                                  : null,
                                              $ === eh.kx.GIF && es
                                                  ? (0, l.jsx)(N.A, {
                                                        onSelectGIF: a,
                                                        hideFavorites: r,
                                                        persistSearch: !0,
                                                    })
                                                  : null,
                                              $ === eh.kx.EMOJI || L.expressionPicker?.onlyEmojis === !0
                                                  ? (0, l.jsx)(A.default, {
                                                        hasTabWrapper: !0,
                                                        persistSearch: !0,
                                                        channel: M,
                                                        containerWidth: q,
                                                        emojiSize: null != q && q < t9 ? t8.as.MEDIUM : t8.as.LARGE,
                                                        pickerIntention: eu,
                                                        showAddEmojiButton: null == M || null != M.guild_id,
                                                        closePopout: ex,
                                                        onSelectEmoji: f,
                                                        ref: (e) => {
                                                            H.current = e;
                                                        },
                                                        isViewingEmojiPacks: ef,
                                                        onViewEmojiPacksChange: ec ? G.ke : void 0,
                                                    })
                                                  : null,
                                              $ === eh.kx.SOUNDBOARD
                                                  ? (0, l.jsx)("div", {
                                                        className: t4.z,
                                                        children: (0, l.jsx)(_.A, {
                                                            guildId: M.guild_id,
                                                            channel: M,
                                                            containerWidth: q,
                                                            onClose: ex,
                                                            onSelect: eA,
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
var nn = n(830314),
    nl = n(623646),
    ni = n(265872),
    nr = n(165862),
    ns = n(477782),
    na = n(460905),
    no = n(408278),
    nu = n(663341),
    nc = n(121681),
    nd = n(492494),
    nh = n(576705),
    nm = n(802455);
function nf(e, t) {
    (z.default.track(ed.HAw.OPEN_MODAL, { type: ed.JJy.CREATE_STICKER_MODAL, location: t }),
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
var np = n(522174);
function ng(e) {
    let { channel: t, guildId: n, closePopout: r } = e,
        s = i.useRef(null),
        { location: a } = (0, U.p)(),
        { openFilePicker: o, loading: u, isOverlay: c, fileInput: h } = (0, nm.a)({ channel: t, closePopout: r }),
        m = (0, d.bG)([eo.A, nc.Ay], () =>
            (function (e, t, n) {
                let l = t.getGuild(e);
                if (null == l) return !0;
                let i = n.getGuildEmoji(e).filter((t) => !t.managed && !(0, nd.Eg)(t, e)),
                    r = i.filter((e) => e.animated).length,
                    s = (0, eX.sN)(l);
                return i.length - r < s || r < s;
            })(n, eo.A, nc.Ay),
        ),
        f = (0, d.bG)([eo.A, w.A], () => {
            var e, t;
            let l;
            return (
                (e = eo.A),
                (t = w.A),
                null == (l = e.getGuild(n)) || t.getStickersByGuildId(n).length < (0, eX.aG)(l.premiumTier, l)
            );
        }),
        p = em.intl.string(np.default.PwbnCt);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ni.Y, {
                targetElementRef: s,
                position: "bottom",
                align: "right",
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (0, l.jsx)(nr.W, {
                        navId: "expression-picker-add",
                        onClose: t,
                        onSelect: void 0,
                        "aria-label": em.intl.string(em.t.OYkgVk),
                        children: (0, l.jsxs)(ns.rX, {
                            children: [
                                (0, l.jsx)(ns.Dr, {
                                    id: "add-emoji",
                                    label: em.intl.string(em.t.iMJO37),
                                    iconLeft: na.ReactionIcon,
                                    leadingAccessory: { type: "icon", icon: na.ReactionIcon },
                                    subtext: c ? em.intl.string(em.t.RMbedC) : m ? void 0 : p,
                                    disabled: u || c || !m,
                                    action: () => {
                                        (t(), o());
                                    },
                                }),
                                (0, l.jsx)(ns.Dr, {
                                    id: "add-sticker",
                                    label: em.intl.string(em.t["+nEuqr"]),
                                    iconLeft: el.StickerIcon,
                                    leadingAccessory: { type: "icon", icon: el.StickerIcon },
                                    subtext: f ? void 0 : p,
                                    disabled: !f,
                                    action: () => {
                                        (t(), nf(n, a));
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
                        children: (0, l.jsx)(en.m, {
                            text: em.intl.string(em.t.OYkgVk),
                            shouldShow: !n,
                            ariaHidden: !0,
                            children: (0, l.jsx)(no.K, {
                                ...e,
                                icon: nu.PlusLargeIcon,
                                variant: "icon-only",
                                size: "sm",
                                "aria-label": em.intl.string(em.t.OYkgVk),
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
function nx(e) {
    let { channel: t, canAddStickers: n, closePopout: i } = e,
        r = t.guild_id,
        s = (0, d.bG)([eo.A, nh.A], () => n && null != r && (0, eY.ie)(eo.A.getGuild(r), nh.A).canCreateExpressions);
    return null != r && s
        ? (0, l.jsx)(ng, { channel: t, guildId: r, closePopout: i })
        : (0, l.jsx)(nm.A, { channel: t, closePopout: i });
}
var nS = n(728655),
    nE = n(74291),
    ny = n(580055),
    nC = n(646514),
    nA = n(477155),
    nI = n(497685),
    nb = n(996566),
    nv = n(336807),
    nN = n(884037),
    nk = n(821102);
n(321073);
var nT = n(803805),
    nj = n(516521),
    n_ = n(555704),
    nR = n(297778),
    nw = n(25277),
    nO = n(607470),
    nP = n(327143),
    nM = n(439401),
    nL = n(957565),
    nD = n(415078),
    nU = n(546117),
    nV = n(620632),
    nF = n(773669);
let nW = { status: "loading" },
    nG = { status: "failed" },
    nB = null,
    nK = null;
function nH(e) {
    return e.replace(/^https?:/, "");
}
function nz(e) {
    return null == nB || nB.locale !== e || (null != nB.expiresAt && nB.expiresAt <= Date.now()) ? null : nB.state;
}
var nq = n(358726),
    nQ = n(801601);
let n$ = (0, q.xI)(nC.A.space.PX_40),
    nZ = (0, q.xI)(nC.A.space.PX_8),
    nY = (0, q.xI)(nC.A.space.PX_16),
    nX = (0, q.xI)(nC.A.space.PX_8),
    nJ = (0, q.xI)(nC.A.space.PX_8),
    n0 = (0, q.xI)(nC.A.space.PX_64),
    n1 = n0 + 2 * (nJ + 1) + 2 * nX,
    n2 = { top: 0, bottom: n1, left: nY, right: nY },
    n5 = { ...n2, bottom: nX },
    n3 = [133, 100, 56, 100, 120, 80, 100, 60, 133, 100, 90, 110],
    n6 = ":skeleton:",
    n8 = "gif-favorites";
function n7(e, t) {
    return `${e.id}:${t.id ?? t.url}`;
}
function n4(e, t) {
    nL.p5 &&
        (0, tr.L3)(e, async () => {
            let { default: e } = await n.e(22282).then(n.bind(n, 400017));
            return (n) => (0, l.jsx)(e, { ...n, link: t.url });
        });
}
function n9(e) {
    return (0, l.jsx)(nM.A, { className: nQ.uJ, ...e });
}
function le(e) {
    let { item: t } = e;
    return t.format === nT.TL.VIDEO && null == t.gifSrc
        ? (0, l.jsx)(nO.A, { className: nq.kH, src: t.src, muted: !0, playsInline: !0, preload: "metadata" })
        : (0, l.jsx)("img", { className: nq.kH, src: t.gifSrc ?? t.src, alt: "" });
}
function lt(e) {
    let { items: t } = e;
    return (0, l.jsx)(nD.A, {
        items: t.slice(0, 3).map((e) => (0, l.jsx)(le, { item: e }, e.id ?? e.url)),
        totalCount: t.length,
        framed: !0,
    });
}
function ln(e) {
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
            className: s()(nq.BA, { [nq.tS]: r.start, [nq.Yp]: r.end }),
            onWheel: c,
            children: (0, l.jsx)(nj.zC, {
                ref: n,
                orientation: "horizontal",
                className: nq.Te,
                onScroll: u,
                children: t,
            }),
        })
    );
}
let ll = i.memo(function (e) {
    let { category: t, isSelected: n, imagePool: r, videoPool: a, onSelect: o } = e,
        u = i.useCallback(() => o(t.name), [o, t.name]),
        c = i.useCallback(
            () =>
                (0, l.jsx)("div", {
                    className: nq.Jm,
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
        className: s()(nq.z9, { [nq.Q3]: n }),
        children: (0, l.jsx)(nN.uG, {
            item: t,
            index: 0,
            format: t.format,
            src: t.src,
            coords: { position: "absolute", top: 0, left: 0, width: 112, height: n0 },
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
function li(e) {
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
        { imagePool: S, videoPool: E } = (0, nN.d5)(),
        y = (function () {
            let e = (0, d.bG)([nF.default], () => nF.default.locale),
                [t, n] = i.useState(() => new Map());
            return (
                i.useEffect(() => {
                    if (null != nz(e)) return;
                    let t = !0;
                    return (
                        !(async function () {
                            let l = await (async function (e) {
                                (null == nK || nK.locale !== e) &&
                                    (nK = {
                                        locale: e,
                                        promise: (async function (e) {
                                            let t = Date.now(),
                                                n = nk.A.getSelectedFormatType();
                                            (0, nI.Qh)(ed.dD.TRENDING_GIFS);
                                            try {
                                                let { body: l } = await nV.Bo.get({
                                                        url: ed.Rsh.GIFS_TRENDING_GIFS,
                                                        query: { media_format: nk.A.getSelectedFormat(), locale: e },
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
                                                            src: nH(i),
                                                            gifSrc: nH(r),
                                                            url: s,
                                                            id: a,
                                                            format: n,
                                                        };
                                                    });
                                                return (
                                                    (0, nI.H9)(i, ed.dD.TRENDING_GIFS, { startTime: t, limit: null }),
                                                    { status: "loaded", items: i }
                                                );
                                            } catch {
                                                return nG;
                                            }
                                        })(e),
                                    });
                                let t = nK;
                                try {
                                    let n = await t.promise;
                                    return (
                                        (nB = {
                                            locale: e,
                                            state: n,
                                            expiresAt: "failed" === n.status ? Date.now() + 3e4 : null,
                                        }),
                                        n
                                    );
                                } finally {
                                    nK === t && (nK = null);
                                }
                            })(e);
                            t && n((t) => new Map(t).set(e, l));
                        })(),
                        () => {
                            t = !1;
                        }
                    );
                }, [e]),
                nz(e) ?? t.get(e) ?? nW
            );
        })(),
        C = (0, d.bG)([nk.A], () => nk.A.getTrendingCategories());
    i.useEffect(() => {
        0 === C.length && (0, nI.k8)();
    }, [C.length]);
    let { collapsedSections: A, toggleSection: I } =
        ((n = (0, d.bG)([t2.Ay], () => t2.Ay.gifPickerCollapsedSections)),
        (r = i.useCallback(
            (e) => {
                let t = n.includes(e) ? n.filter((t) => t !== e) : [...n, e];
                x.Ay.updatedUnsyncedSettings({ gifPickerCollapsedSections: t });
            },
            [n],
        )),
        { collapsedSections: n, toggleSection: r });
    ((t = !o && !A.includes(n8)),
        (a = i.useRef(!1)),
        i.useEffect(() => {
            !a.current &&
                t &&
                0 !== u.length &&
                ((a.current = !0), (0, nI.Qh)(ed.dD.FAVORITES), (0, nI.H9)(u, ed.dD.FAVORITES, { limit: null }));
        }, [u, t]));
    let [b, v] = i.useState(null),
        N = i.useMemo(() => {
            let e = [];
            return (
                !o &&
                    u.length > 0 &&
                    e.push({
                        id: n8,
                        isCollapsible: !0,
                        name: em.intl.string(em.t.y3LQCG),
                        icon: (0, l.jsx)(ee.StarIcon, { size: "xs", color: "currentColor" }),
                        resultType: ed.dD.FAVORITES,
                        items: u,
                        isLoading: !1,
                    }),
                "failed" !== y.status &&
                    e.push({
                        id: "gif-trending",
                        isCollapsible: !1,
                        name: em.intl.string(em.t.H6zNFz),
                        icon: (0, l.jsx)(n_.AnalyticsIcon, { size: "xs", color: "currentColor" }),
                        resultType: ed.dD.TRENDING_GIFS,
                        items: "loaded" === y.status ? y.items : [],
                        isLoading: "loading" === y.status,
                    }),
                e
            );
        }, [o, u, y]),
        k = i.useCallback((e) => e.isCollapsible && A.includes(e.id), [A]),
        T = i.useMemo(() => N.map((e) => (k(e) ? 0 : e.isLoading ? n3.length : e.items.length)), [N, k]),
        j = i.useMemo(() => C.filter((e) => e.type === ed.dD.TRENDING_CATEGORY), [C]),
        _ = j.length > 0,
        R = i.useCallback(
            (e, t) => {
                let n = N[e];
                if (null == n) return null;
                if (n.isLoading) return `${n.id}${n6}${t}`;
                let l = n.items[t];
                return null == l ? null : n7(n, l);
            },
            [N],
        ),
        w = i.useCallback(
            (e, t, n) => {
                let l = N[e];
                if (null == l) return 0;
                if (l.isLoading) return n3[t % n3.length];
                let i = l.items[t];
                return null == i || i.width <= 0 ? n : Math.round((n * i.height) / i.width);
            },
            [N],
        ),
        O = i.useCallback(
            (e, t, n, l) => {
                (c(t, l),
                    (0, nI.g4)({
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
                if (r.isLoading) return (0, l.jsx)("div", { className: nq.kk, style: n }, i);
                let s = r.items[t];
                return null == s
                    ? null
                    : (0, l.jsx)(
                          nN.uG,
                          {
                              item: s,
                              index: t,
                              format: s.format,
                              src: s.src,
                              coords: n,
                              onClick: P.get(r.id),
                              onContextMenu: n4,
                              renderExtras: n9,
                              focused: i === b,
                              imagePool: S,
                              videoPool: E,
                              "aria-label": (0, nN.$A)(s.src, t),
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
                    nU.A,
                    {
                        className: nq.wx,
                        style: t,
                        icon: i.icon,
                        isCollapsed: i.isCollapsible ? r : void 0,
                        onClick: i.isCollapsible ? L.get(i.id) : void 0,
                        collapsedPreview: r ? (0, l.jsx)(lt, { items: i.items }) : void 0,
                        children: i.name,
                    },
                    n,
                );
            },
            [N, k, L],
        ),
        U = i.useCallback(() => n$, []),
        V = i.useCallback(() => g.current?.getItemGrid() ?? [], []),
        F = i.useRef(null),
        W = i.useCallback(() => {
            let e = g.current?.getCoordsMap() ?? {};
            if (F.current?.source === e) return F.current.absolute;
            let t = {};
            return (
                N.forEach((n, l) => {
                    let i = e[`__section__${l}`]?.top ?? 0;
                    for (let [l, r] of Object.entries(e))
                        null != r && l.startsWith(`${n.id}:`) && !l.includes(n6) && (t[l] = { ...r, top: r.top + i });
                }),
                (F.current = { source: e, absolute: t }),
                t
            );
        }, [N]),
        G = i.useCallback(
            (e) => {
                let t = W()[e];
                (null != t && g.current?.scrollIntoViewRect({ start: t.top - n$ - 10, end: t.top + t.height + 10 }),
                    v(e));
            },
            [W],
        ),
        B = i.useCallback(
            (e, t) => {
                for (let n of N) {
                    let l = n.items.findIndex((t) => n7(n, t) === e);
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
        className: s()(nq.DY, { [nq.HE]: _ }),
        children: [
            null != p
                ? (0, l.jsxs)("div", {
                      className: nq.Yq,
                      children: [
                          (0, l.jsxs)("div", {
                              className: nq.bV,
                              children: [
                                  (0, l.jsx)(no.K, {
                                      variant: "secondary",
                                      size: "sm",
                                      icon: nA.ArrowSmallLeftIcon,
                                      "aria-label": em.intl.string(em.t["13/7kX"]),
                                      onClick: f,
                                  }),
                                  (0, l.jsx)(eN.D, {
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
                : (0, l.jsx)(nw.A, {
                      getItemGrid: V,
                      getCoordsMap: W,
                      onFocus: G,
                      onSelect: B,
                      children: (0, l.jsx)(nP.A, {
                          desiredItemWidth: 200,
                          maxColumns: 8,
                          children: (e) =>
                              (0, l.jsx)(nR.f, {
                                  ref: g,
                                  className: nq.p_,
                                  sections: T,
                                  columns: e,
                                  itemGutter: nZ,
                                  padding: _ ? n2 : n5,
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
                      className: nq.Ec,
                      "data-gif-category-strip": !0,
                      children: (0, l.jsx)(ln, {
                          children: j.map((e) =>
                              (0, l.jsx)(
                                  ll,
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
var lr = n(650583),
    ls = n(343592);
let la = (0, q.xI)(nC.A.space.PX_16),
    lo = { top: la, right: la, bottom: la, left: la },
    lu = { top: 0, right: la, bottom: n1, left: la };
function lc(e) {
    return e.stopPropagation();
}
let ld = { kind: "front" },
    lh = { kind: "search" };
class lm extends i.PureComponent {
    state = { view: ld };
    componentDidMount() {
        (nI.V$(),
            document.addEventListener("keydown", this.backToFrontPage),
            "" !== this.props.query && this.search(this.props.query, ed.dD.SEARCH));
    }
    componentDidUpdate(e) {
        let { view: t } = this.state;
        ("" === e.query && "" !== this.props.query && "front" === t.kind && this.search(this.props.query, ed.dD.SEARCH),
            "" !== e.query && "" === this.props.query && "search" === t.kind && this.setState({ view: ld }));
    }
    componentWillUnmount() {
        (nI.Se(), document.removeEventListener("keydown", this.backToFrontPage));
    }
    search(e, t, n) {
        (nI.$P(e, t, n), this.setState({ view: "" === e ? ld : lh }));
    }
    handleSelectGIF = (e, t) => {
        document.activeElement?.closest("[data-gif-category-strip]") != null
            ? document.activeElement?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }))
            : this.props.onSelectGIF(e, t);
    };
    backToFrontPage = (e) => {
        e.key !== lr.dh.ESCAPE ||
            ("front" !== this.state.view.kind && (e.stopPropagation(), e.preventDefault(), this.handleClearQuery()));
    };
    focusSearchBar() {
        this.props.searchBarRef.current?.focus();
    }
    handleChangeQuery = (e) => {
        ((0, G.Ri)(e), this.search(e, ed.dD.SEARCH));
    };
    handleSelectSuggestion = (e) => {
        ((0, G.Ri)(""), nI.Se(), this.search(e, ed.dD.SEARCH_SUGGESTION, !0));
    };
    handleClearQuery = () => {
        ((0, G.Ri)(""), nI.Se(), this.setState({ view: ld }, () => this.focusSearchBar()));
    };
    handleSelectCategory = (e) => {
        (nI.Se(),
            nI.$P(e, ed.dD.TRENDING_CATEGORY, !0),
            this.setState({ view: { kind: "category", name: e } }, () => this.focusSearchBar()));
    };
    handleCloseCategory = () => {
        (nI.Se(), this.setState({ view: ld }, () => this.focusSearchBar()));
    };
    renderHeader() {
        let { view: e } = this.state,
            t = (0, nv.w)();
        return (0, l.jsxs)("div", {
            className: ls.wx,
            children: [
                "search" === e.kind
                    ? (0, l.jsx)(no.K, {
                          variant: "icon-only",
                          size: "sm",
                          icon: nA.ArrowSmallLeftIcon,
                          "aria-label": em.intl.string(em.t["13/7kX"]),
                          onClick: this.handleClearQuery,
                      })
                    : null,
                (0, l.jsx)("div", {
                    className: ls.ON,
                    children: (0, l.jsx)(tD.I, {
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
        return (0, l.jsx)(nN.Ay, {
            className: ls.Xv,
            padding: n,
            itemGutter: nZ,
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
            ? this.renderResults(ed.dD.SEARCH, n, lo)
            : (0, l.jsx)(li, {
                  hideFavorites: e,
                  favorites: t,
                  onSelectGIF: this.handleSelectGIF,
                  selectedCategory: "category" === i.kind ? i.name : null,
                  onSelectCategory: this.handleSelectCategory,
                  onCloseCategory: this.handleCloseCategory,
                  categoryContent:
                      "category" === i.kind ? this.renderResults(ed.dD.TRENDING_CATEGORY, i.name, lu) : null,
              });
    }
    render() {
        return (0, l.jsxs)("div", {
            id: t8.ni,
            role: "tabpanel",
            "aria-labelledby": t8.g9,
            className: ls.iE,
            onClick: lc,
            ref: this.props.forwardedRef,
            children: [this.renderHeader(), (0, l.jsx)("div", { className: ls.Qs, children: this.renderContent() })],
        });
    }
}
function lf(e) {
    let { ref: t, ...n } = e,
        {
            query: r,
            resultQuery: s,
            resultItems: a,
            suggestions: o,
        } = (0, d.cf)([nk.A], () => ({
            query: nk.A.getQuery(),
            resultQuery: nk.A.getResultQuery(),
            resultItems: nk.A.getResultItems(),
            suggestions: nk.A.getSuggestions(),
        })),
        u = (0, G.RQ)((e) => e.searchQuery),
        c = (0, nb.IE)(),
        h = i.useRef(null);
    return (0, l.jsx)(lm, {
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
var lp = n(931959),
    lg = n(126136),
    lx = n(716747),
    lS = n(595631),
    lE = n(773506),
    ly = n(837381),
    lC = n(775602),
    lA = n(531685),
    lI = n(400041),
    lb = n(950979),
    lv = n(672868);
let lN = "sticker-picker-category-",
    { itemIdForIndex: lk } = (0, es.J)(lN);
function lT(e) {
    return e?.type === Z.Z2.GUILD || e?.type === Z.Z2.EMPTY_GUILD_UPSELL;
}
function lj(e, t) {
    let n = e[t + 1];
    return null != n && lT(e[t]) && !lT(n);
}
function l_(e) {
    let { category: t, categoryIndex: n, categories: r, activeIndex: a, shouldAnimate: o, onClick: u } = e,
        c = (0, U.p)(),
        d = (0, G.RQ)((e) => "" !== e.searchQuery),
        h = (0, ly.rm)(lk(n)),
        m = a === n,
        f = !d && m,
        p = t.type === Z.Z2.GUILD || t.type === Z.Z2.EMPTY_GUILD_UPSELL ? eo.A.getGuild(t.id) : null,
        g = t.type === Z.Z2.PACK ? w.A.getStickerPack(t.id) : null,
        x = t.type === Z.Z2.FAVORITE || t.type === Z.Z2.RECENT;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsxs)(lb.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case Z.Z2.FAVORITE:
                            return em.intl.string(em.t.y3LQCG);
                        case Z.Z2.RECENT:
                            return em.intl.string(em.t.RxAmVC);
                        case Z.Z2.GUILD:
                        case Z.Z2.EMPTY_GUILD_UPSELL:
                            return eo.A.getGuild(e.id)?.name ?? "";
                        case Z.Z2.PACK:
                            return w.A.getStickerPack(e.id)?.name ?? "";
                        default:
                            return "";
                    }
                })(t),
                isSelected: f,
                isGlyph: x,
                className: s()({ [lv.U]: null != g }),
                listItemProps: h,
                onClick: () => {
                    (t.type === Z.Z2.PACK &&
                        z.default.track(ed.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                            location: c?.location,
                            tab: eh.kx.STICKER,
                            sticker_pack_id: t.id,
                        }),
                        u());
                },
                children: [
                    t.type === Z.Z2.FAVORITE
                        ? (0, l.jsx)(ee.StarIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: lb.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    t.type === Z.Z2.RECENT
                        ? (0, l.jsx)(et.ClockIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: lb.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    null != p
                        ? (0, l.jsx)(lI.A, {
                              guild: p,
                              isSelected: m,
                              shouldAnimate: o,
                              isLocked: !0 === t.isNitroLocked,
                          })
                        : null,
                    null != g
                        ? (0, l.jsx)(ec.A, { disableAnimation: !m || d || !o, size: 40, sticker: (0, eu.Id)(g) })
                        : null,
                ],
            }),
            lj(r, n) ? (0, l.jsx)(lb.iQ, {}) : null,
        ],
    });
}
let lR = (e) => {
    let { className: t, stickersListRef: n, stickersCategories: r } = e,
        a = i.useRef(null),
        o = W.bM.useStore((e) => e.activeCategoryIndex),
        u = (0, d.bG)([lC.Ay], () => lC.Ay.useReducedMotion),
        c = (0, d.bG)([lA.A], () => lA.A.isFocused()),
        h = !u && c,
        {
            firstPackIndex: m,
            firstPackOffsetTop: f,
            nonPackCategoryCount: p,
        } = i.useMemo(() => {
            let e = r.findIndex((e) => e.type === Z.Z2.PACK),
                t = -1 === e ? r.length : e,
                n = 0;
            for (let e = 0; e < t; e++) n += 52 + 25 * !!lj(r, e);
            return { firstPackIndex: e, firstPackOffsetTop: n, nonPackCategoryCount: t };
        }, [r]),
        g = i.useCallback(() => f, [f]),
        x = i.useCallback((e) => lj(r, e), [r]),
        {
            railClassName: S,
            isShowingShortcut: E,
            updateScrollState: y,
            getScrollOffsetForIndex: C,
        } = (0, lb.gc)({
            categoryListRef: a,
            categoryCount: r.length,
            hasShortcut: -1 !== m && p >= 7,
            getShortcutTop: g,
            hasSeparatorAt: x,
        }),
        A = i.useCallback(
            (e, t, n) =>
                (0, l.jsx)(
                    l_,
                    { category: r[t], categoryIndex: t, categories: r, activeIndex: o, shouldAnimate: h, onClick: n },
                    r[t].id,
                ),
            [o, h, r],
        ),
        I = i.useCallback((e, t) => 52 + 25 * !!x(t), [x]);
    return (0, l.jsx)(es.A, {
        className: s()(t, S),
        categoryListRef: a,
        expressionsListRef: n,
        store: W.bM,
        listPadding: lb.yq,
        onScroll: y,
        renderCategoryListItem: A,
        rowCount: r.length,
        categories: r,
        categoryHeight: I,
        getScrollOffsetForIndex: C,
        navId: "sticker-picker-categories",
        itemIdPrefix: lN,
        children: (e) =>
            E
                ? (0, l.jsx)(lb.V$, {
                      icon: el.StickerIcon,
                      label: em.intl.string(np.default.eMPWlT),
                      onClick: () => {
                          (e(m), a.current?.scrollTo(f));
                      },
                  })
                : null,
    });
};
var lw = n(745421),
    lO = n(37925),
    lP = n(109365),
    lM = n(814750),
    lL = n(903326);
let lD = i.memo(function (e) {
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
        [w, O] = (0, ts.A)(null, 300);
    return (0, l.jsx)("div", {
        className: lL.nM,
        style: _,
        ...u?.(x),
        children: E.map((e) => {
            let u = e.visibleRowIndex === d?.rowIndex && e.columnIndex === d?.columnIndex,
                c = e.type === Z.op.STICKER && I && u,
                E = (0, a.throttle)(() => {
                    h?.current === !0 || m?.current === !0 || (u && d?.source != null) || p?.(e);
                }, 250),
                { ref: y, tabIndex: j, onFocus: _, ...P } = o?.(e.columnIndex, x) ?? {};
            switch (e.type) {
                case Z.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...P,
                            children: (0, l.jsxs)(f.D, {
                                "aria-label": e.name,
                                className: s()(lL.wP, S, { [lL.Kj]: u }),
                                innerRef: y,
                                tabIndex: j,
                                onFocus: _ ?? E,
                                onMouseMove: E,
                                onClick: function () {
                                    e.type === Z.op.CREATE_STICKER && nf(e.guild_id, T);
                                },
                                style: R,
                                children: [
                                    !I && (0, l.jsx)("div", { className: lL.fw }),
                                    (0, l.jsx)("div", {
                                        className: lL.P0,
                                        children: (0, l.jsx)(e7.PlusSmallIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: lL.Kk,
                                        }),
                                    }),
                                    (0, l.jsx)(ek.E, {
                                        color: "interactive-text-active",
                                        variant: "body-xs/normal",
                                        children: em.intl.string(em.t["+nEuqr"]),
                                    }),
                                ],
                            }),
                        },
                        e.guild_id,
                    );
                case Z.op.STICKER: {
                    let a = (N ? (0, eD.W$)(e.sticker, v, b) : eD.Ux.SENDABLE) !== eD.Ux.SENDABLE && !k,
                        o = t && null != A && (0, eu.FD)(e.sticker) && !A.has(e.sticker.pack_id);
                    return (0, i.createElement)(
                        "div",
                        { ...P, key: e.sticker.id },
                        (0, l.jsxs)(f.D, {
                            className: s()(lL.yI, S, { [lL.PV]: u, [lL.TV]: w === e.sticker.id, [lM.O]: a }),
                            innerRef: y,
                            tabIndex: j,
                            onFocus: _ ?? E,
                            onMouseMove: E,
                            onClick: function (t) {
                                if (h?.current === !0 || m?.current === !0) return;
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
                            "data-type": X.g.STICKER,
                            "data-id": e.sticker.id,
                            "data-name": e.sticker.name,
                            "data-format-type": e.sticker.format_type,
                            children: [
                                (0, l.jsx)(tl.A, {
                                    children: a
                                        ? `${(0, ec.h)(e.sticker)}, ${em.intl.string(np.default.q1D42l)}`
                                        : (0, ec.h)(e.sticker),
                                }),
                                (0, l.jsxs)("div", {
                                    "aria-hidden": !0,
                                    children: [
                                        !I && (0, l.jsx)("div", { className: lL.fw }),
                                        (0, l.jsx)(ec.A, {
                                            className: s()(lL.SI, {
                                                [lL.ot]:
                                                    I && !u && null != d && -1 !== d.rowIndex && -1 !== d.columnIndex,
                                                [lL.Q$]: c,
                                            }),
                                            disableAnimation: !u && !r,
                                            enlargeOnInteraction: I,
                                            isInteracting: u,
                                            maskAsset: u,
                                            sticker: e.sticker,
                                            size: C,
                                        }),
                                        o ? (0, l.jsx)(to, { size: 20 }) : null,
                                    ],
                                }),
                                a ? (0, l.jsx)(lP.A, {}) : null,
                            ],
                        }),
                    );
                }
            }
        }),
    });
});
var lU = n(524177),
    lV = n(703305),
    lF = n(217608);
let lW = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    lG = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    lB = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    lK = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    lH = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    lz = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    lq = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    lQ = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    l$ = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    lZ = lq + 2 + l$,
    lY = lQ + 2 + l$,
    lX = [lB, lH, 72, 0],
    lJ = [lK, lH, 72, 0],
    l0 = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    l1 = "sticker-search-nitro",
    l2 = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function l5(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: lF.yB,
        children: l2.map((e) =>
            (0, l.jsx)(
                f.D,
                {
                    className: lF.x_,
                    onClick: () => t(e),
                    children: (0, l.jsx)(ek.E, { variant: "body-sm/normal", color: "text-default", children: e }),
                },
                e,
            ),
        ),
    });
}
function l3(e, t) {
    return null != t && 0 !== t.sendableWithPremium.length && e === +(t.sendable.length > 0);
}
function l6(e, t) {
    return null != t && 0 === e && t.sendable.length > 0 && t.sendableWithPremium.length > 0;
}
let l8 = function (e) {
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
        [C, A] = W.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], M.x),
        { analyticsLocations: I } = (0, F.Ay)(V.A.STICKER_PICKER),
        b = (0, G.RQ)((e) => e.searchQuery),
        v = (0, d.bG)([w.A], () => w.A.getPremiumPacks()),
        N = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        k = eH.Ay.canUseCustomStickersEverywhere(N),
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
                            (W.bM.setActiveCategoryIndex(l),
                                W.bM.setInspectedExpressionPosition(n, t, X.t.MOUSE_EVENT),
                                e.type === Z.op.STICKER && W.bM.setSearchPlaceholder(e.sticker.name));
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
                [A, I] = i.useState(!1),
                b = i.useCallback((e) => {
                    K.tP.updateSetting(Array.from(e));
                }, []),
                v = i.useCallback(
                    (e) => {
                        let t = m[e],
                            i = t?.[0]?.gridSectionIndex,
                            r = null != i && (l3(i, p) || (null == p && f[i]?.isNitroLocked === !0));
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
                                      stickerClassName: lF.yI,
                                      stickerDescriptors: t,
                                      stickerSize: n > lW ? lq : lQ,
                                      stickerPadding: 1,
                                      preferAnimation: n <= lG,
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
                            i = l3(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && N(e));
                        if (null != p && !r) return t;
                        let o = i || (r && (0 === e || f[e - 1]?.isNitroLocked !== !0));
                        return (0, l.jsx)(
                            "div",
                            {
                                role: "rowgroup",
                                className: s()(lU.uW, { [lV.ES]: r, [lV.yW]: o, [lV.Mk]: a }),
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
                            z.default.track(ed.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                location: E?.location,
                                tab: eh.kx.STICKER,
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
                            if (l3(e, p))
                                return (0, l.jsx)(
                                    nU.A,
                                    {
                                        className: s()(lU.ln, lV.bV),
                                        "aria-label": em.intl.string(em.t.pAF6xE),
                                        icon: (0, l.jsx)(ej.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(l1),
                                        onClick: () => j(l1, { isStickerPack: !1 }),
                                        children: em.intl.string(em.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: lF.yF, children: (0, l.jsx)(eF.c, {}) }) : null,
                                    (0, l.jsx)(
                                        nU.A,
                                        {
                                            className: lU.ln,
                                            "aria-label": em.intl.string(em.t.wbfJFh),
                                            children: em.intl.string(em.t["05Z/0l"]),
                                        },
                                        "stickers-you-might-like-header",
                                    ),
                                ],
                            });
                        }
                        let i = s()(lU.ln, lV.bV),
                            r =
                                t.has(n.id) && n.stickers.length > 0
                                    ? (0, l.jsx)(nD.A, {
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
                                      })
                                    : null;
                        switch (n.type) {
                            case Z.Z2.FAVORITE:
                                return (0, l.jsx)(
                                    nU.A,
                                    {
                                        className: i,
                                        "aria-label": em.intl.formatToPlainString(em.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(ee.StarIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        collapsedPreview: r,
                                        onClick: () => j(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case Z.Z2.RECENT:
                                return (0, l.jsx)(
                                    nU.A,
                                    {
                                        className: i,
                                        "aria-label": em.intl.formatToPlainString(em.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(et.ClockIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(n.id),
                                        collapsedPreview: r,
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
                                    nU.A,
                                    {
                                        className: i,
                                        "aria-label": em.intl.formatToPlainString(em.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(lI.A, { guild: e, shouldAnimate: !1, className: lU.I4 }),
                                        isCollapsed: t.has(e.id),
                                        collapsedPreview: r,
                                        onClick: () => j(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                            case Z.Z2.PACK: {
                                let e = w.A.getStickerPack(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    nU.A,
                                    {
                                        className: i,
                                        "aria-label": em.intl.formatToPlainString(em.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(ec.A, {
                                            disableAnimation: !0,
                                            size: 16,
                                            sticker: (0, eu.Id)(e),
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
                                : l3(e, p)
                                  ? 40
                                  : 40 + (t.length > 0 && n.length > 0 ? lz : 0);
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
                            return l3(e, p)
                                ? (0, l.jsx)(lO.v, {}, "nitro-end-divider")
                                : l6(e, p)
                                  ? (0, l.jsx)(lO.p, {}, "nitro-start-divider")
                                  : null;
                        let n = f[e],
                            i = t.has(n.id),
                            r =
                                n.type !== Z.Z2.EMPTY_GUILD_UPSELL || i
                                    ? null
                                    : (0, l.jsx)(
                                          e1,
                                          {
                                              className: lF.Ij,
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
                                ? (s = (0, l.jsx)(lO.p, {}, "nitro-start-divider"))
                                : N(e) && (s = (0, l.jsx)(lO.v, {}, "nitro-end-divider")),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [f, t, p, x, A, k, N],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return l3(e, p) ? 33 : 41 * !!l6(e, p);
                        let n = f[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== Z.Z2.EMPTY_GUILD_UPSELL || l || (i += l0),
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
        { onScroll: L, upsell: D } = e6({
            canUseStickersEverywhere: k,
            listRef: y,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: P,
            sectionFooterHeight: R,
            className: lV.Kv,
        });
    i.useEffect(() => {
        L(y.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [L, f]);
    let q = (0, B.Fk)({
            activeCategoryIndex: C,
            isScrolling: E,
            listRef: y,
            onActiveCategoryIndexChange: W.bM.setActiveCategoryIndex,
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
        (0, l.jsx)(F.f5, {
            value: I,
            children: (0, l.jsx)("div", {
                className: lF.iE,
                children: (0, l.jsxs)("div", {
                    className: lF.AD,
                    children: [
                        null != r && 0 === r.sendable.length && 0 === r.sendableWithPremium.length
                            ? (0, l.jsx)(eW.A, {
                                  message: em.intl.string(em.t["zc+LQd"]),
                                  className: lF.BZ,
                                  suggestions: (0, l.jsx)(l5, { onSuggestionClick: (e) => (0, G.Ri)(e, !0) }),
                              })
                            : (0, l.jsx)(eG.A, {
                                  role: "none presentation",
                                  listPadding: null != r ? lJ : lX,
                                  onScroll: Q,
                                  renderRow: T,
                                  renderSection: j,
                                  renderSectionHeader: O,
                                  renderSectionFooter: _,
                                  rowCount: m,
                                  rowCountBySection: f,
                                  rowHeight: n > lW ? lZ : lY,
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
var l7 = n(627167);
let l4 = { getId: (e) => e.id, getName: (e) => e.name, getUsageKey: (e) => e.id },
    l9 = new Set([Z.Z2.GUILD, Z.Z2.PACK, Z.Z2.FAVORITE, Z.Z2.RECENT]);
var ie = n(671644);
let it = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    il = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    ii = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    ir = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    is = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    ia = (0, q.xI)(L.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    io = is + 2,
    iu = ia + 2,
    ic = P()($.Qz, 200),
    id = P()($.HA, 200);
function ih(e) {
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
        { analyticsLocations: h } = (0, F.Ay)(V.A.STICKER_PICKER),
        m = i.useRef(null),
        f = i.useRef(null),
        p = i.useRef(null),
        g = (0, Q.P)((e) => e.showPremiumUpsell),
        [x, S] = (0, G.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], M.x),
        E = i.useRef(""),
        y = (0, R.pD)(n),
        C = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        A = eV(y, C, n),
        I = (0, d.bG)([t2.Ay], () => t2.Ay.emojiPickerSortOrder),
        b = (0, d.bG)([lp.A], () => ((0, lE.P5)(I) ? lp.A.stickerFrecencyWithoutFetchingLatest.usageHistory : lE.Bi)),
        v = i.useMemo(
            () =>
                I === l7.h.DEFAULT
                    ? A
                    : A.map((e) => {
                          var t;
                          return l9.has(e.type) ? { ...e, stickers: ((t = e.stickers), (0, lE.Ez)(t, I, b, l4)) } : e;
                      }),
            [A, I, b],
        ),
        N = null != a,
        k = N && "" !== x,
        T = 0 === v.filter((e) => e.type !== Z.Z2.EMPTY_GUILD_UPSELL).length,
        j = (0, B.oV)({
            gridWrapperRef: m,
            containerWidth: t,
            showingEmptyState: T || k,
            listPaddingLeft: 12,
            listScrollbarWidth: 8,
        }),
        _ = K.tP.useSetting(),
        O = i.useMemo(() => new Set(_), [_]),
        P = i.useMemo(() => (0, tF.y)(N ? "" : x, C, n), [N, x, C, n]),
        L = i.useRef(null),
        D = i.useCallback(() => p.current?.focus(), []);
    (0, lS.A)(k, D);
    let z = i.useMemo(() => ({ onSelect: r }), [r]),
        q = (0, R.Gc)(),
        Y = (0, R.UT)(),
        X = (0, d.cf)([w.A], () => w.A.getAllGuildStickers()),
        { sendable: ee = [], sendableWithPremium: et = [] } = P ?? {},
        en = ee.length + et.length,
        el = i.useCallback(
            (e) => {
                ("" === x ? (0, $.ry)(e) : (0, $.nQ)(e, x, en), r(e.sticker, Z.D6.STICKER_PICKER));
            },
            [r, x, en],
        ),
        ei = null != j && j > it,
        {
            rowCount: er,
            rowCountBySection: es,
            stickersGrid: ea,
            gutterWidth: eo,
            columnCounts: eu,
        } = (0, R._c)({
            filteredStickers: P,
            stickersCategories: v,
            collapsedStickersCategories: O,
            collapsePremiumSearchSection: O.has(l1),
            listWidth: j,
            listPaddingRight: il,
            stickerNodeMargin: ei ? ii : ir,
            stickerNodeWidth: ei ? io : iu,
        }),
        {
            getItemProps: ec,
            getRowProps: ed,
            gridContainerProps: eh,
            handleGridContainerKeyDown: em,
            isUsingKeyboardNavigation: ef,
        } = J({
            columnCounts: eu,
            stickersListRef: f,
            stickersGrid: ea,
            onGridItemSelect: i.useCallback(
                (e, t) => {
                    let { location: l } = t;
                    switch (e.type) {
                        case Z.op.CREATE_STICKER:
                            nf(e.guild_id, c);
                            break;
                        case Z.op.STICKER:
                            if (null == e.sticker) break;
                            (0, td.F)({ descriptor: e, currentUser: C, channel: n, onSelect: el });
                    }
                },
                [c, C, n, el],
            ),
            store: W.bM,
            setInspectedStickerPosition: W.bM.setInspectedExpressionPosition,
            gridNavigatorId: ew.lq,
        });
    function ep() {
        let e = n.getGuildId(),
            l = [];
        null !== e && (l = w.A.getStickersByGuildId(e) ?? []);
        let i = 0;
        (null != X &&
            [...X.values()].forEach((e) => {
                i += e.length;
            }),
            (0, $.p4)({
                containerWidth: t,
                favoriteStickers: q,
                frequentlyUsedStickers: Y,
                guildStickers: l,
                stickersTotal: i,
            }));
    }
    return (
        i.useEffect(
            () => () => {
                (W.bM.resetStoreState(), (0, Q.U)(!1));
            },
            [],
        ),
        i.useImperativeHandle(u, () => ({ onPickerOpen: ep })),
        i.useEffect(() => {
            ("" === E.current && "" !== x && (0, $.Fg)(), (E.current = x));
        }, [x]),
        i.useEffect(() => {
            N || (0 === en ? ic(x) : id(x, en, S));
        }, [N, x, en, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsxs)(F.f5, {
            value: h,
            children: [
                (0, l.jsx)("div", {
                    className: ie.wx,
                    children: (0, l.jsx)(tV, {
                        ref: p,
                        onKeyDown: (e) => {
                            k ? L.current?.handleKeyDown(e) : em(e);
                        },
                        stickersListRef: f,
                        channel: n,
                        defaultSearchPlaceholder: o,
                    }),
                }),
                k && null != a
                    ? (0, l.jsx)(lx.A, {
                          ref: L,
                          channel: n,
                          pickerIntention: t7.EmojiIntention.CHAT,
                          stickers: z,
                          onSelectEmoji: a.onSelectEmoji,
                          analyticsLocation: c,
                          closePopout: s,
                      })
                    : T
                      ? (0, l.jsx)(eL, { className: ie.p$ })
                      : (0, l.jsxs)(l.Fragment, {
                            children: [
                                (0, l.jsx)("div", {
                                    ref: m,
                                    className: ie.AD,
                                    id: ew.lq,
                                    onMouseLeave: () => (0, lg.Uf)(W.bM),
                                    onMouseMove: (e) => (0, lg.Hn)(W.bM, e),
                                    ...eh,
                                    children:
                                        null != j
                                            ? (0, l.jsx)(l8, {
                                                  ref: f,
                                                  collapsedStickersCategories: O,
                                                  filteredStickers: P,
                                                  getStickerItemProps: ec,
                                                  getStickerRowProps: ed,
                                                  gridWidth: j,
                                                  gutterWidth: eo,
                                                  isUsingKeyboardNavigation: ef,
                                                  onSelectSticker: el,
                                                  rowCount: er,
                                                  rowCountBySection: es,
                                                  stickersCategories: v,
                                                  stickersGrid: ea,
                                                  channel: n,
                                              })
                                            : null,
                                }),
                                (0, l.jsx)(lR, { className: ie.jv, stickersListRef: f, stickersCategories: v }),
                                (0, l.jsx)(lw.A, { className: ie.qV, stickersGrid: ea, channel: n, currentUser: C }),
                            ],
                        }),
                g && !k && (0, l.jsx)(tW.A, { onUpsellClicked: s }),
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
            id: ew.GX,
            "aria-labelledby": ew.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(D.y, { className: ie.Mz }) : (0, l.jsx)(ih, { ...n, ref: t }),
        })
    );
};
var ip = n(223705);
let ig = i.memo(function (e) {
        let { isActive: t, viewType: n, autoFocus: i = !1, "aria-controls": r, children: a, ...o } = e;
        return (0, l.jsx)(f.D, {
            role: "tab",
            autoFocus: i,
            "aria-controls": t ? r : void 0,
            ...o,
            onClick: () => {
                (y.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: n, badged: !1 }), (0, G.U)(n));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(ip.Mf, { [ip.yR]: t }),
            children: (0, l.jsx)(ek.E, {
                variant: t ? "body-md/semibold" : "body-md/medium",
                color: "none",
                className: ip.Gn,
                children: a,
            }),
        });
    }),
    ix = i.memo(function (e) {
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
            F = i.useRef(null),
            W = i.useRef(!1),
            B = i.useRef(null),
            K = i.useRef(null),
            { renderWindow: H, windowDispatch: z } = i.useContext(T.Ay),
            { height: q, handleResizeHandleMouseDown: Q } = (function (e) {
                let { containerRef: t, positionTargetRef: n, renderWindow: l } = e,
                    r = (0, d.bG)([t2.Ay], () => t2.Ay.expressionPickerHeight) ?? 600,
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
            })({ containerRef: F, positionTargetRef: n, renderWindow: H }),
            $ = (0, G.RQ)((e) => e.activeView),
            Z = (0, R.ZO)(O),
            Y = (0, d.bG)([w.A], () => !w.A.hasLoadedStickerPacks),
            X = (0, j.t)({ location: "expression_picker" }),
            J = (0, b.H)("expression_picker");
        i.useEffect(() => {
            J && (0, v.Fp)();
        }, [J]);
        let ee = (0, G.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            et = (0, d.bG)([t5.A], () => t5.A.isOpen()),
            en = null != V,
            el = (0, m.LA)(V ?? ""),
            ei = P.gifs?.allowSending && !u.Fr && null != a,
            er = P.stickers?.allowSending && null != A,
            es = !P.expressionPicker?.onlyEmojis && (ei || er),
            ea = P.expressionPicker?.emojiIntention ?? t7.EmojiIntention.CHAT,
            eo = J && (0, I.z)(ea),
            eu = eo && ee,
            ec = null != O.guild_id && ea !== t7.EmojiIntention.NO_CUSTOM_EMOJI,
            ef =
                $ === eh.kx.EMOJI
                    ? { type: "emoji", showSortOptions: (0, ny.M)(ea, O.guild_id) }
                    : $ === eh.kx.STICKER && er
                      ? { type: "sticker" }
                      : null,
            ep = i.useCallback(
                (e) => {
                    if ((!en && (0, m.ue)()) || (en && !(el && U)) || et || e.defaultPrevented) return;
                    let { target: t } = e;
                    if (
                        ((0, c.vq)(t) && null != t.closest("." + eh.VQ)) ||
                        ((0, c.vq)(t) && null != K.current && (0, nl.H)(K.current, t))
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
                    (null == n || "BODY" === n.tagName) && t3._.dispatchToLastSubscribed(ed.jej.TEXTAREA_FOCUS);
                },
                [U, el, en, et],
            ),
            eg = i.useCallback(() => {
                (0, G.v8)();
            }, []),
            ex = !0 === er && null != A,
            eS = i.useMemo(() => (ex ? { stickers: { onSelect: A } } : void 0), [ex, A]),
            eE = i.useMemo(() => ({ onSelectEmoji: f }), [f]),
            ey = ex ? em.intl.string(np.default["5x+7Jv"]) : void 0;
        (i.useLayoutEffect(() => {
            function e() {
                $ === eh.kx.GIF && (0, G.v8)();
            }
            return (
                H.addEventListener("mousedown", ep),
                H.addEventListener("contextmenu", ep),
                z.subscribe(ed.jej.POPOUT_CLOSE, eg),
                t3._.subscribe(ed.jej.CLOSE_GIF_PICKER, e),
                () => {
                    (H.removeEventListener("mousedown", ep),
                        H.removeEventListener("contextmenu", ep),
                        z.unsubscribe(ed.jej.POPOUT_CLOSE, eg),
                        t3._.unsubscribe(ed.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [$, eg, ep, H, z]),
            (0, p.tj)(F, { returnRef: t }));
        let [eC, eA] = (0, C.kn)(X ? [h.M.SOUNDMOJI_BADGE] : []),
            [eI, eb] = i.useState(!1);
        (i.useEffect(() => {
            $ === eh.kx.SOUNDBOARD && eb(!0);
        }, [$]),
            i.useEffect(
                () => () => {
                    eI && eA(t6.i.TAKE_ACTION);
                },
                [eI, eA],
            ),
            i.useEffect(() => {
                (0, G.Ri)("");
            }, []),
            i.useEffect(() => {
                ((!en && (0, m.ue)()) || (en && !el)) && (0, G.v8)();
            }, [el, en]),
            i.useEffect(() => {
                null != K.current &&
                    !W.current &&
                    ($ === eh.kx.EMOJI
                        ? B?.current?.onPickerOpen != null && (B?.current?.onPickerOpen(), (W.current = !0))
                        : $ === eh.kx.STICKER
                          ? B?.current?.onPickerOpen == null || Y || (B?.current?.onPickerOpen(), (W.current = !0))
                          : (y.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_OPENED, {
                                width: K.current.offsetWidth,
                                tab: $,
                                badged: !1,
                            }),
                            (W.current = !0)));
            }));
        let ev = i.useCallback((e, t) => N?.(e, "soundboard_picker", t), [N]),
            eN = P.soundmoji?.allowSending === !0 && null != N,
            ek = null != D ? D : "left" === L ? ip.sj : ip.Jg,
            eT = ei
                ? (0, l.jsx)(ig, {
                      id: t8.g9,
                      "aria-controls": t8.ni,
                      "aria-selected": $ === eh.kx.GIF,
                      isActive: $ === eh.kx.GIF,
                      viewType: eh.kx.GIF,
                      children: em.intl.string(em.t["6gUTsS"]),
                  })
                : null,
            ej = er
                ? (0, l.jsx)(ig, {
                      id: ew.LD,
                      "aria-controls": ew.GX,
                      "aria-selected": $ === eh.kx.STICKER,
                      isActive: $ === eh.kx.STICKER,
                      autoFocus: !Z,
                      viewType: eh.kx.STICKER,
                      children: em.intl.string(em.t.nf1s3u),
                  })
                : null,
            e_ = (0, l.jsx)(ig, {
                id: t8.k1,
                "aria-controls": t8.Do,
                "aria-selected": $ === eh.kx.EMOJI,
                isActive: $ === eh.kx.EMOJI,
                viewType: eh.kx.EMOJI,
                children: em.intl.string(em.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ed.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(k.nE, {
                className: s()(ip.T8, ek),
                targetRef: n,
                position: M,
                align: L,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(ip.V6, { [ip.D0]: !es, [ip.zw]: "left" === L }),
                        ref: F,
                        style: { height: q },
                        role: "dialog",
                        "aria-label": em.intl.string(em.t.Utlwvi),
                        children: t
                            ? (0, l.jsx)("div", {
                                  className: ip.jP,
                                  style: { [L]: 0 },
                                  ref: K,
                                  children: (0, l.jsxs)("div", {
                                      className: ip.FG,
                                      children: [
                                          (0, l.jsx)("div", {
                                              className: ip.iT,
                                              onMouseDown: Q,
                                              children: (0, l.jsx)("div", { className: ip.Di, "aria-hidden": !0 }),
                                          }),
                                          es
                                              ? (0, l.jsxs)("nav", {
                                                    className: ip.C$,
                                                    children: [
                                                        (0, l.jsxs)("div", {
                                                            className: ip.CT,
                                                            role: "tablist",
                                                            "aria-label": em.intl.string(em.t["2j4Vgd"]),
                                                            children: [
                                                                e_,
                                                                ej,
                                                                eT,
                                                                X &&
                                                                    eN &&
                                                                    (0, l.jsx)(ig, {
                                                                        id: t8.N6,
                                                                        "aria-controls": t8.AA,
                                                                        "aria-selected": $ === eh.kx.SOUNDBOARD,
                                                                        isActive: $ === eh.kx.SOUNDBOARD,
                                                                        viewType: eh.kx.SOUNDBOARD,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: ip.sd,
                                                                            children: [
                                                                                em.intl.string(np.default.BYt55g),
                                                                                null != eC &&
                                                                                    (0, l.jsx)(g.E, {
                                                                                        type: "new",
                                                                                        variant: "primary",
                                                                                    }),
                                                                            ],
                                                                        }),
                                                                    }),
                                                            ],
                                                        }),
                                                        ec || null != ef
                                                            ? (0, l.jsxs)("div", {
                                                                  className: ip.hE,
                                                                  children: [
                                                                      null != ef
                                                                          ? (0, l.jsx)(nS.A, { options: ef })
                                                                          : null,
                                                                      ec
                                                                          ? (0, l.jsx)(nx, {
                                                                                channel: O,
                                                                                canAddStickers: !0 === er,
                                                                                closePopout: eg,
                                                                            })
                                                                          : null,
                                                                  ],
                                                              })
                                                            : null,
                                                    ],
                                                })
                                              : null,
                                          $ === eh.kx.STICKER && er
                                              ? (0, l.jsx)(im, {
                                                    isLoading: Y,
                                                    channel: O,
                                                    containerWidth: 544,
                                                    onSelectSticker: A,
                                                    closePopout: eg,
                                                    combinedSearch: eE,
                                                    defaultSearchPlaceholder: ey,
                                                    ref: (e) => {
                                                        B.current = e;
                                                    },
                                                })
                                              : null,
                                          $ === eh.kx.GIF && ei
                                              ? (0, l.jsx)(lf, { onSelectGIF: a, hideFavorites: r })
                                              : null,
                                          $ === eh.kx.EMOJI || P.expressionPicker?.onlyEmojis === !0
                                              ? (0, l.jsx)(nE.A, {
                                                    hasTabWrapper: !0,
                                                    persistSearch: !0,
                                                    channel: O,
                                                    containerWidth: 544,
                                                    pickerIntention: ea,
                                                    showAddEmojiButton: !es && ec,
                                                    showOptionsButton: !es,
                                                    closePopout: eg,
                                                    onSelectEmoji: f,
                                                    ref: (e) => {
                                                        B.current = e;
                                                    },
                                                    isViewingEmojiPacks: eu,
                                                    onViewEmojiPacksChange: eo ? G.ke : void 0,
                                                    combinedSearch: eS,
                                                    defaultSearchPlaceholder: ey,
                                                })
                                              : null,
                                          $ === eh.kx.SOUNDBOARD
                                              ? (0, l.jsx)("div", {
                                                    className: ip.z,
                                                    children: (0, l.jsx)(_.A, {
                                                        guildId: O.guild_id,
                                                        channel: O,
                                                        containerWidth: 544,
                                                        onClose: eg,
                                                        onSelect: ev,
                                                        analyticsSource: "expression-picker",
                                                        renderHeader: (e) =>
                                                            (0, l.jsx)("div", { className: ip.BG, children: e }),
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
function iS(e) {
    return (0, nn.G)("expression_picker") ? (0, l.jsx)(ix, { ...e }) : (0, l.jsx)(nt, { ...e });
}
