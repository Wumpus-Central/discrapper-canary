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
    g = n(212245),
    h = n(964486),
    I = n(765548),
    p = n(793574),
    A = n(149468),
    x = n(688810),
    _ = n(263775),
    y = n(379848),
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
    X = n(253932),
    Z = n(808728),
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
    eg = n(939249),
    eh = n(403581),
    eI = n(329921),
    ep = n(49999),
    eA = n(792996),
    ex = n(997758),
    e_ = n(468785),
    ey = n(352412);
function ej(e) {
    let { onClick: t, listItemId: n, isSelected: l = !1, showDiscoveryDot: a, onDismissDiscovery: o } = e,
        c = eA.intl.string(ex.default["3D0GLv"]),
        u = (0, el.rm)(n);
    return (0, i.jsxs)(s.Fragment, {
        children: [
            (0, i.jsx)(eE.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, i.jsxs)("div", {
                    className: ey.HE,
                    children: [
                        (0, i.jsx)(eg.D, {
                            ...u,
                            "aria-label": a ? `${c}, ${eA.intl.string(eA.t.y2b7CA)}` : c,
                            "aria-current": l ? "true" : void 0,
                            className: r()(e_.Vs, e_._V, { [e_.z]: l }),
                            onClick: function () {
                                (a && o(ep.i.TAKE_ACTION), t());
                            },
                            children: (0, i.jsx)(eh.NitroWheelIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: "currentColor",
                                className: e_.Yl,
                            }),
                        }),
                        a ? (0, i.jsx)(eI.N, { className: ey.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: e_.me }),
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
        E = !u && c,
        g = a.type === eC.s.GUILD ? a.guild : null,
        h = a.type === eC.s.PACK ? a.pack : null,
        I = a.type === eC.s.GUILD || a.type === eC.s.PACK ? null : a.id,
        p = r[n + 1],
        A = r[n - 1],
        x = null != h && null != A && A.type !== eC.s.PACK,
        _ = null != h && p?.type !== eC.s.PACK,
        y = null != p && null != g && p.type !== eC.s.GUILD;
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
                    (null != g &&
                        Y.default.track(eN.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                            location: l?.location,
                            tab: eS.kx.EMOJI,
                            guild_id: g.id,
                        }),
                        o(n));
                },
                children: [
                    null != g
                        ? (0, i.jsx)(em.A, {
                              guild: g,
                              isSelected: f,
                              shouldAnimate: E,
                              isLocked: a.type === eC.s.GUILD && a.isNitroLocked,
                          })
                        : null,
                    null != h
                        ? (0, i.jsx)(ea.A, {
                              alt: "",
                              animated: !u,
                              shouldAnimate: E,
                              className: ey.ty,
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
            y || _ ? (0, i.jsx)(ef.iQ, {}) : null,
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
            isViewingEmojiPacks: h = !1,
            showEmojiPacksDiscovery: I,
            onDismissEmojiPacksDiscovery: p,
        } = e,
        A = F.Om.useStore((e) => e.activeCategoryIndex),
        x = (0, O.cr)({ sectionDescriptors: l, emojiListRef: n }),
        _ = s.useCallback(
            (e) => {
                (E?.(), x(e));
            },
            [E, x],
        ),
        y = (0, g.p)(),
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
                                    analyticsContext: y,
                                    categories: C,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: _,
                                    isWindowFocused: v,
                                    useReducedMotion: T,
                                    isViewingEmojiPacks: h,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [A, y, C, _, v, T, h],
        ),
        L = 77 * (null != f),
        P = s.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, i.jsx)(
                        ej,
                        { listItemId: eO, onClick: f, isSelected: h, showDiscoveryDot: I, onDismissDiscovery: p },
                        "view-emoji-packs",
                    );
                };
        }, [f, h, I, p]),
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
    eD = n(802455),
    ew = n(683063),
    eU = n(876798),
    eG = n(343032);
function eF(e) {
    let { checked: t, hasNitro: n, onClick: l, buttonRef: r } = e,
        a = n ? [d.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [o, c] = (0, _.kn)(a),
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
            showSortOptions: g,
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
                    E ? (0, i.jsx)(eM.A, { options: { type: "emoji", showSortOptions: g } }) : null,
                    l !== eK.EmojiIntention.NO_CUSTOM_EMOJI && f
                        ? (0, i.jsx)(eD.A, { channel: t, closePopout: h })
                        : null,
                ],
            }),
        ],
    });
};
var eW = n(8517),
    ez = n(607399),
    eX = n(393001),
    eZ = n(123292),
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
    tg = n(379350),
    th = n(7584),
    tI = n(147421),
    tp = n(71393),
    tA = n(723702),
    tx = n(109365),
    t_ = n(126600),
    ty = n(840508);
let tj = "EXPRESSION_PICKER_FAVORITE_EMOJI";
var tN = n(522174),
    tC = n(814750),
    tS = n(310774);
function tb(e) {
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
            rowIndex: g,
            size: h,
            surrogateCodePoint: I,
            allowAnimatedEmoji: p,
            inNitroLockedSection: A,
            ref: x,
            ..._
        } = e,
        y = (0, u.bG)([tp.A], () => (t.type === P.i.GUILD ? tp.A.getGuild(t.guildId) : void 0), [t]),
        j = (0, te.N)(t);
    y?.name != null && (j = eA.intl.formatToPlainString(eA.t["nXv4/B"], { names: j, guildName: y.name }));
    let N = n ? eA.intl.formatToPlainString(eA.t["9FI9Z0"], { names: j }) : j,
        C = o ? `${N}, ${eA.intl.string(tN.default.q1D42l)}` : N,
        S = o && !A;
    return (0, i.jsx)(ta.vN, {
        children: (0, i.jsxs)("button", {
            ..._,
            className: r()(tS._X, {
                [tS.lG]: s,
                [tS.Lh]: l,
                [tS.Bx]: a,
                [tS.XC]: m,
                [tS.AC]: f,
                [tC.O]: S,
                [tS.TV]: c,
            }),
            "data-dnd-name": d ? j : void 0,
            "data-type": J.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: x,
            children: [
                (0, i.jsx)(tg.A, {
                    "aria-label": C,
                    columnIndex: E,
                    rowIndex: g,
                    emoji: t,
                    size: h,
                    surrogateCodePoint: I,
                    allowAnimatedEmoji: p,
                    isLocked: !1,
                }),
                S ? (0, i.jsx)(tx.A, {}) : null,
            ],
        }),
    });
}
function tv(e) {
    let { ref: t, ...n } = e,
        {
            isDragging: l,
            isDropTarget: r,
            connect: a,
        } = (function (e) {
            let t = (0, f.oF)(e),
                [{ isDragging: n }, i] = (0, t_.i)(
                    () => ({
                        type: tj,
                        item: () => ({ emoji: e, favoriteKey: t }),
                        isDragging: (e) => e.getItem()?.favoriteKey === t,
                        collect: (e) => ({ isDragging: e.isDragging() }),
                    }),
                    [e, t],
                ),
                [{ isDropTarget: l }, r] = (0, ty.H)(
                    () => ({
                        accept: tj,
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
    return (0, i.jsx)(tb, { ...n, ref: o, isReorderable: !0, isDragging: l, isDropTarget: r });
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
            surrogateCodePoint: g,
            getEmojiItemProps: h,
            isMediumSize: I,
            isLargeSize: p,
            pulseItemKey: A,
            allowAnimatedEmoji: x,
            setPulseItemKey: _,
            messageId: y,
            isBurstReaction: j,
            rowPosition: N,
            inNitroLockedSection: C,
            canReorderFavorites: S,
        } = e,
        [b, v] = s.useState(""),
        O = (0, u.bG)([eo.Ay], () => eo.Ay.useReducedMotion),
        T = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(o), [o]),
        R = s.useRef(null),
        { emoji: k, size: M, isDisabled: D, columnIndex: w, category: U } = t,
        G = S && U === eC.s.FAVORITES && !D;
    function F() {
        m.current || f.current || c(t);
    }
    let { ref: K, tabIndex: J, onFocus: V, ...H } = h(w, a) ?? {},
        W =
            b !== `${w}:${a}`
                ? (0, i.jsx)(G ? tv : tb, {
                      ref: K,
                      emoji: k,
                      isFavorite: T.isFavoriteEmojiWithoutFetchingLatest(k),
                      isLargeSize: p,
                      isMediumSize: I,
                      isInspected: r,
                      isDisabled: D,
                      showPulse: A === l,
                      allowAnimatedEmoji: x,
                      onFocus: V ?? F,
                      onMouseMove: F,
                      onClick: (e) => {
                          if (
                              null != R.current &&
                              null != N &&
                              null != y &&
                              !e.shiftKey &&
                              null != k.name &&
                              j &&
                              !O &&
                              x
                          ) {
                              let e = null == k.id ? th.Ay.convertNameToSurrogate(k.name) : k.name,
                                  t = R.current.getBoundingClientRect();
                              ((t.x = N.x + (w + 1) * M), v(`${w}:${a}`), (0, tI.h)(y, e, k.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || f.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !L.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(k) &&
                                  _(l),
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
                      surrogateCodePoint: g,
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
            allowAnimatedEmoji: g,
            showEmojiFavoriteTooltip: h,
            channelGuildId: I,
            category: p,
            messageId: A,
            isBurstReaction: x,
            inNitroLockedSection: _,
            canReorderFavorites: y,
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
                              ? N
                              : C
                        : c
                          ? (0, tr.M)(k)
                              ? v
                              : R
                          : (0, tr.M)(k)
                            ? S
                            : b,
                    g = eA.intl.string(e.sectionCollapsedToThreeRows ? eA.t.NZI2Zk : eA.t["/K2RDH"]);
                return (function () {
                    let {
                            onMouseEnter: n,
                            onMouseLeave: l,
                            handleSelect: a,
                            icon: c,
                            ariaLabel: d,
                            shouldShowRoundHighlight: g,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { visibleRowIndex: h, columnIndex: I } = e,
                        { ref: p, tabIndex: A, onFocus: x, ..._ } = u(I, E) ?? {},
                        y = B(h, I);
                    function j() {
                        m.current || f.current || o(e);
                    }
                    return (0, s.createElement)(
                        "li",
                        { ..._, key: t },
                        (0, i.jsx)(ta.vN, {
                            children: (0, i.jsx)("button", {
                                "aria-label": d,
                                ref: p,
                                className: r()(tS._X, { [tS.lG]: V, [tS.Lh]: H, [tS.Bx]: y && !g, [tS.TV]: G === t }),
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
                                (0, tu.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                Y.default.track(eN.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, i.jsx)("img", { className: tS.Kk, src: d, alt: "" }),
                    ariaLabel: g,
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
                        allowAnimatedEmoji: g,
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
                        inNitroLockedSection: _,
                        canReorderFavorites: y,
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
    let X = t.filter(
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
        ? z(t)
        : (0, i.jsxs)("div", {
              className: tS.Ng,
              children: [
                  (0, i.jsx)("div", { className: r()(tS.V6, { [tS.$3]: 0 === X.length }), children: z(X) }),
                  (0, i.jsxs)("div", {
                      className: tS.bc,
                      children: [
                          (0, i.jsx)("div", {
                              className: r()(tS.eE, { [tS.eM]: 1 === Z.length, [tS.Wk]: X.length > 0 }),
                              children: z(Z),
                          }),
                          (0, i.jsxs)("div", {
                              className: r()(tS.lD, { [tS.EI]: V, [tS.qU]: H, [tS.Wk]: X.length > 0 }),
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
                onDismissEmojiPacksDiscovery: h,
                setUpsellConfigs: I,
                sectionDescriptors: A,
                rowCountBySection: _,
                collapsedSections: y,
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
            D = (0, K.RQ)((e) => e.searchQuery),
            w = "" !== D,
            U = E && null != f,
            G = 0;
        U && (G = w ? tF : tG);
        let H = s.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), h(e));
                },
                [o, h],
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
            Z = F.Om.useStore((e) => e.activeCategoryIndex),
            Q = X.Sf.useSetting(),
            ee = (0, u.bG)([$.default], () => $.default.getCurrentUser()),
            et = (0, q.ki)(ee),
            { location: en } = (0, g.p)(),
            { analyticsLocations: ei } = (0, x.Ay)(),
            [el, er] = s.useState(!1),
            {
                listPadding: ea,
                renderRow: eo,
                renderSection: eu,
                renderSectionHeader: ed,
                renderSectionFooter: ef,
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
                        searchQuery: d,
                        sectionDescriptors: m,
                        setCollapsedSections: f,
                        getEmojiItemProps: E,
                        getEmojiRowProps: h,
                        isScrolling: I,
                        isUsingKeyboardNavigation: p,
                        allowAnimatedEmoji: A,
                        channelGuildId: x,
                        messageId: _,
                        isBurstReaction: y,
                        canReorderFavorites: N,
                        emojiListRef: C,
                        hasListHeader: S,
                    } = e,
                    b = (0, g.p)(),
                    v = s.useMemo(() => ("" !== n ? eX.A.convert.toCodePoint(n) : ""), [n]),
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
                                    Y.default.track(eN.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                        location: b.location,
                                        tab: eS.kx.EMOJI,
                                        collapsed: !s,
                                        guild_id: n.id,
                                    }),
                                f(i));
                        },
                        [b, t, f],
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
                                        surrogateCodePoint: v,
                                        onInspect: P,
                                        onSelect: o,
                                        getEmojiItemProps: E,
                                        getEmojiRowProps: h,
                                        isScrolling: I,
                                        isUsingKeyboardNavigation: p,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: k,
                                        channelGuildId: x,
                                        category: s.sectionId,
                                        messageId: _,
                                        isBurstReaction: y,
                                        inNitroLockedSection: s.isNitroLocked,
                                        canReorderFavorites: N,
                                        handleScrollUpOnSectionCollapse: function () {
                                            C.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [l, m, a, v, P, o, E, h, I, p, A, k, x, _, y, N, C],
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
                                null != a && (f = (0, j.Nu)(a, s?.name));
                                let E = t.has(u),
                                    g =
                                        E && null != n.previewEmojis
                                            ? (0, i.jsx)(tl.A, { emojis: n.previewEmojis, totalCount: n.count })
                                            : null,
                                    h =
                                        o === eC.s.PACK
                                            ? (0, i.jsx)(eZ.Q, {
                                                  text: eA.intl.string(ex.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eA.intl.string(ex.default["2zxYCx"])} ${l.name}`,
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
                                        collapsedPreview: g,
                                        onClick: () => L(u, s),
                                        trailing: h,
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
                                    ? (0, i.jsx)(e7.a, {})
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
                collapsedSections: y,
                diversitySurrogate: l,
                emojiGrid: a,
                emojiSize: c,
                onEmojiSelect: d,
                onRemovePack: m,
                searchQuery: D,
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
                activeCategoryIndex: Z,
                isScrolling: z,
                listRef: o,
                onActiveCategoryIndexChange: function (e) {
                    "" === D && F.Om.setActiveCategoryIndex(e);
                },
                scrollOffset: +!!M,
                searchQuery: D,
                disableForSearch: !1,
            });
        (0, V.FV)({ searchQuery: D, activeCategoryIndex: Z, listRef: o });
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
            e_ = A.length > 0;
        (s.useEffect(() => {
            el &&
                (Y.default.track(eN.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tL.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, e8.sq)(eN.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, e4.uq)(tL.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, el]),
            s.useEffect(() => {
                "" !== D && er(!1);
            }, [D]));
        let ey = s.useRef(null);
        s.useEffect(
            () => (
                clearTimeout(ey.current),
                (ey.current = setTimeout(() => {
                    (e_
                        ? eY.O.announce(eA.intl.string(eA.t.uZ4F2O), "polite")
                        : eY.O.announce(eA.intl.string(eA.t.IxxiKF), "assertive"),
                        (ey.current = null));
                }, 200)),
                () => {
                    clearTimeout(ey.current);
                }
            ),
            [e_, D],
        );
        let ej = (0, i.jsx)(eP.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eA.intl.string(eA.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: tD.AD,
            children: [
                e_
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
                          rowCountBySection: _,
                          rowHeight: c + 8 + 2,
                          sectionHeaderHeight: eE,
                          sectionFooterHeight: eg,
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
function tX(e) {
    (0, Q.J2)(e) && tz();
}
function tZ(e, t) {
    F.Om.setInspectedExpressionPosition(e, t, J.t.GRID_NAVIGATOR_EVENT);
}
let t$ = o()(j.bo, 200),
    tY = o()(j.Wi, 200),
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
                headerLead: eg,
                ref: eh,
                combinedSearch: eI,
                defaultSearchPlaceholder: eA,
                isViewingEmojiPacks: ex,
                onViewEmojiPacksChange: e_,
            } = e,
            [ey, ej] = s.useState(null),
            eS = s.useRef(""),
            eb = (0, K.RQ)((e) => e.searchQuery),
            ev = s.useRef(null),
            eO = s.useRef(null),
            eT = s.useRef(null),
            eL = (0, k.H)("emoji_picker") && !eE && (0, b.z)(o);
        s.useEffect(() => {
            eL && (0, M.Fp)();
        }, [eL]);
        let [eP, ek] = s.useState(!1),
            eM = eL && (ex ?? eP),
            eD = e_ ?? ek,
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
            [eX, eZ] = (0, _.kn)(eL && !eM ? tQ : t0),
            e$ = eX === d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eY = s.useCallback(
                (e) => {
                    (e === ep.i.USER_DISMISS && eT.current?.focus(), eZ(e));
                },
                [eZ],
            ),
            eq = s.useCallback((e) => {
                (eT.current?.focus(), (0, M.M5)(e));
            }, []),
            eQ = (0, w.A)(eL),
            e0 = (0, u.bG)([Z.A], () => (null == Q && null != ea ? Z.A.getDefaultChannel(ea) : null), [Q, ea]),
            e1 = Q ?? e0,
            e2 = e1?.getGuildId() ?? ea ?? null,
            [e3, e5] = s.useState(!1),
            e8 = s.useRef(null),
            e4 = $.default.getCurrentUser(),
            e6 = (0, q.ki)(e4),
            e7 = e3 && e6,
            { location: e9 } = (0, g.p)(),
            { page: te, section: tt, object: tn, openPopoutType: ti, popoutLocation: ts } = eu,
            tl = s.useMemo(() => ({ ...e9, section: tt ?? eN.JJy.EMOJI_PICKER_POPOUT }), [e9, tt]),
            { analyticsLocations: tr } = (0, x.Ay)(p.A.EMOJI_PICKER),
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
            tE = tf && "" !== eb,
            tg = (0, j.sL)(tf ? "" : eb, e1, o, eE),
            th = s.useCallback(() => eT.current?.focus(), [eT]);
        (0, et.A)(tE, th);
        let tI = null == tg ? 0 : tg.locked.length + tg.unlocked.length,
            tp = X.iM.useSetting(),
            tA = s.useMemo(() => new Set(tp), [tp]),
            tx = s.useCallback((e) => {
                X.iM.updateSetting(Array.from(e));
            }, []),
            t_ = (0, V.oV)({
                gridWrapperRef: ev,
                containerWidth: er,
                showingEmptyState: tE,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: ty,
                sectionDescriptors: tj,
                emojiGrid: tN,
                columnCounts: tC,
            } = (0, O.wu)({
                gridWidth: t_,
                fallbackGuildId: e2,
                channel: e1,
                pickerIntention: o,
                emojiSearchResults: tg,
                collapsedSections: tA,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: tH,
                pinnedPacks: eQ,
                showOnlyUnicode: eE,
                sortSectionEmojis: tc === tR.h.DEFAULT ? void 0 : td,
            }),
            { newlyAddedEmojis: tS } = (0, C.A)(e2, o);
        (0, N.y)({ intention: o, isBurstReaction: e3, analyticsObject: tn });
        let tb = s.useCallback(() => {
            let e = tS.length > 0 ? tS[0].id : null;
            ((0, G.uV)(e2, e), (0, N.A)({ intention: o, isBurstReaction: e3, analyticsObject: tn }));
        }, [tS, e2, o, e3, tn]);
        s.useImperativeHandle(eh, () => ({ onPickerOpen: tb }), [tb]);
        let tv = s.useCallback(() => {
                (ei(),
                    eo?.(),
                    (0, W.A)({
                        subscriptionTier: tL.pe.TIER_2,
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
                    g = s.useCallback(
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
                        [l, r, d, n, E, t, m],
                    ),
                    {
                        gridDispatch: h,
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: _,
                    } = (0, V.Ff)({
                        columnCounts: i,
                        gridNavigatorId: eC.lq,
                        itemGrid: a,
                        itemList: o,
                        onGridNavigatorItemSelect: g,
                        onGridNavigatorPositionChange: tZ,
                    });
                return (
                    s.useEffect(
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
                        isUsingKeyboardNavigation: _,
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
                eM && "" !== eb && eD(!1);
            }, [eM, eb, eD]),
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
                        (t$.cancel(), tY.cancel());
                    }
                ),
                [ti, e2, ts, e1],
            ),
            (0, h.Ay)(() => ((0, j.V$)({ intention: o, location: tl }), (eS.current = eb), F.Om.resetStoreState)),
            s.useEffect(() => () => (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP), []),
            s.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = F.Om.getState().inspectedExpressionPosition;
                tN[t]?.[e] == null && 0 !== e && F.Om.setInspectedExpressionPosition(0, 0);
            }, [tN]),
            s.useEffect(() => {
                if (("" === eS.current && "" !== eb && (0, j.EG)(tl, o), "" !== eb && eS.current !== eb && !tf)) {
                    let e = F.Om.getAnalyticsId();
                    0 === tI
                        ? t$({ location: tl, searchQuery: eb, intention: o, loadId: e })
                        : tY({
                              totalResults: tI,
                              numEmojiLocked: tg?.locked.length ?? 0,
                              location: tl,
                              searchQuery: eb,
                              intention: o,
                              loadId: e,
                          });
                }
                eS.current = eb;
            }, [eb, tl, tI, tg, o, tf]));
        let tU = es ? "div" : m.l,
            tG = s.useId(),
            tF = null != eg && !es;
        function tJ(e, t) {
            tO(e, { ...t, isBurst: e7 });
        }
        ey?.type === O.a2.PREMIUM
            ? (a = (0, i.jsx)(R.default, {
                  onUpsellClicked: tT,
                  emojiDescriptor: ey.emojiDescriptor,
                  pickerIntention: o,
                  analyticsLocation: tl,
                  onClose: () => ej(null),
                  channel: e1,
              }))
            : ey?.type === O.a2.ROLE_SUBSCRIPTION &&
              (a = (0, i.jsx)(H.A, { onClose: () => ej(null), guildId: ey.guildId, emojiId: ey.emojiId }));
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
                headerLead: eg,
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
                isShowingSearchResults: tE,
            }),
            t3 = [];
        L.Ay.hasFavoriteEmojis(e2) || t3.push(d.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let t5 = (0, i.jsxs)(s.Fragment, {
                children: [
                    es ? t2 : null,
                    (0, i.jsxs)("div", {
                        className: eJ.uK,
                        ref: ev,
                        children: [
                            (0, i.jsxs)("div", {
                                inert: eM,
                                children: [
                                    (0, i.jsx)(T.A, { channel: e1, closePopout: ei }),
                                    (0, i.jsx)(y.Ay, {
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
                                    null != t_
                                        ? (0, i.jsx)(tK, {
                                              collapsedSections: tA,
                                              diversitySurrogate: tm,
                                              emojiGrid: tN,
                                              emojiListRef: eO,
                                              emojiSize: tH,
                                              getEmojiItemProps: tP,
                                              getEmojiRowProps: tk,
                                              gridWidth: t_,
                                              isUsingKeyboardNavigation: tw,
                                              onEmojiSelect: tJ,
                                              onRemovePack: eq,
                                              onViewEmojiPacks: eL ? ew : void 0,
                                              showEmojiPacksDiscovery: e$,
                                              onDismissEmojiPacksDiscovery: eY,
                                              setUpsellConfigs: ej,
                                              rowCount: tN.length,
                                              rowCountBySection: ty,
                                              sectionDescriptors: tj,
                                              setCollapsedSections: tx,
                                              channelGuildId: e2,
                                              messageId: ed,
                                              isBurstReaction: e7,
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
            t8 = (0, i.jsx)(E.A, {
                ...tl,
                children: (0, i.jsxs)(tU, {
                    id: eC.Do,
                    "aria-labelledby": es ? eC.k1 : tF ? eV(tG) : void 0,
                    "aria-describedby": tF ? eH(tG) : void 0,
                    role: es ? "tabpanel" : void 0,
                    className: r()(eJ.iE, { [eJ.r6]: es, [eJ.T2]: null != eg, [eJ.cB]: e7 }),
                    children: [
                        es ? null : t2,
                        (0, i.jsx)("div", {
                            className: eJ.Fb,
                            onScroll: tW,
                            onMouseLeave: tz,
                            onMouseMove: tX,
                            children:
                                tE && null != eI
                                    ? (0, i.jsxs)(s.Fragment, {
                                          children: [
                                              es ? t2 : null,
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
                                    : t5,
                        }),
                        tE
                            ? null
                            : (0, i.jsx)(eR, {
                                  className: eJ.jv,
                                  emojiListRef: eO,
                                  sectionDescriptors: tj,
                                  intention: o,
                                  channel: e1,
                                  fallbackGuildId: e2,
                                  pinnedPacks: eQ,
                                  showOnlyUnicode: eE,
                                  onViewEmojiPacks: eL ? ew : void 0,
                                  onLeaveEmojiPacks: eM ? ez : void 0,
                                  isViewingEmojiPacks: eM,
                                  showEmojiPacksDiscovery: e$,
                                  onDismissEmojiPacksDiscovery: eZ,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(x.f5, { value: tr, children: t8 });
    });
