(n.d(t, { A: () => nl }), n(321073));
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
    I = n(554375),
    f = n(820284),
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
    v = n(624751),
    T = n(484333),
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
    eI = n(834730),
    ef = n(194261),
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
                        ? (0, i.jsx)(eI.E, {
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
                      children: (0, i.jsx)(ef.LockIcon, {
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
let ev = "expression-guild-",
    { itemIdForIndex: eT } = (0, ed.J)(ev),
    eR = `${ev}view-emoji-packs`,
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
        I = (0, en.rm)(eT(n)),
        f = t === n,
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
                        ...I,
                        "aria-label": eP(o),
                        className: r()(ey.Vs, { [ey._V]: null != p, [ey.z]: null != p && f }),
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
                                children: (0, i.jsx)(em.A, { selected: f, hovered: E }),
                            }),
                            null != h
                                ? (0, i.jsx)(eA, {
                                      guild: h,
                                      isSelected: f,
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
            showEmojiPacksDiscovery: I,
            onDismissEmojiPacksDiscovery: f,
        } = e,
        h = J.Om.useStore((e) => e.activeCategoryIndex),
        A = (0, T.cr)({ sectionDescriptors: l, emojiListRef: n }),
        p = (0, g.p)(),
        N = (0, y.ss)(a, o, { guildId: o?.guild_id ?? c }),
        _ = s.useMemo(() => (0, b.t)(m ? (0, y.CQ)() : N, u), [N, u, m]),
        C = s.useRef(null),
        [j, x] = s.useState(!1),
        [S, O] = s.useState(!0),
        v = (0, d.bG)([eE.A], () => eE.A.isFocused()),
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
                                    isWindowFocused: v,
                                    useReducedMotion: R,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [h, p, _, A, v, R],
        ),
        P = 77 * (null != E),
        M = s.useMemo(() => {
            if (null != E)
                return function () {
                    return (0, i.jsx)(
                        ex,
                        { listItemId: eR, onClick: E, showDiscoveryDot: I, onDismissDiscovery: f },
                        "view-emoji-packs",
                    );
                };
        }, [E, I, f]),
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
        itemIdPrefix: ev,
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
var ew = n(534514),
    ek = n(672594),
    eU = n(802455),
    eG = n(982626),
    eF = n(683063),
    eJ = n(876798),
    eK = n(343032);
function eV(e) {
    let { checked: t, hasNitro: n, onClick: l, buttonRef: r } = e,
        a = n ? [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [o, c] = (0, C.kn)(a),
        [u, d] = s.useState(!1),
        E = s.useRef(void 0);
    (s.useEffect(() => () => clearTimeout(E.current), []),
        s.useEffect(() => {
            o === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP &&
                (c(e_.i.DISMISS), (E.current = setTimeout(() => d(!0), 200)));
        }, [o, c]));
    let I = u ? eC.intl.string(eC.t["Osi/uy"]) : t && n ? eC.intl.string(eC.t["5cRA/b"]) : eC.intl.string(eC.t.buV4av);
    return (0, i.jsx)(eF.u, {
        position: "top",
        title: u ? eC.intl.string(eC.t.ORK94p) : void 0,
        body: I,
        asset: (0, i.jsx)(ep.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: u,
        ariaHidden: !0,
        children: (0, i.jsx)("div", {
            ref: r,
            children: (0, i.jsx)(eJ.k, {
                icon: eK.SuperReactionIcon,
                pressed: t,
                variant: "icon-only",
                size: "sm",
                "aria-label": eC.intl.string(eC.t.buV4av),
                onClick: () => {
                    (l(), d(!1));
                },
            }),
        }),
    });
}
var eH = n(307731),
    eB = n(876468);
function eW(e) {
    return `${e}-title`;
}
function ez(e) {
    return `${e}-subtitle`;
}
let eX = function (e) {
    let {
        channel: t,
        headerLead: n,
        headerLeadId: s,
        pickerIntention: l,
        emojiListRef: r,
        onKeyDown: a,
        searchBarRef: o,
        isBurstReaction: c,
        hasNitro: u,
        onBurstReactionToggle: d,
        burstToggleRef: m,
        showAddEmojiButton: E = !0,
        showOptionsButton: I = !0,
        showSortOptions: f,
        closePopout: g,
    } = e;
    return (0, i.jsxs)("div", {
        className: eB.wx,
        children: [
            null != n
                ? (0, i.jsxs)("div", {
                      className: eB.ev,
                      children: [
                          (0, i.jsx)(ew.D, { id: eW(s), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, i.jsx)(eI.E, {
                              id: ez(s),
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: n.subtitle,
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eB.U1,
                children: [
                    (0, i.jsx)(ek.A, {
                        emojiListRef: r,
                        gridNavigatorId: eO.lq,
                        onKeyDown: a,
                        ref: o,
                        autoFocus: !0,
                        defaultSearchPlaceholder: (0, y.wT)(l, c),
                    }),
                    l === eH.EmojiIntention.REACTION
                        ? (0, i.jsx)(eV, { checked: c, hasNitro: u, onClick: d, buttonRef: m })
                        : null,
                    I ? (0, i.jsx)(eG.A, { showSortOptions: f }) : null,
                    l !== eH.EmojiIntention.NO_CUSTOM_EMOJI && E
                        ? (0, i.jsx)(eU.A, { channel: t, closePopout: g })
                        : null,
                ],
            }),
        ],
    });
};
var eZ = n(462887),
    eY = n(956396),
    e$ = n(413599),
    eq = n(71393),
    eQ = n(486020),
    e0 = n(690521),
    e1 = n(27232),
    e2 = n(825860),
    e3 = n(175841),
    e5 = n(522174),
    e4 = n(259672);
function e8(e) {
    let { emojiSubCategory: t } = e,
        n = t === eO.tm.TOP_GUILD_EMOJI;
    return (0, i.jsxs)("div", {
        className: r()(e4.qS, n ? e4.S7 : e4.lD),
        children: [
            n
                ? (0, i.jsx)(e2.FireIcon, { size: "custom", color: "currentColor", className: e4.rF })
                : (0, i.jsx)(e3.SparklesIcon, { size: "custom", color: "currentColor", className: e4.rF }),
            (0, i.jsx)(eI.E, {
                variant: "body-sm/semibold",
                color: "text-overlay-light",
                children: n ? eC.intl.string(eC.t.TR2B4T) : eC.intl.string(eC.t["1aZ4V6"]),
            }),
        ],
    });
}
let e6 = function (e) {
    let {
        className: t,
        graphicPrimary: n,
        graphicSecondary: s,
        titlePrimary: l,
        titleSecondary: a,
        isFavorite: o = !1,
        isLocked: c = !1,
        emojiSubCategory: u = eO.tm.NONE,
    } = e;
    return (0, i.jsxs)("div", {
        className: r()(e4.qV, t),
        children: [
            (0, i.jsx)("div", { className: e4.FZ, "aria-hidden": !0, children: n }),
            (0, i.jsxs)("div", {
                className: e4.tC,
                children: [
                    (0, i.jsx)(eI.E, {
                        className: e4.jn,
                        variant: "body-md/medium",
                        color: "text-default",
                        children: l,
                    }),
                    null != a &&
                        (0, i.jsx)(eI.E, {
                            className: e4.Fm,
                            variant: "body-xs/medium",
                            color: "text-muted",
                            children: a,
                        }),
                ],
            }),
            c
                ? (0, i.jsx)("div", {
                      className: e4.Gy,
                      children: (0, i.jsx)(ef.LockIcon, {
                          size: "custom",
                          color: "currentColor",
                          "aria-label": eC.intl.string(e5.default.q1D42l),
                          width: 20,
                          height: 20,
                      }),
                  })
                : null,
            o
                ? (0, i.jsx)("div", {
                      className: e4.Gy,
                      children: (0, i.jsx)(e1.StarIcon, {
                          size: "custom",
                          color: "currentColor",
                          "aria-label": eC.intl.formatToPlainString(eC.t["+fdUkf"], { names: l }),
                          width: 20,
                          height: 20,
                      }),
                  })
                : null,
            u === eO.tm.NONE
                ? null != s && (0, i.jsx)("div", { className: e4.vK, "aria-hidden": !0, children: s })
                : (0, i.jsx)(e8, { emojiSubCategory: u }, u),
        ],
    });
};
var e9 = n(658231);
function e7(e) {
    return null != e && "animated" in e;
}
let te = s.memo(function (e) {
    let t,
        { className: l, emojiGrid: r, guildId: a, pickerIntention: o, channel: c } = e,
        u = J.Om.useStore((e) => e.inspectedExpressionPosition),
        m = s.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = u;
            return r[e]?.[t];
        }, [r, u]);
    switch (m?.type) {
        case T.bm.EMOJI:
            t = m?.emoji;
            break;
        case T.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: m?.guildId, allNamesString: m?.name };
            break;
        default:
            t = null;
    }
    let E = (0, d.bG)([eq.A], () => (null !== t && t.type === M.i.GUILD ? eq.A.getGuild(t.guildId) : null), [t]),
        I = (0, d.bG)([eY.A], () => (null !== t && t.type === M.i.PACK ? eY.A.getPack(t.packId) : null), [t]),
        f = (0, d.bG)([eE.A], () => eE.A.isFocused()),
        g = (0, d.bG)([eo.Ay], () => eo.Ay.useReducedMotion, []),
        h = Z.Sf.useSetting(),
        A = (0, y.O7)(a, e7(t) ? t : null),
        p = (0, d.bG)([P.Ay], () => P.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: N } = (0, S.A)(a, o),
        _ = m?.type === T.bm.EMOJI ? m.subCategory : eO.tm.NONE;
    if (
        (s.useEffect(() => {
            let e = Date.now();
            return () => {
                Date.now() - e >= 250 &&
                    e7(t) &&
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
            if (e7(e)) {
                let t = null != e.id ? eQ.Ay.getEmojiURL({ id: e.id, animated: s && e.animated, size: 40 }) : e.url;
                return "" === t
                    ? (0, i.jsx)(eI.E, {
                          variant: "body-md/normal",
                          className: e9.J_,
                          children: "surrogates" in e ? e.surrogates : null,
                      })
                    : (0, i.jsx)("img", { alt: (0, e0.N)(e) ?? "", src: t, className: e9.Zg });
            }
            if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
            {
                let t = n(619508),
                    s = n(404828),
                    a = n(600003),
                    o = n(318121);
                return l.has(e.guildId)
                    ? (0, i.jsx)("img", { className: e9.Kk, src: (0, eZ.M)(r) ? a : o, alt: "" })
                    : (0, i.jsx)("img", { className: e9.Kk, src: (0, eZ.M)(r) ? t : s, alt: "" });
            }
        })(t, { allowAnimatedEmoji: h, sectionsExpandedFromThreeRows: p, theme: e$.A.theme }),
        j = null != E ? (0, i.jsx)(eA, { guild: E, size: 32, shouldAnimate: !g && f }) : null,
        x =
            "EXPAND_OR_COLLAPSE_EMOJI" === t.type
                ? eC.intl.string(p.has(t.guildId) ? eC.t["/K2RDH"] : eC.t.NZI2Zk)
                : (0, e0.N)(t),
        O = (function (e) {
            let { inspectedEmoji: t, guild: n, pack: s } = e,
                l = e7(t);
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
                                    className: e9.C5,
                                    "aria-label": eC.intl.string(ej.default.leUgZw),
                                }),
                                " ",
                                s.name,
                            ],
                        }),
                    })
                  : null;
        })({ inspectedEmoji: t, channel: c, guildId: a, intention: o, guild: E, pack: I });
    return (0, i.jsx)(e6, {
        className: l,
        graphicPrimary: C,
        graphicSecondary: j,
        titlePrimary: x,
        titleSecondary: O,
        isFavorite: A,
        isLocked: m?.type === T.bm.EMOJI && m.isDisabled,
        emojiSubCategory: _,
    });
});
var tt = n(607399),
    tn = n(393001),
    ti = n(123292),
    ts = n(646514),
    tl = n(765178),
    tr = n(331322),
    ta = n(537652),
    to = n(962125),
    tc = n(856459),
    tu = n(240864),
    td = n(526292),
    tm = n(89366),
    tE = n(739053),
    tI = n(82498),
    tf = n(202639),
    tg = n(414872),
    th = n(521440),
    tA = n(448645),
    tp = n(240248),
    tN = n(847374),
    t_ = n(650583),
    tC = n(628095);
let tj = s.memo(function (e) {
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
        className: r()(tC.iE, l),
        children: [
            (0, i.jsxs)(es.D, {
                onClick: c,
                onKeyDown: (e) => {
                    e.key !== t_.dh.ESCAPE && e.stopPropagation();
                },
                className: r()(tC.wx, { [tC.bG]: null != o }),
                "aria-expanded": null != o ? !o : void 0,
                "aria-label": u,
                children: [
                    null != a && (0, i.jsx)("div", { "aria-hidden": !0, className: tC.nr, children: a }),
                    (0, i.jsx)(eI.E, {
                        tag: "span",
                        variant: "body-sm/semibold",
                        color: "none",
                        lineClamp: 1,
                        className: tC.Gp,
                        children: t,
                    }),
                    null != o
                        ? (0, i.jsx)(tN.ChevronSmallDownIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: r()(tC.Cj, { [tC.Tu]: o }),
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
var ty = n(259594);
function tx(e) {
    let { items: t, totalCount: n, framed: s, className: l } = e,
        a = t.slice(0, 3);
    return 0 === a.length
        ? null
        : (0, i.jsxs)("div", {
              className: r()(ty.t$, { [ty.g$]: s }, l),
              "aria-hidden": !0,
              children: [
                  a.map((e, t) =>
                      (0, i.jsx)(
                          "div",
                          { className: r()(ty.AS, { [ty.ly]: s, [ty.FR]: t === a.length - 1 }), children: e },
                          t,
                      ),
                  ),
                  (0, i.jsx)(eI.E, {
                      variant: "body-xs/semibold",
                      color: "none",
                      className: ty.ju,
                      children: n.toLocaleString(),
                  }),
              ],
          });
}
function tS(e) {
    let { emojis: t, totalCount: n } = e,
        s = t.flatMap((e) => {
            let t =
                null != e.id ? eQ.Ay.getEmojiURL({ id: e.id, animated: !1, size: 48 }) : "" !== e.url ? e.url : void 0;
            return null == t ? [] : [(0, i.jsx)("img", { src: t, alt: "" }, e.id ?? e.uniqueName ?? e.name)];
        });
    return (0, i.jsx)(tx, { items: s, totalCount: n, framed: !0 });
}
var tO = n(559106),
    tb = n(304072),
    tv = n(736653),
    tT = n(189551),
    tR = n(594061),
    tL = n(771104),
    tP = n(612324),
    tM = n(442433),
    tD = n(379350),
    tw = n(7584),
    tk = n(147421),
    tU = n(723702),
    tG = n(126600),
    tF = n(840508);
let tJ = "EXPRESSION_PICKER_FAVORITE_EMOJI";
var tK = n(310774);
function tV(e) {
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
            columnIndex: I,
            rowIndex: f,
            size: g,
            surrogateCodePoint: h,
            allowAnimatedEmoji: A,
            inNitroLockedSection: p,
            ref: N,
            ..._
        } = e,
        C = (0, d.bG)([eq.A], () => (t.type === M.i.GUILD ? eq.A.getGuild(t.guildId) : void 0), [t]),
        j = (0, e0.N)(t);
    C?.name != null && (j = eC.intl.formatToPlainString(eC.t["nXv4/B"], { names: j, guildName: C.name }));
    let y = n ? eC.intl.formatToPlainString(eC.t["9FI9Z0"], { names: j }) : j,
        x = o ? `${y}, ${eC.intl.string(e5.default.q1D42l)}` : y,
        S = o && !p;
    return (0, i.jsx)(tO.vN, {
        children: (0, i.jsxs)("button", {
            ..._,
            className: r()(tK._X, {
                [tK.lG]: s,
                [tK.Lh]: l,
                [tK.Bx]: a,
                [tK.XC]: m,
                [tK.AC]: E,
                [tK.ek]: S,
                [tK.TV]: c,
            }),
            "data-dnd-name": u ? j : void 0,
            "data-type": V.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: N,
            children: [
                (0, i.jsx)(tD.A, {
                    "aria-label": x,
                    columnIndex: I,
                    rowIndex: f,
                    emoji: t,
                    size: g,
                    surrogateCodePoint: h,
                    allowAnimatedEmoji: A,
                    isLocked: !1,
                }),
                S
                    ? (0, i.jsx)("span", {
                          className: tK.bJ,
                          children: (0, i.jsx)(ef.LockIcon, {
                              size: "custom",
                              color: "currentColor",
                              width: 10,
                              height: 10,
                          }),
                      })
                    : null,
            ],
        }),
    });
}
function tH(e) {
    let { ref: t, ...n } = e,
        {
            isDragging: l,
            isDropTarget: r,
            connect: a,
        } = (function (e) {
            let t = (0, I.oF)(e),
                [{ isDragging: n }, i] = (0, tG.i)(
                    () => ({
                        type: tJ,
                        item: () => ({ emoji: e, favoriteKey: t }),
                        isDragging: (e) => e.getItem()?.favoriteKey === t,
                        collect: (e) => ({ isDragging: e.isDragging() }),
                    }),
                    [e, t],
                ),
                [{ isDropTarget: l }, r] = (0, tF.H)(
                    () => ({
                        accept: tJ,
                        canDrop: (e) => e.favoriteKey !== t,
                        drop: (t) => {
                            (0, I.Sx)(t.emoji, e);
                        },
                        collect: (e) => ({ isDropTarget: e.isOver() && e.canDrop() }),
                    }),
                    [e, t],
                );
            return { isDragging: n, isDropTarget: l, connect: s.useCallback((e) => i(r(e)), [i, r]) };
        })(n.emoji),
        o = (0, tP.A)(a, t ?? null);
    return (0, i.jsx)(tV, { ...n, ref: o, isReorderable: !0, isDragging: l, isDropTarget: r });
}
function tB(e) {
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
            showEmojiFavoriteTooltip: I,
            surrogateCodePoint: f,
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
        v = (0, d.bG)([eo.Ay], () => eo.Ay.useReducedMotion),
        T = (0, d.bG)([P.Ay], () => P.Ay.getDisambiguatedEmojiContext(o), [o]),
        R = s.useRef(null),
        { emoji: L, size: D, isDisabled: w, columnIndex: k, category: U } = t,
        G = S && U === eO.s.FAVORITES && !w;
    function F() {
        m.current || E.current || c(t);
    }
    let { ref: J, tabIndex: K, onFocus: V, ...H } = g(k, a) ?? {},
        B =
            O !== `${k}:${a}`
                ? (0, i.jsx)(G ? tH : tV, {
                      ref: J,
                      emoji: L,
                      isFavorite: T.isFavoriteEmojiWithoutFetchingLatest(L),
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
                              !v &&
                              N
                          ) {
                              let e = null == L.id ? tw.Ay.convertNameToSurrogate(L.name) : L.name,
                                  t = R.current.getBoundingClientRect();
                              ((t.x = y.x + (k + 1) * D), b(`${k}:${a}`), (0, tk.h)(C, e, L.id, t));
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
                          (0, tM.L3)(e, async () => {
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
                      surrogateCodePoint: f,
                      inNitroLockedSection: x,
                  })
                : null;
    return (0, s.createElement)(
        "li",
        { ...H, key: l, ref: R },
        I
            ? (0, i.jsx)(ei.m, {
                  text: eC.intl.formatToPlainString(eC.t.glqNsf, { key: (0, tU.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: B,
              })
            : B,
    );
}
let tW = (e) => {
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
            rowIndex: I,
            allowAnimatedEmoji: f,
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
        v = n(258901),
        R = n(135974),
        L = n(8013),
        P = (0, tv.Ay)(),
        D = J.Om.getState(),
        [w, k] = s.useState(D.inspectedExpressionPosition),
        [U, F] = (0, tb.A)(null, 300),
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
            tR.bW.loadIfNecessary();
        }, []));
    let V = l === eO.as.LARGE,
        H = l === eO.as.MEDIUM;
    function B(e, t) {
        return null != w.source && w.rowIndex === e && w.columnIndex === t;
    }
    function W(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case T.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: l } = e,
                    c = B(n, l),
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, eZ.M)(P)
                                ? v
                                : L
                            : (0, eZ.M)(P)
                              ? y
                              : x
                        : c
                          ? (0, eZ.M)(P)
                              ? b
                              : R
                          : (0, eZ.M)(P)
                            ? S
                            : O,
                    f = eC.intl.string(e.sectionCollapsedToThreeRows ? eC.t.NZI2Zk : eC.t["/K2RDH"]);
                return (function () {
                    let {
                            onMouseEnter: n,
                            onMouseLeave: l,
                            handleSelect: a,
                            icon: c,
                            ariaLabel: d,
                            shouldShowRoundHighlight: f,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { visibleRowIndex: g, columnIndex: h } = e,
                        { ref: A, tabIndex: p, onFocus: N, ..._ } = u(h, I) ?? {},
                        C = B(g, h);
                    function j() {
                        m.current || E.current || o(e);
                    }
                    return (0, s.createElement)(
                        "li",
                        { ..._, key: t },
                        (0, i.jsx)(tO.vN, {
                            children: (0, i.jsx)("button", {
                                "aria-label": d,
                                ref: A,
                                className: r()(tK._X, { [tK.lG]: V, [tK.Lh]: H, [tK.Bx]: C && !f, [tK.TV]: U === t }),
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
                        e.type !== T.bm.EXPAND_OR_COLLAPSE_EMOJIS ||
                            (t.stopPropagation(),
                            m.current ||
                                E.current ||
                                (a(e, { isFinalSelection: !0, toggleFavorite: !1 }),
                                (0, tT.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                q.default.track(eS.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, i.jsx)("img", { className: tK.Kk, src: d, alt: "" }),
                    ariaLabel: f,
                    shouldShowRoundHighlight: !0,
                });
            }
            case T.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: s } = e,
                    l = B(s, n);
                return (0, i.jsx)(
                    tB,
                    {
                        rowIndex: I,
                        descriptor: e,
                        emojiItemKey: t,
                        isInspected: l,
                        isScrolling: m,
                        isUsingKeyboardNavigation: E,
                        surrogateCodePoint: c,
                        allowAnimatedEmoji: f,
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
            ...d(I),
            className: r()(tK.ND, { [tK.HO]: V, [tK.X$]: H }),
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
              className: tK.Ng,
              children: [
                  (0, i.jsx)("div", { className: r()(tK.V6, { [tK.$3]: 0 === X.length }), children: z(X) }),
                  (0, i.jsxs)("div", {
                      className: tK.bc,
                      children: [
                          (0, i.jsx)("div", {
                              className: r()(tK.eE, { [tK.eM]: 1 === Z.length, [tK.Wk]: X.length > 0 }),
                              children: z(Z),
                          }),
                          (0, i.jsxs)("div", {
                              className: r()(tK.lD, { [tK.EI]: V, [tK.qU]: H, [tK.Wk]: X.length > 0 }),
                              children: [
                                  (0, i.jsx)(tL.A, { foreground: tK.rI }),
                                  (0, i.jsx)(eI.E, {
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
var tz = n(627167),
    tX = n(682901),
    tZ = n(315584);
let tY = 0;
function t$() {
    0 !== tY && (window.cancelAnimationFrame(tY), (tY = 0));
}
let tq = tc.D + (0, tp.xI)(ts.A.space.PX_10),
    tQ = tq + 8,
    t0 = s.memo(function (e) {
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
                showEmojiPacksDiscovery: I,
                onDismissEmojiPacksDiscovery: f,
                setUpsellConfigs: h,
                sectionDescriptors: A,
                rowCountBySection: N,
                collapsedSections: C,
                setCollapsedSections: j,
                getEmojiItemProps: x,
                getEmojiRowProps: S,
                rowCount: O,
                isUsingKeyboardNavigation: b,
                channelGuildId: v,
                messageId: R,
                isBurstReaction: L,
                canReorderFavorites: P,
            } = e,
            M = (0, D.H)("emoji_picker_list"),
            w = (0, K.RQ)((e) => e.searchQuery),
            k = "" !== w,
            U = I && null != E,
            G = 0;
        U && (G = k ? tQ : tq);
        let F = s.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), f(e));
                },
                [o, f],
            ),
            B = s.useCallback(
                () =>
                    U && null != E
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(tZ.cn, { [tZ.tY]: k }),
                                  onKeyDown: (e) => {
                                      e.key !== t_.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(tc.A, { onViewEmojiPacks: E, onDismiss: F }),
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
                sectionFooterHeight: eg,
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
                        getEmojiItemProps: I,
                        getEmojiRowProps: f,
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
                    b = s.useMemo(() => ("" !== n ? tn.A.convert.toCodePoint(n) : ""), [n]),
                    v = s.useCallback(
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
                            i = e.type === T.bm.EMOJI ? (0, e0.N)(e.emoji) : e.name;
                        (t$(),
                            (tY = window.requestAnimationFrame(() => {
                                (J.Om.setInspectedExpressionPosition(t, n, V.t.MOUSE_EVENT),
                                    J.Om.setSearchPlaceholder(i),
                                    (tY = 0));
                            })));
                    }, []),
                    M = (0, d.bG)([W.HP], () => W.HP.hasHotspot(W._2.FAVORITE_EMOJI_TOOLTIP), []),
                    D = s.useMemo(
                        () =>
                            et().memoize((e, t) => {
                                let n = l[e],
                                    s = m[t.sectionIndex];
                                return (0, i.jsx)(
                                    tW,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: a,
                                        surrogateCodePoint: b,
                                        onInspect: P,
                                        onSelect: o,
                                        getEmojiItemProps: I,
                                        getEmojiRowProps: f,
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
                        [l, m, a, b, P, o, I, f, h, A, p, M, N, _, C, j, x],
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
                                                        className: tZ.I4,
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
                                    I =
                                        E && null != n.previewEmojis
                                            ? (0, i.jsx)(tS, { emojis: n.previewEmojis, totalCount: n.count })
                                            : null,
                                    f =
                                        a === eO.s.PACK
                                            ? (0, i.jsx)(ti.Q, {
                                                  text: eC.intl.string(ej.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eC.intl.string(ej.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== t_.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    tj,
                                    {
                                        className: tZ.wx,
                                        icon: u,
                                        isCollapsed: E,
                                        collapsedPreview: I,
                                        onClick: () => L(o, s),
                                        trailing: f,
                                        children: d,
                                    },
                                    o,
                                );
                            }),
                        [m, t, L, c],
                    ),
                    k = (0, td.k0)(),
                    U = s.useCallback(
                        (e, n) => {
                            let s = m[e],
                                l = R(e),
                                a = v(e),
                                o = 0 === e ? s.isNitroLocked : R(e - 1),
                                c = s.type === eO.s.PACK && 0 === s.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    className: r()(tZ.Wy, {
                                        [tZ.YD]: e === m.length - 1,
                                        [tZ.jl]: t.has(s.sectionId) || c,
                                        [tZ.cW]: s.isNitroLocked,
                                        [tZ.qI]: o,
                                        [tZ.s6]: a,
                                        [tZ.T5]: l || a,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, R, v],
                    ),
                    G = s.useCallback(
                        (e) =>
                            R(e)
                                ? k
                                    ? (0, i.jsx)(tg.a, {})
                                    : (0, i.jsx)(
                                          "div",
                                          {
                                              className: tZ.X7,
                                              children: (0, i.jsx)("div", {
                                                  className: tZ.GG,
                                                  children: (0, i.jsx)(ef.LockIcon, {
                                                      size: "xs",
                                                      color: "currentColor",
                                                  }),
                                              }),
                                          },
                                          "nitro-start-divider",
                                      )
                                : v(e)
                                  ? (0, i.jsx)("div", { className: tZ.pQ }, "nitro-end-divider")
                                  : null,
                        [R, v, k],
                    ),
                    F = s.useCallback((e) => (R(e) ? 41 : 33 * !!v(e)), [R, v]);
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
                channelGuildId: v,
                messageId: R,
                isBurstReaction: L,
                canReorderFavorites: P,
                emojiListRef: o,
                hasListHeader: U,
            }),
            eh = (0, H.Fk)({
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
        let eN = s.useCallback(
                (e) => {
                    (eh(e),
                        t1({
                            emojiListRef: o,
                            sectionDescriptors: A,
                            scrollTop: e,
                            searchQuery: w,
                            setShowUpsell: er,
                        }));
                },
                [eh, o, A, w, er],
            ),
            e_ = A.length > 0;
        (s.useEffect(() => {
            el &&
                (q.default.track(eS.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tX.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: ei,
                    location_stack: es,
                }),
                (0, tE.sq)(eS.U7l.PREMIUM_UPSELL_VIEWED, es, () => (0, tI.uq)(tX.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [ei, es, el]),
            s.useEffect(() => {
                "" !== w && er(!1);
            }, [w]));
        let ey = s.useRef(null);
        s.useEffect(
            () => (
                clearTimeout(ey.current),
                (ey.current = setTimeout(() => {
                    (e_
                        ? tl.O.announce(eC.intl.string(eC.t.uZ4F2O), "polite")
                        : tl.O.announce(eC.intl.string(eC.t.IxxiKF), "assertive"),
                        (ey.current = null));
                }, 200)),
                () => {
                    clearTimeout(ey.current);
                }
            ),
            [e_, w],
        );
        let ex = (0, i.jsx)(eI.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eC.intl.string(eC.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: tZ.AD,
            children: [
                e_
                    ? (0, i.jsx)(to.A, {
                          role: "none presentation",
                          className: tZ.p_,
                          listPadding: ea,
                          renderListHeader: U ? B : void 0,
                          listHeaderHeight: U ? G : void 0,
                          onScroll: eN,
                          renderRow: eo,
                          renderSection: ec,
                          renderSectionHeader: ed,
                          renderSectionFooter: em,
                          rowCount: O,
                          rowCountBySection: N,
                          rowHeight: c + 8 + 2,
                          sectionHeaderHeight: eE,
                          sectionFooterHeight: eg,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : U
                      ? (0, i.jsxs)(tr.B, {
                            className: tZ.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [B(), (0, i.jsx)(ta.A, { message: ex, className: tZ.XE })],
                        })
                      : (0, i.jsx)(ta.A, { message: ex, className: tZ.BZ }),
                en || tt.Fr
                    ? null
                    : (0, i.jsx)(tf.d, {
                          className: tZ.Kv,
                          showUpsell: el,
                          text:
                              ((t = (0, tA.Dd)(tX.PremiumTypes.TIER_2)),
                              eC.intl.format(eC.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      h({ type: T.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, tm.qD)()), (0, tA.LE)(n, tX.pe.TIER_2) ?? eC.intl.string(eC.t.BmJkbd)),
                          buttonAnalyticsObject: { section: eS.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, i.jsx)(th.l, {
                              size: "sm",
                              className: tZ.ij,
                              location: p.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    t1 = et().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: s, setShowUpsell: l } = e;
            l(
                (0, tu.s)({ listRef: t, searchQuery: s, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var t2 = n(580055);
let t3 = eO.as.MEDIUM,
    t5 = {},
    t4 = new Set([eO.s.GUILD, eO.s.PACK, eO.s.UNICODE, eO.s.FAVORITES, eO.s.RECENT]);
function t8(e) {
    return e.stopPropagation();
}
function t6() {
    t$();
    let { inspectedExpressionPosition: e } = J.Om.getState();
    null != e.source &&
        (J.Om.setInspectedExpressionPosition(e.columnIndex, e.rowIndex), J.Om.setSearchPlaceholder(null));
}
function t9(e) {
    (0, u.vq)(e.target, Element) && null == e.target.closest('[role="row"]') && t6();
}
function t7(e, t) {
    J.Om.setInspectedExpressionPosition(e, t, V.t.GRID_NAVIGATOR_EVENT);
}
let ne = o()(y.bo, 200),
    nt = o()(y.Wi, 200),
    nn = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    ni = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    ns = [],
    nl = s.memo(function (e) {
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
                analyticsOverride: el = nn,
                messageId: er,
                showAddEmojiButton: ea,
                showOptionsButton: eo,
                showOnlyUnicode: ec = !1,
                headerLead: eu,
                ref: ed,
                isViewingEmojiPacks: em,
                onViewEmojiPacksChange: eE,
            } = e,
            [eI, ef] = s.useState(null),
            eg = s.useRef(""),
            eh = (0, K.RQ)((e) => e.searchQuery),
            eA = s.useRef(null),
            ep = s.useRef(null),
            eN = s.useRef(null),
            eC = (0, D.H)("emoji_picker") && !ec && (0, b.z)(l);
        s.useEffect(() => {
            eC && (0, w.Fp)();
        }, [eC]);
        let [ej, ey] = s.useState(!1),
            ex = eC && (em ?? ej),
            eb = eE ?? ey,
            ev = s.useCallback(() => eb(!0), [eb]),
            [eT, eR] = (0, C.kn)(eC && !ex ? ni : ns),
            eL = eT === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eP = s.useCallback(
                (e) => {
                    (e === e_.i.USER_DISMISS && eN.current?.focus(), eR(e));
                },
                [eR],
            ),
            eM = s.useCallback((e) => {
                (eN.current?.focus(), (0, w.M5)(e));
            }, []),
            ew = (0, U.A)(eC),
            ek = (0, d.bG)([Y.A], () => (null == a && null != en ? Y.A.getDefaultChannel(en) : null), [a, en]),
            eU = a ?? ek,
            eG = eU?.getGuildId() ?? en ?? null,
            [eF, eJ] = s.useState(!1),
            eK = s.useRef(null),
            eV = $.default.getCurrentUser(),
            eZ = (0, Q.ki)(eV),
            eY = eF && eZ,
            { location: e$ } = (0, g.p)(),
            { page: eq, section: eQ, object: e0, openPopoutType: e1, popoutLocation: e2 } = el,
            e3 = s.useMemo(() => ({ ...e$, section: eQ ?? eS.JJy.EMOJI_PICKER_POPOUT }), [e$, eQ]),
            { analyticsLocations: e5 } = (0, _.Ay)(p.A.EMOJI_PICKER),
            e4 = (0, t2.M)(l, eG, ec),
            e8 = (0, d.bG)([X.Ay], () => X.Ay.emojiPickerSortOrder),
            e6 = e4 ? e8 : tz.N.DEFAULT,
            e9 = e6 === tz.N.FREQUENT || e6 === tz.N.RECENT,
            e7 = (0, d.bG)([P.Ay], () =>
                e9
                    ? l === eH.EmojiIntention.REACTION
                        ? P.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : P.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : t5,
            ),
            tt = s.useCallback((e, t) => (t4.has(t.type) ? (0, t2.A)(e, e6, e7) : e), [e6, e7]),
            { diversitySurrogate: tn } = (0, d.cf)([P.Ay], () => ({ diversitySurrogate: P.Ay.diversitySurrogate })),
            ti = (0, y.sL)(eh, eU, l, ec),
            ts = null == ti ? 0 : ti.locked.length + ti.unlocked.length,
            tl = Z.iM.useSetting(),
            tr = s.useMemo(() => new Set(tl), [tl]),
            ta = s.useCallback((e) => {
                Z.iM.updateSetting(Array.from(e));
            }, []),
            to = (0, H.oV)({
                gridWrapperRef: eA,
                containerWidth: et,
                showingEmptyState: ex,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: tc,
                sectionDescriptors: tu,
                emojiGrid: td,
                columnCounts: tm,
            } = (0, T.wu)({
                gridWidth: to,
                fallbackGuildId: eG,
                channel: eU,
                pickerIntention: l,
                emojiSearchResults: ti,
                collapsedSections: tr,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: t3,
                pinnedPacks: ew,
                showOnlyUnicode: ec,
                sortSectionEmojis: e6 === tz.N.DEFAULT ? void 0 : tt,
            }),
            { newlyAddedEmojis: tE } = (0, S.A)(eG, l);
        (0, x.y)({ intention: l, isBurstReaction: eF, analyticsObject: e0 });
        let tI = s.useCallback(() => {
            let e = tE.length > 0 ? tE[0].id : null;
            ((0, F.uV)(eG, e), (0, x.A)({ intention: l, isBurstReaction: eF, analyticsObject: e0 }));
        }, [tE, eG, l, eF, e0]);
        s.useImperativeHandle(ed, () => ({ onPickerOpen: tI }), [tI]);
        let tf = s.useCallback(() => {
                (o(),
                    ei?.(),
                    (0, z.A)({
                        subscriptionTier: tX.pe.TIER_2,
                        analyticsLocations: [...e5, p.A.EMOJI_PACKS],
                        analyticsObject: { ...e3, object: eS.ZSU.EMOJI },
                    }));
            }, [e3, e5, o, ei]),
            tg = (0, T.Mq)({
                pickerIntention: l,
                selectedChannel: eU,
                fallbackGuildId: eG,
                closePopout: o,
                onSelectEmoji: ee,
                setUpsellConfigs: (e) => {
                    e?.type === T.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === M.i.PACK ? tf() : ef(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eh
                        ? (0, y.Wf)({
                              emoji: e.emoji,
                              location: { ...e3, object: eS.ZSU.EMOJI },
                              searchQuery: eh,
                              isLocked: null != t,
                              intention: l,
                              messageId: er,
                          })
                        : (0, y._7)({
                              emoji: e.emoji,
                              location: { ...e3, object: e0 ?? eS.ZSU.EMOJI, ...(null != eq && { page: eq }) },
                              pickerIntention: l,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === eO.tm.NEWLY_ADDED_EMOJI && G.A.isNewerThanLastSeen(eG, e.emoji.id),
                              isBurstReaction: eF,
                              messageId: er,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, y.C5)({ emoji: e.emoji, location: { ...e3, object: eS.ZSU.EMOJI } });
                },
            }),
            th = s.useCallback(() => {
                (o(), ei?.());
            }, [o, ei]),
            {
                getItemProps: tA,
                getRowProps: tp,
                gridContainerProps: tN,
                handleGridContainerKeyDown: t_,
                isUsingKeyboardNavigation: tC,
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
                    f = s.useCallback(
                        (e, i) => {
                            if (e.type === T.bm.EMOJI) {
                                if (e.emoji.type === M.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (E.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, I.Sw)(e.emoji)
                                        : ((0, y.C5)({ emoji: e.emoji, location: { ...t, object: eS.ZSU.EMOJI } }),
                                          (0, I.V4)(e.emoji)));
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
                        onGridNavigatorItemSelect: f,
                        onGridNavigatorPositionChange: t7,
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
                analyticsLocation: e3,
                columnCounts: tm,
                onSelectEmoji: ee,
                onSelectPackEmoji: tg,
                emojiGrid: td,
                emojiList: ep,
                channelGuildId: eG,
                isBurstReaction: eY,
            });
        (((e, t) => {
            let [n, i] = s.useState(null);
            (s.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                s.useEffect(() => {
                    i(J.Om.getState().activeCategoryIndex);
                }, [e]));
        })(et, ep),
            s.useLayoutEffect(() => {
                eN.current?.focus();
            }, [et, eN]),
            (t = s.useRef(ex)),
            s.useEffect(() => {
                (t.current && !ex && eN.current?.focus(), (t.current = ex));
            }, [ex, eN]),
            s.useEffect(() => {
                es || (0, K.Ri)("");
            }, [es]),
            s.useEffect(
                () => (
                    q.default.track(eS.HAw.OPEN_POPOUT, {
                        type: e1 ?? "Emoji Picker",
                        guild_id: eG,
                        location: e2,
                        ...(0, N.dI)(eU),
                    }),
                    () => {
                        (ne.cancel(), nt.cancel());
                    }
                ),
                [e1, eG, e2, eU],
            ),
            (0, h.Ay)(() => ((0, y.V$)({ intention: l, location: e3 }), (eg.current = eh), J.Om.resetStoreState)),
            s.useEffect(() => () => (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP), []),
            s.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = J.Om.getState().inspectedExpressionPosition;
                td[t]?.[e] == null && 0 !== e && J.Om.setInspectedExpressionPosition(0, 0);
            }, [td]),
            s.useEffect(() => {
                if (("" === eg.current && "" !== eh && (0, y.EG)(e3, l), "" !== eh && eg.current !== eh)) {
                    let e = J.Om.getAnalyticsId();
                    0 === ts
                        ? ne({ location: e3, searchQuery: eh, intention: l, loadId: e })
                        : nt({
                              totalResults: ts,
                              numEmojiLocked: ti?.locked.length ?? 0,
                              location: e3,
                              searchQuery: eh,
                              intention: l,
                              loadId: e,
                          });
                }
                eg.current = eh;
            }, [eh, e3, ts, ti, l]));
        let tj = u ? "div" : E.l,
            ty = s.useId(),
            tx = null != eu && !u;
        function tS(e, t) {
            tg(e, { ...t, isBurst: eY });
        }
        eI?.type === T.a2.PREMIUM
            ? (n = (0, i.jsx)(L.default, {
                  onUpsellClicked: th,
                  emojiDescriptor: eI.emojiDescriptor,
                  pickerIntention: l,
                  analyticsLocation: e3,
                  onClose: () => ef(null),
                  channel: eU,
              }))
            : eI?.type === T.a2.ROLE_SUBSCRIPTION &&
              (n = (0, i.jsx)(B.A, { onClose: () => ef(null), guildId: eI.guildId, emojiId: eI.emojiId }));
        let tO = (0, A.A)((e, t, n) => {
                tS(
                    {
                        type: T.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: t3,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eO.s.PACK,
                        subCategory: eO.tm.NONE,
                    },
                    n,
                );
            }),
            tb = (0, i.jsx)(eX, {
                channel: eU,
                headerLead: eu,
                headerLeadId: ty,
                pickerIntention: l,
                emojiListRef: ep,
                onKeyDown: (e) => t_?.(e),
                searchBarRef: eN,
                isBurstReaction: eF,
                hasNitro: eZ,
                onBurstReactionToggle: function () {
                    (eJ(!eF), eN.current?.focus());
                },
                burstToggleRef: eK,
                showAddEmojiButton: ea,
                showOptionsButton: eo,
                showSortOptions: e4,
                closePopout: o,
            }),
            tv = [];
        P.Ay.hasFavoriteEmojis(eG) || tv.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tT = (0, i.jsxs)(s.Fragment, {
                children: [
                    u ? tb : null,
                    (0, i.jsxs)("div", {
                        className: eB.uK,
                        ref: eA,
                        children: [
                            (0, i.jsxs)("div", {
                                children: [
                                    (0, i.jsx)(R.A, { channel: eU, closePopout: o }),
                                    (0, i.jsx)(j.Ay, {
                                        contentTypes: tv,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, i.jsx)(v.A, { markAsDismissed: () => n(e_.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, i.jsx)("div", {
                                className: eB.Iy,
                                id: eO.lq,
                                ...tN,
                                children:
                                    null != to
                                        ? (0, i.jsx)(t0, {
                                              collapsedSections: tr,
                                              diversitySurrogate: tn,
                                              emojiGrid: td,
                                              emojiListRef: ep,
                                              emojiSize: t3,
                                              getEmojiItemProps: tA,
                                              getEmojiRowProps: tp,
                                              gridWidth: to,
                                              isUsingKeyboardNavigation: tC,
                                              onEmojiSelect: tS,
                                              onRemovePack: eM,
                                              onViewEmojiPacks: eC ? ev : void 0,
                                              showEmojiPacksDiscovery: eL,
                                              onDismissEmojiPacksDiscovery: eP,
                                              setUpsellConfigs: ef,
                                              rowCount: td.length,
                                              rowCountBySection: tc,
                                              sectionDescriptors: tu,
                                              setCollapsedSections: ta,
                                              channelGuildId: eG,
                                              messageId: er,
                                              isBurstReaction: eY,
                                              canReorderFavorites: e6 === tz.N.DEFAULT,
                                          })
                                        : null,
                            }),
                        ],
                    }),
                    (0, i.jsx)(te, { emojiGrid: td, className: eB.qV, guildId: eG, pickerIntention: l, channel: eU }),
                    n,
                    l === eH.EmojiIntention.REACTION
                        ? (0, i.jsx)(O.A, { targetElementRef: eK, shouldShow: eF && !eZ, onDismiss: () => eJ(!1) })
                        : null,
                ],
            }),
            tR = (0, i.jsx)(f.A, {
                ...e3,
                children: (0, i.jsxs)(tj, {
                    id: eO.Do,
                    "aria-labelledby": u && !ex ? eO.k1 : tx ? eW(ty) : void 0,
                    "aria-describedby": tx ? ez(ty) : void 0,
                    role: u && !ex ? "tabpanel" : void 0,
                    className: r()(eB.iE, { [eB.r6]: u, [eB.T2]: null != eu, [eB.cB]: eY }),
                    children: [
                        u || ex ? null : tb,
                        (0, i.jsx)("div", {
                            className: r()(eB.Fb, { [eB.eW]: ex && !u }),
                            onScroll: t8,
                            onMouseLeave: t6,
                            onMouseMove: t9,
                            children: ex ? (0, i.jsx)(k.A, { onBack: () => eb?.(!1), onSelectEmoji: tO }) : tT,
                        }),
                        ex
                            ? null
                            : (0, i.jsx)(eD, {
                                  className: eB.jv,
                                  emojiListRef: ep,
                                  sectionDescriptors: tu,
                                  intention: l,
                                  channel: eU,
                                  fallbackGuildId: eG,
                                  pinnedPacks: ew,
                                  showOnlyUnicode: ec,
                                  onViewEmojiPacks: eC ? ev : void 0,
                                  showEmojiPacksDiscovery: eL,
                                  onDismissEmojiPacksDiscovery: eR,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(_.f5, { value: e5, children: tR });
    });
