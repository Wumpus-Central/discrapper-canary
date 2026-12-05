n.d(t, { A: () => rL });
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
    y = n(761929),
    E = n(149468),
    C = n(263775),
    A = n(577383),
    I = n(200589),
    b = n(490035),
    v = n(156880),
    N = n(803901),
    k = n(750506),
    T = n(267102),
    j = n(704591),
    _ = n(202902),
    R = n(256449),
    O = n(898578),
    w = n(649852),
    P = n.n(w),
    L = n(462180),
    M = n(319060),
    D = n(289873),
    U = n(212245),
    V = n(793574),
    F = n(688810),
    G = n(850992),
    W = n(151271),
    B = n(887695),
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
                        l !== Y.t.GRID_NAVIGATOR_EVENT && h({ type: X.n.SET_FOCUSED_POSITION, x: t, y: n });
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
let ep = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_CATEGORY_LIST_PADDING),
    eg = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_SIZE),
    ex = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_CATEGORY_ICON_MARGIN),
    eS = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_CATEGORY_UNICODE_ICON_SIZE),
    ey = (0, q.xI)(M.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_SIZE),
    eE = (0, q.xI)(M.A.STICKERS_CONSTANTS_CATEGORY_SEPARATOR_MARGIN_VERTICAL),
    eC = [ep, ep, ep, ep],
    eA = (eg + ex) * 2 + ep,
    eI = ey + 2 * eE;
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
        u = G.bM.useStore((e) => e.activeCategoryIndex),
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
                c = (0, W.RQ)((e) => "" !== e.searchQuery),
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
                            y = null != S && x.type === Z.Z2.GUILD && S.type !== Z.Z2.GUILD,
                            E = x.type === Z.Z2.PACK,
                            C = "",
                            A = null;
                        if (x.type === Z.Z2.GUILD || x.type === Z.Z2.EMPTY_GUILD_UPSELL) {
                            let e = eo.A.getGuild(x.id);
                            null != e &&
                                ((o = e.id),
                                (C = e.name),
                                (A = (0, l.jsx)(er.A, { guild: e, isSelected: p, isLocked: !0 === x.isNitroLocked })));
                        } else if (E) {
                            let e = O.A.getStickerPack(x.id);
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
                                                className: s()(ef._0, { [ef.ND]: E, [ef.Ms]: g && E }),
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
                                    y ? (0, l.jsx)("hr", { className: ef.ny }, "separator") : null,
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
                        null == t || o(e + t.height - ey < a);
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
        store: G.bM,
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
    eT = n(43990),
    ej = n(403581),
    e_ = n(694080),
    eR = n(82498),
    eO = n(823894),
    ew = n(682901),
    eP = n(768857);
function eL() {
    (z.default.track(ed.HAw.PREMIUM_PROMOTION_OPENED, { location_section: ed.JJy.EMPTY_STICKER_PICKER_UPSELL }),
        (0, Q.U)(!0));
}
function eM(e) {
    let { className: t } = e;
    (0, R.XQ)();
    let { analyticsLocations: n } = (0, F.Ay)(V.A.EMPTY_STATE),
        r = (0, d.yK)([O.A], () => eO.vX.map((e) => O.A.getStickerById(e)));
    return (
        i.useEffect(() => {
            (z.default.track(ed.HAw.PREMIUM_UPSELL_VIEWED, {
                type: ew.e.EMPTY_STICKER_PICKER_UPSELL,
                source: { section: ed.JJy.EMPTY_STICKER_PICKER_UPSELL },
                location_stack: n,
            }),
                (0, e_.sq)(ed.U7l.PREMIUM_UPSELL_VIEWED, n, () => (0, eR.uq)(ew.e.EMPTY_STICKER_PICKER_UPSELL)));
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
var eF = n(404778),
    eG = n(537652),
    eW = n(962125),
    eB = n(286509),
    eK = n(414872),
    eH = n(463057),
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
        { analyticsLocations: c } = (0, F.Ay)(),
        h = (0, d.bG)([eo.A], () => eo.A.getGuild(n)),
        { canManageAllExpressions: m } = (0, eX.nr)(h),
        f = null != h && 0 === (0, eY.aG)(h.premiumTier) && !h.features.has(ed.GuildFeatures.MORE_STICKERS);
    return (i.useEffect(() => {
        m &&
            f &&
            a &&
            ((0, E.zV)(ed.HAw.PREMIUM_GUILD_UPSELL_VIEWED, {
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
                          children: em.intl.format(em.t.AXWla1, { count: (0, eY.aG)(ed.TVA.TIER_1) }),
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
                              ((0, W.v8)(), eZ.A.open(n, ed.BEX.STICKERS, u));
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
        { analyticsLocations: h } = (0, F.Ay)(V.A.STICKER_PICKER),
        [m, f] = i.useState(!1),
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
                    type: ew.e.STICKER_PICKER_FLOATING_UPSELL,
                    location: d,
                    location_stack: h,
                }),
                (0, e_.sq)(ed.U7l.PREMIUM_UPSELL_VIEWED, h, () => (0, eR.uq)(ew.e.STICKER_PICKER_FLOATING_UPSELL)));
        }, [d, h, t, x]),
        t || u.Fr)
    )
        return { onScroll: g, upsell: null };
    let S = em.intl.format(em.t.eontIh, {
            nitroTierName: (0, eH.Dd)(ew.PremiumTypes.TIER_2),
            onClick: () => {
                (z.default.track(ed.HAw.PREMIUM_PROMOTION_OPENED, {
                    location_section: ed.JJy.STICKER_PICKER_FLOATING_UPSELL,
                }),
                    (0, Q.U)(!0));
            },
        }),
        y = (0, eH.LE)((0, e5.qD)(), ew.pe.TIER_2) ?? em.intl.string(em.t.BmJkbd);
    return {
        onScroll: g,
        upsell: (0, l.jsx)(e8.d, {
            className: c,
            showUpsell: x,
            text: S,
            button: y,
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
let te = (0, q.xI)(M.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_PRIMARY_DIMENSIONS),
    tt = (0, q.xI)(M.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_SECONDARY_DIMENSIONS),
    tn = i.memo(function (e) {
        let { stickersGrid: t } = e,
            n = G.bM.useStore((e) => e.inspectedExpressionPosition),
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
                    let i = O.A.getStickerPack(e.pack_id);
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
            stickerClassName: y,
            stickerDescriptors: E,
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
        O = i.useMemo(() => ({ width: A, height: A, padding: C }), [C, A]),
        [w, P] = (0, ts.A)(null, 300);
    return (0, l.jsx)("div", {
        className: tu.nM,
        style: R,
        ...u?.(S),
        children: E.map((e) => {
            let u = e.visibleRowIndex === d?.rowIndex && e.columnIndex === d?.columnIndex,
                c = e.type === Z.op.STICKER && b && u,
                E = (0, a.throttle)(() => {
                    h?.current === !0 || p?.current === !0 || u || g?.(e);
                }, 250),
                { ref: C, tabIndex: _, onFocus: R, ...L } = o?.(e.columnIndex, S) ?? {};
            switch (e.type) {
                case Z.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...L,
                            children: (0, l.jsxs)(f.D, {
                                "aria-label": e.name,
                                className: s()(tu.wP, y, { [tu.Kj]: u }),
                                innerRef: C,
                                tabIndex: _,
                                onFocus: R ?? E,
                                onMouseMove: E,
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
                        { ...L, key: e.sticker.id },
                        (0, l.jsxs)(f.D, {
                            className: s()(tu.yI, y, { [tu.PV]: u, [tu.TV]: w === e.sticker.id }),
                            innerRef: C,
                            tabIndex: _,
                            onFocus: R ?? E,
                            onMouseMove: E,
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
let tm = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tf = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    tp = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    tg = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    tx = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tS = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_BOTTOM),
    ty = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    tE = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    tC = (0, q.xI)(M.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    tA = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    tI = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    tb = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    tv = tA + 2 + tb,
    tN = tI + 2 + tb,
    tk = [tp, tx, tS, ty],
    tT = [tg, tx, tS, ty],
    tj = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    t_ = "sticker-search-nitro",
    tR = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function tO(e) {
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
function tw(e, t) {
    return null != t && 0 !== t.sendableWithPremium.length && e === +(t.sendable.length > 0);
}
function tP(e, t) {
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
            rowCount: m,
            rowCountBySection: f,
            stickersCategories: p,
            stickersGrid: g,
            channel: x,
            ref: S,
        } = e,
        y = i.useRef(!1),
        E = i.useRef(null),
        [C, A] = G.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], L.x),
        { analyticsLocations: I } = (0, F.Ay)(V.A.STICKER_PICKER),
        b = (0, W.RQ)((e) => e.searchQuery),
        v = (0, d.bG)([O.A], () => O.A.getPremiumPacks()),
        N = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        k = eH.Ay.canUseCustomStickersEverywhere(N),
        [T, j] = i.useState(0),
        {
            renderRow: _,
            renderSection: R,
            renderSectionFooter: w,
            sectionFooterHeight: P,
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
                    activeSectionIndex: y,
                } = e,
                E = (0, U.p)(),
                { handleStickerInspect: C, handleSelect: A } = (function (e) {
                    let { onSelectSticker: t, channel: n, currentUser: l } = e,
                        r = (0, U.p)(),
                        s = (0, W.RQ)((e) => e.searchQuery);
                    return {
                        handleStickerInspect: i.useCallback((e) => {
                            let { visibleRowIndex: t, columnIndex: n, gridSectionIndex: l } = e;
                            (G.bM.setActiveCategoryIndex(l),
                                G.bM.setInspectedExpressionPosition(n, t, Y.t.MOUSE_EVENT),
                                e.type === Z.op.STICKER && G.bM.setSearchPlaceholder(e.sticker.name));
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
                            r = null != i && (tw(i, p) || (null == p && f[i]?.isNitroLocked === !0));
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
                            i = tw(e, p),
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
                                location: E?.location,
                                tab: eh.kx.STICKER,
                                collapsed: !i,
                                sticker_pack_id: n ? e : null,
                            }),
                            v(l));
                    },
                    [E, t, v],
                ),
                R = i.useCallback(
                    (e) => {
                        let n = f[e];
                        if (null != p) {
                            let { sendable: n, sendableWithPremium: i } = p;
                            if (0 === e && n.length > 0) return null;
                            if (tw(e, p)) {
                                let n = y === e;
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
                            r = s()(th.jH, th.M0, { [th.RA]: i && y !== e, [th.sp]: i && y === e });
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
                                let e = O.A.getStickerPack(n.id);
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
                    [y, t, p, f, _],
                ),
                w = i.useCallback(
                    (e) => {
                        if (null != p) {
                            let { sendable: t, sendableWithPremium: n } = p;
                            return 0 === e && t.length > 0
                                ? 0
                                : tw(e, p)
                                  ? tC + 16
                                  : tC + (t.length > 0 && n.length > 0 ? tE : 0);
                        }
                        return tC + 16 * (f[e]?.isNitroLocked === !0);
                    },
                    [p, f],
                );
            return {
                renderRow: N,
                renderSection: j,
                renderSectionHeader: R,
                sectionHeaderHeight: w,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return tw(e, p)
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
                        if (null != p) return tw(e, p) ? 33 : 41 * !!tP(e, p);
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
            isScrolling: y,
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
        { onScroll: q, upsell: Q } = e3({
            canUseStickersEverywhere: k,
            listRef: E,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: D,
            sectionFooterHeight: P,
        });
    i.useEffect(() => {
        q(E.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [q, f]);
    let X = (0, B.Fk)({
            activeCategoryIndex: C,
            isScrolling: y,
            listRef: E,
            onActiveCategoryIndexChange: G.bM.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: b,
        }),
        J = i.useCallback((e) => {
            let t = E.current?.getSectionDescriptors();
            null == t ||
                j(
                    Math.max(
                        t.findLastIndex((t) => t.offset.top <= e),
                        0,
                    ),
                );
        }, []);
    i.useLayoutEffect(() => {
        J(E.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [J, r, f]);
    let en = i.useCallback(
        (e) => {
            (X(e), J(e), q(e));
        },
        [X, q, J],
    );
    return (
        (0, B.FV)({ searchQuery: b, activeCategoryIndex: C, listRef: E }),
        i.useImperativeHandle(
            S,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.scrollTo(...t);
                },
                scrollToSync: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.scrollToSync(...t);
                },
                getRowDescriptors: () => E.current?.getRowDescriptors() ?? [],
                getSectionDescriptors: () => E.current?.getSectionDescriptors() ?? [],
                scrollToSectionTop: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.scrollToSectionTop(...t);
                },
                scrollRowIntoView: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.scrollRowIntoView(...t);
                },
                getScrollerNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.getScrollerNode(...t);
                },
                scrollIntoViewNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.scrollIntoViewNode(...t);
                },
                getListDimensions: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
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
                                ? (0, l.jsx)(eG.A, {
                                      message: em.intl.string(em.t["zc+LQd"]),
                                      className: th.__invalid_noSearchResultsContainer,
                                      suggestions: (0, l.jsx)(tO, { onSuggestionClick: (e) => (0, W.Ri)(e, !0) }),
                                  })
                                : (0, l.jsx)(eW.A, {
                                      role: "none presentation",
                                      listPadding: null != r ? tT : tk,
                                      onScroll: en,
                                      renderRow: _,
                                      renderSection: R,
                                      renderSectionHeader: M,
                                      renderSectionFooter: w,
                                      rowCount: m,
                                      rowCountBySection: f,
                                      rowHeight: n > tm ? tv : tN,
                                      sectionHeaderHeight: D,
                                      sectionFooterHeight: P,
                                      stickyHeaders: !0,
                                      ref: E,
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
        { searchQuery: d, isSearchSuggestion: h } = (0, W.RQ)(
            (e) => ({ searchQuery: e.searchQuery, isSearchSuggestion: e.isSearchSuggestion }),
            L.x,
        ),
        m = G.bM.useStore((e) => e.searchPlaceholder),
        [f, p] = G.bM.useStore((e) => [e.inspectedExpressionPosition, e.hasInteracted], L.x),
        g = i.useCallback(
            (e) => {
                (G.bM.setActiveCategoryIndex("" === e ? 0 : -1),
                    G.bM.setInspectedExpressionPosition(0, 0),
                    G.bM.setSearchPlaceholder(null),
                    (0, W.Ri)(e),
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
                placeholder: m ?? (u ? (s ?? em.intl.string(em.t.dt5h1C)) : em.intl.string(em.t["Pck/4U"])),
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
                          ? { "aria-activedescendant": (0, tM.Aq)(eO.lq, f.columnIndex, f.rowIndex) }
                          : void 0),
                },
            }),
        })
    );
};
var tF = n(633014),
    tG = n(984539),
    tW = n(970099);
let tB = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    tK = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_LEFT),
    tH = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    tz = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    tq = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    tQ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    t$ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    tZ = tQ + 2,
    tX = t$ + 2,
    tY = P()($.Qz, 200),
    tJ = P()($.HA, 200);
function t0(e) {
    let { containerWidth: t, channel: r, onSelectSticker: s, closePopout: a, ref: o } = e,
        { location: u } = (0, U.p)(),
        { analyticsLocations: c } = (0, F.Ay)(V.A.STICKER_PICKER),
        h = i.useRef(null),
        f = i.useRef(null),
        p = i.useRef(null),
        g = (0, Q.P)((e) => e.showPremiumUpsell),
        [x, S] = (0, W.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], L.x),
        y = i.useRef("");
    i.useImperativeHandle(o, () => ({ onPickerOpen: eo }));
    let E = (0, R.pD)(r),
        C = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        A = eV(E, C, r),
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
        _ = (0, d.cf)([O.A], () => O.A.getAllGuildStickers()),
        { sendable: w = [], sendableWithPremium: P = [] } = k ?? {},
        M = w.length + P.length,
        D = i.useCallback(
            (e) => {
                ("" === x ? (0, $.ry)(e) : (0, $.nQ)(e, x, M), s(e.sticker, Z.D6.STICKER_PICKER));
            },
            [s, x, M],
        ),
        q = null != b && b > tB,
        {
            rowCount: X,
            rowCountBySection: Y,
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
            store: G.bM,
            setInspectedStickerPosition: G.bM.setInspectedExpressionPosition,
            gridNavigatorId: eO.lq,
        });
    function eo() {
        let e = r.getGuildId(),
            n = [];
        null !== e && (n = O.A.getStickersByGuildId(e) ?? []);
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
                (G.bM.resetStoreState(), (0, Q.U)(!1));
            },
            [],
        ),
        i.useEffect(() => {
            ("" === y.current && "" !== x && (0, $.Fg)(), (y.current = x));
        }, [x]),
        i.useEffect(() => {
            0 === M ? tY(x) : tJ(x, M, S);
        }, [x, M, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsxs)(F.f5, {
            value: c,
            children: [
                (0, l.jsx)("div", {
                    className: tW.wx,
                    children: (0, l.jsx)(tV, { ref: p, onKeyDown: es, stickersListRef: f, channel: r }),
                }),
                I
                    ? (0, l.jsx)(eM, { className: tW.p$ })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)("div", {
                                  ref: h,
                                  className: tW.AD,
                                  id: eO.lq,
                                  ...er,
                                  children:
                                      null != b
                                          ? (0, l.jsx)(tL, {
                                                ref: f,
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
                                                stickersCategories: A,
                                                stickersGrid: ee,
                                                channel: r,
                                            })
                                          : null,
                              }),
                              (0, l.jsx)(ev, { stickersListRef: f, stickersCategories: A }),
                          ],
                      }),
                g && (0, l.jsx)(tG.A, { onUpsellClicked: a }),
            ],
        })
    );
}
let t1 = function (e) {
    let { ref: t, ...n } = e;
    return (
        (0, R.XQ)(),
        (0, l.jsx)("div", {
            className: tW.iE,
            id: eO.GX,
            "aria-labelledby": eO.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(D.y, { className: tW.Mz }) : (0, l.jsx)(t0, { ...n, ref: t }),
        })
    );
};
var t2 = n(964404),
    t5 = n(712687),
    t8 = n(188567),
    t3 = n(49999),
    t6 = n(732139),
    t4 = n(307731),
    t7 = n(818625);
let t9 = 498 + t6.as.MEDIUM,
    ne = i.memo(function (e) {
        let { isActive: t, className: n, viewType: i, autoFocus: r = !1, "aria-controls": a, ...o } = e;
        return (0, l.jsx)(f.D, {
            role: "tab",
            autoFocus: r,
            "aria-controls": t ? a : void 0,
            ...o,
            onClick: () => {
                (E.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: i, badged: !1 }), (0, W.U)(i));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(n, t7.oi, t7.pc, { [t7.Mv]: t }),
        });
    }),
    nt = i.memo(function (e) {
        let {
                returnRef: t,
                positionTargetRef: n,
                hideGifFavorites: r,
                onSelectGIF: a,
                onSelectEmoji: f,
                onSelectSticker: w,
                onSelectSound: P,
                channel: L,
                type: M,
                position: D,
                align: U,
                positionLayerClassName: V,
                closeOnModalOuterClick: F = !1,
                parentModalKey: G,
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
                    f = (0, y.A)({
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
                orientation: "left" === U ? y.R.HORIZONTAL_RIGHT : y.R.HORIZONTAL_LEFT,
            }),
            $ = (0, W.RQ)((e) => e.activeView),
            Z = (0, R.ZO)(L),
            { renderWindow: X, windowDispatch: Y } = i.useContext(T.Ay),
            J = (0, d.bG)([O.A], () => !O.A.hasLoadedStickerPacks),
            ee = (0, j.t)({ location: "expression_picker" }),
            et = (0, b.H)("expression_picker");
        i.useEffect(() => {
            et && (0, v.Fp)();
        }, [et]);
        let en = (0, W.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            el = (0, d.bG)([t5.A], () => t5.A.isOpen()),
            ei = null != G,
            er = (0, m.LA)(G ?? ""),
            es = M.gifs?.allowSending && !u.Fr && null != a,
            ea = M.stickers?.allowSending && null != w,
            eo = !M.expressionPicker?.onlyEmojis && (es || ea),
            eu = M.expressionPicker?.emojiIntention ?? t4.EmojiIntention.CHAT,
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
                        (0, W.v8)());
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && t8._.dispatchToLastSubscribed(ed.jej.TEXTAREA_FOCUS);
                },
                [F, er, ei, el],
            ),
            ex = i.useCallback(() => {
                (0, W.v8)();
            }, []);
        (i.useLayoutEffect(() => {
            function e() {
                $ === eh.kx.GIF && (0, W.v8)();
            }
            return (
                X.addEventListener("mousedown", eg),
                X.addEventListener("contextmenu", eg),
                Y.subscribe(ed.jej.POPOUT_CLOSE, ex),
                t8._.subscribe(ed.jej.CLOSE_GIF_PICKER, e),
                () => {
                    (X.removeEventListener("mousedown", eg),
                        X.removeEventListener("contextmenu", eg),
                        Y.unsubscribe(ed.jej.POPOUT_CLOSE, ex),
                        t8._.unsubscribe(ed.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [$, ex, eg, X, Y]),
            (0, p.tj)(B, { returnRef: t }));
        let [eS, ey] = (0, C.kn)(ee ? [h.M.SOUNDMOJI_BADGE] : []),
            [eE, eC] = i.useState(!1);
        (i.useEffect(() => {
            $ === eh.kx.SOUNDBOARD && eC(!0);
        }, [$]),
            i.useEffect(
                () => () => {
                    eE && ey(t3.i.TAKE_ACTION);
                },
                [eE, ey],
            ),
            i.useEffect(() => {
                (0, W.Ri)("");
            }, []),
            i.useEffect(() => {
                ((!ei && (0, m.ue)()) || (ei && !er)) && (0, W.v8)();
            }, [er, ei]),
            i.useEffect(() => {
                null != z.current &&
                    !K.current &&
                    ($ === eh.kx.EMOJI
                        ? H?.current?.onPickerOpen != null && (H?.current?.onPickerOpen(), (K.current = !0))
                        : $ === eh.kx.STICKER
                          ? H?.current?.onPickerOpen == null || J || (H?.current?.onPickerOpen(), (K.current = !0))
                          : (E.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_OPENED, {
                                width: z.current.offsetWidth,
                                tab: $,
                                badged: !1,
                            }),
                            (K.current = !0)));
            }));
        let eA = i.useCallback((e, t) => P?.(e, "soundboard_picker", t), [P]),
            eI = M.soundmoji?.allowSending === !0 && null != P,
            eb = "left" === U ? "right" : "left",
            ev = null != V ? V : "left" === U ? t7.sj : t7.Jg,
            eN = es
                ? (0, l.jsx)(ne, {
                      id: t6.g9,
                      "aria-controls": t6.ni,
                      "aria-selected": $ === eh.kx.GIF,
                      isActive: $ === eh.kx.GIF,
                      viewType: eh.kx.GIF,
                      children: em.intl.string(em.t["6gUTsS"]),
                  })
                : null,
            ek = ea
                ? (0, l.jsx)(ne, {
                      id: eO.LD,
                      "aria-controls": eO.GX,
                      "aria-selected": $ === eh.kx.STICKER,
                      isActive: $ === eh.kx.STICKER,
                      autoFocus: !Z,
                      viewType: eh.kx.STICKER,
                      children: (0, l.jsx)("div", { className: t7.dG, children: em.intl.string(em.t.nf1s3u) }),
                  })
                : null,
            eT = (0, l.jsx)(ne, {
                id: t6.k1,
                "aria-controls": t6.Do,
                "aria-selected": $ === eh.kx.EMOJI,
                isActive: $ === eh.kx.EMOJI,
                viewType: eh.kx.EMOJI,
                children: em.intl.string(em.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ed.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(k.nE, {
                className: s()(t7.T8, ev),
                targetRef: n,
                position: D,
                align: U,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(t7.V6, { [t7.D0]: !eo }),
                        ref: B,
                        role: "dialog",
                        "aria-label": em.intl.string(em.t.Utlwvi),
                        children: t
                            ? (0, l.jsxs)("div", {
                                  className: t7.jP,
                                  style: { width: null == q ? void 0 : q, [U]: 0 },
                                  ref: z,
                                  children: [
                                      (0, l.jsx)("div", { className: t7.Di, onMouseDown: Q, style: { [eb]: -2 } }),
                                      (0, l.jsxs)("div", {
                                          className: s()(t7.FG, { [t7.$D]: ef }),
                                          children: [
                                              ep
                                                  ? (0, l.jsx)("nav", {
                                                        className: t7.C$,
                                                        children: (0, l.jsxs)("div", {
                                                            className: t7.CT,
                                                            role: "tablist",
                                                            "aria-label": em.intl.string(em.t["2j4Vgd"]),
                                                            children: [
                                                                eN,
                                                                ek,
                                                                eT,
                                                                ee &&
                                                                    eI &&
                                                                    (0, l.jsx)(ne, {
                                                                        id: t6.N6,
                                                                        "aria-controls": t6.AA,
                                                                        "aria-selected": $ === eh.kx.SOUNDBOARD,
                                                                        isActive: $ === eh.kx.SOUNDBOARD,
                                                                        viewType: eh.kx.SOUNDBOARD,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: t7.sd,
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
                                                        channel: L,
                                                        containerWidth: q,
                                                        onSelectSticker: w,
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
                                              $ === eh.kx.EMOJI || M.expressionPicker?.onlyEmojis === !0
                                                  ? (0, l.jsx)(A.default, {
                                                        hasTabWrapper: !0,
                                                        persistSearch: !0,
                                                        channel: L,
                                                        containerWidth: q,
                                                        emojiSize: null != q && q < t9 ? t6.as.MEDIUM : t6.as.LARGE,
                                                        pickerIntention: eu,
                                                        showAddEmojiButton: null == L || null != L.guild_id,
                                                        closePopout: ex,
                                                        onSelectEmoji: f,
                                                        ref: (e) => {
                                                            H.current = e;
                                                        },
                                                        isViewingEmojiPacks: ef,
                                                        onViewEmojiPacksChange: ec ? W.ke : void 0,
                                                    })
                                                  : null,
                                              $ === eh.kx.SOUNDBOARD
                                                  ? (0, l.jsx)("div", {
                                                        className: t7.z,
                                                        children: (0, l.jsx)(_.A, {
                                                            guildId: L.guild_id,
                                                            channel: L,
                                                            containerWidth: q,
                                                            onClose: ex,
                                                            onSelect: eA,
                                                            analyticsSource: "expression-picker",
                                                            renderHeader: (e) =>
                                                                (0, l.jsx)("div", { className: t7.BG, children: e }),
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
    ni = n(497685),
    nr = n(336807),
    ns = n(265872),
    na = n(165862),
    no = n(477782),
    nu = n(460905),
    nc = n(408278),
    nd = n(663341),
    nh = n(121681),
    nm = n(492494),
    nf = n(576705),
    np = n(802455);
function ng(e, t) {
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
var nx = n(522174);
function nS(e) {
    let { channel: t, guildId: n, closePopout: r } = e,
        s = i.useRef(null),
        { location: a } = (0, U.p)(),
        { openFilePicker: o, loading: u, isOverlay: c, fileInput: h } = (0, np.a)({ channel: t, closePopout: r }),
        m = (0, d.bG)([eo.A, nh.Ay], () =>
            (function (e, t, n) {
                let l = t.getGuild(e);
                if (null == l) return !0;
                let i = n.getGuildEmoji(e).filter((t) => !t.managed && !(0, nm.Eg)(t, e)),
                    r = i.filter((e) => e.animated).length,
                    s = (0, eY.sN)(l);
                return i.length - r < s || r < s;
            })(n, eo.A, nh.Ay),
        ),
        f = (0, d.bG)([eo.A, O.A], () => {
            var e, t;
            let l;
            return (
                (e = eo.A),
                (t = O.A),
                null == (l = e.getGuild(n)) || t.getStickersByGuildId(n).length < (0, eY.aG)(l.premiumTier, l)
            );
        }),
        p = em.intl.string(nx.default.PwbnCt);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(ns.Y, {
                targetElementRef: s,
                position: "bottom",
                align: "right",
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return (0, l.jsx)(na.W, {
                        navId: "expression-picker-add",
                        onClose: t,
                        onSelect: void 0,
                        "aria-label": em.intl.string(em.t.OYkgVk),
                        children: (0, l.jsxs)(no.rX, {
                            children: [
                                (0, l.jsx)(no.Dr, {
                                    id: "add-emoji",
                                    label: em.intl.string(em.t.iMJO37),
                                    iconLeft: nu.ReactionIcon,
                                    leadingAccessory: { type: "icon", icon: nu.ReactionIcon },
                                    subtext: c ? em.intl.string(em.t.RMbedC) : m ? void 0 : p,
                                    disabled: u || c || !m,
                                    action: () => {
                                        (t(), o());
                                    },
                                }),
                                (0, l.jsx)(no.Dr, {
                                    id: "add-sticker",
                                    label: em.intl.string(em.t["+nEuqr"]),
                                    iconLeft: el.StickerIcon,
                                    leadingAccessory: { type: "icon", icon: el.StickerIcon },
                                    subtext: f ? void 0 : p,
                                    disabled: !f,
                                    action: () => {
                                        (t(), ng(n, a));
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
                            children: (0, l.jsx)(nc.K, {
                                ...e,
                                icon: nd.PlusLargeIcon,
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
function ny(e) {
    let { channel: t, canAddStickers: n, closePopout: i } = e,
        r = t.guild_id,
        s = (0, d.bG)([eo.A, nf.A], () => n && null != r && (0, eX.ie)(eo.A.getGuild(r), nf.A).canCreateExpressions);
    return null != r && s
        ? (0, l.jsx)(nS, { channel: t, guildId: r, closePopout: i })
        : (0, l.jsx)(np.A, { channel: t, closePopout: i });
}
var nE = n(728655),
    nC = n(922618),
    nA = n(580055),
    nI = n(646514),
    nb = n(477155),
    nv = n(996566),
    nN = n(202863),
    nk = n(884037),
    nT = n(821102),
    nj = n(249929),
    n_ = n(710790);
let nR = (0, n(268218).qT)({
    createPromise: () =>
        Promise.all([n.e(863259), n.e(679211), n.e(652212), n.e(687142), n.e(781998), n.e(272441), n.e(440817)]).then(
            n.bind(n, 747765),
        ),
    webpackId: 747765,
    name: "FavoriteGIFCategoriesTakeover",
    renderLoader: () => null,
});
var nO = n(740527),
    nw = n(34690),
    nP = n(134190);
let nL = [];
function nM(e) {
    let {
            className: t,
            padding: n,
            category: r,
            favorites: s,
            onSelectGIF: a,
            onSelectSuggestion: o,
            analyticsLocation: u,
        } = e,
        c = (0, nv.rM)(),
        d = i.useMemo(() => s.filter((e) => c[e.url]?.categoryIds.includes(r.id) === !0), [s, c, r.id]),
        h = i.useMemo(() => (0, nw.AI)(u), [u]);
    return 0 === d.length
        ? (0, l.jsx)(eG.A, { message: em.intl.string(em.t.QivJT2), className: nP.I })
        : (0, l.jsx)(
              nk.Ay,
              {
                  className: t,
                  padding: n,
                  itemGutter: nO.j$,
                  data: d,
                  onSelectGIF: a,
                  resultType: ed.dD.FAVORITES,
                  resultQuery: "",
                  query: "",
                  searchOffset: 0,
                  searchLimit: null,
                  searchTotalResults: d.length,
                  suggestions: nL,
                  onSelectSuggestion: o,
                  analyticsLocation: h,
              },
              r.id,
          );
}
n(321073);
var nD = n(516521),
    nU = n(555704),
    nV = n(238399),
    nF = n(25277),
    nG = n(327143),
    nW = n(546117),
    nB = n(620632),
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
var nX = n(358726);
let nY = (0, q.xI)(nI.A.space.PX_40),
    nJ = (0, q.xI)(nI.A.space.PX_16),
    n0 = (0, q.xI)(nI.A.space.PX_8),
    n1 = (0, q.xI)(nI.A.space.PX_8),
    n2 = (0, q.xI)(nI.A.space.PX_64),
    n5 = n2 + 2 * (n1 + 1) + 2 * n0,
    n8 = { top: 0, bottom: n5, left: nJ, right: nJ },
    n3 = { ...n8, bottom: n0 },
    n6 = ":skeleton:",
    n4 = "gif-favorites";
function n7(e, t) {
    return `${e.id}:${"gif" === t.kind ? (0, nO.se)(t.gif) : `category:${t.tile.categoryId}`}`;
}
function n9(e) {
    return e.map((e, t) => ({ kind: "gif", gif: e, index: t }));
}
let le = [];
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
            className: s()(nX.BA, { [nX.tS]: r.start, [nX.Yp]: r.end }),
            onWheel: c,
            children: (0, l.jsx)(nD.zC, {
                ref: n,
                orientation: "horizontal",
                className: nX.Te,
                onScroll: u,
                children: t,
            }),
        })
    );
}
function ln(e) {
    return i.useCallback(
        () =>
            (0, l.jsx)("div", {
                className: nX.Jm,
                children: (0, l.jsx)(ek.E, {
                    variant: "body-sm/semibold",
                    color: "text-overlay-light",
                    lineClamp: 1,
                    children: e,
                }),
            }),
        [e],
    );
}
let ll = i.memo(function (e) {
        let { category: t, isSelected: n, imagePool: r, videoPool: a, onSelect: o } = e,
            u = i.useCallback(() => o(t.name), [o, t.name]),
            c = ln(t.name);
        return (0, l.jsx)("div", {
            className: s()(nX.z9, { [nX.Q3]: n }),
            children: (0, l.jsx)(nk.uG, {
                item: t,
                index: 0,
                format: t.format,
                src: t.src,
                coords: { position: "absolute", top: 0, left: 0, width: 112, height: n2 },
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
    }),
    li = i.memo(function (e) {
        let { tile: t, coords: n, isFocused: r, imagePool: s, videoPool: a, onSelect: o } = e,
            u = i.useCallback(() => o(t.categoryId), [o, t.categoryId]),
            c = ln(t.name),
            d = i.useMemo(
                () => ({ type: ed.dD.FAVORITES, name: t.name, src: t.src, format: t.format }),
                [t.name, t.src, t.format],
            );
        return (0, l.jsx)("div", {
            className: nX.$3,
            style: n,
            children: (0, l.jsx)(
                nk.uG,
                {
                    item: d,
                    index: 0,
                    format: t.format,
                    src: t.src,
                    coords: { position: "absolute", top: 0, left: 0, width: n.width, height: n.height },
                    onClick: u,
                    renderExtras: c,
                    focused: r,
                    imagePool: s,
                    videoPool: a,
                    "aria-label": t.name,
                },
                `${t.format}:${t.src}`,
            ),
        });
    });
function lr(e) {
    var t;
    let n,
        r,
        a,
        o,
        {
            hideFavorites: u = !1,
            favorites: c,
            onSelectGIF: h,
            selectedCategory: m,
            categoryTitle: f,
            onSelectCategory: p,
            onSelectFavoriteCategory: g,
            onManageFavoriteCategories: S,
            manageFavoriteCategoriesRef: y,
            onCloseCategory: E,
            categoryContent: C,
            analyticsLocation: A,
        } = e,
        I = i.useRef(null),
        { imagePool: b, videoPool: v } = (0, nk.d5)(),
        N = (function (e) {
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
                                                l = nT.A.getSelectedFormatType();
                                            (0, ni.Qh)(ed.dD.TRENDING_GIFS, t);
                                            try {
                                                let { body: i } = await nB.Bo.get({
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
                                                            src: n$(i),
                                                            gifSrc: n$(r),
                                                            url: s,
                                                            id: a,
                                                            format: l,
                                                        };
                                                    });
                                                return (
                                                    (0, ni.H9)(r, ed.dD.TRENDING_GIFS, {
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
        })(A),
        k = (0, d.bG)([nT.A], () => nT.A.getTrendingCategories());
    i.useEffect(() => {
        0 === k.length && (0, ni.k8)();
    }, [k.length]);
    let { collapsedSections: T, toggleSection: j } =
            ((n = (0, d.bG)([t2.Ay], () => t2.Ay.gifPickerCollapsedSections)),
            (r = i.useCallback(
                (e) => {
                    let t = n.includes(e) ? n.filter((t) => t !== e) : [...n, e];
                    x.Ay.updatedUnsyncedSettings({ gifPickerCollapsedSections: t });
                },
                [n],
            )),
            { collapsedSections: n, toggleSection: r }),
        _ = (0, nw.L2)(!u && c.length > 0);
    i.useEffect(() => {
        _ && nR.preload();
    }, [_]);
    let R =
        ((a = (0, nv.Tk)(_ ? c : le)),
        i.useMemo(
            () =>
                _ && null != a
                    ? [...a.tiles.map((e) => ({ kind: "category", tile: e })), ...n9(a.uncategorized)]
                    : n9(c),
            [c, _, a],
        ));
    ((t = !u && !T.includes(n4)),
        (o = i.useRef(!1)),
        i.useEffect(() => {
            !o.current &&
                t &&
                0 !== c.length &&
                ((o.current = !0),
                (0, ni.Qh)(ed.dD.FAVORITES, A),
                (0, ni.H9)(c, ed.dD.FAVORITES, { limit: null, location: A }));
        }, [c, t, A]));
    let [O, w] = i.useState(null),
        P = i.useMemo(() => {
            let e = [];
            return (
                !u &&
                    c.length > 0 &&
                    e.push({
                        id: n4,
                        isCollapsible: !0,
                        name: em.intl.string(em.t.y3LQCG),
                        icon: (0, l.jsx)(ee.StarIcon, { size: "xs", color: "currentColor" }),
                        resultType: ed.dD.FAVORITES,
                        items: R,
                        gifs: c,
                        isLoading: !1,
                    }),
                "failed" !== N.status &&
                    e.push({
                        id: "gif-trending",
                        isCollapsible: !1,
                        name: em.intl.string(em.t.H6zNFz),
                        icon: (0, l.jsx)(nU.AnalyticsIcon, { size: "xs", color: "currentColor" }),
                        resultType: ed.dD.TRENDING_GIFS,
                        items: "loaded" === N.status ? n9(N.items) : [],
                        gifs: "loaded" === N.status ? N.items : [],
                        isLoading: "loading" === N.status,
                    }),
                e
            );
        }, [u, c, R, N]),
        L = i.useCallback((e) => e.isCollapsible && T.includes(e.id), [T]),
        M = i.useMemo(() => P.map((e) => (L(e) ? 0 : e.isLoading ? nO.WZ.length : e.items.length)), [P, L]),
        D = i.useMemo(() => k.filter((e) => e.type === ed.dD.TRENDING_CATEGORY), [k]),
        U = D.length > 0,
        V = i.useCallback(
            (e, t) => {
                let n = P[e];
                if (null == n) return null;
                if (n.isLoading) return `${n.id}${n6}${t}`;
                let l = n.items[t];
                return null == l ? null : n7(n, l);
            },
            [P],
        ),
        F = i.useCallback(
            (e, t, n) => {
                let l = P[e];
                if (null == l) return 0;
                if (l.isLoading) return nO.WZ[t % nO.WZ.length];
                let i = l.items[t];
                return null == i
                    ? 0
                    : "category" === i.kind
                      ? n2
                      : i.gif.width <= 0
                        ? n
                        : Math.round((n * i.gif.height) / i.gif.width);
            },
            [P],
        ),
        G = i.useCallback(
            (e, t, n, l) => {
                (h(t, l),
                    (0, ni.g4)({
                        type: e.resultType,
                        index: n,
                        offset: 0,
                        limit: null,
                        results: e.gifs.length,
                        totalResults: e.gifs.length,
                        query: "",
                        gifId: t.id,
                        location: A,
                    }));
            },
            [h, A],
        ),
        W = i.useMemo(() => new Map(P.map((e) => [e.id, (t, n, l) => G(e, t, n, l)])), [P, G]),
        B = i.useCallback(
            (e, t, n, i) => {
                let r = P[e];
                if (null == r) return null;
                if (r.isLoading) return (0, l.jsx)(nO.ow, { style: n }, i);
                let s = r.items[t];
                return null == s
                    ? null
                    : "category" === s.kind
                      ? (0, l.jsx)(
                            li,
                            { tile: s.tile, coords: n, isFocused: i === O, imagePool: b, videoPool: v, onSelect: g },
                            i,
                        )
                      : (0, l.jsx)(
                            nk.uG,
                            {
                                item: s.gif,
                                index: s.index,
                                format: s.gif.format,
                                src: s.gif.src,
                                coords: n,
                                onClick: W.get(r.id),
                                onContextMenu: nO.TB,
                                renderExtras: nO.Sb,
                                focused: i === O,
                                imagePool: b,
                                videoPool: v,
                                "aria-label": (0, nk.$A)(s.gif.src, s.index),
                            },
                            i,
                        );
            },
            [P, W, O, b, v, g],
        ),
        K = i.useMemo(() => new Map(P.map((e) => [e.id, () => j(e.id)])), [P, j]),
        H = i.useCallback(
            (e, t, n) => {
                let i = P[e];
                if (null == i) return null;
                let r = L(i);
                return (0, l.jsx)(
                    nW.A,
                    {
                        className: nX.wx,
                        style: t,
                        trailing:
                            i.id === n4 && _
                                ? (0, l.jsx)(eQ.Q, {
                                      text: em.intl.string(em.t.qSVpwd),
                                      textVariant: "body-sm/medium",
                                      buttonRef: y,
                                      onClick: S,
                                  })
                                : void 0,
                        icon: i.icon,
                        isCollapsed: i.isCollapsible ? r : void 0,
                        onClick: i.isCollapsible ? K.get(i.id) : void 0,
                        collapsedPreview: r ? (0, l.jsx)(nO.JB, { items: i.gifs }) : void 0,
                        children: i.name,
                    },
                    n,
                );
            },
            [P, L, K, _, S, y],
        ),
        z = i.useCallback(() => nY, []),
        q = i.useCallback(() => I.current?.getItemGrid() ?? [], []),
        Q = i.useRef(null),
        $ = i.useCallback(() => {
            let e = I.current?.getCoordsMap() ?? {};
            if (Q.current?.source === e) return Q.current.absolute;
            let t = {};
            return (
                P.forEach((n, l) => {
                    let i = e[`__section__${l}`]?.top ?? 0;
                    for (let [l, r] of Object.entries(e))
                        null != r && l.startsWith(`${n.id}:`) && !l.includes(n6) && (t[l] = { ...r, top: r.top + i });
                }),
                (Q.current = { source: e, absolute: t }),
                t
            );
        }, [P]),
        Z = i.useCallback(
            (e) => {
                let t = $()[e];
                (null != t && I.current?.scrollIntoViewRect({ start: t.top - nY - 10, end: t.top + t.height + 10 }),
                    w(e));
            },
            [$],
        ),
        X = i.useCallback(
            (e, t) => {
                for (let n of P) {
                    let l = n.items.find((t) => n7(n, t) === e);
                    if (null != l) return void ("category" === l.kind ? g(l.tile.categoryId) : G(n, l.gif, l.index, t));
                }
            },
            [P, G, g],
        ),
        Y = i.useCallback(
            (e) => {
                e === m ? E() : p(e);
            },
            [m, p, E],
        );
    return (0, l.jsxs)("div", {
        className: s()(nX.DY, { [nX.HE]: U }),
        children: [
            null != C
                ? (0, l.jsxs)("div", {
                      className: nX.Yq,
                      children: [
                          (0, l.jsxs)("div", {
                              className: nX.bV,
                              children: [
                                  (0, l.jsx)(nc.K, {
                                      variant: "secondary",
                                      size: "sm",
                                      icon: nb.ArrowSmallLeftIcon,
                                      "aria-label": em.intl.string(em.t["13/7kX"]),
                                      onClick: E,
                                  }),
                                  (0, l.jsx)(ek.E, {
                                      tag: "span",
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      lineClamp: 1,
                                      className: nX.p8,
                                      children: f,
                                  }),
                              ],
                          }),
                          C,
                      ],
                  })
                : (0, l.jsx)(nF.A, {
                      getItemGrid: q,
                      getCoordsMap: $,
                      onFocus: Z,
                      onSelect: X,
                      children: (0, l.jsx)(nG.A, {
                          desiredItemWidth: 200,
                          maxColumns: 8,
                          children: (e) =>
                              (0, l.jsx)(nV.f, {
                                  ref: I,
                                  className: nX.p_,
                                  sections: M,
                                  columns: e,
                                  itemGutter: nO.j$,
                                  padding: U ? n8 : n3,
                                  getItemKey: V,
                                  getItemHeight: F,
                                  getSectionHeight: z,
                                  renderSection: H,
                                  renderItem: B,
                                  chunkSize: 128,
                              }),
                      }),
                  }),
            U
                ? (0, l.jsx)("div", {
                      className: nX.Ec,
                      "data-gif-category-strip": !0,
                      children: (0, l.jsx)(lt, {
                          children: D.map((e) =>
                              (0, l.jsx)(
                                  ll,
                                  { category: e, isSelected: e.name === m, imagePool: b, videoPool: v, onSelect: Y },
                                  e.name,
                              ),
                          ),
                      }),
                  })
                : null,
        ],
    });
}
function ls(e) {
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
var la = n(650583),
    lo = n(343592);
let lu = (0, q.xI)(nI.A.space.PX_16),
    lc = { top: 0, right: lu, bottom: n5, left: lu };
function ld(e) {
    return e.stopPropagation();
}
let lh = { kind: "front" },
    lm = { kind: "search" },
    lf = { kind: "manageCategories" };
class lp extends i.PureComponent {
    state = { view: lh };
    componentDidMount() {
        ((0, n_.X)(),
            document.addEventListener("keydown", this.backToFrontPage),
            "" !== this.props.query &&
                (nT.A.getResultQuery() === this.props.query
                    ? this.setState({ view: lm })
                    : this.search(this.props.query, ed.dD.SEARCH)));
    }
    componentDidUpdate(e) {
        let { view: t } = this.state;
        ("" === e.query && "" !== this.props.query && "front" === t.kind && this.search(this.props.query, ed.dD.SEARCH),
            "" !== e.query && "" === this.props.query && "search" === t.kind && this.setState({ view: lh }));
    }
    componentWillUnmount() {
        document.removeEventListener("keydown", this.backToFrontPage);
    }
    search(e, t, n) {
        (ni.$P(e, t, n, void 0, this.props.analyticsLocation), this.setState({ view: "" === e ? lh : lm }));
    }
    handleSelectGIF = (e, t) => {
        document.activeElement?.closest("[data-gif-category-strip]") != null
            ? document.activeElement?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }))
            : this.props.onSelectGIF(e, t);
    };
    backToFrontPage = (e) => {
        e.key !== la.dh.ESCAPE ||
            "front" === this.state.view.kind ||
            ((0, nN.q)("GIFPicker") && (e.defaultPrevented || (0, m.ue)() || t5.A.isOpen())) ||
            (e.stopPropagation(),
            e.preventDefault(),
            "manageCategories" === this.state.view.kind
                ? this.handleCloseManageFavoriteCategories()
                : this.handleClearQuery());
    };
    focusSearchBar() {
        this.props.searchBarRef.current?.focus();
    }
    handleChangeQuery = (e) => {
        ((0, W.Ri)(e), this.search(e, ed.dD.SEARCH));
    };
    handleSearchBarKeyDown = (e) => {
        "search" === this.state.view.kind && this.props.searchResultsRef.current?.handleKeyDown(e);
    };
    handleSelectSuggestion = (e) => {
        ((0, W.Ri)(""), ni.Se(), this.search(e, ed.dD.SEARCH_SUGGESTION, !0));
    };
    handleClearQuery = () => {
        ((0, W.Ri)(""), ni.Se(), this.setState({ view: lh }, () => this.focusSearchBar()));
    };
    handleSelectCategory = (e) => {
        (ni.Se(),
            ni.$P(e, ed.dD.TRENDING_CATEGORY, !0, void 0, this.props.analyticsLocation),
            this.setState({ view: { kind: "category", name: e } }, () => this.focusSearchBar()));
    };
    handleCloseCategory = () => {
        (ni.Se(), this.setState({ view: lh }, () => this.focusSearchBar()));
    };
    handleSelectFavoriteCategory = (e) => {
        (ni.Se(), this.setState({ view: { kind: "favoriteCategory", id: e } }, () => this.focusSearchBar()));
    };
    manageCategoriesButtonRef = i.createRef();
    handleManageFavoriteCategories = () => {
        this.setState({ view: lf });
    };
    handleCloseManageFavoriteCategories = () => {
        this.setState({ view: lh }, () => this.focusManageCategoriesButton(3));
    };
    focusManageCategoriesButton(e) {
        let t = this.manageCategoriesButtonRef.current;
        null != t
            ? t.focus()
            : e > 0
              ? requestAnimationFrame(() => this.focusManageCategoriesButton(e - 1))
              : this.focusSearchBar();
    }
    getOpenFavoriteCategory() {
        let { view: e } = this.state;
        return "favoriteCategory" !== e.kind
            ? null
            : (this.props.favoriteCategories.find((t) => {
                  let { id: n } = t;
                  return n === e.id;
              }) ?? null);
    }
    renderHeader() {
        let { view: e } = this.state,
            t = this.props.defaultSearchPlaceholder;
        return (0, l.jsxs)("div", {
            className: lo.wx,
            children: [
                "search" === e.kind
                    ? (0, l.jsx)(nc.K, {
                          variant: "icon-only",
                          size: "sm",
                          icon: nb.ArrowSmallLeftIcon,
                          "aria-label": em.intl.string(em.t["13/7kX"]),
                          onClick: this.handleClearQuery,
                      })
                    : null,
                (0, l.jsx)("div", {
                    className: lo.ON,
                    children: (0, l.jsx)(ls, {
                        query: "category" === e.kind || "favoriteCategory" === e.kind ? "" : this.props.query,
                        onChange: this.handleChangeQuery,
                        onClear: this.handleClearQuery,
                        onKeyDown: this.handleSearchBarKeyDown,
                        placeholder: t,
                        isShowingSearchResults: "search" === e.kind,
                        ref: this.props.searchBarRef,
                    }),
                }),
            ],
        });
    }
    renderResults(e, t, n) {
        let { resultItems: i, resultQuery: r, suggestions: s } = this.props;
        return (0, l.jsx)(nk.Ay, {
            className: lo.Xv,
            padding: n,
            itemGutter: nO.j$,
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
        });
    }
    renderFavoriteCategoryResults(e) {
        return (0, l.jsx)(nM, {
            className: lo.Xv,
            padding: lc,
            category: e,
            favorites: this.props.favorites,
            onSelectGIF: this.handleSelectGIF,
            onSelectSuggestion: this.handleSelectSuggestion,
            analyticsLocation: this.props.analyticsLocation,
        });
    }
    renderContent() {
        let { hideFavorites: e, favorites: t, combinedSearch: n } = this.props,
            { view: i } = this.state;
        if ("search" === i.kind)
            return (0, l.jsx)(nj.Ay, {
                ref: this.props.searchResultsRef,
                channel: this.props.channel,
                pickerIntention: t4.EmojiIntention.CHAT,
                config: n,
                primaryType: "gif",
                analyticsLocation: this.props.analyticsLocation,
                closePopout: this.props.closePopout,
            });
        let r = this.getOpenFavoriteCategory();
        return (0, l.jsx)(lr, {
            hideFavorites: e,
            favorites: t,
            onSelectGIF: this.handleSelectGIF,
            selectedCategory: "category" === i.kind ? i.name : null,
            categoryTitle: "category" === i.kind ? i.name : (r?.name ?? null),
            onSelectCategory: this.handleSelectCategory,
            onSelectFavoriteCategory: this.handleSelectFavoriteCategory,
            onManageFavoriteCategories: this.handleManageFavoriteCategories,
            manageFavoriteCategoriesRef: this.manageCategoriesButtonRef,
            onCloseCategory: this.handleCloseCategory,
            analyticsLocation: this.props.analyticsLocation,
            categoryContent:
                "category" === i.kind
                    ? this.renderResults(ed.dD.TRENDING_CATEGORY, i.name, lc)
                    : null != r
                      ? this.renderFavoriteCategoryResults(r)
                      : null,
        });
    }
    render() {
        return (0, l.jsx)("div", {
            id: t6.ni,
            role: "tabpanel",
            "aria-labelledby": t6.g9,
            className: lo.iE,
            onClick: ld,
            ref: this.props.forwardedRef,
            children:
                "manageCategories" === this.state.view.kind
                    ? (0, l.jsx)(nR, { onBack: this.handleCloseManageFavoriteCategories })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              this.renderHeader(),
                              (0, l.jsx)("div", { className: lo.Qs, children: this.renderContent() }),
                          ],
                      }),
        });
    }
}
function lg(e) {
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
        c = (0, W.RQ)((e) => e.searchQuery),
        h = (0, nv.IE)(),
        m = (0, nv.Kb)(),
        f = i.useRef(null);
    return (0, l.jsx)(lp, {
        ...n,
        forwardedRef: t,
        query: c,
        resultQuery: a,
        resultItems: o,
        suggestions: u,
        favorites: h,
        favoriteCategories: m,
        searchBarRef: f,
        analyticsLocation: r,
        searchResultsRef: s,
    });
}
var lx = n(613412),
    lS = n(983851),
    ly = n(139286),
    lE = n(101024),
    lC = n(456086),
    lA = n(942875),
    lI = n(807348),
    lb = n(147472),
    lv = n(237248),
    lN = n(105415),
    lk = n(258204),
    lT = n(148866),
    lj = n(495867),
    l_ = n(977997),
    lR = n(126136),
    lO = n(837381),
    lw = n(111159),
    lP = n(369606),
    lL = n(775602),
    lM = n(521588),
    lD = n(114028),
    lU = n(587056),
    lV = n(531685),
    lF = n(400041),
    lG = n(950979),
    lW = n(520117),
    lB = n(314836),
    lK = n(814174),
    lH = n(37925),
    lz = n(182694),
    lq = n(565645),
    lQ = n(415078);
function l$(e) {
    return null != e.emojiId || null != e.emojiName;
}
let lZ = i.memo(function (e) {
    let { items: t } = e,
        n = t.flatMap((e) => (e.type === lI.uq.SOUND ? [e.sound] : []));
    if (0 === n.length) return null;
    let i = n.filter(l$),
        r = (i.length > 0 ? i : n).slice(0, 3);
    return (0, l.jsx)(lQ.A, {
        items: r.map((e) =>
            l$(e)
                ? (0, l.jsx)(lq.A, { emojiId: e.emojiId, emojiName: e.emojiName }, e.soundId)
                : (0, l.jsx)(lS.VoiceNormalIcon, { size: "xs", color: "currentColor" }, e.soundId),
        ),
        totalCount: n.length,
        framed: !0,
    });
});
var lX = n(130496);
function lY(e) {
    switch (e.type) {
        case lI.Cx.FAVORITES:
            return em.intl.string(em.t.k8fFjp);
        case lI.Cx.FREQUENTLY_USED:
            return em.intl.string(em.t["+cGVV6"]);
        case lI.Cx.GUILD:
            return e.guild.name;
        case lI.Cx.TOP_SOUNDS:
            return em.intl.formatToPlainString(em.t.GXs41w, { guildName: e.guild.name });
        case lI.Cx.DEFAULTS:
            return em.intl.string(em.t.Rtvk9X);
        case lI.Cx.NITRO_PREMIUM:
            return em.intl.string(lX.default.Nws1CD);
        case lI.Cx.SEARCH:
            return em.intl.string(nx.default.bGjkAy);
    }
}
var lJ = n(521440),
    l0 = n(703305);
let l1 = (0, a.throttle)(
    (e) => {
        let {
                listRef: t,
                searchQuery: n,
                nitroLockedSectionStates: l,
                scrollTop: i,
                sectionHeaderHeight: r,
                sectionFooterHeight: s,
                setIsVisible: a,
            } = e,
            { isNitroLockedSectionVisible: o } = (0, e2.s)({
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
var l2 = n(524177),
    l5 = n(663183);
let l8 = (0, q.xI)(nI.A.space.PX_8),
    l3 = (0, q.xI)(nI.A.space.PX_8),
    l6 = (0, q.xI)(nI.A.space.PX_8),
    l4 = (0, q.xI)(nI.A.space.PX_8),
    l7 = (0, q.xI)(nI.A.space.PX_48),
    l9 = (0, q.xI)(nI.A.space.PX_40),
    ie = (0, q.xI)(nI.A.space.PX_16),
    it = [0, l4, 72, l6],
    il = [0, l4, 142, l6];
function ii(e) {
    return `${e.key}`;
}
function ir(e) {
    let { onSeen: t } = e,
        n = (0, lW.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("span", { ref: n, "aria-hidden": !0 });
}
let is = function (e) {
        let {
                categories: t,
                collapsedCategories: n,
                setCollapsedCategories: r,
                expressionsGrid: a,
                rowCount: o,
                rowCountBySection: u,
                getItemProps: c,
                getRowProps: d,
                isUsingKeyboardNavigation: h,
                onSelectItem: m,
                channel: f,
                guildId: p,
                hasNitro: x,
                isInteractive: S,
                analyticsLocations: y,
                isSearching: E,
                isNewSound: C,
                guildIdsWithNewSounds: A,
                markGuildSeen: I,
                analyticsLocation: b,
                openPremiumUpsellForSound: v,
                ref: N,
            } = e,
            k = i.useRef(!1),
            T = i.useRef(null),
            [j, _] = G.LW.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition.rowIndex], L.x),
            R = (0, W.RQ)((e) => e.searchQuery),
            {
                toggleSection: O,
                isHeaderCollapsed: w,
                getSectionClassName: P,
            } = (0, lz.Ay)({ listRef: T, collapsedSections: n, setCollapsedSections: r }),
            M = i.useMemo(() => t.map((e) => ({ isNitroLocked: (0, lD.B)(e.categoryInfo, x, p) })), [t, x, p]),
            D = i.useCallback((e) => M[e]?.isNitroLocked === !0, [M]),
            U = i.useCallback((e) => !D(e) && D(e + 1), [D]),
            K = i.useCallback((e) => D(e) && !D(e + 1), [D]),
            H = i.useCallback((e) => (U(e) ? 41 : 33 * !!K(e)), [U, K]),
            q = i.useCallback(
                (e) =>
                    U(e)
                        ? (0, l.jsx)(lH.p, {}, "nitro-start-divider")
                        : K(e)
                          ? (0, l.jsx)(lH.v, {}, "nitro-end-divider")
                          : null,
                [U, K],
            ),
            Q = M.some((e) => e.isNitroLocked),
            { onScroll: $, upsell: Z } = (function (e) {
                let {
                        canShowUpsell: t,
                        analyticsLocation: n,
                        listRef: r,
                        searchQuery: s,
                        nitroLockedSectionStates: a,
                        sectionHeaderHeight: o,
                        sectionFooterHeight: u,
                        onNitroLinkClick: c,
                    } = e,
                    { analyticsLocations: d } = (0, F.Ay)(V.A.PREMIUM_UPSELL),
                    [h, m] = i.useState(!1),
                    f = i.useCallback(
                        (e) =>
                            l1({
                                listRef: r,
                                searchQuery: s,
                                nitroLockedSectionStates: a,
                                scrollTop: e,
                                sectionHeaderHeight: o,
                                sectionFooterHeight: u,
                                setIsVisible: m,
                            }),
                        [r, s, a, o, u],
                    ),
                    p = t && h && "" === s;
                return (i.useEffect(() => {
                    p &&
                        z.default.track(ed.HAw.PREMIUM_UPSELL_VIEWED, {
                            type: ew.e.SOUNDBOARD_PICKER_FLOATING_UPSELL,
                            location: n,
                            location_stack: d,
                            sku_id: eH.Ay.getSkuIdForPremiumType(ew.PremiumTypes.TIER_2),
                            voice_guild_id: lj.A.getGuildId() ?? null,
                        });
                }, [p, n, d]),
                t)
                    ? {
                          onScroll: f,
                          upsell: (0, l.jsx)(e8.d, {
                              className: l0.Kv,
                              showUpsell: p,
                              text: em.intl.format(em.t["tw/SSq"], {
                                  nitroTierName: (0, eH.Dd)(ew.PremiumTypes.TIER_2),
                                  onClick: c,
                              }),
                              button: (0, eH.LE)((0, e5.qD)(), ew.pe.TIER_2) ?? em.intl.string(em.t.pj0XBN),
                              buttonAnalyticsObject: { section: ed.JJy.SOUND_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, l.jsx)(lJ.l, {
                                  size: "sm",
                                  className: l0.ij,
                                  location: V.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                                  forceDarkTheme: !0,
                              }),
                          }),
                      }
                    : { onScroll: f, upsell: null };
            })({
                canShowUpsell: Q,
                analyticsLocation: b,
                listRef: T,
                searchQuery: R,
                nitroLockedSectionStates: M,
                sectionHeaderHeight: l9,
                sectionFooterHeight: H,
                onNitroLinkClick: v,
            });
        i.useEffect(() => {
            $(T.current?.getScrollerNode()?.scrollTop ?? 0);
        }, [$, u]);
        let X = i.useCallback(
                (e) => {
                    let n = t[e];
                    if (null == n) return;
                    let l = O(ii(n), e);
                    z.default.track(ed.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                        location: { page: ed.liQ.SOUNDBOARD_POPOUT },
                        tab: eh.kx.SOUNDBOARD,
                        guild_id: p ?? null,
                        collapsed: !l,
                        sticker_pack_id: null,
                        num_expressions: n.items.length,
                    });
                },
                [t, p, O],
            ),
            J = i.useCallback(
                (e, n) => {
                    let { sectionIndex: i } = n,
                        r = a[e],
                        s = t[i];
                    if (null == r || null == s) return null;
                    let o = d(e),
                        u = D(i),
                        p = _ === e;
                    return (0, l.jsx)(
                        "ul",
                        {
                            ...o,
                            className: l5.nM,
                            children: r.map((t, n) =>
                                (0, l.jsx)(
                                    lB.A,
                                    {
                                        descriptor: t,
                                        soundButtonProps: {
                                            channel: f,
                                            interactive: S,
                                            forceSecondaryActions: !0,
                                            analyticsLocations: (0, lT.M)(y, t.category),
                                            lockStyle: "badge",
                                        },
                                        rowIndex: e,
                                        columnIndex: n,
                                        isUsingKeyboardNavigation: p && h.current,
                                        getItemProps: (t) => c(e, t),
                                        onSelectItem: m,
                                        onItemMouseEnter: (t) =>
                                            G.LW.setInspectedExpressionPosition(t, e, Y.t.MOUSE_EVENT),
                                        isNitroLocked: u,
                                        showLockForDisabledSound: !0,
                                        inExpressionPicker: !0,
                                        isNew: t.item.type === lI.uq.SOUND && C(t.item.sound),
                                    },
                                    t.item.type === lI.uq.SOUND
                                        ? `sound-${t.item.sound.soundId}`
                                        : `add-sound-${t.item.guild.id}`,
                                ),
                            ),
                        },
                        `row-${o["aria-rowindex"]}`,
                    );
                },
                [a, t, d, c, D, _, f, S, y, h, m, C],
            ),
            en = i.useCallback(
                (e) => {
                    let n = t[e];
                    if (null == n) return null;
                    let { categoryInfo: i } = n,
                        r = ii(n);
                    if (i.type === lI.Cx.SEARCH) return (0, l.jsx)(nW.A, { className: l2.ln, children: lY(i) }, r);
                    let a = w(r),
                        o = i.type === lI.Cx.GUILD && A.has(i.guild.id) ? i.guild.id : null;
                    return (0, l.jsx)(
                        nW.A,
                        {
                            className: s()(l2.ln, l0.bV),
                            icon: (function (e) {
                                switch (e.type) {
                                    case lI.Cx.FAVORITES:
                                        return (0, l.jsx)(ee.StarIcon, { size: "xs", color: "currentColor" });
                                    case lI.Cx.FREQUENTLY_USED:
                                        return (0, l.jsx)(et.ClockIcon, { size: "xs", color: "currentColor" });
                                    case lI.Cx.GUILD:
                                        return (0, l.jsx)(lF.A, {
                                            guild: e.guild,
                                            size: ie,
                                            shouldAnimate: !1,
                                            className: l2.I4,
                                        });
                                    case lI.Cx.TOP_SOUNDS:
                                        return (0, l.jsx)(lP.TrophyIcon, { size: "xs", color: "currentColor" });
                                    case lI.Cx.DEFAULTS:
                                        return (0, l.jsx)(lw.ClydeIcon, { size: "xs", color: "currentColor" });
                                    case lI.Cx.NITRO_PREMIUM:
                                        return (0, l.jsx)(ej.NitroWheelIcon, { size: "xs", color: "currentColor" });
                                    case lI.Cx.SEARCH:
                                        return null;
                                }
                            })(i),
                            isCollapsed: a,
                            collapsedPreview: (0, l.jsx)(lZ, { items: n.items }),
                            trailing:
                                null != o
                                    ? (0, l.jsxs)("span", {
                                          className: l5.Ad,
                                          children: [
                                              (0, l.jsx)(g.E, { type: "new", variant: "primary" }),
                                              a ? null : (0, l.jsx)(ir, { onSeen: () => I(o) }),
                                          ],
                                      })
                                    : void 0,
                            onClick: () => X(e),
                            children: lY(i),
                        },
                        r,
                    );
                },
                [t, w, A, I, X],
            ),
            el = i.useCallback(
                (e, n) => {
                    let i = t[e],
                        r = D(e);
                    return (0, l.jsx)(
                        "div",
                        {
                            role: "rowgroup",
                            [lz.uQ]: e,
                            className: s()(l2.uW, null == i ? void 0 : P(ii(i)), {
                                [l0.ES]: r,
                                [l0.yW]: r && !D(e - 1),
                                [l0.Mk]: K(e),
                            }),
                            children: n,
                        },
                        e,
                    );
                },
                [t, P, D, K],
            ),
            ei = (0, B.Fk)({
                activeCategoryIndex: j,
                isScrolling: k,
                listRef: T,
                onActiveCategoryIndexChange: G.LW.setActiveCategoryIndex,
                scrollOffset: 20,
                searchQuery: R,
            }),
            er = i.useCallback(
                (e) => {
                    (ei(e), $(e));
                },
                [ei, $],
            );
        return ((0, B.FV)({ searchQuery: R, activeCategoryIndex: j, listRef: T }),
        i.useImperativeHandle(
            N,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return T.current?.scrollTo(...t);
                },
                scrollToSync: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return T.current?.scrollToSync(...t);
                },
                getRowDescriptors: () => T.current?.getRowDescriptors() ?? [],
                getSectionDescriptors: () => T.current?.getSectionDescriptors() ?? [],
                scrollToSectionTop: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return T.current?.scrollToSectionTop(...t);
                },
                scrollRowIntoView: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return T.current?.scrollRowIntoView(...t);
                },
                getScrollerNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return T.current?.getScrollerNode(...t);
                },
                scrollIntoViewNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return T.current?.scrollIntoViewNode(...t);
                },
                getListDimensions: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return T.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                },
            }),
            [],
        ),
        E && 0 === t.length)
            ? (0, l.jsx)(eG.A, { message: em.intl.string(em.t.bgDdNK) })
            : (0, l.jsxs)(l.Fragment, {
                  children: [
                      (0, l.jsx)(eW.A, {
                          role: "none presentation",
                          className: l5.p_,
                          listPadding: Q ? il : it,
                          onScroll: er,
                          renderRow: J,
                          renderSection: el,
                          renderSectionHeader: en,
                          renderSectionFooter: q,
                          rowCount: o,
                          rowCountBySection: u,
                          rowHeight: l7,
                          sectionHeaderHeight: l9,
                          sectionFooterHeight: H,
                          stickyHeaders: !0,
                          ref: T,
                      }),
                      (0, l.jsx)(lK.A, { children: Z }),
                  ],
              });
    },
    ia = "soundboard-picker-category-",
    { itemIdForIndex: io } = (0, es.J)(ia);
function iu() {
    return 0;
}
function ic() {
    return l9;
}
function id(e) {
    return e?.type === lI.Cx.GUILD;
}
function ih(e, t) {
    let n = e[t + 1];
    return null != n && id(e[t]?.categoryInfo) && !id(n.categoryInfo);
}
function im(e) {
    let { categoryInfo: t } = e,
        n = { size: "custom", color: "currentColor", className: lG.FB.categoryIcon, height: 20, width: 20 };
    switch (t.type) {
        case lI.Cx.FAVORITES:
            return (0, l.jsx)(ee.StarIcon, { ...n });
        case lI.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(et.ClockIcon, { ...n });
        case lI.Cx.DEFAULTS:
            return (0, l.jsx)(lw.ClydeIcon, { ...n });
        case lI.Cx.NITRO_PREMIUM:
            return (0, l.jsx)(ej.NitroWheelIcon, { ...n });
        case lI.Cx.TOP_SOUNDS:
            return (0, l.jsx)(lP.TrophyIcon, { ...n });
        default:
            return null;
    }
}
function ip(e) {
    let {
            category: t,
            categoryIndex: n,
            categories: r,
            isSelected: s,
            shouldAnimate: a,
            isNitroLocked: o,
            hasNewSounds: u,
            guildId: c,
            onClick: d,
        } = e,
        h = (0, lO.rm)(io(n)),
        { categoryInfo: m } = t,
        f = m.type === lI.Cx.GUILD ? m.guild : null;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsx)(lG.tC, {
                label: lY(m),
                isSelected: s,
                isGlyph: null == f,
                listItemProps: h,
                onClick: () => {
                    (z.default.track(ed.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                        location: { page: ed.liQ.SOUNDBOARD_POPOUT },
                        guild_id: c ?? null,
                        num_expressions: t.items.length,
                        tab: eh.kx.SOUNDBOARD,
                        sticker_pack_id: null,
                        pack_id: null,
                    }),
                        d());
                },
                children:
                    null != f
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)(lF.A, { guild: f, isSelected: s, shouldAnimate: a, isLocked: o }),
                                  u ? (0, l.jsx)(lM.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }) : null,
                              ],
                          })
                        : (0, l.jsx)(im, { categoryInfo: m }),
            }),
            ih(r, n) ? (0, l.jsx)(lG.iQ, {}) : null,
        ],
    });
}
function ig(e) {
    let {
            className: t,
            soundsListRef: n,
            categories: r,
            expressionsGrid: a,
            guildId: o,
            hasNitro: u,
            guildIdsWithNewSounds: c,
            isNewSound: h,
        } = e,
        m = i.useRef(null),
        f = (0, d.bG)([lL.Ay], () => lL.Ay.useReducedMotion),
        p = (0, d.bG)([lV.A], () => lV.A.isFocused()),
        g = !f && p,
        x = i.useCallback((e) => ih(r, e), [r]),
        {
            railClassName: S,
            updateScrollState: y,
            getScrollOffsetForIndex: E,
        } = (0, lG.gc)({
            categoryListRef: m,
            categoryCount: r.length,
            hasShortcut: !1,
            getShortcutTop: iu,
            hasSeparatorAt: x,
        }),
        C = i.useCallback((e) => c.has(e), [c]),
        A = i.useCallback(
            (e) =>
                (0, lU.s)({
                    categoryIndex: e,
                    categories: r,
                    soundsGrid: a,
                    list: n.current,
                    hasNewSounds: C,
                    isNewSound: h,
                    getSectionHeaderHeight: ic,
                }),
            [r, a, n, C, h],
        ),
        I = i.useCallback(
            (e, t, n, i) => {
                let s = r[t],
                    { categoryInfo: a } = s;
                return (0, l.jsx)(
                    ip,
                    {
                        category: s,
                        categoryIndex: t,
                        categories: r,
                        isSelected: i,
                        shouldAnimate: g,
                        isNitroLocked: (0, lD.B)(a, u, o),
                        hasNewSounds: a.type === lI.Cx.GUILD && c.has(a.guild.id),
                        guildId: o,
                        onClick: n,
                    },
                    `${s.key}`,
                );
            },
            [r, g, u, o, c],
        ),
        b = i.useCallback((e, t) => 52 + 13 * !!x(t), [x]);
    return (0, l.jsx)(es.A, {
        className: s()(t, S),
        categoryListRef: m,
        expressionsListRef: n,
        store: G.LW,
        listPadding: lG.yq,
        onScroll: y,
        renderCategoryListItem: I,
        rowCount: r.length,
        categories: r,
        categoryHeight: b,
        getScrollOffsetForIndex: E,
        getScrollOffsetForCategory: A,
        navId: "soundboard-picker-categories",
        itemIdPrefix: ia,
    });
}
var ix = n(191023),
    iS = n(695366),
    iy = n(28863),
    iE = n(789645),
    iC = n(826673),
    iA = n(209932),
    iI = n(532624),
    ib = n(723702),
    iv = n(350535),
    iN = n(974504),
    ik = n(377912),
    iT = n(697803);
function ij(e) {
    let { sound: t, className: n, isClosing: i } = e,
        r = (0, d.bG)([iA.A], () => iA.A.isFavoriteSound(t.soundId), [t.soundId]),
        s = (0, d.bG)([eo.A], () => eo.A.getGuild(t.guildId), [t.guildId]),
        a = (0, d.bG)([lL.Ay], () => lL.Ay.useReducedMotion, []),
        o = (0, d.bG)([lV.A], () => lV.A.isFocused()),
        u = null != t.emojiId || null != t.emojiName;
    return (0, l.jsx)(iN.A, {
        className: n,
        isClosing: i,
        graphicPrimary: u
            ? (0, l.jsx)(lq.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: iT.Zg })
            : (0, l.jsx)(ix.ImageIcon, { size: "md", color: "currentColor", className: iT.Zg }),
        graphicSecondary: null != s ? (0, l.jsx)(lF.A, { guild: s, size: 32, shouldAnimate: !a && o }) : null,
        titlePrimary: (0, lA._9)(t),
        titleSecondary: s?.name,
        isFavorite: r,
    });
}
function i_(e) {
    let { className: t, onClose: r } = e,
        a = (0, d.bG)([iI.Ay], () => iI.Ay.getKeybindForAction(ed.hCu.SOUNDBOARD_HOLD)),
        [o, u] = i.useState(() => (0, iC.k8)(h.M.SOUNDBOARD_KEYBIND_TIP));
    if (null == a || !(0, ib.uF)() || o) return null;
    let c = () => {
        (r(),
            (0, m.mM)(async () => {
                let { default: e } = await Promise.all([n.e(161411), n.e(498640), n.e(454085), n.e(912618)]).then(
                    n.bind(n, 29681),
                );
                return (t) => (0, l.jsx)(e, { ...t });
            }));
    };
    return (0, l.jsxs)("div", {
        className: s()(iT.g, t),
        children: [
            (0, l.jsx)(iS.CircleErrorIcon, {
                size: "custom",
                width: 20,
                height: 20,
                color: "currentColor",
                className: iT.QW,
            }),
            (0, l.jsx)(ek.E, {
                variant: "body-sm/medium",
                color: "text-default",
                className: iT.L5,
                children: em.intl.format(em.t.udMTth, {
                    keybind: (0, iv.dI)(a.shortcut, !0),
                    openSettingsHook: (e, t) => (0, l.jsx)(iy.Anchor, { onClick: c, children: e }, t),
                }),
            }),
            (0, l.jsx)(f.D, {
                className: iT.b,
                "aria-label": em.intl.string(em.t.cpT0Cq),
                onClick: () => {
                    ((0, iC.Dr)(h.M.SOUNDBOARD_KEYBIND_TIP), u(!0));
                },
                children: (0, l.jsx)(iE.XSmallIcon, { size: "xs", color: "currentColor" }),
            }),
        ],
    });
}
function iR(e) {
    let { className: t, hintClassName: n, expressionsGrid: i, onClose: r } = e,
        s = G.LW.useStore((e) => e.inspectedExpressionPosition),
        a = i[s.rowIndex]?.[s.columnIndex],
        o = null != s.source && a?.item.type === lI.uq.SOUND ? a.item.sound : null,
        { item: u, isClosing: c } = (0, ik.A)(o);
    return null != u
        ? (0, l.jsx)(ij, { sound: u, className: t, isClosing: c })
        : (0, l.jsx)(i_, { className: n, onClose: r });
}
var iO = n(980504),
    iw = n(22736);
let iP = "soundboard-picker-grid",
    iL = `${lI.Cx.SEARCH}`;
function iM(e, t) {
    G.LW.setInspectedExpressionPosition(e, t, Y.t.GRID_NAVIGATOR_EVENT);
}
function iD(e) {
    let { guildId: t, channel: n, containerWidth: r, onClose: s, onSelect: a, analyticsSource: o } = e,
        u = i.useRef(null),
        c = i.useRef(null),
        h = i.useRef(null),
        m = (0, W.RQ)((e) => e.searchQuery),
        {
            analyticsLocation: f,
            analyticsLocations: p,
            currentUser: g,
            handleSelectItem: x,
            openPremiumUpsellForSound: S,
        } = (0, lT.A)({
            channel: n,
            onClose: s,
            onSelect: a,
            shouldValidateSelectedSound: !0,
            suppressPlaySound: !1,
            shouldShowLockedSounds: !0,
            shouldIncludeNitroPremiumSounds: !1,
        }),
        y = (0, eH.TW)(g, ew.PremiumTypes.TIER_2),
        E = (0, d.bG)([l_.A], () => l_.A.getVoiceState(t, g?.id ?? "")),
        C = E?.selfDeaf === !0 || E?.mute === !0 || E?.suppress === !0,
        { categories: A, availableSounds: I, soundCounts: b } = (0, lN.Ay)(n),
        { isNewSound: v, markGuildSeen: N } = (0, lk.A)(),
        k = i.useMemo(() => {
            let e = new Set();
            for (let { categoryInfo: t, items: n } of A)
                t.type === lI.Cx.GUILD && n.some((e) => e.type === lI.uq.SOUND && v(e.sound)) && e.add(t.guild.id);
            return e;
        }, [A, v]),
        T = i.useMemo(() => (0, lb.D8)(m, I, g, n), [m, I, g, n]),
        j = i.useMemo(() => T.filter((e) => !(0, lA.LS)(e)), [T]);
    i.useEffect(() => {
        (0, lb.by)(m, I, T, n, p);
    }, [m, I, T, n, p]);
    let _ = (0, lN.Ip)(A, j, m),
        R = i.useMemo(() => _.filter((e) => e.items.length > 0), [_]),
        O = "" !== m,
        w = K.b0.useSetting(),
        P = i.useMemo(() => new Set(w.filter((e) => e !== iL)), [w]),
        L = i.useCallback(
            (e) => {
                let t = Array.from(e);
                K.b0.updateSetting(w.includes(iL) ? [...t, iL] : t);
            },
            [w],
        ),
        M = (0, B.oV)({ gridWrapperRef: u, containerWidth: r, showingEmptyState: O, listPaddingLeft: l6 + l3 }),
        {
            expressionsGrid: D,
            rowCount: U,
            rowCountBySection: V,
            columnCounts: F,
            maxColumns: H,
        } = (0, B.se)({
            categories: R,
            collapsedCategories: P,
            gridWidth: M,
            listPaddingRight: l4,
            itemNodeWidth: 136,
            itemNodeMargin: l8,
        }),
        {
            gridDispatch: z,
            getItemProps: q,
            getRowProps: Q,
            gridContainerProps: $,
            handleGridContainerKeyDown: Z,
            isUsingKeyboardNavigation: J,
        } = (0, B.Ff)({
            columnCounts: F,
            gridNavigatorId: iP,
            itemGrid: D,
            itemList: c,
            onGridNavigatorItemSelect: x,
            onGridNavigatorPositionChange: iM,
        });
    i.useEffect(
        () =>
            G.LW.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => {
                    null != e &&
                        e.source !== Y.t.GRID_NAVIGATOR_EVENT &&
                        z({ type: X.n.SET_FOCUSED_POSITION, x: e.columnIndex, y: e.rowIndex });
                },
            ),
        [z],
    );
    let ee = (0, d.bG)([lj.A], () => lj.A.getMediaSessionId());
    return (
        (0, ly.A)({
            type: lx.ImpressionTypes.POPOUT,
            name: lx.ImpressionNames.SOUNDBOARD_POPOUT,
            properties: {
                source: o,
                guild_id: t,
                media_session_id: ee,
                available_custom_sounds_count: b.unlockedCustomSoundCount,
                unavailable_custom_sounds_count: b.lockedCustomSoundCount,
                favorite_sounds_count: b.favoriteSoundCount,
                type: iO.c4.FULL_PICKER,
            },
        }),
        i.useEffect(() => G.LW.resetStoreState, []),
        i.useLayoutEffect(() => {
            h.current?.focus();
        }, []),
        (0, l.jsxs)("div", {
            className: iw.iE,
            id: t6.AA,
            "aria-labelledby": t6.N6,
            role: "tabpanel",
            children: [
                (0, l.jsxs)("div", {
                    className: iw.wx,
                    children: [
                        (0, l.jsx)(lE.A, {
                            ref: h,
                            store: G.LW,
                            hasSendableExpressions: !0,
                            onKeyDown: Z,
                            expressionsListRef: c,
                            gridNavigatorId: iP,
                            defaultSearchPlaceholder: em.intl.string(em.t.sKt3xS),
                        }),
                        (0, l.jsx)(lC.Gq, {
                            renderPopout: () => (0, l.jsx)(lC.qn, {}),
                            tooltipText: em.intl.string(em.t["19lt24"]),
                            position: "top",
                            clickableClassName: iw.bk,
                            children: (0, l.jsx)(lS.VoiceNormalIcon, { size: "md", color: "currentColor" }),
                        }),
                    ],
                }),
                (0, l.jsx)("div", {
                    ref: u,
                    className: iw.AD,
                    style: { "--custom-soundboard-columns": H },
                    id: iP,
                    onMouseLeave: () => (0, lR.Uf)(G.LW),
                    onMouseMove: (e) => (0, lR.Hn)(G.LW, e),
                    ...$,
                    children: (0, l.jsx)(is, {
                        ref: c,
                        categories: R,
                        collapsedCategories: P,
                        setCollapsedCategories: L,
                        expressionsGrid: D,
                        rowCount: U,
                        rowCountBySection: V,
                        getItemProps: q,
                        getRowProps: Q,
                        isUsingKeyboardNavigation: J,
                        onSelectItem: x,
                        channel: n,
                        guildId: t,
                        hasNitro: y,
                        isInteractive: !C,
                        analyticsLocations: p,
                        isSearching: O,
                        isNewSound: v,
                        guildIdsWithNewSounds: k,
                        markGuildSeen: N,
                        analyticsLocation: f,
                        openPremiumUpsellForSound: S,
                    }),
                }),
                O
                    ? null
                    : (0, l.jsx)(ig, {
                          className: iw.jv,
                          soundsListRef: c,
                          categories: R,
                          expressionsGrid: D,
                          guildId: t,
                          hasNitro: y,
                          guildIdsWithNewSounds: k,
                          isNewSound: v,
                      }),
                (0, l.jsx)(iR, { className: iw.qV, hintClassName: iw.g, expressionsGrid: D, onClose: s }),
            ],
        })
    );
}
let iU = function (e) {
    let { fetching: t, maybeFetchData: n } = (0, lv.A)(),
        { analyticsLocations: r } = (0, F.Ay)(V.A.SOUNDBOARD_POPOUT);
    return (
        i.useEffect(() => {
            n();
        }, [n]),
        (0, l.jsx)(F.f5, {
            value: r,
            children: t
                ? (0, l.jsx)("div", {
                      className: iw.iE,
                      id: t6.AA,
                      "aria-labelledby": t6.N6,
                      role: "tabpanel",
                      children: (0, l.jsx)(D.y, { className: iw.Mz }),
                  })
                : (0, l.jsx)(iD, { ...e }),
        })
    );
};
var iV = n(931959),
    iF = n(595631),
    iG = n(773506),
    iW = n(672868);
let iB = "sticker-picker-category-",
    { itemIdForIndex: iK } = (0, es.J)(iB);
function iH(e) {
    return e?.type === Z.Z2.GUILD || e?.type === Z.Z2.EMPTY_GUILD_UPSELL;
}
function iz(e, t) {
    let n = e[t + 1];
    return null != n && iH(e[t]) && !iH(n);
}
function iq(e) {
    let { category: t, categoryIndex: n, categories: r, activeIndex: a, shouldAnimate: o, onClick: u } = e,
        c = (0, U.p)(),
        d = (0, W.RQ)((e) => "" !== e.searchQuery),
        h = (0, lO.rm)(iK(n)),
        m = a === n,
        f = !d && m,
        p = t.type === Z.Z2.GUILD || t.type === Z.Z2.EMPTY_GUILD_UPSELL ? eo.A.getGuild(t.id) : null,
        g = t.type === Z.Z2.PACK ? O.A.getStickerPack(t.id) : null,
        x = t.type === Z.Z2.FAVORITE || t.type === Z.Z2.RECENT;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsxs)(lG.tC, {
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
                            return O.A.getStickerPack(e.id)?.name ?? "";
                        default:
                            return "";
                    }
                })(t),
                isSelected: f,
                isGlyph: x,
                className: s()({ [iW.U]: null != g }),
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
                              className: lG.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    t.type === Z.Z2.RECENT
                        ? (0, l.jsx)(et.ClockIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: lG.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    null != p
                        ? (0, l.jsx)(lF.A, {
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
            iz(r, n) ? (0, l.jsx)(lG.iQ, {}) : null,
        ],
    });
}
let iQ = (e) => {
    let { className: t, stickersListRef: n, stickersCategories: r } = e,
        a = i.useRef(null),
        o = G.bM.useStore((e) => e.activeCategoryIndex),
        u = (0, d.bG)([lL.Ay], () => lL.Ay.useReducedMotion),
        c = (0, d.bG)([lV.A], () => lV.A.isFocused()),
        h = !u && c,
        {
            firstPackIndex: m,
            firstPackOffsetTop: f,
            nonPackCategoryCount: p,
        } = i.useMemo(() => {
            let e = r.findIndex((e) => e.type === Z.Z2.PACK),
                t = -1 === e ? r.length : e,
                n = 0;
            for (let e = 0; e < t; e++) n += 52 + 13 * !!iz(r, e);
            return { firstPackIndex: e, firstPackOffsetTop: n, nonPackCategoryCount: t };
        }, [r]),
        g = i.useCallback(() => f, [f]),
        x = i.useCallback((e) => iz(r, e), [r]),
        {
            railClassName: S,
            isShowingShortcut: y,
            updateScrollState: E,
            getScrollOffsetForIndex: C,
        } = (0, lG.gc)({
            categoryListRef: a,
            categoryCount: r.length,
            hasShortcut: -1 !== m && p >= 7,
            getShortcutTop: g,
            hasSeparatorAt: x,
        }),
        A = i.useCallback(
            (e, t, n) =>
                (0, l.jsx)(
                    iq,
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
        store: G.bM,
        listPadding: lG.yq,
        onScroll: E,
        renderCategoryListItem: A,
        rowCount: r.length,
        categories: r,
        categoryHeight: I,
        getScrollOffsetForIndex: C,
        navId: "sticker-picker-categories",
        itemIdPrefix: iB,
        children: (e) =>
            y
                ? (0, l.jsx)(lG.V$, {
                      icon: el.StickerIcon,
                      label: em.intl.string(nx.default.eMPWlT),
                      onClick: () => {
                          (e(m), a.current?.scrollTo(f));
                      },
                  })
                : null,
    });
};
var i$ = n(745421),
    iZ = n(109365),
    iX = n(814750),
    iY = n(510366),
    iJ = n(903326);
let i0 = i.memo(function (e) {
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
            stickerDescriptors: y,
            stickerPadding: E,
            stickerSize: C,
            ownedStickerPacks: A,
            enlargeOnInteraction: I = !1,
            channel: b,
            currentUser: v,
            checkSendability: N = !0,
            isSectionNitroLocked: k = !1,
        } = e,
        { location: T } = (0, U.p)(),
        j = C + 2 * E,
        _ = i.useMemo(
            () => ({
                gridColumnGap: c,
                gridTemplateColumns: `repeat(auto-fill, ${j}px)`,
                height: j,
                paddingRight: t ? void 0 : j,
            }),
            [t, c, j],
        ),
        R = i.useMemo(() => ({ width: C, height: C, padding: E }), [E, C]),
        [O, w] = (0, ts.A)(null, 300);
    return (0, l.jsx)("div", {
        className: iJ.nM,
        style: _,
        ...u?.(x),
        children: y.map((e) => {
            let u = e.visibleRowIndex === d?.rowIndex && e.columnIndex === d?.columnIndex,
                c = e.type === Z.op.STICKER && I && u,
                y = (0, a.throttle)(() => {
                    h?.current === !0 || m?.current === !0 || (u && d?.source != null) || p?.(e);
                }, 250),
                { ref: E, tabIndex: j, onFocus: _, ...P } = o?.(e.columnIndex, x) ?? {};
            switch (e.type) {
                case Z.op.CREATE_STICKER:
                    return (0, l.jsx)(
                        "div",
                        {
                            ...P,
                            children: (0, l.jsxs)(f.D, {
                                "aria-label": e.name,
                                className: s()(iJ.wP, S, { [iJ.Kj]: u }),
                                innerRef: E,
                                tabIndex: j,
                                onFocus: _ ?? y,
                                onMouseMove: y,
                                onClick: function () {
                                    e.type === Z.op.CREATE_STICKER && ng(e.guild_id, T);
                                },
                                style: R,
                                children: [
                                    !I && (0, l.jsx)("div", { className: iJ.fw }),
                                    (0, l.jsx)("div", {
                                        className: iJ.P0,
                                        children: (0, l.jsx)(e4.PlusSmallIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: iJ.Kk,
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
                            className: s()(iJ.yI, iY._, S, { [iJ.PV]: u, [iJ.TV]: O === e.sticker.id, [iX.O]: a }),
                            innerRef: E,
                            tabIndex: j,
                            onFocus: _ ?? y,
                            onMouseMove: y,
                            onClick: function (t) {
                                if (h?.current === !0 || m?.current === !0) return;
                                let n = t.altKey;
                                (n && e.type === Z.op.STICKER && !(0, eu.o1)(e.sticker.id) && w(e.sticker.id),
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
                                        ? `${(0, ec.h)(e.sticker)}, ${em.intl.string(nx.default.q1D42l)}`
                                        : (0, ec.h)(e.sticker),
                                }),
                                (0, l.jsxs)("div", {
                                    "aria-hidden": !0,
                                    children: [
                                        !I && (0, l.jsx)("div", { className: iJ.fw }),
                                        (0, l.jsx)(ec.A, {
                                            className: s()(iJ.SI, {
                                                [iJ.ot]:
                                                    I && !u && null != d && -1 !== d.rowIndex && -1 !== d.columnIndex,
                                                [iJ.Q$]: c,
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
                                a ? (0, l.jsx)(iZ.A, {}) : null,
                            ],
                        }),
                    );
                }
            }
        }),
    });
});
var i1 = n(217608);
let i2 = (0, q.xI)(nI.A.space.PX_16),
    i5 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    i8 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    i3 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    i6 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    i4 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    i7 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    i9 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    re = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    rt = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    rn = i9 + 2 + rt,
    rl = re + 2 + rt,
    ri = [i3, i4, 72, 0],
    rr = [i6, i4, 72, 0],
    rs = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    ra = "sticker-search-nitro",
    ro = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function ru(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: i1.yB,
        children: ro.map((e) =>
            (0, l.jsx)(
                f.D,
                {
                    className: i1.x_,
                    onClick: () => t(e),
                    children: (0, l.jsx)(ek.E, { variant: "body-sm/normal", color: "text-default", children: e }),
                },
                e,
            ),
        ),
    });
}
function rc(e, t) {
    return null != t && 0 !== t.sendableWithPremium.length && e === +(t.sendable.length > 0);
}
function rd(e, t) {
    return null != t && 0 === e && t.sendable.length > 0 && t.sendableWithPremium.length > 0;
}
let rh = function (e) {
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
        y = i.useRef(!1),
        E = i.useRef(null),
        [C, A] = G.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], L.x),
        { analyticsLocations: I } = (0, F.Ay)(V.A.STICKER_PICKER),
        b = (0, W.RQ)((e) => e.searchQuery),
        v = (0, d.bG)([O.A], () => O.A.getPremiumPacks()),
        N = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        k = eH.Ay.canUseCustomStickersEverywhere(N),
        {
            renderRow: T,
            renderSection: j,
            renderSectionFooter: _,
            sectionFooterHeight: R,
            renderSectionHeader: w,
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
                    listRef: y,
                } = e,
                E = (0, U.p)(),
                { handleStickerInspect: C, handleSelect: A } = (function (e) {
                    let { onSelectSticker: t, channel: n, currentUser: l } = e,
                        r = (0, U.p)(),
                        s = (0, W.RQ)((e) => e.searchQuery);
                    return {
                        handleStickerInspect: i.useCallback((e) => {
                            let { visibleRowIndex: t, columnIndex: n, gridSectionIndex: l } = e;
                            (G.bM.setActiveCategoryIndex(l),
                                G.bM.setInspectedExpressionPosition(n, t, Y.t.MOUSE_EVENT),
                                e.type === Z.op.STICKER && G.bM.setSearchPlaceholder(e.sticker.name));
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
                            r = null != i && (rc(i, p) || (null == p && f[i]?.isNitroLocked === !0));
                        return null != t
                            ? (0, l.jsx)(
                                  i0,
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
                                      stickerClassName: i1.yI,
                                      stickerDescriptors: t,
                                      stickerSize: n > i5 ? i9 : re,
                                      stickerPadding: 1,
                                      preferAnimation: n <= i8,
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
                {
                    toggleSection: j,
                    isHeaderCollapsed: _,
                    getSectionClassName: R,
                } = (0, lz.Ay)({ listRef: y, collapsedSections: t, setCollapsedSections: v }),
                w = i.useCallback(
                    (e, t) => {
                        let n = f[e],
                            i = rc(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && k(e));
                        if (null != p && !r) return t;
                        let o = i || (r && (0 === e || f[e - 1]?.isNitroLocked !== !0));
                        return (0, l.jsx)(
                            "div",
                            {
                                role: "rowgroup",
                                [lz.uQ]: e,
                                className: s()(l2.uW, null == n || null != p ? void 0 : R(n.id), {
                                    [l0.ES]: r,
                                    [l0.yW]: o,
                                    [l0.Mk]: a,
                                }),
                                children: t,
                            },
                            e,
                        );
                    },
                    [p, f, R, k],
                ),
                P = i.useCallback(
                    function (e) {
                        let { isStickerPack: t = !0 } =
                                arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                            n = f.findIndex((t) => t.id === e),
                            l = j(e, n);
                        z.default.track(ed.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                            location: E?.location,
                            tab: eh.kx.STICKER,
                            collapsed: !l,
                            sticker_pack_id: t ? e : null,
                        });
                    },
                    [E, f, j],
                ),
                L = i.useCallback(
                    (e) => {
                        let n = f[e];
                        if (null != p) {
                            let { sendable: n, sendableWithPremium: i } = p;
                            if (0 === e && n.length > 0) return null;
                            if (rc(e, p))
                                return (0, l.jsx)(
                                    nW.A,
                                    {
                                        className: s()(l2.ln, l0.bV),
                                        "aria-label": em.intl.string(em.t.pAF6xE),
                                        icon: (0, l.jsx)(ej.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(ra),
                                        onClick: () => P(ra, { isStickerPack: !1 }),
                                        children: em.intl.string(em.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: i1.yF, children: (0, l.jsx)(eF.c, {}) }) : null,
                                    (0, l.jsx)(
                                        nW.A,
                                        {
                                            className: l2.ln,
                                            "aria-label": em.intl.string(em.t.wbfJFh),
                                            children: em.intl.string(em.t["05Z/0l"]),
                                        },
                                        "stickers-you-might-like-header",
                                    ),
                                ],
                            });
                        }
                        let i = s()(l2.ln, l0.bV),
                            r = _(n.id),
                            a =
                                r && n.stickers.length > 0
                                    ? (0, l.jsx)(lQ.A, {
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
                                    nW.A,
                                    {
                                        className: i,
                                        "aria-label": em.intl.formatToPlainString(em.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(ee.StarIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: r,
                                        collapsedPreview: a,
                                        onClick: () => P(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case Z.Z2.RECENT:
                                return (0, l.jsx)(
                                    nW.A,
                                    {
                                        className: i,
                                        "aria-label": em.intl.formatToPlainString(em.t["7lLCjZ"], {
                                            categoryName: n.name,
                                        }),
                                        icon: (0, l.jsx)(et.ClockIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: r,
                                        collapsedPreview: a,
                                        onClick: () => P(n.id, { isStickerPack: !1 }),
                                        children: n.name,
                                    },
                                    `header-${n.id}`,
                                );
                            case Z.Z2.GUILD:
                            case Z.Z2.EMPTY_GUILD_UPSELL: {
                                let e = eo.A.getGuild(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    nW.A,
                                    {
                                        className: i,
                                        "aria-label": em.intl.formatToPlainString(em.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(lF.A, {
                                            guild: e,
                                            size: i2,
                                            shouldAnimate: !1,
                                            className: l2.I4,
                                        }),
                                        isCollapsed: r,
                                        collapsedPreview: a,
                                        onClick: () => P(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                            case Z.Z2.PACK: {
                                let e = O.A.getStickerPack(n.id);
                                if (null == e) return null;
                                return (0, l.jsx)(
                                    nW.A,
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
                                        isCollapsed: r,
                                        collapsedPreview: a,
                                        onClick: () => P(e.id),
                                        children: e.name,
                                    },
                                    `h${e.id}`,
                                );
                            }
                        }
                    },
                    [t, p, f, _, P],
                ),
                M = i.useCallback(
                    (e) => {
                        if (null != p) {
                            let { sendable: t, sendableWithPremium: n } = p;
                            return 0 === e && t.length > 0
                                ? 0
                                : rc(e, p)
                                  ? 40
                                  : 40 + (t.length > 0 && n.length > 0 ? i7 : 0);
                        }
                        return 40;
                    },
                    [p],
                );
            return {
                renderRow: N,
                renderSection: w,
                renderSectionHeader: L,
                sectionHeaderHeight: M,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return rc(e, p)
                                ? (0, l.jsx)(lH.v, {}, "nitro-end-divider")
                                : rd(e, p)
                                  ? (0, l.jsx)(lH.p, {}, "nitro-start-divider")
                                  : null;
                        let n = f[e],
                            i = t.has(n.id),
                            r =
                                n.type !== Z.Z2.EMPTY_GUILD_UPSELL || i
                                    ? null
                                    : (0, l.jsx)(
                                          e1,
                                          {
                                              className: i1.Ij,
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
                                ? (s = (0, l.jsx)(lH.p, {}, "nitro-start-divider"))
                                : k(e) && (s = (0, l.jsx)(lH.v, {}, "nitro-end-divider")),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [f, t, p, x, I, T, k],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return rc(e, p) ? 33 : 41 * !!rd(e, p);
                        let n = f[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== Z.Z2.EMPTY_GUILD_UPSELL || l || (i += rs),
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
            isScrolling: y,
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
            listRef: E,
        }),
        { onScroll: M, upsell: D } = e3({
            canUseStickersEverywhere: k,
            listRef: E,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: P,
            sectionFooterHeight: R,
            className: l0.Kv,
        });
    i.useEffect(() => {
        M(E.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [M, f]);
    let q = (0, B.Fk)({
            activeCategoryIndex: C,
            isScrolling: y,
            listRef: E,
            onActiveCategoryIndexChange: G.bM.setActiveCategoryIndex,
            scrollOffset: 20,
            searchQuery: b,
        }),
        Q = i.useCallback(
            (e) => {
                (q(e), M(e));
            },
            [q, M],
        );
    return (
        (0, B.FV)({ searchQuery: b, activeCategoryIndex: C, listRef: E }),
        i.useImperativeHandle(
            S,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.scrollTo(...t);
                },
                scrollToSync: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.scrollToSync(...t);
                },
                getRowDescriptors: () => E.current?.getRowDescriptors() ?? [],
                getSectionDescriptors: () => E.current?.getSectionDescriptors() ?? [],
                scrollToSectionTop: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.scrollToSectionTop(...t);
                },
                scrollRowIntoView: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.scrollRowIntoView(...t);
                },
                getScrollerNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.getScrollerNode(...t);
                },
                scrollIntoViewNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.scrollIntoViewNode(...t);
                },
                getListDimensions: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return E.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                },
            }),
            [],
        ),
        (0, l.jsx)(F.f5, {
            value: I,
            children: (0, l.jsx)("div", {
                className: i1.iE,
                children: (0, l.jsxs)("div", {
                    className: i1.AD,
                    children: [
                        null != r && 0 === r.sendable.length && 0 === r.sendableWithPremium.length
                            ? (0, l.jsx)(eG.A, {
                                  message: em.intl.string(em.t["zc+LQd"]),
                                  className: i1.BZ,
                                  suggestions: (0, l.jsx)(ru, { onSuggestionClick: (e) => (0, W.Ri)(e, !0) }),
                              })
                            : (0, l.jsx)(eW.A, {
                                  role: "none presentation",
                                  listPadding: null != r ? rr : ri,
                                  onScroll: Q,
                                  renderRow: T,
                                  renderSection: j,
                                  renderSectionHeader: w,
                                  renderSectionFooter: _,
                                  rowCount: m,
                                  rowCountBySection: f,
                                  rowHeight: n > i5 ? rn : rl,
                                  sectionHeaderHeight: P,
                                  sectionFooterHeight: R,
                                  stickyHeaders: !0,
                                  ref: E,
                              }),
                        (0, l.jsx)(lK.A, { children: D }),
                    ],
                }),
            }),
        })
    );
};
function rm(e) {
    let { isShowingSearchResults: t, ...n } = e,
        i = (0, nj.vm)();
    return (0, l.jsx)(tV, { ...n, activeDescendant: t ? i : void 0 });
}
var rf = n(627167);
let rp = { getId: (e) => e.id, getName: (e) => e.name, getUsageKey: (e) => e.id },
    rg = new Set([Z.Z2.GUILD, Z.Z2.PACK, Z.Z2.FAVORITE, Z.Z2.RECENT]);
var rx = n(671644);
let rS = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    ry = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    rE = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    rC = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    rA = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    rI = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    rb = rA + 2,
    rv = rI + 2,
    rN = P()($.Qz, 200),
    rk = P()($.HA, 200);
function rT(e) {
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
        [x, S] = (0, W.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], L.x),
        y = i.useRef(""),
        E = (0, R.pD)(n),
        C = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        A = eV(E, C, n),
        I = (0, d.bG)([t2.Ay], () => t2.Ay.emojiPickerSortOrder),
        b = (0, d.bG)([iV.A], () => ((0, iG.P5)(I) ? iV.A.stickerFrecencyWithoutFetchingLatest.usageHistory : iG.Bi)),
        v = i.useMemo(
            () =>
                I === rf.h.DEFAULT
                    ? A
                    : A.map((e) => {
                          var t;
                          return rg.has(e.type) ? { ...e, stickers: ((t = e.stickers), (0, iG.Ez)(t, I, b, rp)) } : e;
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
        w = i.useMemo(() => new Set(_), [_]),
        P = i.useMemo(() => (0, tF.y)(N ? "" : x, C, n), [N, x, C, n]),
        M = i.useRef(null),
        D = i.useCallback(() => p.current?.focus(), []);
    (0, iF.A)(k, D);
    let z = (0, R.Gc)(),
        q = (0, R.UT)(),
        X = (0, d.cf)([O.A], () => O.A.getAllGuildStickers()),
        { sendable: Y = [], sendableWithPremium: ee = [] } = P ?? {},
        et = Y.length + ee.length,
        en = i.useCallback(
            (e) => {
                ("" === x ? (0, $.ry)(e) : (0, $.nQ)(e, x, et), r(e.sticker, Z.D6.STICKER_PICKER));
            },
            [r, x, et],
        ),
        el = null != j && j > rS,
        {
            rowCount: ei,
            rowCountBySection: er,
            stickersGrid: es,
            gutterWidth: ea,
            columnCounts: eo,
        } = (0, R._c)({
            filteredStickers: P,
            stickersCategories: v,
            collapsedStickersCategories: w,
            collapsePremiumSearchSection: w.has(ra),
            listWidth: j,
            listPaddingRight: ry,
            stickerNodeMargin: el ? rE : rC,
            stickerNodeWidth: el ? rb : rv,
        }),
        {
            getItemProps: eu,
            getRowProps: ec,
            gridContainerProps: ed,
            handleGridContainerKeyDown: eh,
            isUsingKeyboardNavigation: em,
        } = J({
            columnCounts: eo,
            stickersListRef: f,
            stickersGrid: es,
            onGridItemSelect: i.useCallback(
                (e, t) => {
                    let { location: l } = t;
                    switch (e.type) {
                        case Z.op.CREATE_STICKER:
                            ng(e.guild_id, c);
                            break;
                        case Z.op.STICKER:
                            if (null == e.sticker) break;
                            (0, td.F)({ descriptor: e, currentUser: C, channel: n, onSelect: en });
                    }
                },
                [c, C, n, en],
            ),
            store: G.bM,
            setInspectedStickerPosition: G.bM.setInspectedExpressionPosition,
            gridNavigatorId: eO.lq,
        });
    function ef() {
        let e = n.getGuildId(),
            l = [];
        null !== e && (l = O.A.getStickersByGuildId(e) ?? []);
        let i = 0;
        (null != X &&
            [...X.values()].forEach((e) => {
                i += e.length;
            }),
            (0, $.p4)({
                containerWidth: t,
                favoriteStickers: z,
                frequentlyUsedStickers: q,
                guildStickers: l,
                stickersTotal: i,
            }));
    }
    return (
        i.useEffect(
            () => () => {
                (G.bM.resetStoreState(), (0, Q.U)(!1));
            },
            [],
        ),
        i.useImperativeHandle(u, () => ({ onPickerOpen: ef })),
        i.useEffect(() => {
            ("" === y.current && "" !== x && (0, $.Fg)(), (y.current = x));
        }, [x]),
        i.useEffect(() => {
            N || (0 === et ? rN(x) : rk(x, et, S));
        }, [N, x, et, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsxs)(F.f5, {
            value: h,
            children: [
                (0, l.jsx)("div", {
                    className: rx.wx,
                    children: (0, l.jsx)(rm, {
                        ref: p,
                        onKeyDown: (e) => {
                            k ? M.current?.handleKeyDown(e) : eh(e);
                        },
                        stickersListRef: f,
                        channel: n,
                        defaultSearchPlaceholder: o,
                        isShowingSearchResults: k,
                    }),
                }),
                k && null != a
                    ? (0, l.jsx)(nj.Ay, {
                          ref: M,
                          channel: n,
                          pickerIntention: t4.EmojiIntention.CHAT,
                          config: a,
                          primaryType: "sticker",
                          analyticsLocation: c,
                          closePopout: s,
                      })
                    : T
                      ? (0, l.jsx)(eM, { className: rx.p$ })
                      : (0, l.jsxs)(l.Fragment, {
                            children: [
                                (0, l.jsx)("div", {
                                    ref: m,
                                    className: rx.AD,
                                    id: eO.lq,
                                    onMouseLeave: () => (0, lR.Uf)(G.bM),
                                    onMouseMove: (e) => (0, lR.Hn)(G.bM, e),
                                    ...ed,
                                    children:
                                        null != j
                                            ? (0, l.jsx)(rh, {
                                                  ref: f,
                                                  collapsedStickersCategories: w,
                                                  filteredStickers: P,
                                                  getStickerItemProps: eu,
                                                  getStickerRowProps: ec,
                                                  gridWidth: j,
                                                  gutterWidth: ea,
                                                  isUsingKeyboardNavigation: em,
                                                  onSelectSticker: en,
                                                  rowCount: ei,
                                                  rowCountBySection: er,
                                                  stickersCategories: v,
                                                  stickersGrid: es,
                                                  channel: n,
                                              })
                                            : null,
                                }),
                                (0, l.jsx)(iQ, { className: rx.jv, stickersListRef: f, stickersCategories: v }),
                                (0, l.jsx)(i$.A, { className: rx.qV, stickersGrid: es, channel: n, currentUser: C }),
                            ],
                        }),
                g && !k && (0, l.jsx)(tG.A, { onUpsellClicked: s }),
            ],
        })
    );
}
let rj = function (e) {
    let { ref: t, ...n } = e;
    return (
        (0, R.XQ)(),
        (0, l.jsx)("div", {
            className: rx.iE,
            id: eO.GX,
            "aria-labelledby": eO.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(D.y, { className: rx.Mz }) : (0, l.jsx)(rT, { ...n, ref: t }),
        })
    );
};
function r_(e) {
    let t = e?.nextElementSibling;
    return (0, c.vq)(t, HTMLElement) ? t : null;
}
var rR = n(223705);
let rO = i.memo(function (e) {
        let { isActive: t, viewType: n, autoFocus: i = !1, "aria-controls": r, children: a, ...o } = e;
        return (0, l.jsx)(f.D, {
            role: "tab",
            autoFocus: i,
            "aria-controls": t ? r : void 0,
            ...o,
            onClick: () => {
                (E.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: n, badged: !1 }), (0, W.U)(n));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(rR.Mf, { [rR.yR]: t }),
            children: (0, l.jsx)(ek.E, {
                variant: t ? "body-md/semibold" : "body-md/medium",
                color: "none",
                className: rR.Gn,
                children: a,
            }),
        });
    }),
    rw = { onSelectEmoji: () => {}, stickers: null, gifs: null },
    rP = i.memo(function (e) {
        let t,
            n,
            r,
            a,
            f,
            {
                returnRef: A,
                positionTargetRef: N,
                hideGifFavorites: _,
                onSelectGIF: w,
                onSelectEmoji: P,
                onSelectSticker: L,
                onSelectSound: M,
                channel: D,
                type: U,
                position: V,
                align: F,
                positionLayerClassName: G,
                closeOnModalOuterClick: B = !1,
                parentModalKey: K,
            } = e,
            H = i.useRef(null),
            z = i.useRef(!1),
            q = i.useRef(null),
            Q = i.useRef(null),
            { renderWindow: $, windowDispatch: Z } = i.useContext(T.Ay),
            { height: X, handleResizeHandleMouseDown: Y } = (function (e) {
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
                    f = (0, y.A)({
                        initialElementDimension: r,
                        maxDimension: s,
                        minDimension: c,
                        resizableDomNodeRef: t,
                        onElementResizeEnd: m,
                        orientation: y.R.VERTICAL_TOP,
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
            })({ containerRef: H, positionTargetRef: N, renderWindow: $ }),
            J = (0, W.RQ)((e) => e.activeView),
            ee = (0, R.ZO)(D),
            et = (0, d.bG)([O.A], () => !O.A.hasLoadedStickerPacks),
            en = (0, j.t)({ location: "expression_picker" }),
            el = (0, b.H)("expression_picker");
        i.useEffect(() => {
            el && (0, v.Fp)();
        }, [el]);
        let ei = (0, W.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            er = (0, d.bG)([t5.A], () => t5.A.isOpen()),
            es = null != K,
            ea = (0, m.LA)(K ?? ""),
            eo = U.gifs?.allowSending && !u.Fr && null != w,
            eu = U.stickers?.allowSending && null != L,
            ec = !U.expressionPicker?.onlyEmojis && (eo || eu),
            ef = U.expressionPicker?.emojiIntention ?? t4.EmojiIntention.CHAT,
            ep = el && (0, I.z)(ef),
            eg = ep && ei,
            ex = (0, W.RQ)((e) => "" !== e.searchQuery),
            eS = (0, nw.Es)(),
            ey = !0 === ec && ((ex && !eg && J !== eh.kx.SOUNDBOARD) || (eS && J === eh.kx.GIF)),
            eE =
                ((t = (0, d.bG)([lL.Ay], () => lL.Ay.useReducedMotion, [])),
                (n = i.useRef(null)),
                (r = i.useRef(null)),
                (a = i.useRef(null)),
                (f = i.useCallback((e) => {
                    ((n.current = e), (r.current = r_(e)?.offsetTop ?? null));
                }, [])),
                i.useLayoutEffect(() => {
                    let e = r_(n.current),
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
                            delay: 50 * !!ey,
                            fill: "backwards",
                        })));
                }, [ey, t]),
                i.useEffect(
                    () => () => {
                        a.current?.cancel();
                    },
                    [],
                ),
                f),
            eC = null != D.guild_id && ef !== t4.EmojiIntention.NO_CUSTOM_EMOJI,
            eA =
                J === eh.kx.EMOJI
                    ? { type: "emoji", showSortOptions: (0, nA.M)(ef, D.guild_id) }
                    : J === eh.kx.STICKER && eu
                      ? { type: "sticker" }
                      : null,
            eI = i.useCallback(
                (e) => {
                    if ((!es && (0, m.ue)()) || (es && !(ea && B)) || er || e.defaultPrevented) return;
                    let { target: t } = e;
                    if (
                        ((0, c.vq)(t) && null != t.closest("." + eh.VQ)) ||
                        ((0, c.vq)(t) && null != Q.current && (0, nl.H)(Q.current, t))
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
                        null != Q.current &&
                        e.target.contains(Q.current) &&
                        e.preventDefault(),
                        (0, W.v8)());
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && t8._.dispatchToLastSubscribed(ed.jej.TEXTAREA_FOCUS);
                },
                [B, ea, es, er],
            ),
            eb = i.useCallback(() => {
                (0, W.v8)();
            }, []),
            ev = i.useMemo(() => (!0 === eu && null != L ? { onSelect: L } : null), [eu, L]),
            eN = i.useMemo(() => (!0 === eo && null != w ? { onSelect: w } : null), [eo, w]),
            ek = i.useMemo(() => (ec ? { onSelectEmoji: P, stickers: ev, gifs: eN } : void 0), [ec, P, ev, eN]),
            eT = ec ? em.intl.string(nx.default["5x+7Jv"]) : void 0;
        (i.useLayoutEffect(() => {
            function e() {
                J === eh.kx.GIF && (0, W.v8)();
            }
            return (
                $.addEventListener("mousedown", eI),
                $.addEventListener("contextmenu", eI),
                Z.subscribe(ed.jej.POPOUT_CLOSE, eb),
                t8._.subscribe(ed.jej.CLOSE_GIF_PICKER, e),
                () => {
                    ($.removeEventListener("mousedown", eI),
                        $.removeEventListener("contextmenu", eI),
                        Z.unsubscribe(ed.jej.POPOUT_CLOSE, eb),
                        t8._.unsubscribe(ed.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [J, eb, eI, $, Z]),
            (0, p.tj)(H, { returnRef: A }));
        let [ej, e_] = (0, C.kn)(en ? [h.M.SOUNDMOJI_BADGE] : []),
            [eR, ew] = i.useState(!1);
        (i.useEffect(() => {
            J === eh.kx.SOUNDBOARD && ew(!0);
        }, [J]),
            i.useEffect(
                () => () => {
                    eR && e_(t3.i.TAKE_ACTION);
                },
                [eR, e_],
            ),
            i.useEffect(
                () => (
                    (0, W.Ri)(""),
                    () => {
                        ((0, W.Ri)(""), ni.Se(), (0, n_.i)());
                    }
                ),
                [],
            ),
            i.useEffect(() => {
                ((!es && (0, m.ue)()) || (es && !ea)) && (0, W.v8)();
            }, [ea, es]),
            i.useEffect(() => {
                null != Q.current &&
                    !z.current &&
                    (J === eh.kx.EMOJI
                        ? q?.current?.onPickerOpen != null && (q?.current?.onPickerOpen(), (z.current = !0))
                        : J === eh.kx.STICKER
                          ? q?.current?.onPickerOpen == null || et || (q?.current?.onPickerOpen(), (z.current = !0))
                          : (E.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_OPENED, {
                                width: Q.current.offsetWidth,
                                tab: J,
                                badged: !1,
                            }),
                            (z.current = !0)));
            }));
        let eP = i.useCallback((e, t) => M?.(e, "soundboard_picker", t), [M]),
            eL = U.soundmoji?.allowSending === !0 && null != M,
            eM = null != G ? G : "left" === F ? rR.sj : rR.Jg,
            eD = eo
                ? (0, l.jsx)(rO, {
                      id: t6.g9,
                      "aria-controls": t6.ni,
                      "aria-selected": J === eh.kx.GIF,
                      isActive: J === eh.kx.GIF,
                      viewType: eh.kx.GIF,
                      children: em.intl.string(em.t["6gUTsS"]),
                  })
                : null,
            eU = eu
                ? (0, l.jsx)(rO, {
                      id: eO.LD,
                      "aria-controls": eO.GX,
                      "aria-selected": J === eh.kx.STICKER,
                      isActive: J === eh.kx.STICKER,
                      autoFocus: !ee,
                      viewType: eh.kx.STICKER,
                      children: em.intl.string(em.t.nf1s3u),
                  })
                : null,
            eV = (0, l.jsx)(rO, {
                id: t6.k1,
                "aria-controls": t6.Do,
                "aria-selected": J === eh.kx.EMOJI,
                isActive: J === eh.kx.EMOJI,
                viewType: eh.kx.EMOJI,
                children: em.intl.string(em.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ed.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(k.nE, {
                className: s()(rR.T8, eM),
                targetRef: N,
                position: V,
                align: F,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(rR.V6, { [rR.D0]: !ec, [rR.zw]: "left" === F }),
                        ref: H,
                        style: { height: X },
                        role: "dialog",
                        "aria-label": em.intl.string(em.t.Utlwvi),
                        children: t
                            ? (0, l.jsx)("div", {
                                  className: rR.jP,
                                  style: { [F]: 0 },
                                  ref: Q,
                                  children: (0, l.jsxs)("div", {
                                      className: s()(rR.FG, { [rR.Tm]: ey }),
                                      children: [
                                          (0, l.jsx)("div", {
                                              className: rR.iT,
                                              onMouseDown: Y,
                                              children: (0, l.jsx)("div", { className: rR.Di, "aria-hidden": !0 }),
                                          }),
                                          ec
                                              ? (0, l.jsxs)("nav", {
                                                    className: rR.C$,
                                                    ref: eE,
                                                    children: [
                                                        (0, l.jsxs)("div", {
                                                            className: rR.CT,
                                                            role: "tablist",
                                                            "aria-label": em.intl.string(em.t["2j4Vgd"]),
                                                            children: [
                                                                eV,
                                                                eU,
                                                                eD,
                                                                en &&
                                                                    eL &&
                                                                    (0, l.jsx)(rO, {
                                                                        id: t6.N6,
                                                                        "aria-controls": t6.AA,
                                                                        "aria-selected": J === eh.kx.SOUNDBOARD,
                                                                        isActive: J === eh.kx.SOUNDBOARD,
                                                                        viewType: eh.kx.SOUNDBOARD,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: rR.sd,
                                                                            children: [
                                                                                em.intl.string(nx.default.BYt55g),
                                                                                null != ej &&
                                                                                    (0, l.jsx)(g.E, {
                                                                                        type: "new",
                                                                                        variant: "primary",
                                                                                    }),
                                                                            ],
                                                                        }),
                                                                    }),
                                                            ],
                                                        }),
                                                        eC || null != eA
                                                            ? (0, l.jsxs)("div", {
                                                                  className: rR.hE,
                                                                  children: [
                                                                      null != eA
                                                                          ? (0, l.jsx)(nE.A, { options: eA })
                                                                          : null,
                                                                      eC
                                                                          ? (0, l.jsx)(ny, {
                                                                                channel: D,
                                                                                canAddStickers: !0 === eu,
                                                                                closePopout: eb,
                                                                            })
                                                                          : null,
                                                                  ],
                                                              })
                                                            : null,
                                                    ],
                                                })
                                              : null,
                                          J === eh.kx.STICKER && eu
                                              ? (0, l.jsx)(rj, {
                                                    isLoading: et,
                                                    channel: D,
                                                    containerWidth: 544,
                                                    onSelectSticker: L,
                                                    closePopout: eb,
                                                    combinedSearch: ek,
                                                    defaultSearchPlaceholder: eT,
                                                    ref: (e) => {
                                                        q.current = e;
                                                    },
                                                })
                                              : null,
                                          J === eh.kx.GIF && eo
                                              ? (0, l.jsx)(lg, {
                                                    onSelectGIF: w,
                                                    hideFavorites: _,
                                                    channel: D,
                                                    combinedSearch: ek ?? rw,
                                                    defaultSearchPlaceholder: eT ?? (0, nr.w)(),
                                                    closePopout: eb,
                                                })
                                              : null,
                                          J === eh.kx.EMOJI || U.expressionPicker?.onlyEmojis === !0
                                              ? (0, l.jsx)(nC.A, {
                                                    hasTabWrapper: !0,
                                                    persistSearch: !0,
                                                    channel: D,
                                                    containerWidth: 544,
                                                    pickerIntention: ef,
                                                    showAddEmojiButton: !ec && eC,
                                                    showOptionsButton: !ec,
                                                    closePopout: eb,
                                                    onSelectEmoji: P,
                                                    ref: (e) => {
                                                        q.current = e;
                                                    },
                                                    isViewingEmojiPacks: eg,
                                                    onViewEmojiPacksChange: ep ? W.ke : void 0,
                                                    combinedSearch: ek,
                                                    defaultSearchPlaceholder: eT,
                                                })
                                              : null,
                                          J === eh.kx.SOUNDBOARD
                                              ? (0, l.jsx)(iU, {
                                                    guildId: D.guild_id,
                                                    channel: D,
                                                    containerWidth: 544,
                                                    onClose: eb,
                                                    onSelect: eP,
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
function rL(e) {
    return (0, nn.G)("expression_picker") ? (0, l.jsx)(rP, { ...e }) : (0, l.jsx)(nt, { ...e });
}
