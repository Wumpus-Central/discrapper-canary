(n.d(t, { A: () => nT }), n(321073));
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
    h = n(820284),
    g = n(212245),
    E = n(964486),
    I = n(765548),
    p = n(793574),
    A = n(149468),
    x = n(688810),
    y = n(263775),
    j = n(379848),
    _ = n(822123),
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
    $ = n(778705),
    W = n(964404),
    z = n(253932),
    X = n(808728),
    Z = n(287809),
    Y = n(129230),
    q = n(474090),
    Q = n(126136),
    ee = n(249929),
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
    eh = n(866665),
    eg = n(939249),
    eE = n(403581),
    eI = n(329921),
    ep = n(49999),
    eA = n(792996),
    ex = n(997758),
    ey = n(468785),
    ej = n(352412);
function e_(e) {
    let { onClick: t, listItemId: n, isSelected: s = !1, showDiscoveryDot: a, onDismissDiscovery: o } = e,
        c = eA.intl.string(ex.default["3D0GLv"]),
        u = (0, es.rm)(n);
    return (0, i.jsxs)(l.Fragment, {
        children: [
            (0, i.jsx)(eh.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, i.jsxs)("div", {
                    className: ej.HE,
                    children: [
                        (0, i.jsx)(eg.D, {
                            ...u,
                            "aria-label": a ? `${c}, ${eA.intl.string(eA.t.y2b7CA)}` : c,
                            "aria-current": s ? "true" : void 0,
                            className: r()(ey.Vs, ey._V, { [ey.z]: s }),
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
                        a ? (0, i.jsx)(eI.N, { className: ej.aW, size: "md", cutout: "base-lower" }) : null,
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
        h = !u && c,
        g = a.type === eC.s.GUILD ? a.guild : null,
        E = a.type === eC.s.PACK ? a.pack : null,
        I = a.type === eC.s.GUILD || a.type === eC.s.PACK ? null : a.id,
        p = r[n + 1],
        A = r[n - 1],
        x = null != E && null != A && A.type !== eC.s.PACK,
        y = null != E && p?.type !== eC.s.PACK,
        j = null != p && null != g && p.type !== eC.s.GUILD;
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
                            return (0, _.Nu)(e.id);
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
                            location: s?.location,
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
                              shouldAnimate: h,
                              isLocked: a.type === eC.s.GUILD && a.isNitroLocked,
                          })
                        : null,
                    null != E
                        ? (0, i.jsx)(ea.A, {
                              alt: "",
                              animated: !u,
                              shouldAnimate: h,
                              className: ej.ty,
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
            j || y ? (0, i.jsx)(ef.iQ, {}) : null,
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
            onLeaveEmojiPacks: h,
            isViewingEmojiPacks: E = !1,
            showEmojiPacksDiscovery: I,
            onDismissEmojiPacksDiscovery: p,
        } = e,
        A = F.Om.useStore((e) => e.activeCategoryIndex),
        x = (0, O.cr)({ sectionDescriptors: s, emojiListRef: n }),
        y = l.useCallback(
            (e) => {
                (h?.(), x(e));
            },
            [h, x],
        ),
        j = (0, g.p)(),
        N = (0, _.ss)(a, o, { guildId: o?.guild_id ?? c }),
        C = l.useMemo(() => (0, b.t)(m ? (0, _.CQ)() : N, d), [N, d, m]),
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
                                    analyticsContext: j,
                                    categories: C,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: y,
                                    isWindowFocused: v,
                                    useReducedMotion: R,
                                    isViewingEmojiPacks: E,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [A, j, C, y, v, R, E],
        ),
        L = 65 * (null != f),
        k = l.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, i.jsx)(
                        e_,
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
                    ? 52 + 13 * (Number(null != i && i.type !== eC.s.PACK) + Number(l?.type !== eC.s.PACK))
                    : n.type === eC.s.GUILD && null != l && l.type !== eC.s.GUILD
                      ? 65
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
                s = L + 52 * t + 13 + 13 * l;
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
                (h?.(), e(M), S.current?.scrollTo(U()));
            },
            [U, M, h],
        ),
        $ = l.useMemo(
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
        renderSection: $,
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
        [o, c] = (0, y.kn)(a),
        [u, m] = l.useState(!1),
        f = l.useRef(void 0);
    (l.useEffect(() => () => clearTimeout(f.current), []),
        l.useEffect(() => {
            o === d.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP &&
                (c(ep.i.DISMISS), (f.current = setTimeout(() => m(!0), 200)));
        }, [o, c]));
    let h = u ? eA.intl.string(eA.t["Osi/uy"]) : t && n ? eA.intl.string(eA.t["5cRA/b"]) : eA.intl.string(eA.t.buV4av);
    return (0, i.jsx)(eD.u, {
        position: "top",
        title: u ? eA.intl.string(eA.t.ORK94p) : void 0,
        body: h,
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
            showOptionsButton: h = !0,
            showSortOptions: g,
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
                        defaultSearchPlaceholder: I ?? (0, _.wT)(s, c),
                        activeDescendant: p ? A : void 0,
                    }),
                    s === eK.EmojiIntention.REACTION
                        ? (0, i.jsx)(eF, { checked: c, hasNitro: u, onClick: d, buttonRef: m })
                        : null,
                    h ? (0, i.jsx)(eM.A, { options: { type: "emoji", showSortOptions: g } }) : null,
                    s !== eK.EmojiIntention.NO_CUSTOM_EMOJI && f
                        ? (0, i.jsx)(ew.A, { channel: t, closePopout: E })
                        : null,
                ],
            }),
        ],
    });
};
var e$ = n(148960),
    eW = n(607399),
    ez = n(393001),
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
    e4 = n(694080),
    e8 = n(82498),
    e6 = n(202639),
    e9 = n(414872),
    e7 = n(521440),
    te = n(690521),
    tt = n(448645),
    tn = n(240248),
    ti = n(814174),
    tl = n(546117),
    ts = n(37925),
    tr = n(182694),
    ta = n(914374),
    to = n(612324),
    tc = n(462887),
    tu = n(559106),
    td = n(304072),
    tm = n(736653),
    tf = n(189551),
    th = n(594061),
    tg = n(771104),
    tE = n(425763),
    tI = n(442433),
    tp = n(7584),
    tA = n(147421),
    tx = n(71393),
    ty = n(723702),
    tj = n(109365),
    t_ = n(140735),
    tN = n(336615),
    tC = n(486020),
    tS = n(348601);
let tb = el().memoize(
        (e) =>
            `${e * eK.he.NonDiversityPerRow}px ${e * Math.ceil(tp.Ay.numNonDiversitySprites / eK.he.NonDiversityPerRow)}px`,
    ),
    tv = el().memoize(
        (e) => `${e * eK.he.DiversityPerRow}px ${e * Math.ceil(tp.Ay.numDiversitySprites / eK.he.DiversityPerRow)}px`,
    ),
    tO = new Set(),
    tR = new Set(),
    tT = new Set(),
    tL = l.memo(function (e) {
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
                            : (tT.add(e),
                              tO.has(d) ||
                                  tR.has(d) ||
                                  (tR.add(d),
                                  !(async function (e) {
                                      let t = new Image();
                                      ((t.src = e),
                                          await Promise.allSettled([t.decode()]),
                                          tR.delete(e),
                                          tO.add(e),
                                          tT.forEach((e) => e()));
                                  })(d)),
                              () => {
                                  tT.delete(e);
                              }),
                    [d],
                )),
                l.useSyncExternalStore(t, () => null == d || tO.has(d)));
        if (null != u && null != d) {
            let e, t, n, l;
            return (0, i.jsx)("div", {
                className: tS.x,
                style:
                    ((e = u.index ?? 0),
                    (n = (-e % (t = u.hasDiversity ? eK.he.DiversityPerRow : eK.he.NonDiversityPerRow)) * r),
                    (l = -Math.floor(e / t) * r),
                    {
                        backgroundImage: `url('${d}')`,
                        backgroundPosition: `${n}px ${l}px`,
                        backgroundSize: u.hasDiversity ? tv(r) : tb(r),
                        height: r,
                        width: r,
                    }),
                [tN.J]: !m || void 0,
                children: (0, i.jsx)(t_.A, { children: c }),
            });
        }
        let f = null == s.id ? s.url : tC.Ay.getEmojiURL({ id: s.id, animated: o && s.animated, size: 48 });
        return null == f ? null : (0, i.jsx)(tN.A, { "aria-label": c, src: f, size: r, alt: (0, te.N)(s) ?? "" }, f);
    });
var tk = n(196765),
    tP = n(683071),
    tM = n(817281),
    tw = n(627167),
    tD = n(522174),
    tU = n(429107);
let tG = (0, tk.v)(() => ({ notice: null }));
function tF() {
    tG.setState({ notice: null });
}
function tK() {
    (tM.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: tw.h.DEFAULT }), tF());
}
function tJ(e) {
    let { className: t } = e,
        n = tG((e) => e.notice),
        [s, a] = l.useState(n);
    (null != n && n !== s && a(n),
        l.useEffect(() => {
            if (null == n) return;
            let e = setTimeout(tF, 5e3);
            return () => clearTimeout(e);
        }, [n]),
        l.useEffect(() => tF, []));
    let o = null == n,
        c = s?.reason ?? "outside-favorites";
    return (0, i.jsx)("div", {
        className: r()(tU.l, t, { [tU.t]: o }),
        "aria-hidden": o,
        children: (0, i.jsx)(tP.w, {
            type: "info",
            role: "status",
            hidden: o,
            message: eA.intl.string("sort" === c ? tD.default.zkXn2B : tD.default.jRSNUe),
            action: "sort" === c ? { text: eA.intl.string(tD.default["4w8hVb"]), onClick: tK } : void 0,
            onDismiss: tF,
        }),
    });
}
var tV = n(126600),
    tH = n(840508),
    tB = n(204581),
    t$ = n(352944);
let tW = "EXPRESSION_PICKER_FAVORITE_EMOJI",
    tz = "data-expression-reorder-row",
    tX = "--custom-emoji-reorder-column-pitch",
    tZ = "--custom-emoji-reorder-row-pitch",
    tY = `var(${tX}, 100%)`,
    tq = `var(${tZ}, 100%)`,
    tQ = (0, tk.v)(() => ({ drag: null }));
function t0() {
    null != tQ.getState().drag && tQ.setState({ drag: null });
}
function t1(e, t) {
    let { drag: n } = tQ.getState(),
        i = Math.max(0, Math.min(e, t - 1));
    null != n && n.toIndex !== i && tQ.setState({ drag: { ...n, toIndex: i } });
}
function t2(e) {
    let t = e.closest(`[${tr.uQ}]`);
    return Array.from(t?.querySelectorAll(`[${tz}]`) ?? []);
}
function t3(e, t) {
    for (let n of e.includes(t) ? e : [t, ...e]) {
        let e = n.querySelectorAll(":scope > li");
        if (e.length < 2) continue;
        let [t, i] = [e[0], e[1]];
        return { start: t.offsetLeft - n.offsetLeft, cellWidth: t.offsetWidth, pitch: i.offsetLeft - t.offsetLeft };
    }
    let n = t.querySelector(":scope > li"),
        i = null == n ? 0 : n.offsetLeft - t.offsetLeft,
        l = n?.offsetWidth ?? t.offsetWidth;
    return { start: i, cellWidth: l, pitch: l };
}
function t5(e, t) {
    let n = t[tQ.getState().drag?.toIndex ?? -1];
    null != n && (0, f.Sx)(e.emoji, n);
}
var t4 = n(814750),
    t8 = n(510366),
    t6 = n(310774);
function t9(e) {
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
            isCarried: h = !1,
            size: g,
            surrogateCodePoint: E,
            allowAnimatedEmoji: I,
            inNitroLockedSection: p,
            ref: A,
            ...x
        } = e,
        y = (0, u.bG)([tx.A], () => (t.type === k.i.GUILD ? tx.A.getGuild(t.guildId) : void 0), [t]),
        j = (0, te.N)(t);
    y?.name != null && (j = eA.intl.formatToPlainString(eA.t["nXv4/B"], { names: j, guildName: y.name }));
    let _ = n ? eA.intl.formatToPlainString(eA.t["9FI9Z0"], { names: j }) : j,
        N = o ? `${_}, ${eA.intl.string(tD.default.q1D42l)}` : _,
        C = o && !p;
    return (0, i.jsx)(tu.vN, {
        children: (0, i.jsxs)("button", {
            ...x,
            className: r()(t6._X, t8._, {
                [t6.lG]: l,
                [t6.Lh]: s,
                [t6.Bx]: a,
                [t6.XC]: f,
                [t6.O2]: h,
                [t6.lT]: m,
                [t4.O]: C,
                [t6.TV]: c,
            }),
            "data-dnd-name": d ? j : void 0,
            "data-type": J.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: A,
            children: [
                (0, i.jsx)(tL, { "aria-label": N, emoji: t, size: g, surrogateCodePoint: E, allowAnimatedEmoji: I }),
                C ? (0, i.jsx)(tj.A, {}) : null,
            ],
        }),
    });
}
function t7(e) {
    let { ref: t, cellIndex: n, reorderRow: s, isDragging: r, ...a } = e,
        o = (function (e, t, n) {
            let { emojis: i, reorderableCount: s } = n,
                r = l.useRef(null),
                [, a, o] = (0, tV.i)(
                    () => ({
                        type: tW,
                        item: () => {
                            let n = r.current?.closest(`[${tz}]`);
                            if (null != n) {
                                let e = t2(n);
                                !(function (e, t, n) {
                                    let i = t.closest(`[${tr.uQ}]`);
                                    if (null == i) return;
                                    let l = e.indexOf(t),
                                        s = e[l + 1] ?? e[l - 1],
                                        r = null == s ? t.offsetHeight : Math.abs(s.offsetTop - t.offsetTop);
                                    (i.style.setProperty(tX, `${n}px`), i.style.setProperty(tZ, `${r}px`));
                                })(e, n, t3(e, n).pitch);
                            }
                            return (tQ.setState({ drag: { emoji: e, fromIndex: t, toIndex: t } }), { emoji: e });
                        },
                        end: t0,
                    }),
                    [e, t],
                );
            l.useEffect(() => {
                o((0, t$.n)());
            }, [o]);
            let [, c] = (0, tH.H)(
                () => ({
                    accept: tW,
                    canDrop: (t) => (0, tE.ny)() && t.emoji !== e,
                    hover: () => {
                        let { drag: e } = tQ.getState();
                        null != e && (0, tE.ny)() && t1(t > e.fromIndex ? t - 1 : t, s);
                    },
                    drop: (e) => t5(e, i),
                }),
                [e, t, i, s],
            );
            return l.useCallback(
                (e) => {
                    ((r.current = e), a(c(e)));
                },
                [a, c],
            );
        })(a.emoji, n, s),
        c = (0, tE.VU)(),
        u = (0, to.A)(o, t ?? null);
    return (0, i.jsx)(t9, { ...a, ref: u, isReorderable: !0, isDragging: r, isCarried: !0 === r && !c });
}
function ne(e) {
    let { reason: t, ...n } = e,
        [s, r] = l.useState(!1);
    return (
        l.useEffect(() => {
            if (!s) return;
            let e = setTimeout(() => r(!1), 400);
            return () => clearTimeout(e);
        }, [s]),
        (0, i.jsx)(t9, {
            ...n,
            isShaking: s,
            draggable: !0,
            onDragStart: (e) => {
                (e.preventDefault(), r(!0), tG.setState({ notice: { reason: t, shownAt: Date.now() } }));
            },
        })
    );
}
function nt(e) {
    let {
            descriptor: t,
            emojiItemKey: s,
            isInspected: a,
            rowIndex: o,
            channelGuildId: c,
            onInspect: d,
            onSelect: m,
            isScrolling: f,
            isUsingKeyboardNavigation: h,
            showEmojiFavoriteTooltip: g,
            surrogateCodePoint: E,
            getEmojiItemProps: I,
            isMediumSize: p,
            isLargeSize: A,
            pulseItemKey: x,
            allowAnimatedEmoji: y,
            setPulseItemKey: j,
            messageId: _,
            isBurstReaction: N,
            rowPosition: C,
            inNitroLockedSection: S,
            canReorderFavorites: b,
            reorderRow: v,
        } = e,
        [O, R] = l.useState(""),
        T = (0, u.bG)([eo.Ay], () => eo.Ay.useReducedMotion),
        P = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(c), [c]),
        M = l.useRef(null),
        { emoji: w, size: D, isDisabled: U, columnIndex: G, category: F } = t,
        K = F === eC.s.FAVORITES,
        J = b && K && !U && null != v,
        V = J || U ? null : K ? "sort" : "outside-favorites",
        H = null == v ? -1 : v.firstCellIndex + G,
        $ = (function (e, t) {
            let n = tQ((n) => {
                    var i, l;
                    return null == n.drag || t <= 0
                        ? null
                        : ((i = n.drag.fromIndex),
                          (l = n.drag.toIndex),
                          e === i ? l : i < l ? (e > i && e <= l ? e - 1 : e) : e >= l && e < i ? e + 1 : e);
                }),
                i = tQ((t) => null != t.drag && t.drag.fromIndex === e),
                s = null != n,
                r = n ?? e,
                a = s ? (r % t) - (e % t) : 0,
                o = s ? Math.floor(r / t) - Math.floor(e / t) : 0,
                [c, u] = l.useState({ isShifting: s, previewIndex: r, wrap: null });
            if (c.isShifting !== s || c.previewIndex !== r) {
                let n = Math.floor(c.previewIndex / t) - Math.floor(e / t),
                    l = c.isShifting && s && !i && n !== o;
                u({
                    isShifting: s,
                    previewIndex: r,
                    wrap: l
                        ? {
                              fromColumn: (c.previewIndex % t) - (e % t),
                              fromRow: n,
                              exit: r > c.previewIndex ? 1 : -1,
                              runId: (c.wrap?.runId ?? 0) + 1,
                          }
                        : null,
                });
            }
            let { wrap: d } = c,
                m = l.useMemo(() => {
                    if (0 === a && 0 === o && null == d) return;
                    let e = { transform: `translate(calc(${tY} * ${a}), calc(${tq} * ${o}))` };
                    return null == d
                        ? e
                        : {
                              ...e,
                              "--custom-emoji-reorder-wrap-from-x": `calc(${tY} * ${d.fromColumn})`,
                              "--custom-emoji-reorder-wrap-from-y": `calc(${tq} * ${d.fromRow})`,
                              "--custom-emoji-reorder-wrap-to-x": `calc(${tY} * ${a})`,
                              "--custom-emoji-reorder-wrap-to-y": `calc(${tq} * ${o})`,
                              "--custom-emoji-reorder-wrap-exit-x": `calc(${tY} * ${0.5 * d.exit})`,
                          };
                }, [a, o, d]);
            return { isDragging: i, isShifting: s, wrapRunId: d?.runId ?? null, style: m };
        })(H, v?.columnCount ?? 0),
        W = r()({
            [t6.D1]: $.isShifting,
            [t6.Z]: null != $.wrapRunId && $.wrapRunId % 2 == 1,
            [t6.ub]: null != $.wrapRunId && $.wrapRunId % 2 == 0,
        });
    function z() {
        f.current || h.current || d(t);
    }
    let { ref: X, tabIndex: Z, onFocus: Y, ...q } = I(G, o) ?? {},
        Q = {
            ref: X,
            emoji: w,
            isFavorite: P.isFavoriteEmojiWithoutFetchingLatest(w),
            isLargeSize: A,
            isMediumSize: p,
            isInspected: a,
            isDisabled: U,
            showPulse: x === s,
            allowAnimatedEmoji: y,
            onFocus: Y ?? z,
            onMouseMove: z,
            onClick: (e) => {
                if (null != M.current && null != C && null != _ && !e.shiftKey && null != w.name && N && !T && y) {
                    let e = null == w.id ? tp.Ay.convertNameToSurrogate(w.name) : w.name,
                        t = M.current.getBoundingClientRect();
                    ((t.x = C.x + (G + 1) * D), R(`${G}:${o}`), (0, tA.h)(_, e, w.id, t));
                }
                !(function (e) {
                    if ((e.stopPropagation(), f.current || h.current)) return;
                    let n = e.altKey;
                    (n && !L.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(w) && j(s),
                        (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP),
                        m(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                })(e);
            },
            onContextMenu: function (e) {
                (0, tI.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(n.bind(n, 233503));
                    return (t) => (0, i.jsx)(e, { ...t, showFavoriteOnly: w.type === k.i.PACK });
                });
            },
            tabIndex: Z,
            columnIndex: G,
            rowIndex: o,
            size: D,
            surrogateCodePoint: E,
            inNitroLockedSection: S,
        },
        ee =
            O !== `${G}:${o}`
                ? null != V
                    ? (0, i.jsx)(ne, { ...Q, reason: V })
                    : J && null != v
                      ? (0, i.jsx)(t7, { ...Q, cellIndex: H, reorderRow: v, isDragging: $.isDragging })
                      : (0, i.jsx)(t9, { ...Q })
                : null;
    return (0, l.createElement)(
        "li",
        { ...q, key: s, ref: M, className: "" === W ? void 0 : W, style: $.style },
        g
            ? (0, i.jsx)(eh.m, {
                  text: eA.intl.formatToPlainString(eA.t.glqNsf, { key: (0, ty.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: ee,
              })
            : ee,
    );
}
let nn = { emojis: [], reorderableCount: 0 },
    ni = (e) => {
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
                rowIndex: h,
                allowAnimatedEmoji: g,
                showEmojiFavoriteTooltip: E,
                channelGuildId: I,
                category: p,
                messageId: A,
                isBurstReaction: x,
                inNitroLockedSection: y,
                canReorderFavorites: j,
                reorderRow: _,
                handleScrollUpOnSectionCollapse: N,
            } = e,
            C = n(619508),
            S = n(404828),
            b = n(600003),
            v = n(318121),
            R = n(443336),
            T = n(258901),
            L = n(135974),
            P = n(8013),
            M = (0, tm.Ay)(),
            w = F.Om.getState(),
            [D, G] = l.useState(w.inspectedExpressionPosition),
            [K, J] = (0, td.A)(null, 300),
            V = l.useRef(null),
            H = (function (e) {
                let { emojis: t, reorderableCount: n } = e,
                    i = l.useRef(null),
                    [, s] = (0, tH.H)(
                        () => ({
                            accept: tW,
                            canDrop: () => !(0, tE.ny)(),
                            hover: (e, t) => {
                                let l = t.getClientOffset(),
                                    s = i.current;
                                null != l &&
                                    null != s &&
                                    t1(
                                        (function (e, t, n) {
                                            let i = t2(e),
                                                l = (function (e, t, n) {
                                                    for (let t of e) {
                                                        let { top: e, bottom: i } = t.getBoundingClientRect();
                                                        if (n >= e && n < i) return t;
                                                    }
                                                    return t;
                                                })(i, e, n),
                                                s = Number(l.getAttribute(tz)),
                                                { left: r } = l.getBoundingClientRect(),
                                                { start: a, cellWidth: o, pitch: c } = t3(i, l);
                                            return (
                                                s +
                                                Math.max(
                                                    0,
                                                    Math.min(
                                                        c > 0 ? Math.round((t - r - a - o / 2) / c) : 0,
                                                        l.childElementCount - 1,
                                                    ),
                                                )
                                            );
                                        })(s, l.x, l.y),
                                        n,
                                    );
                            },
                            drop: (e) => t5(e, t),
                        }),
                        [t, n],
                    );
                return l.useCallback(
                    (e) => {
                        ((i.current = e), s(e));
                    },
                    [s],
                );
            })(_ ?? nn),
            B = (0, to.A)(V, null == _ ? null : H);
        (l.useEffect(
            () =>
                F.Om.subscribe(
                    (e) => e.inspectedExpressionPosition,
                    (e) => G(e),
                ),
            [],
        ),
            l.useEffect(() => {
                th.bW.loadIfNecessary();
            }, []));
        let $ = s === eC.as.LARGE,
            W = s === eC.as.MEDIUM;
        function z(e, t) {
            return null != D.source && D.rowIndex === e && D.columnIndex === t;
        }
        function X(e) {
            let t = `${e.rowIndex}c${e.columnIndex}`;
            switch (e.type) {
                case O.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                    let { visibleRowIndex: n, columnIndex: s } = e,
                        c = z(n, s),
                        d = e.sectionCollapsedToThreeRows
                            ? c
                                ? (0, tc.M)(M)
                                    ? T
                                    : P
                                : (0, tc.M)(M)
                                  ? C
                                  : S
                            : c
                              ? (0, tc.M)(M)
                                  ? R
                                  : L
                              : (0, tc.M)(M)
                                ? b
                                : v,
                        g = eA.intl.string(e.sectionCollapsedToThreeRows ? eA.t.NZI2Zk : eA.t["/K2RDH"]);
                    return (function () {
                        let {
                                onMouseEnter: n,
                                onMouseLeave: s,
                                handleSelect: a,
                                icon: c,
                                ariaLabel: d,
                                shouldShowRoundHighlight: g,
                            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            { visibleRowIndex: E, columnIndex: I } = e,
                            { ref: p, tabIndex: A, onFocus: x, ...y } = u(I, h) ?? {},
                            j = z(E, I);
                        function _() {
                            m.current || f.current || o(e);
                        }
                        return (0, l.createElement)(
                            "li",
                            { ...y, key: t },
                            (0, i.jsx)(tu.vN, {
                                children: (0, i.jsx)("button", {
                                    "aria-label": d,
                                    ref: p,
                                    className: r()(t6._X, {
                                        [t6.lG]: $,
                                        [t6.Lh]: W,
                                        [t6.Bx]: j && !g,
                                        [t6.TV]: K === t,
                                    }),
                                    onFocus: x ?? _,
                                    onMouseOver: _,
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
                                    (0, tf.G)(e.guildId),
                                    e.sectionCollapsedToThreeRows || N(),
                                    Y.default.track(eN.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                        collapsed: e.sectionCollapsedToThreeRows,
                                        guild_id: e.guildId,
                                    })));
                        },
                        icon: (0, i.jsx)("img", { className: t6.Kk, src: d, alt: "" }),
                        ariaLabel: g,
                        shouldShowRoundHighlight: !0,
                    });
                }
                case O.bm.EMOJI: {
                    let { columnIndex: n, visibleRowIndex: l } = e,
                        s = z(l, n);
                    return (0, i.jsx)(
                        nt,
                        {
                            rowIndex: h,
                            descriptor: e,
                            emojiItemKey: t,
                            isInspected: s,
                            isScrolling: m,
                            isUsingKeyboardNavigation: f,
                            surrogateCodePoint: c,
                            allowAnimatedEmoji: g,
                            onSelect: a,
                            onInspect: o,
                            channelGuildId: I,
                            getEmojiItemProps: u,
                            isMediumSize: W,
                            isLargeSize: $,
                            pulseItemKey: K,
                            setPulseItemKey: J,
                            showEmojiFavoriteTooltip: E,
                            messageId: A,
                            isBurstReaction: x,
                            rowPosition: V?.current?.getBoundingClientRect(),
                            inNitroLockedSection: y,
                            canReorderFavorites: j,
                            reorderRow: _,
                        },
                        t,
                    );
                }
            }
        }
        function Z(e) {
            return (0, i.jsx)("ul", {
                ...d(h),
                [tz]: _?.firstCellIndex,
                className: r()(t6.ND, { [t6.HO]: $, [t6.X$]: W }),
                ref: B,
                children: e.map(X),
            });
        }
        if (p !== eC.s.TOP_GUILD_EMOJI) return Z(t);
        let q = t.filter(
                (e) =>
                    e.subCategory === eC.tm.TOP_GUILD_EMOJI ||
                    (e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                        e.emoji.type === k.i.GUILD &&
                        !U.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
            ),
            Q = t.filter(
                (e) =>
                    e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === k.i.GUILD &&
                    U.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
            );
        return 0 === Q.length
            ? Z(t)
            : (0, i.jsxs)("div", {
                  className: t6.Ng,
                  children: [
                      (0, i.jsx)("div", { className: r()(t6.V6, { [t6.$3]: 0 === q.length }), children: Z(q) }),
                      (0, i.jsxs)("div", {
                          className: t6.bc,
                          children: [
                              (0, i.jsx)("div", {
                                  className: r()(t6.eE, { [t6.eM]: 1 === Q.length, [t6.Wk]: q.length > 0 }),
                                  children: Z(Q),
                              }),
                              (0, i.jsxs)("div", {
                                  className: r()(t6.lD, { [t6.EI]: $, [t6.qU]: W, [t6.Wk]: q.length > 0 }),
                                  children: [
                                      (0, i.jsx)(tg.A, { foreground: t6.rI }),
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
var nl = n(750506),
    ns = n(815807),
    nr = n(268463);
function na() {
    let e,
        t,
        n,
        s,
        r,
        {
            emoji: a,
            getPointer: o,
            settlePointerOutside: c,
        } = ((e = (0, tE.VU)()),
        (t = tQ((e) => e.drag?.emoji ?? null)),
        (n = (0, tB.u)().getMonitor()),
        (s = l.useCallback(() => n.getClientOffset(), [n])),
        (r = l.useCallback(() => {
            let { drag: e } = tQ.getState();
            null != e &&
                e.toIndex !== e.fromIndex &&
                0 === n.getTargetIds().length &&
                tQ.setState({ drag: { ...e, toIndex: e.fromIndex } });
        }, [n])),
        l.useEffect(() => t0, []),
        { emoji: e ? null : t, getPointer: s, settlePointerOutside: r }),
        d = (0, u.bG)([eo.Ay], () => eo.Ay.useReducedMotion, []),
        m = l.useRef(null),
        f = l.useMemo(() => {
            if (null == a) return null;
            let { id: e, name: t, animated: n } = (0, ns.jq)(a);
            return (0, te.Ez)({ id: e, name: t, animated: n }, 96);
        }, [a]);
    return (l.useEffect(() => {
        if (null == a) return;
        let e = null,
            t = performance.now(),
            n = 0,
            i = 0,
            l = 0,
            s = () => {
                ((l = requestAnimationFrame(s)), c());
                let r = m.current,
                    a = o();
                null != r &&
                    null != a &&
                    (d ||
                        (null != e &&
                            a.x !== e &&
                            ((n = Math.max(-26, Math.min(26, (a.x - e) * 2))), (t = performance.now())),
                        (e = a.x),
                        performance.now() - t > 80 && (n = 0),
                        (i += (n - i) * 0.18)),
                    (r.style.opacity = "1"),
                    (r.style.transform = `translate3d(${a.x}px, ${a.y}px, 0) translate(-50%, -50%) rotate(${i}deg)`));
            };
        return ((l = requestAnimationFrame(s)), () => cancelAnimationFrame(l));
    }, [a, o, c, d]),
    null == a || null == f || "" === f)
        ? null
        : (0, i.jsx)(nl.Ay, {
              children: (0, i.jsx)("div", {
                  ref: m,
                  className: nr.q,
                  style: { opacity: 0 },
                  "aria-hidden": !0,
                  children: (0, i.jsx)("img", { className: nr.Z, src: f, alt: "" }),
              }),
          });
}
var no = n(682901),
    nc = n(650583),
    nu = n(524177),
    nd = n(703305),
    nm = n(315584);
let nf = 0;
function nh() {
    0 !== nf && (window.cancelAnimationFrame(nf), (nf = 0));
}
let ng = e1.D + (0, tn.xI)(eZ.A.space.PX_10),
    nE = ng + 8,
    nI = l.memo(function (e) {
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
                showEmojiPacksDiscovery: h,
                onDismissEmojiPacksDiscovery: E,
                setUpsellConfigs: I,
                sectionDescriptors: A,
                rowCountBySection: y,
                collapsedSections: j,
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
            U = h && null != f,
            G = 0;
        U && (G = D ? nE : ng);
        let H = l.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), E(e));
                },
                [o, E],
            ),
            $ = l.useCallback(
                () =>
                    U && null != f
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(nm.cn, { [nm.tY]: D }),
                                  onKeyDown: (e) => {
                                      e.key !== nc.dh.ESCAPE && e.stopPropagation();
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
            Q = z.Sf.useSetting(),
            ee = (0, u.bG)([Z.default], () => Z.default.getCurrentUser()),
            et = (0, q.ki)(ee),
            { location: en } = (0, g.p)(),
            { analyticsLocations: ei } = (0, x.Ay)(),
            [es, er] = l.useState(!1),
            {
                listPadding: ea,
                renderRow: eo,
                renderSection: eu,
                renderSectionHeader: ed,
                renderSectionFooter: ef,
                sectionHeaderHeight: eh,
                sectionFooterHeight: eg,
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
                        getEmojiItemProps: h,
                        getEmojiRowProps: E,
                        isScrolling: I,
                        isUsingKeyboardNavigation: p,
                        allowAnimatedEmoji: A,
                        channelGuildId: x,
                        messageId: y,
                        isBurstReaction: j,
                        canReorderFavorites: N,
                        emojiListRef: C,
                        hasListHeader: S,
                    } = e,
                    b = (0, g.p)(),
                    v = l.useMemo(() => ("" !== n ? ez.A.convert.toCodePoint(n) : ""), [n]),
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
                        (nh(),
                            (nf = window.requestAnimationFrame(() => {
                                (F.Om.setInspectedExpressionPosition(t, n, J.t.MOUSE_EVENT),
                                    F.Om.setSearchPlaceholder(i),
                                    (nf = 0));
                            })));
                    }, []),
                    D = (0, u.bG)([B.HP], () => B.HP.hasHotspot(B._2.FAVORITE_EMOJI_TOOLTIP), []),
                    U = l.useMemo(() => {
                        if (!N) return null;
                        let e = (e) => e[0]?.type === O.bm.EMOJI && e[0].category === eC.s.FAVORITES,
                            t = s.findIndex(e);
                        if (-1 === t) return null;
                        let n = s.filter(e),
                            i = Math.max(...s.map((e) => e.length)),
                            l = n.flatMap((e) => e.flatMap((e) => (e.type === O.bm.EMOJI ? [e] : [])));
                        return {
                            firstRowIndex: t,
                            columnCount: i,
                            emojis: l.map((e) => e.emoji),
                            reorderableCount: l.filter((e) => !e.isDisabled).length,
                        };
                    }, [N, s]),
                    G = l.useMemo(
                        () =>
                            el().memoize((e, t) => {
                                let n = s[e],
                                    l = m[t.sectionIndex],
                                    r =
                                        null != U && l.sectionId === eC.s.FAVORITES
                                            ? {
                                                  firstCellIndex: (e - U.firstRowIndex) * U.columnCount,
                                                  columnCount: U.columnCount,
                                                  emojis: U.emojis,
                                                  reorderableCount: U.reorderableCount,
                                              }
                                            : null;
                                return (0, i.jsx)(
                                    ni,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: a,
                                        surrogateCodePoint: v,
                                        onInspect: w,
                                        onSelect: o,
                                        getEmojiItemProps: h,
                                        getEmojiRowProps: E,
                                        isScrolling: I,
                                        isUsingKeyboardNavigation: p,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: D,
                                        channelGuildId: x,
                                        category: l.sectionId,
                                        messageId: y,
                                        isBurstReaction: j,
                                        inNitroLockedSection: l.isNitroLocked,
                                        canReorderFavorites: N,
                                        reorderRow: r,
                                        handleScrollUpOnSectionCollapse: function () {
                                            C.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [s, m, a, v, w, o, h, E, I, p, A, D, x, y, j, N, U, C],
                    );
                l.useEffect(() => () => G.cache?.clear?.(), [G]);
                let K = l.useMemo(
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
                                                        className: nu.I4,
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
                                null != s && (d = (0, _.Nu)(s, n?.name));
                                let f = k(o),
                                    h =
                                        f && null != t.previewEmojis
                                            ? (0, i.jsx)(ta.A, { emojis: t.previewEmojis, totalCount: t.count })
                                            : null,
                                    g =
                                        a === eC.s.PACK
                                            ? (0, i.jsx)(eX.Q, {
                                                  text: eA.intl.string(ex.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eA.intl.string(ex.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== nc.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    tl.A,
                                    {
                                        className: r()(nu.ln, nd.bV),
                                        icon: u,
                                        isCollapsed: f,
                                        collapsedPreview: h,
                                        onClick: () => M(o, n),
                                        trailing: g,
                                        children: d,
                                    },
                                    o,
                                );
                            }),
                        [m, k, M, c],
                    ),
                    V = (0, e3.k0)(),
                    H = l.useCallback(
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
                                    className: r()(nm.Wy, nu.uW, P(l.sectionId), {
                                        [nm.YD]: e === m.length - 1,
                                        [nm.jl]: t.has(l.sectionId) || c,
                                        [nd.ES]: l.isNitroLocked,
                                        [nd.yW]: o,
                                        [nd.Mk]: a,
                                        [nm.T5]: s || a,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, P, T, R],
                    ),
                    $ = l.useCallback(
                        (e) =>
                            T(e)
                                ? V
                                    ? (0, i.jsx)(
                                          "div",
                                          { [tr.zZ]: !0, children: (0, i.jsx)(e9.a, {}) },
                                          "nitro-start-divider",
                                      )
                                    : (0, i.jsx)(ts.p, {}, "nitro-start-divider")
                                : R(e)
                                  ? (0, i.jsx)(ts.v, {}, "nitro-end-divider")
                                  : null,
                        [T, R, V],
                    ),
                    W = l.useCallback((e) => (T(e) ? 41 : 33 * !!R(e)), [T, R]);
                return {
                    listPadding: l.useMemo(() => ["" === d || S ? 0 : 8, 0, 72, 0], [d, S]),
                    renderRow: G,
                    renderSection: H,
                    renderSectionHeader: K,
                    renderSectionFooter: $,
                    sectionHeaderHeight: l.useCallback((e) => 40 * (m[e].type !== eC.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: W,
                };
            })({
                collapsedSections: j,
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
                        np({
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
                    type: no.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, e4.sq)(eN.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, e8.uq)(no.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, es]),
            l.useEffect(() => {
                "" !== w && er(!1);
            }, [w]));
        let ej = l.useRef(null);
        l.useEffect(
            () => (
                clearTimeout(ej.current),
                (ej.current = setTimeout(() => {
                    (ey
                        ? eY.O.announce(eA.intl.string(eA.t.uZ4F2O), "polite")
                        : eY.O.announce(eA.intl.string(eA.t.IxxiKF), "assertive"),
                        (ej.current = null));
                }, 200)),
                () => {
                    clearTimeout(ej.current);
                }
            ),
            [ey, w],
        );
        let e_ = (0, i.jsx)(ek.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eA.intl.string(eA.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: nm.AD,
            children: [
                ey
                    ? (0, i.jsx)(e0.A, {
                          role: "none presentation",
                          className: nm.p_,
                          listPadding: ea,
                          renderListHeader: U ? $ : void 0,
                          listHeaderHeight: U ? G : void 0,
                          onScroll: ep,
                          renderRow: eo,
                          renderSection: eu,
                          renderSectionHeader: ed,
                          renderSectionFooter: ef,
                          rowCount: b,
                          rowCountBySection: y,
                          rowHeight: c + 8 + 2,
                          sectionHeaderHeight: eh,
                          sectionFooterHeight: eg,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : U
                      ? (0, i.jsxs)(eq.B, {
                            className: nm.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [$(), (0, i.jsx)(eQ.A, { message: e_, className: nm.XE })],
                        })
                      : (0, i.jsx)(eQ.A, { message: e_, className: nm.BZ }),
                k ? (0, i.jsx)(na, {}) : null,
                et || eW.Fr
                    ? null
                    : (0, i.jsx)(ti.A, {
                          children: (0, i.jsx)(e6.d, {
                              className: nd.Kv,
                              showUpsell: es,
                              text:
                                  ((t = (0, tt.Dd)(no.PremiumTypes.TIER_2)),
                                  eA.intl.format(eA.t.gMVjeS, {
                                      nitroTierName: t,
                                      onClick: () => {
                                          I({ type: O.a2.PREMIUM, emojiDescriptor: void 0 });
                                      },
                                  })),
                              button: ((n = (0, e5.qD)()), (0, tt.LE)(n, no.pe.TIER_2) ?? eA.intl.string(eA.t.BmJkbd)),
                              buttonAnalyticsObject: { section: eN.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, i.jsx)(e7.l, {
                                  size: "sm",
                                  className: nd.ij,
                                  location: p.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                              }),
                          }),
                      }),
            ],
        });
    }),
    np = el().throttle(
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
var nA = n(580055);
let nx = eC.as.MEDIUM,
    ny = new Set([eC.s.GUILD, eC.s.PACK, eC.s.UNICODE, eC.s.FAVORITES, eC.s.RECENT]);
function nj(e) {
    return e.stopPropagation();
}
function n_() {
    (nh(), (0, Q.Uf)(F.Om));
}
function nN(e) {
    (0, Q.J2)(e) && n_();
}
function nC(e, t) {
    F.Om.setInspectedExpressionPosition(e, t, J.t.GRID_NAVIGATOR_EVENT);
}
let nS = o()(_.bo, 200),
    nb = o()(_.Wi, 200),
    nv = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nO = [d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nR = [],
    nT = l.memo(function (e) {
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
                analyticsOverride: eu = nv,
                messageId: ed,
                showAddEmojiButton: em,
                showOptionsButton: ef,
                showOnlyUnicode: eh = !1,
                headerLead: eg,
                ref: eE,
                combinedSearch: eI,
                defaultSearchPlaceholder: eA,
                isViewingEmojiPacks: ex,
                onViewEmojiPacksChange: ey,
            } = e,
            [ej, e_] = l.useState(null),
            eS = l.useRef(""),
            eb = (0, K.RQ)((e) => e.searchQuery),
            ev = l.useRef(null),
            eO = l.useRef(null),
            eR = l.useRef(null),
            eL = (0, P.H)("emoji_picker") && !eh && (0, b.z)(o);
        l.useEffect(() => {
            eL && (0, M.Fp)();
        }, [eL]);
        let [ek, eP] = l.useState(!1),
            eM = eL && (ex ?? ek),
            ew = ey ?? eP,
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
            [ez, eX] = (0, y.kn)(eL && !eM ? nO : nR),
            eZ = ez === d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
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
            e4 = l.useRef(null),
            e8 = Z.default.getCurrentUser(),
            e6 = (0, q.ki)(e8),
            e9 = e3 && e6,
            e7 = e9 && null != ed ? ed : null,
            { location: te } = (0, g.p)(),
            { page: tt, section: tn, object: ti, openPopoutType: tl, popoutLocation: ts } = eu,
            tr = l.useMemo(() => ({ ...te, section: tn ?? eN.JJy.EMOJI_PICKER_POPOUT }), [te, tn]),
            { analyticsLocations: ta } = (0, x.Ay)(p.A.EMOJI_PICKER),
            to = (0, nA.M)(o, e2, eh),
            tc = (0, u.bG)([W.Ay], () => W.Ay.emojiPickerSortOrder),
            tu = to ? tc : tw.h.DEFAULT,
            td = (0, u.bG)([L.Ay], () =>
                (0, en.P5)(tu)
                    ? o === eK.EmojiIntention.REACTION
                        ? L.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : L.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : en.Bi,
            ),
            tm = l.useCallback((e, t) => (ny.has(t.type) ? (0, nA.A)(e, tu, td) : e), [tu, td]),
            { diversitySurrogate: tf } = (0, u.cf)([L.Ay], () => ({ diversitySurrogate: L.Ay.diversitySurrogate })),
            th = null != eI,
            tg = th && "" !== eb,
            tE = (0, _.sL)(th ? "" : eb, e1, o, eh),
            tI = l.useCallback(() => eR.current?.focus(), [eR]);
        (0, et.A)(tg, tI);
        let tp = null == tE ? 0 : tE.locked.length + tE.unlocked.length,
            tA = z.iM.useSetting(),
            tx = l.useMemo(() => new Set(tA), [tA]),
            ty = l.useCallback((e) => {
                z.iM.updateSetting(Array.from(e));
            }, []),
            tj = (0, V.oV)({
                gridWrapperRef: ev,
                containerWidth: er,
                showingEmptyState: tg,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: t_,
                sectionDescriptors: tN,
                emojiGrid: tC,
                columnCounts: tS,
            } = (0, O.wu)({
                gridWidth: tj,
                fallbackGuildId: e2,
                channel: e1,
                pickerIntention: o,
                emojiSearchResults: tE,
                collapsedSections: tx,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: nx,
                pinnedPacks: eQ,
                showOnlyUnicode: eh,
                sortSectionEmojis: tu === tw.h.DEFAULT ? void 0 : tm,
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
                    (0, $.A)({
                        subscriptionTier: no.pe.TIER_2,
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
                    e?.type === O.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === k.i.PACK ? tO() : e_(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eb
                        ? (0, _.Wf)({
                              emoji: e.emoji,
                              location: { ...tr, object: eN.ZSU.EMOJI },
                              searchQuery: eb,
                              isLocked: null != t,
                              intention: o,
                              messageId: ed,
                          })
                        : (0, _._7)({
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
                    (0, _.C5)({ emoji: e.emoji, location: { ...tr, object: eN.ZSU.EMOJI } });
                },
            }),
            tT = l.useCallback(() => {
                (ei(), eo?.());
            }, [ei, eo]),
            {
                getItemProps: tL,
                getRowProps: tk,
                gridContainerProps: tP,
                handleGridContainerKeyDown: tM,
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
                    h = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(d), [d]),
                    g = l.useCallback(
                        (e, i) => {
                            if (e.type === O.bm.EMOJI) {
                                if (e.emoji.type === k.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (h.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, f.Sw)(e.emoji)
                                        : ((0, _.C5)({ emoji: e.emoji, location: { ...t, object: eN.ZSU.EMOJI } }),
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
                                    (0, _._7)({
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
                        [s, r, d, n, h, t, m],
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
                        onGridNavigatorItemSelect: g,
                        onGridNavigatorPositionChange: nC,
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
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: y,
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
                        (nS.cancel(), nb.cancel());
                    }
                ),
                [tl, e2, ts, e1],
            ),
            (0, E.Ay)(() => ((0, _.V$)({ intention: o, location: tr }), (eS.current = eb), F.Om.resetStoreState)),
            l.useEffect(() => () => (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = F.Om.getState().inspectedExpressionPosition;
                tC[t]?.[e] == null && 0 !== e && F.Om.setInspectedExpressionPosition(0, 0);
            }, [tC]),
            l.useEffect(() => {
                if (("" === eS.current && "" !== eb && (0, _.EG)(tr, o), "" !== eb && eS.current !== eb && !th)) {
                    let e = F.Om.getAnalyticsId();
                    0 === tp
                        ? nS({ location: tr, searchQuery: eb, intention: o, loadId: e })
                        : nb({
                              totalResults: tp,
                              numEmojiLocked: tE?.locked.length ?? 0,
                              location: tr,
                              searchQuery: eb,
                              intention: o,
                              loadId: e,
                          });
                }
                eS.current = eb;
            }, [eb, tr, tp, tE, o, th]));
        let tU = el ? "div" : m.l,
            tG = l.useId(),
            tF = null != eg && !el;
        function tK(e, t) {
            tR(e, { ...t, isBurst: e9 });
        }
        ej?.type === O.a2.PREMIUM
            ? (a = (0, i.jsx)(T.default, {
                  onUpsellClicked: tT,
                  emojiDescriptor: ej.emojiDescriptor,
                  pickerIntention: o,
                  analyticsLocation: tr,
                  onClose: () => e_(null),
                  channel: e1,
              }))
            : ej?.type === O.a2.ROLE_SUBSCRIPTION &&
              (a = (0, i.jsx)(H.A, { onClose: () => e_(null), guildId: ej.guildId, emojiId: ej.emojiId }));
        let tV = (0, I.A)((e, t, n) => {
                tK(
                    {
                        type: O.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: nx,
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
                headerLead: eg,
                headerLeadId: tG,
                pickerIntention: o,
                emojiListRef: eO,
                onKeyDown: (e) => {
                    tg ? eG.current?.handleKeyDown(e) : eM || tM?.(e);
                },
                searchBarRef: eR,
                isBurstReaction: e3,
                hasNitro: e6,
                onBurstReactionToggle: function () {
                    (e5(!e3), eR.current?.focus());
                },
                burstToggleRef: e4,
                showAddEmojiButton: em,
                showOptionsButton: ef,
                showSortOptions: to,
                closePopout: ei,
                defaultSearchPlaceholder: eA,
                isShowingSearchResults: tg,
            }),
            tB = [];
        L.Ay.hasFavoriteEmojis(e2) || tB.push(d.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let t$ = (0, i.jsxs)(l.Fragment, {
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
                                    (0, i.jsx)(j.Ay, {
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
                                    null != tj
                                        ? (0, i.jsx)(nI, {
                                              collapsedSections: tx,
                                              diversitySurrogate: tf,
                                              emojiGrid: tC,
                                              emojiListRef: eO,
                                              emojiSize: nx,
                                              getEmojiItemProps: tL,
                                              getEmojiRowProps: tk,
                                              gridWidth: tj,
                                              isUsingKeyboardNavigation: tD,
                                              onEmojiSelect: tK,
                                              onRemovePack: eq,
                                              onViewEmojiPacks: eL ? eD : void 0,
                                              showEmojiPacksDiscovery: eZ,
                                              onDismissEmojiPacksDiscovery: eY,
                                              setUpsellConfigs: e_,
                                              rowCount: tC.length,
                                              rowCountBySection: t_,
                                              sectionDescriptors: tN,
                                              setCollapsedSections: ty,
                                              channelGuildId: e2,
                                              messageId: ed,
                                              isBurstReaction: e9,
                                              canReorderFavorites: tu === tw.h.DEFAULT,
                                          })
                                        : null,
                            }),
                            eM ? null : (0, i.jsx)(tJ, { className: eJ.GU }),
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
                        : (0, i.jsx)(e$.Yz, {
                              emojiGrid: tC,
                              className: eJ.qV,
                              guildId: e2,
                              pickerIntention: o,
                              channel: e1,
                              burstPreviewMessageId: e7,
                          }),
                    eM ? null : a,
                    o === eK.EmojiIntention.REACTION
                        ? (0, i.jsx)(S.A, { targetElementRef: e4, shouldShow: e3 && !e6, onDismiss: () => e5(!1) })
                        : null,
                ],
            }),
            tW = (0, i.jsx)(h.A, {
                ...tr,
                children: (0, i.jsxs)(tU, {
                    id: eC.Do,
                    "aria-labelledby": el ? eC.k1 : tF ? eV(tG) : void 0,
                    "aria-describedby": tF ? eH(tG) : void 0,
                    role: el ? "tabpanel" : void 0,
                    className: r()(eJ.iE, { [eJ.r6]: el, [eJ.T2]: null != eg, [eJ.cB]: e9 }),
                    children: [
                        el ? null : tH,
                        (0, i.jsx)("div", {
                            className: eJ.Fb,
                            onScroll: nj,
                            onMouseLeave: n_,
                            onMouseMove: nN,
                            children:
                                tg && null != eI
                                    ? (0, i.jsxs)(l.Fragment, {
                                          children: [
                                              el ? tH : null,
                                              (0, i.jsx)(ee.Ay, {
                                                  ref: eG,
                                                  channel: e1,
                                                  pickerIntention: o,
                                                  config: eI,
                                                  primaryType: "emoji",
                                                  setUpsellConfigs: e_,
                                                  analyticsLocation: tr,
                                                  closePopout: ei,
                                                  isBurstReaction: e9,
                                                  messageId: ed,
                                              }),
                                              a,
                                          ],
                                      })
                                    : t$,
                        }),
                        tg
                            ? null
                            : (0, i.jsx)(eT, {
                                  className: eJ.jv,
                                  emojiListRef: eO,
                                  sectionDescriptors: tN,
                                  intention: o,
                                  channel: e1,
                                  fallbackGuildId: e2,
                                  pinnedPacks: eQ,
                                  showOnlyUnicode: eh,
                                  onViewEmojiPacks: eL ? eD : void 0,
                                  onLeaveEmojiPacks: eM ? eW : void 0,
                                  isViewingEmojiPacks: eM,
                                  showEmojiPacksDiscovery: eZ,
                                  onDismissEmojiPacksDiscovery: eX,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(x.f5, { value: ta, children: tW });
    });
