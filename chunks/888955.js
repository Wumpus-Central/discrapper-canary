(n.d(t, { A: () => ni }), n(321073));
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
    f = n(554375),
    g = n(820284),
    h = n(212245),
    E = n(964486),
    I = n(765548),
    p = n(793574),
    A = n(149468),
    x = n(688810),
    y = n(263775),
    _ = n(379848),
    j = n(822123),
    N = n(141862),
    C = n(316884),
    S = n(370968),
    b = n(200589),
    v = n(624751),
    O = n(484333),
    T = n(178898),
    R = n(148361),
    L = n(121681),
    P = n(770335),
    k = n(490035),
    M = n(156880),
    w = n(429573),
    D = n(807300),
    U = n(598770),
    G = n(451731),
    F = n(850992),
    K = n(151271),
    J = n(60587),
    V = n(887695),
    H = n(564068),
    B = n(450510),
    z = n(778705),
    W = n(964404),
    $ = n(253932),
    Z = n(808728),
    X = n(287809),
    Y = n(129230),
    q = n(474090),
    Q = n(126136),
    ee = n(716747),
    et = n(595631),
    en = n(773506),
    ei = n(435558),
    es = n.n(ei),
    el = n(837381),
    er = n(460905),
    ea = n(565645),
    eo = n(775602),
    ec = n(535622),
    eu = n(318845),
    ed = n(531685),
    em = n(400041),
    ef = n(950979),
    eg = n(866665),
    eh = n(939249),
    eE = n(403581),
    eI = n(329921),
    ep = n(49999),
    eA = n(792996),
    ex = n(997758),
    ey = n(468785),
    e_ = n(352412);
function ej(e) {
    let { onClick: t, listItemId: n, isSelected: l = !1, showDiscoveryDot: a, onDismissDiscovery: o } = e,
        c = eA.intl.string(ex.default["3D0GLv"]),
        u = (0, el.rm)(n);
    return (0, i.jsxs)(s.Fragment, {
        children: [
            (0, i.jsx)(eg.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, i.jsxs)("div", {
                    className: e_.HE,
                    children: [
                        (0, i.jsx)(eh.D, {
                            ...u,
                            "aria-label": a ? `${c}, ${eA.intl.string(eA.t.y2b7CA)}` : c,
                            "aria-current": l ? "true" : void 0,
                            className: r()(ey.Vs, ey._V, { [ey.z]: l }),
                            onClick: function () {
                                (a && o(ep.i.TAKE_ACTION), t());
                            },
                            children: (0, i.jsx)(eE.NitroWheelIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: "currentColor",
                                className: ey.Yl,
                            }),
                        }),
                        a ? (0, i.jsx)(eI.N, { className: e_.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: ey.me }),
        ],
    });
}
var eN = n(652215),
    eC = n(732139),
    eS = n(698279);
let eb = "expression-guild-",
    { itemIdForIndex: ev } = (0, eu.J)(eb),
    eO = `${eb}view-emoji-packs`;
function eT(e) {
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
        m = (0, el.rm)(ev(n)),
        f = !d && t === n,
        g = !u && c,
        h = a.type === eC.s.GUILD ? a.guild : null,
        E = a.type === eC.s.PACK ? a.pack : null,
        I = a.type === eC.s.GUILD || a.type === eC.s.PACK ? null : a.id,
        p = r[n + 1],
        A = r[n - 1],
        x = null != E && null != A && A.type !== eC.s.PACK,
        y = null != E && p?.type !== eC.s.PACK,
        _ = null != p && null != h && p.type !== eC.s.GUILD;
    return (0, i.jsxs)(s.Fragment, {
        children: [
            x ? (0, i.jsx)(ef.iQ, {}) : null,
            (0, i.jsxs)(ef.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case eC.s.GUILD:
                            return e.guild.name;
                        case eC.s.PACK:
                            return e.pack.name;
                        case eC.s.UNICODE:
                            return (0, j.Nu)(e.id);
                        default:
                            return e.name;
                    }
                })(a),
                isSelected: f,
                isGlyph: null != I,
                listItemProps: m,
                onClick: () => {
                    (null != h &&
                        Y.default.track(eN.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                            location: l?.location,
                            tab: eS.kx.EMOJI,
                            guild_id: h.id,
                        }),
                        o(n));
                },
                children: [
                    null != h
                        ? (0, i.jsx)(em.A, {
                              guild: h,
                              isSelected: f,
                              shouldAnimate: g,
                              isLocked: a.type === eC.s.GUILD && a.isNitroLocked,
                          })
                        : null,
                    null != E
                        ? (0, i.jsx)(ea.A, {
                              alt: "",
                              animated: !u,
                              shouldAnimate: g,
                              className: e_.ty,
                              emojiId: E.representativeEmojiId,
                          })
                        : null,
                    null != I
                        ? (0, i.jsx)(ec.A, {
                              categoryId: I,
                              className: ef.FB.categoryIcon,
                              height: 20,
                              width: 20,
                              size: "custom",
                          })
                        : null,
                ],
            }),
            _ || y ? (0, i.jsx)(ef.iQ, {}) : null,
        ],
    });
}
let eR = (e) => {
    let {
            className: t,
            emojiListRef: n,
            sectionDescriptors: l,
            intention: a,
            channel: o,
            fallbackGuildId: c,
            pinnedPacks: d,
            showOnlyUnicode: m = !1,
            onViewEmojiPacks: f,
            onLeaveEmojiPacks: g,
            isViewingEmojiPacks: E = !1,
            showEmojiPacksDiscovery: I,
            onDismissEmojiPacksDiscovery: p,
        } = e,
        A = F.Om.useStore((e) => e.activeCategoryIndex),
        x = (0, O.cr)({ sectionDescriptors: l, emojiListRef: n }),
        y = s.useCallback(
            (e) => {
                (g?.(), x(e));
            },
            [g, x],
        ),
        _ = (0, h.p)(),
        N = (0, j.ss)(a, o, { guildId: o?.guild_id ?? c }),
        C = s.useMemo(() => (0, b.t)(m ? (0, j.CQ)() : N, d), [N, d, m]),
        S = s.useRef(null),
        v = (0, u.bG)([ed.A], () => ed.A.isFocused()),
        T = (0, u.bG)([eo.Ay], () => eo.Ay.useReducedMotion, []),
        R = s.useMemo(
            () =>
                es().memoize(
                    (e, t) => {
                        let n = C[t];
                        if (null != n)
                            return (0, i.jsx)(
                                eT,
                                {
                                    activeIndex: A,
                                    analyticsContext: _,
                                    categories: C,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: y,
                                    isWindowFocused: v,
                                    useReducedMotion: T,
                                    isViewingEmojiPacks: E,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [A, _, C, y, v, T, E],
        ),
        L = 77 * (null != f),
        P = s.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, i.jsx)(
                        ej,
                        { listItemId: eO, onClick: f, isSelected: E, showDiscoveryDot: I, onDismissDiscovery: p },
                        "view-emoji-packs",
                    );
                };
        }, [f, E, I, p]),
        k = s.useCallback(
            (e, t) => {
                let n = C[t],
                    i = C[t - 1],
                    s = C[t + 1];
                return n.type === eC.s.PACK
                    ? 52 + 25 * (Number(null != i && i.type !== eC.s.PACK) + Number(s?.type !== eC.s.PACK))
                    : n.type === eC.s.GUILD && null != s && s.type !== eC.s.GUILD
                      ? 77
                      : 52;
            },
            [C],
        ),
        {
            nonUnicodeCategoryCount: M,
            firstUnicodeCategoryOffsetTop: w,
            rowCountBySection: D,
        } = s.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                i = 0;
            C.forEach((s) => {
                s.type === eC.s.GUILD || s.type === eC.s.PACK
                    ? ((t += 1), (n += 1))
                    : s.type === eC.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let s = C.some((e) => e.type === eC.s.PACK) ? (C[0]?.type === eC.s.PACK ? 1 : 2) : 0,
                l = L + 52 * t + 25 + 25 * s;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: l, rowCountBySection: [e, n, i] };
        }, [C, L]),
        U = s.useCallback(() => S.current?.getSectionDescriptors()[2]?.offset.top ?? w, [w]),
        G = s.useCallback(
            (e) => {
                let t = C[e],
                    n = C[e + 1];
                return t?.type === eC.s.GUILD && null != n && n.type !== eC.s.GUILD;
            },
            [C],
        ),
        {
            railClassName: K,
            isShowingShortcut: J,
            updateScrollState: V,
            getScrollOffsetForIndex: H,
        } = (0, ef.gc)({
            categoryListRef: S,
            categoryCount: C.length,
            hasShortcut: M >= 7,
            getShortcutTop: U,
            hasSeparatorAt: G,
        }),
        B = s.useCallback(
            (e) => {
                (g?.(), e(M), S.current?.scrollTo(U()));
            },
            [U, M, g],
        ),
        z = s.useMemo(
            () =>
                function (e, t) {
                    return (0, i.jsx)(s.Fragment, { children: t }, e);
                },
            [],
        );
    return (0, i.jsx)(eu.A, {
        categoryListRef: S,
        expressionsListRef: n,
        className: r()(t, K),
        store: F.Om,
        categories: C,
        listPadding: ef.yq,
        onScroll: V,
        renderCategoryListItem: R,
        renderSection: z,
        rowCount: C.length,
        categoryHeight: k,
        getScrollOffsetForIndex: H,
        rowCountBySection: D,
        navId: "emoji-picker-categories",
        itemIdPrefix: eb,
        renderListHeader: P,
        listHeaderHeight: L,
        children: (e) =>
            J
                ? (0, i.jsx)(ef.V$, { icon: er.ReactionIcon, label: eA.intl.string(eA.t.dT0ctw), onClick: () => B(e) })
                : null,
    });
};
var eL = n(534514),
    eP = n(834730),
    ek = n(672594),
    eM = n(728655),
    ew = n(802455),
    eD = n(683063),
    eU = n(876798),
    eG = n(343032);
function eF(e) {
    let { checked: t, hasNitro: n, onClick: l, buttonRef: r } = e,
        a = n ? [d.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [o, c] = (0, y.kn)(a),
        [u, m] = s.useState(!1),
        f = s.useRef(void 0);
    (s.useEffect(() => () => clearTimeout(f.current), []),
        s.useEffect(() => {
            o === d.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP &&
                (c(ep.i.DISMISS), (f.current = setTimeout(() => m(!0), 200)));
        }, [o, c]));
    let g = u ? eA.intl.string(eA.t["Osi/uy"]) : t && n ? eA.intl.string(eA.t["5cRA/b"]) : eA.intl.string(eA.t.buV4av);
    return (0, i.jsx)(eD.u, {
        position: "top",
        title: u ? eA.intl.string(eA.t.ORK94p) : void 0,
        body: g,
        asset: (0, i.jsx)(eE.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: u,
        ariaHidden: !0,
        children: (0, i.jsx)("div", {
            ref: r,
            children: (0, i.jsx)(eU.k, {
                icon: eG.SuperReactionIcon,
                pressed: t,
                variant: "icon-only",
                size: "sm",
                "aria-label": eA.intl.string(eA.t.buV4av),
                onClick: () => {
                    (l(), m(!1));
                },
            }),
        }),
    });
}
var eK = n(307731),
    eJ = n(876468);
function eV(e) {
    return `${e}-title`;
}
function eH(e) {
    return `${e}-subtitle`;
}
let eB = function (e) {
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
            showAddEmojiButton: f = !0,
            showOptionsButton: g = !0,
            showSortOptions: h,
            closePopout: E,
            defaultSearchPlaceholder: I,
            isShowingSearchResults: p = !1,
        } = e,
        A = (0, ee.vm)();
    return (0, i.jsxs)("div", {
        className: eJ.wx,
        children: [
            null != n
                ? (0, i.jsxs)("div", {
                      className: eJ.ev,
                      children: [
                          (0, i.jsx)(eL.D, { id: eV(s), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, i.jsx)(eP.E, {
                              id: eH(s),
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: n.subtitle,
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eJ.U1,
                children: [
                    (0, i.jsx)(ek.A, {
                        emojiListRef: r,
                        gridNavigatorId: eC.lq,
                        onKeyDown: a,
                        ref: o,
                        autoFocus: !0,
                        defaultSearchPlaceholder: I ?? (0, j.wT)(l, c),
                        activeDescendant: p ? A : void 0,
                    }),
                    l === eK.EmojiIntention.REACTION
                        ? (0, i.jsx)(eF, { checked: c, hasNitro: u, onClick: d, buttonRef: m })
                        : null,
                    g ? (0, i.jsx)(eM.A, { options: { type: "emoji", showSortOptions: h } }) : null,
                    l !== eK.EmojiIntention.NO_CUSTOM_EMOJI && f
                        ? (0, i.jsx)(ew.A, { channel: t, closePopout: E })
                        : null,
                ],
            }),
        ],
    });
};
var ez = n(8517),
    eW = n(607399),
    e$ = n(393001),
    eZ = n(123292),
    eX = n(646514),
    eY = n(765178),
    eq = n(331322),
    eQ = n(537652),
    e0 = n(962125),
    e1 = n(856459),
    e2 = n(240864),
    e3 = n(526292),
    e5 = n(89366),
    e8 = n(694080),
    e4 = n(82498),
    e6 = n(202639),
    e7 = n(414872),
    e9 = n(521440),
    te = n(690521),
    tt = n(463057),
    tn = n(240248),
    ti = n(814174),
    ts = n(546117),
    tl = n(37925),
    tr = n(182694),
    ta = n(914374),
    to = n(462887),
    tc = n(559106),
    tu = n(304072),
    td = n(736653),
    tm = n(189551),
    tf = n(594061),
    tg = n(771104),
    th = n(612324),
    tE = n(442433),
    tI = n(7584),
    tp = n(147421),
    tA = n(71393),
    tx = n(723702),
    ty = n(109365),
    t_ = n(140735),
    tj = n(336615),
    tN = n(486020),
    tC = n(348601);
let tS = es().memoize(
        (e) =>
            `${e * eK.he.NonDiversityPerRow}px ${e * Math.ceil(tI.Ay.numNonDiversitySprites / eK.he.NonDiversityPerRow)}px`,
    ),
    tb = es().memoize(
        (e) => `${e * eK.he.DiversityPerRow}px ${e * Math.ceil(tI.Ay.numDiversitySprites / eK.he.DiversityPerRow)}px`,
    ),
    tv = new Set(),
    tO = new Set(),
    tT = new Set(),
    tR = s.memo(function (e) {
        let t,
            { emoji: l, size: r, surrogateCodePoint: a, allowAnimatedEmoji: o, "aria-label": c } = e,
            u = l.type === P.i.UNICODE && !0 === l.useSpriteSheet ? l : null,
            d =
                null == u
                    ? null
                    : u.hasDiversity
                      ? n(12303)(`./spritesheet-${a}-${r}.png.js`).default
                      : n(145519)(`./spritesheet-emoji-${r}.png.js`).default,
            m =
                ((t = s.useCallback(
                    (e) =>
                        null == d
                            ? () => {}
                            : (tT.add(e),
                              tv.has(d) ||
                                  tO.has(d) ||
                                  (tO.add(d),
                                  !(async function (e) {
                                      let t = new Image();
                                      ((t.src = e),
                                          await Promise.allSettled([t.decode()]),
                                          tO.delete(e),
                                          tv.add(e),
                                          tT.forEach((e) => e()));
                                  })(d)),
                              () => {
                                  tT.delete(e);
                              }),
                    [d],
                )),
                s.useSyncExternalStore(t, () => null == d || tv.has(d)));
        if (null != u && null != d) {
            let e, t, n, s;
            return (0, i.jsx)("div", {
                className: tC.x,
                style:
                    ((e = u.index ?? 0),
                    (n = (-e % (t = u.hasDiversity ? eK.he.DiversityPerRow : eK.he.NonDiversityPerRow)) * r),
                    (s = -Math.floor(e / t) * r),
                    {
                        backgroundImage: `url('${d}')`,
                        backgroundPosition: `${n}px ${s}px`,
                        backgroundSize: u.hasDiversity ? tb(r) : tS(r),
                        height: r,
                        width: r,
                    }),
                [tj.J]: !m || void 0,
                children: (0, i.jsx)(t_.A, { children: c }),
            });
        }
        let f = null == l.id ? l.url : tN.Ay.getEmojiURL({ id: l.id, animated: o && l.animated, size: 48 });
        return null == f ? null : (0, i.jsx)(tj.A, { "aria-label": c, src: f, size: r, alt: (0, te.N)(l) ?? "" }, f);
    });
var tL = n(126600),
    tP = n(840508);
let tk = "EXPRESSION_PICKER_FAVORITE_EMOJI";
var tM = n(522174),
    tw = n(814750),
    tD = n(510366),
    tU = n(310774);
function tG(e) {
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
            isDropTarget: f = !1,
            size: g,
            surrogateCodePoint: h,
            allowAnimatedEmoji: E,
            inNitroLockedSection: I,
            ref: p,
            ...A
        } = e,
        x = (0, u.bG)([tA.A], () => (t.type === P.i.GUILD ? tA.A.getGuild(t.guildId) : void 0), [t]),
        y = (0, te.N)(t);
    x?.name != null && (y = eA.intl.formatToPlainString(eA.t["nXv4/B"], { names: y, guildName: x.name }));
    let _ = n ? eA.intl.formatToPlainString(eA.t["9FI9Z0"], { names: y }) : y,
        j = o ? `${_}, ${eA.intl.string(tM.default.q1D42l)}` : _,
        N = o && !I;
    return (0, i.jsx)(tc.vN, {
        children: (0, i.jsxs)("button", {
            ...A,
            className: r()(tU._X, tD._, {
                [tU.lG]: s,
                [tU.Lh]: l,
                [tU.Bx]: a,
                [tU.XC]: m,
                [tU.AC]: f,
                [tw.O]: N,
                [tU.TV]: c,
            }),
            "data-dnd-name": d ? y : void 0,
            "data-type": J.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: p,
            children: [
                (0, i.jsx)(tR, { "aria-label": j, emoji: t, size: g, surrogateCodePoint: h, allowAnimatedEmoji: E }),
                N ? (0, i.jsx)(ty.A, {}) : null,
            ],
        }),
    });
}
function tF(e) {
    let { ref: t, ...n } = e,
        {
            isDragging: l,
            isDropTarget: r,
            connect: a,
        } = (function (e) {
            let t = (0, f.oF)(e),
                [{ isDragging: n }, i] = (0, tL.i)(
                    () => ({
                        type: tk,
                        item: () => ({ emoji: e, favoriteKey: t }),
                        isDragging: (e) => e.getItem()?.favoriteKey === t,
                        collect: (e) => ({ isDragging: e.isDragging() }),
                    }),
                    [e, t],
                ),
                [{ isDropTarget: l }, r] = (0, tP.H)(
                    () => ({
                        accept: tk,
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
        o = (0, th.A)(a, t ?? null);
    return (0, i.jsx)(tG, { ...n, ref: o, isReorderable: !0, isDragging: l, isDropTarget: r });
}
function tK(e) {
    let {
            descriptor: t,
            emojiItemKey: l,
            isInspected: r,
            rowIndex: a,
            channelGuildId: o,
            onInspect: c,
            onSelect: d,
            isScrolling: m,
            isUsingKeyboardNavigation: f,
            showEmojiFavoriteTooltip: g,
            surrogateCodePoint: h,
            getEmojiItemProps: E,
            isMediumSize: I,
            isLargeSize: p,
            pulseItemKey: A,
            allowAnimatedEmoji: x,
            setPulseItemKey: y,
            messageId: _,
            isBurstReaction: j,
            rowPosition: N,
            inNitroLockedSection: C,
            canReorderFavorites: S,
        } = e,
        [b, v] = s.useState(""),
        O = (0, u.bG)([eo.Ay], () => eo.Ay.useReducedMotion),
        T = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(o), [o]),
        R = s.useRef(null),
        { emoji: k, size: M, isDisabled: w, columnIndex: D, category: U } = t,
        G = S && U === eC.s.FAVORITES && !w;
    function F() {
        m.current || f.current || c(t);
    }
    let { ref: K, tabIndex: J, onFocus: V, ...H } = E(D, a) ?? {},
        z =
            b !== `${D}:${a}`
                ? (0, i.jsx)(G ? tF : tG, {
                      ref: K,
                      emoji: k,
                      isFavorite: T.isFavoriteEmojiWithoutFetchingLatest(k),
                      isLargeSize: p,
                      isMediumSize: I,
                      isInspected: r,
                      isDisabled: w,
                      showPulse: A === l,
                      allowAnimatedEmoji: x,
                      onFocus: V ?? F,
                      onMouseMove: F,
                      onClick: (e) => {
                          if (
                              null != R.current &&
                              null != N &&
                              null != _ &&
                              !e.shiftKey &&
                              null != k.name &&
                              j &&
                              !O &&
                              x
                          ) {
                              let e = null == k.id ? tI.Ay.convertNameToSurrogate(k.name) : k.name,
                                  t = R.current.getBoundingClientRect();
                              ((t.x = N.x + (D + 1) * M), v(`${D}:${a}`), (0, tp.h)(_, e, k.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || f.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !L.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(k) &&
                                  y(l),
                                  (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP),
                                  d(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                          })(e);
                      },
                      onContextMenu: function (e) {
                          (0, tE.L3)(e, async () => {
                              let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                  n.bind(n, 233503),
                              );
                              return (t) => (0, i.jsx)(e, { ...t, showFavoriteOnly: k.type === P.i.PACK });
                          });
                      },
                      tabIndex: J,
                      size: M,
                      surrogateCodePoint: h,
                      inNitroLockedSection: C,
                  })
                : null;
    return (0, s.createElement)(
        "li",
        { ...H, key: l, ref: R },
        g
            ? (0, i.jsx)(eg.m, {
                  text: eA.intl.formatToPlainString(eA.t.glqNsf, { key: (0, tx.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: z,
              })
            : z,
    );
}
let tJ = (e) => {
    let {
            emojiDescriptors: t,
            emojiSize: l,
            onSelect: a,
            onInspect: o,
            surrogateCodePoint: c,
            getEmojiItemProps: u,
            getEmojiRowProps: d,
            isScrolling: m,
            isUsingKeyboardNavigation: f,
            rowIndex: g,
            allowAnimatedEmoji: h,
            showEmojiFavoriteTooltip: E,
            channelGuildId: I,
            category: p,
            messageId: A,
            isBurstReaction: x,
            inNitroLockedSection: y,
            canReorderFavorites: _,
            handleScrollUpOnSectionCollapse: j,
        } = e,
        N = n(619508),
        C = n(404828),
        S = n(600003),
        b = n(318121),
        v = n(443336),
        T = n(258901),
        R = n(135974),
        L = n(8013),
        k = (0, td.Ay)(),
        M = F.Om.getState(),
        [w, D] = s.useState(M.inspectedExpressionPosition),
        [G, K] = (0, tu.A)(null, 300),
        J = s.useRef(null);
    (s.useEffect(
        () =>
            F.Om.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => D(e),
            ),
        [],
    ),
        s.useEffect(() => {
            tf.bW.loadIfNecessary();
        }, []));
    let V = l === eC.as.LARGE,
        H = l === eC.as.MEDIUM;
    function B(e, t) {
        return null != w.source && w.rowIndex === e && w.columnIndex === t;
    }
    function z(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case O.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: l } = e,
                    c = B(n, l),
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, to.M)(k)
                                ? T
                                : L
                            : (0, to.M)(k)
                              ? N
                              : C
                        : c
                          ? (0, to.M)(k)
                              ? v
                              : R
                          : (0, to.M)(k)
                            ? S
                            : b,
                    h = eA.intl.string(e.sectionCollapsedToThreeRows ? eA.t.NZI2Zk : eA.t["/K2RDH"]);
                return (function () {
                    let {
                            onMouseEnter: n,
                            onMouseLeave: l,
                            handleSelect: a,
                            icon: c,
                            ariaLabel: d,
                            shouldShowRoundHighlight: h,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { visibleRowIndex: E, columnIndex: I } = e,
                        { ref: p, tabIndex: A, onFocus: x, ...y } = u(I, g) ?? {},
                        _ = B(E, I);
                    function j() {
                        m.current || f.current || o(e);
                    }
                    return (0, s.createElement)(
                        "li",
                        { ...y, key: t },
                        (0, i.jsx)(tc.vN, {
                            children: (0, i.jsx)("button", {
                                "aria-label": d,
                                ref: p,
                                className: r()(tU._X, { [tU.lG]: V, [tU.Lh]: H, [tU.Bx]: _ && !h, [tU.TV]: G === t }),
                                onFocus: x ?? j,
                                onMouseOver: j,
                                onMouseEnter: n,
                                onMouseLeave: l,
                                onClick: a,
                                tabIndex: A,
                                children: c,
                            }),
                        }),
                    );
                })({
                    handleSelect: function (t) {
                        e.type !== O.bm.EXPAND_OR_COLLAPSE_EMOJIS ||
                            (t.stopPropagation(),
                            m.current ||
                                f.current ||
                                (a(e, { isFinalSelection: !0, toggleFavorite: !1 }),
                                (0, tm.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                Y.default.track(eN.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, i.jsx)("img", { className: tU.Kk, src: d, alt: "" }),
                    ariaLabel: h,
                    shouldShowRoundHighlight: !0,
                });
            }
            case O.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: s } = e,
                    l = B(s, n);
                return (0, i.jsx)(
                    tK,
                    {
                        rowIndex: g,
                        descriptor: e,
                        emojiItemKey: t,
                        isInspected: l,
                        isScrolling: m,
                        isUsingKeyboardNavigation: f,
                        surrogateCodePoint: c,
                        allowAnimatedEmoji: h,
                        onSelect: a,
                        onInspect: o,
                        channelGuildId: I,
                        getEmojiItemProps: u,
                        isMediumSize: H,
                        isLargeSize: V,
                        pulseItemKey: G,
                        setPulseItemKey: K,
                        showEmojiFavoriteTooltip: E,
                        messageId: A,
                        isBurstReaction: x,
                        rowPosition: J?.current?.getBoundingClientRect(),
                        inNitroLockedSection: y,
                        canReorderFavorites: _,
                    },
                    t,
                );
            }
        }
    }
    function W(e) {
        return (0, i.jsx)("ul", {
            ...d(g),
            className: r()(tU.ND, { [tU.HO]: V, [tU.X$]: H }),
            ref: J,
            children: e.map(z),
        });
    }
    if (p !== eC.s.TOP_GUILD_EMOJI) return W(t);
    let $ = t.filter(
            (e) =>
                e.subCategory === eC.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === P.i.GUILD &&
                    !U.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        Z = t.filter(
            (e) =>
                e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === P.i.GUILD &&
                U.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
        );
    return 0 === Z.length
        ? W(t)
        : (0, i.jsxs)("div", {
              className: tU.Ng,
              children: [
                  (0, i.jsx)("div", { className: r()(tU.V6, { [tU.$3]: 0 === $.length }), children: W($) }),
                  (0, i.jsxs)("div", {
                      className: tU.bc,
                      children: [
                          (0, i.jsx)("div", {
                              className: r()(tU.eE, { [tU.eM]: 1 === Z.length, [tU.Wk]: $.length > 0 }),
                              children: W(Z),
                          }),
                          (0, i.jsxs)("div", {
                              className: r()(tU.lD, { [tU.EI]: V, [tU.qU]: H, [tU.Wk]: $.length > 0 }),
                              children: [
                                  (0, i.jsx)(tg.A, { foreground: tU.rI }),
                                  (0, i.jsx)(eP.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-overlay-light",
                                      children: eA.intl.string(eA.t.y2b7CA),
                                  }),
                              ],
                          }),
                      ],
                  }),
              ],
          });
};
var tV = n(627167),
    tH = n(682901),
    tB = n(650583),
    tz = n(524177),
    tW = n(703305),
    t$ = n(315584);
let tZ = 0;
function tX() {
    0 !== tZ && (window.cancelAnimationFrame(tZ), (tZ = 0));
}
let tY = e1.D + (0, tn.xI)(eX.A.space.PX_10),
    tq = tY + 8,
    tQ = s.memo(function (e) {
        let t,
            n,
            {
                diversitySurrogate: l,
                emojiGrid: a,
                emojiListRef: o,
                emojiSize: c,
                onEmojiSelect: d,
                onRemovePack: m,
                onViewEmojiPacks: f,
                showEmojiPacksDiscovery: g,
                onDismissEmojiPacksDiscovery: E,
                setUpsellConfigs: I,
                sectionDescriptors: A,
                rowCountBySection: y,
                collapsedSections: _,
                setCollapsedSections: N,
                getEmojiItemProps: C,
                getEmojiRowProps: S,
                rowCount: b,
                isUsingKeyboardNavigation: v,
                channelGuildId: T,
                messageId: R,
                isBurstReaction: L,
                canReorderFavorites: P,
            } = e,
            M = (0, k.H)("emoji_picker_list"),
            w = (0, K.RQ)((e) => e.searchQuery),
            D = "" !== w,
            U = g && null != f,
            G = 0;
        U && (G = D ? tq : tY);
        let H = s.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), E(e));
                },
                [o, E],
            ),
            z = s.useCallback(
                () =>
                    U && null != f
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(t$.cn, { [t$.tY]: D }),
                                  onKeyDown: (e) => {
                                      e.key !== tB.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(e1.A, { onViewEmojiPacks: f, onDismiss: H }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [U, D, f, H],
            ),
            W = s.useRef(!1),
            Z = F.Om.useStore((e) => e.activeCategoryIndex),
            Q = $.Sf.useSetting(),
            ee = (0, u.bG)([X.default], () => X.default.getCurrentUser()),
            et = (0, q.ki)(ee),
            { location: en } = (0, h.p)(),
            { analyticsLocations: ei } = (0, x.Ay)(),
            [el, er] = s.useState(!1),
            {
                listPadding: ea,
                renderRow: eo,
                renderSection: eu,
                renderSectionHeader: ed,
                renderSectionFooter: ef,
                sectionHeaderHeight: eg,
                sectionFooterHeight: eh,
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
                        setCollapsedSections: f,
                        getEmojiItemProps: g,
                        getEmojiRowProps: E,
                        isScrolling: I,
                        isUsingKeyboardNavigation: p,
                        allowAnimatedEmoji: A,
                        channelGuildId: x,
                        messageId: y,
                        isBurstReaction: _,
                        canReorderFavorites: N,
                        emojiListRef: C,
                        hasListHeader: S,
                    } = e,
                    b = (0, h.p)(),
                    v = s.useMemo(() => ("" !== n ? e$.A.convert.toCodePoint(n) : ""), [n]),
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
                    {
                        toggleSection: L,
                        isHeaderCollapsed: P,
                        getSectionClassName: k,
                    } = (0, tr.Ay)({ listRef: C, collapsedSections: t, setCollapsedSections: f }),
                    M = s.useCallback(
                        function (e) {
                            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                n = m.findIndex((t) => t.sectionId === e),
                                i = L(e, n);
                            null != t &&
                                Y.default.track(eN.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                    location: b.location,
                                    tab: eS.kx.EMOJI,
                                    collapsed: !i,
                                    guild_id: t.id,
                                });
                        },
                        [b, m, L],
                    ),
                    w = s.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === O.bm.EMOJI ? (0, te.N)(e.emoji) : e.name;
                        (tX(),
                            (tZ = window.requestAnimationFrame(() => {
                                (F.Om.setInspectedExpressionPosition(t, n, J.t.MOUSE_EVENT),
                                    F.Om.setSearchPlaceholder(i),
                                    (tZ = 0));
                            })));
                    }, []),
                    D = (0, u.bG)([B.HP], () => B.HP.hasHotspot(B._2.FAVORITE_EMOJI_TOOLTIP), []),
                    U = s.useMemo(
                        () =>
                            es().memoize((e, t) => {
                                let n = l[e],
                                    s = m[t.sectionIndex];
                                return (0, i.jsx)(
                                    tJ,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: a,
                                        surrogateCodePoint: v,
                                        onInspect: w,
                                        onSelect: o,
                                        getEmojiItemProps: g,
                                        getEmojiRowProps: E,
                                        isScrolling: I,
                                        isUsingKeyboardNavigation: p,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: D,
                                        channelGuildId: x,
                                        category: s.sectionId,
                                        messageId: y,
                                        isBurstReaction: _,
                                        inNitroLockedSection: s.isNitroLocked,
                                        canReorderFavorites: N,
                                        handleScrollUpOnSectionCollapse: function () {
                                            C.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [l, m, a, v, w, o, g, E, I, p, A, D, x, y, _, N, C],
                    );
                s.useEffect(() => () => U.cache?.clear?.(), [U]);
                let G = s.useMemo(
                        () =>
                            es().memoize((e) => {
                                let t = m[e];
                                if (null == t) return;
                                let { guild: n, pack: s, categoryId: l, type: a, sectionId: o } = t;
                                if (a === eC.s.SEARCH_RESULTS) return;
                                let u = (function (e) {
                                        let { type: t, guild: n, categoryId: s } = e;
                                        return t === eC.s.PACK
                                            ? (0, i.jsx)(eE.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === eC.s.GUILD
                                              ? null == n
                                                  ? null
                                                  : (0, i.jsx)(em.A, {
                                                        guild: n,
                                                        size: 16,
                                                        shouldAnimate: !1,
                                                        className: tz.I4,
                                                    })
                                              : null == s
                                                ? null
                                                : (0, i.jsx)(ec.A, {
                                                      categoryId: s,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(t),
                                    d = s?.name ?? n?.name;
                                null != l && (d = (0, j.Nu)(l, n?.name));
                                let f = P(o),
                                    g =
                                        f && null != t.previewEmojis
                                            ? (0, i.jsx)(ta.A, { emojis: t.previewEmojis, totalCount: t.count })
                                            : null,
                                    h =
                                        a === eC.s.PACK
                                            ? (0, i.jsx)(eZ.Q, {
                                                  text: eA.intl.string(ex.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eA.intl.string(ex.default["2zxYCx"])} ${s.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== tB.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(s.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    ts.A,
                                    {
                                        className: r()(tz.ln, tW.bV),
                                        icon: u,
                                        isCollapsed: f,
                                        collapsedPreview: g,
                                        onClick: () => M(o, n),
                                        trailing: h,
                                        children: d,
                                    },
                                    o,
                                );
                            }),
                        [m, P, M, c],
                    ),
                    K = (0, e3.k0)(),
                    V = s.useCallback(
                        (e, n) => {
                            let s = m[e],
                                l = R(e),
                                a = T(e),
                                o = 0 === e ? s.isNitroLocked : R(e - 1),
                                c = s.type === eC.s.PACK && 0 === s.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    [tr.uQ]: e,
                                    className: r()(t$.Wy, tz.uW, k(s.sectionId), {
                                        [t$.YD]: e === m.length - 1,
                                        [t$.jl]: t.has(s.sectionId) || c,
                                        [tW.ES]: s.isNitroLocked,
                                        [tW.yW]: o,
                                        [tW.Mk]: a,
                                        [t$.T5]: l || a,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, k, R, T],
                    ),
                    H = s.useCallback(
                        (e) =>
                            R(e)
                                ? K
                                    ? (0, i.jsx)(
                                          "div",
                                          { [tr.zZ]: !0, children: (0, i.jsx)(e7.a, {}) },
                                          "nitro-start-divider",
                                      )
                                    : (0, i.jsx)(tl.p, {}, "nitro-start-divider")
                                : T(e)
                                  ? (0, i.jsx)(tl.v, {}, "nitro-end-divider")
                                  : null,
                        [R, T, K],
                    ),
                    z = s.useCallback((e) => (R(e) ? 41 : 33 * !!T(e)), [R, T]);
                return {
                    listPadding: s.useMemo(() => ["" === d || S ? 0 : 8, 0, 72, 0], [d, S]),
                    renderRow: U,
                    renderSection: V,
                    renderSectionHeader: G,
                    renderSectionFooter: H,
                    sectionHeaderHeight: s.useCallback((e) => 40 * (m[e].type !== eC.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: z,
                };
            })({
                collapsedSections: _,
                diversitySurrogate: l,
                emojiGrid: a,
                emojiSize: c,
                onEmojiSelect: d,
                onRemovePack: m,
                searchQuery: w,
                sectionDescriptors: A,
                setCollapsedSections: N,
                getEmojiItemProps: C,
                getEmojiRowProps: S,
                isScrolling: W,
                isUsingKeyboardNavigation: v,
                allowAnimatedEmoji: Q,
                channelGuildId: T,
                messageId: R,
                isBurstReaction: L,
                canReorderFavorites: P,
                emojiListRef: o,
                hasListHeader: U,
            }),
            eI = (0, V.Fk)({
                activeCategoryIndex: Z,
                isScrolling: W,
                listRef: o,
                onActiveCategoryIndexChange: function (e) {
                    "" === w && F.Om.setActiveCategoryIndex(e);
                },
                scrollOffset: +!!M,
                searchQuery: w,
                disableForSearch: !1,
            });
        (0, V.FV)({ searchQuery: w, activeCategoryIndex: Z, listRef: o });
        let ep = s.useCallback(
                (e) => {
                    (eI(e),
                        t0({
                            emojiListRef: o,
                            sectionDescriptors: A,
                            scrollTop: e,
                            searchQuery: w,
                            setShowUpsell: er,
                        }));
                },
                [eI, o, A, w, er],
            ),
            ey = A.length > 0;
        (s.useEffect(() => {
            el &&
                (Y.default.track(eN.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tH.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, e8.sq)(eN.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, e4.uq)(tH.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, el]),
            s.useEffect(() => {
                "" !== w && er(!1);
            }, [w]));
        let e_ = s.useRef(null);
        s.useEffect(
            () => (
                clearTimeout(e_.current),
                (e_.current = setTimeout(() => {
                    (ey
                        ? eY.O.announce(eA.intl.string(eA.t.uZ4F2O), "polite")
                        : eY.O.announce(eA.intl.string(eA.t.IxxiKF), "assertive"),
                        (e_.current = null));
                }, 200)),
                () => {
                    clearTimeout(e_.current);
                }
            ),
            [ey, w],
        );
        let ej = (0, i.jsx)(eP.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eA.intl.string(eA.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: t$.AD,
            children: [
                ey
                    ? (0, i.jsx)(e0.A, {
                          role: "none presentation",
                          className: t$.p_,
                          listPadding: ea,
                          renderListHeader: U ? z : void 0,
                          listHeaderHeight: U ? G : void 0,
                          onScroll: ep,
                          renderRow: eo,
                          renderSection: eu,
                          renderSectionHeader: ed,
                          renderSectionFooter: ef,
                          rowCount: b,
                          rowCountBySection: y,
                          rowHeight: c + 8 + 2,
                          sectionHeaderHeight: eg,
                          sectionFooterHeight: eh,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : U
                      ? (0, i.jsxs)(eq.B, {
                            className: t$.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [z(), (0, i.jsx)(eQ.A, { message: ej, className: t$.XE })],
                        })
                      : (0, i.jsx)(eQ.A, { message: ej, className: t$.BZ }),
                et || eW.Fr
                    ? null
                    : (0, i.jsx)(ti.A, {
                          children: (0, i.jsx)(e6.d, {
                              className: tW.Kv,
                              showUpsell: el,
                              text:
                                  ((t = (0, tt.Dd)(tH.PremiumTypes.TIER_2)),
                                  eA.intl.format(eA.t.gMVjeS, {
                                      nitroTierName: t,
                                      onClick: () => {
                                          I({ type: O.a2.PREMIUM, emojiDescriptor: void 0 });
                                      },
                                  })),
                              button: ((n = (0, e5.qD)()), (0, tt.LE)(n, tH.pe.TIER_2) ?? eA.intl.string(eA.t.BmJkbd)),
                              buttonAnalyticsObject: { section: eN.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, i.jsx)(e9.l, {
                                  size: "sm",
                                  className: tW.ij,
                                  location: p.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                              }),
                          }),
                      }),
            ],
        });
    }),
    t0 = es().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: s, setShowUpsell: l } = e;
            l(
                (0, e2.s)({ listRef: t, searchQuery: s, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var t1 = n(580055);
let t2 = eC.as.MEDIUM,
    t3 = new Set([eC.s.GUILD, eC.s.PACK, eC.s.UNICODE, eC.s.FAVORITES, eC.s.RECENT]);
function t5(e) {
    return e.stopPropagation();
}
function t8() {
    (tX(), (0, Q.Uf)(F.Om));
}
function t4(e) {
    (0, Q.J2)(e) && t8();
}
function t6(e, t) {
    F.Om.setInspectedExpressionPosition(e, t, J.t.GRID_NAVIGATOR_EVENT);
}
let t7 = o()(j.bo, 200),
    t9 = o()(j.Wi, 200),
    ne = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nt = [d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nn = [],
    ni = s.memo(function (e) {
        let t,
            n,
            l,
            a,
            {
                pickerIntention: o,
                channel: Q,
                closePopout: ei,
                hasTabWrapper: es = !1,
                onSelectEmoji: el,
                containerWidth: er,
                guildId: ea,
                onNavigateAway: eo,
                persistSearch: ec,
                analyticsOverride: eu = ne,
                messageId: ed,
                showAddEmojiButton: em,
                showOptionsButton: ef,
                showOnlyUnicode: eg = !1,
                headerLead: eh,
                ref: eE,
                combinedSearch: eI,
                defaultSearchPlaceholder: eA,
                isViewingEmojiPacks: ex,
                onViewEmojiPacksChange: ey,
            } = e,
            [e_, ej] = s.useState(null),
            eS = s.useRef(""),
            eb = (0, K.RQ)((e) => e.searchQuery),
            ev = s.useRef(null),
            eO = s.useRef(null),
            eT = s.useRef(null),
            eL = (0, k.H)("emoji_picker") && !eg && (0, b.z)(o);
        s.useEffect(() => {
            eL && (0, M.Fp)();
        }, [eL]);
        let [eP, ek] = s.useState(!1),
            eM = eL && (ex ?? eP),
            ew = ey ?? ek,
            eD = s.useCallback(() => {
                ((0, K.Ri)(""), ew(!0));
            }, [ew]),
            eU = s.useRef(null),
            eG = s.useRef(null),
            eF =
                ((t = s.useRef(!1)),
                (n = s.useCallback(() => {
                    t.current = eU.current?.contains(document.activeElement) === !0;
                }, [eU])),
                (l = s.useRef(eM)),
                s.useEffect(() => {
                    (l.current && !eM && t.current && eT.current?.focus(), (t.current = !1), (l.current = eM));
                }, [eM, eT]),
                n),
            eW = s.useCallback(() => {
                (eF(), ew(!1));
            }, [eF, ew]),
            [e$, eZ] = (0, y.kn)(eL && !eM ? nt : nn),
            eX = e$ === d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eY = s.useCallback(
                (e) => {
                    (e === ep.i.USER_DISMISS && eT.current?.focus(), eZ(e));
                },
                [eZ],
            ),
            eq = s.useCallback((e) => {
                (eT.current?.focus(), (0, M.M5)(e));
            }, []),
            eQ = (0, D.A)(eL),
            e0 = (0, u.bG)([Z.A], () => (null == Q && null != ea ? Z.A.getDefaultChannel(ea) : null), [Q, ea]),
            e1 = Q ?? e0,
            e2 = e1?.getGuildId() ?? ea ?? null,
            [e3, e5] = s.useState(!1),
            e8 = s.useRef(null),
            e4 = X.default.getCurrentUser(),
            e6 = (0, q.ki)(e4),
            e7 = e3 && e6,
            { location: e9 } = (0, h.p)(),
            { page: te, section: tt, object: tn, openPopoutType: ti, popoutLocation: ts } = eu,
            tl = s.useMemo(() => ({ ...e9, section: tt ?? eN.JJy.EMOJI_PICKER_POPOUT }), [e9, tt]),
            { analyticsLocations: tr } = (0, x.Ay)(p.A.EMOJI_PICKER),
            ta = (0, t1.M)(o, e2, eg),
            to = (0, u.bG)([W.Ay], () => W.Ay.emojiPickerSortOrder),
            tc = ta ? to : tV.h.DEFAULT,
            tu = (0, u.bG)([L.Ay], () =>
                (0, en.P5)(tc)
                    ? o === eK.EmojiIntention.REACTION
                        ? L.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : L.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : en.Bi,
            ),
            td = s.useCallback((e, t) => (t3.has(t.type) ? (0, t1.A)(e, tc, tu) : e), [tc, tu]),
            { diversitySurrogate: tm } = (0, u.cf)([L.Ay], () => ({ diversitySurrogate: L.Ay.diversitySurrogate })),
            tf = null != eI,
            tg = tf && "" !== eb,
            th = (0, j.sL)(tf ? "" : eb, e1, o, eg),
            tE = s.useCallback(() => eT.current?.focus(), [eT]);
        (0, et.A)(tg, tE);
        let tI = null == th ? 0 : th.locked.length + th.unlocked.length,
            tp = $.iM.useSetting(),
            tA = s.useMemo(() => new Set(tp), [tp]),
            tx = s.useCallback((e) => {
                $.iM.updateSetting(Array.from(e));
            }, []),
            ty = (0, V.oV)({
                gridWrapperRef: ev,
                containerWidth: er,
                showingEmptyState: tg,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: t_,
                sectionDescriptors: tj,
                emojiGrid: tN,
                columnCounts: tC,
            } = (0, O.wu)({
                gridWidth: ty,
                fallbackGuildId: e2,
                channel: e1,
                pickerIntention: o,
                emojiSearchResults: th,
                collapsedSections: tA,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: t2,
                pinnedPacks: eQ,
                showOnlyUnicode: eg,
                sortSectionEmojis: tc === tV.h.DEFAULT ? void 0 : td,
            }),
            { newlyAddedEmojis: tS } = (0, C.A)(e2, o);
        (0, N.y)({ intention: o, isBurstReaction: e3, analyticsObject: tn });
        let tb = s.useCallback(() => {
            let e = tS.length > 0 ? tS[0].id : null;
            ((0, G.uV)(e2, e), (0, N.A)({ intention: o, isBurstReaction: e3, analyticsObject: tn }));
        }, [tS, e2, o, e3, tn]);
        s.useImperativeHandle(eE, () => ({ onPickerOpen: tb }), [tb]);
        let tv = s.useCallback(() => {
                (ei(),
                    eo?.(),
                    (0, z.A)({
                        subscriptionTier: tH.pe.TIER_2,
                        analyticsLocations: [...tr, p.A.EMOJI_PACKS],
                        analyticsObject: { ...tl, object: eN.ZSU.EMOJI },
                    }));
            }, [tl, tr, ei, eo]),
            tO = (0, O.Mq)({
                pickerIntention: o,
                selectedChannel: e1,
                fallbackGuildId: e2,
                closePopout: ei,
                onSelectEmoji: el,
                setUpsellConfigs: (e) => {
                    e?.type === O.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === P.i.PACK ? tv() : ej(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eb
                        ? (0, j.Wf)({
                              emoji: e.emoji,
                              location: { ...tl, object: eN.ZSU.EMOJI },
                              searchQuery: eb,
                              isLocked: null != t,
                              intention: o,
                              messageId: ed,
                          })
                        : (0, j._7)({
                              emoji: e.emoji,
                              location: { ...tl, object: tn ?? eN.ZSU.EMOJI, ...(null != te && { page: te }) },
                              pickerIntention: o,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === eC.tm.NEWLY_ADDED_EMOJI && U.A.isNewerThanLastSeen(e2, e.emoji.id),
                              isBurstReaction: e3,
                              messageId: ed,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, j.C5)({ emoji: e.emoji, location: { ...tl, object: eN.ZSU.EMOJI } });
                },
            }),
            tT = s.useCallback(() => {
                (ei(), eo?.());
            }, [ei, eo]),
            {
                getItemProps: tR,
                getRowProps: tL,
                gridContainerProps: tP,
                handleGridContainerKeyDown: tk,
                isUsingKeyboardNavigation: tM,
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
                    g = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(d), [d]),
                    h = s.useCallback(
                        (e, i) => {
                            if (e.type === O.bm.EMOJI) {
                                if (e.emoji.type === P.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (g.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, f.Sw)(e.emoji)
                                        : ((0, j.C5)({ emoji: e.emoji, location: { ...t, object: eN.ZSU.EMOJI } }),
                                          (0, f.V4)(e.emoji)));
                                let s = {
                                    page: null != d ? eN.liQ.GUILD_CHANNEL : eN.liQ.DM_CHANNEL,
                                    section: eN.JJy.EMOJI_PICKER_POPOUT,
                                    object: eN.ZSU.EMOJI,
                                };
                                (m &&
                                    (s = {
                                        page: null != d ? eN.liQ.GUILD_CHANNEL : eN.liQ.DM_CHANNEL,
                                        section: eN.JJy.EMOJI_PICKER_POPOUT,
                                        object: eN.ZSU.EMOJI,
                                    }),
                                    (0, j._7)({
                                        emoji: e.emoji,
                                        location: s,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                                            U.A.isNewerThanLastSeen(d, e.emoji.id),
                                    }),
                                    l({ emoji: e.emoji, willClose: !i.shiftKey, isBurst: m }));
                            }
                        },
                        [l, r, d, n, g, t, m],
                    ),
                    {
                        gridDispatch: E,
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: y,
                    } = (0, V.Ff)({
                        columnCounts: i,
                        gridNavigatorId: eC.lq,
                        itemGrid: a,
                        itemList: o,
                        onGridNavigatorItemSelect: h,
                        onGridNavigatorPositionChange: t6,
                    });
                return (
                    s.useEffect(
                        () =>
                            F.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: i } = e;
                                    i !== J.t.GRID_NAVIGATOR_EVENT && E({ type: c.n.SET_FOCUSED_POSITION, x: t, y: n });
                                },
                            ),
                        [E],
                    ),
                    {
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: y,
                    }
                );
            })({
                pickerIntention: o,
                analyticsLocation: tl,
                columnCounts: tC,
                onSelectEmoji: el,
                onSelectPackEmoji: tO,
                emojiGrid: tN,
                emojiList: eO,
                channelGuildId: e2,
                isBurstReaction: e7,
            });
        (((e, t) => {
            let [n, i] = s.useState(null);
            (s.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                s.useEffect(() => {
                    i(F.Om.getState().activeCategoryIndex);
                }, [e]));
        })(er, eO),
            s.useLayoutEffect(() => {
                eT.current?.focus();
            }, [er, eT]),
            s.useEffect(() => {
                eM && "" !== eb && ew(!1);
            }, [eM, eb, ew]),
            s.useEffect(() => {
                ec || (0, K.Ri)("");
            }, [ec]),
            s.useEffect(
                () => (
                    Y.default.track(eN.HAw.OPEN_POPOUT, {
                        type: ti ?? "Emoji Picker",
                        guild_id: e2,
                        location: ts,
                        ...(0, A.dI)(e1),
                    }),
                    () => {
                        (t7.cancel(), t9.cancel());
                    }
                ),
                [ti, e2, ts, e1],
            ),
            (0, E.Ay)(() => ((0, j.V$)({ intention: o, location: tl }), (eS.current = eb), F.Om.resetStoreState)),
            s.useEffect(() => () => (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP), []),
            s.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = F.Om.getState().inspectedExpressionPosition;
                tN[t]?.[e] == null && 0 !== e && F.Om.setInspectedExpressionPosition(0, 0);
            }, [tN]),
            s.useEffect(() => {
                if (("" === eS.current && "" !== eb && (0, j.EG)(tl, o), "" !== eb && eS.current !== eb && !tf)) {
                    let e = F.Om.getAnalyticsId();
                    0 === tI
                        ? t7({ location: tl, searchQuery: eb, intention: o, loadId: e })
                        : t9({
                              totalResults: tI,
                              numEmojiLocked: th?.locked.length ?? 0,
                              location: tl,
                              searchQuery: eb,
                              intention: o,
                              loadId: e,
                          });
                }
                eS.current = eb;
            }, [eb, tl, tI, th, o, tf]));
        let tw = es ? "div" : m.l,
            tD = s.useId(),
            tU = null != eh && !es;
        function tG(e, t) {
            tO(e, { ...t, isBurst: e7 });
        }
        e_?.type === O.a2.PREMIUM
            ? (a = (0, i.jsx)(R.default, {
                  onUpsellClicked: tT,
                  emojiDescriptor: e_.emojiDescriptor,
                  pickerIntention: o,
                  analyticsLocation: tl,
                  onClose: () => ej(null),
                  channel: e1,
              }))
            : e_?.type === O.a2.ROLE_SUBSCRIPTION &&
              (a = (0, i.jsx)(H.A, { onClose: () => ej(null), guildId: e_.guildId, emojiId: e_.emojiId }));
        let tF = (0, I.A)((e, t, n) => {
                tG(
                    {
                        type: O.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: t2,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eC.s.PACK,
                        subCategory: eC.tm.NONE,
                    },
                    n,
                );
            }),
            tK = (0, i.jsx)(eB, {
                channel: e1,
                headerLead: eh,
                headerLeadId: tD,
                pickerIntention: o,
                emojiListRef: eO,
                onKeyDown: (e) => {
                    tg ? eG.current?.handleKeyDown(e) : eM || tk?.(e);
                },
                searchBarRef: eT,
                isBurstReaction: e3,
                hasNitro: e6,
                onBurstReactionToggle: function () {
                    (e5(!e3), eT.current?.focus());
                },
                burstToggleRef: e8,
                showAddEmojiButton: em,
                showOptionsButton: ef,
                showSortOptions: ta,
                closePopout: ei,
                defaultSearchPlaceholder: eA,
                isShowingSearchResults: tg,
            }),
            tJ = [];
        L.Ay.hasFavoriteEmojis(e2) || tJ.push(d.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tB = (0, i.jsxs)(s.Fragment, {
                children: [
                    es ? tK : null,
                    (0, i.jsxs)("div", {
                        className: eJ.uK,
                        ref: ev,
                        children: [
                            (0, i.jsxs)("div", {
                                inert: eM,
                                children: [
                                    (0, i.jsx)(T.A, { channel: e1, closePopout: ei }),
                                    (0, i.jsx)(_.Ay, {
                                        contentTypes: tJ,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === d.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, i.jsx)(v.A, { markAsDismissed: () => n(ep.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, i.jsx)("div", {
                                className: eJ.Iy,
                                id: eC.lq,
                                ...tP,
                                inert: eM,
                                children:
                                    null != ty
                                        ? (0, i.jsx)(tQ, {
                                              collapsedSections: tA,
                                              diversitySurrogate: tm,
                                              emojiGrid: tN,
                                              emojiListRef: eO,
                                              emojiSize: t2,
                                              getEmojiItemProps: tR,
                                              getEmojiRowProps: tL,
                                              gridWidth: ty,
                                              isUsingKeyboardNavigation: tM,
                                              onEmojiSelect: tG,
                                              onRemovePack: eq,
                                              onViewEmojiPacks: eL ? eD : void 0,
                                              showEmojiPacksDiscovery: eX,
                                              onDismissEmojiPacksDiscovery: eY,
                                              setUpsellConfigs: ej,
                                              rowCount: tN.length,
                                              rowCountBySection: t_,
                                              sectionDescriptors: tj,
                                              setCollapsedSections: tx,
                                              channelGuildId: e2,
                                              messageId: ed,
                                              isBurstReaction: e7,
                                              canReorderFavorites: tc === tV.h.DEFAULT,
                                          })
                                        : null,
                            }),
                            eM
                                ? (0, i.jsx)("div", {
                                      className: eJ.JZ,
                                      ref: eU,
                                      children: (0, i.jsx)(w.A, { onBack: eW, onSelectEmoji: tF }),
                                  })
                                : null,
                        ],
                    }),
                    eM
                        ? null
                        : (0, i.jsx)(ez.Yz, {
                              emojiGrid: tN,
                              className: eJ.qV,
                              guildId: e2,
                              pickerIntention: o,
                              channel: e1,
                          }),
                    eM ? null : a,
                    o === eK.EmojiIntention.REACTION
                        ? (0, i.jsx)(S.A, { targetElementRef: e8, shouldShow: e3 && !e6, onDismiss: () => e5(!1) })
                        : null,
                ],
            }),
            tz = (0, i.jsx)(g.A, {
                ...tl,
                children: (0, i.jsxs)(tw, {
                    id: eC.Do,
                    "aria-labelledby": es ? eC.k1 : tU ? eV(tD) : void 0,
                    "aria-describedby": tU ? eH(tD) : void 0,
                    role: es ? "tabpanel" : void 0,
                    className: r()(eJ.iE, { [eJ.r6]: es, [eJ.T2]: null != eh, [eJ.cB]: e7 }),
                    children: [
                        es ? null : tK,
                        (0, i.jsx)("div", {
                            className: eJ.Fb,
                            onScroll: t5,
                            onMouseLeave: t8,
                            onMouseMove: t4,
                            children:
                                tg && null != eI
                                    ? (0, i.jsxs)(s.Fragment, {
                                          children: [
                                              es ? tK : null,
                                              (0, i.jsx)(ee.Ay, {
                                                  ref: eG,
                                                  channel: e1,
                                                  pickerIntention: o,
                                                  config: eI,
                                                  primaryType: "emoji",
                                                  setUpsellConfigs: ej,
                                                  analyticsLocation: tl,
                                                  closePopout: ei,
                                                  isBurstReaction: e7,
                                                  messageId: ed,
                                              }),
                                              a,
                                          ],
                                      })
                                    : tB,
                        }),
                        tg
                            ? null
                            : (0, i.jsx)(eR, {
                                  className: eJ.jv,
                                  emojiListRef: eO,
                                  sectionDescriptors: tj,
                                  intention: o,
                                  channel: e1,
                                  fallbackGuildId: e2,
                                  pinnedPacks: eQ,
                                  showOnlyUnicode: eg,
                                  onViewEmojiPacks: eL ? eD : void 0,
                                  onLeaveEmojiPacks: eM ? eW : void 0,
                                  isViewingEmojiPacks: eM,
                                  showEmojiPacksDiscovery: eX,
                                  onDismissEmojiPacksDiscovery: eZ,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(x.f5, { value: tr, children: tz });
    });
