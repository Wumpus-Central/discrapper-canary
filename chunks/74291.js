(n.d(t, { A: () => t1 }), n(321073));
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
    E = n(820284),
    h = n(212245),
    g = n(964486),
    I = n(765548),
    p = n(793574),
    A = n(149468),
    _ = n(688810),
    y = n(263775),
    x = n(379848),
    N = n(822123),
    j = n(141862),
    C = n(316884),
    S = n(370968),
    v = n(200589),
    b = n(624751),
    O = n(484333),
    T = n(178898),
    R = n(148361),
    L = n(121681),
    P = n(770335),
    k = n(490035),
    M = n(156880),
    D = n(429573),
    w = n(807300),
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
    eE = n(866665),
    eh = n(939249),
    eg = n(403581),
    eI = n(329921),
    ep = n(49999),
    eA = n(792996),
    e_ = n(997758),
    ey = n(468785),
    ex = n(352412);
function eN(e) {
    let { onClick: t, listItemId: n, isSelected: l = !1, showDiscoveryDot: a, onDismissDiscovery: o } = e,
        c = eA.intl.string(e_.default["3D0GLv"]),
        u = (0, el.rm)(n);
    return (0, i.jsxs)(s.Fragment, {
        children: [
            (0, i.jsx)(eE.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, i.jsxs)("div", {
                    className: ex.HE,
                    children: [
                        (0, i.jsx)(eh.D, {
                            ...u,
                            "aria-label": a ? `${c}, ${eA.intl.string(eA.t.y2b7CA)}` : c,
                            "aria-current": l ? "true" : void 0,
                            className: r()(ey.Vs, ey._V, { [ey.z]: l }),
                            onClick: function () {
                                (a && o(ep.i.TAKE_ACTION), t());
                            },
                            children: (0, i.jsx)(eg.NitroWheelIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: "currentColor",
                                className: ey.Yl,
                            }),
                        }),
                        a ? (0, i.jsx)(eI.N, { className: ex.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: ey.me }),
        ],
    });
}
var ej = n(652215),
    eC = n(732139),
    eS = n(698279);
let ev = "expression-guild-",
    { itemIdForIndex: eb } = (0, eu.J)(ev),
    eO = `${ev}view-emoji-packs`;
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
        m = (0, el.rm)(eb(n)),
        f = !d && t === n,
        E = !u && c,
        h = a.type === eC.s.GUILD ? a.guild : null,
        g = a.type === eC.s.PACK ? a.pack : null,
        I = a.type === eC.s.GUILD || a.type === eC.s.PACK ? null : a.id,
        p = r[n + 1],
        A = r[n - 1],
        _ = null != g && null != A && A.type !== eC.s.PACK,
        y = null != g && p?.type !== eC.s.PACK,
        x = null != p && null != h && p.type !== eC.s.GUILD;
    return (0, i.jsxs)(s.Fragment, {
        children: [
            _ ? (0, i.jsx)(ef.iQ, {}) : null,
            (0, i.jsxs)(ef.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case eC.s.GUILD:
                            return e.guild.name;
                        case eC.s.PACK:
                            return e.pack.name;
                        case eC.s.UNICODE:
                            return (0, N.Nu)(e.id);
                        default:
                            return e.name;
                    }
                })(a),
                isSelected: f,
                isGlyph: null != I,
                listItemProps: m,
                onClick: () => {
                    (null != h &&
                        Y.default.track(ej.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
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
                              shouldAnimate: E,
                              isLocked: a.type === eC.s.GUILD && a.isNitroLocked,
                          })
                        : null,
                    null != g
                        ? (0, i.jsx)(ea.A, {
                              alt: "",
                              animated: !u,
                              shouldAnimate: E,
                              className: ex.ty,
                              emojiId: g.representativeEmojiId,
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
            x || y ? (0, i.jsx)(ef.iQ, {}) : null,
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
            onLeaveEmojiPacks: E,
            isViewingEmojiPacks: g = !1,
            showEmojiPacksDiscovery: I,
            onDismissEmojiPacksDiscovery: p,
        } = e,
        A = F.Om.useStore((e) => e.activeCategoryIndex),
        _ = (0, O.cr)({ sectionDescriptors: l, emojiListRef: n }),
        y = s.useCallback(
            (e) => {
                (E?.(), _(e));
            },
            [E, _],
        ),
        x = (0, h.p)(),
        j = (0, N.ss)(a, o, { guildId: o?.guild_id ?? c }),
        C = s.useMemo(() => (0, v.t)(m ? (0, N.CQ)() : j, d), [j, d, m]),
        S = s.useRef(null),
        b = (0, u.bG)([ed.A], () => ed.A.isFocused()),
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
                                    analyticsContext: x,
                                    categories: C,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: y,
                                    isWindowFocused: b,
                                    useReducedMotion: T,
                                    isViewingEmojiPacks: g,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [A, x, C, y, b, T, g],
        ),
        L = 77 * (null != f),
        P = s.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, i.jsx)(
                        eN,
                        { listItemId: eO, onClick: f, isSelected: g, showDiscoveryDot: I, onDismissDiscovery: p },
                        "view-emoji-packs",
                    );
                };
        }, [f, g, I, p]),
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
            firstUnicodeCategoryOffsetTop: D,
            rowCountBySection: w,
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
        U = s.useCallback(() => S.current?.getSectionDescriptors()[2]?.offset.top ?? D, [D]),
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
                (E?.(), e(M), S.current?.scrollTo(U()));
            },
            [U, M, E],
        ),
        W = s.useMemo(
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
        renderSection: W,
        rowCount: C.length,
        categoryHeight: k,
        getScrollOffsetForIndex: H,
        rowCountBySection: w,
        navId: "emoji-picker-categories",
        itemIdPrefix: ev,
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
    eD = n(802455),
    ew = n(683063),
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
    let E = u ? eA.intl.string(eA.t["Osi/uy"]) : t && n ? eA.intl.string(eA.t["5cRA/b"]) : eA.intl.string(eA.t.buV4av);
    return (0, i.jsx)(ew.u, {
        position: "top",
        title: u ? eA.intl.string(eA.t.ORK94p) : void 0,
        body: E,
        asset: (0, i.jsx)(eg.NitroWheelIcon, { size: "md", color: "currentColor" }),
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
        showOptionsButton: E = !0,
        showSortOptions: h,
        closePopout: g,
        defaultSearchPlaceholder: I,
    } = e;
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
                        defaultSearchPlaceholder: I ?? (0, N.wT)(l, c),
                    }),
                    l === eK.EmojiIntention.REACTION
                        ? (0, i.jsx)(eF, { checked: c, hasNitro: u, onClick: d, buttonRef: m })
                        : null,
                    E ? (0, i.jsx)(eM.A, { options: { type: "emoji", showSortOptions: h } }) : null,
                    l !== eK.EmojiIntention.NO_CUSTOM_EMOJI && f
                        ? (0, i.jsx)(eD.A, { channel: t, closePopout: g })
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
    e9 = n(414872),
    e7 = n(521440),
    te = n(690521),
    tt = n(463057),
    tn = n(240248),
    ti = n(546117),
    ts = n(37925),
    tl = n(914374),
    tr = n(462887),
    ta = n(559106),
    to = n(304072),
    tc = n(736653),
    tu = n(189551),
    td = n(594061),
    tm = n(771104),
    tf = n(612324),
    tE = n(442433),
    th = n(379350),
    tg = n(7584),
    tI = n(147421),
    tp = n(71393),
    tA = n(723702),
    t_ = n(109365),
    ty = n(126600),
    tx = n(840508);
let tN = "EXPRESSION_PICKER_FAVORITE_EMOJI";
var tj = n(522174),
    tC = n(814750),
    tS = n(310774);
function tv(e) {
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
            columnIndex: E,
            rowIndex: h,
            size: g,
            surrogateCodePoint: I,
            allowAnimatedEmoji: p,
            inNitroLockedSection: A,
            ref: _,
            ...y
        } = e,
        x = (0, u.bG)([tp.A], () => (t.type === P.i.GUILD ? tp.A.getGuild(t.guildId) : void 0), [t]),
        N = (0, te.N)(t);
    x?.name != null && (N = eA.intl.formatToPlainString(eA.t["nXv4/B"], { names: N, guildName: x.name }));
    let j = n ? eA.intl.formatToPlainString(eA.t["9FI9Z0"], { names: N }) : N,
        C = o ? `${j}, ${eA.intl.string(tj.default.q1D42l)}` : j,
        S = o && !A;
    return (0, i.jsx)(ta.vN, {
        children: (0, i.jsxs)("button", {
            ...y,
            className: r()(tS._X, {
                [tS.lG]: s,
                [tS.Lh]: l,
                [tS.Bx]: a,
                [tS.XC]: m,
                [tS.AC]: f,
                [tC.O]: S,
                [tS.TV]: c,
            }),
            "data-dnd-name": d ? N : void 0,
            "data-type": J.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: _,
            children: [
                (0, i.jsx)(th.A, {
                    "aria-label": C,
                    columnIndex: E,
                    rowIndex: h,
                    emoji: t,
                    size: g,
                    surrogateCodePoint: I,
                    allowAnimatedEmoji: p,
                    isLocked: !1,
                }),
                S ? (0, i.jsx)(t_.A, {}) : null,
            ],
        }),
    });
}
function tb(e) {
    let { ref: t, ...n } = e,
        {
            isDragging: l,
            isDropTarget: r,
            connect: a,
        } = (function (e) {
            let t = (0, f.oF)(e),
                [{ isDragging: n }, i] = (0, ty.i)(
                    () => ({
                        type: tN,
                        item: () => ({ emoji: e, favoriteKey: t }),
                        isDragging: (e) => e.getItem()?.favoriteKey === t,
                        collect: (e) => ({ isDragging: e.isDragging() }),
                    }),
                    [e, t],
                ),
                [{ isDropTarget: l }, r] = (0, tx.H)(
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
            return { isDragging: n, isDropTarget: l, connect: s.useCallback((e) => i(r(e)), [i, r]) };
        })(n.emoji),
        o = (0, tf.A)(a, t ?? null);
    return (0, i.jsx)(tv, { ...n, ref: o, isReorderable: !0, isDragging: l, isDropTarget: r });
}
function tO(e) {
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
            showEmojiFavoriteTooltip: E,
            surrogateCodePoint: h,
            getEmojiItemProps: g,
            isMediumSize: I,
            isLargeSize: p,
            pulseItemKey: A,
            allowAnimatedEmoji: _,
            setPulseItemKey: y,
            messageId: x,
            isBurstReaction: N,
            rowPosition: j,
            inNitroLockedSection: C,
            canReorderFavorites: S,
        } = e,
        [v, b] = s.useState(""),
        O = (0, u.bG)([eo.Ay], () => eo.Ay.useReducedMotion),
        T = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(o), [o]),
        R = s.useRef(null),
        { emoji: k, size: M, isDisabled: D, columnIndex: w, category: U } = t,
        G = S && U === eC.s.FAVORITES && !D;
    function F() {
        m.current || f.current || c(t);
    }
    let { ref: K, tabIndex: J, onFocus: V, ...H } = g(w, a) ?? {},
        W =
            v !== `${w}:${a}`
                ? (0, i.jsx)(G ? tb : tv, {
                      ref: K,
                      emoji: k,
                      isFavorite: T.isFavoriteEmojiWithoutFetchingLatest(k),
                      isLargeSize: p,
                      isMediumSize: I,
                      isInspected: r,
                      isDisabled: D,
                      showPulse: A === l,
                      allowAnimatedEmoji: _,
                      onFocus: V ?? F,
                      onMouseMove: F,
                      onClick: (e) => {
                          if (
                              null != R.current &&
                              null != j &&
                              null != x &&
                              !e.shiftKey &&
                              null != k.name &&
                              N &&
                              !O &&
                              _
                          ) {
                              let e = null == k.id ? tg.Ay.convertNameToSurrogate(k.name) : k.name,
                                  t = R.current.getBoundingClientRect();
                              ((t.x = j.x + (w + 1) * M), b(`${w}:${a}`), (0, tI.h)(x, e, k.id, t));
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
                      columnIndex: w,
                      rowIndex: a,
                      size: M,
                      surrogateCodePoint: h,
                      inNitroLockedSection: C,
                  })
                : null;
    return (0, s.createElement)(
        "li",
        { ...H, key: l, ref: R },
        E
            ? (0, i.jsx)(eE.m, {
                  text: eA.intl.formatToPlainString(eA.t.glqNsf, { key: (0, tA.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: W,
              })
            : W,
    );
}
let tT = (e) => {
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
            rowIndex: E,
            allowAnimatedEmoji: h,
            showEmojiFavoriteTooltip: g,
            channelGuildId: I,
            category: p,
            messageId: A,
            isBurstReaction: _,
            inNitroLockedSection: y,
            canReorderFavorites: x,
            handleScrollUpOnSectionCollapse: N,
        } = e,
        j = n(619508),
        C = n(404828),
        S = n(600003),
        v = n(318121),
        b = n(443336),
        T = n(258901),
        R = n(135974),
        L = n(8013),
        k = (0, tc.Ay)(),
        M = F.Om.getState(),
        [D, w] = s.useState(M.inspectedExpressionPosition),
        [G, K] = (0, to.A)(null, 300),
        J = s.useRef(null);
    (s.useEffect(
        () =>
            F.Om.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => w(e),
            ),
        [],
    ),
        s.useEffect(() => {
            td.bW.loadIfNecessary();
        }, []));
    let V = l === eC.as.LARGE,
        H = l === eC.as.MEDIUM;
    function B(e, t) {
        return null != D.source && D.rowIndex === e && D.columnIndex === t;
    }
    function W(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case O.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: l } = e,
                    c = B(n, l),
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, tr.M)(k)
                                ? T
                                : L
                            : (0, tr.M)(k)
                              ? j
                              : C
                        : c
                          ? (0, tr.M)(k)
                              ? b
                              : R
                          : (0, tr.M)(k)
                            ? S
                            : v,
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
                        { visibleRowIndex: g, columnIndex: I } = e,
                        { ref: p, tabIndex: A, onFocus: _, ...y } = u(I, E) ?? {},
                        x = B(g, I);
                    function N() {
                        m.current || f.current || o(e);
                    }
                    return (0, s.createElement)(
                        "li",
                        { ...y, key: t },
                        (0, i.jsx)(ta.vN, {
                            children: (0, i.jsx)("button", {
                                "aria-label": d,
                                ref: p,
                                className: r()(tS._X, { [tS.lG]: V, [tS.Lh]: H, [tS.Bx]: x && !h, [tS.TV]: G === t }),
                                onFocus: _ ?? N,
                                onMouseOver: N,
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
                                (0, tu.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || N(),
                                Y.default.track(ej.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, i.jsx)("img", { className: tS.Kk, src: d, alt: "" }),
                    ariaLabel: h,
                    shouldShowRoundHighlight: !0,
                });
            }
            case O.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: s } = e,
                    l = B(s, n);
                return (0, i.jsx)(
                    tO,
                    {
                        rowIndex: E,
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
                        showEmojiFavoriteTooltip: g,
                        messageId: A,
                        isBurstReaction: _,
                        rowPosition: J?.current?.getBoundingClientRect(),
                        inNitroLockedSection: y,
                        canReorderFavorites: x,
                    },
                    t,
                );
            }
        }
    }
    function z(e) {
        return (0, i.jsx)("ul", {
            ...d(E),
            className: r()(tS.ND, { [tS.HO]: V, [tS.X$]: H }),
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
              className: tS.Ng,
              children: [
                  (0, i.jsx)("div", { className: r()(tS.V6, { [tS.$3]: 0 === Z.length }), children: z(Z) }),
                  (0, i.jsxs)("div", {
                      className: tS.bc,
                      children: [
                          (0, i.jsx)("div", {
                              className: r()(tS.eE, { [tS.eM]: 1 === X.length, [tS.Wk]: Z.length > 0 }),
                              children: z(X),
                          }),
                          (0, i.jsxs)("div", {
                              className: r()(tS.lD, { [tS.EI]: V, [tS.qU]: H, [tS.Wk]: Z.length > 0 }),
                              children: [
                                  (0, i.jsx)(tm.A, { foreground: tS.rI }),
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
var tR = n(627167),
    tL = n(682901),
    tP = n(650583),
    tk = n(524177),
    tM = n(703305),
    tD = n(315584);
let tw = 0;
function tU() {
    0 !== tw && (window.cancelAnimationFrame(tw), (tw = 0));
}
let tG = e1.D + (0, tn.xI)(e$.A.space.PX_10),
    tF = tG + 8,
    tK = s.memo(function (e) {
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
                showEmojiPacksDiscovery: E,
                onDismissEmojiPacksDiscovery: g,
                setUpsellConfigs: I,
                sectionDescriptors: A,
                rowCountBySection: y,
                collapsedSections: x,
                setCollapsedSections: j,
                getEmojiItemProps: C,
                getEmojiRowProps: S,
                rowCount: v,
                isUsingKeyboardNavigation: b,
                channelGuildId: T,
                messageId: R,
                isBurstReaction: L,
                canReorderFavorites: P,
            } = e,
            M = (0, k.H)("emoji_picker_list"),
            D = (0, K.RQ)((e) => e.searchQuery),
            w = "" !== D,
            U = E && null != f,
            G = 0;
        U && (G = w ? tF : tG);
        let H = s.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), g(e));
                },
                [o, g],
            ),
            W = s.useCallback(
                () =>
                    U && null != f
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(tD.cn, { [tD.tY]: w }),
                                  onKeyDown: (e) => {
                                      e.key !== tP.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(e1.A, { onViewEmojiPacks: f, onDismiss: H }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [U, w, f, H],
            ),
            z = s.useRef(!1),
            X = F.Om.useStore((e) => e.activeCategoryIndex),
            Q = Z.Sf.useSetting(),
            ee = (0, u.bG)([$.default], () => $.default.getCurrentUser()),
            et = (0, q.ki)(ee),
            { location: en } = (0, h.p)(),
            { analyticsLocations: ei } = (0, _.Ay)(),
            [el, er] = s.useState(!1),
            {
                listPadding: ea,
                renderRow: eo,
                renderSection: eu,
                renderSectionHeader: ed,
                renderSectionFooter: ef,
                sectionHeaderHeight: eE,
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
                        getEmojiItemProps: E,
                        getEmojiRowProps: g,
                        isScrolling: I,
                        isUsingKeyboardNavigation: p,
                        allowAnimatedEmoji: A,
                        channelGuildId: _,
                        messageId: y,
                        isBurstReaction: x,
                        canReorderFavorites: j,
                        emojiListRef: C,
                        hasListHeader: S,
                    } = e,
                    v = (0, h.p)(),
                    b = s.useMemo(() => ("" !== n ? eZ.A.convert.toCodePoint(n) : ""), [n]),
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
                                    Y.default.track(ej.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                        location: v.location,
                                        tab: eS.kx.EMOJI,
                                        collapsed: !s,
                                        guild_id: n.id,
                                    }),
                                f(i));
                        },
                        [v, t, f],
                    ),
                    P = s.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === O.bm.EMOJI ? (0, te.N)(e.emoji) : e.name;
                        (tU(),
                            (tw = window.requestAnimationFrame(() => {
                                (F.Om.setInspectedExpressionPosition(t, n, J.t.MOUSE_EVENT),
                                    F.Om.setSearchPlaceholder(i),
                                    (tw = 0));
                            })));
                    }, []),
                    k = (0, u.bG)([B.HP], () => B.HP.hasHotspot(B._2.FAVORITE_EMOJI_TOOLTIP), []),
                    M = s.useMemo(
                        () =>
                            es().memoize((e, t) => {
                                let n = l[e],
                                    s = m[t.sectionIndex];
                                return (0, i.jsx)(
                                    tT,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: a,
                                        surrogateCodePoint: b,
                                        onInspect: P,
                                        onSelect: o,
                                        getEmojiItemProps: E,
                                        getEmojiRowProps: g,
                                        isScrolling: I,
                                        isUsingKeyboardNavigation: p,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: k,
                                        channelGuildId: _,
                                        category: s.sectionId,
                                        messageId: y,
                                        isBurstReaction: x,
                                        inNitroLockedSection: s.isNitroLocked,
                                        canReorderFavorites: j,
                                        handleScrollUpOnSectionCollapse: function () {
                                            C.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [l, m, a, b, P, o, E, g, I, p, A, k, _, y, x, j, C],
                    );
                s.useEffect(() => () => M.cache?.clear?.(), [M]);
                let D = s.useMemo(
                        () =>
                            es().memoize((e) => {
                                let n = m[e];
                                if (null == n) return;
                                let { guild: s, pack: l, categoryId: a, type: o, sectionId: u } = n;
                                if (o === eC.s.SEARCH_RESULTS) return;
                                let d = (function (e) {
                                        let { type: t, guild: n, categoryId: s } = e;
                                        return t === eC.s.PACK
                                            ? (0, i.jsx)(eg.NitroWheelIcon, {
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
                                                        className: tk.I4,
                                                    })
                                              : null == s
                                                ? null
                                                : (0, i.jsx)(ec.A, {
                                                      categoryId: s,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(n),
                                    f = l?.name ?? s?.name;
                                null != a && (f = (0, N.Nu)(a, s?.name));
                                let E = t.has(u),
                                    h =
                                        E && null != n.previewEmojis
                                            ? (0, i.jsx)(tl.A, { emojis: n.previewEmojis, totalCount: n.count })
                                            : null,
                                    g =
                                        o === eC.s.PACK
                                            ? (0, i.jsx)(eX.Q, {
                                                  text: eA.intl.string(e_.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eA.intl.string(e_.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== tP.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    ti.A,
                                    {
                                        className: r()(tk.ln, tM.bV),
                                        icon: d,
                                        isCollapsed: E,
                                        collapsedPreview: h,
                                        onClick: () => L(u, s),
                                        trailing: g,
                                        children: f,
                                    },
                                    u,
                                );
                            }),
                        [m, t, L, c],
                    ),
                    w = (0, e3.k0)(),
                    U = s.useCallback(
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
                                    className: r()(tD.Wy, tk.uW, {
                                        [tD.YD]: e === m.length - 1,
                                        [tD.jl]: t.has(s.sectionId) || c,
                                        [tM.ES]: s.isNitroLocked,
                                        [tM.yW]: o,
                                        [tM.Mk]: a,
                                        [tD.T5]: l || a,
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
                                ? w
                                    ? (0, i.jsx)(e9.a, {})
                                    : (0, i.jsx)(ts.p, {}, "nitro-start-divider")
                                : T(e)
                                  ? (0, i.jsx)(ts.v, {}, "nitro-end-divider")
                                  : null,
                        [R, T, w],
                    ),
                    K = s.useCallback((e) => (R(e) ? 41 : 33 * !!T(e)), [R, T]);
                return {
                    listPadding: s.useMemo(() => ["" === d || S ? 0 : 8, 0, 72, 0], [d, S]),
                    renderRow: M,
                    renderSection: U,
                    renderSectionHeader: D,
                    renderSectionFooter: G,
                    sectionHeaderHeight: s.useCallback((e) => 40 * (m[e].type !== eC.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: K,
                };
            })({
                collapsedSections: x,
                diversitySurrogate: l,
                emojiGrid: a,
                emojiSize: c,
                onEmojiSelect: d,
                onRemovePack: m,
                searchQuery: D,
                sectionDescriptors: A,
                setCollapsedSections: j,
                getEmojiItemProps: C,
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
            eI = (0, V.Fk)({
                activeCategoryIndex: X,
                isScrolling: z,
                listRef: o,
                onActiveCategoryIndexChange: function (e) {
                    "" === D && F.Om.setActiveCategoryIndex(e);
                },
                scrollOffset: +!!M,
                searchQuery: D,
                disableForSearch: !1,
            });
        (0, V.FV)({ searchQuery: D, activeCategoryIndex: X, listRef: o });
        let ep = s.useCallback(
                (e) => {
                    (eI(e),
                        tJ({
                            emojiListRef: o,
                            sectionDescriptors: A,
                            scrollTop: e,
                            searchQuery: D,
                            setShowUpsell: er,
                        }));
                },
                [eI, o, A, D, er],
            ),
            ey = A.length > 0;
        (s.useEffect(() => {
            el &&
                (Y.default.track(ej.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tL.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, e8.sq)(ej.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, e4.uq)(tL.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, el]),
            s.useEffect(() => {
                "" !== D && er(!1);
            }, [D]));
        let ex = s.useRef(null);
        s.useEffect(
            () => (
                clearTimeout(ex.current),
                (ex.current = setTimeout(() => {
                    (ey
                        ? eY.O.announce(eA.intl.string(eA.t.uZ4F2O), "polite")
                        : eY.O.announce(eA.intl.string(eA.t.IxxiKF), "assertive"),
                        (ex.current = null));
                }, 200)),
                () => {
                    clearTimeout(ex.current);
                }
            ),
            [ey, D],
        );
        let eN = (0, i.jsx)(eP.E, {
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
                          rowCount: v,
                          rowCountBySection: y,
                          rowHeight: c + 8 + 2,
                          sectionHeaderHeight: eE,
                          sectionFooterHeight: eh,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : U
                      ? (0, i.jsxs)(eq.B, {
                            className: tD.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [W(), (0, i.jsx)(eQ.A, { message: eN, className: tD.XE })],
                        })
                      : (0, i.jsx)(eQ.A, { message: eN, className: tD.BZ }),
                et || ez.Fr
                    ? null
                    : (0, i.jsx)(e6.d, {
                          className: tM.Kv,
                          showUpsell: el,
                          text:
                              ((t = (0, tt.Dd)(tL.PremiumTypes.TIER_2)),
                              eA.intl.format(eA.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      I({ type: O.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, e5.qD)()), (0, tt.LE)(n, tL.pe.TIER_2) ?? eA.intl.string(eA.t.BmJkbd)),
                          buttonAnalyticsObject: { section: ej.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, i.jsx)(e7.l, {
                              size: "sm",
                              className: tD.ij,
                              location: p.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    tJ = es().throttle(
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
var tV = n(580055);
let tH = eC.as.MEDIUM,
    tB = new Set([eC.s.GUILD, eC.s.PACK, eC.s.UNICODE, eC.s.FAVORITES, eC.s.RECENT]);
function tW(e) {
    return e.stopPropagation();
}
function tz() {
    (tU(), (0, Q.Uf)(F.Om));
}
function tZ(e) {
    (0, Q.J2)(e) && tz();
}
function tX(e, t) {
    F.Om.setInspectedExpressionPosition(e, t, J.t.GRID_NAVIGATOR_EVENT);
}
let t$ = o()(N.bo, 200),
    tY = o()(N.Wi, 200),
    tq = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    tQ = [d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    t0 = [],
    t1 = s.memo(function (e) {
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
                analyticsOverride: eu = tq,
                messageId: ed,
                showAddEmojiButton: em,
                showOptionsButton: ef,
                showOnlyUnicode: eE = !1,
                headerLead: eh,
                ref: eg,
                combinedSearch: eI,
                defaultSearchPlaceholder: eA,
                isViewingEmojiPacks: e_,
                onViewEmojiPacksChange: ey,
            } = e,
            [ex, eN] = s.useState(null),
            eS = s.useRef(""),
            ev = (0, K.RQ)((e) => e.searchQuery),
            eb = s.useRef(null),
            eO = s.useRef(null),
            eT = s.useRef(null),
            eL = (0, k.H)("emoji_picker") && !eE && (0, v.z)(o);
        s.useEffect(() => {
            eL && (0, M.Fp)();
        }, [eL]);
        let [eP, ek] = s.useState(!1),
            eM = eL && (e_ ?? eP),
            eD = ey ?? ek,
            ew = s.useCallback(() => {
                ((0, K.Ri)(""), eD(!0));
            }, [eD]),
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
            ez = s.useCallback(() => {
                (eF(), eD(!1));
            }, [eF, eD]),
            [eZ, eX] = (0, y.kn)(eL && !eM ? tQ : t0),
            e$ = eZ === d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eY = s.useCallback(
                (e) => {
                    (e === ep.i.USER_DISMISS && eT.current?.focus(), eX(e));
                },
                [eX],
            ),
            eq = s.useCallback((e) => {
                (eT.current?.focus(), (0, M.M5)(e));
            }, []),
            eQ = (0, w.A)(eL),
            e0 = (0, u.bG)([X.A], () => (null == Q && null != ea ? X.A.getDefaultChannel(ea) : null), [Q, ea]),
            e1 = Q ?? e0,
            e2 = e1?.getGuildId() ?? ea ?? null,
            [e3, e5] = s.useState(!1),
            e8 = s.useRef(null),
            e4 = $.default.getCurrentUser(),
            e6 = (0, q.ki)(e4),
            e9 = e3 && e6,
            { location: e7 } = (0, h.p)(),
            { page: te, section: tt, object: tn, openPopoutType: ti, popoutLocation: ts } = eu,
            tl = s.useMemo(() => ({ ...e7, section: tt ?? ej.JJy.EMOJI_PICKER_POPOUT }), [e7, tt]),
            { analyticsLocations: tr } = (0, _.Ay)(p.A.EMOJI_PICKER),
            ta = (0, tV.M)(o, e2, eE),
            to = (0, u.bG)([z.Ay], () => z.Ay.emojiPickerSortOrder),
            tc = ta ? to : tR.h.DEFAULT,
            tu = (0, u.bG)([L.Ay], () =>
                (0, en.P5)(tc)
                    ? o === eK.EmojiIntention.REACTION
                        ? L.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : L.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : en.Bi,
            ),
            td = s.useCallback((e, t) => (tB.has(t.type) ? (0, tV.A)(e, tc, tu) : e), [tc, tu]),
            { diversitySurrogate: tm } = (0, u.cf)([L.Ay], () => ({ diversitySurrogate: L.Ay.diversitySurrogate })),
            tf = null != eI,
            tE = tf && "" !== ev,
            th = (0, N.sL)(tf ? "" : ev, e1, o, eE),
            tg = s.useCallback(() => eT.current?.focus(), [eT]);
        (0, et.A)(tE, tg);
        let tI = null == th ? 0 : th.locked.length + th.unlocked.length,
            tp = Z.iM.useSetting(),
            tA = s.useMemo(() => new Set(tp), [tp]),
            t_ = s.useCallback((e) => {
                Z.iM.updateSetting(Array.from(e));
            }, []),
            ty = (0, V.oV)({
                gridWrapperRef: eb,
                containerWidth: er,
                showingEmptyState: tE,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: tx,
                sectionDescriptors: tN,
                emojiGrid: tj,
                columnCounts: tC,
            } = (0, O.wu)({
                gridWidth: ty,
                fallbackGuildId: e2,
                channel: e1,
                pickerIntention: o,
                emojiSearchResults: th,
                collapsedSections: tA,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: tH,
                pinnedPacks: eQ,
                showOnlyUnicode: eE,
                sortSectionEmojis: tc === tR.h.DEFAULT ? void 0 : td,
            }),
            { newlyAddedEmojis: tS } = (0, C.A)(e2, o);
        (0, j.y)({ intention: o, isBurstReaction: e3, analyticsObject: tn });
        let tv = s.useCallback(() => {
            let e = tS.length > 0 ? tS[0].id : null;
            ((0, G.uV)(e2, e), (0, j.A)({ intention: o, isBurstReaction: e3, analyticsObject: tn }));
        }, [tS, e2, o, e3, tn]);
        s.useImperativeHandle(eg, () => ({ onPickerOpen: tv }), [tv]);
        let tb = s.useCallback(() => {
                (ei(),
                    eo?.(),
                    (0, W.A)({
                        subscriptionTier: tL.pe.TIER_2,
                        analyticsLocations: [...tr, p.A.EMOJI_PACKS],
                        analyticsObject: { ...tl, object: ej.ZSU.EMOJI },
                    }));
            }, [tl, tr, ei, eo]),
            tO = (0, O.Mq)({
                pickerIntention: o,
                selectedChannel: e1,
                fallbackGuildId: e2,
                closePopout: ei,
                onSelectEmoji: el,
                setUpsellConfigs: (e) => {
                    e?.type === O.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === P.i.PACK ? tb() : eN(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== ev
                        ? (0, N.Wf)({
                              emoji: e.emoji,
                              location: { ...tl, object: ej.ZSU.EMOJI },
                              searchQuery: ev,
                              isLocked: null != t,
                              intention: o,
                              messageId: ed,
                          })
                        : (0, N._7)({
                              emoji: e.emoji,
                              location: { ...tl, object: tn ?? ej.ZSU.EMOJI, ...(null != te && { page: te }) },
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
                    (0, N.C5)({ emoji: e.emoji, location: { ...tl, object: ej.ZSU.EMOJI } });
                },
            }),
            tT = s.useCallback(() => {
                (ei(), eo?.());
            }, [ei, eo]),
            {
                getItemProps: tP,
                getRowProps: tk,
                gridContainerProps: tM,
                handleGridContainerKeyDown: tD,
                isUsingKeyboardNavigation: tw,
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
                    E = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(d), [d]),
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
                                    return void (E.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, f.Sw)(e.emoji)
                                        : ((0, N.C5)({ emoji: e.emoji, location: { ...t, object: ej.ZSU.EMOJI } }),
                                          (0, f.V4)(e.emoji)));
                                let s = {
                                    page: null != d ? ej.liQ.GUILD_CHANNEL : ej.liQ.DM_CHANNEL,
                                    section: ej.JJy.EMOJI_PICKER_POPOUT,
                                    object: ej.ZSU.EMOJI,
                                };
                                (m &&
                                    (s = {
                                        page: null != d ? ej.liQ.GUILD_CHANNEL : ej.liQ.DM_CHANNEL,
                                        section: ej.JJy.EMOJI_PICKER_POPOUT,
                                        object: ej.ZSU.EMOJI,
                                    }),
                                    (0, N._7)({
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
                        [l, r, d, n, E, t, m],
                    ),
                    {
                        gridDispatch: g,
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: _,
                        isUsingKeyboardNavigation: y,
                    } = (0, V.Ff)({
                        columnCounts: i,
                        gridNavigatorId: eC.lq,
                        itemGrid: a,
                        itemList: o,
                        onGridNavigatorItemSelect: h,
                        onGridNavigatorPositionChange: tX,
                    });
                return (
                    s.useEffect(
                        () =>
                            F.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: i } = e;
                                    i !== J.t.GRID_NAVIGATOR_EVENT && g({ type: c.n.SET_FOCUSED_POSITION, x: t, y: n });
                                },
                            ),
                        [g],
                    ),
                    {
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: _,
                        isUsingKeyboardNavigation: y,
                    }
                );
            })({
                pickerIntention: o,
                analyticsLocation: tl,
                columnCounts: tC,
                onSelectEmoji: el,
                onSelectPackEmoji: tO,
                emojiGrid: tj,
                emojiList: eO,
                channelGuildId: e2,
                isBurstReaction: e9,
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
                eM && "" !== ev && eD(!1);
            }, [eM, ev, eD]),
            s.useEffect(() => {
                ec || (0, K.Ri)("");
            }, [ec]),
            s.useEffect(
                () => (
                    Y.default.track(ej.HAw.OPEN_POPOUT, {
                        type: ti ?? "Emoji Picker",
                        guild_id: e2,
                        location: ts,
                        ...(0, A.dI)(e1),
                    }),
                    () => {
                        (t$.cancel(), tY.cancel());
                    }
                ),
                [ti, e2, ts, e1],
            ),
            (0, g.Ay)(() => ((0, N.V$)({ intention: o, location: tl }), (eS.current = ev), F.Om.resetStoreState)),
            s.useEffect(() => () => (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP), []),
            s.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = F.Om.getState().inspectedExpressionPosition;
                tj[t]?.[e] == null && 0 !== e && F.Om.setInspectedExpressionPosition(0, 0);
            }, [tj]),
            s.useEffect(() => {
                if (("" === eS.current && "" !== ev && (0, N.EG)(tl, o), "" !== ev && eS.current !== ev && !tf)) {
                    let e = F.Om.getAnalyticsId();
                    0 === tI
                        ? t$({ location: tl, searchQuery: ev, intention: o, loadId: e })
                        : tY({
                              totalResults: tI,
                              numEmojiLocked: th?.locked.length ?? 0,
                              location: tl,
                              searchQuery: ev,
                              intention: o,
                              loadId: e,
                          });
                }
                eS.current = ev;
            }, [ev, tl, tI, th, o, tf]));
        let tU = es ? "div" : m.l,
            tG = s.useId(),
            tF = null != eh && !es;
        function tJ(e, t) {
            tO(e, { ...t, isBurst: e9 });
        }
        ex?.type === O.a2.PREMIUM
            ? (a = (0, i.jsx)(R.default, {
                  onUpsellClicked: tT,
                  emojiDescriptor: ex.emojiDescriptor,
                  pickerIntention: o,
                  analyticsLocation: tl,
                  onClose: () => eN(null),
                  channel: e1,
              }))
            : ex?.type === O.a2.ROLE_SUBSCRIPTION &&
              (a = (0, i.jsx)(H.A, { onClose: () => eN(null), guildId: ex.guildId, emojiId: ex.emojiId }));
        let t1 = (0, I.A)((e, t, n) => {
                tJ(
                    {
                        type: O.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: tH,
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
                headerLead: eh,
                headerLeadId: tG,
                pickerIntention: o,
                emojiListRef: eO,
                onKeyDown: (e) => {
                    tE ? eG.current?.handleKeyDown(e) : eM || tD?.(e);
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
            }),
            t3 = [];
        L.Ay.hasFavoriteEmojis(e2) || t3.push(d.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let t5 = (0, i.jsxs)(s.Fragment, {
                children: [
                    es ? t2 : null,
                    (0, i.jsxs)("div", {
                        className: eJ.uK,
                        ref: eb,
                        children: [
                            (0, i.jsxs)("div", {
                                inert: eM,
                                children: [
                                    (0, i.jsx)(T.A, { channel: e1, closePopout: ei }),
                                    (0, i.jsx)(x.Ay, {
                                        contentTypes: t3,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === d.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, i.jsx)(b.A, { markAsDismissed: () => n(ep.i.UNKNOWN) });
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
                                        ? (0, i.jsx)(tK, {
                                              collapsedSections: tA,
                                              diversitySurrogate: tm,
                                              emojiGrid: tj,
                                              emojiListRef: eO,
                                              emojiSize: tH,
                                              getEmojiItemProps: tP,
                                              getEmojiRowProps: tk,
                                              gridWidth: ty,
                                              isUsingKeyboardNavigation: tw,
                                              onEmojiSelect: tJ,
                                              onRemovePack: eq,
                                              onViewEmojiPacks: eL ? ew : void 0,
                                              showEmojiPacksDiscovery: e$,
                                              onDismissEmojiPacksDiscovery: eY,
                                              setUpsellConfigs: eN,
                                              rowCount: tj.length,
                                              rowCountBySection: tx,
                                              sectionDescriptors: tN,
                                              setCollapsedSections: t_,
                                              channelGuildId: e2,
                                              messageId: ed,
                                              isBurstReaction: e9,
                                              canReorderFavorites: tc === tR.h.DEFAULT,
                                          })
                                        : null,
                            }),
                            eM
                                ? (0, i.jsx)("div", {
                                      className: eJ.JZ,
                                      ref: eU,
                                      children: (0, i.jsx)(D.A, { onBack: ez, onSelectEmoji: t1 }),
                                  })
                                : null,
                        ],
                    }),
                    eM
                        ? null
                        : (0, i.jsx)(eW.Yz, {
                              emojiGrid: tj,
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
            t8 = (0, i.jsx)(E.A, {
                ...tl,
                children: (0, i.jsxs)(tU, {
                    id: eC.Do,
                    "aria-labelledby": es ? eC.k1 : tF ? eV(tG) : void 0,
                    "aria-describedby": tF ? eH(tG) : void 0,
                    role: es ? "tabpanel" : void 0,
                    className: r()(eJ.iE, { [eJ.r6]: es, [eJ.T2]: null != eh, [eJ.cB]: e9 }),
                    children: [
                        es ? null : t2,
                        (0, i.jsx)("div", {
                            className: eJ.Fb,
                            onScroll: tW,
                            onMouseLeave: tz,
                            onMouseMove: tZ,
                            children:
                                tE && null != eI
                                    ? (0, i.jsxs)(s.Fragment, {
                                          children: [
                                              es ? t2 : null,
                                              (0, i.jsx)(ee.A, {
                                                  ref: eG,
                                                  channel: e1,
                                                  pickerIntention: o,
                                                  stickers: eI.stickers,
                                                  onSelectEmoji: el,
                                                  setUpsellConfigs: eN,
                                                  analyticsLocation: tl,
                                                  closePopout: ei,
                                                  isBurstReaction: e9,
                                                  messageId: ed,
                                              }),
                                              a,
                                          ],
                                      })
                                    : t5,
                        }),
                        tE
                            ? null
                            : (0, i.jsx)(eR, {
                                  className: eJ.jv,
                                  emojiListRef: eO,
                                  sectionDescriptors: tN,
                                  intention: o,
                                  channel: e1,
                                  fallbackGuildId: e2,
                                  pinnedPacks: eQ,
                                  showOnlyUnicode: eE,
                                  onViewEmojiPacks: eL ? ew : void 0,
                                  onLeaveEmojiPacks: eM ? ez : void 0,
                                  isViewingEmojiPacks: eM,
                                  showEmojiPacksDiscovery: e$,
                                  onDismissEmojiPacksDiscovery: eX,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(_.f5, { value: tr, children: t8 });
    });
