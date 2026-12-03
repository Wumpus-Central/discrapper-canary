(n.d(t, { A: () => t6 }), n(321073));
var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(649852),
    o = n.n(a),
    c = n(788413),
    u = n(855986),
    d = n(554146),
    m = n(305866),
    E = n(554375),
    f = n(820284),
    I = n(212245),
    g = n(964486),
    h = n(765548),
    A = n(793574),
    p = n(149468),
    N = n(688810),
    _ = n(263775),
    C = n(379848),
    j = n(822123),
    y = n(141862),
    x = n(316884),
    S = n(370968),
    O = n(200589),
    b = n(624751),
    v = n(484333),
    T = n(178898),
    R = n(148361),
    L = n(121681),
    P = n(770335),
    M = n(490035),
    D = n(156880),
    w = n(429573),
    k = n(807300),
    U = n(598770),
    G = n(451731),
    F = n(850992),
    J = n(151271),
    K = n(60587),
    V = n(887695),
    H = n(564068),
    B = n(450510),
    W = n(778705),
    z = n(964404),
    X = n(253932),
    Z = n(808728),
    Y = n(287809),
    $ = n(129230),
    q = n(474090),
    Q = n(126136),
    ee = n(773506),
    et = n(435558),
    en = n.n(et),
    ei = n(837381),
    es = n(460905),
    el = n(565645),
    er = n(775602),
    ea = n(535622),
    eo = n(318845),
    ec = n(531685),
    eu = n(400041),
    ed = n(950979),
    em = n(866665),
    eE = n(939249),
    ef = n(403581),
    eI = n(329921),
    eg = n(49999),
    eh = n(792996),
    eA = n(997758),
    ep = n(468785),
    eN = n(352412);
function e_(e) {
    let { onClick: t, listItemId: n, isSelected: l = !1, showDiscoveryDot: a, onDismissDiscovery: o } = e,
        c = eh.intl.string(eA.default["3D0GLv"]),
        u = (0, ei.rm)(n);
    return (0, i.jsxs)(s.Fragment, {
        children: [
            (0, i.jsx)(em.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, i.jsxs)("div", {
                    className: eN.HE,
                    children: [
                        (0, i.jsx)(eE.D, {
                            ...u,
                            "aria-label": a ? `${c}, ${eh.intl.string(eh.t.y2b7CA)}` : c,
                            "aria-current": l ? "true" : void 0,
                            className: r()(ep.Vs, ep._V, { [ep.z]: l }),
                            onClick: function () {
                                (a && o(eg.i.TAKE_ACTION), t());
                            },
                            children: (0, i.jsx)(ef.NitroWheelIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: "currentColor",
                                className: ep.Yl,
                            }),
                        }),
                        a ? (0, i.jsx)(eI.N, { className: eN.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: ep.me }),
        ],
    });
}
var eC = n(652215),
    ej = n(732139),
    ey = n(698279);
let ex = "expression-guild-",
    { itemIdForIndex: eS } = (0, eo.J)(ex),
    eO = `${ex}view-emoji-packs`;
function eb(e) {
    let {
            activeIndex: t,
            categoryIndex: n,
            analyticsContext: l,
            categories: r,
            category: a,
            handleCategorySelect: o,
            isWindowFocused: c,
            useReducedMotion: u,
            isViewingEmojiPacks: d,
        } = e,
        m = (0, ei.rm)(eS(n)),
        E = !d && t === n,
        f = !u && c,
        I = a.type === ej.s.GUILD ? a.guild : null,
        g = a.type === ej.s.PACK ? a.pack : null,
        h = a.type === ej.s.GUILD || a.type === ej.s.PACK ? null : a.id,
        A = r[n + 1],
        p = r[n - 1],
        N = null != g && null != p && p.type !== ej.s.PACK,
        _ = null != g && A?.type !== ej.s.PACK,
        C = null != A && null != I && A.type !== ej.s.GUILD;
    return (0, i.jsxs)(s.Fragment, {
        children: [
            N ? (0, i.jsx)(ed.iQ, {}) : null,
            (0, i.jsxs)(ed.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case ej.s.GUILD:
                            return e.guild.name;
                        case ej.s.PACK:
                            return e.pack.name;
                        case ej.s.UNICODE:
                            return (0, j.Nu)(e.id);
                        default:
                            return e.name;
                    }
                })(a),
                isSelected: E,
                isGlyph: null != h,
                listItemProps: m,
                onClick: () => {
                    (null != I &&
                        $.default.track(eC.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                            location: l?.location,
                            tab: ey.kx.EMOJI,
                            guild_id: I.id,
                        }),
                        o(n));
                },
                children: [
                    null != I
                        ? (0, i.jsx)(eu.A, {
                              guild: I,
                              isSelected: E,
                              shouldAnimate: f,
                              isLocked: a.type === ej.s.GUILD && a.isNitroLocked,
                          })
                        : null,
                    null != g
                        ? (0, i.jsx)(el.A, {
                              alt: "",
                              animated: !u,
                              shouldAnimate: f,
                              className: eN.ty,
                              emojiId: g.representativeEmojiId,
                          })
                        : null,
                    null != h
                        ? (0, i.jsx)(ea.A, {
                              categoryId: h,
                              className: ed.FB.categoryIcon,
                              height: 20,
                              width: 20,
                              size: "custom",
                          })
                        : null,
                ],
            }),
            C || _ ? (0, i.jsx)(ed.iQ, {}) : null,
        ],
    });
}
let ev = (e) => {
    let {
            className: t,
            emojiListRef: n,
            sectionDescriptors: l,
            intention: a,
            channel: o,
            fallbackGuildId: c,
            pinnedPacks: d,
            showOnlyUnicode: m = !1,
            onViewEmojiPacks: E,
            onLeaveEmojiPacks: f,
            isViewingEmojiPacks: g = !1,
            showEmojiPacksDiscovery: h,
            onDismissEmojiPacksDiscovery: A,
        } = e,
        p = F.Om.useStore((e) => e.activeCategoryIndex),
        N = (0, v.cr)({ sectionDescriptors: l, emojiListRef: n }),
        _ = s.useCallback(
            (e) => {
                (f?.(), N(e));
            },
            [f, N],
        ),
        C = (0, I.p)(),
        y = (0, j.ss)(a, o, { guildId: o?.guild_id ?? c }),
        x = s.useMemo(() => (0, O.t)(m ? (0, j.CQ)() : y, d), [y, d, m]),
        S = s.useRef(null),
        b = (0, u.bG)([ec.A], () => ec.A.isFocused()),
        T = (0, u.bG)([er.Ay], () => er.Ay.useReducedMotion, []),
        R = s.useMemo(
            () =>
                en().memoize(
                    (e, t) => {
                        let n = x[t];
                        if (null != n)
                            return (0, i.jsx)(
                                eb,
                                {
                                    activeIndex: p,
                                    analyticsContext: C,
                                    categories: x,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: _,
                                    isWindowFocused: b,
                                    useReducedMotion: T,
                                    isViewingEmojiPacks: g,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [p, C, x, _, b, T, g],
        ),
        L = 77 * (null != E),
        P = s.useMemo(() => {
            if (null != E)
                return function () {
                    return (0, i.jsx)(
                        e_,
                        { listItemId: eO, onClick: E, isSelected: g, showDiscoveryDot: h, onDismissDiscovery: A },
                        "view-emoji-packs",
                    );
                };
        }, [E, g, h, A]),
        M = s.useCallback(
            (e, t) => {
                let n = x[t],
                    i = x[t - 1],
                    s = x[t + 1];
                return n.type === ej.s.PACK
                    ? 52 + 25 * (Number(null != i && i.type !== ej.s.PACK) + Number(s?.type !== ej.s.PACK))
                    : n.type === ej.s.GUILD && null != s && s.type !== ej.s.GUILD
                      ? 77
                      : 52;
            },
            [x],
        ),
        {
            nonUnicodeCategoryCount: D,
            firstUnicodeCategoryOffsetTop: w,
            rowCountBySection: k,
        } = s.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                i = 0;
            x.forEach((s) => {
                s.type === ej.s.GUILD || s.type === ej.s.PACK
                    ? ((t += 1), (n += 1))
                    : s.type === ej.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let s = x.some((e) => e.type === ej.s.PACK) ? (x[0]?.type === ej.s.PACK ? 1 : 2) : 0,
                l = L + 52 * t + 25 + 25 * s;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: l, rowCountBySection: [e, n, i] };
        }, [x, L]),
        U = s.useCallback(() => S.current?.getSectionDescriptors()[2]?.offset.top ?? w, [w]),
        G = s.useCallback(
            (e) => {
                let t = x[e],
                    n = x[e + 1];
                return t?.type === ej.s.GUILD && null != n && n.type !== ej.s.GUILD;
            },
            [x],
        ),
        {
            railClassName: J,
            isShowingShortcut: K,
            updateScrollState: V,
            getScrollOffsetForIndex: H,
        } = (0, ed.gc)({
            categoryListRef: S,
            categoryCount: x.length,
            hasShortcut: D >= 7,
            getShortcutTop: U,
            hasSeparatorAt: G,
        }),
        B = s.useCallback(
            (e) => {
                (f?.(), e(D), S.current?.scrollTo(U()));
            },
            [U, D, f],
        ),
        W = s.useMemo(
            () =>
                function (e, t) {
                    return (0, i.jsx)(s.Fragment, { children: t }, e);
                },
            [],
        );
    return (0, i.jsx)(eo.A, {
        categoryListRef: S,
        expressionsListRef: n,
        className: r()(t, J),
        store: F.Om,
        categories: x,
        listPadding: ed.yq,
        onScroll: V,
        renderCategoryListItem: R,
        renderSection: W,
        rowCount: x.length,
        categoryHeight: M,
        getScrollOffsetForIndex: H,
        rowCountBySection: k,
        navId: "emoji-picker-categories",
        itemIdPrefix: ex,
        renderListHeader: P,
        listHeaderHeight: L,
        children: (e) =>
            K
                ? (0, i.jsx)(ed.V$, { icon: es.ReactionIcon, label: eh.intl.string(eh.t.dT0ctw), onClick: () => B(e) })
                : null,
    });
};
var eT = n(534514),
    eR = n(834730),
    eL = n(672594),
    eP = n(728655),
    eM = n(802455),
    eD = n(683063),
    ew = n(876798),
    ek = n(343032);
function eU(e) {
    let { checked: t, hasNitro: n, onClick: l, buttonRef: r } = e,
        a = n ? [d.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [o, c] = (0, _.kn)(a),
        [u, m] = s.useState(!1),
        E = s.useRef(void 0);
    (s.useEffect(() => () => clearTimeout(E.current), []),
        s.useEffect(() => {
            o === d.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP &&
                (c(eg.i.DISMISS), (E.current = setTimeout(() => m(!0), 200)));
        }, [o, c]));
    let f = u ? eh.intl.string(eh.t["Osi/uy"]) : t && n ? eh.intl.string(eh.t["5cRA/b"]) : eh.intl.string(eh.t.buV4av);
    return (0, i.jsx)(eD.u, {
        position: "top",
        title: u ? eh.intl.string(eh.t.ORK94p) : void 0,
        body: f,
        asset: (0, i.jsx)(ef.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: u,
        ariaHidden: !0,
        children: (0, i.jsx)("div", {
            ref: r,
            children: (0, i.jsx)(ew.k, {
                icon: ek.SuperReactionIcon,
                pressed: t,
                variant: "icon-only",
                size: "sm",
                "aria-label": eh.intl.string(eh.t.buV4av),
                onClick: () => {
                    (l(), m(!1));
                },
            }),
        }),
    });
}
var eG = n(307731),
    eF = n(876468);
function eJ(e) {
    return `${e}-title`;
}
function eK(e) {
    return `${e}-subtitle`;
}
let eV = function (e) {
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
        showOptionsButton: f = !0,
        showSortOptions: I,
        closePopout: g,
    } = e;
    return (0, i.jsxs)("div", {
        className: eF.wx,
        children: [
            null != n
                ? (0, i.jsxs)("div", {
                      className: eF.ev,
                      children: [
                          (0, i.jsx)(eT.D, { id: eJ(s), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, i.jsx)(eR.E, {
                              id: eK(s),
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: n.subtitle,
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eF.U1,
                children: [
                    (0, i.jsx)(eL.A, {
                        emojiListRef: r,
                        gridNavigatorId: ej.lq,
                        onKeyDown: a,
                        ref: o,
                        autoFocus: !0,
                        defaultSearchPlaceholder: (0, j.wT)(l, c),
                    }),
                    l === eG.EmojiIntention.REACTION
                        ? (0, i.jsx)(eU, { checked: c, hasNitro: u, onClick: d, buttonRef: m })
                        : null,
                    f ? (0, i.jsx)(eP.A, { options: { type: "emoji", showSortOptions: I } }) : null,
                    l !== eG.EmojiIntention.NO_CUSTOM_EMOJI && E
                        ? (0, i.jsx)(eM.A, { channel: t, closePopout: g })
                        : null,
                ],
            }),
        ],
    });
};
var eH = n(462887),
    eB = n(956396),
    eW = n(413599),
    ez = n(71393),
    eX = n(486020),
    eZ = n(690521),
    eY = n(974504),
    e$ = n(85883);
function eq(e) {
    return e.id ?? e.optionallyDiverseSequence ?? e.surrogates;
}
var eQ = n(658231);
function e0(e) {
    return null != e && "animated" in e;
}
let e1 = s.memo(function (e) {
    var t;
    let l,
        r,
        a,
        { className: o, emojiGrid: c, guildId: d, pickerIntention: m, channel: E } = e,
        f = F.Om.useStore((e) => e.inspectedExpressionPosition),
        I = s.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = f;
            return c[e]?.[t];
        }, [c, f]);
    switch (I?.type) {
        case v.bm.EMOJI:
            a = I?.emoji;
            break;
        case v.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            a = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: I?.guildId, allNamesString: I?.name };
            break;
        default:
            a = null;
    }
    let g = (0, u.bG)([ez.A], () => (null !== a && a.type === P.i.GUILD ? ez.A.getGuild(a.guildId) : null), [a]),
        h = (0, u.bG)([eB.A], () => (null !== a && a.type === P.i.PACK ? eB.A.getPack(a.packId) : null), [a]),
        A = (0, u.bG)([ec.A], () => ec.A.isFocused()),
        p = (0, u.bG)([er.Ay], () => er.Ay.useReducedMotion, []),
        N = X.Sf.useSetting(),
        _ = (0, j.O7)(d, e0(a) ? a : null),
        C = (0, u.bG)([L.Ay], () => L.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: y } = (0, x.A)(d, m),
        S = I?.type === v.bm.EMOJI ? I.subCategory : ej.tm.NONE;
    s.useEffect(() => {
        let e = Date.now();
        return () => {
            Date.now() - e >= 250 &&
                e0(a) &&
                S !== ej.tm.NONE &&
                (S === ej.tm.NEWLY_ADDED_EMOJI && null !== a && a.type === P.i.GUILD && (0, G.mz)(a.guildId, y[0].id),
                null != f.source &&
                    (0, j.yB)({
                        emoji: a,
                        subCategory: S,
                        position: I.columnIndex + 1,
                        newlyAddedHighlight: S === ej.tm.NEWLY_ADDED_EMOJI && U.A.isNewerThanLastSeen(d, a.id),
                    }));
        };
    });
    let O =
        ((l = null != (t = I?.type === v.bm.EMOJI ? I.emoji : null) ? eq(t) : null),
        (r = s.useCallback(
            () => (null == t ? Promise.resolve([]) : (0, eZ.D_)({ id: t.id, name: null != t.id ? t.name : eq(t) })),
            [t],
        )),
        (0, e$.A)(l, r));
    if (null == a || null == f.source) return null;
    let b = (function (e, t) {
            let { allowAnimatedEmoji: s, sectionsExpandedFromThreeRows: l, theme: r } = t;
            if (e0(e)) {
                let t = null != e.id ? eX.Ay.getEmojiURL({ id: e.id, animated: s && e.animated, size: 40 }) : e.url;
                return "" === t
                    ? (0, i.jsx)(eR.E, {
                          variant: "body-md/normal",
                          className: eQ.J_,
                          children: "surrogates" in e ? e.surrogates : null,
                      })
                    : (0, i.jsx)("img", { alt: (0, eZ.N)(e) ?? "", src: t, className: eQ.Zg });
            }
            if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
            {
                let t = n(619508),
                    s = n(404828),
                    a = n(600003),
                    o = n(318121);
                return l.has(e.guildId)
                    ? (0, i.jsx)("img", { className: eQ.Kk, src: (0, eH.M)(r) ? a : o, alt: "" })
                    : (0, i.jsx)("img", { className: eQ.Kk, src: (0, eH.M)(r) ? t : s, alt: "" });
            }
        })(a, { allowAnimatedEmoji: N, sectionsExpandedFromThreeRows: C, theme: eW.A.theme }),
        T = null != g ? (0, i.jsx)(eu.A, { guild: g, size: 32, shouldAnimate: !p && A }) : null,
        R =
            "EXPAND_OR_COLLAPSE_EMOJI" === a.type
                ? eh.intl.string(C.has(a.guildId) ? eh.t["/K2RDH"] : eh.t.NZI2Zk)
                : (0, eZ.N)(a),
        M = (function (e) {
            let { inspectedEmoji: t, guild: n, pack: s } = e,
                l = e0(t);
            return null != n && l
                ? eh.intl.format(eh.t.KFW2aY, { guildName: n.name })
                : null != s && l
                  ? eh.intl.format(eA.default.VEfeux, {
                        packName: (0, i.jsxs)(i.Fragment, {
                            children: [
                                (0, i.jsx)(ef.NitroWheelIcon, {
                                    size: "custom",
                                    width: 10,
                                    height: 10,
                                    color: "currentColor",
                                    className: eQ.C5,
                                    "aria-label": eh.intl.string(eA.default.leUgZw),
                                }),
                                " ",
                                s.name,
                            ],
                        }),
                    })
                  : null;
        })({ inspectedEmoji: a, channel: E, guildId: d, intention: m, guild: g, pack: h });
    return (0, i.jsx)(eY.A, {
        className: o,
        graphicPrimary: b,
        graphicSecondary: T,
        titlePrimary: R,
        titleSecondary: M,
        isFavorite: _,
        isLocked: I?.type === v.bm.EMOJI && I.isDisabled,
        glowColors: O,
        emojiSubCategory: S,
    });
});
var e2 = n(607399),
    e3 = n(393001),
    e5 = n(123292),
    e4 = n(194261),
    e8 = n(646514),
    e6 = n(765178),
    e9 = n(331322),
    e7 = n(537652),
    te = n(962125),
    tt = n(856459),
    tn = n(240864),
    ti = n(526292),
    ts = n(89366),
    tl = n(694080),
    tr = n(82498),
    ta = n(202639),
    to = n(414872),
    tc = n(521440),
    tu = n(448645),
    td = n(240248),
    tm = n(546117),
    tE = n(415078);
function tf(e) {
    let { emojis: t, totalCount: n } = e,
        s = t.flatMap((e) => {
            let t =
                null != e.id ? eX.Ay.getEmojiURL({ id: e.id, animated: !1, size: 48 }) : "" !== e.url ? e.url : void 0;
            return null == t ? [] : [(0, i.jsx)("img", { src: t, alt: "" }, e.id ?? e.uniqueName ?? e.name)];
        });
    return (0, i.jsx)(tE.A, { items: s, totalCount: n, framed: !0 });
}
var tI = n(559106),
    tg = n(304072),
    th = n(736653),
    tA = n(189551),
    tp = n(594061),
    tN = n(771104),
    t_ = n(612324),
    tC = n(442433),
    tj = n(379350),
    ty = n(7584),
    tx = n(147421),
    tS = n(723702),
    tO = n(126600),
    tb = n(840508);
let tv = "EXPRESSION_PICKER_FAVORITE_EMOJI";
var tT = n(522174),
    tR = n(814750),
    tL = n(310774);
function tP(e) {
    let {
            emoji: t,
            isFavorite: n,
            isLargeSize: s,
            isMediumSize: l,
            isInspected: a,
            isDisabled: o,
            showPulse: c,
            isReorderable: d = !1,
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
        C = (0, u.bG)([ez.A], () => (t.type === P.i.GUILD ? ez.A.getGuild(t.guildId) : void 0), [t]),
        j = (0, eZ.N)(t);
    C?.name != null && (j = eh.intl.formatToPlainString(eh.t["nXv4/B"], { names: j, guildName: C.name }));
    let y = n ? eh.intl.formatToPlainString(eh.t["9FI9Z0"], { names: j }) : j,
        x = o ? `${y}, ${eh.intl.string(tT.default.q1D42l)}` : y,
        S = o && !p;
    return (0, i.jsx)(tI.vN, {
        children: (0, i.jsxs)("button", {
            ..._,
            className: r()(tL._X, {
                [tL.lG]: s,
                [tL.Lh]: l,
                [tL.Bx]: a,
                [tL.XC]: m,
                [tL.AC]: E,
                [tR.O]: S,
                [tL.TV]: c,
            }),
            "data-dnd-name": d ? j : void 0,
            "data-type": K.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: N,
            children: [
                (0, i.jsx)(tj.A, {
                    "aria-label": x,
                    columnIndex: f,
                    rowIndex: I,
                    emoji: t,
                    size: g,
                    surrogateCodePoint: h,
                    allowAnimatedEmoji: A,
                    isLocked: !1,
                }),
                S
                    ? (0, i.jsx)("span", {
                          className: tR.N,
                          children: (0, i.jsx)(e4.LockIcon, {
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
function tM(e) {
    let { ref: t, ...n } = e,
        {
            isDragging: l,
            isDropTarget: r,
            connect: a,
        } = (function (e) {
            let t = (0, E.oF)(e),
                [{ isDragging: n }, i] = (0, tO.i)(
                    () => ({
                        type: tv,
                        item: () => ({ emoji: e, favoriteKey: t }),
                        isDragging: (e) => e.getItem()?.favoriteKey === t,
                        collect: (e) => ({ isDragging: e.isDragging() }),
                    }),
                    [e, t],
                ),
                [{ isDropTarget: l }, r] = (0, tb.H)(
                    () => ({
                        accept: tv,
                        canDrop: (e) => e.favoriteKey !== t,
                        drop: (t) => {
                            (0, E.Sx)(t.emoji, e);
                        },
                        collect: (e) => ({ isDropTarget: e.isOver() && e.canDrop() }),
                    }),
                    [e, t],
                );
            return { isDragging: n, isDropTarget: l, connect: s.useCallback((e) => i(r(e)), [i, r]) };
        })(n.emoji),
        o = (0, t_.A)(a, t ?? null);
    return (0, i.jsx)(tP, { ...n, ref: o, isReorderable: !0, isDragging: l, isDropTarget: r });
}
function tD(e) {
    let {
            descriptor: t,
            emojiItemKey: l,
            isInspected: r,
            rowIndex: a,
            channelGuildId: o,
            onInspect: c,
            onSelect: d,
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
        v = (0, u.bG)([er.Ay], () => er.Ay.useReducedMotion),
        T = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(o), [o]),
        R = s.useRef(null),
        { emoji: M, size: D, isDisabled: w, columnIndex: k, category: U } = t,
        G = S && U === ej.s.FAVORITES && !w;
    function F() {
        m.current || E.current || c(t);
    }
    let { ref: J, tabIndex: K, onFocus: V, ...H } = g(k, a) ?? {},
        W =
            O !== `${k}:${a}`
                ? (0, i.jsx)(G ? tM : tP, {
                      ref: J,
                      emoji: M,
                      isFavorite: T.isFavoriteEmojiWithoutFetchingLatest(M),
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
                              null != M.name &&
                              j &&
                              !v &&
                              N
                          ) {
                              let e = null == M.id ? ty.Ay.convertNameToSurrogate(M.name) : M.name,
                                  t = R.current.getBoundingClientRect();
                              ((t.x = y.x + (k + 1) * D), b(`${k}:${a}`), (0, tx.h)(C, e, M.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || E.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !L.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(M) &&
                                  _(l),
                                  (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP),
                                  d(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                          })(e);
                      },
                      onContextMenu: function (e) {
                          (0, tC.L3)(e, async () => {
                              let { default: e } = await Promise.all([
                                  n.e(73500),
                                  n.e(496715),
                                  n.e(904774),
                                  n.e(446132),
                              ]).then(n.bind(n, 233503));
                              return (t) => (0, i.jsx)(e, { ...t, showFavoriteOnly: M.type === P.i.PACK });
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
            ? (0, i.jsx)(em.m, {
                  text: eh.intl.formatToPlainString(eh.t.glqNsf, { key: (0, tS.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: W,
              })
            : W,
    );
}
let tw = (e) => {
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
        M = (0, th.Ay)(),
        D = F.Om.getState(),
        [w, k] = s.useState(D.inspectedExpressionPosition),
        [G, J] = (0, tg.A)(null, 300),
        K = s.useRef(null);
    (s.useEffect(
        () =>
            F.Om.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => k(e),
            ),
        [],
    ),
        s.useEffect(() => {
            tp.bW.loadIfNecessary();
        }, []));
    let V = l === ej.as.LARGE,
        H = l === ej.as.MEDIUM;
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
                            ? (0, eH.M)(M)
                                ? T
                                : L
                            : (0, eH.M)(M)
                              ? y
                              : x
                        : c
                          ? (0, eH.M)(M)
                              ? b
                              : R
                          : (0, eH.M)(M)
                            ? S
                            : O,
                    I = eh.intl.string(e.sectionCollapsedToThreeRows ? eh.t.NZI2Zk : eh.t["/K2RDH"]);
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
                        (0, i.jsx)(tI.vN, {
                            children: (0, i.jsx)("button", {
                                "aria-label": d,
                                ref: A,
                                className: r()(tL._X, { [tL.lG]: V, [tL.Lh]: H, [tL.Bx]: C && !I, [tL.TV]: G === t }),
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
                                (0, tA.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                $.default.track(eC.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, i.jsx)("img", { className: tL.Kk, src: d, alt: "" }),
                    ariaLabel: I,
                    shouldShowRoundHighlight: !0,
                });
            }
            case v.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: s } = e,
                    l = B(s, n);
                return (0, i.jsx)(
                    tD,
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
                        pulseItemKey: G,
                        setPulseItemKey: J,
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
            className: r()(tL.ND, { [tL.HO]: V, [tL.X$]: H }),
            ref: K,
            children: e.map(W),
        });
    }
    if (A !== ej.s.TOP_GUILD_EMOJI) return z(t);
    let X = t.filter(
            (e) =>
                e.subCategory === ej.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === ej.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === P.i.GUILD &&
                    !U.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        Z = t.filter(
            (e) =>
                e.subCategory === ej.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === P.i.GUILD &&
                U.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
        );
    return 0 === Z.length
        ? z(t)
        : (0, i.jsxs)("div", {
              className: tL.Ng,
              children: [
                  (0, i.jsx)("div", { className: r()(tL.V6, { [tL.$3]: 0 === X.length }), children: z(X) }),
                  (0, i.jsxs)("div", {
                      className: tL.bc,
                      children: [
                          (0, i.jsx)("div", {
                              className: r()(tL.eE, { [tL.eM]: 1 === Z.length, [tL.Wk]: X.length > 0 }),
                              children: z(Z),
                          }),
                          (0, i.jsxs)("div", {
                              className: r()(tL.lD, { [tL.EI]: V, [tL.qU]: H, [tL.Wk]: X.length > 0 }),
                              children: [
                                  (0, i.jsx)(tN.A, { foreground: tL.rI }),
                                  (0, i.jsx)(eR.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-overlay-light",
                                      children: eh.intl.string(eh.t.y2b7CA),
                                  }),
                              ],
                          }),
                      ],
                  }),
              ],
          });
};
var tk = n(627167),
    tU = n(682901),
    tG = n(650583),
    tF = n(524177),
    tJ = n(703305),
    tK = n(315584);
let tV = 0;
function tH() {
    0 !== tV && (window.cancelAnimationFrame(tV), (tV = 0));
}
let tB = tt.D + (0, td.xI)(e8.A.space.PX_10),
    tW = tB + 8,
    tz = s.memo(function (e) {
        let t,
            n,
            {
                diversitySurrogate: l,
                emojiGrid: a,
                emojiListRef: o,
                emojiSize: c,
                onEmojiSelect: d,
                onRemovePack: m,
                onViewEmojiPacks: E,
                showEmojiPacksDiscovery: f,
                onDismissEmojiPacksDiscovery: g,
                setUpsellConfigs: h,
                sectionDescriptors: p,
                rowCountBySection: _,
                collapsedSections: C,
                setCollapsedSections: y,
                getEmojiItemProps: x,
                getEmojiRowProps: S,
                rowCount: O,
                isUsingKeyboardNavigation: b,
                channelGuildId: T,
                messageId: R,
                isBurstReaction: L,
                canReorderFavorites: P,
            } = e,
            D = (0, M.H)("emoji_picker_list"),
            w = (0, J.RQ)((e) => e.searchQuery),
            k = "" !== w,
            U = f && null != E,
            G = 0;
        U && (G = k ? tW : tB);
        let H = s.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), g(e));
                },
                [o, g],
            ),
            W = s.useCallback(
                () =>
                    U && null != E
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(tK.cn, { [tK.tY]: k }),
                                  onKeyDown: (e) => {
                                      e.key !== tG.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(tt.A, { onViewEmojiPacks: E, onDismiss: H }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [U, k, E, H],
            ),
            z = s.useRef(!1),
            Z = F.Om.useStore((e) => e.activeCategoryIndex),
            Q = X.Sf.useSetting(),
            ee = (0, u.bG)([Y.default], () => Y.default.getCurrentUser()),
            et = (0, q.ki)(ee),
            { location: ei } = (0, I.p)(),
            { analyticsLocations: es } = (0, N.Ay)(),
            [el, er] = s.useState(!1),
            {
                listPadding: eo,
                renderRow: ec,
                renderSection: ed,
                renderSectionHeader: em,
                renderSectionFooter: eE,
                sectionHeaderHeight: eI,
                sectionFooterHeight: eg,
            } = (function (e) {
                let {
                        collapsedSections: t,
                        diversitySurrogate: n,
                        emojiGrid: l,
                        emojiSize: a,
                        onEmojiSelect: o,
                        onRemovePack: c,
                        searchQuery: d,
                        sectionDescriptors: m,
                        setCollapsedSections: E,
                        getEmojiItemProps: f,
                        getEmojiRowProps: g,
                        isScrolling: h,
                        isUsingKeyboardNavigation: A,
                        allowAnimatedEmoji: p,
                        channelGuildId: N,
                        messageId: _,
                        isBurstReaction: C,
                        canReorderFavorites: y,
                        emojiListRef: x,
                        hasListHeader: S,
                    } = e,
                    O = (0, I.p)(),
                    b = s.useMemo(() => ("" !== n ? e3.A.convert.toCodePoint(n) : ""), [n]),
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
                                    $.default.track(eC.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                        location: O.location,
                                        tab: ey.kx.EMOJI,
                                        collapsed: !s,
                                        guild_id: n.id,
                                    }),
                                E(i));
                        },
                        [O, t, E],
                    ),
                    P = s.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === v.bm.EMOJI ? (0, eZ.N)(e.emoji) : e.name;
                        (tH(),
                            (tV = window.requestAnimationFrame(() => {
                                (F.Om.setInspectedExpressionPosition(t, n, K.t.MOUSE_EVENT),
                                    F.Om.setSearchPlaceholder(i),
                                    (tV = 0));
                            })));
                    }, []),
                    M = (0, u.bG)([B.HP], () => B.HP.hasHotspot(B._2.FAVORITE_EMOJI_TOOLTIP), []),
                    D = s.useMemo(
                        () =>
                            en().memoize((e, t) => {
                                let n = l[e],
                                    s = m[t.sectionIndex];
                                return (0, i.jsx)(
                                    tw,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: a,
                                        surrogateCodePoint: b,
                                        onInspect: P,
                                        onSelect: o,
                                        getEmojiItemProps: f,
                                        getEmojiRowProps: g,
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
                                        canReorderFavorites: y,
                                        handleScrollUpOnSectionCollapse: function () {
                                            x.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [l, m, a, b, P, o, f, g, h, A, p, M, N, _, C, y, x],
                    );
                s.useEffect(() => () => D.cache?.clear?.(), [D]);
                let w = s.useMemo(
                        () =>
                            en().memoize((e) => {
                                let n = m[e];
                                if (null == n) return;
                                let { guild: s, pack: l, categoryId: a, type: o, sectionId: u } = n;
                                if (o === ej.s.SEARCH_RESULTS) return;
                                let d = (function (e) {
                                        let { type: t, guild: n, categoryId: s } = e;
                                        return t === ej.s.PACK
                                            ? (0, i.jsx)(ef.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === ej.s.GUILD
                                              ? null == n
                                                  ? null
                                                  : (0, i.jsx)(eu.A, {
                                                        guild: n,
                                                        size: 16,
                                                        shouldAnimate: !1,
                                                        className: tF.I4,
                                                    })
                                              : null == s
                                                ? null
                                                : (0, i.jsx)(ea.A, {
                                                      categoryId: s,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(n),
                                    E = l?.name ?? s?.name;
                                null != a && (E = (0, j.Nu)(a, s?.name));
                                let f = t.has(u),
                                    I =
                                        f && null != n.previewEmojis
                                            ? (0, i.jsx)(tf, { emojis: n.previewEmojis, totalCount: n.count })
                                            : null,
                                    g =
                                        o === ej.s.PACK
                                            ? (0, i.jsx)(e5.Q, {
                                                  text: eh.intl.string(eA.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eh.intl.string(eA.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== tG.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    tm.A,
                                    {
                                        className: r()(tF.ln, tJ.bV),
                                        icon: d,
                                        isCollapsed: f,
                                        collapsedPreview: I,
                                        onClick: () => L(u, s),
                                        trailing: g,
                                        children: E,
                                    },
                                    u,
                                );
                            }),
                        [m, t, L, c],
                    ),
                    k = (0, ti.k0)(),
                    U = s.useCallback(
                        (e, n) => {
                            let s = m[e],
                                l = R(e),
                                a = T(e),
                                o = 0 === e ? s.isNitroLocked : R(e - 1),
                                c = s.type === ej.s.PACK && 0 === s.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    className: r()(tK.Wy, tF.uW, {
                                        [tK.YD]: e === m.length - 1,
                                        [tK.jl]: t.has(s.sectionId) || c,
                                        [tJ.ES]: s.isNitroLocked,
                                        [tJ.yW]: o,
                                        [tJ.Mk]: a,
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
                                    ? (0, i.jsx)(to.a, {})
                                    : (0, i.jsx)(
                                          "div",
                                          {
                                              className: tJ.X7,
                                              children: (0, i.jsx)("div", {
                                                  className: tJ.GG,
                                                  children: (0, i.jsx)(e4.LockIcon, {
                                                      size: "xs",
                                                      color: "currentColor",
                                                  }),
                                              }),
                                          },
                                          "nitro-start-divider",
                                      )
                                : T(e)
                                  ? (0, i.jsx)("div", { className: tJ.pQ }, "nitro-end-divider")
                                  : null,
                        [R, T, k],
                    ),
                    J = s.useCallback((e) => (R(e) ? 41 : 33 * !!T(e)), [R, T]);
                return {
                    listPadding: s.useMemo(() => ["" === d || S ? 0 : 8, 0, 72, 0], [d, S]),
                    renderRow: D,
                    renderSection: U,
                    renderSectionHeader: w,
                    renderSectionFooter: G,
                    sectionHeaderHeight: s.useCallback((e) => 40 * (m[e].type !== ej.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: J,
                };
            })({
                collapsedSections: C,
                diversitySurrogate: l,
                emojiGrid: a,
                emojiSize: c,
                onEmojiSelect: d,
                onRemovePack: m,
                searchQuery: w,
                sectionDescriptors: p,
                setCollapsedSections: y,
                getEmojiItemProps: x,
                getEmojiRowProps: S,
                isScrolling: z,
                isUsingKeyboardNavigation: b,
                allowAnimatedEmoji: Q,
                channelGuildId: T,
                messageId: R,
                isBurstReaction: L,
                canReorderFavorites: P,
                emojiListRef: o,
                hasListHeader: U,
            }),
            ep = (0, V.Fk)({
                activeCategoryIndex: Z,
                isScrolling: z,
                listRef: o,
                onActiveCategoryIndexChange: function (e) {
                    "" === w && F.Om.setActiveCategoryIndex(e);
                },
                scrollOffset: +!!D,
                searchQuery: w,
                disableForSearch: !1,
            });
        (0, V.FV)({ searchQuery: w, activeCategoryIndex: Z, listRef: o });
        let eN = s.useCallback(
                (e) => {
                    (ep(e),
                        tX({
                            emojiListRef: o,
                            sectionDescriptors: p,
                            scrollTop: e,
                            searchQuery: w,
                            setShowUpsell: er,
                        }));
                },
                [ep, o, p, w, er],
            ),
            e_ = p.length > 0;
        (s.useEffect(() => {
            el &&
                ($.default.track(eC.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tU.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: ei,
                    location_stack: es,
                }),
                (0, tl.sq)(eC.U7l.PREMIUM_UPSELL_VIEWED, es, () => (0, tr.uq)(tU.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [ei, es, el]),
            s.useEffect(() => {
                "" !== w && er(!1);
            }, [w]));
        let ex = s.useRef(null);
        s.useEffect(
            () => (
                clearTimeout(ex.current),
                (ex.current = setTimeout(() => {
                    (e_
                        ? e6.O.announce(eh.intl.string(eh.t.uZ4F2O), "polite")
                        : e6.O.announce(eh.intl.string(eh.t.IxxiKF), "assertive"),
                        (ex.current = null));
                }, 200)),
                () => {
                    clearTimeout(ex.current);
                }
            ),
            [e_, w],
        );
        let eS = (0, i.jsx)(eR.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eh.intl.string(eh.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: tK.AD,
            children: [
                e_
                    ? (0, i.jsx)(te.A, {
                          role: "none presentation",
                          className: tK.p_,
                          listPadding: eo,
                          renderListHeader: U ? W : void 0,
                          listHeaderHeight: U ? G : void 0,
                          onScroll: eN,
                          renderRow: ec,
                          renderSection: ed,
                          renderSectionHeader: em,
                          renderSectionFooter: eE,
                          rowCount: O,
                          rowCountBySection: _,
                          rowHeight: c + 8 + 2,
                          sectionHeaderHeight: eI,
                          sectionFooterHeight: eg,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : U
                      ? (0, i.jsxs)(e9.B, {
                            className: tK.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [W(), (0, i.jsx)(e7.A, { message: eS, className: tK.XE })],
                        })
                      : (0, i.jsx)(e7.A, { message: eS, className: tK.BZ }),
                et || e2.Fr
                    ? null
                    : (0, i.jsx)(ta.d, {
                          className: tJ.Kv,
                          showUpsell: el,
                          text:
                              ((t = (0, tu.Dd)(tU.PremiumTypes.TIER_2)),
                              eh.intl.format(eh.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      h({ type: v.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, ts.qD)()), (0, tu.LE)(n, tU.pe.TIER_2) ?? eh.intl.string(eh.t.BmJkbd)),
                          buttonAnalyticsObject: { section: eC.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, i.jsx)(tc.l, {
                              size: "sm",
                              className: tK.ij,
                              location: A.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    tX = en().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: s, setShowUpsell: l } = e;
            l(
                (0, tn.s)({ listRef: t, searchQuery: s, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var tZ = n(580055);
let tY = ej.as.MEDIUM,
    t$ = new Set([ej.s.GUILD, ej.s.PACK, ej.s.UNICODE, ej.s.FAVORITES, ej.s.RECENT]);
function tq(e) {
    return e.stopPropagation();
}
function tQ() {
    (tH(), (0, Q.Uf)(F.Om));
}
function t0(e) {
    (0, Q.J2)(e) && tQ();
}
function t1(e, t) {
    F.Om.setInspectedExpressionPosition(e, t, K.t.GRID_NAVIGATOR_EVENT);
}
let t2 = o()(j.bo, 200),
    t3 = o()(j.Wi, 200),
    t5 = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    t4 = [d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    t8 = [],
    t6 = s.memo(function (e) {
        let t,
            n,
            l,
            a,
            {
                pickerIntention: o,
                channel: Q,
                closePopout: et,
                hasTabWrapper: en = !1,
                onSelectEmoji: ei,
                containerWidth: es,
                guildId: el,
                onNavigateAway: er,
                persistSearch: ea,
                analyticsOverride: eo = t5,
                messageId: ec,
                showAddEmojiButton: eu,
                showOptionsButton: ed,
                showOnlyUnicode: em = !1,
                headerLead: eE,
                ref: ef,
                isViewingEmojiPacks: eI,
                onViewEmojiPacksChange: eh,
            } = e,
            [eA, ep] = s.useState(null),
            eN = s.useRef(""),
            e_ = (0, J.RQ)((e) => e.searchQuery),
            ey = s.useRef(null),
            ex = s.useRef(null),
            eS = s.useRef(null),
            eO = (0, M.H)("emoji_picker") && !em && (0, O.z)(o);
        s.useEffect(() => {
            eO && (0, D.Fp)();
        }, [eO]);
        let [eb, eT] = s.useState(!1),
            eR = eO && (eI ?? eb),
            eL = eh ?? eT,
            eP = s.useCallback(() => {
                ((0, J.Ri)(""), eL(!0));
            }, [eL]),
            eM = s.useRef(null),
            eD =
                ((t = s.useRef(!1)),
                (n = s.useCallback(() => {
                    t.current = eM.current?.contains(document.activeElement) === !0;
                }, [eM])),
                (l = s.useRef(eR)),
                s.useEffect(() => {
                    (l.current && !eR && t.current && eS.current?.focus(), (t.current = !1), (l.current = eR));
                }, [eR, eS]),
                n),
            ew = s.useCallback(() => {
                (eD(), eL(!1));
            }, [eD, eL]),
            [ek, eU] = (0, _.kn)(eO && !eR ? t4 : t8),
            eH = ek === d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eB = s.useCallback(
                (e) => {
                    (e === eg.i.USER_DISMISS && eS.current?.focus(), eU(e));
                },
                [eU],
            ),
            eW = s.useCallback((e) => {
                (eS.current?.focus(), (0, D.M5)(e));
            }, []),
            ez = (0, k.A)(eO),
            eX = (0, u.bG)([Z.A], () => (null == Q && null != el ? Z.A.getDefaultChannel(el) : null), [Q, el]),
            eZ = Q ?? eX,
            eY = eZ?.getGuildId() ?? el ?? null,
            [e$, eq] = s.useState(!1),
            eQ = s.useRef(null),
            e0 = Y.default.getCurrentUser(),
            e2 = (0, q.ki)(e0),
            e3 = e$ && e2,
            { location: e5 } = (0, I.p)(),
            { page: e4, section: e8, object: e6, openPopoutType: e9, popoutLocation: e7 } = eo,
            te = s.useMemo(() => ({ ...e5, section: e8 ?? eC.JJy.EMOJI_PICKER_POPOUT }), [e5, e8]),
            { analyticsLocations: tt } = (0, N.Ay)(A.A.EMOJI_PICKER),
            tn = (0, tZ.M)(o, eY, em),
            ti = (0, u.bG)([z.Ay], () => z.Ay.emojiPickerSortOrder),
            ts = tn ? ti : tk.h.DEFAULT,
            tl = (0, u.bG)([L.Ay], () =>
                (0, ee.P5)(ts)
                    ? o === eG.EmojiIntention.REACTION
                        ? L.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : L.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : ee.Bi,
            ),
            tr = s.useCallback((e, t) => (t$.has(t.type) ? (0, tZ.A)(e, ts, tl) : e), [ts, tl]),
            { diversitySurrogate: ta } = (0, u.cf)([L.Ay], () => ({ diversitySurrogate: L.Ay.diversitySurrogate })),
            to = (0, j.sL)(e_, eZ, o, em),
            tc = null == to ? 0 : to.locked.length + to.unlocked.length,
            tu = X.iM.useSetting(),
            td = s.useMemo(() => new Set(tu), [tu]),
            tm = s.useCallback((e) => {
                X.iM.updateSetting(Array.from(e));
            }, []),
            tE = (0, V.oV)({
                gridWrapperRef: ey,
                containerWidth: es,
                showingEmptyState: !1,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: tf,
                sectionDescriptors: tI,
                emojiGrid: tg,
                columnCounts: th,
            } = (0, v.wu)({
                gridWidth: tE,
                fallbackGuildId: eY,
                channel: eZ,
                pickerIntention: o,
                emojiSearchResults: to,
                collapsedSections: td,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: tY,
                pinnedPacks: ez,
                showOnlyUnicode: em,
                sortSectionEmojis: ts === tk.h.DEFAULT ? void 0 : tr,
            }),
            { newlyAddedEmojis: tA } = (0, x.A)(eY, o);
        (0, y.y)({ intention: o, isBurstReaction: e$, analyticsObject: e6 });
        let tp = s.useCallback(() => {
            let e = tA.length > 0 ? tA[0].id : null;
            ((0, G.uV)(eY, e), (0, y.A)({ intention: o, isBurstReaction: e$, analyticsObject: e6 }));
        }, [tA, eY, o, e$, e6]);
        s.useImperativeHandle(ef, () => ({ onPickerOpen: tp }), [tp]);
        let tN = s.useCallback(() => {
                (et(),
                    er?.(),
                    (0, W.A)({
                        subscriptionTier: tU.pe.TIER_2,
                        analyticsLocations: [...tt, A.A.EMOJI_PACKS],
                        analyticsObject: { ...te, object: eC.ZSU.EMOJI },
                    }));
            }, [te, tt, et, er]),
            t_ = (0, v.Mq)({
                pickerIntention: o,
                selectedChannel: eZ,
                fallbackGuildId: eY,
                closePopout: et,
                onSelectEmoji: ei,
                setUpsellConfigs: (e) => {
                    e?.type === v.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === P.i.PACK ? tN() : ep(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== e_
                        ? (0, j.Wf)({
                              emoji: e.emoji,
                              location: { ...te, object: eC.ZSU.EMOJI },
                              searchQuery: e_,
                              isLocked: null != t,
                              intention: o,
                              messageId: ec,
                          })
                        : (0, j._7)({
                              emoji: e.emoji,
                              location: { ...te, object: e6 ?? eC.ZSU.EMOJI, ...(null != e4 && { page: e4 }) },
                              pickerIntention: o,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === ej.tm.NEWLY_ADDED_EMOJI && U.A.isNewerThanLastSeen(eY, e.emoji.id),
                              isBurstReaction: e$,
                              messageId: ec,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, j.C5)({ emoji: e.emoji, location: { ...te, object: eC.ZSU.EMOJI } });
                },
            }),
            tC = s.useCallback(() => {
                (et(), er?.());
            }, [et, er]),
            {
                getItemProps: tj,
                getRowProps: ty,
                gridContainerProps: tx,
                handleGridContainerKeyDown: tS,
                isUsingKeyboardNavigation: tO,
            } = (function (e) {
                let {
                        analyticsLocation: t,
                        pickerIntention: n,
                        columnCounts: i,
                        onSelectEmoji: l,
                        onSelectPackEmoji: r,
                        emojiGrid: a,
                        emojiList: o,
                        channelGuildId: d,
                        isBurstReaction: m,
                    } = e,
                    f = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(d), [d]),
                    I = s.useCallback(
                        (e, i) => {
                            if (e.type === v.bm.EMOJI) {
                                if (e.emoji.type === P.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (f.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, E.Sw)(e.emoji)
                                        : ((0, j.C5)({ emoji: e.emoji, location: { ...t, object: eC.ZSU.EMOJI } }),
                                          (0, E.V4)(e.emoji)));
                                let s = {
                                    page: null != d ? eC.liQ.GUILD_CHANNEL : eC.liQ.DM_CHANNEL,
                                    section: eC.JJy.EMOJI_PICKER_POPOUT,
                                    object: eC.ZSU.EMOJI,
                                };
                                (m &&
                                    (s = {
                                        page: null != d ? eC.liQ.GUILD_CHANNEL : eC.liQ.DM_CHANNEL,
                                        section: eC.JJy.EMOJI_PICKER_POPOUT,
                                        object: eC.ZSU.EMOJI,
                                    }),
                                    (0, j._7)({
                                        emoji: e.emoji,
                                        location: s,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === ej.tm.NEWLY_ADDED_EMOJI &&
                                            U.A.isNewerThanLastSeen(d, e.emoji.id),
                                    }),
                                    l({ emoji: e.emoji, willClose: !i.shiftKey, isBurst: m }));
                            }
                        },
                        [l, r, d, n, f, t, m],
                    ),
                    {
                        gridDispatch: g,
                        getItemProps: h,
                        getRowProps: A,
                        gridContainerProps: p,
                        handleGridContainerKeyDown: N,
                        isUsingKeyboardNavigation: _,
                    } = (0, V.Ff)({
                        columnCounts: i,
                        gridNavigatorId: ej.lq,
                        itemGrid: a,
                        itemList: o,
                        onGridNavigatorItemSelect: I,
                        onGridNavigatorPositionChange: t1,
                    });
                return (
                    s.useEffect(
                        () =>
                            F.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: i } = e;
                                    i !== K.t.GRID_NAVIGATOR_EVENT && g({ type: c.n.SET_FOCUSED_POSITION, x: t, y: n });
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
                pickerIntention: o,
                analyticsLocation: te,
                columnCounts: th,
                onSelectEmoji: ei,
                onSelectPackEmoji: t_,
                emojiGrid: tg,
                emojiList: ex,
                channelGuildId: eY,
                isBurstReaction: e3,
            });
        (((e, t) => {
            let [n, i] = s.useState(null);
            (s.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                s.useEffect(() => {
                    i(F.Om.getState().activeCategoryIndex);
                }, [e]));
        })(es, ex),
            s.useLayoutEffect(() => {
                eS.current?.focus();
            }, [es, eS]),
            s.useEffect(() => {
                eR && "" !== e_ && eL(!1);
            }, [eR, e_, eL]),
            s.useEffect(() => {
                ea || (0, J.Ri)("");
            }, [ea]),
            s.useEffect(
                () => (
                    $.default.track(eC.HAw.OPEN_POPOUT, {
                        type: e9 ?? "Emoji Picker",
                        guild_id: eY,
                        location: e7,
                        ...(0, p.dI)(eZ),
                    }),
                    () => {
                        (t2.cancel(), t3.cancel());
                    }
                ),
                [e9, eY, e7, eZ],
            ),
            (0, g.Ay)(() => ((0, j.V$)({ intention: o, location: te }), (eN.current = e_), F.Om.resetStoreState)),
            s.useEffect(() => () => (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP), []),
            s.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = F.Om.getState().inspectedExpressionPosition;
                tg[t]?.[e] == null && 0 !== e && F.Om.setInspectedExpressionPosition(0, 0);
            }, [tg]),
            s.useEffect(() => {
                if (("" === eN.current && "" !== e_ && (0, j.EG)(te, o), "" !== e_ && eN.current !== e_)) {
                    let e = F.Om.getAnalyticsId();
                    0 === tc
                        ? t2({ location: te, searchQuery: e_, intention: o, loadId: e })
                        : t3({
                              totalResults: tc,
                              numEmojiLocked: to?.locked.length ?? 0,
                              location: te,
                              searchQuery: e_,
                              intention: o,
                              loadId: e,
                          });
                }
                eN.current = e_;
            }, [e_, te, tc, to, o]));
        let tb = en ? "div" : m.l,
            tv = s.useId(),
            tT = null != eE && !en;
        function tR(e, t) {
            t_(e, { ...t, isBurst: e3 });
        }
        eA?.type === v.a2.PREMIUM
            ? (a = (0, i.jsx)(R.default, {
                  onUpsellClicked: tC,
                  emojiDescriptor: eA.emojiDescriptor,
                  pickerIntention: o,
                  analyticsLocation: te,
                  onClose: () => ep(null),
                  channel: eZ,
              }))
            : eA?.type === v.a2.ROLE_SUBSCRIPTION &&
              (a = (0, i.jsx)(H.A, { onClose: () => ep(null), guildId: eA.guildId, emojiId: eA.emojiId }));
        let tL = (0, h.A)((e, t, n) => {
                tR(
                    {
                        type: v.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: tY,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: ej.s.PACK,
                        subCategory: ej.tm.NONE,
                    },
                    n,
                );
            }),
            tP = (0, i.jsx)(eV, {
                channel: eZ,
                headerLead: eE,
                headerLeadId: tv,
                pickerIntention: o,
                emojiListRef: ex,
                onKeyDown: (e) => {
                    eR || tS?.(e);
                },
                searchBarRef: eS,
                isBurstReaction: e$,
                hasNitro: e2,
                onBurstReactionToggle: function () {
                    (eq(!e$), eS.current?.focus());
                },
                burstToggleRef: eQ,
                showAddEmojiButton: eu,
                showOptionsButton: ed,
                showSortOptions: tn,
                closePopout: et,
            }),
            tM = [];
        L.Ay.hasFavoriteEmojis(eY) || tM.push(d.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tD = (0, i.jsxs)(s.Fragment, {
                children: [
                    en ? tP : null,
                    (0, i.jsxs)("div", {
                        className: eF.uK,
                        ref: ey,
                        children: [
                            (0, i.jsxs)("div", {
                                inert: eR,
                                children: [
                                    (0, i.jsx)(T.A, { channel: eZ, closePopout: et }),
                                    (0, i.jsx)(C.Ay, {
                                        contentTypes: tM,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === d.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, i.jsx)(b.A, { markAsDismissed: () => n(eg.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, i.jsx)("div", {
                                className: eF.Iy,
                                id: ej.lq,
                                ...tx,
                                inert: eR,
                                children:
                                    null != tE
                                        ? (0, i.jsx)(tz, {
                                              collapsedSections: td,
                                              diversitySurrogate: ta,
                                              emojiGrid: tg,
                                              emojiListRef: ex,
                                              emojiSize: tY,
                                              getEmojiItemProps: tj,
                                              getEmojiRowProps: ty,
                                              gridWidth: tE,
                                              isUsingKeyboardNavigation: tO,
                                              onEmojiSelect: tR,
                                              onRemovePack: eW,
                                              onViewEmojiPacks: eO ? eP : void 0,
                                              showEmojiPacksDiscovery: eH,
                                              onDismissEmojiPacksDiscovery: eB,
                                              setUpsellConfigs: ep,
                                              rowCount: tg.length,
                                              rowCountBySection: tf,
                                              sectionDescriptors: tI,
                                              setCollapsedSections: tm,
                                              channelGuildId: eY,
                                              messageId: ec,
                                              isBurstReaction: e3,
                                              canReorderFavorites: ts === tk.h.DEFAULT,
                                          })
                                        : null,
                            }),
                            eR
                                ? (0, i.jsx)("div", {
                                      className: eF.JZ,
                                      ref: eM,
                                      children: (0, i.jsx)(w.A, { onBack: ew, onSelectEmoji: tL }),
                                  })
                                : null,
                        ],
                    }),
                    eR
                        ? null
                        : (0, i.jsx)(e1, {
                              emojiGrid: tg,
                              className: eF.qV,
                              guildId: eY,
                              pickerIntention: o,
                              channel: eZ,
                          }),
                    eR ? null : a,
                    o === eG.EmojiIntention.REACTION
                        ? (0, i.jsx)(S.A, { targetElementRef: eQ, shouldShow: e$ && !e2, onDismiss: () => eq(!1) })
                        : null,
                ],
            }),
            tw = (0, i.jsx)(f.A, {
                ...te,
                children: (0, i.jsxs)(tb, {
                    id: ej.Do,
                    "aria-labelledby": en ? ej.k1 : tT ? eJ(tv) : void 0,
                    "aria-describedby": tT ? eK(tv) : void 0,
                    role: en ? "tabpanel" : void 0,
                    className: r()(eF.iE, { [eF.r6]: en, [eF.T2]: null != eE, [eF.cB]: e3 }),
                    children: [
                        en ? null : tP,
                        (0, i.jsx)("div", {
                            className: eF.Fb,
                            onScroll: tq,
                            onMouseLeave: tQ,
                            onMouseMove: t0,
                            children: tD,
                        }),
                        (0, i.jsx)(ev, {
                            className: eF.jv,
                            emojiListRef: ex,
                            sectionDescriptors: tI,
                            intention: o,
                            channel: eZ,
                            fallbackGuildId: eY,
                            pinnedPacks: ez,
                            showOnlyUnicode: em,
                            onViewEmojiPacks: eO ? eP : void 0,
                            onLeaveEmojiPacks: eR ? ew : void 0,
                            isViewingEmojiPacks: eR,
                            showEmojiPacksDiscovery: eH,
                            onDismissEmojiPacksDiscovery: eU,
                        }),
                    ],
                }),
            });
        return (0, i.jsx)(N.f5, { value: tt, children: tw });
    });
