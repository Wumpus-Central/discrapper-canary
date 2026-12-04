(n.d(t, { A: () => nm }), n(321073));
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
    h = n(212245),
    E = n(964486),
    I = n(765548),
    p = n(793574),
    A = n(149468),
    y = n(688810),
    x = n(263775),
    _ = n(379848),
    j = n(822123),
    N = n(141862),
    C = n(316884),
    S = n(370968),
    b = n(200589),
    v = n(624751),
    O = n(484333),
    R = n(178898),
    T = n(148361),
    L = n(121681),
    k = n(770335),
    P = n(490035),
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
    X = n(808728),
    Z = n(287809),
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
    eh = n(939249),
    eE = n(403581),
    eI = n(329921),
    ep = n(49999),
    eA = n(792996),
    ey = n(997758),
    ex = n(468785),
    e_ = n(352412);
function ej(e) {
    let { onClick: t, listItemId: n, isSelected: s = !1, showDiscoveryDot: a, onDismissDiscovery: o } = e,
        c = eA.intl.string(ey.default["3D0GLv"]),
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
                        (0, i.jsx)(eh.D, {
                            ...u,
                            "aria-label": a ? `${c}, ${eA.intl.string(eA.t.y2b7CA)}` : c,
                            "aria-current": s ? "true" : void 0,
                            className: r()(ex.Vs, ex._V, { [ex.z]: s }),
                            onClick: function () {
                                (a && o(ep.i.TAKE_ACTION), t());
                            },
                            children: (0, i.jsx)(eE.NitroWheelIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: "currentColor",
                                className: ex.Yl,
                            }),
                        }),
                        a ? (0, i.jsx)(eI.N, { className: e_.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: ex.me }),
        ],
    });
}
var eN = n(652215),
    eC = n(732139),
    eS = n(698279);
let eb = "expression-guild-",
    { itemIdForIndex: ev } = (0, eu.J)(eb),
    eO = `${eb}view-emoji-packs`;
function eR(e) {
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
        h = a.type === eC.s.GUILD ? a.guild : null,
        E = a.type === eC.s.PACK ? a.pack : null,
        I = a.type === eC.s.GUILD || a.type === eC.s.PACK ? null : a.id,
        p = r[n + 1],
        A = r[n - 1],
        y = null != E && null != A && A.type !== eC.s.PACK,
        x = null != E && p?.type !== eC.s.PACK,
        _ = null != p && null != h && p.type !== eC.s.GUILD;
    return (0, i.jsxs)(l.Fragment, {
        children: [
            y ? (0, i.jsx)(ef.iQ, {}) : null,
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
                            location: s?.location,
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
            _ || x ? (0, i.jsx)(ef.iQ, {}) : null,
        ],
    });
}
let eT = (e) => {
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
            isViewingEmojiPacks: E = !1,
            showEmojiPacksDiscovery: I,
            onDismissEmojiPacksDiscovery: p,
        } = e,
        A = F.Om.useStore((e) => e.activeCategoryIndex),
        y = (0, O.cr)({ sectionDescriptors: s, emojiListRef: n }),
        x = l.useCallback(
            (e) => {
                (g?.(), y(e));
            },
            [g, y],
        ),
        _ = (0, h.p)(),
        N = (0, j.ss)(a, o, { guildId: o?.guild_id ?? c }),
        C = l.useMemo(() => (0, b.t)(m ? (0, j.CQ)() : N, d), [N, d, m]),
        S = l.useRef(null),
        v = (0, u.bG)([ed.A], () => ed.A.isFocused()),
        R = (0, u.bG)([eo.Ay], () => eo.Ay.useReducedMotion, []),
        T = l.useMemo(
            () =>
                el().memoize(
                    (e, t) => {
                        let n = C[t];
                        if (null != n)
                            return (0, i.jsx)(
                                eR,
                                {
                                    activeIndex: A,
                                    analyticsContext: _,
                                    categories: C,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: x,
                                    isWindowFocused: v,
                                    useReducedMotion: R,
                                    isViewingEmojiPacks: E,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [A, _, C, x, v, R, E],
        ),
        L = 77 * (null != f),
        k = l.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, i.jsx)(
                        ej,
                        { listItemId: eO, onClick: f, isSelected: E, showDiscoveryDot: I, onDismissDiscovery: p },
                        "view-emoji-packs",
                    );
                };
        }, [f, E, I, p]),
        P = l.useCallback(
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
        z = l.useMemo(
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
        renderCategoryListItem: T,
        renderSection: z,
        rowCount: C.length,
        categoryHeight: P,
        getScrollOffsetForIndex: H,
        rowCountBySection: D,
        navId: "emoji-picker-categories",
        itemIdPrefix: eb,
        renderListHeader: k,
        listHeaderHeight: L,
        children: (e) =>
            J
                ? (0, i.jsx)(ef.V$, { icon: er.ReactionIcon, label: eA.intl.string(eA.t.dT0ctw), onClick: () => B(e) })
                : null,
    });
};
var eL = n(534514),
    ek = n(834730),
    eP = n(672594),
    eM = n(728655),
    ew = n(802455),
    eD = n(683063),
    eU = n(876798),
    eG = n(343032);
function eF(e) {
    let { checked: t, hasNitro: n, onClick: s, buttonRef: r } = e,
        a = n ? [d.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [o, c] = (0, x.kn)(a),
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
                          (0, i.jsx)(eL.D, { id: eV(l), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, i.jsx)(ek.E, {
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
                    (0, i.jsx)(eP.A, {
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
                    g ? (0, i.jsx)(eM.A, { options: { type: "emoji", showSortOptions: h } }) : null,
                    s !== eK.EmojiIntention.NO_CUSTOM_EMOJI && f
                        ? (0, i.jsx)(ew.A, { channel: t, closePopout: E })
                        : null,
                ],
            }),
        ],
    });
};
var ez = n(148960),
    eW = n(607399),
    e$ = n(393001),
    eX = n(123292),
    eZ = n(646514),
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
    ti = n(814174),
    tl = n(546117),
    ts = n(37925),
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
    ty = n(723702),
    tx = n(109365),
    t_ = n(140735),
    tj = n(336615),
    tN = n(486020),
    tC = n(348601);
let tS = el().memoize(
        (e) =>
            `${e * eK.he.NonDiversityPerRow}px ${e * Math.ceil(tI.Ay.numNonDiversitySprites / eK.he.NonDiversityPerRow)}px`,
    ),
    tb = el().memoize(
        (e) => `${e * eK.he.DiversityPerRow}px ${e * Math.ceil(tI.Ay.numDiversitySprites / eK.he.DiversityPerRow)}px`,
    ),
    tv = new Set(),
    tO = new Set(),
    tR = new Set(),
    tT = l.memo(function (e) {
        let t,
            { emoji: s, size: r, surrogateCodePoint: a, allowAnimatedEmoji: o, "aria-label": c } = e,
            u = s.type === k.i.UNICODE && !0 === s.useSpriteSheet ? s : null,
            d =
                null == u
                    ? null
                    : u.hasDiversity
                      ? n(12303)(`./spritesheet-${a}-${r}.png.js`).default
                      : n(145519)(`./spritesheet-emoji-${r}.png.js`).default,
            m =
                ((t = l.useCallback(
                    (e) =>
                        null == d
                            ? () => {}
                            : (tR.add(e),
                              tv.has(d) ||
                                  tO.has(d) ||
                                  (tO.add(d),
                                  !(async function (e) {
                                      let t = new Image();
                                      ((t.src = e),
                                          await Promise.allSettled([t.decode()]),
                                          tO.delete(e),
                                          tv.add(e),
                                          tR.forEach((e) => e()));
                                  })(d)),
                              () => {
                                  tR.delete(e);
                              }),
                    [d],
                )),
                l.useSyncExternalStore(t, () => null == d || tv.has(d)));
        if (null != u && null != d) {
            let e, t, n, l;
            return (0, i.jsx)("div", {
                className: tC.x,
                style:
                    ((e = u.index ?? 0),
                    (n = (-e % (t = u.hasDiversity ? eK.he.DiversityPerRow : eK.he.NonDiversityPerRow)) * r),
                    (l = -Math.floor(e / t) * r),
                    {
                        backgroundImage: `url('${d}')`,
                        backgroundPosition: `${n}px ${l}px`,
                        backgroundSize: u.hasDiversity ? tb(r) : tS(r),
                        height: r,
                        width: r,
                    }),
                [tj.J]: !m || void 0,
                children: (0, i.jsx)(t_.A, { children: c }),
            });
        }
        let f = null == s.id ? s.url : tN.Ay.getEmojiURL({ id: s.id, animated: o && s.animated, size: 48 });
        return null == f ? null : (0, i.jsx)(tj.A, { "aria-label": c, src: f, size: r, alt: (0, te.N)(s) ?? "" }, f);
    });
var tL = n(196765),
    tk = n(683071),
    tP = n(817281),
    tM = n(627167),
    tw = n(522174),
    tD = n(429107);
let tU = (0, tL.v)(() => ({ notice: null }));
function tG() {
    tU.setState({ notice: null });
}
function tF() {
    (tP.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: tM.h.DEFAULT }), tG());
}
function tK(e) {
    let { className: t } = e,
        n = tU((e) => e.notice),
        [s, a] = l.useState(n);
    (null != n && n !== s && a(n),
        l.useEffect(() => {
            if (null == n) return;
            let e = setTimeout(tG, 5e3);
            return () => clearTimeout(e);
        }, [n]),
        l.useEffect(() => tG, []));
    let o = null == n,
        c = s?.reason ?? "outside-favorites";
    return (0, i.jsx)("div", {
        className: r()(tD.l, t, { [tD.t]: o }),
        "aria-hidden": o,
        children: (0, i.jsx)(tk.w, {
            type: "info",
            role: "status",
            hidden: o,
            message: eA.intl.string("sort" === c ? tw.default.zkXn2B : tw.default.jRSNUe),
            action: "sort" === c ? { text: eA.intl.string(tw.default["4w8hVb"]), onClick: tF } : void 0,
            onDismiss: tG,
        }),
    });
}
var tJ = n(126600),
    tV = n(840508);
let tH = "EXPRESSION_PICKER_FAVORITE_EMOJI";
var tB = n(814750),
    tz = n(510366),
    tW = n(310774);
function t$(e) {
    let {
            emoji: t,
            isFavorite: n,
            isLargeSize: l,
            isMediumSize: s,
            isInspected: a,
            isDisabled: o,
            showPulse: c,
            isReorderable: d = !1,
            isShaking: m = !1,
            isDragging: f = !1,
            isDropTarget: g = !1,
            size: h,
            surrogateCodePoint: E,
            allowAnimatedEmoji: I,
            inNitroLockedSection: p,
            ref: A,
            ...y
        } = e,
        x = (0, u.bG)([tA.A], () => (t.type === k.i.GUILD ? tA.A.getGuild(t.guildId) : void 0), [t]),
        _ = (0, te.N)(t);
    x?.name != null && (_ = eA.intl.formatToPlainString(eA.t["nXv4/B"], { names: _, guildName: x.name }));
    let j = n ? eA.intl.formatToPlainString(eA.t["9FI9Z0"], { names: _ }) : _,
        N = o ? `${j}, ${eA.intl.string(tw.default.q1D42l)}` : j,
        C = o && !p;
    return (0, i.jsx)(tc.vN, {
        children: (0, i.jsxs)("button", {
            ...y,
            className: r()(tW._X, tz._, {
                [tW.lG]: l,
                [tW.Lh]: s,
                [tW.Bx]: a,
                [tW.XC]: f,
                [tW.AC]: g,
                [tW.lT]: m,
                [tB.O]: C,
                [tW.TV]: c,
            }),
            "data-dnd-name": d ? _ : void 0,
            "data-type": J.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: A,
            children: [
                (0, i.jsx)(tT, { "aria-label": N, emoji: t, size: h, surrogateCodePoint: E, allowAnimatedEmoji: I }),
                C ? (0, i.jsx)(tx.A, {}) : null,
            ],
        }),
    });
}
function tX(e) {
    let { ref: t, ...n } = e,
        {
            isDragging: s,
            isDropTarget: r,
            connect: a,
        } = (function (e) {
            let t = (0, f.oF)(e),
                [{ isDragging: n }, i] = (0, tJ.i)(
                    () => ({
                        type: tH,
                        item: () => ({ emoji: e, favoriteKey: t }),
                        isDragging: (e) => e.getItem()?.favoriteKey === t,
                        collect: (e) => ({ isDragging: e.isDragging() }),
                    }),
                    [e, t],
                ),
                [{ isDropTarget: s }, r] = (0, tV.H)(
                    () => ({
                        accept: tH,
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
        o = (0, th.A)(a, t ?? null);
    return (0, i.jsx)(t$, { ...n, ref: o, isReorderable: !0, isDragging: s, isDropTarget: r });
}
function tZ(e) {
    let { reason: t, ...n } = e,
        [s, r] = l.useState(!1);
    return (
        l.useEffect(() => {
            if (!s) return;
            let e = setTimeout(() => r(!1), 400);
            return () => clearTimeout(e);
        }, [s]),
        (0, i.jsx)(t$, {
            ...n,
            isShaking: s,
            draggable: !0,
            onDragStart: (e) => {
                (e.preventDefault(), r(!0), tU.setState({ notice: { reason: t, shownAt: Date.now() } }));
            },
        })
    );
}
function tY(e) {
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
            surrogateCodePoint: h,
            getEmojiItemProps: E,
            isMediumSize: I,
            isLargeSize: p,
            pulseItemKey: A,
            allowAnimatedEmoji: y,
            setPulseItemKey: x,
            messageId: _,
            isBurstReaction: j,
            rowPosition: N,
            inNitroLockedSection: C,
            canReorderFavorites: S,
        } = e,
        [b, v] = l.useState(""),
        O = (0, u.bG)([eo.Ay], () => eo.Ay.useReducedMotion),
        R = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(o), [o]),
        T = l.useRef(null),
        { emoji: P, size: M, isDisabled: w, columnIndex: D, category: U } = t,
        G = U === eC.s.FAVORITES,
        F = S && G && !w,
        K = F || w ? null : G ? "sort" : "outside-favorites";
    function J() {
        m.current || f.current || c(t);
    }
    let { ref: V, tabIndex: H, onFocus: z, ...W } = E(D, a) ?? {},
        $ = {
            ref: V,
            emoji: P,
            isFavorite: R.isFavoriteEmojiWithoutFetchingLatest(P),
            isLargeSize: p,
            isMediumSize: I,
            isInspected: r,
            isDisabled: w,
            showPulse: A === s,
            allowAnimatedEmoji: y,
            onFocus: z ?? J,
            onMouseMove: J,
            onClick: (e) => {
                if (null != T.current && null != N && null != _ && !e.shiftKey && null != P.name && j && !O && y) {
                    let e = null == P.id ? tI.Ay.convertNameToSurrogate(P.name) : P.name,
                        t = T.current.getBoundingClientRect();
                    ((t.x = N.x + (D + 1) * M), v(`${D}:${a}`), (0, tp.h)(_, e, P.id, t));
                }
                !(function (e) {
                    if ((e.stopPropagation(), m.current || f.current)) return;
                    let n = e.altKey;
                    (n && !L.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(P) && x(s),
                        (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP),
                        d(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                })(e);
            },
            onContextMenu: function (e) {
                (0, tE.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(n.bind(n, 233503));
                    return (t) => (0, i.jsx)(e, { ...t, showFavoriteOnly: P.type === k.i.PACK });
                });
            },
            tabIndex: H,
            columnIndex: D,
            rowIndex: a,
            size: M,
            surrogateCodePoint: h,
            inNitroLockedSection: C,
        },
        X =
            b !== `${D}:${a}`
                ? null != K
                    ? (0, i.jsx)(tZ, { ...$, reason: K })
                    : F
                      ? (0, i.jsx)(tX, { ...$ })
                      : (0, i.jsx)(t$, { ...$ })
                : null;
    return (0, l.createElement)(
        "li",
        { ...W, key: s, ref: T },
        g
            ? (0, i.jsx)(eg.m, {
                  text: eA.intl.formatToPlainString(eA.t.glqNsf, { key: (0, ty.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: X,
              })
            : X,
    );
}
let tq = (e) => {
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
            allowAnimatedEmoji: h,
            showEmojiFavoriteTooltip: E,
            channelGuildId: I,
            category: p,
            messageId: A,
            isBurstReaction: y,
            inNitroLockedSection: x,
            canReorderFavorites: _,
            handleScrollUpOnSectionCollapse: j,
        } = e,
        N = n(619508),
        C = n(404828),
        S = n(600003),
        b = n(318121),
        v = n(443336),
        R = n(258901),
        T = n(135974),
        L = n(8013),
        P = (0, td.Ay)(),
        M = F.Om.getState(),
        [w, D] = l.useState(M.inspectedExpressionPosition),
        [G, K] = (0, tu.A)(null, 300),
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
            tf.bW.loadIfNecessary();
        }, []));
    let V = s === eC.as.LARGE,
        H = s === eC.as.MEDIUM;
    function B(e, t) {
        return null != w.source && w.rowIndex === e && w.columnIndex === t;
    }
    function z(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case O.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: s } = e,
                    c = B(n, s),
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, to.M)(P)
                                ? R
                                : L
                            : (0, to.M)(P)
                              ? N
                              : C
                        : c
                          ? (0, to.M)(P)
                              ? v
                              : T
                          : (0, to.M)(P)
                            ? S
                            : b,
                    h = eA.intl.string(e.sectionCollapsedToThreeRows ? eA.t.NZI2Zk : eA.t["/K2RDH"]);
                return (function () {
                    let {
                            onMouseEnter: n,
                            onMouseLeave: s,
                            handleSelect: a,
                            icon: c,
                            ariaLabel: d,
                            shouldShowRoundHighlight: h,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { visibleRowIndex: E, columnIndex: I } = e,
                        { ref: p, tabIndex: A, onFocus: y, ...x } = u(I, g) ?? {},
                        _ = B(E, I);
                    function j() {
                        m.current || f.current || o(e);
                    }
                    return (0, l.createElement)(
                        "li",
                        { ...x, key: t },
                        (0, i.jsx)(tc.vN, {
                            children: (0, i.jsx)("button", {
                                "aria-label": d,
                                ref: p,
                                className: r()(tW._X, { [tW.lG]: V, [tW.Lh]: H, [tW.Bx]: _ && !h, [tW.TV]: G === t }),
                                onFocus: y ?? j,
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
                                (0, tm.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                Y.default.track(eN.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, i.jsx)("img", { className: tW.Kk, src: d, alt: "" }),
                    ariaLabel: h,
                    shouldShowRoundHighlight: !0,
                });
            }
            case O.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: l } = e,
                    s = B(l, n);
                return (0, i.jsx)(
                    tY,
                    {
                        rowIndex: g,
                        descriptor: e,
                        emojiItemKey: t,
                        isInspected: s,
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
                        isBurstReaction: y,
                        rowPosition: J?.current?.getBoundingClientRect(),
                        inNitroLockedSection: x,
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
            className: r()(tW.ND, { [tW.HO]: V, [tW.X$]: H }),
            ref: J,
            children: e.map(z),
        });
    }
    if (p !== eC.s.TOP_GUILD_EMOJI) return W(t);
    let $ = t.filter(
            (e) =>
                e.subCategory === eC.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === k.i.GUILD &&
                    !U.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        X = t.filter(
            (e) =>
                e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === k.i.GUILD &&
                U.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
        );
    return 0 === X.length
        ? W(t)
        : (0, i.jsxs)("div", {
              className: tW.Ng,
              children: [
                  (0, i.jsx)("div", { className: r()(tW.V6, { [tW.$3]: 0 === $.length }), children: W($) }),
                  (0, i.jsxs)("div", {
                      className: tW.bc,
                      children: [
                          (0, i.jsx)("div", {
                              className: r()(tW.eE, { [tW.eM]: 1 === X.length, [tW.Wk]: $.length > 0 }),
                              children: W(X),
                          }),
                          (0, i.jsxs)("div", {
                              className: r()(tW.lD, { [tW.EI]: V, [tW.qU]: H, [tW.Wk]: $.length > 0 }),
                              children: [
                                  (0, i.jsx)(tg.A, { foreground: tW.rI }),
                                  (0, i.jsx)(ek.E, {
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
var tQ = n(682901),
    t0 = n(650583),
    t1 = n(524177),
    t2 = n(703305),
    t3 = n(315584);
let t5 = 0;
function t8() {
    0 !== t5 && (window.cancelAnimationFrame(t5), (t5 = 0));
}
let t4 = e1.D + (0, tn.xI)(eZ.A.space.PX_10),
    t6 = t4 + 8,
    t9 = l.memo(function (e) {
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
                onDismissEmojiPacksDiscovery: E,
                setUpsellConfigs: I,
                sectionDescriptors: A,
                rowCountBySection: x,
                collapsedSections: _,
                setCollapsedSections: N,
                getEmojiItemProps: C,
                getEmojiRowProps: S,
                rowCount: b,
                isUsingKeyboardNavigation: v,
                channelGuildId: R,
                messageId: T,
                isBurstReaction: L,
                canReorderFavorites: k,
            } = e,
            M = (0, P.H)("emoji_picker_list"),
            w = (0, K.RQ)((e) => e.searchQuery),
            D = "" !== w,
            U = g && null != f,
            G = 0;
        U && (G = D ? t6 : t4);
        let H = l.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), E(e));
                },
                [o, E],
            ),
            z = l.useCallback(
                () =>
                    U && null != f
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(t3.cn, { [t3.tY]: D }),
                                  onKeyDown: (e) => {
                                      e.key !== t0.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(e1.A, { onViewEmojiPacks: f, onDismiss: H }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [U, D, f, H],
            ),
            W = l.useRef(!1),
            X = F.Om.useStore((e) => e.activeCategoryIndex),
            Q = $.Sf.useSetting(),
            ee = (0, u.bG)([Z.default], () => Z.default.getCurrentUser()),
            et = (0, q.ki)(ee),
            { location: en } = (0, h.p)(),
            { analyticsLocations: ei } = (0, y.Ay)(),
            [es, er] = l.useState(!1),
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
                        emojiGrid: s,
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
                        channelGuildId: y,
                        messageId: x,
                        isBurstReaction: _,
                        canReorderFavorites: N,
                        emojiListRef: C,
                        hasListHeader: S,
                    } = e,
                    b = (0, h.p)(),
                    v = l.useMemo(() => ("" !== n ? e$.A.convert.toCodePoint(n) : ""), [n]),
                    R = l.useCallback(
                        (e) => {
                            let t = m[e],
                                n = m[e + 1];
                            return e >= m.length - 1 ? t.isNitroLocked : t.isNitroLocked && !n.isNitroLocked;
                        },
                        [m],
                    ),
                    T = l.useCallback(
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
                        isHeaderCollapsed: k,
                        getSectionClassName: P,
                    } = (0, tr.Ay)({ listRef: C, collapsedSections: t, setCollapsedSections: f }),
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
                        (t8(),
                            (t5 = window.requestAnimationFrame(() => {
                                (F.Om.setInspectedExpressionPosition(t, n, J.t.MOUSE_EVENT),
                                    F.Om.setSearchPlaceholder(i),
                                    (t5 = 0));
                            })));
                    }, []),
                    D = (0, u.bG)([B.HP], () => B.HP.hasHotspot(B._2.FAVORITE_EMOJI_TOOLTIP), []),
                    U = l.useMemo(
                        () =>
                            el().memoize((e, t) => {
                                let n = s[e],
                                    l = m[t.sectionIndex];
                                return (0, i.jsx)(
                                    tq,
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
                                        channelGuildId: y,
                                        category: l.sectionId,
                                        messageId: x,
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
                        [s, m, a, v, w, o, g, E, I, p, A, D, y, x, _, N, C],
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
                                                        className: t1.I4,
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
                                let f = k(o),
                                    g =
                                        f && null != t.previewEmojis
                                            ? (0, i.jsx)(ta.A, { emojis: t.previewEmojis, totalCount: t.count })
                                            : null,
                                    h =
                                        a === eC.s.PACK
                                            ? (0, i.jsx)(eX.Q, {
                                                  text: eA.intl.string(ey.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eA.intl.string(ey.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== t0.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    tl.A,
                                    {
                                        className: r()(t1.ln, t2.bV),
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
                        [m, k, M, c],
                    ),
                    K = (0, e3.k0)(),
                    V = l.useCallback(
                        (e, n) => {
                            let l = m[e],
                                s = T(e),
                                a = R(e),
                                o = 0 === e ? l.isNitroLocked : T(e - 1),
                                c = l.type === eC.s.PACK && 0 === l.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    [tr.uQ]: e,
                                    className: r()(t3.Wy, t1.uW, P(l.sectionId), {
                                        [t3.YD]: e === m.length - 1,
                                        [t3.jl]: t.has(l.sectionId) || c,
                                        [t2.ES]: l.isNitroLocked,
                                        [t2.yW]: o,
                                        [t2.Mk]: a,
                                        [t3.T5]: s || a,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, P, T, R],
                    ),
                    H = l.useCallback(
                        (e) =>
                            T(e)
                                ? K
                                    ? (0, i.jsx)(
                                          "div",
                                          { [tr.zZ]: !0, children: (0, i.jsx)(e9.a, {}) },
                                          "nitro-start-divider",
                                      )
                                    : (0, i.jsx)(ts.p, {}, "nitro-start-divider")
                                : R(e)
                                  ? (0, i.jsx)(ts.v, {}, "nitro-end-divider")
                                  : null,
                        [T, R, K],
                    ),
                    z = l.useCallback((e) => (T(e) ? 41 : 33 * !!R(e)), [T, R]);
                return {
                    listPadding: l.useMemo(() => ["" === d || S ? 0 : 8, 0, 72, 0], [d, S]),
                    renderRow: U,
                    renderSection: V,
                    renderSectionHeader: G,
                    renderSectionFooter: H,
                    sectionHeaderHeight: l.useCallback((e) => 40 * (m[e].type !== eC.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: z,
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
                isScrolling: W,
                isUsingKeyboardNavigation: v,
                allowAnimatedEmoji: Q,
                channelGuildId: R,
                messageId: T,
                isBurstReaction: L,
                canReorderFavorites: k,
                emojiListRef: o,
                hasListHeader: U,
            }),
            eI = (0, V.Fk)({
                activeCategoryIndex: X,
                isScrolling: W,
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
                        t7({
                            emojiListRef: o,
                            sectionDescriptors: A,
                            scrollTop: e,
                            searchQuery: w,
                            setShowUpsell: er,
                        }));
                },
                [eI, o, A, w, er],
            ),
            ex = A.length > 0;
        (l.useEffect(() => {
            es &&
                (Y.default.track(eN.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tQ.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, e8.sq)(eN.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, e4.uq)(tQ.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, es]),
            l.useEffect(() => {
                "" !== w && er(!1);
            }, [w]));
        let e_ = l.useRef(null);
        l.useEffect(
            () => (
                clearTimeout(e_.current),
                (e_.current = setTimeout(() => {
                    (ex
                        ? eY.O.announce(eA.intl.string(eA.t.uZ4F2O), "polite")
                        : eY.O.announce(eA.intl.string(eA.t.IxxiKF), "assertive"),
                        (e_.current = null));
                }, 200)),
                () => {
                    clearTimeout(e_.current);
                }
            ),
            [ex, w],
        );
        let ej = (0, i.jsx)(ek.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eA.intl.string(eA.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: t3.AD,
            children: [
                ex
                    ? (0, i.jsx)(e0.A, {
                          role: "none presentation",
                          className: t3.p_,
                          listPadding: ea,
                          renderListHeader: U ? z : void 0,
                          listHeaderHeight: U ? G : void 0,
                          onScroll: ep,
                          renderRow: eo,
                          renderSection: eu,
                          renderSectionHeader: ed,
                          renderSectionFooter: ef,
                          rowCount: b,
                          rowCountBySection: x,
                          rowHeight: c + 8 + 2,
                          sectionHeaderHeight: eg,
                          sectionFooterHeight: eh,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : U
                      ? (0, i.jsxs)(eq.B, {
                            className: t3.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [z(), (0, i.jsx)(eQ.A, { message: ej, className: t3.XE })],
                        })
                      : (0, i.jsx)(eQ.A, { message: ej, className: t3.BZ }),
                et || eW.Fr
                    ? null
                    : (0, i.jsx)(ti.A, {
                          children: (0, i.jsx)(e6.d, {
                              className: t2.Kv,
                              showUpsell: es,
                              text:
                                  ((t = (0, tt.Dd)(tQ.PremiumTypes.TIER_2)),
                                  eA.intl.format(eA.t.gMVjeS, {
                                      nitroTierName: t,
                                      onClick: () => {
                                          I({ type: O.a2.PREMIUM, emojiDescriptor: void 0 });
                                      },
                                  })),
                              button: ((n = (0, e5.qD)()), (0, tt.LE)(n, tQ.pe.TIER_2) ?? eA.intl.string(eA.t.BmJkbd)),
                              buttonAnalyticsObject: { section: eN.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, i.jsx)(e7.l, {
                                  size: "sm",
                                  className: t2.ij,
                                  location: p.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                              }),
                          }),
                      }),
            ],
        });
    }),
    t7 = el().throttle(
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
var ne = n(580055);
let nt = eC.as.MEDIUM,
    nn = new Set([eC.s.GUILD, eC.s.PACK, eC.s.UNICODE, eC.s.FAVORITES, eC.s.RECENT]);
function ni(e) {
    return e.stopPropagation();
}
function nl() {
    (t8(), (0, Q.Uf)(F.Om));
}
function ns(e) {
    (0, Q.J2)(e) && nl();
}
function nr(e, t) {
    F.Om.setInspectedExpressionPosition(e, t, J.t.GRID_NAVIGATOR_EVENT);
}
let na = o()(j.bo, 200),
    no = o()(j.Wi, 200),
    nc = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nu = [d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nd = [],
    nm = l.memo(function (e) {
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
                analyticsOverride: eu = nc,
                messageId: ed,
                showAddEmojiButton: em,
                showOptionsButton: ef,
                showOnlyUnicode: eg = !1,
                headerLead: eh,
                ref: eE,
                combinedSearch: eI,
                defaultSearchPlaceholder: eA,
                isViewingEmojiPacks: ey,
                onViewEmojiPacksChange: ex,
            } = e,
            [e_, ej] = l.useState(null),
            eS = l.useRef(""),
            eb = (0, K.RQ)((e) => e.searchQuery),
            ev = l.useRef(null),
            eO = l.useRef(null),
            eR = l.useRef(null),
            eL = (0, P.H)("emoji_picker") && !eg && (0, b.z)(o);
        l.useEffect(() => {
            eL && (0, M.Fp)();
        }, [eL]);
        let [ek, eP] = l.useState(!1),
            eM = eL && (ey ?? ek),
            ew = ex ?? eP,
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
                    (s.current && !eM && t.current && eR.current?.focus(), (t.current = !1), (s.current = eM));
                }, [eM, eR]),
                n),
            eW = l.useCallback(() => {
                (eF(), ew(!1));
            }, [eF, ew]),
            [e$, eX] = (0, x.kn)(eL && !eM ? nu : nd),
            eZ = e$ === d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eY = l.useCallback(
                (e) => {
                    (e === ep.i.USER_DISMISS && eR.current?.focus(), eX(e));
                },
                [eX],
            ),
            eq = l.useCallback((e) => {
                (eR.current?.focus(), (0, M.M5)(e));
            }, []),
            eQ = (0, D.A)(eL),
            e0 = (0, u.bG)([X.A], () => (null == Q && null != ea ? X.A.getDefaultChannel(ea) : null), [Q, ea]),
            e1 = Q ?? e0,
            e2 = e1?.getGuildId() ?? ea ?? null,
            [e3, e5] = l.useState(!1),
            e8 = l.useRef(null),
            e4 = Z.default.getCurrentUser(),
            e6 = (0, q.ki)(e4),
            e9 = e3 && e6,
            e7 = e9 && null != ed ? ed : null,
            { location: te } = (0, h.p)(),
            { page: tt, section: tn, object: ti, openPopoutType: tl, popoutLocation: ts } = eu,
            tr = l.useMemo(() => ({ ...te, section: tn ?? eN.JJy.EMOJI_PICKER_POPOUT }), [te, tn]),
            { analyticsLocations: ta } = (0, y.Ay)(p.A.EMOJI_PICKER),
            to = (0, ne.M)(o, e2, eg),
            tc = (0, u.bG)([W.Ay], () => W.Ay.emojiPickerSortOrder),
            tu = to ? tc : tM.h.DEFAULT,
            td = (0, u.bG)([L.Ay], () =>
                (0, en.P5)(tu)
                    ? o === eK.EmojiIntention.REACTION
                        ? L.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : L.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : en.Bi,
            ),
            tm = l.useCallback((e, t) => (nn.has(t.type) ? (0, ne.A)(e, tu, td) : e), [tu, td]),
            { diversitySurrogate: tf } = (0, u.cf)([L.Ay], () => ({ diversitySurrogate: L.Ay.diversitySurrogate })),
            tg = null != eI,
            th = tg && "" !== eb,
            tE = (0, j.sL)(tg ? "" : eb, e1, o, eg),
            tI = l.useCallback(() => eR.current?.focus(), [eR]);
        (0, et.A)(th, tI);
        let tp = null == tE ? 0 : tE.locked.length + tE.unlocked.length,
            tA = $.iM.useSetting(),
            ty = l.useMemo(() => new Set(tA), [tA]),
            tx = l.useCallback((e) => {
                $.iM.updateSetting(Array.from(e));
            }, []),
            t_ = (0, V.oV)({
                gridWrapperRef: ev,
                containerWidth: er,
                showingEmptyState: th,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: tj,
                sectionDescriptors: tN,
                emojiGrid: tC,
                columnCounts: tS,
            } = (0, O.wu)({
                gridWidth: t_,
                fallbackGuildId: e2,
                channel: e1,
                pickerIntention: o,
                emojiSearchResults: tE,
                collapsedSections: ty,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: nt,
                pinnedPacks: eQ,
                showOnlyUnicode: eg,
                sortSectionEmojis: tu === tM.h.DEFAULT ? void 0 : tm,
            }),
            { newlyAddedEmojis: tb } = (0, C.A)(e2, o);
        (0, N.y)({ intention: o, isBurstReaction: e3, analyticsObject: ti });
        let tv = l.useCallback(() => {
            let e = tb.length > 0 ? tb[0].id : null;
            ((0, G.uV)(e2, e), (0, N.A)({ intention: o, isBurstReaction: e3, analyticsObject: ti }));
        }, [tb, e2, o, e3, ti]);
        l.useImperativeHandle(eE, () => ({ onPickerOpen: tv }), [tv]);
        let tO = l.useCallback(() => {
                (ei(),
                    eo?.(),
                    (0, z.A)({
                        subscriptionTier: tQ.pe.TIER_2,
                        analyticsLocations: [...ta, p.A.EMOJI_PACKS],
                        analyticsObject: { ...tr, object: eN.ZSU.EMOJI },
                    }));
            }, [tr, ta, ei, eo]),
            tR = (0, O.Mq)({
                pickerIntention: o,
                selectedChannel: e1,
                fallbackGuildId: e2,
                closePopout: ei,
                onSelectEmoji: es,
                setUpsellConfigs: (e) => {
                    e?.type === O.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === k.i.PACK ? tO() : ej(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eb
                        ? (0, j.Wf)({
                              emoji: e.emoji,
                              location: { ...tr, object: eN.ZSU.EMOJI },
                              searchQuery: eb,
                              isLocked: null != t,
                              intention: o,
                              messageId: ed,
                          })
                        : (0, j._7)({
                              emoji: e.emoji,
                              location: { ...tr, object: ti ?? eN.ZSU.EMOJI, ...(null != tt && { page: tt }) },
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
                    (0, j.C5)({ emoji: e.emoji, location: { ...tr, object: eN.ZSU.EMOJI } });
                },
            }),
            tT = l.useCallback(() => {
                (ei(), eo?.());
            }, [ei, eo]),
            {
                getItemProps: tL,
                getRowProps: tk,
                gridContainerProps: tP,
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
                    h = l.useCallback(
                        (e, i) => {
                            if (e.type === O.bm.EMOJI) {
                                if (e.emoji.type === k.i.PACK)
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
                        gridDispatch: E,
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: y,
                        isUsingKeyboardNavigation: x,
                    } = (0, V.Ff)({
                        columnCounts: i,
                        gridNavigatorId: eC.lq,
                        itemGrid: a,
                        itemList: o,
                        onGridNavigatorItemSelect: h,
                        onGridNavigatorPositionChange: nr,
                    });
                return (
                    l.useEffect(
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
                        handleGridContainerKeyDown: y,
                        isUsingKeyboardNavigation: x,
                    }
                );
            })({
                pickerIntention: o,
                analyticsLocation: tr,
                columnCounts: tS,
                onSelectEmoji: es,
                onSelectPackEmoji: tR,
                emojiGrid: tC,
                emojiList: eO,
                channelGuildId: e2,
                isBurstReaction: e9,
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
                eR.current?.focus();
            }, [er, eR]),
            l.useEffect(() => {
                eM && "" !== eb && ew(!1);
            }, [eM, eb, ew]),
            l.useEffect(() => {
                ec || (0, K.Ri)("");
            }, [ec]),
            l.useEffect(
                () => (
                    Y.default.track(eN.HAw.OPEN_POPOUT, {
                        type: tl ?? "Emoji Picker",
                        guild_id: e2,
                        location: ts,
                        ...(0, A.dI)(e1),
                    }),
                    () => {
                        (na.cancel(), no.cancel());
                    }
                ),
                [tl, e2, ts, e1],
            ),
            (0, E.Ay)(() => ((0, j.V$)({ intention: o, location: tr }), (eS.current = eb), F.Om.resetStoreState)),
            l.useEffect(() => () => (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = F.Om.getState().inspectedExpressionPosition;
                tC[t]?.[e] == null && 0 !== e && F.Om.setInspectedExpressionPosition(0, 0);
            }, [tC]),
            l.useEffect(() => {
                if (("" === eS.current && "" !== eb && (0, j.EG)(tr, o), "" !== eb && eS.current !== eb && !tg)) {
                    let e = F.Om.getAnalyticsId();
                    0 === tp
                        ? na({ location: tr, searchQuery: eb, intention: o, loadId: e })
                        : no({
                              totalResults: tp,
                              numEmojiLocked: tE?.locked.length ?? 0,
                              location: tr,
                              searchQuery: eb,
                              intention: o,
                              loadId: e,
                          });
                }
                eS.current = eb;
            }, [eb, tr, tp, tE, o, tg]));
        let tU = el ? "div" : m.l,
            tG = l.useId(),
            tF = null != eh && !el;
        function tJ(e, t) {
            tR(e, { ...t, isBurst: e9 });
        }
        e_?.type === O.a2.PREMIUM
            ? (a = (0, i.jsx)(T.default, {
                  onUpsellClicked: tT,
                  emojiDescriptor: e_.emojiDescriptor,
                  pickerIntention: o,
                  analyticsLocation: tr,
                  onClose: () => ej(null),
                  channel: e1,
              }))
            : e_?.type === O.a2.ROLE_SUBSCRIPTION &&
              (a = (0, i.jsx)(H.A, { onClose: () => ej(null), guildId: e_.guildId, emojiId: e_.emojiId }));
        let tV = (0, I.A)((e, t, n) => {
                tJ(
                    {
                        type: O.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: nt,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eC.s.PACK,
                        subCategory: eC.tm.NONE,
                    },
                    n,
                );
            }),
            tH = (0, i.jsx)(eB, {
                channel: e1,
                headerLead: eh,
                headerLeadId: tG,
                pickerIntention: o,
                emojiListRef: eO,
                onKeyDown: (e) => {
                    th ? eG.current?.handleKeyDown(e) : eM || tw?.(e);
                },
                searchBarRef: eR,
                isBurstReaction: e3,
                hasNitro: e6,
                onBurstReactionToggle: function () {
                    (e5(!e3), eR.current?.focus());
                },
                burstToggleRef: e8,
                showAddEmojiButton: em,
                showOptionsButton: ef,
                showSortOptions: to,
                closePopout: ei,
                defaultSearchPlaceholder: eA,
                isShowingSearchResults: th,
            }),
            tB = [];
        L.Ay.hasFavoriteEmojis(e2) || tB.push(d.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tz = (0, i.jsxs)(l.Fragment, {
                children: [
                    el ? tH : null,
                    (0, i.jsxs)("div", {
                        className: eJ.uK,
                        ref: ev,
                        children: [
                            (0, i.jsxs)("div", {
                                inert: eM,
                                children: [
                                    (0, i.jsx)(R.A, { channel: e1, closePopout: ei }),
                                    (0, i.jsx)(_.Ay, {
                                        contentTypes: tB,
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
                                    null != t_
                                        ? (0, i.jsx)(t9, {
                                              collapsedSections: ty,
                                              diversitySurrogate: tf,
                                              emojiGrid: tC,
                                              emojiListRef: eO,
                                              emojiSize: nt,
                                              getEmojiItemProps: tL,
                                              getEmojiRowProps: tk,
                                              gridWidth: t_,
                                              isUsingKeyboardNavigation: tD,
                                              onEmojiSelect: tJ,
                                              onRemovePack: eq,
                                              onViewEmojiPacks: eL ? eD : void 0,
                                              showEmojiPacksDiscovery: eZ,
                                              onDismissEmojiPacksDiscovery: eY,
                                              setUpsellConfigs: ej,
                                              rowCount: tC.length,
                                              rowCountBySection: tj,
                                              sectionDescriptors: tN,
                                              setCollapsedSections: tx,
                                              channelGuildId: e2,
                                              messageId: ed,
                                              isBurstReaction: e9,
                                              canReorderFavorites: tu === tM.h.DEFAULT,
                                          })
                                        : null,
                            }),
                            eM ? null : (0, i.jsx)(tK, { className: eJ.GU }),
                            eM
                                ? (0, i.jsx)("div", {
                                      className: eJ.JZ,
                                      ref: eU,
                                      children: (0, i.jsx)(w.A, { onBack: eW, onSelectEmoji: tV, listClassName: eJ.N }),
                                  })
                                : null,
                        ],
                    }),
                    eM
                        ? null
                        : (0, i.jsx)(ez.Yz, {
                              emojiGrid: tC,
                              className: eJ.qV,
                              guildId: e2,
                              pickerIntention: o,
                              channel: e1,
                              burstPreviewMessageId: e7,
                          }),
                    eM ? null : a,
                    o === eK.EmojiIntention.REACTION
                        ? (0, i.jsx)(S.A, { targetElementRef: e8, shouldShow: e3 && !e6, onDismiss: () => e5(!1) })
                        : null,
                ],
            }),
            tW = (0, i.jsx)(g.A, {
                ...tr,
                children: (0, i.jsxs)(tU, {
                    id: eC.Do,
                    "aria-labelledby": el ? eC.k1 : tF ? eV(tG) : void 0,
                    "aria-describedby": tF ? eH(tG) : void 0,
                    role: el ? "tabpanel" : void 0,
                    className: r()(eJ.iE, { [eJ.r6]: el, [eJ.T2]: null != eh, [eJ.cB]: e9 }),
                    children: [
                        el ? null : tH,
                        (0, i.jsx)("div", {
                            className: eJ.Fb,
                            onScroll: ni,
                            onMouseLeave: nl,
                            onMouseMove: ns,
                            children:
                                th && null != eI
                                    ? (0, i.jsxs)(l.Fragment, {
                                          children: [
                                              el ? tH : null,
                                              (0, i.jsx)(ee.Ay, {
                                                  ref: eG,
                                                  channel: e1,
                                                  pickerIntention: o,
                                                  config: eI,
                                                  primaryType: "emoji",
                                                  setUpsellConfigs: ej,
                                                  analyticsLocation: tr,
                                                  closePopout: ei,
                                                  isBurstReaction: e9,
                                                  messageId: ed,
                                              }),
                                              a,
                                          ],
                                      })
                                    : tz,
                        }),
                        th
                            ? null
                            : (0, i.jsx)(eT, {
                                  className: eJ.jv,
                                  emojiListRef: eO,
                                  sectionDescriptors: tN,
                                  intention: o,
                                  channel: e1,
                                  fallbackGuildId: e2,
                                  pinnedPacks: eQ,
                                  showOnlyUnicode: eg,
                                  onViewEmojiPacks: eL ? eD : void 0,
                                  onLeaveEmojiPacks: eM ? eW : void 0,
                                  isViewingEmojiPacks: eM,
                                  showEmojiPacksDiscovery: eZ,
                                  onDismissEmojiPacksDiscovery: eX,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(y.f5, { value: ta, children: tW });
    });
