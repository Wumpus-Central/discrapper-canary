(n.d(t, { A: () => t9 }), n(321073));
var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(649852),
    o = n.n(a),
    c = n(788413),
    u = n(621466),
    d = n(855986),
    m = n(554146),
    E = n(305866),
    f = n(554375),
    I = n(820284),
    g = n(212245),
    h = n(964486),
    A = n(765548),
    p = n(793574),
    N = n(149468),
    _ = n(688810),
    C = n(263775),
    j = n(379848),
    y = n(822123),
    x = n(141862),
    S = n(316884),
    O = n(370968),
    b = n(200589),
    T = n(624751),
    v = n(484333),
    R = n(178898),
    L = n(148361),
    P = n(121681),
    M = n(770335),
    D = n(490035),
    w = n(156880),
    k = n(429573),
    U = n(807300),
    G = n(598770),
    F = n(451731),
    J = n(850992),
    K = n(151271),
    V = n(60587),
    H = n(887695),
    B = n(564068),
    W = n(450510),
    z = n(778705),
    X = n(964404),
    Z = n(253932),
    Y = n(808728),
    $ = n(287809),
    q = n(129230),
    Q = n(474090),
    ee = n(435558),
    et = n.n(ee),
    en = n(837381),
    ei = n(866665),
    es = n(939249),
    el = n(408278),
    er = n(460905),
    ea = n(565645),
    eo = n(775602),
    ec = n(713517),
    eu = n(535622),
    ed = n(318845),
    em = n(941971),
    eE = n(531685),
    ef = n(834730),
    eI = n(194261),
    eg = n(260509),
    eh = n(475448);
let eA = function (e) {
    let { className: t, guild: n, isSelected: s = !0, shouldAnimate: l = !0, isLocked: a = !1, size: o = 40 } = e,
        c = (0, eg.Iv)(n, o, l && s);
    return (0, i.jsxs)("div", {
        className: r()(eh.Vs, t),
        children: [
            (0, i.jsx)("div", {
                className: eh.Kk,
                children:
                    null == c
                        ? (0, i.jsx)(ef.E, {
                              variant: "body-xs/medium",
                              color: "text-default",
                              className: eh.Hj,
                              children: (0, eg.Rb)(n),
                          })
                        : (0, i.jsx)("img", { alt: n.name, src: c, className: eh.Sl }),
            }),
            a
                ? (0, i.jsx)("div", {
                      className: eh.NE,
                      children: (0, i.jsx)(eI.LockIcon, {
                          size: "custom",
                          color: "currentColor",
                          width: 10,
                          height: 10,
                          className: eh.hz,
                      }),
                  })
                : null,
        ],
    });
};
var ep = n(403581),
    eN = n(329921),
    e_ = n(49999),
    eC = n(792996),
    ej = n(997758),
    ey = n(352412);
function ex(e) {
    let { onClick: t, listItemId: n, showDiscoveryDot: l, onDismissDiscovery: a } = e,
        o = eC.intl.string(ej.default["3D0GLv"]),
        c = (0, en.rm)(n);
    return (0, i.jsxs)(s.Fragment, {
        children: [
            (0, i.jsx)(ei.m, {
                ariaHidden: !0,
                position: "right",
                text: o,
                children: (0, i.jsxs)("div", {
                    className: ey.HE,
                    children: [
                        (0, i.jsx)(es.D, {
                            ...c,
                            "aria-label": l ? `${o}, ${eC.intl.string(eC.t.y2b7CA)}` : o,
                            className: r()(ey.Vs, ey._V),
                            onClick: function () {
                                (l && a(e_.i.TAKE_ACTION), t());
                            },
                            children: (0, i.jsx)(ep.NitroWheelIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: "currentColor",
                                className: ey.Yl,
                            }),
                        }),
                        l ? (0, i.jsx)(eN.N, { className: ey.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: ey.me }),
        ],
    });
}
var eS = n(652215),
    eO = n(732139),
    eb = n(698279);
let eT = "expression-guild-",
    { itemIdForIndex: ev } = (0, ed.J)(eT),
    eR = `${eT}view-emoji-packs`,
    eL = [0, 16, -12, 16];
function eP(e) {
    switch (e.type) {
        case eO.s.GUILD:
            return e.guild.name;
        case eO.s.PACK:
            return e.pack.name;
        case eO.s.UNICODE:
            return (0, y.Nu)(e.id);
        default:
            return e.name;
    }
}
function eM(e) {
    let {
            activeIndex: t,
            categoryIndex: n,
            analyticsContext: l,
            categories: a,
            category: o,
            handleCategorySelect: c,
            isWindowFocused: u,
            useReducedMotion: d,
        } = e,
        m = s.useRef(null),
        { isHoveringOrFocusing: E } = (0, ec.A)(m),
        f = (0, en.rm)(ev(n)),
        I = t === n,
        g = !d && u,
        h = o.type === eO.s.GUILD ? o.guild : null,
        A = o.type === eO.s.PACK ? o.pack : null,
        p = o.type === eO.s.GUILD || o.type === eO.s.PACK ? null : o.id,
        N = a[n + 1],
        _ = a[n - 1],
        C = null != A && null != _ && _.type !== eO.s.PACK,
        j = null != A && N?.type !== eO.s.PACK,
        y = null != N && null != h && N.type !== eO.s.GUILD;
    return (0, i.jsxs)(s.Fragment, {
        children: [
            C ? (0, i.jsx)("hr", { className: ey.me }) : null,
            (0, i.jsx)(ei.m, {
                text: eP(o),
                position: "right",
                ariaHidden: !0,
                children: (0, i.jsx)("div", {
                    children: (0, i.jsxs)(es.D, {
                        innerRef: m,
                        ...f,
                        "aria-label": eP(o),
                        className: r()(ey.Vs, { [ey._V]: null != p, [ey.z]: null != p && I }),
                        onClick: () => {
                            (null != h &&
                                q.default.track(eS.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                                    location: l?.location,
                                    tab: eb.kx.EMOJI,
                                    guild_id: h.id,
                                }),
                                c(n));
                        },
                        children: [
                            (0, i.jsx)("div", {
                                className: ey.G3,
                                children: (0, i.jsx)(em.A, { selected: I, hovered: E }),
                            }),
                            null != h
                                ? (0, i.jsx)(eA, {
                                      guild: h,
                                      isSelected: I,
                                      shouldAnimate: g,
                                      isLocked: o.type === eO.s.GUILD && o.isNitroLocked,
                                  })
                                : null,
                            null != A
                                ? (0, i.jsx)(ea.A, {
                                      alt: "",
                                      animated: !d,
                                      shouldAnimate: g,
                                      className: ey.ty,
                                      emojiId: A.representativeEmojiId,
                                  })
                                : null,
                            null != p
                                ? (0, i.jsx)(eu.A, {
                                      categoryId: p,
                                      className: ey.Yl,
                                      height: 20,
                                      width: 20,
                                      size: "custom",
                                  })
                                : null,
                        ],
                    }),
                }),
            }),
            y || j ? (0, i.jsx)("hr", { className: ey.me }) : null,
        ],
    });
}
let eD = (e) => {
    let {
            className: t,
            emojiListRef: n,
            sectionDescriptors: l,
            intention: a,
            channel: o,
            fallbackGuildId: c,
            pinnedPacks: u,
            showOnlyUnicode: m = !1,
            onViewEmojiPacks: E,
            showEmojiPacksDiscovery: f,
            onDismissEmojiPacksDiscovery: I,
        } = e,
        h = J.Om.useStore((e) => e.activeCategoryIndex),
        A = (0, v.cr)({ sectionDescriptors: l, emojiListRef: n }),
        p = (0, g.p)(),
        N = (0, y.ss)(a, o, { guildId: o?.guild_id ?? c }),
        _ = s.useMemo(() => (0, b.t)(m ? (0, y.CQ)() : N, u), [N, u, m]),
        C = s.useRef(null),
        [j, x] = s.useState(!1),
        [S, O] = s.useState(!0),
        T = (0, d.bG)([eE.A], () => eE.A.isFocused()),
        R = (0, d.bG)([eo.Ay], () => eo.Ay.useReducedMotion, []),
        L = s.useMemo(
            () =>
                et().memoize(
                    (e, t) => {
                        let n = _[t];
                        if (null != n)
                            return (0, i.jsx)(
                                eM,
                                {
                                    activeIndex: h,
                                    analyticsContext: p,
                                    categories: _,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: A,
                                    isWindowFocused: T,
                                    useReducedMotion: R,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [h, p, _, A, T, R],
        ),
        P = 77 * (null != E),
        M = s.useMemo(() => {
            if (null != E)
                return function () {
                    return (0, i.jsx)(
                        ex,
                        { listItemId: eR, onClick: E, showDiscoveryDot: f, onDismissDiscovery: I },
                        "view-emoji-packs",
                    );
                };
        }, [E, f, I]),
        D = s.useCallback(
            (e, t) => {
                let n = _[t],
                    i = _[t - 1],
                    s = _[t + 1];
                return n.type === eO.s.PACK
                    ? 52 + (Number(null != i && i.type !== eO.s.PACK) + Number(s?.type !== eO.s.PACK)) * 25
                    : n.type === eO.s.GUILD && null != s && s.type !== eO.s.GUILD
                      ? 77
                      : 52;
            },
            [_],
        ),
        {
            nonUnicodeCategoryCount: w,
            firstUnicodeCategoryOffsetTop: k,
            rowCountBySection: U,
        } = s.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                i = 0;
            _.forEach((s) => {
                s.type === eO.s.GUILD || s.type === eO.s.PACK
                    ? ((t += 1), (n += 1))
                    : s.type === eO.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let s = _.some((e) => e.type === eO.s.PACK) ? (_[0]?.type === eO.s.PACK ? 1 : 2) : 0,
                l = P + 52 * t + 25 + 25 * s;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: l, rowCountBySection: [e, n, i] };
        }, [_, P]),
        [G, F] = s.useState(!0),
        K = s.useCallback(() => C.current?.getSectionDescriptors()[2]?.offset.top ?? k, [k]),
        V = s.useCallback(
            (e) => {
                let t = C.current?.getListDimensions();
                if (null == t) return;
                let n = e + t.height;
                (x(e > 0), O(n < t.totalHeight - 1), F(K() > n - 40));
            },
            [K],
        );
    s.useEffect(() => {
        let e = C.current?.getScrollerNode();
        if (null == e) return;
        let t = () => V(e.scrollTop),
            n = new ResizeObserver(t);
        return (n.observe(e), t(), () => n.disconnect());
    }, [_.length, V]);
    let H = w >= 7 && G,
        B = s.useCallback(
            (e) => {
                (e(w), C.current?.scrollTo(K()));
            },
            [K, w],
        ),
        W = s.useCallback(
            (e, t) => {
                let n = _[e];
                if (null == n) return 0;
                if (!t) return 24;
                let i = _[e + 1];
                return 20 + 40 * !!H - 25 * (n.type === eO.s.GUILD && null != i && i.type !== eO.s.GUILD);
            },
            [_, H],
        ),
        z = s.useMemo(
            () =>
                function (e, t) {
                    return (0, i.jsx)(s.Fragment, { children: t }, e);
                },
            [],
        );
    return (0, i.jsx)(ed.A, {
        categoryListRef: C,
        expressionsListRef: n,
        className: r()(t, ey.H$, { [ey.GO]: j, [ey.BN]: S, [ey.z9]: H }),
        store: J.Om,
        categories: _,
        listPadding: eL,
        onScroll: V,
        renderCategoryListItem: L,
        renderSection: z,
        rowCount: _.length,
        categoryHeight: D,
        getScrollOffsetForIndex: W,
        rowCountBySection: U,
        navId: "emoji-picker-categories",
        itemIdPrefix: eT,
        renderListHeader: M,
        listHeaderHeight: P,
        children: (e) =>
            H
                ? (0, i.jsx)("div", {
                      className: ey.a$,
                      children: (0, i.jsx)(el.K, {
                          icon: er.ReactionIcon,
                          variant: "secondary",
                          size: "md",
                          "aria-label": eC.intl.string(eC.t.dT0ctw),
                          onClick: () => B(e),
                      }),
                  })
                : null,
    });
};
var ew = n(672594),
    ek = n(780042),
    eU = n(802455),
    eG = n(982626),
    eF = n(307731),
    eJ = n(876468);
let eK = function (e) {
    let {
        channel: t,
        pickerIntention: n,
        emojiListRef: s,
        onKeyDown: l,
        searchBarRef: r,
        isBurstReaction: a,
        onBurstReactionToggle: o,
        burstToggleRef: c,
        showAddEmojiButton: u = !0,
        showOptionsButton: d = !0,
        showSortOptions: m,
        closePopout: E,
    } = e;
    return (0, i.jsxs)("div", {
        className: eJ.wx,
        children: [
            (0, i.jsx)(ew.A, {
                emojiListRef: s,
                gridNavigatorId: eO.lq,
                onKeyDown: l,
                ref: r,
                autoFocus: !0,
                defaultSearchPlaceholder: (0, y.wT)(n, a),
            }),
            n === eF.EmojiIntention.REACTION ? (0, i.jsx)(ek.A, { checked: a, onClick: o, buttonRef: c }) : null,
            d ? (0, i.jsx)(eG.A, { showSortOptions: m }) : null,
            n !== eF.EmojiIntention.NO_CUSTOM_EMOJI && u ? (0, i.jsx)(eU.A, { channel: t, closePopout: E }) : null,
        ],
    });
};
var eV = n(462887),
    eH = n(956396),
    eB = n(413599),
    eW = n(71393),
    ez = n(486020),
    eX = n(690521),
    eZ = n(27232),
    eY = n(825860),
    e$ = n(175841),
    eq = n(259672);
function eQ(e) {
    let { emojiSubCategory: t } = e,
        n = t === eO.tm.TOP_GUILD_EMOJI;
    return (0, i.jsxs)("div", {
        className: r()(eq.qS, n ? eq.S7 : eq.lD),
        children: [
            n
                ? (0, i.jsx)(eY.FireIcon, { size: "custom", color: "currentColor", className: eq.rF })
                : (0, i.jsx)(e$.SparklesIcon, { size: "custom", color: "currentColor", className: eq.rF }),
            (0, i.jsx)(ef.E, {
                variant: "body-sm/semibold",
                color: "text-overlay-light",
                children: n ? eC.intl.string(eC.t.TR2B4T) : eC.intl.string(eC.t["1aZ4V6"]),
            }),
        ],
    });
}
let e0 = function (e) {
    let {
        className: t,
        graphicPrimary: n,
        graphicSecondary: s,
        titlePrimary: l,
        titleSecondary: a,
        isFavorite: o = !1,
        emojiSubCategory: c = eO.tm.NONE,
    } = e;
    return (0, i.jsxs)("div", {
        className: r()(eq.qV, t),
        children: [
            (0, i.jsx)("div", { className: eq.FZ, "aria-hidden": !0, children: n }),
            (0, i.jsxs)("div", {
                className: eq.tC,
                children: [
                    (0, i.jsx)(ef.E, {
                        className: eq.jn,
                        variant: "body-md/medium",
                        color: "text-default",
                        children: l,
                    }),
                    null != a &&
                        (0, i.jsx)(ef.E, {
                            className: eq.Fm,
                            variant: "body-xs/medium",
                            color: "text-muted",
                            children: a,
                        }),
                ],
            }),
            o
                ? (0, i.jsx)("div", {
                      className: eq.Gy,
                      children: (0, i.jsx)(eZ.StarIcon, {
                          size: "custom",
                          color: "currentColor",
                          "aria-label": eC.intl.formatToPlainString(eC.t["+fdUkf"], { names: l }),
                          width: 20,
                          height: 20,
                      }),
                  })
                : null,
            c === eO.tm.NONE
                ? null != s && (0, i.jsx)("div", { className: eq.vK, "aria-hidden": !0, children: s })
                : (0, i.jsx)(eQ, { emojiSubCategory: c }, c),
        ],
    });
};
var e1 = n(658231);
function e2(e) {
    return null != e && "animated" in e;
}
let e3 = s.memo(function (e) {
    let t,
        { className: l, emojiGrid: r, guildId: a, pickerIntention: o, channel: c } = e,
        u = J.Om.useStore((e) => e.inspectedExpressionPosition),
        m = s.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = u;
            return r[e]?.[t];
        }, [r, u]);
    switch (m?.type) {
        case v.bm.EMOJI:
            t = m?.emoji;
            break;
        case v.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: m?.guildId, allNamesString: m?.name };
            break;
        default:
            t = null;
    }
    let E = (0, d.bG)([eW.A], () => (null !== t && t.type === M.i.GUILD ? eW.A.getGuild(t.guildId) : null), [t]),
        f = (0, d.bG)([eH.A], () => (null !== t && t.type === M.i.PACK ? eH.A.getPack(t.packId) : null), [t]),
        I = (0, d.bG)([eE.A], () => eE.A.isFocused()),
        g = (0, d.bG)([eo.Ay], () => eo.Ay.useReducedMotion, []),
        h = Z.Sf.useSetting(),
        A = (0, y.O7)(a, e2(t) ? t : null),
        p = (0, d.bG)([P.Ay], () => P.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: N } = (0, S.A)(a, o),
        _ = m?.type === v.bm.EMOJI ? m.subCategory : eO.tm.NONE;
    if (
        (s.useEffect(() => {
            let e = Date.now();
            return () => {
                Date.now() - e >= 250 &&
                    e2(t) &&
                    _ !== eO.tm.NONE &&
                    (_ === eO.tm.NEWLY_ADDED_EMOJI &&
                        null !== t &&
                        t.type === M.i.GUILD &&
                        (0, F.mz)(t.guildId, N[0].id),
                    null != u.source &&
                        (0, y.yB)({
                            emoji: t,
                            subCategory: _,
                            position: m.columnIndex + 1,
                            newlyAddedHighlight: _ === eO.tm.NEWLY_ADDED_EMOJI && G.A.isNewerThanLastSeen(a, t.id),
                        }));
            };
        }),
        null == t || null == u.source)
    )
        return null;
    let C = (function (e, t) {
            let { allowAnimatedEmoji: s, sectionsExpandedFromThreeRows: l, theme: r } = t;
            if (e2(e)) {
                let t = null != e.id ? ez.Ay.getEmojiURL({ id: e.id, animated: s && e.animated, size: 40 }) : e.url;
                return "" === t
                    ? (0, i.jsx)(ef.E, {
                          variant: "body-md/normal",
                          className: e1.J_,
                          children: "surrogates" in e ? e.surrogates : null,
                      })
                    : (0, i.jsx)("img", { alt: (0, eX.N)(e) ?? "", src: t, className: e1.Zg });
            }
            if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
            {
                let t = n(619508),
                    s = n(404828),
                    a = n(600003),
                    o = n(318121);
                return l.has(e.guildId)
                    ? (0, i.jsx)("img", { className: e1.Kk, src: (0, eV.M)(r) ? a : o, alt: "" })
                    : (0, i.jsx)("img", { className: e1.Kk, src: (0, eV.M)(r) ? t : s, alt: "" });
            }
        })(t, { allowAnimatedEmoji: h, sectionsExpandedFromThreeRows: p, theme: eB.A.theme }),
        j = null != E ? (0, i.jsx)(eA, { guild: E, size: 32, shouldAnimate: !g && I }) : null,
        x =
            "EXPAND_OR_COLLAPSE_EMOJI" === t.type
                ? eC.intl.string(p.has(t.guildId) ? eC.t["/K2RDH"] : eC.t.NZI2Zk)
                : (0, eX.N)(t),
        O = (function (e) {
            let { inspectedEmoji: t, guild: n, pack: s } = e,
                l = e2(t);
            return null != n && l
                ? eC.intl.format(eC.t.KFW2aY, { guildName: n.name })
                : null != s && l
                  ? eC.intl.format(ej.default.VEfeux, {
                        packName: (0, i.jsxs)(i.Fragment, {
                            children: [
                                (0, i.jsx)(ep.NitroWheelIcon, {
                                    size: "custom",
                                    width: 10,
                                    height: 10,
                                    color: "currentColor",
                                    className: e1.C5,
                                    "aria-label": eC.intl.string(ej.default.leUgZw),
                                }),
                                " ",
                                s.name,
                            ],
                        }),
                    })
                  : null;
        })({ inspectedEmoji: t, channel: c, guildId: a, intention: o, guild: E, pack: f });
    return (0, i.jsx)(e0, {
        className: l,
        graphicPrimary: C,
        graphicSecondary: j,
        titlePrimary: x,
        titleSecondary: O,
        isFavorite: A,
        emojiSubCategory: _,
    });
});
var e5 = n(607399),
    e4 = n(393001),
    e8 = n(123292),
    e6 = n(646514),
    e9 = n(765178),
    e7 = n(331322),
    te = n(537652),
    tt = n(962125),
    tn = n(856459),
    ti = n(240864),
    ts = n(526292),
    tl = n(89366),
    tr = n(739053),
    ta = n(82498),
    to = n(202639),
    tc = n(414872),
    tu = n(521440),
    td = n(448645),
    tm = n(240248),
    tE = n(847374),
    tf = n(650583),
    tI = n(628095);
let tg = s.memo(function (e) {
    let {
        children: t,
        collapsedPreview: n,
        trailing: s,
        className: l,
        icon: a,
        isCollapsed: o,
        onClick: c,
        "aria-label": u,
    } = e;
    return (0, i.jsxs)("div", {
        className: r()(tI.iE, l),
        children: [
            (0, i.jsxs)(es.D, {
                onClick: c,
                onKeyDown: (e) => {
                    e.key !== tf.dh.ESCAPE && e.stopPropagation();
                },
                className: r()(tI.wx, { [tI.bG]: null != o }),
                "aria-expanded": null != o ? !o : void 0,
                "aria-label": u,
                children: [
                    null != a && (0, i.jsx)("div", { "aria-hidden": !0, className: tI.nr, children: a }),
                    (0, i.jsx)(ef.E, {
                        tag: "span",
                        variant: "body-sm/semibold",
                        color: "none",
                        lineClamp: 1,
                        className: tI.Gp,
                        children: t,
                    }),
                    null != o
                        ? (0, i.jsx)(tE.ChevronSmallDownIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: r()(tI.Cj, { [tI.Tu]: o }),
                              height: 16,
                              width: 16,
                          })
                        : null,
                    !0 === o ? n : null,
                ],
            }),
            s,
        ],
    });
});
var th = n(259594);
function tA(e) {
    let { items: t, totalCount: n, framed: s, className: l } = e,
        a = t.slice(0, 3);
    return 0 === a.length
        ? null
        : (0, i.jsxs)("div", {
              className: r()(th.t$, { [th.g$]: s }, l),
              "aria-hidden": !0,
              children: [
                  a.map((e, t) =>
                      (0, i.jsx)(
                          "div",
                          { className: r()(th.AS, { [th.ly]: s, [th.FR]: t === a.length - 1 }), children: e },
                          t,
                      ),
                  ),
                  (0, i.jsx)(ef.E, {
                      variant: "body-xs/semibold",
                      color: "none",
                      className: th.ju,
                      children: n.toLocaleString(),
                  }),
              ],
          });
}
function tp(e) {
    let { emojis: t, totalCount: n } = e,
        s = t.flatMap((e) => {
            let t =
                null != e.id ? ez.Ay.getEmojiURL({ id: e.id, animated: !1, size: 48 }) : "" !== e.url ? e.url : void 0;
            return null == t ? [] : [(0, i.jsx)("img", { src: t, alt: "" }, e.id ?? e.uniqueName ?? e.name)];
        });
    return (0, i.jsx)(tA, { items: s, totalCount: n, framed: !0 });
}
var tN = n(559106),
    t_ = n(304072),
    tC = n(736653),
    tj = n(189551),
    ty = n(594061),
    tx = n(771104),
    tS = n(612324),
    tO = n(442433),
    tb = n(379350),
    tT = n(7584),
    tv = n(147421),
    tR = n(723702),
    tL = n(126600),
    tP = n(840508);
let tM = "EXPRESSION_PICKER_FAVORITE_EMOJI";
var tD = n(310774);
function tw(e) {
    let {
            emoji: t,
            isFavorite: n,
            isLargeSize: s,
            isMediumSize: l,
            isInspected: a,
            isDisabled: o,
            showPulse: c,
            isReorderable: u = !1,
            isDragging: m = !1,
            isDropTarget: E = !1,
            columnIndex: f,
            rowIndex: I,
            size: g,
            surrogateCodePoint: h,
            allowAnimatedEmoji: A,
            inNitroLockedSection: p,
            ref: N,
            ..._
        } = e,
        C = (0, d.bG)([eW.A], () => (t.type === M.i.GUILD ? eW.A.getGuild(t.guildId) : void 0), [t]),
        j = (0, eX.N)(t);
    C?.name != null && (j = eC.intl.formatToPlainString(eC.t["nXv4/B"], { names: j, guildName: C.name }));
    let y = n ? eC.intl.formatToPlainString(eC.t["9FI9Z0"], { names: j }) : j;
    return (0, i.jsx)(tN.vN, {
        children: (0, i.jsx)("button", {
            ..._,
            className: r()(tD._X, { [tD.lG]: s, [tD.Lh]: l, [tD.Bx]: a, [tD.XC]: m, [tD.AC]: E, [tD.TV]: c }),
            "data-dnd-name": u ? j : void 0,
            "data-type": V.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: N,
            children: (0, i.jsx)(tb.A, {
                "aria-label": y,
                columnIndex: f,
                rowIndex: I,
                emoji: t,
                size: g,
                surrogateCodePoint: h,
                allowAnimatedEmoji: A,
                isLocked: o && !p,
            }),
        }),
    });
}
function tk(e) {
    let { ref: t, ...n } = e,
        {
            isDragging: l,
            isDropTarget: r,
            connect: a,
        } = (function (e) {
            let t = (0, f.oF)(e),
                [{ isDragging: n }, i] = (0, tL.i)(
                    () => ({
                        type: tM,
                        item: () => ({ emoji: e, favoriteKey: t }),
                        isDragging: (e) => e.getItem()?.favoriteKey === t,
                        collect: (e) => ({ isDragging: e.isDragging() }),
                    }),
                    [e, t],
                ),
                [{ isDropTarget: l }, r] = (0, tP.H)(
                    () => ({
                        accept: tM,
                        canDrop: (e) => e.favoriteKey !== t,
                        drop: (t) => {
                            (0, f.Sx)(t.emoji, e);
                        },
                        collect: (e) => ({ isDropTarget: e.isOver() && e.canDrop() }),
                    }),
                    [e, t],
                );
            return { isDragging: n, isDropTarget: l, connect: s.useCallback((e) => i(r(e)), [i, r]) };
        })(n.emoji),
        o = (0, tS.A)(a, t ?? null);
    return (0, i.jsx)(tw, { ...n, ref: o, isReorderable: !0, isDragging: l, isDropTarget: r });
}
function tU(e) {
    let {
            descriptor: t,
            emojiItemKey: l,
            isInspected: r,
            rowIndex: a,
            channelGuildId: o,
            onInspect: c,
            onSelect: u,
            isScrolling: m,
            isUsingKeyboardNavigation: E,
            showEmojiFavoriteTooltip: f,
            surrogateCodePoint: I,
            getEmojiItemProps: g,
            isMediumSize: h,
            isLargeSize: A,
            pulseItemKey: p,
            allowAnimatedEmoji: N,
            setPulseItemKey: _,
            messageId: C,
            isBurstReaction: j,
            rowPosition: y,
            inNitroLockedSection: x,
            canReorderFavorites: S,
        } = e,
        [O, b] = s.useState(""),
        T = (0, d.bG)([eo.Ay], () => eo.Ay.useReducedMotion),
        v = (0, d.bG)([P.Ay], () => P.Ay.getDisambiguatedEmojiContext(o), [o]),
        R = s.useRef(null),
        { emoji: L, size: D, isDisabled: w, columnIndex: k, category: U } = t,
        G = S && U === eO.s.FAVORITES && !w;
    function F() {
        m.current || E.current || c(t);
    }
    let { ref: J, tabIndex: K, onFocus: V, ...H } = g(k, a) ?? {},
        B =
            O !== `${k}:${a}`
                ? (0, i.jsx)(G ? tk : tw, {
                      ref: J,
                      emoji: L,
                      isFavorite: v.isFavoriteEmojiWithoutFetchingLatest(L),
                      isLargeSize: A,
                      isMediumSize: h,
                      isInspected: r,
                      isDisabled: w,
                      showPulse: p === l,
                      allowAnimatedEmoji: N,
                      onFocus: V ?? F,
                      onMouseMove: F,
                      onClick: (e) => {
                          if (
                              null != R.current &&
                              null != y &&
                              null != C &&
                              !e.shiftKey &&
                              null != L.name &&
                              j &&
                              !T &&
                              N
                          ) {
                              let e = null == L.id ? tT.Ay.convertNameToSurrogate(L.name) : L.name,
                                  t = R.current.getBoundingClientRect();
                              ((t.x = y.x + (k + 1) * D), b(`${k}:${a}`), (0, tv.h)(C, e, L.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || E.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !P.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(L) &&
                                  _(l),
                                  (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP),
                                  u(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                          })(e);
                      },
                      onContextMenu: function (e) {
                          (0, tO.L3)(e, async () => {
                              let { default: e } = await Promise.all([
                                  n.e(73500),
                                  n.e(496715),
                                  n.e(904774),
                                  n.e(446132),
                              ]).then(n.bind(n, 233503));
                              return (t) => (0, i.jsx)(e, { ...t, showFavoriteOnly: L.type === M.i.PACK });
                          });
                      },
                      tabIndex: K,
                      columnIndex: k,
                      rowIndex: a,
                      size: D,
                      surrogateCodePoint: I,
                      inNitroLockedSection: x,
                  })
                : null;
    return (0, s.createElement)(
        "li",
        { ...H, key: l, ref: R },
        f
            ? (0, i.jsx)(ei.m, {
                  text: eC.intl.formatToPlainString(eC.t.glqNsf, { key: (0, tR.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: B,
              })
            : B,
    );
}
let tG = (e) => {
    let {
            emojiDescriptors: t,
            emojiSize: l,
            onSelect: a,
            onInspect: o,
            surrogateCodePoint: c,
            getEmojiItemProps: u,
            getEmojiRowProps: d,
            isScrolling: m,
            isUsingKeyboardNavigation: E,
            rowIndex: f,
            allowAnimatedEmoji: I,
            showEmojiFavoriteTooltip: g,
            channelGuildId: h,
            category: A,
            messageId: p,
            isBurstReaction: N,
            inNitroLockedSection: _,
            canReorderFavorites: C,
            handleScrollUpOnSectionCollapse: j,
        } = e,
        y = n(619508),
        x = n(404828),
        S = n(600003),
        O = n(318121),
        b = n(443336),
        T = n(258901),
        R = n(135974),
        L = n(8013),
        P = (0, tC.Ay)(),
        D = J.Om.getState(),
        [w, k] = s.useState(D.inspectedExpressionPosition),
        [U, F] = (0, t_.A)(null, 300),
        K = s.useRef(null);
    (s.useEffect(
        () =>
            J.Om.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => k(e),
            ),
        [],
    ),
        s.useEffect(() => {
            ty.bW.loadIfNecessary();
        }, []));
    let V = l === eO.as.LARGE,
        H = l === eO.as.MEDIUM;
    function B(e, t) {
        return null != w.source && w.rowIndex === e && w.columnIndex === t;
    }
    function W(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case v.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: l } = e,
                    c = B(n, l),
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, eV.M)(P)
                                ? T
                                : L
                            : (0, eV.M)(P)
                              ? y
                              : x
                        : c
                          ? (0, eV.M)(P)
                              ? b
                              : R
                          : (0, eV.M)(P)
                            ? S
                            : O,
                    I = eC.intl.string(e.sectionCollapsedToThreeRows ? eC.t.NZI2Zk : eC.t["/K2RDH"]);
                return (function () {
                    let {
                            onMouseEnter: n,
                            onMouseLeave: l,
                            handleSelect: a,
                            icon: c,
                            ariaLabel: d,
                            shouldShowRoundHighlight: I,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { visibleRowIndex: g, columnIndex: h } = e,
                        { ref: A, tabIndex: p, onFocus: N, ..._ } = u(h, f) ?? {},
                        C = B(g, h);
                    function j() {
                        m.current || E.current || o(e);
                    }
                    return (0, s.createElement)(
                        "li",
                        { ..._, key: t },
                        (0, i.jsx)(tN.vN, {
                            children: (0, i.jsx)("button", {
                                "aria-label": d,
                                ref: A,
                                className: r()(tD._X, { [tD.lG]: V, [tD.Lh]: H, [tD.Bx]: C && !I, [tD.TV]: U === t }),
                                onFocus: N ?? j,
                                onMouseOver: j,
                                onMouseEnter: n,
                                onMouseLeave: l,
                                onClick: a,
                                tabIndex: p,
                                children: c,
                            }),
                        }),
                    );
                })({
                    handleSelect: function (t) {
                        e.type !== v.bm.EXPAND_OR_COLLAPSE_EMOJIS ||
                            (t.stopPropagation(),
                            m.current ||
                                E.current ||
                                (a(e, { isFinalSelection: !0, toggleFavorite: !1 }),
                                (0, tj.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                q.default.track(eS.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, i.jsx)("img", { className: tD.Kk, src: d, alt: "" }),
                    ariaLabel: I,
                    shouldShowRoundHighlight: !0,
                });
            }
            case v.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: s } = e,
                    l = B(s, n);
                return (0, i.jsx)(
                    tU,
                    {
                        rowIndex: f,
                        descriptor: e,
                        emojiItemKey: t,
                        isInspected: l,
                        isScrolling: m,
                        isUsingKeyboardNavigation: E,
                        surrogateCodePoint: c,
                        allowAnimatedEmoji: I,
                        onSelect: a,
                        onInspect: o,
                        channelGuildId: h,
                        getEmojiItemProps: u,
                        isMediumSize: H,
                        isLargeSize: V,
                        pulseItemKey: U,
                        setPulseItemKey: F,
                        showEmojiFavoriteTooltip: g,
                        messageId: p,
                        isBurstReaction: N,
                        rowPosition: K?.current?.getBoundingClientRect(),
                        inNitroLockedSection: _,
                        canReorderFavorites: C,
                    },
                    t,
                );
            }
        }
    }
    function z(e) {
        return (0, i.jsx)("ul", {
            ...d(f),
            className: r()(tD.ND, { [tD.HO]: V, [tD.X$]: H }),
            ref: K,
            children: e.map(W),
        });
    }
    if (A !== eO.s.TOP_GUILD_EMOJI) return z(t);
    let X = t.filter(
            (e) =>
                e.subCategory === eO.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === eO.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === M.i.GUILD &&
                    !G.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        Z = t.filter(
            (e) =>
                e.subCategory === eO.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === M.i.GUILD &&
                G.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
        );
    return 0 === Z.length
        ? z(t)
        : (0, i.jsxs)("div", {
              className: tD.Ng,
              children: [
                  (0, i.jsx)("div", { className: r()(tD.V6, { [tD.$3]: 0 === X.length }), children: z(X) }),
                  (0, i.jsxs)("div", {
                      className: tD.bc,
                      children: [
                          (0, i.jsx)("div", {
                              className: r()(tD.eE, { [tD.eM]: 1 === Z.length, [tD.Wk]: X.length > 0 }),
                              children: z(Z),
                          }),
                          (0, i.jsxs)("div", {
                              className: r()(tD.lD, { [tD.EI]: V, [tD.qU]: H, [tD.Wk]: X.length > 0 }),
                              children: [
                                  (0, i.jsx)(tx.A, { foreground: tD.rI }),
                                  (0, i.jsx)(ef.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-overlay-light",
                                      children: eC.intl.string(eC.t.y2b7CA),
                                  }),
                              ],
                          }),
                      ],
                  }),
              ],
          });
};
var tF = n(627167),
    tJ = n(682901),
    tK = n(315584);
let tV = 0;
function tH() {
    0 !== tV && (window.cancelAnimationFrame(tV), (tV = 0));
}
let tB = tn.D + (0, tm.xI)(e6.A.space.PX_10),
    tW = tB + 8,
    tz = s.memo(function (e) {
        let t,
            n,
            {
                diversitySurrogate: l,
                emojiGrid: a,
                emojiListRef: o,
                emojiSize: c,
                onEmojiSelect: u,
                onRemovePack: m,
                onViewEmojiPacks: E,
                showEmojiPacksDiscovery: f,
                onDismissEmojiPacksDiscovery: I,
                setUpsellConfigs: h,
                sectionDescriptors: A,
                rowCountBySection: N,
                collapsedSections: C,
                setCollapsedSections: j,
                getEmojiItemProps: x,
                getEmojiRowProps: S,
                rowCount: O,
                isUsingKeyboardNavigation: b,
                channelGuildId: T,
                messageId: R,
                isBurstReaction: L,
                canReorderFavorites: P,
            } = e,
            M = (0, D.H)("emoji_picker_list"),
            w = (0, K.RQ)((e) => e.searchQuery),
            k = "" !== w,
            U = f && null != E,
            G = 0;
        U && (G = k ? tW : tB);
        let F = s.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), I(e));
                },
                [o, I],
            ),
            B = s.useCallback(
                () =>
                    U && null != E
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(tK.cn, { [tK.tY]: k }),
                                  onKeyDown: (e) => {
                                      e.key !== tf.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(tn.A, { onViewEmojiPacks: E, onDismiss: F }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [U, k, E, F],
            ),
            z = s.useRef(!1),
            X = J.Om.useStore((e) => e.activeCategoryIndex),
            Y = Z.Sf.useSetting(),
            ee = (0, d.bG)([$.default], () => $.default.getCurrentUser()),
            en = (0, Q.ki)(ee),
            { location: ei } = (0, g.p)(),
            { analyticsLocations: es } = (0, _.Ay)(),
            [el, er] = s.useState(!1),
            {
                listPadding: ea,
                renderRow: eo,
                renderSection: ec,
                renderSectionHeader: ed,
                renderSectionFooter: em,
                sectionHeaderHeight: eE,
                sectionFooterHeight: eI,
            } = (function (e) {
                let {
                        collapsedSections: t,
                        diversitySurrogate: n,
                        emojiGrid: l,
                        emojiSize: a,
                        onEmojiSelect: o,
                        onRemovePack: c,
                        searchQuery: u,
                        sectionDescriptors: m,
                        setCollapsedSections: E,
                        getEmojiItemProps: f,
                        getEmojiRowProps: I,
                        isScrolling: h,
                        isUsingKeyboardNavigation: A,
                        allowAnimatedEmoji: p,
                        channelGuildId: N,
                        messageId: _,
                        isBurstReaction: C,
                        canReorderFavorites: j,
                        emojiListRef: x,
                        hasListHeader: S,
                    } = e,
                    O = (0, g.p)(),
                    b = s.useMemo(() => ("" !== n ? e4.A.convert.toCodePoint(n) : ""), [n]),
                    T = s.useCallback(
                        (e) => {
                            let t = m[e],
                                n = m[e + 1];
                            return e >= m.length - 1 ? t.isNitroLocked : t.isNitroLocked && !n.isNitroLocked;
                        },
                        [m],
                    ),
                    R = s.useCallback(
                        (e) => {
                            if (e >= m.length - 1) return !1;
                            let t = m[e],
                                n = m[e + 1];
                            return !t.isNitroLocked && n.isNitroLocked;
                        },
                        [m],
                    ),
                    L = s.useCallback(
                        function (e) {
                            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                i = new Set(t),
                                s = t.has(e);
                            (s ? i.delete(e) : i.add(e),
                                null != n &&
                                    q.default.track(eS.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                        location: O.location,
                                        tab: eb.kx.EMOJI,
                                        collapsed: !s,
                                        guild_id: n.id,
                                    }),
                                E(i));
                        },
                        [O, t, E],
                    ),
                    P = s.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === v.bm.EMOJI ? (0, eX.N)(e.emoji) : e.name;
                        (tH(),
                            (tV = window.requestAnimationFrame(() => {
                                (J.Om.setInspectedExpressionPosition(t, n, V.t.MOUSE_EVENT),
                                    J.Om.setSearchPlaceholder(i),
                                    (tV = 0));
                            })));
                    }, []),
                    M = (0, d.bG)([W.HP], () => W.HP.hasHotspot(W._2.FAVORITE_EMOJI_TOOLTIP), []),
                    D = s.useMemo(
                        () =>
                            et().memoize((e, t) => {
                                let n = l[e],
                                    s = m[t.sectionIndex];
                                return (0, i.jsx)(
                                    tG,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: a,
                                        surrogateCodePoint: b,
                                        onInspect: P,
                                        onSelect: o,
                                        getEmojiItemProps: f,
                                        getEmojiRowProps: I,
                                        isScrolling: h,
                                        isUsingKeyboardNavigation: A,
                                        rowIndex: e,
                                        allowAnimatedEmoji: p,
                                        showEmojiFavoriteTooltip: M,
                                        channelGuildId: N,
                                        category: s.sectionId,
                                        messageId: _,
                                        isBurstReaction: C,
                                        inNitroLockedSection: s.isNitroLocked,
                                        canReorderFavorites: j,
                                        handleScrollUpOnSectionCollapse: function () {
                                            x.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [l, m, a, b, P, o, f, I, h, A, p, M, N, _, C, j, x],
                    );
                s.useEffect(() => () => D.cache?.clear?.(), [D]);
                let w = s.useMemo(
                        () =>
                            et().memoize((e) => {
                                let n = m[e];
                                if (null == n) return;
                                let { guild: s, pack: l, categoryId: r, type: a, sectionId: o } = n;
                                if (a === eO.s.SEARCH_RESULTS) return;
                                let u = (function (e) {
                                        let { type: t, guild: n, categoryId: s } = e;
                                        return t === eO.s.PACK
                                            ? (0, i.jsx)(ep.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === eO.s.GUILD
                                              ? null == n
                                                  ? null
                                                  : (0, i.jsx)(eA, {
                                                        guild: n,
                                                        size: 16,
                                                        shouldAnimate: !1,
                                                        className: tK.I4,
                                                    })
                                              : null == s
                                                ? null
                                                : (0, i.jsx)(eu.A, {
                                                      categoryId: s,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(n),
                                    d = l?.name ?? s?.name;
                                null != r && (d = (0, y.Nu)(r, s?.name));
                                let E = t.has(o),
                                    f =
                                        E && null != n.previewEmojis
                                            ? (0, i.jsx)(tp, { emojis: n.previewEmojis, totalCount: n.count })
                                            : null,
                                    I =
                                        a === eO.s.PACK
                                            ? (0, i.jsx)(e8.Q, {
                                                  text: eC.intl.string(ej.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eC.intl.string(ej.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== tf.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    tg,
                                    {
                                        className: tK.wx,
                                        icon: u,
                                        isCollapsed: E,
                                        collapsedPreview: f,
                                        onClick: () => L(o, s),
                                        trailing: I,
                                        children: d,
                                    },
                                    o,
                                );
                            }),
                        [m, t, L, c],
                    ),
                    k = (0, ts.k0)(),
                    U = s.useCallback(
                        (e, n) => {
                            let s = m[e],
                                l = R(e),
                                a = T(e),
                                o = s.type === eO.s.PACK && 0 === s.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    className: r()(tK.Wy, {
                                        [tK.YD]: e === m.length - 1,
                                        [tK.jl]: t.has(s.sectionId) || o,
                                        [tK.cW]: s.isNitroLocked,
                                        [tK.T5]: l || a,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, R, T],
                    ),
                    G = s.useCallback(
                        (e) =>
                            R(e)
                                ? k
                                    ? (0, i.jsx)(tc.a, {})
                                    : (0, i.jsx)(tc.A, {})
                                : T(e)
                                  ? (0, i.jsx)("div", { className: tK.pQ })
                                  : null,
                        [R, T, k],
                    ),
                    F = s.useCallback((e) => (R(e) ? 41 : 33 * !!T(e)), [R, T]);
                return {
                    listPadding: s.useMemo(() => ["" === u || S ? 0 : 8, 0, 72, 0], [u, S]),
                    renderRow: D,
                    renderSection: U,
                    renderSectionHeader: w,
                    renderSectionFooter: G,
                    sectionHeaderHeight: s.useCallback((e) => 40 * (m[e].type !== eO.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: F,
                };
            })({
                collapsedSections: C,
                diversitySurrogate: l,
                emojiGrid: a,
                emojiSize: c,
                onEmojiSelect: u,
                onRemovePack: m,
                searchQuery: w,
                sectionDescriptors: A,
                setCollapsedSections: j,
                getEmojiItemProps: x,
                getEmojiRowProps: S,
                isScrolling: z,
                isUsingKeyboardNavigation: b,
                allowAnimatedEmoji: Y,
                channelGuildId: T,
                messageId: R,
                isBurstReaction: L,
                canReorderFavorites: P,
                emojiListRef: o,
                hasListHeader: U,
            }),
            eg = (0, H.Fk)({
                activeCategoryIndex: X,
                isScrolling: z,
                listRef: o,
                onActiveCategoryIndexChange: function (e) {
                    "" === w && J.Om.setActiveCategoryIndex(e);
                },
                scrollOffset: +!!M,
                searchQuery: w,
                disableForSearch: !1,
            });
        (0, H.FV)({ searchQuery: w, activeCategoryIndex: X, listRef: o });
        let eh = s.useCallback(
                (e) => {
                    (eg(e),
                        tX({
                            emojiListRef: o,
                            sectionDescriptors: A,
                            scrollTop: e,
                            searchQuery: w,
                            setShowUpsell: er,
                        }));
                },
                [eg, o, A, w, er],
            ),
            eN = A.length > 0;
        (s.useEffect(() => {
            el &&
                (q.default.track(eS.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tJ.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: ei,
                    location_stack: es,
                }),
                (0, tr.sq)(eS.U7l.PREMIUM_UPSELL_VIEWED, es, () => (0, ta.uq)(tJ.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [ei, es, el]),
            s.useEffect(() => {
                "" !== w && er(!1);
            }, [w]));
        let e_ = s.useRef(null);
        s.useEffect(
            () => (
                clearTimeout(e_.current),
                (e_.current = setTimeout(() => {
                    (eN
                        ? e9.O.announce(eC.intl.string(eC.t.uZ4F2O), "polite")
                        : e9.O.announce(eC.intl.string(eC.t.IxxiKF), "assertive"),
                        (e_.current = null));
                }, 200)),
                () => {
                    clearTimeout(e_.current);
                }
            ),
            [eN, w],
        );
        let ey = (0, i.jsx)(ef.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eC.intl.string(eC.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: tK.AD,
            children: [
                eN
                    ? (0, i.jsx)(tt.A, {
                          role: "none presentation",
                          className: tK.p_,
                          listPadding: ea,
                          renderListHeader: U ? B : void 0,
                          listHeaderHeight: U ? G : void 0,
                          onScroll: eh,
                          renderRow: eo,
                          renderSection: ec,
                          renderSectionHeader: ed,
                          renderSectionFooter: em,
                          rowCount: O,
                          rowCountBySection: N,
                          rowHeight: c + 8 + 2,
                          sectionHeaderHeight: eE,
                          sectionFooterHeight: eI,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : U
                      ? (0, i.jsxs)(e7.B, {
                            className: tK.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [B(), (0, i.jsx)(te.A, { message: ey, className: tK.XE })],
                        })
                      : (0, i.jsx)(te.A, { message: ey, className: tK.BZ }),
                en || e5.Fr
                    ? null
                    : (0, i.jsx)(to.d, {
                          showUpsell: el,
                          text:
                              ((t = (0, td.Dd)(tJ.PremiumTypes.TIER_2)),
                              eC.intl.format(eC.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      h({ type: v.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, tl.qD)()), (0, td.LE)(n, tJ.pe.TIER_2) ?? eC.intl.string(eC.t.BmJkbd)),
                          buttonAnalyticsObject: { section: eS.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, i.jsx)(tu.l, {
                              size: "sm",
                              className: tK.ij,
                              location: p.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    tX = et().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: s, setShowUpsell: l } = e;
            l(
                (0, ti.s)({ listRef: t, searchQuery: s, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var tZ = n(580055);
let tY = eO.as.MEDIUM,
    t$ = {},
    tq = new Set([eO.s.GUILD, eO.s.PACK, eO.s.UNICODE, eO.s.FAVORITES, eO.s.RECENT]);
function tQ(e) {
    return e.stopPropagation();
}
function t0() {
    tH();
    let { inspectedExpressionPosition: e } = J.Om.getState();
    null != e.source &&
        (J.Om.setInspectedExpressionPosition(e.columnIndex, e.rowIndex), J.Om.setSearchPlaceholder(null));
}
function t1(e) {
    (0, u.vq)(e.target, Element) && null == e.target.closest('[role="row"]') && t0();
}
function t2(e, t) {
    J.Om.setInspectedExpressionPosition(e, t, V.t.GRID_NAVIGATOR_EVENT);
}
let t3 = o()(y.bo, 200),
    t5 = o()(y.Wi, 200),
    t4 = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    t8 = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    t6 = [],
    t9 = s.memo(function (e) {
        let t,
            n,
            {
                pickerIntention: l,
                channel: a,
                closePopout: o,
                hasTabWrapper: u = !1,
                onSelectEmoji: ee,
                containerWidth: et,
                guildId: en,
                onNavigateAway: ei,
                persistSearch: es,
                analyticsOverride: el = t4,
                messageId: er,
                showAddEmojiButton: ea,
                showOptionsButton: eo,
                showOnlyUnicode: ec = !1,
                ref: eu,
                isViewingEmojiPacks: ed,
                onViewEmojiPacksChange: em,
            } = e,
            [eE, ef] = s.useState(null),
            eI = s.useRef(""),
            eg = (0, K.RQ)((e) => e.searchQuery),
            eh = s.useRef(null),
            eA = s.useRef(null),
            ep = s.useRef(null),
            eN = (0, D.H)("emoji_picker") && !ec && (0, b.z)(l);
        s.useEffect(() => {
            eN && (0, w.Fp)();
        }, [eN]);
        let [eC, ej] = s.useState(!1),
            ey = eN && (ed ?? eC),
            ex = em ?? ej,
            eb = s.useCallback(() => ex(!0), [ex]),
            [eT, ev] = (0, C.kn)(eN && !ey ? t8 : t6),
            eR = eT === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eL = s.useCallback(
                (e) => {
                    (e === e_.i.USER_DISMISS && ep.current?.focus(), ev(e));
                },
                [ev],
            ),
            eP = s.useCallback((e) => {
                (ep.current?.focus(), (0, w.M5)(e));
            }, []),
            eM = (0, U.A)(eN),
            ew = (0, d.bG)([Y.A], () => (null == a && null != en ? Y.A.getDefaultChannel(en) : null), [a, en]),
            ek = a ?? ew,
            eU = ek?.getGuildId() ?? en ?? null,
            [eG, eV] = s.useState(!1),
            eH = s.useRef(null),
            eB = $.default.getCurrentUser(),
            eW = (0, Q.ki)(eB),
            ez = eG && eW,
            { location: eX } = (0, g.p)(),
            { page: eZ, section: eY, object: e$, openPopoutType: eq, popoutLocation: eQ } = el,
            e0 = s.useMemo(() => ({ ...eX, section: eY ?? eS.JJy.EMOJI_PICKER_POPOUT }), [eX, eY]),
            { analyticsLocations: e1 } = (0, _.Ay)(p.A.EMOJI_PICKER),
            e2 = (0, tZ.M)(l, eU, ec),
            e5 = (0, d.bG)([X.Ay], () => X.Ay.emojiPickerSortOrder),
            e4 = e2 ? e5 : tF.N.DEFAULT,
            e8 = e4 === tF.N.FREQUENT || e4 === tF.N.RECENT,
            e6 = (0, d.bG)([P.Ay], () =>
                e8
                    ? l === eF.EmojiIntention.REACTION
                        ? P.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : P.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : t$,
            ),
            e9 = s.useCallback((e, t) => (tq.has(t.type) ? (0, tZ.A)(e, e4, e6) : e), [e4, e6]),
            { diversitySurrogate: e7 } = (0, d.cf)([P.Ay], () => ({ diversitySurrogate: P.Ay.diversitySurrogate })),
            te = (0, y.sL)(eg, ek, l, ec),
            tt = null == te ? 0 : te.locked.length + te.unlocked.length,
            tn = Z.iM.useSetting(),
            ti = s.useMemo(() => new Set(tn), [tn]),
            ts = s.useCallback((e) => {
                Z.iM.updateSetting(Array.from(e));
            }, []),
            tl = (0, H.oV)({
                gridWrapperRef: eh,
                containerWidth: et,
                showingEmptyState: ey,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: tr,
                sectionDescriptors: ta,
                emojiGrid: to,
                columnCounts: tc,
            } = (0, v.wu)({
                gridWidth: tl,
                fallbackGuildId: eU,
                channel: ek,
                pickerIntention: l,
                emojiSearchResults: te,
                collapsedSections: ti,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: tY,
                pinnedPacks: eM,
                showOnlyUnicode: ec,
                sortSectionEmojis: e4 === tF.N.DEFAULT ? void 0 : e9,
            }),
            { newlyAddedEmojis: tu } = (0, S.A)(eU, l);
        (0, x.y)({ intention: l, isBurstReaction: eG, analyticsObject: e$ });
        let td = s.useCallback(() => {
            let e = tu.length > 0 ? tu[0].id : null;
            ((0, F.uV)(eU, e), (0, x.A)({ intention: l, isBurstReaction: eG, analyticsObject: e$ }));
        }, [tu, eU, l, eG, e$]);
        s.useImperativeHandle(eu, () => ({ onPickerOpen: td }), [td]);
        let tm = s.useCallback(() => {
                (o(),
                    ei?.(),
                    (0, z.A)({
                        subscriptionTier: tJ.pe.TIER_2,
                        analyticsLocations: [...e1, p.A.EMOJI_PACKS],
                        analyticsObject: { ...e0, object: eS.ZSU.EMOJI },
                    }));
            }, [e0, e1, o, ei]),
            tE = (0, v.Mq)({
                pickerIntention: l,
                selectedChannel: ek,
                fallbackGuildId: eU,
                closePopout: o,
                onSelectEmoji: ee,
                setUpsellConfigs: (e) => {
                    e?.type === v.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === M.i.PACK ? tm() : ef(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eg
                        ? (0, y.Wf)({
                              emoji: e.emoji,
                              location: { ...e0, object: eS.ZSU.EMOJI },
                              searchQuery: eg,
                              isLocked: null != t,
                              intention: l,
                              messageId: er,
                          })
                        : (0, y._7)({
                              emoji: e.emoji,
                              location: { ...e0, object: e$ ?? eS.ZSU.EMOJI, ...(null != eZ && { page: eZ }) },
                              pickerIntention: l,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === eO.tm.NEWLY_ADDED_EMOJI && G.A.isNewerThanLastSeen(eU, e.emoji.id),
                              isBurstReaction: eG,
                              messageId: er,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, y.C5)({ emoji: e.emoji, location: { ...e0, object: eS.ZSU.EMOJI } });
                },
            }),
            tf = s.useCallback(() => {
                (o(), ei?.());
            }, [o, ei]),
            {
                getItemProps: tI,
                getRowProps: tg,
                gridContainerProps: th,
                handleGridContainerKeyDown: tA,
                isUsingKeyboardNavigation: tp,
            } = (function (e) {
                let {
                        analyticsLocation: t,
                        pickerIntention: n,
                        columnCounts: i,
                        onSelectEmoji: l,
                        onSelectPackEmoji: r,
                        emojiGrid: a,
                        emojiList: o,
                        channelGuildId: u,
                        isBurstReaction: m,
                    } = e,
                    E = (0, d.bG)([P.Ay], () => P.Ay.getDisambiguatedEmojiContext(u), [u]),
                    I = s.useCallback(
                        (e, i) => {
                            if (e.type === v.bm.EMOJI) {
                                if (e.emoji.type === M.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (E.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, f.Sw)(e.emoji)
                                        : ((0, y.C5)({ emoji: e.emoji, location: { ...t, object: eS.ZSU.EMOJI } }),
                                          (0, f.V4)(e.emoji)));
                                let s = {
                                    page: null != u ? eS.liQ.GUILD_CHANNEL : eS.liQ.DM_CHANNEL,
                                    section: eS.JJy.EMOJI_PICKER_POPOUT,
                                    object: eS.ZSU.EMOJI,
                                };
                                (m &&
                                    (s = {
                                        page: null != u ? eS.liQ.GUILD_CHANNEL : eS.liQ.DM_CHANNEL,
                                        section: eS.JJy.EMOJI_PICKER_POPOUT,
                                        object: eS.ZSU.EMOJI,
                                    }),
                                    (0, y._7)({
                                        emoji: e.emoji,
                                        location: s,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === eO.tm.NEWLY_ADDED_EMOJI &&
                                            G.A.isNewerThanLastSeen(u, e.emoji.id),
                                    }),
                                    l({ emoji: e.emoji, willClose: !i.shiftKey, isBurst: m }));
                            }
                        },
                        [l, r, u, n, E, t, m],
                    ),
                    {
                        gridDispatch: g,
                        getItemProps: h,
                        getRowProps: A,
                        gridContainerProps: p,
                        handleGridContainerKeyDown: N,
                        isUsingKeyboardNavigation: _,
                    } = (0, H.Ff)({
                        columnCounts: i,
                        gridNavigatorId: eO.lq,
                        itemGrid: a,
                        itemList: o,
                        onGridNavigatorItemSelect: I,
                        onGridNavigatorPositionChange: t2,
                    });
                return (
                    s.useEffect(
                        () =>
                            J.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: i } = e;
                                    i !== V.t.GRID_NAVIGATOR_EVENT && g({ type: c.n.SET_FOCUSED_POSITION, x: t, y: n });
                                },
                            ),
                        [g],
                    ),
                    {
                        getItemProps: h,
                        getRowProps: A,
                        gridContainerProps: p,
                        handleGridContainerKeyDown: N,
                        isUsingKeyboardNavigation: _,
                    }
                );
            })({
                pickerIntention: l,
                analyticsLocation: e0,
                columnCounts: tc,
                onSelectEmoji: ee,
                onSelectPackEmoji: tE,
                emojiGrid: to,
                emojiList: eA,
                channelGuildId: eU,
                isBurstReaction: ez,
            });
        (((e, t) => {
            let [n, i] = s.useState(null);
            (s.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                s.useEffect(() => {
                    i(J.Om.getState().activeCategoryIndex);
                }, [e]));
        })(et, eA),
            s.useLayoutEffect(() => {
                ep.current?.focus();
            }, [et, ep]),
            (t = s.useRef(ey)),
            s.useEffect(() => {
                (t.current && !ey && ep.current?.focus(), (t.current = ey));
            }, [ey, ep]),
            s.useEffect(() => {
                es || (0, K.Ri)("");
            }, [es]),
            s.useEffect(
                () => (
                    q.default.track(eS.HAw.OPEN_POPOUT, {
                        type: eq ?? "Emoji Picker",
                        guild_id: eU,
                        location: eQ,
                        ...(0, N.dI)(ek),
                    }),
                    () => {
                        (t3.cancel(), t5.cancel());
                    }
                ),
                [eq, eU, eQ, ek],
            ),
            (0, h.Ay)(() => ((0, y.V$)({ intention: l, location: e0 }), (eI.current = eg), J.Om.resetStoreState)),
            s.useEffect(() => () => (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP), []),
            s.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = J.Om.getState().inspectedExpressionPosition;
                to[t]?.[e] == null && 0 !== e && J.Om.setInspectedExpressionPosition(0, 0);
            }, [to]),
            s.useEffect(() => {
                if (("" === eI.current && "" !== eg && (0, y.EG)(e0, l), "" !== eg && eI.current !== eg)) {
                    let e = J.Om.getAnalyticsId();
                    0 === tt
                        ? t3({ location: e0, searchQuery: eg, intention: l, loadId: e })
                        : t5({
                              totalResults: tt,
                              numEmojiLocked: te?.locked.length ?? 0,
                              location: e0,
                              searchQuery: eg,
                              intention: l,
                              loadId: e,
                          });
                }
                eI.current = eg;
            }, [eg, e0, tt, te, l]));
        let tN = u ? "div" : E.l;
        function t_(e, t) {
            tE(e, { ...t, isBurst: ez });
        }
        eE?.type === v.a2.PREMIUM
            ? (n = (0, i.jsx)(L.default, {
                  onUpsellClicked: tf,
                  emojiDescriptor: eE.emojiDescriptor,
                  pickerIntention: l,
                  analyticsLocation: e0,
                  onClose: () => ef(null),
                  channel: ek,
              }))
            : eE?.type === v.a2.ROLE_SUBSCRIPTION &&
              (n = (0, i.jsx)(B.A, { onClose: () => ef(null), guildId: eE.guildId, emojiId: eE.emojiId }));
        let tC = (0, A.A)((e, t, n) => {
                t_(
                    {
                        type: v.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: tY,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eO.s.PACK,
                        subCategory: eO.tm.NONE,
                    },
                    n,
                );
            }),
            tj = (0, i.jsx)(eK, {
                channel: ek,
                pickerIntention: l,
                emojiListRef: eA,
                onKeyDown: (e) => tA?.(e),
                searchBarRef: ep,
                isBurstReaction: eG,
                onBurstReactionToggle: function () {
                    (eV(!eG), ep.current?.focus());
                },
                burstToggleRef: eH,
                showAddEmojiButton: ea,
                showOptionsButton: eo,
                showSortOptions: e2,
                closePopout: o,
            }),
            ty = [];
        P.Ay.hasFavoriteEmojis(eU) || ty.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tx = (0, i.jsxs)(s.Fragment, {
                children: [
                    u ? tj : null,
                    (0, i.jsxs)("div", {
                        className: eJ.uK,
                        ref: eh,
                        children: [
                            (0, i.jsxs)("div", {
                                children: [
                                    (0, i.jsx)(R.A, { channel: ek, closePopout: o }),
                                    (0, i.jsx)(j.Ay, {
                                        contentTypes: ty,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, i.jsx)(T.A, { markAsDismissed: () => n(e_.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, i.jsx)("div", {
                                className: eJ.Iy,
                                id: eO.lq,
                                ...th,
                                children:
                                    null != tl
                                        ? (0, i.jsx)(tz, {
                                              collapsedSections: ti,
                                              diversitySurrogate: e7,
                                              emojiGrid: to,
                                              emojiListRef: eA,
                                              emojiSize: tY,
                                              getEmojiItemProps: tI,
                                              getEmojiRowProps: tg,
                                              gridWidth: tl,
                                              isUsingKeyboardNavigation: tp,
                                              onEmojiSelect: t_,
                                              onRemovePack: eP,
                                              onViewEmojiPacks: eN ? eb : void 0,
                                              showEmojiPacksDiscovery: eR,
                                              onDismissEmojiPacksDiscovery: eL,
                                              setUpsellConfigs: ef,
                                              rowCount: to.length,
                                              rowCountBySection: tr,
                                              sectionDescriptors: ta,
                                              setCollapsedSections: ts,
                                              channelGuildId: eU,
                                              messageId: er,
                                              isBurstReaction: ez,
                                              canReorderFavorites: e4 === tF.N.DEFAULT,
                                          })
                                        : null,
                            }),
                        ],
                    }),
                    (0, i.jsx)(e3, { emojiGrid: to, className: eJ.qV, guildId: eU, pickerIntention: l, channel: ek }),
                    n,
                    l === eF.EmojiIntention.REACTION
                        ? (0, i.jsx)(O.A, { targetElementRef: eH, shouldShow: eG && !eW, onDismiss: () => eV(!1) })
                        : null,
                ],
            }),
            tS = (0, i.jsx)(I.A, {
                ...e0,
                children: (0, i.jsxs)(tN, {
                    id: eO.Do,
                    "aria-labelledby": u && !ey ? eO.k1 : void 0,
                    role: u && !ey ? "tabpanel" : void 0,
                    className: r()(eJ.iE, { [eJ.r6]: u, [eJ.cB]: ez }),
                    children: [
                        u || ey ? null : tj,
                        (0, i.jsx)("div", {
                            className: r()(eJ.Fb, { [eJ.eW]: ey && !u }),
                            onScroll: tQ,
                            onMouseLeave: t0,
                            onMouseMove: t1,
                            children: ey ? (0, i.jsx)(k.A, { onBack: () => ex?.(!1), onSelectEmoji: tC }) : tx,
                        }),
                        ey
                            ? null
                            : (0, i.jsx)(eD, {
                                  className: eJ.jv,
                                  emojiListRef: eA,
                                  sectionDescriptors: ta,
                                  intention: l,
                                  channel: ek,
                                  fallbackGuildId: eU,
                                  pinnedPacks: eM,
                                  showOnlyUnicode: ec,
                                  onViewEmojiPacks: eN ? eb : void 0,
                                  showEmojiPacksDiscovery: eR,
                                  onDismissEmojiPacksDiscovery: ev,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(_.f5, { value: e1, children: tS });
    });
