(n.d(t, { A: () => t2 }), n(321073));
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(649852),
    o = n.n(a),
    c = n(788413),
    u = n(855986),
    d = n(554146),
    m = n(305866),
    f = n(554375),
    g = n(820284),
    E = n(212245),
    h = n(964486),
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
    W = n(778705),
    z = n(964404),
    Z = n(253932),
    X = n(808728),
    $ = n(287809),
    Y = n(129230),
    q = n(474090),
    Q = n(126136),
    ee = n(716747),
    et = n(595631),
    en = n(773506),
    ei = n(435558),
    el = n.n(ei),
    es = n(837381),
    er = n(460905),
    ea = n(565645),
    eo = n(775602),
    ec = n(535622),
    eu = n(318845),
    ed = n(531685),
    em = n(400041),
    ef = n(950979),
    eg = n(866665),
    eE = n(939249),
    eh = n(403581),
    eI = n(329921),
    ep = n(49999),
    eA = n(792996),
    ex = n(997758),
    ey = n(468785),
    e_ = n(352412);
function ej(e) {
    let { onClick: t, listItemId: n, isSelected: s = !1, showDiscoveryDot: a, onDismissDiscovery: o } = e,
        c = eA.intl.string(ex.default["3D0GLv"]),
        u = (0, es.rm)(n);
    return (0, i.jsxs)(l.Fragment, {
        children: [
            (0, i.jsx)(eg.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, i.jsxs)("div", {
                    className: e_.HE,
                    children: [
                        (0, i.jsx)(eE.D, {
                            ...u,
                            "aria-label": a ? `${c}, ${eA.intl.string(eA.t.y2b7CA)}` : c,
                            "aria-current": s ? "true" : void 0,
                            className: r()(ey.Vs, ey._V, { [ey.z]: s }),
                            onClick: function () {
                                (a && o(ep.i.TAKE_ACTION), t());
                            },
                            children: (0, i.jsx)(eh.NitroWheelIcon, {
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
            analyticsContext: s,
            categories: r,
            category: a,
            handleCategorySelect: o,
            isWindowFocused: c,
            useReducedMotion: u,
            isViewingEmojiPacks: d,
        } = e,
        m = (0, es.rm)(ev(n)),
        f = !d && t === n,
        g = !u && c,
        E = a.type === eC.s.GUILD ? a.guild : null,
        h = a.type === eC.s.PACK ? a.pack : null,
        I = a.type === eC.s.GUILD || a.type === eC.s.PACK ? null : a.id,
        p = r[n + 1],
        A = r[n - 1],
        x = null != h && null != A && A.type !== eC.s.PACK,
        y = null != h && p?.type !== eC.s.PACK,
        _ = null != p && null != E && p.type !== eC.s.GUILD;
    return (0, i.jsxs)(l.Fragment, {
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
                    (null != E &&
                        Y.default.track(eN.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                            location: s?.location,
                            tab: eS.kx.EMOJI,
                            guild_id: E.id,
                        }),
                        o(n));
                },
                children: [
                    null != E
                        ? (0, i.jsx)(em.A, {
                              guild: E,
                              isSelected: f,
                              shouldAnimate: g,
                              isLocked: a.type === eC.s.GUILD && a.isNitroLocked,
                          })
                        : null,
                    null != h
                        ? (0, i.jsx)(ea.A, {
                              alt: "",
                              animated: !u,
                              shouldAnimate: g,
                              className: e_.ty,
                              emojiId: h.representativeEmojiId,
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
            sectionDescriptors: s,
            intention: a,
            channel: o,
            fallbackGuildId: c,
            pinnedPacks: d,
            showOnlyUnicode: m = !1,
            onViewEmojiPacks: f,
            onLeaveEmojiPacks: g,
            isViewingEmojiPacks: h = !1,
            showEmojiPacksDiscovery: I,
            onDismissEmojiPacksDiscovery: p,
        } = e,
        A = F.Om.useStore((e) => e.activeCategoryIndex),
        x = (0, O.cr)({ sectionDescriptors: s, emojiListRef: n }),
        y = l.useCallback(
            (e) => {
                (g?.(), x(e));
            },
            [g, x],
        ),
        _ = (0, E.p)(),
        N = (0, j.ss)(a, o, { guildId: o?.guild_id ?? c }),
        C = l.useMemo(() => (0, b.t)(m ? (0, j.CQ)() : N, d), [N, d, m]),
        S = l.useRef(null),
        v = (0, u.bG)([ed.A], () => ed.A.isFocused()),
        T = (0, u.bG)([eo.Ay], () => eo.Ay.useReducedMotion, []),
        R = l.useMemo(
            () =>
                el().memoize(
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
                                    isViewingEmojiPacks: h,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [A, _, C, y, v, T, h],
        ),
        L = 77 * (null != f),
        P = l.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, i.jsx)(
                        ej,
                        { listItemId: eO, onClick: f, isSelected: h, showDiscoveryDot: I, onDismissDiscovery: p },
                        "view-emoji-packs",
                    );
                };
        }, [f, h, I, p]),
        k = l.useCallback(
            (e, t) => {
                let n = C[t],
                    i = C[t - 1],
                    l = C[t + 1];
                return n.type === eC.s.PACK
                    ? 52 + 25 * (Number(null != i && i.type !== eC.s.PACK) + Number(l?.type !== eC.s.PACK))
                    : n.type === eC.s.GUILD && null != l && l.type !== eC.s.GUILD
                      ? 77
                      : 52;
            },
            [C],
        ),
        {
            nonUnicodeCategoryCount: M,
            firstUnicodeCategoryOffsetTop: w,
            rowCountBySection: D,
        } = l.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                i = 0;
            C.forEach((l) => {
                l.type === eC.s.GUILD || l.type === eC.s.PACK
                    ? ((t += 1), (n += 1))
                    : l.type === eC.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let l = C.some((e) => e.type === eC.s.PACK) ? (C[0]?.type === eC.s.PACK ? 1 : 2) : 0,
                s = L + 52 * t + 25 + 25 * l;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: s, rowCountBySection: [e, n, i] };
        }, [C, L]),
        U = l.useCallback(() => S.current?.getSectionDescriptors()[2]?.offset.top ?? w, [w]),
        G = l.useCallback(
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
        B = l.useCallback(
            (e) => {
                (g?.(), e(M), S.current?.scrollTo(U()));
            },
            [U, M, g],
        ),
        W = l.useMemo(
            () =>
                function (e, t) {
                    return (0, i.jsx)(l.Fragment, { children: t }, e);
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
        renderSection: W,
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
    let { checked: t, hasNitro: n, onClick: s, buttonRef: r } = e,
        a = n ? [d.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [o, c] = (0, y.kn)(a),
        [u, m] = l.useState(!1),
        f = l.useRef(void 0);
    (l.useEffect(() => () => clearTimeout(f.current), []),
        l.useEffect(() => {
            o === d.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP &&
                (c(ep.i.DISMISS), (f.current = setTimeout(() => m(!0), 200)));
        }, [o, c]));
    let g = u ? eA.intl.string(eA.t["Osi/uy"]) : t && n ? eA.intl.string(eA.t["5cRA/b"]) : eA.intl.string(eA.t.buV4av);
    return (0, i.jsx)(eD.u, {
        position: "top",
        title: u ? eA.intl.string(eA.t.ORK94p) : void 0,
        body: g,
        asset: (0, i.jsx)(eh.NitroWheelIcon, { size: "md", color: "currentColor" }),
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
                    (s(), m(!1));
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
            headerLeadId: l,
            pickerIntention: s,
            emojiListRef: r,
            onKeyDown: a,
            searchBarRef: o,
            isBurstReaction: c,
            hasNitro: u,
            onBurstReactionToggle: d,
            burstToggleRef: m,
            showAddEmojiButton: f = !0,
            showOptionsButton: g = !0,
            showSortOptions: E,
            closePopout: h,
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
                          (0, i.jsx)(eL.D, { id: eV(l), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, i.jsx)(eP.E, {
                              id: eH(l),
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
                        defaultSearchPlaceholder: I ?? (0, j.wT)(s, c),
                        activeDescendant: p ? A : void 0,
                    }),
                    s === eK.EmojiIntention.REACTION
                        ? (0, i.jsx)(eF, { checked: c, hasNitro: u, onClick: d, buttonRef: m })
                        : null,
                    g ? (0, i.jsx)(eM.A, { options: { type: "emoji", showSortOptions: E } }) : null,
                    s !== eK.EmojiIntention.NO_CUSTOM_EMOJI && f
                        ? (0, i.jsx)(ew.A, { channel: t, closePopout: h })
                        : null,
                ],
            }),
        ],
    });
};
var eW = n(8517),
    ez = n(607399),
    eZ = n(393001),
    eX = n(123292),
    e$ = n(646514),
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
    ti = n(546117),
    tl = n(37925),
    ts = n(182694),
    tr = n(914374),
    ta = n(462887),
    to = n(559106),
    tc = n(304072),
    tu = n(736653),
    td = n(189551),
    tm = n(594061),
    tf = n(771104),
    tg = n(612324),
    tE = n(442433),
    th = n(379350),
    tI = n(7584),
    tp = n(147421),
    tA = n(71393),
    tx = n(723702),
    ty = n(109365),
    t_ = n(126600),
    tj = n(840508);
let tN = "EXPRESSION_PICKER_FAVORITE_EMOJI";
var tC = n(522174),
    tS = n(814750),
    tb = n(310774);
function tv(e) {
    let {
            emoji: t,
            isFavorite: n,
            isLargeSize: l,
            isMediumSize: s,
            isInspected: a,
            isDisabled: o,
            showPulse: c,
            isReorderable: d = !1,
            isDragging: m = !1,
            isDropTarget: f = !1,
            columnIndex: g,
            rowIndex: E,
            size: h,
            surrogateCodePoint: I,
            allowAnimatedEmoji: p,
            inNitroLockedSection: A,
            ref: x,
            ...y
        } = e,
        _ = (0, u.bG)([tA.A], () => (t.type === P.i.GUILD ? tA.A.getGuild(t.guildId) : void 0), [t]),
        j = (0, te.N)(t);
    _?.name != null && (j = eA.intl.formatToPlainString(eA.t["nXv4/B"], { names: j, guildName: _.name }));
    let N = n ? eA.intl.formatToPlainString(eA.t["9FI9Z0"], { names: j }) : j,
        C = o ? `${N}, ${eA.intl.string(tC.default.q1D42l)}` : N,
        S = o && !A;
    return (0, i.jsx)(to.vN, {
        children: (0, i.jsxs)("button", {
            ...y,
            className: r()(tb._X, {
                [tb.lG]: l,
                [tb.Lh]: s,
                [tb.Bx]: a,
                [tb.XC]: m,
                [tb.AC]: f,
                [tS.O]: S,
                [tb.TV]: c,
            }),
            "data-dnd-name": d ? j : void 0,
            "data-type": J.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: x,
            children: [
                (0, i.jsx)(th.A, {
                    "aria-label": C,
                    columnIndex: g,
                    rowIndex: E,
                    emoji: t,
                    size: h,
                    surrogateCodePoint: I,
                    allowAnimatedEmoji: p,
                    isLocked: !1,
                }),
                S ? (0, i.jsx)(ty.A, {}) : null,
            ],
        }),
    });
}
function tO(e) {
    let { ref: t, ...n } = e,
        {
            isDragging: s,
            isDropTarget: r,
            connect: a,
        } = (function (e) {
            let t = (0, f.oF)(e),
                [{ isDragging: n }, i] = (0, t_.i)(
                    () => ({
                        type: tN,
                        item: () => ({ emoji: e, favoriteKey: t }),
                        isDragging: (e) => e.getItem()?.favoriteKey === t,
                        collect: (e) => ({ isDragging: e.isDragging() }),
                    }),
                    [e, t],
                ),
                [{ isDropTarget: s }, r] = (0, tj.H)(
                    () => ({
                        accept: tN,
                        canDrop: (e) => e.favoriteKey !== t,
                        drop: (t) => {
                            (0, f.Sx)(t.emoji, e);
                        },
                        collect: (e) => ({ isDropTarget: e.isOver() && e.canDrop() }),
                    }),
                    [e, t],
                );
            return { isDragging: n, isDropTarget: s, connect: l.useCallback((e) => i(r(e)), [i, r]) };
        })(n.emoji),
        o = (0, tg.A)(a, t ?? null);
    return (0, i.jsx)(tv, { ...n, ref: o, isReorderable: !0, isDragging: s, isDropTarget: r });
}
function tT(e) {
    let {
            descriptor: t,
            emojiItemKey: s,
            isInspected: r,
            rowIndex: a,
            channelGuildId: o,
            onInspect: c,
            onSelect: d,
            isScrolling: m,
            isUsingKeyboardNavigation: f,
            showEmojiFavoriteTooltip: g,
            surrogateCodePoint: E,
            getEmojiItemProps: h,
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
        [b, v] = l.useState(""),
        O = (0, u.bG)([eo.Ay], () => eo.Ay.useReducedMotion),
        T = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(o), [o]),
        R = l.useRef(null),
        { emoji: k, size: M, isDisabled: w, columnIndex: D, category: U } = t,
        G = S && U === eC.s.FAVORITES && !w;
    function F() {
        m.current || f.current || c(t);
    }
    let { ref: K, tabIndex: J, onFocus: V, ...H } = h(D, a) ?? {},
        W =
            b !== `${D}:${a}`
                ? (0, i.jsx)(G ? tO : tv, {
                      ref: K,
                      emoji: k,
                      isFavorite: T.isFavoriteEmojiWithoutFetchingLatest(k),
                      isLargeSize: p,
                      isMediumSize: I,
                      isInspected: r,
                      isDisabled: w,
                      showPulse: A === s,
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
                                  y(s),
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
                      columnIndex: D,
                      rowIndex: a,
                      size: M,
                      surrogateCodePoint: E,
                      inNitroLockedSection: C,
                  })
                : null;
    return (0, l.createElement)(
        "li",
        { ...H, key: s, ref: R },
        g
            ? (0, i.jsx)(eg.m, {
                  text: eA.intl.formatToPlainString(eA.t.glqNsf, { key: (0, tx.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: W,
              })
            : W,
    );
}
let tR = (e) => {
    let {
            emojiDescriptors: t,
            emojiSize: s,
            onSelect: a,
            onInspect: o,
            surrogateCodePoint: c,
            getEmojiItemProps: u,
            getEmojiRowProps: d,
            isScrolling: m,
            isUsingKeyboardNavigation: f,
            rowIndex: g,
            allowAnimatedEmoji: E,
            showEmojiFavoriteTooltip: h,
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
        k = (0, tu.Ay)(),
        M = F.Om.getState(),
        [w, D] = l.useState(M.inspectedExpressionPosition),
        [G, K] = (0, tc.A)(null, 300),
        J = l.useRef(null);
    (l.useEffect(
        () =>
            F.Om.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => D(e),
            ),
        [],
    ),
        l.useEffect(() => {
            tm.bW.loadIfNecessary();
        }, []));
    let V = s === eC.as.LARGE,
        H = s === eC.as.MEDIUM;
    function B(e, t) {
        return null != w.source && w.rowIndex === e && w.columnIndex === t;
    }
    function W(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case O.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: s } = e,
                    c = B(n, s),
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, ta.M)(k)
                                ? T
                                : L
                            : (0, ta.M)(k)
                              ? N
                              : C
                        : c
                          ? (0, ta.M)(k)
                              ? v
                              : R
                          : (0, ta.M)(k)
                            ? S
                            : b,
                    E = eA.intl.string(e.sectionCollapsedToThreeRows ? eA.t.NZI2Zk : eA.t["/K2RDH"]);
                return (function () {
                    let {
                            onMouseEnter: n,
                            onMouseLeave: s,
                            handleSelect: a,
                            icon: c,
                            ariaLabel: d,
                            shouldShowRoundHighlight: E,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { visibleRowIndex: h, columnIndex: I } = e,
                        { ref: p, tabIndex: A, onFocus: x, ...y } = u(I, g) ?? {},
                        _ = B(h, I);
                    function j() {
                        m.current || f.current || o(e);
                    }
                    return (0, l.createElement)(
                        "li",
                        { ...y, key: t },
                        (0, i.jsx)(to.vN, {
                            children: (0, i.jsx)("button", {
                                "aria-label": d,
                                ref: p,
                                className: r()(tb._X, { [tb.lG]: V, [tb.Lh]: H, [tb.Bx]: _ && !E, [tb.TV]: G === t }),
                                onFocus: x ?? j,
                                onMouseOver: j,
                                onMouseEnter: n,
                                onMouseLeave: s,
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
                                (0, td.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                Y.default.track(eN.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, i.jsx)("img", { className: tb.Kk, src: d, alt: "" }),
                    ariaLabel: E,
                    shouldShowRoundHighlight: !0,
                });
            }
            case O.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: l } = e,
                    s = B(l, n);
                return (0, i.jsx)(
                    tT,
                    {
                        rowIndex: g,
                        descriptor: e,
                        emojiItemKey: t,
                        isInspected: s,
                        isScrolling: m,
                        isUsingKeyboardNavigation: f,
                        surrogateCodePoint: c,
                        allowAnimatedEmoji: E,
                        onSelect: a,
                        onInspect: o,
                        channelGuildId: I,
                        getEmojiItemProps: u,
                        isMediumSize: H,
                        isLargeSize: V,
                        pulseItemKey: G,
                        setPulseItemKey: K,
                        showEmojiFavoriteTooltip: h,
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
    function z(e) {
        return (0, i.jsx)("ul", {
            ...d(g),
            className: r()(tb.ND, { [tb.HO]: V, [tb.X$]: H }),
            ref: J,
            children: e.map(W),
        });
    }
    if (p !== eC.s.TOP_GUILD_EMOJI) return z(t);
    let Z = t.filter(
            (e) =>
                e.subCategory === eC.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === P.i.GUILD &&
                    !U.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        X = t.filter(
            (e) =>
                e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === P.i.GUILD &&
                U.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
        );
    return 0 === X.length
        ? z(t)
        : (0, i.jsxs)("div", {
              className: tb.Ng,
              children: [
                  (0, i.jsx)("div", { className: r()(tb.V6, { [tb.$3]: 0 === Z.length }), children: z(Z) }),
                  (0, i.jsxs)("div", {
                      className: tb.bc,
                      children: [
                          (0, i.jsx)("div", {
                              className: r()(tb.eE, { [tb.eM]: 1 === X.length, [tb.Wk]: Z.length > 0 }),
                              children: z(X),
                          }),
                          (0, i.jsxs)("div", {
                              className: r()(tb.lD, { [tb.EI]: V, [tb.qU]: H, [tb.Wk]: Z.length > 0 }),
                              children: [
                                  (0, i.jsx)(tf.A, { foreground: tb.rI }),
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
var tL = n(627167),
    tP = n(682901),
    tk = n(650583),
    tM = n(524177),
    tw = n(703305),
    tD = n(315584);
let tU = 0;
function tG() {
    0 !== tU && (window.cancelAnimationFrame(tU), (tU = 0));
}
let tF = e1.D + (0, tn.xI)(e$.A.space.PX_10),
    tK = tF + 8,
    tJ = l.memo(function (e) {
        let t,
            n,
            {
                diversitySurrogate: s,
                emojiGrid: a,
                emojiListRef: o,
                emojiSize: c,
                onEmojiSelect: d,
                onRemovePack: m,
                onViewEmojiPacks: f,
                showEmojiPacksDiscovery: g,
                onDismissEmojiPacksDiscovery: h,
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
        U && (G = D ? tK : tF);
        let H = l.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), h(e));
                },
                [o, h],
            ),
            W = l.useCallback(
                () =>
                    U && null != f
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(tD.cn, { [tD.tY]: D }),
                                  onKeyDown: (e) => {
                                      e.key !== tk.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(e1.A, { onViewEmojiPacks: f, onDismiss: H }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [U, D, f, H],
            ),
            z = l.useRef(!1),
            X = F.Om.useStore((e) => e.activeCategoryIndex),
            Q = Z.Sf.useSetting(),
            ee = (0, u.bG)([$.default], () => $.default.getCurrentUser()),
            et = (0, q.ki)(ee),
            { location: en } = (0, E.p)(),
            { analyticsLocations: ei } = (0, x.Ay)(),
            [es, er] = l.useState(!1),
            {
                listPadding: ea,
                renderRow: eo,
                renderSection: eu,
                renderSectionHeader: ed,
                renderSectionFooter: ef,
                sectionHeaderHeight: eg,
                sectionFooterHeight: eE,
            } = (function (e) {
                let {
                        collapsedSections: t,
                        diversitySurrogate: n,
                        emojiGrid: s,
                        emojiSize: a,
                        onEmojiSelect: o,
                        onRemovePack: c,
                        searchQuery: d,
                        sectionDescriptors: m,
                        setCollapsedSections: f,
                        getEmojiItemProps: g,
                        getEmojiRowProps: h,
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
                    b = (0, E.p)(),
                    v = l.useMemo(() => ("" !== n ? eZ.A.convert.toCodePoint(n) : ""), [n]),
                    T = l.useCallback(
                        (e) => {
                            let t = m[e],
                                n = m[e + 1];
                            return e >= m.length - 1 ? t.isNitroLocked : t.isNitroLocked && !n.isNitroLocked;
                        },
                        [m],
                    ),
                    R = l.useCallback(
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
                    } = (0, ts.Ay)({ listRef: C, collapsedSections: t, setCollapsedSections: f }),
                    M = l.useCallback(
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
                    w = l.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === O.bm.EMOJI ? (0, te.N)(e.emoji) : e.name;
                        (tG(),
                            (tU = window.requestAnimationFrame(() => {
                                (F.Om.setInspectedExpressionPosition(t, n, J.t.MOUSE_EVENT),
                                    F.Om.setSearchPlaceholder(i),
                                    (tU = 0));
                            })));
                    }, []),
                    D = (0, u.bG)([B.HP], () => B.HP.hasHotspot(B._2.FAVORITE_EMOJI_TOOLTIP), []),
                    U = l.useMemo(
                        () =>
                            el().memoize((e, t) => {
                                let n = s[e],
                                    l = m[t.sectionIndex];
                                return (0, i.jsx)(
                                    tR,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: a,
                                        surrogateCodePoint: v,
                                        onInspect: w,
                                        onSelect: o,
                                        getEmojiItemProps: g,
                                        getEmojiRowProps: h,
                                        isScrolling: I,
                                        isUsingKeyboardNavigation: p,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: D,
                                        channelGuildId: x,
                                        category: l.sectionId,
                                        messageId: y,
                                        isBurstReaction: _,
                                        inNitroLockedSection: l.isNitroLocked,
                                        canReorderFavorites: N,
                                        handleScrollUpOnSectionCollapse: function () {
                                            C.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [s, m, a, v, w, o, g, h, I, p, A, D, x, y, _, N, C],
                    );
                l.useEffect(() => () => U.cache?.clear?.(), [U]);
                let G = l.useMemo(
                        () =>
                            el().memoize((e) => {
                                let t = m[e];
                                if (null == t) return;
                                let { guild: n, pack: l, categoryId: s, type: a, sectionId: o } = t;
                                if (a === eC.s.SEARCH_RESULTS) return;
                                let u = (function (e) {
                                        let { type: t, guild: n, categoryId: l } = e;
                                        return t === eC.s.PACK
                                            ? (0, i.jsx)(eh.NitroWheelIcon, {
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
                                                        className: tM.I4,
                                                    })
                                              : null == l
                                                ? null
                                                : (0, i.jsx)(ec.A, {
                                                      categoryId: l,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(t),
                                    d = l?.name ?? n?.name;
                                null != s && (d = (0, j.Nu)(s, n?.name));
                                let f = P(o),
                                    g =
                                        f && null != t.previewEmojis
                                            ? (0, i.jsx)(tr.A, { emojis: t.previewEmojis, totalCount: t.count })
                                            : null,
                                    E =
                                        a === eC.s.PACK
                                            ? (0, i.jsx)(eX.Q, {
                                                  text: eA.intl.string(ex.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eA.intl.string(ex.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== tk.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    ti.A,
                                    {
                                        className: r()(tM.ln, tw.bV),
                                        icon: u,
                                        isCollapsed: f,
                                        collapsedPreview: g,
                                        onClick: () => M(o, n),
                                        trailing: E,
                                        children: d,
                                    },
                                    o,
                                );
                            }),
                        [m, P, M, c],
                    ),
                    K = (0, e3.k0)(),
                    V = l.useCallback(
                        (e, n) => {
                            let l = m[e],
                                s = R(e),
                                a = T(e),
                                o = 0 === e ? l.isNitroLocked : R(e - 1),
                                c = l.type === eC.s.PACK && 0 === l.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    [ts.uQ]: e,
                                    className: r()(tD.Wy, tM.uW, k(l.sectionId), {
                                        [tD.YD]: e === m.length - 1,
                                        [tD.jl]: t.has(l.sectionId) || c,
                                        [tw.ES]: l.isNitroLocked,
                                        [tw.yW]: o,
                                        [tw.Mk]: a,
                                        [tD.T5]: s || a,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, k, R, T],
                    ),
                    H = l.useCallback(
                        (e) =>
                            R(e)
                                ? K
                                    ? (0, i.jsx)(
                                          "div",
                                          { [ts.zZ]: !0, children: (0, i.jsx)(e7.a, {}) },
                                          "nitro-start-divider",
                                      )
                                    : (0, i.jsx)(tl.p, {}, "nitro-start-divider")
                                : T(e)
                                  ? (0, i.jsx)(tl.v, {}, "nitro-end-divider")
                                  : null,
                        [R, T, K],
                    ),
                    W = l.useCallback((e) => (R(e) ? 41 : 33 * !!T(e)), [R, T]);
                return {
                    listPadding: l.useMemo(() => ["" === d || S ? 0 : 8, 0, 72, 0], [d, S]),
                    renderRow: U,
                    renderSection: V,
                    renderSectionHeader: G,
                    renderSectionFooter: H,
                    sectionHeaderHeight: l.useCallback((e) => 40 * (m[e].type !== eC.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: W,
                };
            })({
                collapsedSections: _,
                diversitySurrogate: s,
                emojiGrid: a,
                emojiSize: c,
                onEmojiSelect: d,
                onRemovePack: m,
                searchQuery: w,
                sectionDescriptors: A,
                setCollapsedSections: N,
                getEmojiItemProps: C,
                getEmojiRowProps: S,
                isScrolling: z,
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
                activeCategoryIndex: X,
                isScrolling: z,
                listRef: o,
                onActiveCategoryIndexChange: function (e) {
                    "" === w && F.Om.setActiveCategoryIndex(e);
                },
                scrollOffset: +!!M,
                searchQuery: w,
                disableForSearch: !1,
            });
        (0, V.FV)({ searchQuery: w, activeCategoryIndex: X, listRef: o });
        let ep = l.useCallback(
                (e) => {
                    (eI(e),
                        tV({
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
        (l.useEffect(() => {
            es &&
                (Y.default.track(eN.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tP.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, e8.sq)(eN.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, e4.uq)(tP.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, es]),
            l.useEffect(() => {
                "" !== w && er(!1);
            }, [w]));
        let e_ = l.useRef(null);
        l.useEffect(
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
            className: tD.AD,
            children: [
                ey
                    ? (0, i.jsx)(e0.A, {
                          role: "none presentation",
                          className: tD.p_,
                          listPadding: ea,
                          renderListHeader: U ? W : void 0,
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
                          sectionFooterHeight: eE,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : U
                      ? (0, i.jsxs)(eq.B, {
                            className: tD.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [W(), (0, i.jsx)(eQ.A, { message: ej, className: tD.XE })],
                        })
                      : (0, i.jsx)(eQ.A, { message: ej, className: tD.BZ }),
                et || ez.Fr
                    ? null
                    : (0, i.jsx)(e6.d, {
                          className: tw.Kv,
                          showUpsell: es,
                          text:
                              ((t = (0, tt.Dd)(tP.PremiumTypes.TIER_2)),
                              eA.intl.format(eA.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      I({ type: O.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, e5.qD)()), (0, tt.LE)(n, tP.pe.TIER_2) ?? eA.intl.string(eA.t.BmJkbd)),
                          buttonAnalyticsObject: { section: eN.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, i.jsx)(e9.l, {
                              size: "sm",
                              className: tD.ij,
                              location: p.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    tV = el().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: l, setShowUpsell: s } = e;
            s(
                (0, e2.s)({ listRef: t, searchQuery: l, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var tH = n(580055);
let tB = eC.as.MEDIUM,
    tW = new Set([eC.s.GUILD, eC.s.PACK, eC.s.UNICODE, eC.s.FAVORITES, eC.s.RECENT]);
function tz(e) {
    return e.stopPropagation();
}
function tZ() {
    (tG(), (0, Q.Uf)(F.Om));
}
function tX(e) {
    (0, Q.J2)(e) && tZ();
}
function t$(e, t) {
    F.Om.setInspectedExpressionPosition(e, t, J.t.GRID_NAVIGATOR_EVENT);
}
let tY = o()(j.bo, 200),
    tq = o()(j.Wi, 200),
    tQ = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    t0 = [d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    t1 = [],
    t2 = l.memo(function (e) {
        let t,
            n,
            s,
            a,
            {
                pickerIntention: o,
                channel: Q,
                closePopout: ei,
                hasTabWrapper: el = !1,
                onSelectEmoji: es,
                containerWidth: er,
                guildId: ea,
                onNavigateAway: eo,
                persistSearch: ec,
                analyticsOverride: eu = tQ,
                messageId: ed,
                showAddEmojiButton: em,
                showOptionsButton: ef,
                showOnlyUnicode: eg = !1,
                headerLead: eE,
                ref: eh,
                combinedSearch: eI,
                defaultSearchPlaceholder: eA,
                isViewingEmojiPacks: ex,
                onViewEmojiPacksChange: ey,
            } = e,
            [e_, ej] = l.useState(null),
            eS = l.useRef(""),
            eb = (0, K.RQ)((e) => e.searchQuery),
            ev = l.useRef(null),
            eO = l.useRef(null),
            eT = l.useRef(null),
            eL = (0, k.H)("emoji_picker") && !eg && (0, b.z)(o);
        l.useEffect(() => {
            eL && (0, M.Fp)();
        }, [eL]);
        let [eP, ek] = l.useState(!1),
            eM = eL && (ex ?? eP),
            ew = ey ?? ek,
            eD = l.useCallback(() => {
                ((0, K.Ri)(""), ew(!0));
            }, [ew]),
            eU = l.useRef(null),
            eG = l.useRef(null),
            eF =
                ((t = l.useRef(!1)),
                (n = l.useCallback(() => {
                    t.current = eU.current?.contains(document.activeElement) === !0;
                }, [eU])),
                (s = l.useRef(eM)),
                l.useEffect(() => {
                    (s.current && !eM && t.current && eT.current?.focus(), (t.current = !1), (s.current = eM));
                }, [eM, eT]),
                n),
            ez = l.useCallback(() => {
                (eF(), ew(!1));
            }, [eF, ew]),
            [eZ, eX] = (0, y.kn)(eL && !eM ? t0 : t1),
            e$ = eZ === d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eY = l.useCallback(
                (e) => {
                    (e === ep.i.USER_DISMISS && eT.current?.focus(), eX(e));
                },
                [eX],
            ),
            eq = l.useCallback((e) => {
                (eT.current?.focus(), (0, M.M5)(e));
            }, []),
            eQ = (0, D.A)(eL),
            e0 = (0, u.bG)([X.A], () => (null == Q && null != ea ? X.A.getDefaultChannel(ea) : null), [Q, ea]),
            e1 = Q ?? e0,
            e2 = e1?.getGuildId() ?? ea ?? null,
            [e3, e5] = l.useState(!1),
            e8 = l.useRef(null),
            e4 = $.default.getCurrentUser(),
            e6 = (0, q.ki)(e4),
            e7 = e3 && e6,
            { location: e9 } = (0, E.p)(),
            { page: te, section: tt, object: tn, openPopoutType: ti, popoutLocation: tl } = eu,
            ts = l.useMemo(() => ({ ...e9, section: tt ?? eN.JJy.EMOJI_PICKER_POPOUT }), [e9, tt]),
            { analyticsLocations: tr } = (0, x.Ay)(p.A.EMOJI_PICKER),
            ta = (0, tH.M)(o, e2, eg),
            to = (0, u.bG)([z.Ay], () => z.Ay.emojiPickerSortOrder),
            tc = ta ? to : tL.h.DEFAULT,
            tu = (0, u.bG)([L.Ay], () =>
                (0, en.P5)(tc)
                    ? o === eK.EmojiIntention.REACTION
                        ? L.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : L.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : en.Bi,
            ),
            td = l.useCallback((e, t) => (tW.has(t.type) ? (0, tH.A)(e, tc, tu) : e), [tc, tu]),
            { diversitySurrogate: tm } = (0, u.cf)([L.Ay], () => ({ diversitySurrogate: L.Ay.diversitySurrogate })),
            tf = null != eI,
            tg = tf && "" !== eb,
            tE = (0, j.sL)(tf ? "" : eb, e1, o, eg),
            th = l.useCallback(() => eT.current?.focus(), [eT]);
        (0, et.A)(tg, th);
        let tI = null == tE ? 0 : tE.locked.length + tE.unlocked.length,
            tp = Z.iM.useSetting(),
            tA = l.useMemo(() => new Set(tp), [tp]),
            tx = l.useCallback((e) => {
                Z.iM.updateSetting(Array.from(e));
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
                emojiSearchResults: tE,
                collapsedSections: tA,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: tB,
                pinnedPacks: eQ,
                showOnlyUnicode: eg,
                sortSectionEmojis: tc === tL.h.DEFAULT ? void 0 : td,
            }),
            { newlyAddedEmojis: tS } = (0, C.A)(e2, o);
        (0, N.y)({ intention: o, isBurstReaction: e3, analyticsObject: tn });
        let tb = l.useCallback(() => {
            let e = tS.length > 0 ? tS[0].id : null;
            ((0, G.uV)(e2, e), (0, N.A)({ intention: o, isBurstReaction: e3, analyticsObject: tn }));
        }, [tS, e2, o, e3, tn]);
        l.useImperativeHandle(eh, () => ({ onPickerOpen: tb }), [tb]);
        let tv = l.useCallback(() => {
                (ei(),
                    eo?.(),
                    (0, W.A)({
                        subscriptionTier: tP.pe.TIER_2,
                        analyticsLocations: [...tr, p.A.EMOJI_PACKS],
                        analyticsObject: { ...ts, object: eN.ZSU.EMOJI },
                    }));
            }, [ts, tr, ei, eo]),
            tO = (0, O.Mq)({
                pickerIntention: o,
                selectedChannel: e1,
                fallbackGuildId: e2,
                closePopout: ei,
                onSelectEmoji: es,
                setUpsellConfigs: (e) => {
                    e?.type === O.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === P.i.PACK ? tv() : ej(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eb
                        ? (0, j.Wf)({
                              emoji: e.emoji,
                              location: { ...ts, object: eN.ZSU.EMOJI },
                              searchQuery: eb,
                              isLocked: null != t,
                              intention: o,
                              messageId: ed,
                          })
                        : (0, j._7)({
                              emoji: e.emoji,
                              location: { ...ts, object: tn ?? eN.ZSU.EMOJI, ...(null != te && { page: te }) },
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
                    (0, j.C5)({ emoji: e.emoji, location: { ...ts, object: eN.ZSU.EMOJI } });
                },
            }),
            tT = l.useCallback(() => {
                (ei(), eo?.());
            }, [ei, eo]),
            {
                getItemProps: tR,
                getRowProps: tk,
                gridContainerProps: tM,
                handleGridContainerKeyDown: tw,
                isUsingKeyboardNavigation: tD,
            } = (function (e) {
                let {
                        analyticsLocation: t,
                        pickerIntention: n,
                        columnCounts: i,
                        onSelectEmoji: s,
                        onSelectPackEmoji: r,
                        emojiGrid: a,
                        emojiList: o,
                        channelGuildId: d,
                        isBurstReaction: m,
                    } = e,
                    g = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(d), [d]),
                    E = l.useCallback(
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
                                let l = {
                                    page: null != d ? eN.liQ.GUILD_CHANNEL : eN.liQ.DM_CHANNEL,
                                    section: eN.JJy.EMOJI_PICKER_POPOUT,
                                    object: eN.ZSU.EMOJI,
                                };
                                (m &&
                                    (l = {
                                        page: null != d ? eN.liQ.GUILD_CHANNEL : eN.liQ.DM_CHANNEL,
                                        section: eN.JJy.EMOJI_PICKER_POPOUT,
                                        object: eN.ZSU.EMOJI,
                                    }),
                                    (0, j._7)({
                                        emoji: e.emoji,
                                        location: l,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                                            U.A.isNewerThanLastSeen(d, e.emoji.id),
                                    }),
                                    s({ emoji: e.emoji, willClose: !i.shiftKey, isBurst: m }));
                            }
                        },
                        [s, r, d, n, g, t, m],
                    ),
                    {
                        gridDispatch: h,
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
                        onGridNavigatorItemSelect: E,
                        onGridNavigatorPositionChange: t$,
                    });
                return (
                    l.useEffect(
                        () =>
                            F.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: i } = e;
                                    i !== J.t.GRID_NAVIGATOR_EVENT && h({ type: c.n.SET_FOCUSED_POSITION, x: t, y: n });
                                },
                            ),
                        [h],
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
                analyticsLocation: ts,
                columnCounts: tC,
                onSelectEmoji: es,
                onSelectPackEmoji: tO,
                emojiGrid: tN,
                emojiList: eO,
                channelGuildId: e2,
                isBurstReaction: e7,
            });
        (((e, t) => {
            let [n, i] = l.useState(null);
            (l.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                l.useEffect(() => {
                    i(F.Om.getState().activeCategoryIndex);
                }, [e]));
        })(er, eO),
            l.useLayoutEffect(() => {
                eT.current?.focus();
            }, [er, eT]),
            l.useEffect(() => {
                eM && "" !== eb && ew(!1);
            }, [eM, eb, ew]),
            l.useEffect(() => {
                ec || (0, K.Ri)("");
            }, [ec]),
            l.useEffect(
                () => (
                    Y.default.track(eN.HAw.OPEN_POPOUT, {
                        type: ti ?? "Emoji Picker",
                        guild_id: e2,
                        location: tl,
                        ...(0, A.dI)(e1),
                    }),
                    () => {
                        (tY.cancel(), tq.cancel());
                    }
                ),
                [ti, e2, tl, e1],
            ),
            (0, h.Ay)(() => ((0, j.V$)({ intention: o, location: ts }), (eS.current = eb), F.Om.resetStoreState)),
            l.useEffect(() => () => (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = F.Om.getState().inspectedExpressionPosition;
                tN[t]?.[e] == null && 0 !== e && F.Om.setInspectedExpressionPosition(0, 0);
            }, [tN]),
            l.useEffect(() => {
                if (("" === eS.current && "" !== eb && (0, j.EG)(ts, o), "" !== eb && eS.current !== eb && !tf)) {
                    let e = F.Om.getAnalyticsId();
                    0 === tI
                        ? tY({ location: ts, searchQuery: eb, intention: o, loadId: e })
                        : tq({
                              totalResults: tI,
                              numEmojiLocked: tE?.locked.length ?? 0,
                              location: ts,
                              searchQuery: eb,
                              intention: o,
                              loadId: e,
                          });
                }
                eS.current = eb;
            }, [eb, ts, tI, tE, o, tf]));
        let tU = el ? "div" : m.l,
            tG = l.useId(),
            tF = null != eE && !el;
        function tK(e, t) {
            tO(e, { ...t, isBurst: e7 });
        }
        e_?.type === O.a2.PREMIUM
            ? (a = (0, i.jsx)(R.default, {
                  onUpsellClicked: tT,
                  emojiDescriptor: e_.emojiDescriptor,
                  pickerIntention: o,
                  analyticsLocation: ts,
                  onClose: () => ej(null),
                  channel: e1,
              }))
            : e_?.type === O.a2.ROLE_SUBSCRIPTION &&
              (a = (0, i.jsx)(H.A, { onClose: () => ej(null), guildId: e_.guildId, emojiId: e_.emojiId }));
        let tV = (0, I.A)((e, t, n) => {
                tK(
                    {
                        type: O.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: tB,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eC.s.PACK,
                        subCategory: eC.tm.NONE,
                    },
                    n,
                );
            }),
            t2 = (0, i.jsx)(eB, {
                channel: e1,
                headerLead: eE,
                headerLeadId: tG,
                pickerIntention: o,
                emojiListRef: eO,
                onKeyDown: (e) => {
                    tg ? eG.current?.handleKeyDown(e) : eM || tw?.(e);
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
            t3 = [];
        L.Ay.hasFavoriteEmojis(e2) || t3.push(d.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let t5 = (0, i.jsxs)(l.Fragment, {
                children: [
                    el ? t2 : null,
                    (0, i.jsxs)("div", {
                        className: eJ.uK,
                        ref: ev,
                        children: [
                            (0, i.jsxs)("div", {
                                inert: eM,
                                children: [
                                    (0, i.jsx)(T.A, { channel: e1, closePopout: ei }),
                                    (0, i.jsx)(_.Ay, {
                                        contentTypes: t3,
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
                                ...tM,
                                inert: eM,
                                children:
                                    null != ty
                                        ? (0, i.jsx)(tJ, {
                                              collapsedSections: tA,
                                              diversitySurrogate: tm,
                                              emojiGrid: tN,
                                              emojiListRef: eO,
                                              emojiSize: tB,
                                              getEmojiItemProps: tR,
                                              getEmojiRowProps: tk,
                                              gridWidth: ty,
                                              isUsingKeyboardNavigation: tD,
                                              onEmojiSelect: tK,
                                              onRemovePack: eq,
                                              onViewEmojiPacks: eL ? eD : void 0,
                                              showEmojiPacksDiscovery: e$,
                                              onDismissEmojiPacksDiscovery: eY,
                                              setUpsellConfigs: ej,
                                              rowCount: tN.length,
                                              rowCountBySection: t_,
                                              sectionDescriptors: tj,
                                              setCollapsedSections: tx,
                                              channelGuildId: e2,
                                              messageId: ed,
                                              isBurstReaction: e7,
                                              canReorderFavorites: tc === tL.h.DEFAULT,
                                          })
                                        : null,
                            }),
                            eM
                                ? (0, i.jsx)("div", {
                                      className: eJ.JZ,
                                      ref: eU,
                                      children: (0, i.jsx)(w.A, { onBack: ez, onSelectEmoji: tV }),
                                  })
                                : null,
                        ],
                    }),
                    eM
                        ? null
                        : (0, i.jsx)(eW.Yz, {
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
            t8 = (0, i.jsx)(g.A, {
                ...ts,
                children: (0, i.jsxs)(tU, {
                    id: eC.Do,
                    "aria-labelledby": el ? eC.k1 : tF ? eV(tG) : void 0,
                    "aria-describedby": tF ? eH(tG) : void 0,
                    role: el ? "tabpanel" : void 0,
                    className: r()(eJ.iE, { [eJ.r6]: el, [eJ.T2]: null != eE, [eJ.cB]: e7 }),
                    children: [
                        el ? null : t2,
                        (0, i.jsx)("div", {
                            className: eJ.Fb,
                            onScroll: tz,
                            onMouseLeave: tZ,
                            onMouseMove: tX,
                            children:
                                tg && null != eI
                                    ? (0, i.jsxs)(l.Fragment, {
                                          children: [
                                              el ? t2 : null,
                                              (0, i.jsx)(ee.Ay, {
                                                  ref: eG,
                                                  channel: e1,
                                                  pickerIntention: o,
                                                  config: eI,
                                                  primaryType: "emoji",
                                                  setUpsellConfigs: ej,
                                                  analyticsLocation: ts,
                                                  closePopout: ei,
                                                  isBurstReaction: e7,
                                                  messageId: ed,
                                              }),
                                              a,
                                          ],
                                      })
                                    : t5,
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
                                  onLeaveEmojiPacks: eM ? ez : void 0,
                                  isViewingEmojiPacks: eM,
                                  showEmojiPacksDiscovery: e$,
                                  onDismissEmojiPacksDiscovery: eX,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(x.f5, { value: tr, children: t8 });
    });
