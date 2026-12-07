n.d(t, { A: () => rb });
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
    N = n(156880),
    v = n(803901),
    T = n(750506),
    k = n(267102),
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
let eN = (e) => {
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
var ev = n(534514),
    eT = n(834730),
    ek = n(43990),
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
                (0, l.jsx)(ev.D, {
                    className: eP.wx,
                    variant: "heading-xl/semibold",
                    children: em.intl.string(em.t.HEm04J),
                }),
                (0, l.jsx)(eT.E, {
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
                (0, l.jsx)(ek.$, {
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
    eW = n(537652),
    eG = n(962125),
    eB = n(286509),
    eK = n(414872),
    eH = n(448645),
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
                      (0, l.jsx)(eT.E, {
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
                      (0, l.jsx)(eT.E, {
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
    e9 = n(371680),
    e7 = n(683522);
let te = (0, q.xI)(M.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_PRIMARY_DIMENSIONS),
    tt = (0, q.xI)(M.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_INSPECTOR_BAR_GRAPHIC_SECONDARY_DIMENSIONS),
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
                          className: e7.P,
                          children: (0, l.jsx)(e4.PlusSmallIcon, {
                              size: "md",
                              color: "currentColor",
                              className: e7.K,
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
            stickerClassName: y,
            stickerDescriptors: E,
            stickerPadding: C,
            stickerSize: A,
            ownedStickerPacks: I,
            enlargeOnInteraction: b = !1,
            channel: N,
            currentUser: v,
            checkSendability: T = !0,
            isSectionNitroLocked: k = !1,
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
                                    (0, l.jsx)(eT.E, {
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
                    let a = (T ? (0, eD.W$)(e.sticker, v, N) : eD.Ux.SENDABLE) !== eD.Ux.SENDABLE && !k,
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
    tN = tA + 2 + tb,
    tv = tI + 2 + tb,
    tT = [tp, tx, tS, ty],
    tk = [tg, tx, tS, ty],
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
                    children: (0, l.jsx)(eT.E, { variant: "body-sm/normal", color: "text-default", children: e }),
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
        [C, A] = W.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], L.x),
        { analyticsLocations: I } = (0, F.Ay)(V.A.STICKER_PICKER),
        b = (0, G.RQ)((e) => e.searchQuery),
        N = (0, d.bG)([O.A], () => O.A.getPremiumPacks()),
        v = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        T = eH.Ay.canUseCustomStickersEverywhere(v),
        [k, j] = i.useState(0),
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
                        s = (0, G.RQ)((e) => e.searchQuery);
                    return {
                        handleStickerInspect: i.useCallback((e) => {
                            let { visibleRowIndex: t, columnIndex: n, gridSectionIndex: l } = e;
                            (W.bM.setActiveCategoryIndex(l),
                                W.bM.setInspectedExpressionPosition(n, t, Y.t.MOUSE_EVENT),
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
                N = i.useCallback((e) => {
                    K.tP.updateSetting(Array.from(e));
                }, []),
                v = i.useCallback(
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
                j = i.useCallback(
                    (e, t) => {
                        let n = f[e],
                            i = tw(e, p),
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
                    [p, f, T],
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
                            N(l));
                    },
                    [E, t, N],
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
                renderRow: v,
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
                            k(e)
                                ? (s = (0, l.jsx)(eK.A, { className: th.$2 }))
                                : T(e) && (s = (0, l.jsx)("div", { className: th.pQ })),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [f, t, p, x, I, k, T],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return tw(e, p) ? 33 : 41 * !!tP(e, p);
                        let n = f[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== Z.Z2.EMPTY_GUILD_UPSELL || l || (i += tj),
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
            isScrolling: y,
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
        { onScroll: q, upsell: Q } = e3({
            canUseStickersEverywhere: T,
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
            onActiveCategoryIndexChange: W.bM.setActiveCategoryIndex,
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
                                ? (0, l.jsx)(eW.A, {
                                      message: em.intl.string(em.t["zc+LQd"]),
                                      className: th.__invalid_noSearchResultsContainer,
                                      suggestions: (0, l.jsx)(tO, { onSuggestionClick: (e) => (0, G.Ri)(e, !0) }),
                                  })
                                : (0, l.jsx)(eG.A, {
                                      role: "none presentation",
                                      listPadding: null != r ? tk : tT,
                                      onScroll: en,
                                      renderRow: _,
                                      renderSection: R,
                                      renderSectionHeader: M,
                                      renderSectionFooter: w,
                                      rowCount: m,
                                      rowCountBySection: f,
                                      rowHeight: n > tm ? tN : tv,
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
        { searchQuery: d, isSearchSuggestion: h } = (0, G.RQ)(
            (e) => ({ searchQuery: e.searchQuery, isSearchSuggestion: e.isSearchSuggestion }),
            L.x,
        ),
        m = W.bM.useStore((e) => e.searchPlaceholder),
        [f, p] = W.bM.useStore((e) => [e.inspectedExpressionPosition, e.hasInteracted], L.x),
        g = i.useCallback(
            (e) => {
                (W.bM.setActiveCategoryIndex("" === e ? 0 : -1),
                    W.bM.setInspectedExpressionPosition(0, 0),
                    W.bM.setSearchPlaceholder(null),
                    (0, G.Ri)(e),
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
    tW = n(984539),
    tG = n(970099);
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
        [x, S] = (0, G.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], L.x),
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
        N = K.tP.useSetting(),
        v = i.useMemo(() => new Set(N), [N]),
        T = i.useMemo(() => (0, tF.y)(x, C, r), [x, C, r]),
        k = (0, R.Gc)(),
        j = (0, R.UT)(),
        _ = (0, d.cf)([O.A], () => O.A.getAllGuildStickers()),
        { sendable: w = [], sendableWithPremium: P = [] } = T ?? {},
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
            filteredStickers: T,
            stickersCategories: A,
            collapsedStickersCategories: v,
            collapsePremiumSearchSection: v.has(t_),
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
            store: W.bM,
            setInspectedStickerPosition: W.bM.setInspectedExpressionPosition,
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
                favoriteStickers: k,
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
                    className: tG.wx,
                    children: (0, l.jsx)(tV, { ref: p, onKeyDown: es, stickersListRef: f, channel: r }),
                }),
                I
                    ? (0, l.jsx)(eM, { className: tG.p$ })
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)("div", {
                                  ref: h,
                                  className: tG.AD,
                                  id: eO.lq,
                                  ...er,
                                  children:
                                      null != b
                                          ? (0, l.jsx)(tL, {
                                                ref: f,
                                                collapsedStickersCategories: v,
                                                filteredStickers: T,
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
                              (0, l.jsx)(eN, { stickersListRef: f, stickersCategories: A }),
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
            id: eO.GX,
            "aria-labelledby": eO.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(D.y, { className: tG.Mz }) : (0, l.jsx)(t0, { ...n, ref: t }),
        })
    );
};
var t2 = n(964404),
    t5 = n(712687),
    t8 = n(188567),
    t3 = n(49999),
    t6 = n(732139),
    t4 = n(307731),
    t9 = n(818625);
let t7 = 498 + t6.as.MEDIUM,
    ne = i.memo(function (e) {
        let { isActive: t, className: n, viewType: i, autoFocus: r = !1, "aria-controls": a, ...o } = e;
        return (0, l.jsx)(f.D, {
            role: "tab",
            autoFocus: r,
            "aria-controls": t ? a : void 0,
            ...o,
            onClick: () => {
                (E.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: i, badged: !1 }), (0, G.U)(i));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(n, t9.oi, t9.pc, { [t9.Mv]: t }),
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
            $ = (0, G.RQ)((e) => e.activeView),
            Z = (0, R.ZO)(L),
            { renderWindow: X, windowDispatch: Y } = i.useContext(k.Ay),
            J = (0, d.bG)([O.A], () => !O.A.hasLoadedStickerPacks),
            ee = (0, j.t)({ location: "expression_picker" }),
            et = (0, b.H)("expression_picker");
        i.useEffect(() => {
            et && (0, N.Fp)();
        }, [et]);
        let en = (0, G.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            el = (0, d.bG)([t5.A], () => t5.A.isOpen()),
            ei = null != W,
            er = (0, m.LA)(W ?? ""),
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
                        (0, G.v8)());
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && t8._.dispatchToLastSubscribed(ed.jej.TEXTAREA_FOCUS);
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
            eN = null != V ? V : "left" === U ? t9.sj : t9.Jg,
            ev = es
                ? (0, l.jsx)(ne, {
                      id: t6.g9,
                      "aria-controls": t6.ni,
                      "aria-selected": $ === eh.kx.GIF,
                      isActive: $ === eh.kx.GIF,
                      viewType: eh.kx.GIF,
                      children: em.intl.string(em.t["6gUTsS"]),
                  })
                : null,
            eT = ea
                ? (0, l.jsx)(ne, {
                      id: eO.LD,
                      "aria-controls": eO.GX,
                      "aria-selected": $ === eh.kx.STICKER,
                      isActive: $ === eh.kx.STICKER,
                      autoFocus: !Z,
                      viewType: eh.kx.STICKER,
                      children: (0, l.jsx)("div", { className: t9.dG, children: em.intl.string(em.t.nf1s3u) }),
                  })
                : null,
            ek = (0, l.jsx)(ne, {
                id: t6.k1,
                "aria-controls": t6.Do,
                "aria-selected": $ === eh.kx.EMOJI,
                isActive: $ === eh.kx.EMOJI,
                viewType: eh.kx.EMOJI,
                children: em.intl.string(em.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ed.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(T.nE, {
                className: s()(t9.T8, eN),
                targetRef: n,
                position: D,
                align: U,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(t9.V6, { [t9.D0]: !eo }),
                        ref: B,
                        role: "dialog",
                        "aria-label": em.intl.string(em.t.Utlwvi),
                        children: t
                            ? (0, l.jsxs)("div", {
                                  className: t9.jP,
                                  style: { width: null == q ? void 0 : q, [U]: 0 },
                                  ref: z,
                                  children: [
                                      (0, l.jsx)("div", { className: t9.Di, onMouseDown: Q, style: { [eb]: -2 } }),
                                      (0, l.jsxs)("div", {
                                          className: s()(t9.FG, { [t9.$D]: ef }),
                                          children: [
                                              ep
                                                  ? (0, l.jsx)("nav", {
                                                        className: t9.C$,
                                                        children: (0, l.jsxs)("div", {
                                                            className: t9.CT,
                                                            role: "tablist",
                                                            "aria-label": em.intl.string(em.t["2j4Vgd"]),
                                                            children: [
                                                                ev,
                                                                eT,
                                                                ek,
                                                                ee &&
                                                                    eI &&
                                                                    (0, l.jsx)(ne, {
                                                                        id: t6.N6,
                                                                        "aria-controls": t6.AA,
                                                                        "aria-selected": $ === eh.kx.SOUNDBOARD,
                                                                        isActive: $ === eh.kx.SOUNDBOARD,
                                                                        viewType: eh.kx.SOUNDBOARD,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: t9.sd,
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
                                                  ? (0, l.jsx)(v.A, {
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
                                                        emojiSize: null != q && q < t7 ? t6.as.MEDIUM : t6.as.LARGE,
                                                        pickerIntention: eu,
                                                        showAddEmojiButton: null == L || null != L.guild_id,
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
                                                        className: t9.z,
                                                        children: (0, l.jsx)(_.A, {
                                                            guildId: L.guild_id,
                                                            channel: L,
                                                            containerWidth: q,
                                                            onClose: ex,
                                                            onSelect: eA,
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
    nN = n(996566),
    nv = n(884037),
    nT = n(821102),
    nk = n(249929),
    nj = n(710790);
n(321073);
var n_ = n(516521),
    nR = n(555704),
    nO = n(238399),
    nw = n(25277),
    nP = n(327143),
    nL = n(546117),
    nM = n(740527),
    nD = n(620632),
    nU = n(773669);
let nV = { status: "loading" },
    nF = { status: "failed" },
    nW = null,
    nG = null;
function nB(e) {
    return e.replace(/^https?:/, "");
}
function nK(e) {
    return null == nW || nW.locale !== e || (null != nW.expiresAt && nW.expiresAt <= Date.now()) ? null : nW.state;
}
var nH = n(358726);
let nz = (0, q.xI)(nI.A.space.PX_40),
    nq = (0, q.xI)(nI.A.space.PX_16),
    nQ = (0, q.xI)(nI.A.space.PX_8),
    n$ = (0, q.xI)(nI.A.space.PX_8),
    nZ = (0, q.xI)(nI.A.space.PX_64),
    nX = nZ + 2 * (n$ + 1) + 2 * nQ,
    nY = { top: 0, bottom: nX, left: nq, right: nq },
    nJ = { ...nY, bottom: nQ },
    n0 = ":skeleton:",
    n1 = "gif-favorites";
function n2(e, t) {
    return `${e.id}:${(0, nM.se)(t)}`;
}
function n5(e) {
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
            className: s()(nH.BA, { [nH.tS]: r.start, [nH.Yp]: r.end }),
            onWheel: c,
            children: (0, l.jsx)(n_.zC, {
                ref: n,
                orientation: "horizontal",
                className: nH.Te,
                onScroll: u,
                children: t,
            }),
        })
    );
}
let n8 = i.memo(function (e) {
    let { category: t, isSelected: n, imagePool: r, videoPool: a, onSelect: o } = e,
        u = i.useCallback(() => o(t.name), [o, t.name]),
        c = i.useCallback(
            () =>
                (0, l.jsx)("div", {
                    className: nH.Jm,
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
        className: s()(nH.z9, { [nH.Q3]: n }),
        children: (0, l.jsx)(nv.uG, {
            item: t,
            index: 0,
            format: t.format,
            src: t.src,
            coords: { position: "absolute", top: 0, left: 0, width: 112, height: nZ },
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
function n3(e) {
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
            analyticsLocation: g,
        } = e,
        S = i.useRef(null),
        { imagePool: y, videoPool: E } = (0, nv.d5)(),
        C = (function (e) {
            let t = (0, d.bG)([nU.default], () => nU.default.locale),
                [n, l] = i.useState(() => new Map());
            return (
                i.useEffect(() => {
                    if (null != nK(t)) return;
                    let n = !0;
                    return (
                        !(async function () {
                            let i = await (async function (e, t) {
                                (null == nG || nG.locale !== e) &&
                                    (nG = {
                                        locale: e,
                                        promise: (async function (e, t) {
                                            let n = Date.now(),
                                                l = nT.A.getSelectedFormatType();
                                            (0, ni.Qh)(ed.dD.TRENDING_GIFS, t);
                                            try {
                                                let { body: i } = await nD.Bo.get({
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
                                                            src: nB(i),
                                                            gifSrc: nB(r),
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
                                                return nF;
                                            }
                                        })(e, t),
                                    });
                                let n = nG;
                                try {
                                    let t = await n.promise;
                                    return (
                                        (nW = {
                                            locale: e,
                                            state: t,
                                            expiresAt: "failed" === t.status ? Date.now() + 3e4 : null,
                                        }),
                                        t
                                    );
                                } finally {
                                    nG === n && (nG = null);
                                }
                            })(t, e);
                            n && l((e) => new Map(e).set(t, i));
                        })(),
                        () => {
                            n = !1;
                        }
                    );
                }, [t, e]),
                nK(t) ?? n.get(t) ?? nV
            );
        })(g),
        A = (0, d.bG)([nT.A], () => nT.A.getTrendingCategories());
    i.useEffect(() => {
        0 === A.length && (0, ni.k8)();
    }, [A.length]);
    let { collapsedSections: I, toggleSection: b } =
        ((n = (0, d.bG)([t2.Ay], () => t2.Ay.gifPickerCollapsedSections)),
        (r = i.useCallback(
            (e) => {
                let t = n.includes(e) ? n.filter((t) => t !== e) : [...n, e];
                x.Ay.updatedUnsyncedSettings({ gifPickerCollapsedSections: t });
            },
            [n],
        )),
        { collapsedSections: n, toggleSection: r });
    ((t = !o && !I.includes(n1)),
        (a = i.useRef(!1)),
        i.useEffect(() => {
            !a.current &&
                t &&
                0 !== u.length &&
                ((a.current = !0),
                (0, ni.Qh)(ed.dD.FAVORITES, g),
                (0, ni.H9)(u, ed.dD.FAVORITES, { limit: null, location: g }));
        }, [u, t, g]));
    let [N, v] = i.useState(null),
        T = i.useMemo(() => {
            let e = [];
            return (
                !o &&
                    u.length > 0 &&
                    e.push({
                        id: n1,
                        isCollapsible: !0,
                        name: em.intl.string(em.t.y3LQCG),
                        icon: (0, l.jsx)(ee.StarIcon, { size: "xs", color: "currentColor" }),
                        resultType: ed.dD.FAVORITES,
                        items: u,
                        isLoading: !1,
                    }),
                "failed" !== C.status &&
                    e.push({
                        id: "gif-trending",
                        isCollapsible: !1,
                        name: em.intl.string(em.t.H6zNFz),
                        icon: (0, l.jsx)(nR.AnalyticsIcon, { size: "xs", color: "currentColor" }),
                        resultType: ed.dD.TRENDING_GIFS,
                        items: "loaded" === C.status ? C.items : [],
                        isLoading: "loading" === C.status,
                    }),
                e
            );
        }, [o, u, C]),
        k = i.useCallback((e) => e.isCollapsible && I.includes(e.id), [I]),
        j = i.useMemo(() => T.map((e) => (k(e) ? 0 : e.isLoading ? nM.WZ.length : e.items.length)), [T, k]),
        _ = i.useMemo(() => A.filter((e) => e.type === ed.dD.TRENDING_CATEGORY), [A]),
        R = _.length > 0,
        O = i.useCallback(
            (e, t) => {
                let n = T[e];
                if (null == n) return null;
                if (n.isLoading) return `${n.id}${n0}${t}`;
                let l = n.items[t];
                return null == l ? null : n2(n, l);
            },
            [T],
        ),
        w = i.useCallback(
            (e, t, n) => {
                let l = T[e];
                if (null == l) return 0;
                if (l.isLoading) return nM.WZ[t % nM.WZ.length];
                let i = l.items[t];
                return null == i || i.width <= 0 ? n : Math.round((n * i.height) / i.width);
            },
            [T],
        ),
        P = i.useCallback(
            (e, t, n, l) => {
                (c(t, l),
                    (0, ni.g4)({
                        type: e.resultType,
                        index: n,
                        offset: 0,
                        limit: null,
                        results: e.items.length,
                        totalResults: e.items.length,
                        query: "",
                        gifId: t.id,
                        location: g,
                    }));
            },
            [c, g],
        ),
        L = i.useMemo(() => new Map(T.map((e) => [e.id, (t, n, l) => P(e, t, n, l)])), [T, P]),
        M = i.useCallback(
            (e, t, n, i) => {
                let r = T[e];
                if (null == r) return null;
                if (r.isLoading) return (0, l.jsx)(nM.ow, { style: n }, i);
                let s = r.items[t];
                return null == s
                    ? null
                    : (0, l.jsx)(
                          nv.uG,
                          {
                              item: s,
                              index: t,
                              format: s.format,
                              src: s.src,
                              coords: n,
                              onClick: L.get(r.id),
                              onContextMenu: nM.TB,
                              renderExtras: nM.Sb,
                              focused: i === N,
                              imagePool: y,
                              videoPool: E,
                              "aria-label": (0, nv.$A)(s.src, t),
                          },
                          i,
                      );
            },
            [T, L, N, y, E],
        ),
        D = i.useMemo(() => new Map(T.map((e) => [e.id, () => b(e.id)])), [T, b]),
        U = i.useCallback(
            (e, t, n) => {
                let i = T[e];
                if (null == i) return null;
                let r = k(i);
                return (0, l.jsx)(
                    nL.A,
                    {
                        className: nH.wx,
                        style: t,
                        icon: i.icon,
                        isCollapsed: i.isCollapsible ? r : void 0,
                        onClick: i.isCollapsible ? D.get(i.id) : void 0,
                        collapsedPreview: r ? (0, l.jsx)(nM.JB, { items: i.items }) : void 0,
                        children: i.name,
                    },
                    n,
                );
            },
            [T, k, D],
        ),
        V = i.useCallback(() => nz, []),
        F = i.useCallback(() => S.current?.getItemGrid() ?? [], []),
        W = i.useRef(null),
        G = i.useCallback(() => {
            let e = S.current?.getCoordsMap() ?? {};
            if (W.current?.source === e) return W.current.absolute;
            let t = {};
            return (
                T.forEach((n, l) => {
                    let i = e[`__section__${l}`]?.top ?? 0;
                    for (let [l, r] of Object.entries(e))
                        null != r && l.startsWith(`${n.id}:`) && !l.includes(n0) && (t[l] = { ...r, top: r.top + i });
                }),
                (W.current = { source: e, absolute: t }),
                t
            );
        }, [T]),
        B = i.useCallback(
            (e) => {
                let t = G()[e];
                (null != t && S.current?.scrollIntoViewRect({ start: t.top - nz - 10, end: t.top + t.height + 10 }),
                    v(e));
            },
            [G],
        ),
        K = i.useCallback(
            (e, t) => {
                for (let n of T) {
                    let l = n.items.findIndex((t) => n2(n, t) === e);
                    if (-1 !== l) return void P(n, n.items[l], l, t);
                }
            },
            [T, P],
        ),
        H = i.useCallback(
            (e) => {
                e === h ? f() : m(e);
            },
            [h, m, f],
        );
    return (0, l.jsxs)("div", {
        className: s()(nH.DY, { [nH.HE]: R }),
        children: [
            null != p
                ? (0, l.jsxs)("div", {
                      className: nH.Yq,
                      children: [
                          (0, l.jsxs)("div", {
                              className: nH.bV,
                              children: [
                                  (0, l.jsx)(nc.K, {
                                      variant: "secondary",
                                      size: "sm",
                                      icon: nb.ArrowSmallLeftIcon,
                                      "aria-label": em.intl.string(em.t["13/7kX"]),
                                      onClick: f,
                                  }),
                                  (0, l.jsx)(eT.E, {
                                      tag: "span",
                                      variant: "body-sm/semibold",
                                      color: "none",
                                      lineClamp: 1,
                                      className: nH.p8,
                                      children: h,
                                  }),
                              ],
                          }),
                          p,
                      ],
                  })
                : (0, l.jsx)(nw.A, {
                      getItemGrid: F,
                      getCoordsMap: G,
                      onFocus: B,
                      onSelect: K,
                      children: (0, l.jsx)(nP.A, {
                          desiredItemWidth: 200,
                          maxColumns: 8,
                          children: (e) =>
                              (0, l.jsx)(nO.f, {
                                  ref: S,
                                  className: nH.p_,
                                  sections: j,
                                  columns: e,
                                  itemGutter: nM.j$,
                                  padding: R ? nY : nJ,
                                  getItemKey: O,
                                  getItemHeight: w,
                                  getSectionHeight: V,
                                  renderSection: U,
                                  renderItem: M,
                                  chunkSize: 128,
                              }),
                      }),
                  }),
            R
                ? (0, l.jsx)("div", {
                      className: nH.Ec,
                      "data-gif-category-strip": !0,
                      children: (0, l.jsx)(n5, {
                          children: _.map((e) =>
                              (0, l.jsx)(
                                  n8,
                                  { category: e, isSelected: e.name === h, imagePool: y, videoPool: E, onSelect: H },
                                  e.name,
                              ),
                          ),
                      }),
                  })
                : null,
        ],
    });
}
function n6(e) {
    let { query: t, placeholder: n, isShowingSearchResults: i, onChange: r, onClear: s, onKeyDown: a, ref: o } = e,
        u = (0, nk.vm)();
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
var n4 = n(650583),
    n9 = n(343592);
let n7 = (0, q.xI)(nI.A.space.PX_16),
    le = { top: 0, right: n7, bottom: nX, left: n7 };
function lt(e) {
    return e.stopPropagation();
}
let ln = { kind: "front" },
    ll = { kind: "search" };
class li extends i.PureComponent {
    state = { view: ln };
    componentDidMount() {
        ((0, nj.X)({ trackOpened: !0 }),
            document.addEventListener("keydown", this.backToFrontPage),
            "" !== this.props.query &&
                (nT.A.getResultQuery() === this.props.query
                    ? this.setState({ view: ll })
                    : this.search(this.props.query, ed.dD.SEARCH)));
    }
    componentDidUpdate(e) {
        let { view: t } = this.state;
        ("" === e.query && "" !== this.props.query && "front" === t.kind && this.search(this.props.query, ed.dD.SEARCH),
            "" !== e.query && "" === this.props.query && "search" === t.kind && this.setState({ view: ln }));
    }
    componentWillUnmount() {
        document.removeEventListener("keydown", this.backToFrontPage);
    }
    search(e, t, n) {
        (ni.$P(e, t, n, void 0, this.props.analyticsLocation), this.setState({ view: "" === e ? ln : ll }));
    }
    handleSelectGIF = (e, t) => {
        document.activeElement?.closest("[data-gif-category-strip]") != null
            ? document.activeElement?.dispatchEvent(new MouseEvent("click", { bubbles: !0 }))
            : this.props.onSelectGIF(e, t);
    };
    backToFrontPage = (e) => {
        e.key !== n4.dh.ESCAPE ||
            "front" === this.state.view.kind ||
            e.defaultPrevented ||
            (0, m.ue)() ||
            t5.A.isOpen() ||
            (e.stopPropagation(), e.preventDefault(), this.handleClearQuery());
    };
    focusSearchBar() {
        this.props.searchBarRef.current?.focus();
    }
    handleChangeQuery = (e) => {
        ((0, G.Ri)(e), this.search(e, ed.dD.SEARCH));
    };
    handleSearchBarKeyDown = (e) => {
        "search" === this.state.view.kind && this.props.searchResultsRef.current?.handleKeyDown(e);
    };
    handleSelectSuggestion = (e) => {
        ((0, G.Ri)(""), ni.Se(), this.search(e, ed.dD.SEARCH_SUGGESTION, !0));
    };
    handleClearQuery = () => {
        ((0, G.Ri)(""), ni.Se(), this.setState({ view: ln }, () => this.focusSearchBar()));
    };
    handleSelectCategory = (e) => {
        (ni.Se(),
            ni.$P(e, ed.dD.TRENDING_CATEGORY, !0, void 0, this.props.analyticsLocation),
            this.setState({ view: { kind: "category", name: e } }, () => this.focusSearchBar()));
    };
    handleCloseCategory = () => {
        (ni.Se(), this.setState({ view: ln }, () => this.focusSearchBar()));
    };
    renderHeader() {
        let { view: e } = this.state,
            t = this.props.defaultSearchPlaceholder;
        return (0, l.jsxs)("div", {
            className: n9.wx,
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
                    className: n9.ON,
                    children: (0, l.jsx)(n6, {
                        query: "category" === e.kind ? "" : this.props.query,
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
        return (0, l.jsx)(nv.Ay, {
            className: n9.Xv,
            padding: n,
            itemGutter: nM.j$,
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
            onContextMenu: nM.TB,
        });
    }
    renderContent() {
        let { hideFavorites: e, favorites: t, combinedSearch: n } = this.props,
            { view: i } = this.state;
        return "search" === i.kind
            ? (0, l.jsx)(nk.Ay, {
                  ref: this.props.searchResultsRef,
                  channel: this.props.channel,
                  pickerIntention: t4.EmojiIntention.CHAT,
                  config: n,
                  primaryType: "gif",
                  analyticsLocation: this.props.analyticsLocation,
                  closePopout: this.props.closePopout,
              })
            : (0, l.jsx)(n3, {
                  hideFavorites: e,
                  favorites: t,
                  onSelectGIF: this.handleSelectGIF,
                  selectedCategory: "category" === i.kind ? i.name : null,
                  onSelectCategory: this.handleSelectCategory,
                  onCloseCategory: this.handleCloseCategory,
                  analyticsLocation: this.props.analyticsLocation,
                  categoryContent:
                      "category" === i.kind ? this.renderResults(ed.dD.TRENDING_CATEGORY, i.name, le) : null,
              });
    }
    render() {
        return (0, l.jsxs)("div", {
            id: t6.ni,
            role: "tabpanel",
            "aria-labelledby": t6.g9,
            className: n9.iE,
            onClick: lt,
            ref: this.props.forwardedRef,
            children: [this.renderHeader(), (0, l.jsx)("div", { className: n9.Qs, children: this.renderContent() })],
        });
    }
}
function lr(e) {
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
        c = (0, G.RQ)((e) => e.searchQuery),
        h = (0, nN.IE)(),
        m = i.useRef(null);
    return (0, l.jsx)(li, {
        ...n,
        forwardedRef: t,
        query: c,
        resultQuery: a,
        resultItems: o,
        suggestions: u,
        favorites: h,
        searchBarRef: m,
        analyticsLocation: r,
        searchResultsRef: s,
    });
}
var ls = n(613412),
    la = n(983851),
    lo = n(139286),
    lu = n(101024),
    lc = n(456086),
    ld = n(942875),
    lh = n(807348),
    lm = n(147472),
    lf = n(237248),
    lp = n(105415),
    lg = n(258204),
    lx = n(148866),
    lS = n(495867),
    ly = n(977997),
    lE = n(126136),
    lC = n(837381),
    lA = n(111159),
    lI = n(369606),
    lb = n(775602),
    lN = n(521588),
    lv = n(114028),
    lT = n(587056),
    lk = n(531685),
    lj = n(400041),
    l_ = n(950979),
    lR = n(520117),
    lO = n(314836),
    lw = n(814174),
    lP = n(37925),
    lL = n(182694),
    lM = n(565645),
    lD = n(415078);
function lU(e) {
    return null != e.emojiId || null != e.emojiName;
}
let lV = i.memo(function (e) {
    let { items: t } = e,
        n = t.flatMap((e) => (e.type === lh.uq.SOUND ? [e.sound] : []));
    if (0 === n.length) return null;
    let i = n.filter(lU),
        r = (i.length > 0 ? i : n).slice(0, 3);
    return (0, l.jsx)(lD.A, {
        items: r.map((e) =>
            lU(e)
                ? (0, l.jsx)(lM.A, { emojiId: e.emojiId, emojiName: e.emojiName }, e.soundId)
                : (0, l.jsx)(la.VoiceNormalIcon, { size: "xs", color: "currentColor" }, e.soundId),
        ),
        totalCount: n.length,
        framed: !0,
    });
});
var lF = n(130496);
function lW(e) {
    switch (e.type) {
        case lh.Cx.FAVORITES:
            return em.intl.string(em.t.k8fFjp);
        case lh.Cx.FREQUENTLY_USED:
            return em.intl.string(em.t["+cGVV6"]);
        case lh.Cx.GUILD:
            return e.guild.name;
        case lh.Cx.TOP_SOUNDS:
            return em.intl.formatToPlainString(em.t.GXs41w, { guildName: e.guild.name });
        case lh.Cx.DEFAULTS:
            return em.intl.string(em.t.Rtvk9X);
        case lh.Cx.NITRO_PREMIUM:
            return em.intl.string(lF.default.Nws1CD);
        case lh.Cx.SEARCH:
            return em.intl.string(nx.default.bGjkAy);
    }
}
var lG = n(521440),
    lB = n(703305);
let lK = (0, a.throttle)(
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
var lH = n(524177),
    lz = n(663183);
let lq = (0, q.xI)(nI.A.space.PX_8),
    lQ = (0, q.xI)(nI.A.space.PX_8),
    l$ = (0, q.xI)(nI.A.space.PX_8),
    lZ = (0, q.xI)(nI.A.space.PX_8),
    lX = (0, q.xI)(nI.A.space.PX_48),
    lY = (0, q.xI)(nI.A.space.PX_40),
    lJ = (0, q.xI)(nI.A.space.PX_16),
    l0 = [0, lZ, 72, l$],
    l1 = [0, lZ, 142, l$];
function l2(e) {
    return `${e.key}`;
}
function l5(e) {
    let { onSeen: t } = e,
        n = (0, lR.A)({ onVisible: t, minTimeVisibleMs: 500 });
    return (0, l.jsx)("span", { ref: n, "aria-hidden": !0 });
}
let l8 = function (e) {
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
                openPremiumUpsellForSound: N,
                ref: v,
            } = e,
            T = i.useRef(!1),
            k = i.useRef(null),
            [j, _] = W.LW.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition.rowIndex], L.x),
            R = (0, G.RQ)((e) => e.searchQuery),
            {
                toggleSection: O,
                isHeaderCollapsed: w,
                getSectionClassName: P,
            } = (0, lL.Ay)({ listRef: k, collapsedSections: n, setCollapsedSections: r }),
            M = i.useMemo(() => t.map((e) => ({ isNitroLocked: (0, lv.B)(e.categoryInfo, x, p) })), [t, x, p]),
            D = i.useCallback((e) => M[e]?.isNitroLocked === !0, [M]),
            U = i.useCallback((e) => !D(e) && D(e + 1), [D]),
            K = i.useCallback((e) => D(e) && !D(e + 1), [D]),
            H = i.useCallback((e) => (U(e) ? 41 : 33 * !!K(e)), [U, K]),
            q = i.useCallback(
                (e) =>
                    U(e)
                        ? (0, l.jsx)(lP.p, {}, "nitro-start-divider")
                        : K(e)
                          ? (0, l.jsx)(lP.v, {}, "nitro-end-divider")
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
                            lK({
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
                            voice_guild_id: lS.A.getGuildId() ?? null,
                        });
                }, [p, n, d]),
                t)
                    ? {
                          onScroll: f,
                          upsell: (0, l.jsx)(e8.d, {
                              className: lB.Kv,
                              showUpsell: p,
                              text: em.intl.format(em.t["tw/SSq"], {
                                  nitroTierName: (0, eH.Dd)(ew.PremiumTypes.TIER_2),
                                  onClick: c,
                              }),
                              button: (0, eH.LE)((0, e5.qD)(), ew.pe.TIER_2) ?? em.intl.string(em.t.pj0XBN),
                              buttonAnalyticsObject: { section: ed.JJy.SOUND_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, l.jsx)(lG.l, {
                                  size: "sm",
                                  className: lB.ij,
                                  location: V.A.PREMIUM_WISHLIST_SOUNDBOARD_UPSELL,
                                  forceDarkTheme: !0,
                              }),
                          }),
                      }
                    : { onScroll: f, upsell: null };
            })({
                canShowUpsell: Q,
                analyticsLocation: b,
                listRef: k,
                searchQuery: R,
                nitroLockedSectionStates: M,
                sectionHeaderHeight: lY,
                sectionFooterHeight: H,
                onNitroLinkClick: N,
            });
        i.useEffect(() => {
            $(k.current?.getScrollerNode()?.scrollTop ?? 0);
        }, [$, u]);
        let X = i.useCallback(
                (e) => {
                    let n = t[e];
                    if (null == n) return;
                    let l = O(l2(n), e);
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
                            className: lz.nM,
                            children: r.map((t, n) =>
                                (0, l.jsx)(
                                    lO.A,
                                    {
                                        descriptor: t,
                                        soundButtonProps: {
                                            channel: f,
                                            interactive: S,
                                            forceSecondaryActions: !0,
                                            analyticsLocations: (0, lx.M)(y, t.category),
                                            lockStyle: "badge",
                                        },
                                        rowIndex: e,
                                        columnIndex: n,
                                        isUsingKeyboardNavigation: p && h.current,
                                        getItemProps: (t) => c(e, t),
                                        onSelectItem: m,
                                        onItemMouseEnter: (t) =>
                                            W.LW.setInspectedExpressionPosition(t, e, Y.t.MOUSE_EVENT),
                                        isNitroLocked: u,
                                        showLockForDisabledSound: !0,
                                        inExpressionPicker: !0,
                                        isNew: t.item.type === lh.uq.SOUND && C(t.item.sound),
                                    },
                                    t.item.type === lh.uq.SOUND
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
                        r = l2(n);
                    if (i.type === lh.Cx.SEARCH) return (0, l.jsx)(nL.A, { className: lH.ln, children: lW(i) }, r);
                    let a = w(r),
                        o = i.type === lh.Cx.GUILD && A.has(i.guild.id) ? i.guild.id : null;
                    return (0, l.jsx)(
                        nL.A,
                        {
                            className: s()(lH.ln, lB.bV),
                            icon: (function (e) {
                                switch (e.type) {
                                    case lh.Cx.FAVORITES:
                                        return (0, l.jsx)(ee.StarIcon, { size: "xs", color: "currentColor" });
                                    case lh.Cx.FREQUENTLY_USED:
                                        return (0, l.jsx)(et.ClockIcon, { size: "xs", color: "currentColor" });
                                    case lh.Cx.GUILD:
                                        return (0, l.jsx)(lj.A, {
                                            guild: e.guild,
                                            size: lJ,
                                            shouldAnimate: !1,
                                            className: lH.I4,
                                        });
                                    case lh.Cx.TOP_SOUNDS:
                                        return (0, l.jsx)(lI.TrophyIcon, { size: "xs", color: "currentColor" });
                                    case lh.Cx.DEFAULTS:
                                        return (0, l.jsx)(lA.ClydeIcon, { size: "xs", color: "currentColor" });
                                    case lh.Cx.NITRO_PREMIUM:
                                        return (0, l.jsx)(ej.NitroWheelIcon, { size: "xs", color: "currentColor" });
                                    case lh.Cx.SEARCH:
                                        return null;
                                }
                            })(i),
                            isCollapsed: a,
                            collapsedPreview: (0, l.jsx)(lV, { items: n.items }),
                            trailing:
                                null != o
                                    ? (0, l.jsxs)("span", {
                                          className: lz.Ad,
                                          children: [
                                              (0, l.jsx)(g.E, { type: "new", variant: "primary" }),
                                              a ? null : (0, l.jsx)(l5, { onSeen: () => I(o) }),
                                          ],
                                      })
                                    : void 0,
                            onClick: () => X(e),
                            children: lW(i),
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
                            [lL.uQ]: e,
                            className: s()(lH.uW, null == i ? void 0 : P(l2(i)), {
                                [lB.ES]: r,
                                [lB.yW]: r && !D(e - 1),
                                [lB.Mk]: K(e),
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
                isScrolling: T,
                listRef: k,
                onActiveCategoryIndexChange: W.LW.setActiveCategoryIndex,
                scrollOffset: 20,
                searchQuery: R,
            }),
            er = i.useCallback(
                (e) => {
                    (ei(e), $(e));
                },
                [ei, $],
            );
        return ((0, B.FV)({ searchQuery: R, activeCategoryIndex: j, listRef: k }),
        i.useImperativeHandle(
            v,
            () => ({
                scrollTo: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return k.current?.scrollTo(...t);
                },
                scrollToSync: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return k.current?.scrollToSync(...t);
                },
                getRowDescriptors: () => k.current?.getRowDescriptors() ?? [],
                getSectionDescriptors: () => k.current?.getSectionDescriptors() ?? [],
                scrollToSectionTop: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return k.current?.scrollToSectionTop(...t);
                },
                scrollRowIntoView: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return k.current?.scrollRowIntoView(...t);
                },
                getScrollerNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return k.current?.getScrollerNode(...t);
                },
                scrollIntoViewNode: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return k.current?.scrollIntoViewNode(...t);
                },
                getListDimensions: function () {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    return k.current?.getListDimensions(...t) ?? { height: -1, totalHeight: -1 };
                },
            }),
            [],
        ),
        E && 0 === t.length)
            ? (0, l.jsx)(eW.A, { message: em.intl.string(em.t.bgDdNK) })
            : (0, l.jsxs)(l.Fragment, {
                  children: [
                      (0, l.jsx)(eG.A, {
                          role: "none presentation",
                          className: lz.p_,
                          listPadding: Q ? l1 : l0,
                          onScroll: er,
                          renderRow: J,
                          renderSection: el,
                          renderSectionHeader: en,
                          renderSectionFooter: q,
                          rowCount: o,
                          rowCountBySection: u,
                          rowHeight: lX,
                          sectionHeaderHeight: lY,
                          sectionFooterHeight: H,
                          stickyHeaders: !0,
                          ref: k,
                      }),
                      (0, l.jsx)(lw.A, { children: Z }),
                  ],
              });
    },
    l3 = "soundboard-picker-category-",
    { itemIdForIndex: l6 } = (0, es.J)(l3);
function l4() {
    return 0;
}
function l9() {
    return lY;
}
function l7(e) {
    return e?.type === lh.Cx.GUILD;
}
function ie(e, t) {
    let n = e[t + 1];
    return null != n && l7(e[t]?.categoryInfo) && !l7(n.categoryInfo);
}
function it(e) {
    let { categoryInfo: t } = e,
        n = { size: "custom", color: "currentColor", className: l_.FB.categoryIcon, height: 20, width: 20 };
    switch (t.type) {
        case lh.Cx.FAVORITES:
            return (0, l.jsx)(ee.StarIcon, { ...n });
        case lh.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(et.ClockIcon, { ...n });
        case lh.Cx.DEFAULTS:
            return (0, l.jsx)(lA.ClydeIcon, { ...n });
        case lh.Cx.NITRO_PREMIUM:
            return (0, l.jsx)(ej.NitroWheelIcon, { ...n });
        case lh.Cx.TOP_SOUNDS:
            return (0, l.jsx)(lI.TrophyIcon, { ...n });
        default:
            return null;
    }
}
function il(e) {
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
        h = (0, lC.rm)(l6(n)),
        { categoryInfo: m } = t,
        f = m.type === lh.Cx.GUILD ? m.guild : null;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsx)(l_.tC, {
                label: lW(m),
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
                                  (0, l.jsx)(lj.A, { guild: f, isSelected: s, shouldAnimate: a, isLocked: o }),
                                  u ? (0, l.jsx)(lN.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }) : null,
                              ],
                          })
                        : (0, l.jsx)(it, { categoryInfo: m }),
            }),
            ie(r, n) ? (0, l.jsx)(l_.iQ, {}) : null,
        ],
    });
}
function ii(e) {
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
        f = (0, d.bG)([lb.Ay], () => lb.Ay.useReducedMotion),
        p = (0, d.bG)([lk.A], () => lk.A.isFocused()),
        g = !f && p,
        x = i.useCallback((e) => ie(r, e), [r]),
        {
            railClassName: S,
            updateScrollState: y,
            getScrollOffsetForIndex: E,
        } = (0, l_.gc)({
            categoryListRef: m,
            categoryCount: r.length,
            hasShortcut: !1,
            getShortcutTop: l4,
            hasSeparatorAt: x,
        }),
        C = i.useCallback((e) => c.has(e), [c]),
        A = i.useCallback(
            (e) =>
                (0, lT.s)({
                    categoryIndex: e,
                    categories: r,
                    soundsGrid: a,
                    list: n.current,
                    hasNewSounds: C,
                    isNewSound: h,
                    getSectionHeaderHeight: l9,
                }),
            [r, a, n, C, h],
        ),
        I = i.useCallback(
            (e, t, n, i) => {
                let s = r[t],
                    { categoryInfo: a } = s;
                return (0, l.jsx)(
                    il,
                    {
                        category: s,
                        categoryIndex: t,
                        categories: r,
                        isSelected: i,
                        shouldAnimate: g,
                        isNitroLocked: (0, lv.B)(a, u, o),
                        hasNewSounds: a.type === lh.Cx.GUILD && c.has(a.guild.id),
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
        store: W.LW,
        listPadding: l_.yq,
        onScroll: y,
        renderCategoryListItem: I,
        rowCount: r.length,
        categories: r,
        categoryHeight: b,
        getScrollOffsetForIndex: E,
        getScrollOffsetForCategory: A,
        navId: "soundboard-picker-categories",
        itemIdPrefix: l3,
    });
}
var ir = n(191023),
    is = n(695366),
    ia = n(28863),
    io = n(789645),
    iu = n(826673),
    ic = n(209932),
    id = n(532624),
    ih = n(723702),
    im = n(350535),
    ip = n(974504),
    ig = n(377912),
    ix = n(697803);
function iS(e) {
    let { sound: t, className: n, isClosing: i } = e,
        r = (0, d.bG)([ic.A], () => ic.A.isFavoriteSound(t.soundId), [t.soundId]),
        s = (0, d.bG)([eo.A], () => eo.A.getGuild(t.guildId), [t.guildId]),
        a = (0, d.bG)([lb.Ay], () => lb.Ay.useReducedMotion, []),
        o = (0, d.bG)([lk.A], () => lk.A.isFocused()),
        u = null != t.emojiId || null != t.emojiName;
    return (0, l.jsx)(ip.A, {
        className: n,
        isClosing: i,
        graphicPrimary: u
            ? (0, l.jsx)(lM.A, { emojiId: t.emojiId, emojiName: t.emojiName, className: ix.Zg })
            : (0, l.jsx)(ir.ImageIcon, { size: "md", color: "currentColor", className: ix.Zg }),
        graphicSecondary: null != s ? (0, l.jsx)(lj.A, { guild: s, size: 32, shouldAnimate: !a && o }) : null,
        titlePrimary: (0, ld._9)(t),
        titleSecondary: s?.name,
        isFavorite: r,
    });
}
function iy(e) {
    let { className: t, onClose: r } = e,
        a = (0, d.bG)([id.Ay], () => id.Ay.getKeybindForAction(ed.hCu.SOUNDBOARD_HOLD)),
        [o, u] = i.useState(() => (0, iu.k8)(h.M.SOUNDBOARD_KEYBIND_TIP));
    if (null == a || !(0, ih.uF)() || o) return null;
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
        className: s()(ix.g, t),
        children: [
            (0, l.jsx)(is.CircleErrorIcon, {
                size: "custom",
                width: 20,
                height: 20,
                color: "currentColor",
                className: ix.QW,
            }),
            (0, l.jsx)(eT.E, {
                variant: "body-sm/medium",
                color: "text-default",
                className: ix.L5,
                children: em.intl.format(em.t.udMTth, {
                    keybind: (0, im.dI)(a.shortcut, !0),
                    openSettingsHook: (e, t) => (0, l.jsx)(ia.Anchor, { onClick: c, children: e }, t),
                }),
            }),
            (0, l.jsx)(f.D, {
                className: ix.b,
                "aria-label": em.intl.string(em.t.cpT0Cq),
                onClick: () => {
                    ((0, iu.Dr)(h.M.SOUNDBOARD_KEYBIND_TIP), u(!0));
                },
                children: (0, l.jsx)(io.XSmallIcon, { size: "xs", color: "currentColor" }),
            }),
        ],
    });
}
function iE(e) {
    let { className: t, hintClassName: n, expressionsGrid: i, onClose: r } = e,
        s = W.LW.useStore((e) => e.inspectedExpressionPosition),
        a = i[s.rowIndex]?.[s.columnIndex],
        o = null != s.source && a?.item.type === lh.uq.SOUND ? a.item.sound : null,
        { item: u, isClosing: c } = (0, ig.A)(o);
    return null != u
        ? (0, l.jsx)(iS, { sound: u, className: t, isClosing: c })
        : (0, l.jsx)(iy, { className: n, onClose: r });
}
var iC = n(980504),
    iA = n(22736);
let iI = "soundboard-picker-grid",
    ib = `${lh.Cx.SEARCH}`;
function iN(e, t) {
    W.LW.setInspectedExpressionPosition(e, t, Y.t.GRID_NAVIGATOR_EVENT);
}
function iv(e) {
    let { guildId: t, channel: n, containerWidth: r, onClose: s, onSelect: a, analyticsSource: o } = e,
        u = i.useRef(null),
        c = i.useRef(null),
        h = i.useRef(null),
        m = (0, G.RQ)((e) => e.searchQuery),
        {
            analyticsLocation: f,
            analyticsLocations: p,
            currentUser: g,
            handleSelectItem: x,
            openPremiumUpsellForSound: S,
        } = (0, lx.A)({
            channel: n,
            onClose: s,
            onSelect: a,
            shouldValidateSelectedSound: !0,
            suppressPlaySound: !1,
            shouldShowLockedSounds: !0,
            shouldIncludeNitroPremiumSounds: !1,
        }),
        y = (0, eH.TW)(g, ew.PremiumTypes.TIER_2),
        E = (0, d.bG)([ly.A], () => ly.A.getVoiceState(t, g?.id ?? "")),
        C = E?.selfDeaf === !0 || E?.mute === !0 || E?.suppress === !0,
        { categories: A, availableSounds: I, soundCounts: b } = (0, lp.Ay)(n),
        { isNewSound: N, markGuildSeen: v } = (0, lg.A)(),
        T = i.useMemo(() => {
            let e = new Set();
            for (let { categoryInfo: t, items: n } of A)
                t.type === lh.Cx.GUILD && n.some((e) => e.type === lh.uq.SOUND && N(e.sound)) && e.add(t.guild.id);
            return e;
        }, [A, N]),
        k = i.useMemo(() => (0, lm.D8)(m, I, g, n), [m, I, g, n]),
        j = i.useMemo(() => k.filter((e) => !(0, ld.LS)(e)), [k]);
    i.useEffect(() => {
        (0, lm.by)(m, I, k, n, p);
    }, [m, I, k, n, p]);
    let _ = (0, lp.Ip)(A, j, m),
        R = i.useMemo(() => _.filter((e) => e.items.length > 0), [_]),
        O = "" !== m,
        w = K.b0.useSetting(),
        P = i.useMemo(() => new Set(w.filter((e) => e !== ib)), [w]),
        L = i.useCallback(
            (e) => {
                let t = Array.from(e);
                K.b0.updateSetting(w.includes(ib) ? [...t, ib] : t);
            },
            [w],
        ),
        M = (0, B.oV)({ gridWrapperRef: u, containerWidth: r, showingEmptyState: O, listPaddingLeft: l$ + lQ }),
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
            listPaddingRight: lZ,
            itemNodeWidth: 136,
            itemNodeMargin: lq,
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
            gridNavigatorId: iI,
            itemGrid: D,
            itemList: c,
            onGridNavigatorItemSelect: x,
            onGridNavigatorPositionChange: iN,
        });
    i.useEffect(
        () =>
            W.LW.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => {
                    null != e &&
                        e.source !== Y.t.GRID_NAVIGATOR_EVENT &&
                        z({ type: X.n.SET_FOCUSED_POSITION, x: e.columnIndex, y: e.rowIndex });
                },
            ),
        [z],
    );
    let ee = (0, d.bG)([lS.A], () => lS.A.getMediaSessionId());
    return (
        (0, lo.A)({
            type: ls.ImpressionTypes.POPOUT,
            name: ls.ImpressionNames.SOUNDBOARD_POPOUT,
            properties: {
                source: o,
                guild_id: t,
                media_session_id: ee,
                available_custom_sounds_count: b.unlockedCustomSoundCount,
                unavailable_custom_sounds_count: b.lockedCustomSoundCount,
                favorite_sounds_count: b.favoriteSoundCount,
                type: iC.c4.FULL_PICKER,
            },
        }),
        i.useEffect(() => W.LW.resetStoreState, []),
        i.useLayoutEffect(() => {
            h.current?.focus();
        }, []),
        (0, l.jsxs)("div", {
            className: iA.iE,
            id: t6.AA,
            "aria-labelledby": t6.N6,
            role: "tabpanel",
            children: [
                (0, l.jsxs)("div", {
                    className: iA.wx,
                    children: [
                        (0, l.jsx)(lu.A, {
                            ref: h,
                            store: W.LW,
                            hasSendableExpressions: !0,
                            onKeyDown: Z,
                            expressionsListRef: c,
                            gridNavigatorId: iI,
                            defaultSearchPlaceholder: em.intl.string(em.t.sKt3xS),
                        }),
                        (0, l.jsx)(lc.Gq, {
                            renderPopout: () => (0, l.jsx)(lc.qn, {}),
                            tooltipText: em.intl.string(em.t["19lt24"]),
                            position: "top",
                            clickableClassName: iA.bk,
                            children: (0, l.jsx)(la.VoiceNormalIcon, { size: "md", color: "currentColor" }),
                        }),
                    ],
                }),
                (0, l.jsx)("div", {
                    ref: u,
                    className: iA.AD,
                    style: { "--custom-soundboard-columns": H },
                    id: iI,
                    onMouseLeave: () => (0, lE.Uf)(W.LW),
                    onMouseMove: (e) => (0, lE.Hn)(W.LW, e),
                    ...$,
                    children: (0, l.jsx)(l8, {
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
                        isNewSound: N,
                        guildIdsWithNewSounds: T,
                        markGuildSeen: v,
                        analyticsLocation: f,
                        openPremiumUpsellForSound: S,
                    }),
                }),
                O
                    ? null
                    : (0, l.jsx)(ii, {
                          className: iA.jv,
                          soundsListRef: c,
                          categories: R,
                          expressionsGrid: D,
                          guildId: t,
                          hasNitro: y,
                          guildIdsWithNewSounds: T,
                          isNewSound: N,
                      }),
                (0, l.jsx)(iE, { className: iA.qV, hintClassName: iA.g, expressionsGrid: D, onClose: s }),
            ],
        })
    );
}
let iT = function (e) {
    let { fetching: t, maybeFetchData: n } = (0, lf.A)(),
        { analyticsLocations: r } = (0, F.Ay)(V.A.SOUNDBOARD_POPOUT);
    return (
        i.useEffect(() => {
            n();
        }, [n]),
        (0, l.jsx)(F.f5, {
            value: r,
            children: t
                ? (0, l.jsx)("div", {
                      className: iA.iE,
                      id: t6.AA,
                      "aria-labelledby": t6.N6,
                      role: "tabpanel",
                      children: (0, l.jsx)(D.y, { className: iA.Mz }),
                  })
                : (0, l.jsx)(iv, { ...e }),
        })
    );
};
var ik = n(931959),
    ij = n(595631),
    i_ = n(773506),
    iR = n(672868);
let iO = "sticker-picker-category-",
    { itemIdForIndex: iw } = (0, es.J)(iO);
function iP(e) {
    return e?.type === Z.Z2.GUILD || e?.type === Z.Z2.EMPTY_GUILD_UPSELL;
}
function iL(e, t) {
    let n = e[t + 1];
    return null != n && iP(e[t]) && !iP(n);
}
function iM(e) {
    let { category: t, categoryIndex: n, categories: r, activeIndex: a, shouldAnimate: o, onClick: u } = e,
        c = (0, U.p)(),
        d = (0, G.RQ)((e) => "" !== e.searchQuery),
        h = (0, lC.rm)(iw(n)),
        m = a === n,
        f = !d && m,
        p = t.type === Z.Z2.GUILD || t.type === Z.Z2.EMPTY_GUILD_UPSELL ? eo.A.getGuild(t.id) : null,
        g = t.type === Z.Z2.PACK ? O.A.getStickerPack(t.id) : null,
        x = t.type === Z.Z2.FAVORITE || t.type === Z.Z2.RECENT;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsxs)(l_.tC, {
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
                className: s()({ [iR.U]: null != g }),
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
                              className: l_.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    t.type === Z.Z2.RECENT
                        ? (0, l.jsx)(et.ClockIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: l_.FB.categoryIcon,
                              height: 20,
                              width: 20,
                          })
                        : null,
                    null != p
                        ? (0, l.jsx)(lj.A, {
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
            iL(r, n) ? (0, l.jsx)(l_.iQ, {}) : null,
        ],
    });
}
let iD = (e) => {
    let { className: t, stickersListRef: n, stickersCategories: r } = e,
        a = i.useRef(null),
        o = W.bM.useStore((e) => e.activeCategoryIndex),
        u = (0, d.bG)([lb.Ay], () => lb.Ay.useReducedMotion),
        c = (0, d.bG)([lk.A], () => lk.A.isFocused()),
        h = !u && c,
        {
            firstPackIndex: m,
            firstPackOffsetTop: f,
            nonPackCategoryCount: p,
        } = i.useMemo(() => {
            let e = r.findIndex((e) => e.type === Z.Z2.PACK),
                t = -1 === e ? r.length : e,
                n = 0;
            for (let e = 0; e < t; e++) n += 52 + 13 * !!iL(r, e);
            return { firstPackIndex: e, firstPackOffsetTop: n, nonPackCategoryCount: t };
        }, [r]),
        g = i.useCallback(() => f, [f]),
        x = i.useCallback((e) => iL(r, e), [r]),
        {
            railClassName: S,
            isShowingShortcut: y,
            updateScrollState: E,
            getScrollOffsetForIndex: C,
        } = (0, l_.gc)({
            categoryListRef: a,
            categoryCount: r.length,
            hasShortcut: -1 !== m && p >= 7,
            getShortcutTop: g,
            hasSeparatorAt: x,
        }),
        A = i.useCallback(
            (e, t, n) =>
                (0, l.jsx)(
                    iM,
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
        store: W.bM,
        listPadding: l_.yq,
        onScroll: E,
        renderCategoryListItem: A,
        rowCount: r.length,
        categories: r,
        categoryHeight: I,
        getScrollOffsetForIndex: C,
        navId: "sticker-picker-categories",
        itemIdPrefix: iO,
        children: (e) =>
            y
                ? (0, l.jsx)(l_.V$, {
                      icon: el.StickerIcon,
                      label: em.intl.string(nx.default.eMPWlT),
                      onClick: () => {
                          (e(m), a.current?.scrollTo(f));
                      },
                  })
                : null,
    });
};
var iU = n(745421),
    iV = n(109365),
    iF = n(814750),
    iW = n(510366),
    iG = n(903326);
let iB = i.memo(function (e) {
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
            currentUser: N,
            checkSendability: v = !0,
            isSectionNitroLocked: T = !1,
        } = e,
        { location: k } = (0, U.p)(),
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
        className: iG.nM,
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
                                className: s()(iG.wP, S, { [iG.Kj]: u }),
                                innerRef: E,
                                tabIndex: j,
                                onFocus: _ ?? y,
                                onMouseMove: y,
                                onClick: function () {
                                    e.type === Z.op.CREATE_STICKER && ng(e.guild_id, k);
                                },
                                style: R,
                                children: [
                                    !I && (0, l.jsx)("div", { className: iG.fw }),
                                    (0, l.jsx)("div", {
                                        className: iG.P0,
                                        children: (0, l.jsx)(e4.PlusSmallIcon, {
                                            size: "md",
                                            color: "currentColor",
                                            className: iG.Kk,
                                        }),
                                    }),
                                    (0, l.jsx)(eT.E, {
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
                    let a = (v ? (0, eD.W$)(e.sticker, N, b) : eD.Ux.SENDABLE) !== eD.Ux.SENDABLE && !T,
                        o = t && null != A && (0, eu.FD)(e.sticker) && !A.has(e.sticker.pack_id);
                    return (0, i.createElement)(
                        "div",
                        { ...P, key: e.sticker.id },
                        (0, l.jsxs)(f.D, {
                            className: s()(iG.yI, iW._, S, { [iG.PV]: u, [iG.TV]: O === e.sticker.id, [iF.O]: a }),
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
                                        !I && (0, l.jsx)("div", { className: iG.fw }),
                                        (0, l.jsx)(ec.A, {
                                            className: s()(iG.SI, {
                                                [iG.ot]:
                                                    I && !u && null != d && -1 !== d.rowIndex && -1 !== d.columnIndex,
                                                [iG.Q$]: c,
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
                                a ? (0, l.jsx)(iV.A, {}) : null,
                            ],
                        }),
                    );
                }
            }
        }),
    });
});
var iK = n(217608);
let iH = (0, q.xI)(nI.A.space.PX_16),
    iz = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    iq = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_MEDIUM),
    iQ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP),
    i$ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_TOP_SEARCH_RESULTS),
    iZ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    iX = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_DIVIDER_HEIGHT),
    iY = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    iJ = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    i0 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    i1 = iY + 2 + i0,
    i2 = iJ + 2 + i0,
    i5 = [iQ, iZ, 72, 0],
    i8 = [i$, iZ, 72, 0],
    i3 = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_EMPTY_GUILD_UPSELL_HEIGHT),
    i6 = "sticker-search-nitro",
    i4 = ["laugh", "wave", "yes", "dance", "sad", "no", "hi", "bye", "cry", "ok"];
function i9(e) {
    let { onSuggestionClick: t } = e;
    return (0, l.jsx)("div", {
        className: iK.yB,
        children: i4.map((e) =>
            (0, l.jsx)(
                f.D,
                {
                    className: iK.x_,
                    onClick: () => t(e),
                    children: (0, l.jsx)(eT.E, { variant: "body-sm/normal", color: "text-default", children: e }),
                },
                e,
            ),
        ),
    });
}
function i7(e, t) {
    return null != t && 0 !== t.sendableWithPremium.length && e === +(t.sendable.length > 0);
}
function re(e, t) {
    return null != t && 0 === e && t.sendable.length > 0 && t.sendableWithPremium.length > 0;
}
let rt = function (e) {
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
        [C, A] = W.bM.useStore((e) => [e.activeCategoryIndex, e.inspectedExpressionPosition], L.x),
        { analyticsLocations: I } = (0, F.Ay)(V.A.STICKER_PICKER),
        b = (0, G.RQ)((e) => e.searchQuery),
        N = (0, d.bG)([O.A], () => O.A.getPremiumPacks()),
        v = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        T = eH.Ay.canUseCustomStickersEverywhere(v),
        {
            renderRow: k,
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
                        s = (0, G.RQ)((e) => e.searchQuery);
                    return {
                        handleStickerInspect: i.useCallback((e) => {
                            let { visibleRowIndex: t, columnIndex: n, gridSectionIndex: l } = e;
                            (W.bM.setActiveCategoryIndex(l),
                                W.bM.setInspectedExpressionPosition(n, t, Y.t.MOUSE_EVENT),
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
                N = i.useCallback((e) => {
                    K.tP.updateSetting(Array.from(e));
                }, []),
                v = i.useCallback(
                    (e) => {
                        let t = m[e],
                            i = t?.[0]?.gridSectionIndex,
                            r = null != i && (i7(i, p) || (null == p && f[i]?.isNitroLocked === !0));
                        return null != t
                            ? (0, l.jsx)(
                                  iB,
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
                                      stickerClassName: iK.yI,
                                      stickerDescriptors: t,
                                      stickerSize: n > iz ? iY : iJ,
                                      stickerPadding: 1,
                                      preferAnimation: n <= iq,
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
                {
                    toggleSection: j,
                    isHeaderCollapsed: _,
                    getSectionClassName: R,
                } = (0, lL.Ay)({ listRef: y, collapsedSections: t, setCollapsedSections: N }),
                w = i.useCallback(
                    (e, t) => {
                        let n = f[e],
                            i = i7(e, p),
                            r = i || (null == p && n?.isNitroLocked === !0),
                            a = i || (null == p && T(e));
                        if (null != p && !r) return t;
                        let o = i || (r && (0 === e || f[e - 1]?.isNitroLocked !== !0));
                        return (0, l.jsx)(
                            "div",
                            {
                                role: "rowgroup",
                                [lL.uQ]: e,
                                className: s()(lH.uW, null == n || null != p ? void 0 : R(n.id), {
                                    [lB.ES]: r,
                                    [lB.yW]: o,
                                    [lB.Mk]: a,
                                }),
                                children: t,
                            },
                            e,
                        );
                    },
                    [p, f, R, T],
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
                            if (i7(e, p))
                                return (0, l.jsx)(
                                    nL.A,
                                    {
                                        className: s()(lH.ln, lB.bV),
                                        "aria-label": em.intl.string(em.t.pAF6xE),
                                        icon: (0, l.jsx)(ej.NitroWheelIcon, { size: "xs", color: "currentColor" }),
                                        isCollapsed: t.has(i6),
                                        onClick: () => P(i6, { isStickerPack: !1 }),
                                        children: em.intl.string(em.t.pAF6xE),
                                    },
                                    "stickers-available-with-nitro-header",
                                );
                            let r = n.length > 0 && i.length > 0;
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    r ? (0, l.jsx)("div", { className: iK.yF, children: (0, l.jsx)(eF.c, {}) }) : null,
                                    (0, l.jsx)(
                                        nL.A,
                                        {
                                            className: lH.ln,
                                            "aria-label": em.intl.string(em.t.wbfJFh),
                                            children: em.intl.string(em.t["05Z/0l"]),
                                        },
                                        "stickers-you-might-like-header",
                                    ),
                                ],
                            });
                        }
                        let i = s()(lH.ln, lB.bV),
                            r = _(n.id),
                            a =
                                r && n.stickers.length > 0
                                    ? (0, l.jsx)(lD.A, {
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
                                    nL.A,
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
                                    nL.A,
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
                                    nL.A,
                                    {
                                        className: i,
                                        "aria-label": em.intl.formatToPlainString(em.t["7lLCjZ"], {
                                            categoryName: e.name,
                                        }),
                                        icon: (0, l.jsx)(lj.A, {
                                            guild: e,
                                            size: iH,
                                            shouldAnimate: !1,
                                            className: lH.I4,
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
                                    nL.A,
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
                                : i7(e, p)
                                  ? 40
                                  : 40 + (t.length > 0 && n.length > 0 ? iX : 0);
                        }
                        return 40;
                    },
                    [p],
                );
            return {
                renderRow: v,
                renderSection: w,
                renderSectionHeader: L,
                sectionHeaderHeight: M,
                renderSectionFooter: i.useCallback(
                    (e) => {
                        if (null != p)
                            return i7(e, p)
                                ? (0, l.jsx)(lP.v, {}, "nitro-end-divider")
                                : re(e, p)
                                  ? (0, l.jsx)(lP.p, {}, "nitro-start-divider")
                                  : null;
                        let n = f[e],
                            i = t.has(n.id),
                            r =
                                n.type !== Z.Z2.EMPTY_GUILD_UPSELL || i
                                    ? null
                                    : (0, l.jsx)(
                                          e1,
                                          {
                                              className: iK.Ij,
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
                                ? (s = (0, l.jsx)(lP.p, {}, "nitro-start-divider"))
                                : T(e) && (s = (0, l.jsx)(lP.v, {}, "nitro-end-divider")),
                            null == r && null == s ? null : (0, l.jsxs)(l.Fragment, { children: [r, s] })
                        );
                    },
                    [f, t, p, x, I, k, T],
                ),
                sectionFooterHeight: i.useCallback(
                    (e) => {
                        if (null != p) return i7(e, p) ? 33 : 41 * !!re(e, p);
                        let n = f[e],
                            l = t.has(n.id),
                            i = 0;
                        return (
                            n.type !== Z.Z2.EMPTY_GUILD_UPSELL || l || (i += i3),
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
            isScrolling: y,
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
            listRef: E,
        }),
        { onScroll: M, upsell: D } = e3({
            canUseStickersEverywhere: T,
            listRef: E,
            searchQuery: b,
            categories: p,
            sectionHeaderHeight: P,
            sectionFooterHeight: R,
            className: lB.Kv,
        });
    i.useEffect(() => {
        M(E.current?.getScrollerNode()?.scrollTop ?? 0);
    }, [M, f]);
    let q = (0, B.Fk)({
            activeCategoryIndex: C,
            isScrolling: y,
            listRef: E,
            onActiveCategoryIndexChange: W.bM.setActiveCategoryIndex,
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
                className: iK.iE,
                children: (0, l.jsxs)("div", {
                    className: iK.AD,
                    children: [
                        null != r && 0 === r.sendable.length && 0 === r.sendableWithPremium.length
                            ? (0, l.jsx)(eW.A, {
                                  message: em.intl.string(em.t["zc+LQd"]),
                                  className: iK.BZ,
                                  suggestions: (0, l.jsx)(i9, { onSuggestionClick: (e) => (0, G.Ri)(e, !0) }),
                              })
                            : (0, l.jsx)(eG.A, {
                                  role: "none presentation",
                                  listPadding: null != r ? i8 : i5,
                                  onScroll: Q,
                                  renderRow: k,
                                  renderSection: j,
                                  renderSectionHeader: w,
                                  renderSectionFooter: _,
                                  rowCount: m,
                                  rowCountBySection: f,
                                  rowHeight: n > iz ? i1 : i2,
                                  sectionHeaderHeight: P,
                                  sectionFooterHeight: R,
                                  stickyHeaders: !0,
                                  ref: E,
                              }),
                        (0, l.jsx)(lw.A, { children: D }),
                    ],
                }),
            }),
        })
    );
};
function rn(e) {
    let { isShowingSearchResults: t, ...n } = e,
        i = (0, nk.vm)();
    return (0, l.jsx)(tV, { ...n, activeDescendant: t ? i : void 0 });
}
var rl = n(627167);
let ri = { getId: (e) => e.id, getName: (e) => e.name, getUsageKey: (e) => e.id },
    rr = new Set([Z.Z2.GUILD, Z.Z2.PACK, Z.Z2.FAVORITE, Z.Z2.RECENT]);
var rs = n(671644);
let ra = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_BREAKPOINT_SMALL),
    ro = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKERS_LIST_PADDING_RIGHT),
    ru = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN),
    rc = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_MARGIN_SMALL),
    rd = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS),
    rh = (0, q.xI)(M.A.STICKERS_CONSTANTS_STICKER_PICKER_PREVIEW_DIMENSIONS_SMALL),
    rm = rd + 2,
    rf = rh + 2,
    rp = P()($.Qz, 200),
    rg = P()($.HA, 200);
function rx(e) {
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
        [x, S] = (0, G.RQ)((e) => [e.searchQuery, e.isSearchSuggestion], L.x),
        y = i.useRef(""),
        E = (0, R.pD)(n),
        C = (0, d.bG)([H.default], () => H.default.getCurrentUser()),
        A = eV(E, C, n),
        I = (0, d.bG)([t2.Ay], () => t2.Ay.emojiPickerSortOrder),
        b = (0, d.bG)([ik.A], () => ((0, i_.P5)(I) ? ik.A.stickerFrecencyWithoutFetchingLatest.usageHistory : i_.Bi)),
        N = i.useMemo(
            () =>
                I === rl.h.DEFAULT
                    ? A
                    : A.map((e) => {
                          var t;
                          return rr.has(e.type) ? { ...e, stickers: ((t = e.stickers), (0, i_.Ez)(t, I, b, ri)) } : e;
                      }),
            [A, I, b],
        ),
        v = null != a,
        T = v && "" !== x,
        k = 0 === N.filter((e) => e.type !== Z.Z2.EMPTY_GUILD_UPSELL).length,
        j = (0, B.oV)({
            gridWrapperRef: m,
            containerWidth: t,
            showingEmptyState: k || T,
            listPaddingLeft: 12,
            listScrollbarWidth: 8,
        }),
        _ = K.tP.useSetting(),
        w = i.useMemo(() => new Set(_), [_]),
        P = i.useMemo(() => (0, tF.y)(v ? "" : x, C, n), [v, x, C, n]),
        M = i.useRef(null),
        D = i.useCallback(() => p.current?.focus(), []);
    (0, ij.A)(T, D);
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
        el = null != j && j > ra,
        {
            rowCount: ei,
            rowCountBySection: er,
            stickersGrid: es,
            gutterWidth: ea,
            columnCounts: eo,
        } = (0, R._c)({
            filteredStickers: P,
            stickersCategories: N,
            collapsedStickersCategories: w,
            collapsePremiumSearchSection: w.has(i6),
            listWidth: j,
            listPaddingRight: ro,
            stickerNodeMargin: el ? ru : rc,
            stickerNodeWidth: el ? rm : rf,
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
            store: W.bM,
            setInspectedStickerPosition: W.bM.setInspectedExpressionPosition,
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
                (W.bM.resetStoreState(), (0, Q.U)(!1));
            },
            [],
        ),
        i.useImperativeHandle(u, () => ({ onPickerOpen: ef })),
        i.useEffect(() => {
            ("" === y.current && "" !== x && (0, $.Fg)(), (y.current = x));
        }, [x]),
        i.useEffect(() => {
            v || (0 === et ? rp(x) : rg(x, et, S));
        }, [v, x, et, S]),
        i.useLayoutEffect(() => {
            p.current?.focus();
        }, []),
        (0, l.jsxs)(F.f5, {
            value: h,
            children: [
                (0, l.jsx)("div", {
                    className: rs.wx,
                    children: (0, l.jsx)(rn, {
                        ref: p,
                        onKeyDown: (e) => {
                            T ? M.current?.handleKeyDown(e) : eh(e);
                        },
                        stickersListRef: f,
                        channel: n,
                        defaultSearchPlaceholder: o,
                        isShowingSearchResults: T,
                    }),
                }),
                T && null != a
                    ? (0, l.jsx)(nk.Ay, {
                          ref: M,
                          channel: n,
                          pickerIntention: t4.EmojiIntention.CHAT,
                          config: a,
                          primaryType: "sticker",
                          analyticsLocation: c,
                          closePopout: s,
                      })
                    : k
                      ? (0, l.jsx)(eM, { className: rs.p$ })
                      : (0, l.jsxs)(l.Fragment, {
                            children: [
                                (0, l.jsx)("div", {
                                    ref: m,
                                    className: rs.AD,
                                    id: eO.lq,
                                    onMouseLeave: () => (0, lE.Uf)(W.bM),
                                    onMouseMove: (e) => (0, lE.Hn)(W.bM, e),
                                    ...ed,
                                    children:
                                        null != j
                                            ? (0, l.jsx)(rt, {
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
                                                  stickersCategories: N,
                                                  stickersGrid: es,
                                                  channel: n,
                                              })
                                            : null,
                                }),
                                (0, l.jsx)(iD, { className: rs.jv, stickersListRef: f, stickersCategories: N }),
                                (0, l.jsx)(iU.A, { className: rs.qV, stickersGrid: es, channel: n, currentUser: C }),
                            ],
                        }),
                g && !T && (0, l.jsx)(tW.A, { onUpsellClicked: s }),
            ],
        })
    );
}
let rS = function (e) {
    let { ref: t, ...n } = e;
    return (
        (0, R.XQ)(),
        (0, l.jsx)("div", {
            className: rs.iE,
            id: eO.GX,
            "aria-labelledby": eO.LD,
            role: "tabpanel",
            children: n.isLoading ? (0, l.jsx)(D.y, { className: rs.Mz }) : (0, l.jsx)(rx, { ...n, ref: t }),
        })
    );
};
function ry(e) {
    let t = e?.nextElementSibling;
    return (0, c.vq)(t, HTMLElement) ? t : null;
}
var rE = n(223705);
let rC = i.memo(function (e) {
        let { isActive: t, viewType: n, autoFocus: i = !1, "aria-controls": r, children: a, ...o } = e;
        return (0, l.jsx)(f.D, {
            role: "tab",
            autoFocus: i,
            "aria-controls": t ? r : void 0,
            ...o,
            onClick: () => {
                (E.Ay.trackWithMetadata(ed.HAw.EXPRESSION_PICKER_TAB_CLICKED, { tab: n, badged: !1 }), (0, G.U)(n));
            },
            "aria-current": t ? "page" : void 0,
            className: s()(rE.Mf, { [rE.yR]: t }),
            children: (0, l.jsx)(eT.E, {
                variant: t ? "body-md/semibold" : "body-md/medium",
                color: "none",
                className: rE.Gn,
                children: a,
            }),
        });
    }),
    rA = { onSelectEmoji: () => {}, stickers: null, gifs: null },
    rI = i.memo(function (e) {
        let t,
            n,
            r,
            a,
            f,
            {
                returnRef: A,
                positionTargetRef: v,
                hideGifFavorites: _,
                onSelectGIF: w,
                onSelectEmoji: P,
                onSelectSticker: L,
                onSelectSound: M,
                channel: D,
                type: U,
                position: V,
                align: F,
                positionLayerClassName: W,
                closeOnModalOuterClick: B = !1,
                parentModalKey: K,
            } = e,
            H = i.useRef(null),
            z = i.useRef(!1),
            q = i.useRef(null),
            Q = i.useRef(null),
            { renderWindow: $, windowDispatch: Z } = i.useContext(k.Ay),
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
            })({ containerRef: H, positionTargetRef: v, renderWindow: $ }),
            J = (0, G.RQ)((e) => e.activeView),
            ee = (0, R.ZO)(D),
            et = (0, d.bG)([O.A], () => !O.A.hasLoadedStickerPacks),
            en = (0, j.t)({ location: "expression_picker" }),
            el = (0, b.H)("expression_picker");
        i.useEffect(() => {
            el && (0, N.Fp)();
        }, [el]);
        let ei = (0, G.RQ)((e) => e.showEmojiPacks || null != e.showSelectedEmojiPackId),
            er = (0, d.bG)([t5.A], () => t5.A.isOpen()),
            es = null != K,
            ea = (0, m.LA)(K ?? ""),
            eo = U.gifs?.allowSending && !u.Fr && null != w,
            eu = U.stickers?.allowSending && null != L,
            ec = !U.expressionPicker?.onlyEmojis && (eo || eu),
            ef = U.expressionPicker?.emojiIntention ?? t4.EmojiIntention.CHAT,
            ep = el && (0, I.z)(ef),
            eg = ep && ei,
            ex = (0, G.RQ)((e) => "" !== e.searchQuery),
            eS = !0 === ec && ex && !eg && J !== eh.kx.SOUNDBOARD,
            ey =
                ((t = (0, d.bG)([lb.Ay], () => lb.Ay.useReducedMotion, [])),
                (n = i.useRef(null)),
                (r = i.useRef(null)),
                (a = i.useRef(null)),
                (f = i.useCallback((e) => {
                    ((n.current = e), (r.current = ry(e)?.offsetTop ?? null));
                }, [])),
                i.useLayoutEffect(() => {
                    let e = ry(n.current),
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
                            delay: 50 * !!eS,
                            fill: "backwards",
                        })));
                }, [eS, t]),
                i.useEffect(
                    () => () => {
                        a.current?.cancel();
                    },
                    [],
                ),
                f),
            eE = null != D.guild_id && ef !== t4.EmojiIntention.NO_CUSTOM_EMOJI,
            eC =
                J === eh.kx.EMOJI
                    ? { type: "emoji", showSortOptions: (0, nA.M)(ef, D.guild_id) }
                    : J === eh.kx.STICKER && eu
                      ? { type: "sticker" }
                      : null,
            eA = i.useCallback(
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
                        (0, G.v8)());
                    let n = (0, c.BF)(e)?.activeElement;
                    (null == n || "BODY" === n.tagName) && t8._.dispatchToLastSubscribed(ed.jej.TEXTAREA_FOCUS);
                },
                [B, ea, es, er],
            ),
            eI = i.useCallback(() => {
                (0, G.v8)();
            }, []),
            eb = i.useMemo(() => (!0 === eu && null != L ? { onSelect: L } : null), [eu, L]),
            eN = i.useMemo(() => (!0 === eo && null != w ? { onSelect: w } : null), [eo, w]),
            ev = i.useMemo(() => (ec ? { onSelectEmoji: P, stickers: eb, gifs: eN } : void 0), [ec, P, eb, eN]),
            eT = ec ? em.intl.string(nx.default["5x+7Jv"]) : void 0;
        (i.useLayoutEffect(() => {
            function e() {
                J === eh.kx.GIF && (0, G.v8)();
            }
            return (
                $.addEventListener("mousedown", eA),
                $.addEventListener("contextmenu", eA),
                Z.subscribe(ed.jej.POPOUT_CLOSE, eI),
                t8._.subscribe(ed.jej.CLOSE_GIF_PICKER, e),
                () => {
                    ($.removeEventListener("mousedown", eA),
                        $.removeEventListener("contextmenu", eA),
                        Z.unsubscribe(ed.jej.POPOUT_CLOSE, eI),
                        t8._.unsubscribe(ed.jej.CLOSE_GIF_PICKER, e));
                }
            );
        }, [J, eI, eA, $, Z]),
            (0, p.tj)(H, { returnRef: A }));
        let [ek, ej] = (0, C.kn)(en ? [h.M.SOUNDMOJI_BADGE] : []),
            [e_, eR] = i.useState(!1);
        (i.useEffect(() => {
            J === eh.kx.SOUNDBOARD && eR(!0);
        }, [J]),
            i.useEffect(
                () => () => {
                    e_ && ej(t3.i.TAKE_ACTION);
                },
                [e_, ej],
            ),
            i.useEffect(
                () => (
                    (0, G.Ri)(""),
                    () => {
                        ((0, G.Ri)(""), ni.Se(), (0, nj.i)());
                    }
                ),
                [],
            ),
            i.useEffect(() => {
                ((!es && (0, m.ue)()) || (es && !ea)) && (0, G.v8)();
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
        let ew = i.useCallback((e, t) => M?.(e, "soundboard_picker", t), [M]),
            eP = U.soundmoji?.allowSending === !0 && null != M,
            eL = null != W ? W : "left" === F ? rE.sj : rE.Jg,
            eM = eo
                ? (0, l.jsx)(rC, {
                      id: t6.g9,
                      "aria-controls": t6.ni,
                      "aria-selected": J === eh.kx.GIF,
                      isActive: J === eh.kx.GIF,
                      viewType: eh.kx.GIF,
                      children: em.intl.string(em.t["6gUTsS"]),
                  })
                : null,
            eD = eu
                ? (0, l.jsx)(rC, {
                      id: eO.LD,
                      "aria-controls": eO.GX,
                      "aria-selected": J === eh.kx.STICKER,
                      isActive: J === eh.kx.STICKER,
                      autoFocus: !ee,
                      viewType: eh.kx.STICKER,
                      children: em.intl.string(em.t.nf1s3u),
                  })
                : null,
            eU = (0, l.jsx)(rC, {
                id: t6.k1,
                "aria-controls": t6.Do,
                "aria-selected": J === eh.kx.EMOJI,
                isActive: J === eh.kx.EMOJI,
                viewType: eh.kx.EMOJI,
                children: em.intl.string(em.t.Xu3wE3),
            });
        return (0, l.jsx)(S.A, {
            section: ed.JJy.EXPRESSION_PICKER,
            children: (0, l.jsx)(T.nE, {
                className: s()(rE.T8, eL),
                targetRef: v,
                position: V,
                align: F,
                spacing: 8,
                autoInvert: !0,
                clickTrap: !0,
                children: (e) => {
                    let { isPositioned: t } = e;
                    return (0, l.jsx)("section", {
                        className: s()(rE.V6, { [rE.D0]: !ec, [rE.zw]: "left" === F }),
                        ref: H,
                        style: { height: X },
                        role: "dialog",
                        "aria-label": em.intl.string(em.t.Utlwvi),
                        children: t
                            ? (0, l.jsx)("div", {
                                  className: rE.jP,
                                  style: { [F]: 0 },
                                  ref: Q,
                                  children: (0, l.jsxs)("div", {
                                      className: s()(rE.FG, { [rE.Tm]: eS }),
                                      children: [
                                          (0, l.jsx)("div", {
                                              className: rE.iT,
                                              onMouseDown: Y,
                                              children: (0, l.jsx)("div", { className: rE.Di, "aria-hidden": !0 }),
                                          }),
                                          ec
                                              ? (0, l.jsxs)("nav", {
                                                    className: rE.C$,
                                                    ref: ey,
                                                    children: [
                                                        (0, l.jsxs)("div", {
                                                            className: rE.CT,
                                                            role: "tablist",
                                                            "aria-label": em.intl.string(em.t["2j4Vgd"]),
                                                            children: [
                                                                eU,
                                                                eD,
                                                                eM,
                                                                en &&
                                                                    eP &&
                                                                    (0, l.jsx)(rC, {
                                                                        id: t6.N6,
                                                                        "aria-controls": t6.AA,
                                                                        "aria-selected": J === eh.kx.SOUNDBOARD,
                                                                        isActive: J === eh.kx.SOUNDBOARD,
                                                                        viewType: eh.kx.SOUNDBOARD,
                                                                        children: (0, l.jsxs)("div", {
                                                                            className: rE.sd,
                                                                            children: [
                                                                                em.intl.string(nx.default.BYt55g),
                                                                                null != ek &&
                                                                                    (0, l.jsx)(g.E, {
                                                                                        type: "new",
                                                                                        variant: "primary",
                                                                                    }),
                                                                            ],
                                                                        }),
                                                                    }),
                                                            ],
                                                        }),
                                                        eE || null != eC
                                                            ? (0, l.jsxs)("div", {
                                                                  className: rE.hE,
                                                                  children: [
                                                                      null != eC
                                                                          ? (0, l.jsx)(nE.A, { options: eC })
                                                                          : null,
                                                                      eE
                                                                          ? (0, l.jsx)(ny, {
                                                                                channel: D,
                                                                                canAddStickers: !0 === eu,
                                                                                closePopout: eI,
                                                                            })
                                                                          : null,
                                                                  ],
                                                              })
                                                            : null,
                                                    ],
                                                })
                                              : null,
                                          J === eh.kx.STICKER && eu
                                              ? (0, l.jsx)(rS, {
                                                    isLoading: et,
                                                    channel: D,
                                                    containerWidth: 544,
                                                    onSelectSticker: L,
                                                    closePopout: eI,
                                                    combinedSearch: ev,
                                                    defaultSearchPlaceholder: eT,
                                                    ref: (e) => {
                                                        q.current = e;
                                                    },
                                                })
                                              : null,
                                          J === eh.kx.GIF && eo
                                              ? (0, l.jsx)(lr, {
                                                    onSelectGIF: w,
                                                    hideFavorites: _,
                                                    channel: D,
                                                    combinedSearch: ev ?? rA,
                                                    defaultSearchPlaceholder: eT ?? (0, nr.w)(),
                                                    closePopout: eI,
                                                })
                                              : null,
                                          J === eh.kx.EMOJI || U.expressionPicker?.onlyEmojis === !0
                                              ? (0, l.jsx)(nC.A, {
                                                    hasTabWrapper: !0,
                                                    persistSearch: !0,
                                                    channel: D,
                                                    containerWidth: 544,
                                                    pickerIntention: ef,
                                                    showAddEmojiButton: !ec && eE,
                                                    showOptionsButton: !ec,
                                                    closePopout: eI,
                                                    onSelectEmoji: P,
                                                    ref: (e) => {
                                                        q.current = e;
                                                    },
                                                    isViewingEmojiPacks: eg,
                                                    onViewEmojiPacksChange: ep ? G.ke : void 0,
                                                    combinedSearch: ev,
                                                    defaultSearchPlaceholder: eT,
                                                })
                                              : null,
                                          J === eh.kx.SOUNDBOARD
                                              ? (0, l.jsx)(iT, {
                                                    guildId: D.guild_id,
                                                    channel: D,
                                                    containerWidth: 544,
                                                    onClose: eI,
                                                    onSelect: ew,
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
function rb(e) {
    return (0, nn.G)("expression_picker") ? (0, l.jsx)(rI, { ...e }) : (0, l.jsx)(nt, { ...e });
}
