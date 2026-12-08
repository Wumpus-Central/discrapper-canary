(n.d(t, { A: () => nG }), n(321073));
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(649852),
    o = n.n(a),
    c = n(333007),
    u = n(788413),
    d = n(855986),
    m = n(554146),
    f = n(305866),
    h = n(554375),
    g = n(820284),
    E = n(212245),
    I = n(964486),
    p = n(765548),
    A = n(775602),
    x = n(793574),
    y = n(149468),
    j = n(688810),
    N = n(263775),
    _ = n(379848),
    C = n(822123),
    S = n(141862),
    v = n(316884),
    b = n(370968),
    R = n(200589),
    O = n(624751),
    T = n(484333),
    L = n(178898),
    k = n(148361),
    P = n(121681),
    M = n(770335),
    w = n(490035),
    D = n(156880),
    U = n(429573),
    G = n(807300),
    F = n(598770),
    K = n(451731),
    J = n(850992),
    V = n(151271),
    H = n(60587),
    B = n(887695),
    $ = n(564068),
    W = n(450510),
    z = n(778705),
    X = n(964404),
    Z = n(253932),
    Y = n(808728),
    q = n(287809),
    Q = n(129230),
    ee = n(474090),
    et = n(126136),
    en = n(249929),
    ei = n(595631),
    el = n(773506),
    es = n(435558),
    er = n.n(es),
    ea = n(837381),
    eo = n(460905),
    ec = n(565645),
    eu = n(535622),
    ed = n(318845),
    em = n(531685),
    ef = n(400041),
    eh = n(950979),
    eg = n(866665),
    eE = n(939249),
    eI = n(403581),
    ep = n(329921),
    eA = n(49999),
    ex = n(792996),
    ey = n(997758),
    ej = n(468785),
    eN = n(352412);
function e_(e) {
    let { onClick: t, listItemId: n, isSelected: s = !1, showDiscoveryDot: a, onDismissDiscovery: o } = e,
        c = ex.intl.string(ey.default["3D0GLv"]),
        u = (0, ea.rm)(n);
    return (0, i.jsxs)(l.Fragment, {
        children: [
            (0, i.jsx)(eg.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, i.jsxs)("div", {
                    className: eN.HE,
                    children: [
                        (0, i.jsx)(eE.D, {
                            ...u,
                            "aria-label": a ? `${c}, ${ex.intl.string(ex.t.y2b7CA)}` : c,
                            "aria-current": s ? "true" : void 0,
                            className: r()(ej.Vs, ej._V, { [ej.z]: s }),
                            onClick: function () {
                                (a && o(eA.i.TAKE_ACTION), t());
                            },
                            children: (0, i.jsx)(eI.NitroWheelIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: "currentColor",
                                className: ej.Yl,
                            }),
                        }),
                        a ? (0, i.jsx)(ep.N, { className: eN.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: ej.me }),
        ],
    });
}
var eC = n(652215),
    eS = n(732139),
    ev = n(698279);
let eb = "expression-guild-",
    { itemIdForIndex: eR } = (0, ed.J)(eb),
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
        m = (0, ea.rm)(eR(n)),
        f = !d && t === n,
        h = !u && c,
        g = a.type === eS.s.GUILD ? a.guild : null,
        E = a.type === eS.s.PACK ? a.pack : null,
        I = a.type === eS.s.GUILD || a.type === eS.s.PACK ? null : a.id,
        p = r[n + 1],
        A = r[n - 1],
        x = null != E && null != A && A.type !== eS.s.PACK,
        y = null != E && p?.type !== eS.s.PACK,
        j = null != p && null != g && p.type !== eS.s.GUILD;
    return (0, i.jsxs)(l.Fragment, {
        children: [
            x ? (0, i.jsx)(eh.iQ, {}) : null,
            (0, i.jsxs)(eh.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case eS.s.GUILD:
                            return e.guild.name;
                        case eS.s.PACK:
                            return e.pack.name;
                        case eS.s.UNICODE:
                            return (0, C.Nu)(e.id);
                        default:
                            return e.name;
                    }
                })(a),
                isSelected: f,
                isGlyph: null != I,
                listItemProps: m,
                onClick: () => {
                    (null != g &&
                        Q.default.track(eC.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                            location: s?.location,
                            tab: ev.kx.EMOJI,
                            guild_id: g.id,
                        }),
                        o(n));
                },
                children: [
                    null != g
                        ? (0, i.jsx)(ef.A, {
                              guild: g,
                              isSelected: f,
                              shouldAnimate: h,
                              isLocked: a.type === eS.s.GUILD && a.isNitroLocked,
                          })
                        : null,
                    null != E
                        ? (0, i.jsx)(ec.A, {
                              alt: "",
                              animated: !u,
                              shouldAnimate: h,
                              className: eN.ty,
                              emojiId: E.representativeEmojiId,
                          })
                        : null,
                    null != I
                        ? (0, i.jsx)(eu.A, {
                              categoryId: I,
                              className: eh.FB.categoryIcon,
                              height: 20,
                              width: 20,
                              size: "custom",
                          })
                        : null,
                ],
            }),
            j || y ? (0, i.jsx)(eh.iQ, {}) : null,
        ],
    });
}
let eL = (e) => {
    let {
            className: t,
            emojiListRef: n,
            sectionDescriptors: s,
            intention: a,
            channel: o,
            fallbackGuildId: c,
            pinnedPacks: u,
            showOnlyUnicode: m = !1,
            onViewEmojiPacks: f,
            onLeaveEmojiPacks: h,
            isViewingEmojiPacks: g = !1,
            showEmojiPacksDiscovery: I,
            onDismissEmojiPacksDiscovery: p,
        } = e,
        x = J.Om.useStore((e) => e.activeCategoryIndex),
        y = (0, T.cr)({ sectionDescriptors: s, emojiListRef: n }),
        j = l.useCallback(
            (e) => {
                (h?.(), y(e));
            },
            [h, y],
        ),
        N = (0, E.p)(),
        _ = (0, C.ss)(a, o, { guildId: o?.guild_id ?? c }),
        S = l.useMemo(() => (0, R.t)(m ? (0, C.CQ)() : _, u), [_, u, m]),
        v = l.useRef(null),
        b = (0, d.bG)([em.A], () => em.A.isFocused()),
        O = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        L = l.useMemo(
            () =>
                er().memoize(
                    (e, t) => {
                        let n = S[t];
                        if (null != n)
                            return (0, i.jsx)(
                                eT,
                                {
                                    activeIndex: x,
                                    analyticsContext: N,
                                    categories: S,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: j,
                                    isWindowFocused: b,
                                    useReducedMotion: O,
                                    isViewingEmojiPacks: g,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [x, N, S, j, b, O, g],
        ),
        k = 65 * (null != f),
        P = l.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, i.jsx)(
                        e_,
                        { listItemId: eO, onClick: f, isSelected: g, showDiscoveryDot: I, onDismissDiscovery: p },
                        "view-emoji-packs",
                    );
                };
        }, [f, g, I, p]),
        M = l.useCallback(
            (e, t) => {
                let n = S[t],
                    i = S[t - 1],
                    l = S[t + 1];
                return n.type === eS.s.PACK
                    ? 52 + 13 * (Number(null != i && i.type !== eS.s.PACK) + Number(l?.type !== eS.s.PACK))
                    : n.type === eS.s.GUILD && null != l && l.type !== eS.s.GUILD
                      ? 65
                      : 52;
            },
            [S],
        ),
        {
            nonUnicodeCategoryCount: w,
            firstUnicodeCategoryOffsetTop: D,
            rowCountBySection: U,
        } = l.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                i = 0;
            S.forEach((l) => {
                l.type === eS.s.GUILD || l.type === eS.s.PACK
                    ? ((t += 1), (n += 1))
                    : l.type === eS.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let l = S.some((e) => e.type === eS.s.PACK) ? (S[0]?.type === eS.s.PACK ? 1 : 2) : 0,
                s = k + 52 * t + 13 + 13 * l;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: s, rowCountBySection: [e, n, i] };
        }, [S, k]),
        G = l.useCallback(() => v.current?.getSectionDescriptors()[2]?.offset.top ?? D, [D]),
        F = l.useCallback(
            (e) => {
                let t = S[e],
                    n = S[e + 1];
                return t?.type === eS.s.GUILD && null != n && n.type !== eS.s.GUILD;
            },
            [S],
        ),
        {
            railClassName: K,
            isShowingShortcut: V,
            updateScrollState: H,
            getScrollOffsetForIndex: B,
        } = (0, eh.gc)({
            categoryListRef: v,
            categoryCount: S.length,
            hasShortcut: w >= 7,
            getShortcutTop: G,
            hasSeparatorAt: F,
        }),
        $ = l.useCallback(
            (e) => {
                (h?.(), e(w), v.current?.scrollTo(G()));
            },
            [G, w, h],
        ),
        W = l.useMemo(
            () =>
                function (e, t) {
                    return (0, i.jsx)(l.Fragment, { children: t }, e);
                },
            [],
        );
    return (0, i.jsx)(ed.A, {
        categoryListRef: v,
        expressionsListRef: n,
        className: r()(t, K),
        store: J.Om,
        categories: S,
        listPadding: eh.yq,
        onScroll: H,
        renderCategoryListItem: L,
        renderSection: W,
        rowCount: S.length,
        categoryHeight: M,
        getScrollOffsetForIndex: B,
        rowCountBySection: U,
        navId: "emoji-picker-categories",
        itemIdPrefix: eb,
        renderListHeader: P,
        listHeaderHeight: k,
        children: (e) =>
            V
                ? (0, i.jsx)(eh.V$, { icon: eo.ReactionIcon, label: ex.intl.string(ex.t.dT0ctw), onClick: () => $(e) })
                : null,
    });
};
var ek = n(534514),
    eP = n(834730),
    eM = n(672594),
    ew = n(728655),
    eD = n(802455),
    eU = n(683063),
    eG = n(343032),
    eF = n(58736),
    eK = n(865703),
    eJ = n(54939),
    eV = n(48936);
let eH = (40 * eK.x.NORMAL) / 39;
function eB(e) {
    let { checked: t, hasNitro: n, onClick: s, buttonRef: a } = e,
        o = n ? [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [u, f] = (0, N.kn)(o),
        [h, g] = l.useState(!1),
        E = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        [I, p] = l.useState(null),
        [x, y] = l.useState(!1),
        j = l.useCallback(() => {
            (a.current?.classList.remove(eV.M5), p(null), y(!1));
        }, [a]),
        _ = l.useRef(null);
    l.useEffect(() => {
        let e = _.current;
        if (null == I || null == e) return;
        let t = new MutationObserver(() => {
            null != e.querySelector("svg g") && y(!0);
        });
        return (t.observe(e, { childList: !0, subtree: !0 }), () => t.disconnect());
    }, [I]);
    let C = l.useRef(void 0);
    (l.useEffect(() => () => clearTimeout(C.current), []),
        l.useEffect(() => {
            u === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP &&
                (f(eA.i.DISMISS), (C.current = setTimeout(() => g(!0), 200)));
        }, [u, f]));
    let S = h ? ex.intl.string(ex.t["Osi/uy"]) : t && n ? ex.intl.string(ex.t["5cRA/b"]) : ex.intl.string(ex.t.buV4av);
    return (0, i.jsx)(eU.u, {
        position: "top",
        title: h ? ex.intl.string(ex.t.ORK94p) : void 0,
        body: S,
        asset: (0, i.jsx)(eI.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: h,
        ariaHidden: !0,
        children: (0, i.jsxs)("div", {
            ref: a,
            className: r()(eV.iv, { [eV.M5]: null != I && x }),
            children: [
                null != I
                    ? (0, c.createPortal)(
                          (0, i.jsx)("div", {
                              ref: _,
                              className: eV.Nk,
                              style: { left: I.center.x, top: I.center.y },
                              "aria-hidden": !0,
                              children: (0, i.jsx)(
                                  eK.A,
                                  { className: "", effect: I.effect, emojiSize: eH, onComplete: j },
                                  I.effect.animationId,
                              ),
                          }),
                          document.body,
                      )
                    : null,
                (0, i.jsx)(eF.Ay.Icon, {
                    icon: eG.SuperReactionIcon,
                    role: "switch",
                    "aria-checked": t,
                    selected: t,
                    className: t ? eJ.w : void 0,
                    "aria-label": ex.intl.string(ex.t.buV4av),
                    tooltipDisabled: !0,
                    onClick: function () {
                        let e,
                            i =
                                t || !n || E
                                    ? null
                                    : (function (e) {
                                          let t = e?.querySelector("svg");
                                          if (null == t) return null;
                                          let n = t.style.color;
                                          t.style.color = "var(--icon-strong)";
                                          let i = getComputedStyle(t).color;
                                          t.style.color = n;
                                          let l = new XMLSerializer()
                                              .serializeToString(t)
                                              .replaceAll("currentColor", i);
                                          return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(l)}`;
                                      })(a.current),
                            l = a.current?.getBoundingClientRect();
                        (y(!1),
                            t && p(null),
                            null != i &&
                                null != l &&
                                p({
                                    effect: {
                                        channelId: "",
                                        emoji: {
                                            id: null,
                                            name: (e = `super-reaction-toggle-${Math.floor(16 * Math.random())}`),
                                            animated: !1,
                                        },
                                        animationId: e,
                                        url: i,
                                        color: "#b845c1",
                                    },
                                    center: { x: l.left + l.width / 2, y: l.top + l.height / 2 },
                                }),
                            s(),
                            g(!1));
                    },
                }),
            ],
        }),
    });
}
var e$ = n(307731),
    eW = n(876468);
function ez(e) {
    return `${e}-title`;
}
function eX(e) {
    return `${e}-subtitle`;
}
let eZ = function (e) {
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
        A = (0, en.vm)();
    return (0, i.jsxs)("div", {
        className: eW.wx,
        children: [
            null != n
                ? (0, i.jsxs)("div", {
                      className: eW.ev,
                      children: [
                          (0, i.jsx)(ek.D, { id: ez(l), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, i.jsx)(eP.E, {
                              id: eX(l),
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: n.subtitle,
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eW.U1,
                children: [
                    (0, i.jsx)(eM.A, {
                        emojiListRef: r,
                        gridNavigatorId: eS.lq,
                        onKeyDown: a,
                        ref: o,
                        autoFocus: !0,
                        defaultSearchPlaceholder: I ?? (0, C.wT)(s, c),
                        activeDescendant: p ? A : void 0,
                    }),
                    s === e$.EmojiIntention.REACTION
                        ? (0, i.jsx)(eB, { checked: c, hasNitro: u, onClick: d, buttonRef: m })
                        : null,
                    h ? (0, i.jsx)(ew.A, { options: { type: "emoji", showSortOptions: g } }) : null,
                    s !== e$.EmojiIntention.NO_CUSTOM_EMOJI && f
                        ? (0, i.jsx)(eD.A, { channel: t, closePopout: E })
                        : null,
                ],
            }),
        ],
    });
};
var eY = n(148960),
    eq = n(607399),
    eQ = n(393001),
    e0 = n(123292),
    e1 = n(646514),
    e2 = n(765178),
    e3 = n(331322),
    e5 = n(537652),
    e4 = n(962125),
    e8 = n(856459),
    e6 = n(240864),
    e9 = n(526292),
    e7 = n(89366),
    te = n(694080),
    tt = n(82498),
    tn = n(202639),
    ti = n(414872),
    tl = n(521440),
    ts = n(690521),
    tr = n(448645),
    ta = n(240248),
    to = n(814174),
    tc = n(546117),
    tu = n(37925),
    td = n(182694),
    tm = n(914374),
    tf = n(612324),
    th = n(462887),
    tg = n(559106),
    tE = n(304072),
    tI = n(736653),
    tp = n(189551),
    tA = n(594061),
    tx = n(771104),
    ty = n(425763),
    tj = n(442433),
    tN = n(7584),
    t_ = n(147421),
    tC = n(71393),
    tS = n(723702),
    tv = n(109365),
    tb = n(140735),
    tR = n(336615),
    tO = n(486020),
    tT = n(348601);
let tL = er().memoize(
        (e) =>
            `${e * e$.he.NonDiversityPerRow}px ${e * Math.ceil(tN.Ay.numNonDiversitySprites / e$.he.NonDiversityPerRow)}px`,
    ),
    tk = er().memoize(
        (e) => `${e * e$.he.DiversityPerRow}px ${e * Math.ceil(tN.Ay.numDiversitySprites / e$.he.DiversityPerRow)}px`,
    ),
    tP = new Set(),
    tM = new Set(),
    tw = new Set(),
    tD = l.memo(function (e) {
        let t,
            { emoji: s, size: r, surrogateCodePoint: a, allowAnimatedEmoji: o, "aria-label": c } = e,
            u = s.type === M.i.UNICODE && !0 === s.useSpriteSheet ? s : null,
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
                            : (tw.add(e),
                              tP.has(d) ||
                                  tM.has(d) ||
                                  (tM.add(d),
                                  !(async function (e) {
                                      let t = new Image();
                                      ((t.src = e),
                                          await Promise.allSettled([t.decode()]),
                                          tM.delete(e),
                                          tP.add(e),
                                          tw.forEach((e) => e()));
                                  })(d)),
                              () => {
                                  tw.delete(e);
                              }),
                    [d],
                )),
                l.useSyncExternalStore(t, () => null == d || tP.has(d)));
        if (null != u && null != d) {
            let e, t, n, l;
            return (0, i.jsx)("div", {
                className: tT.x,
                style:
                    ((e = u.index ?? 0),
                    (n = (-e % (t = u.hasDiversity ? e$.he.DiversityPerRow : e$.he.NonDiversityPerRow)) * r),
                    (l = -Math.floor(e / t) * r),
                    {
                        backgroundImage: `url('${d}')`,
                        backgroundPosition: `${n}px ${l}px`,
                        backgroundSize: u.hasDiversity ? tk(r) : tL(r),
                        height: r,
                        width: r,
                    }),
                [tR.J]: !m || void 0,
                children: (0, i.jsx)(tb.A, { children: c }),
            });
        }
        let f = null == s.id ? s.url : tO.Ay.getEmojiURL({ id: s.id, animated: o && s.animated, size: 48 });
        return null == f ? null : (0, i.jsx)(tR.A, { "aria-label": c, src: f, size: r, alt: (0, ts.N)(s) ?? "" }, f);
    });
var tU = n(196765),
    tG = n(683071),
    tF = n(817281),
    tK = n(627167),
    tJ = n(522174),
    tV = n(429107);
let tH = (0, tU.v)(() => ({ notice: null }));
function tB() {
    tH.setState({ notice: null });
}
function t$() {
    (tF.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: tK.h.DEFAULT }), tB());
}
function tW(e) {
    let { className: t } = e,
        n = tH((e) => e.notice),
        [s, a] = l.useState(n);
    (null != n && n !== s && a(n),
        l.useEffect(() => {
            if (null == n) return;
            let e = setTimeout(tB, 5e3);
            return () => clearTimeout(e);
        }, [n]),
        l.useEffect(() => tB, []));
    let o = null == n,
        c = s?.reason ?? "outside-favorites";
    return (0, i.jsx)("div", {
        className: r()(tV.l, t, { [tV.t]: o }),
        "aria-hidden": o,
        children: (0, i.jsx)(tG.w, {
            type: "info",
            role: "status",
            hidden: o,
            message: ex.intl.string("sort" === c ? tJ.default.zkXn2B : tJ.default.jRSNUe),
            action: "sort" === c ? { text: ex.intl.string(tJ.default["4w8hVb"]), onClick: t$ } : void 0,
            onDismiss: tB,
        }),
    });
}
var tz = n(126600),
    tX = n(840508),
    tZ = n(204581),
    tY = n(352944);
let tq = "EXPRESSION_PICKER_FAVORITE_EMOJI",
    tQ = "data-expression-reorder-row",
    t0 = "--custom-emoji-reorder-column-pitch",
    t1 = "--custom-emoji-reorder-row-pitch",
    t2 = `var(${t0}, 100%)`,
    t3 = `var(${t1}, 100%)`,
    t5 = (0, tU.v)(() => ({ drag: null }));
function t4() {
    null != t5.getState().drag && t5.setState({ drag: null });
}
function t8(e, t) {
    let { drag: n } = t5.getState(),
        i = Math.max(0, Math.min(e, t - 1));
    null != n && n.toIndex !== i && t5.setState({ drag: { ...n, toIndex: i } });
}
function t6(e) {
    let t = e.closest(`[${td.uQ}]`);
    return Array.from(t?.querySelectorAll(`[${tQ}]`) ?? []);
}
function t9(e, t) {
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
function t7(e, t) {
    let n = t[t5.getState().drag?.toIndex ?? -1];
    null != n && (0, h.Sx)(e.emoji, n);
}
var ne = n(814750),
    nt = n(510366),
    nn = n(310774);
function ni(e) {
    let {
            emoji: t,
            isFavorite: n,
            isLargeSize: l,
            isMediumSize: s,
            isInspected: a,
            isDisabled: o,
            showPulse: c,
            isReorderable: u = !1,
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
        y = (0, d.bG)([tC.A], () => (t.type === M.i.GUILD ? tC.A.getGuild(t.guildId) : void 0), [t]),
        j = (0, ts.N)(t);
    y?.name != null && (j = ex.intl.formatToPlainString(ex.t["nXv4/B"], { names: j, guildName: y.name }));
    let N = n ? ex.intl.formatToPlainString(ex.t["9FI9Z0"], { names: j }) : j,
        _ = o ? `${N}, ${ex.intl.string(tJ.default.q1D42l)}` : N,
        C = o && !p;
    return (0, i.jsx)(tg.vN, {
        children: (0, i.jsxs)("button", {
            ...x,
            className: r()(nn._X, nt._, {
                [nn.lG]: l,
                [nn.Lh]: s,
                [nn.Bx]: a,
                [nn.XC]: f,
                [nn.O2]: h,
                [nn.lT]: m,
                [ne.O]: C,
                [nn.TV]: c,
            }),
            "data-dnd-name": u ? j : void 0,
            "data-type": H.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: A,
            children: [
                (0, i.jsx)(tD, { "aria-label": _, emoji: t, size: g, surrogateCodePoint: E, allowAnimatedEmoji: I }),
                C ? (0, i.jsx)(tv.A, {}) : null,
            ],
        }),
    });
}
function nl(e) {
    let { ref: t, cellIndex: n, reorderRow: s, isDragging: r, ...a } = e,
        o = (function (e, t, n) {
            let { emojis: i, reorderableCount: s } = n,
                r = l.useRef(null),
                [, a, o] = (0, tz.i)(
                    () => ({
                        type: tq,
                        item: () => {
                            let n = r.current?.closest(`[${tQ}]`);
                            if (null != n) {
                                let e = t6(n);
                                !(function (e, t, n) {
                                    let i = t.closest(`[${td.uQ}]`);
                                    if (null == i) return;
                                    let l = e.indexOf(t),
                                        s = e[l + 1] ?? e[l - 1],
                                        r = null == s ? t.offsetHeight : Math.abs(s.offsetTop - t.offsetTop);
                                    (i.style.setProperty(t0, `${n}px`), i.style.setProperty(t1, `${r}px`));
                                })(e, n, t9(e, n).pitch);
                            }
                            return (t5.setState({ drag: { emoji: e, fromIndex: t, toIndex: t } }), { emoji: e });
                        },
                        end: t4,
                    }),
                    [e, t],
                );
            l.useEffect(() => {
                o((0, tY.n)());
            }, [o]);
            let [, c] = (0, tX.H)(
                () => ({
                    accept: tq,
                    canDrop: (t) => (0, ty.ny)() && t.emoji !== e,
                    hover: () => {
                        let { drag: e } = t5.getState();
                        null != e && (0, ty.ny)() && t8(t > e.fromIndex ? t - 1 : t, s);
                    },
                    drop: (e) => t7(e, i),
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
        c = (0, ty.VU)(),
        u = (0, tf.A)(o, t ?? null);
    return (0, i.jsx)(ni, { ...a, ref: u, isReorderable: !0, isDragging: r, isCarried: !0 === r && !c });
}
function ns(e) {
    let { reason: t, ...n } = e,
        [s, r] = l.useState(!1);
    return (
        l.useEffect(() => {
            if (!s) return;
            let e = setTimeout(() => r(!1), 400);
            return () => clearTimeout(e);
        }, [s]),
        (0, i.jsx)(ni, {
            ...n,
            isShaking: s,
            draggable: !0,
            onDragStart: (e) => {
                (e.preventDefault(), r(!0), tH.setState({ notice: { reason: t, shownAt: Date.now() } }));
            },
        })
    );
}
function nr(e) {
    let {
            descriptor: t,
            emojiItemKey: s,
            isInspected: a,
            rowIndex: o,
            channelGuildId: c,
            onInspect: u,
            onSelect: m,
            isScrolling: f,
            isUsingKeyboardNavigation: h,
            showEmojiFavoriteTooltip: g,
            surrogateCodePoint: E,
            getEmojiItemProps: I,
            isMediumSize: p,
            isLargeSize: x,
            pulseItemKey: y,
            allowAnimatedEmoji: j,
            setPulseItemKey: N,
            messageId: _,
            isBurstReaction: C,
            rowPosition: S,
            inNitroLockedSection: v,
            canReorderFavorites: b,
            reorderRow: R,
        } = e,
        [O, T] = l.useState(""),
        L = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        k = (0, d.bG)([P.Ay], () => P.Ay.getDisambiguatedEmojiContext(c), [c]),
        w = l.useRef(null),
        { emoji: D, size: U, isDisabled: G, columnIndex: F, category: K } = t,
        J = K === eS.s.FAVORITES,
        V = b && J && !G && null != R,
        H = V || G ? null : J ? "sort" : "outside-favorites",
        B = null == R ? -1 : R.firstCellIndex + F,
        $ = (function (e, t) {
            let n = t5((n) => {
                    var i, l;
                    return null == n.drag || t <= 0
                        ? null
                        : ((i = n.drag.fromIndex),
                          (l = n.drag.toIndex),
                          e === i ? l : i < l ? (e > i && e <= l ? e - 1 : e) : e >= l && e < i ? e + 1 : e);
                }),
                i = t5((t) => null != t.drag && t.drag.fromIndex === e),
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
                    let e = { transform: `translate(calc(${t2} * ${a}), calc(${t3} * ${o}))` };
                    return null == d
                        ? e
                        : {
                              ...e,
                              "--custom-emoji-reorder-wrap-from-x": `calc(${t2} * ${d.fromColumn})`,
                              "--custom-emoji-reorder-wrap-from-y": `calc(${t3} * ${d.fromRow})`,
                              "--custom-emoji-reorder-wrap-to-x": `calc(${t2} * ${a})`,
                              "--custom-emoji-reorder-wrap-to-y": `calc(${t3} * ${o})`,
                              "--custom-emoji-reorder-wrap-exit-x": `calc(${t2} * ${0.5 * d.exit})`,
                          };
                }, [a, o, d]);
            return { isDragging: i, isShifting: s, wrapRunId: d?.runId ?? null, style: m };
        })(B, R?.columnCount ?? 0),
        z = r()({
            [nn.D1]: $.isShifting,
            [nn.Z]: null != $.wrapRunId && $.wrapRunId % 2 == 1,
            [nn.ub]: null != $.wrapRunId && $.wrapRunId % 2 == 0,
        });
    function X() {
        f.current || h.current || u(t);
    }
    let { ref: Z, tabIndex: Y, onFocus: q, ...Q } = I(F, o) ?? {},
        ee = {
            ref: Z,
            emoji: D,
            isFavorite: k.isFavoriteEmojiWithoutFetchingLatest(D),
            isLargeSize: x,
            isMediumSize: p,
            isInspected: a,
            isDisabled: G,
            showPulse: y === s,
            allowAnimatedEmoji: j,
            onFocus: q ?? X,
            onMouseMove: X,
            onClick: (e) => {
                if (null != w.current && null != S && null != _ && !e.shiftKey && null != D.name && C && !L && j) {
                    let e = null == D.id ? tN.Ay.convertNameToSurrogate(D.name) : D.name,
                        t = w.current.getBoundingClientRect();
                    ((t.x = S.x + (F + 1) * U), T(`${F}:${o}`), (0, t_.h)(_, e, D.id, t));
                }
                !(function (e) {
                    if ((e.stopPropagation(), f.current || h.current)) return;
                    let n = e.altKey;
                    (n && !P.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(D) && N(s),
                        (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP),
                        m(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                })(e);
            },
            onContextMenu: function (e) {
                (0, tj.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(n.bind(n, 233503));
                    return (t) => (0, i.jsx)(e, { ...t, showFavoriteOnly: D.type === M.i.PACK });
                });
            },
            tabIndex: Y,
            columnIndex: F,
            rowIndex: o,
            size: U,
            surrogateCodePoint: E,
            inNitroLockedSection: v,
        },
        et =
            O !== `${F}:${o}`
                ? null != H
                    ? (0, i.jsx)(ns, { ...ee, reason: H })
                    : V && null != R
                      ? (0, i.jsx)(nl, { ...ee, cellIndex: B, reorderRow: R, isDragging: $.isDragging })
                      : (0, i.jsx)(ni, { ...ee })
                : null;
    return (0, l.createElement)(
        "li",
        { ...Q, key: s, ref: w, className: "" === z ? void 0 : z, style: $.style },
        g
            ? (0, i.jsx)(eg.m, {
                  text: ex.intl.formatToPlainString(ex.t.glqNsf, { key: (0, tS.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: et,
              })
            : et,
    );
}
let na = { emojis: [], reorderableCount: 0 },
    no = (e) => {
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
                reorderRow: N,
                handleScrollUpOnSectionCollapse: _,
            } = e,
            C = n(619508),
            S = n(404828),
            v = n(600003),
            b = n(318121),
            R = n(443336),
            O = n(258901),
            L = n(135974),
            k = n(8013),
            P = (0, tI.Ay)(),
            w = J.Om.getState(),
            [D, U] = l.useState(w.inspectedExpressionPosition),
            [G, K] = (0, tE.A)(null, 300),
            V = l.useRef(null),
            H = (function (e) {
                let { emojis: t, reorderableCount: n } = e,
                    i = l.useRef(null),
                    [, s] = (0, tX.H)(
                        () => ({
                            accept: tq,
                            canDrop: () => !(0, ty.ny)(),
                            hover: (e, t) => {
                                let l = t.getClientOffset(),
                                    s = i.current;
                                null != l &&
                                    null != s &&
                                    t8(
                                        (function (e, t, n) {
                                            let i = t6(e),
                                                l = (function (e, t, n) {
                                                    for (let t of e) {
                                                        let { top: e, bottom: i } = t.getBoundingClientRect();
                                                        if (n >= e && n < i) return t;
                                                    }
                                                    return t;
                                                })(i, e, n),
                                                s = Number(l.getAttribute(tQ)),
                                                { left: r } = l.getBoundingClientRect(),
                                                { start: a, cellWidth: o, pitch: c } = t9(i, l);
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
                            drop: (e) => t7(e, t),
                        }),
                        [t, n],
                    );
                return l.useCallback(
                    (e) => {
                        ((i.current = e), s(e));
                    },
                    [s],
                );
            })(N ?? na),
            B = (0, tf.A)(V, null == N ? null : H);
        (l.useEffect(
            () =>
                J.Om.subscribe(
                    (e) => e.inspectedExpressionPosition,
                    (e) => U(e),
                ),
            [],
        ),
            l.useEffect(() => {
                tA.bW.loadIfNecessary();
            }, []));
        let $ = s === eS.as.LARGE,
            W = s === eS.as.MEDIUM;
        function z(e, t) {
            return null != D.source && D.rowIndex === e && D.columnIndex === t;
        }
        function X(e) {
            let t = `${e.rowIndex}c${e.columnIndex}`;
            switch (e.type) {
                case T.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                    let { visibleRowIndex: n, columnIndex: s } = e,
                        c = z(n, s),
                        d = e.sectionCollapsedToThreeRows
                            ? c
                                ? (0, th.M)(P)
                                    ? O
                                    : k
                                : (0, th.M)(P)
                                  ? C
                                  : S
                            : c
                              ? (0, th.M)(P)
                                  ? R
                                  : L
                              : (0, th.M)(P)
                                ? v
                                : b,
                        g = ex.intl.string(e.sectionCollapsedToThreeRows ? ex.t.NZI2Zk : ex.t["/K2RDH"]);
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
                        function N() {
                            m.current || f.current || o(e);
                        }
                        return (0, l.createElement)(
                            "li",
                            { ...y, key: t },
                            (0, i.jsx)(tg.vN, {
                                children: (0, i.jsx)("button", {
                                    "aria-label": d,
                                    ref: p,
                                    className: r()(nn._X, {
                                        [nn.lG]: $,
                                        [nn.Lh]: W,
                                        [nn.Bx]: j && !g,
                                        [nn.TV]: G === t,
                                    }),
                                    onFocus: x ?? N,
                                    onMouseOver: N,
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
                            e.type !== T.bm.EXPAND_OR_COLLAPSE_EMOJIS ||
                                (t.stopPropagation(),
                                m.current ||
                                    f.current ||
                                    (a(e, { isFinalSelection: !0, toggleFavorite: !1 }),
                                    (0, tp.G)(e.guildId),
                                    e.sectionCollapsedToThreeRows || _(),
                                    Q.default.track(eC.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                        collapsed: e.sectionCollapsedToThreeRows,
                                        guild_id: e.guildId,
                                    })));
                        },
                        icon: (0, i.jsx)("img", { className: nn.Kk, src: d, alt: "" }),
                        ariaLabel: g,
                        shouldShowRoundHighlight: !0,
                    });
                }
                case T.bm.EMOJI: {
                    let { columnIndex: n, visibleRowIndex: l } = e,
                        s = z(l, n);
                    return (0, i.jsx)(
                        nr,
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
                            pulseItemKey: G,
                            setPulseItemKey: K,
                            showEmojiFavoriteTooltip: E,
                            messageId: A,
                            isBurstReaction: x,
                            rowPosition: V?.current?.getBoundingClientRect(),
                            inNitroLockedSection: y,
                            canReorderFavorites: j,
                            reorderRow: N,
                        },
                        t,
                    );
                }
            }
        }
        function Z(e) {
            return (0, i.jsx)("ul", {
                ...d(h),
                [tQ]: N?.firstCellIndex,
                className: r()(nn.ND, { [nn.HO]: $, [nn.X$]: W }),
                ref: B,
                children: e.map(X),
            });
        }
        if (p !== eS.s.TOP_GUILD_EMOJI) return Z(t);
        let Y = t.filter(
                (e) =>
                    e.subCategory === eS.tm.TOP_GUILD_EMOJI ||
                    (e.subCategory === eS.tm.NEWLY_ADDED_EMOJI &&
                        e.emoji.type === M.i.GUILD &&
                        !F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
            ),
            q = t.filter(
                (e) =>
                    e.subCategory === eS.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === M.i.GUILD &&
                    F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
            );
        return 0 === q.length
            ? Z(t)
            : (0, i.jsxs)("div", {
                  className: nn.Ng,
                  children: [
                      (0, i.jsx)("div", { className: r()(nn.V6, { [nn.$3]: 0 === Y.length }), children: Z(Y) }),
                      (0, i.jsxs)("div", {
                          className: nn.bc,
                          children: [
                              (0, i.jsx)("div", {
                                  className: r()(nn.eE, { [nn.eM]: 1 === q.length, [nn.Wk]: Y.length > 0 }),
                                  children: Z(q),
                              }),
                              (0, i.jsxs)("div", {
                                  className: r()(nn.lD, { [nn.EI]: $, [nn.qU]: W, [nn.Wk]: Y.length > 0 }),
                                  children: [
                                      (0, i.jsx)(tx.A, { foreground: nn.rI }),
                                      (0, i.jsx)(eP.E, {
                                          variant: "body-xs/semibold",
                                          color: "text-overlay-light",
                                          children: ex.intl.string(ex.t.y2b7CA),
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  ],
              });
    };
var nc = n(750506),
    nu = n(815807),
    nd = n(268463);
function nm() {
    let e,
        t,
        n,
        s,
        r,
        {
            emoji: a,
            getPointer: o,
            settlePointerOutside: c,
        } = ((e = (0, ty.VU)()),
        (t = t5((e) => e.drag?.emoji ?? null)),
        (n = (0, tZ.u)().getMonitor()),
        (s = l.useCallback(() => n.getClientOffset(), [n])),
        (r = l.useCallback(() => {
            let { drag: e } = t5.getState();
            null != e &&
                e.toIndex !== e.fromIndex &&
                0 === n.getTargetIds().length &&
                t5.setState({ drag: { ...e, toIndex: e.fromIndex } });
        }, [n])),
        l.useEffect(() => t4, []),
        { emoji: e ? null : t, getPointer: s, settlePointerOutside: r }),
        u = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        m = l.useRef(null),
        f = l.useMemo(() => {
            if (null == a) return null;
            let { id: e, name: t, animated: n } = (0, nu.jq)(a);
            return (0, ts.Ez)({ id: e, name: t, animated: n }, 96);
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
                    (u ||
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
    }, [a, o, c, u]),
    null == a || null == f || "" === f)
        ? null
        : (0, i.jsx)(nc.Ay, {
              children: (0, i.jsx)("div", {
                  ref: m,
                  className: nd.q,
                  style: { opacity: 0 },
                  "aria-hidden": !0,
                  children: (0, i.jsx)("img", { className: nd.Z, src: f, alt: "" }),
              }),
          });
}
var nf = n(682901),
    nh = n(650583),
    ng = n(524177),
    nE = n(703305),
    nI = n(315584);
let np = 0;
function nA() {
    0 !== np && (window.cancelAnimationFrame(np), (np = 0));
}
let nx = e8.D + (0, ta.xI)(e1.A.space.PX_10),
    ny = nx + 8,
    nj = l.memo(function (e) {
        let t,
            n,
            {
                diversitySurrogate: s,
                emojiGrid: a,
                emojiListRef: o,
                emojiSize: c,
                onEmojiSelect: u,
                onRemovePack: m,
                onViewEmojiPacks: f,
                showEmojiPacksDiscovery: h,
                onDismissEmojiPacksDiscovery: g,
                setUpsellConfigs: I,
                sectionDescriptors: p,
                rowCountBySection: A,
                collapsedSections: y,
                setCollapsedSections: N,
                getEmojiItemProps: _,
                getEmojiRowProps: S,
                rowCount: v,
                isUsingKeyboardNavigation: b,
                channelGuildId: R,
                messageId: O,
                isBurstReaction: L,
                canReorderFavorites: k,
            } = e,
            P = (0, w.H)("emoji_picker_list"),
            M = (0, V.RQ)((e) => e.searchQuery),
            D = "" !== M,
            U = h && null != f,
            G = 0;
        U && (G = D ? ny : nx);
        let F = l.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), g(e));
                },
                [o, g],
            ),
            K = l.useCallback(
                () =>
                    U && null != f
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(nI.cn, { [nI.tY]: D }),
                                  onKeyDown: (e) => {
                                      e.key !== nh.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(e8.A, { onViewEmojiPacks: f, onDismiss: F }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [U, D, f, F],
            ),
            $ = l.useRef(!1),
            z = J.Om.useStore((e) => e.activeCategoryIndex),
            X = Z.Sf.useSetting(),
            Y = (0, d.bG)([q.default], () => q.default.getCurrentUser()),
            et = (0, ee.ki)(Y),
            { location: en } = (0, E.p)(),
            { analyticsLocations: ei } = (0, j.Ay)(),
            [el, es] = l.useState(!1),
            {
                listPadding: ea,
                renderRow: eo,
                renderSection: ec,
                renderSectionHeader: ed,
                renderSectionFooter: em,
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
                        searchQuery: u,
                        sectionDescriptors: m,
                        setCollapsedSections: f,
                        getEmojiItemProps: h,
                        getEmojiRowProps: g,
                        isScrolling: I,
                        isUsingKeyboardNavigation: p,
                        allowAnimatedEmoji: A,
                        channelGuildId: x,
                        messageId: y,
                        isBurstReaction: j,
                        canReorderFavorites: N,
                        emojiListRef: _,
                        hasListHeader: S,
                    } = e,
                    v = (0, E.p)(),
                    b = l.useMemo(() => ("" !== n ? eQ.A.convert.toCodePoint(n) : ""), [n]),
                    R = l.useCallback(
                        (e) => {
                            let t = m[e],
                                n = m[e + 1];
                            return e >= m.length - 1 ? t.isNitroLocked : t.isNitroLocked && !n.isNitroLocked;
                        },
                        [m],
                    ),
                    O = l.useCallback(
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
                    } = (0, td.Ay)({ listRef: _, collapsedSections: t, setCollapsedSections: f }),
                    M = l.useCallback(
                        function (e) {
                            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                n = m.findIndex((t) => t.sectionId === e),
                                i = L(e, n);
                            null != t &&
                                Q.default.track(eC.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                    location: v.location,
                                    tab: ev.kx.EMOJI,
                                    collapsed: !i,
                                    guild_id: t.id,
                                });
                        },
                        [v, m, L],
                    ),
                    w = l.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === T.bm.EMOJI ? (0, ts.N)(e.emoji) : e.name;
                        (nA(),
                            (np = window.requestAnimationFrame(() => {
                                (J.Om.setInspectedExpressionPosition(t, n, H.t.MOUSE_EVENT),
                                    J.Om.setSearchPlaceholder(i),
                                    (np = 0));
                            })));
                    }, []),
                    D = (0, d.bG)([W.HP], () => W.HP.hasHotspot(W._2.FAVORITE_EMOJI_TOOLTIP), []),
                    U = l.useMemo(() => {
                        if (!N) return null;
                        let e = (e) => e[0]?.type === T.bm.EMOJI && e[0].category === eS.s.FAVORITES,
                            t = s.findIndex(e);
                        if (-1 === t) return null;
                        let n = s.filter(e),
                            i = Math.max(...s.map((e) => e.length)),
                            l = n.flatMap((e) => e.flatMap((e) => (e.type === T.bm.EMOJI ? [e] : [])));
                        return {
                            firstRowIndex: t,
                            columnCount: i,
                            emojis: l.map((e) => e.emoji),
                            reorderableCount: l.filter((e) => !e.isDisabled).length,
                        };
                    }, [N, s]),
                    G = l.useMemo(
                        () =>
                            er().memoize((e, t) => {
                                let n = s[e],
                                    l = m[t.sectionIndex],
                                    r =
                                        null != U && l.sectionId === eS.s.FAVORITES
                                            ? {
                                                  firstCellIndex: (e - U.firstRowIndex) * U.columnCount,
                                                  columnCount: U.columnCount,
                                                  emojis: U.emojis,
                                                  reorderableCount: U.reorderableCount,
                                              }
                                            : null;
                                return (0, i.jsx)(
                                    no,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: a,
                                        surrogateCodePoint: b,
                                        onInspect: w,
                                        onSelect: o,
                                        getEmojiItemProps: h,
                                        getEmojiRowProps: g,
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
                                            _.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [s, m, a, b, w, o, h, g, I, p, A, D, x, y, j, N, U, _],
                    );
                l.useEffect(() => () => G.cache?.clear?.(), [G]);
                let F = l.useMemo(
                        () =>
                            er().memoize((e) => {
                                let t = m[e];
                                if (null == t) return;
                                let { guild: n, pack: l, categoryId: s, type: a, sectionId: o } = t;
                                if (a === eS.s.SEARCH_RESULTS) return;
                                let u = (function (e) {
                                        let { type: t, guild: n, categoryId: l } = e;
                                        return t === eS.s.PACK
                                            ? (0, i.jsx)(eI.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === eS.s.GUILD
                                              ? null == n
                                                  ? null
                                                  : (0, i.jsx)(ef.A, {
                                                        guild: n,
                                                        size: 16,
                                                        shouldAnimate: !1,
                                                        className: ng.I4,
                                                    })
                                              : null == l
                                                ? null
                                                : (0, i.jsx)(eu.A, {
                                                      categoryId: l,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(t),
                                    d = l?.name ?? n?.name;
                                null != s && (d = (0, C.Nu)(s, n?.name));
                                let f = k(o),
                                    h =
                                        f && null != t.previewEmojis
                                            ? (0, i.jsx)(tm.A, { emojis: t.previewEmojis, totalCount: t.count })
                                            : null,
                                    g =
                                        a === eS.s.PACK
                                            ? (0, i.jsx)(e0.Q, {
                                                  text: ex.intl.string(ey.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${ex.intl.string(ey.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== nh.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    tc.A,
                                    {
                                        className: r()(ng.ln, nE.bV),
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
                    K = (0, e9.k0)(),
                    V = l.useCallback(
                        (e, n) => {
                            let l = m[e],
                                s = O(e),
                                a = R(e),
                                o = 0 === e ? l.isNitroLocked : O(e - 1),
                                c = l.type === eS.s.PACK && 0 === l.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    [td.uQ]: e,
                                    className: r()(nI.Wy, ng.uW, P(l.sectionId), {
                                        [nI.YD]: e === m.length - 1,
                                        [nI.jl]: t.has(l.sectionId) || c,
                                        [nE.ES]: l.isNitroLocked,
                                        [nE.yW]: o,
                                        [nE.Mk]: a,
                                        [nI.T5]: s || a,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, P, O, R],
                    ),
                    B = l.useCallback(
                        (e) =>
                            O(e)
                                ? K
                                    ? (0, i.jsx)(
                                          "div",
                                          { [td.zZ]: !0, children: (0, i.jsx)(ti.a, {}) },
                                          "nitro-start-divider",
                                      )
                                    : (0, i.jsx)(tu.p, {}, "nitro-start-divider")
                                : R(e)
                                  ? (0, i.jsx)(tu.v, {}, "nitro-end-divider")
                                  : null,
                        [O, R, K],
                    ),
                    $ = l.useCallback((e) => (O(e) ? 41 : 33 * !!R(e)), [O, R]);
                return {
                    listPadding: l.useMemo(() => ["" === u || S ? 0 : 8, 0, 72, 0], [u, S]),
                    renderRow: G,
                    renderSection: V,
                    renderSectionHeader: F,
                    renderSectionFooter: B,
                    sectionHeaderHeight: l.useCallback((e) => 40 * (m[e].type !== eS.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: $,
                };
            })({
                collapsedSections: y,
                diversitySurrogate: s,
                emojiGrid: a,
                emojiSize: c,
                onEmojiSelect: u,
                onRemovePack: m,
                searchQuery: M,
                sectionDescriptors: p,
                setCollapsedSections: N,
                getEmojiItemProps: _,
                getEmojiRowProps: S,
                isScrolling: $,
                isUsingKeyboardNavigation: b,
                allowAnimatedEmoji: X,
                channelGuildId: R,
                messageId: O,
                isBurstReaction: L,
                canReorderFavorites: k,
                emojiListRef: o,
                hasListHeader: U,
            }),
            eE = (0, B.Fk)({
                activeCategoryIndex: z,
                isScrolling: $,
                listRef: o,
                onActiveCategoryIndexChange: function (e) {
                    "" === M && J.Om.setActiveCategoryIndex(e);
                },
                scrollOffset: +!!P,
                searchQuery: M,
                disableForSearch: !1,
            });
        (0, B.FV)({ searchQuery: M, activeCategoryIndex: z, listRef: o });
        let ep = l.useCallback(
                (e) => {
                    (eE(e),
                        nN({
                            emojiListRef: o,
                            sectionDescriptors: p,
                            scrollTop: e,
                            searchQuery: M,
                            setShowUpsell: es,
                        }));
                },
                [eE, o, p, M, es],
            ),
            eA = p.length > 0;
        (l.useEffect(() => {
            el &&
                (Q.default.track(eC.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: nf.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, te.sq)(eC.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, tt.uq)(nf.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, el]),
            l.useEffect(() => {
                "" !== M && es(!1);
            }, [M]));
        let ej = l.useRef(null);
        l.useEffect(
            () => (
                clearTimeout(ej.current),
                (ej.current = setTimeout(() => {
                    (eA
                        ? e2.O.announce(ex.intl.string(ex.t.uZ4F2O), "polite")
                        : e2.O.announce(ex.intl.string(ex.t.IxxiKF), "assertive"),
                        (ej.current = null));
                }, 200)),
                () => {
                    clearTimeout(ej.current);
                }
            ),
            [eA, M],
        );
        let eN = (0, i.jsx)(eP.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: ex.intl.string(ex.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: nI.AD,
            children: [
                eA
                    ? (0, i.jsx)(e4.A, {
                          role: "none presentation",
                          className: nI.p_,
                          listPadding: ea,
                          renderListHeader: U ? K : void 0,
                          listHeaderHeight: U ? G : void 0,
                          onScroll: ep,
                          renderRow: eo,
                          renderSection: ec,
                          renderSectionHeader: ed,
                          renderSectionFooter: em,
                          rowCount: v,
                          rowCountBySection: A,
                          rowHeight: c + 8 + 2,
                          sectionHeaderHeight: eh,
                          sectionFooterHeight: eg,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : U
                      ? (0, i.jsxs)(e3.B, {
                            className: nI.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [K(), (0, i.jsx)(e5.A, { message: eN, className: nI.XE })],
                        })
                      : (0, i.jsx)(e5.A, { message: eN, className: nI.BZ }),
                k ? (0, i.jsx)(nm, {}) : null,
                et || eq.Fr
                    ? null
                    : (0, i.jsx)(to.A, {
                          children: (0, i.jsx)(tn.d, {
                              className: nE.Kv,
                              showUpsell: el,
                              text:
                                  ((t = (0, tr.Dd)(nf.PremiumTypes.TIER_2)),
                                  ex.intl.format(ex.t.gMVjeS, {
                                      nitroTierName: t,
                                      onClick: () => {
                                          I({ type: T.a2.PREMIUM, emojiDescriptor: void 0 });
                                      },
                                  })),
                              button: ((n = (0, e7.qD)()), (0, tr.LE)(n, nf.pe.TIER_2) ?? ex.intl.string(ex.t.BmJkbd)),
                              buttonAnalyticsObject: { section: eC.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, i.jsx)(tl.l, {
                                  size: "sm",
                                  className: nE.ij,
                                  location: x.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                              }),
                          }),
                      }),
            ],
        });
    }),
    nN = er().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: l, setShowUpsell: s } = e;
            s(
                (0, e6.s)({ listRef: t, searchQuery: l, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var n_ = n(580055);
let nC = eS.as.MEDIUM,
    nS = new Set([eS.s.GUILD, eS.s.PACK, eS.s.UNICODE, eS.s.FAVORITES, eS.s.RECENT]);
function nv(e) {
    return e.stopPropagation();
}
function nb() {
    (nA(), (0, et.Uf)(J.Om));
}
function nR(e) {
    (0, et.J2)(e) && nb();
}
function nO(e, t) {
    J.Om.setInspectedExpressionPosition(e, t, H.t.GRID_NAVIGATOR_EVENT);
}
let nT = [
        { name: "--custom-burst-pulse-travel", syntax: "<angle>", inherits: !0, initialValue: "0deg" },
        { name: "--custom-burst-pulse-spread", syntax: "<angle>", inherits: !0, initialValue: "16deg" },
        { name: "--custom-burst-pulse-depth", syntax: "<length>", inherits: !0, initialValue: "16px" },
        { name: "--custom-burst-pulse-color", syntax: "<color>", inherits: !0, initialValue: "#b88cf5" },
    ],
    nL = !1;
function nk(e) {
    let { panelRef: t, className: n } = e,
        s = l.useRef(null),
        [a, o] = l.useState(null);
    return (
        l.useLayoutEffect(() => {
            let e = t.current,
                n = s.current?.parentElement;
            if (null == e || null == n) return;
            function i() {
                if (null == e || null == n) return;
                let t = e.getBoundingClientRect(),
                    i = n.getBoundingClientRect();
                o({ inset: "auto", top: t.top - i.top, left: t.left - i.left, width: t.width, height: t.height });
            }
            i();
            let l = new ResizeObserver(i);
            return (l.observe(e), l.observe(n), () => l.disconnect());
        }, [t]),
        (0, i.jsx)("div", {
            ref: s,
            className: r()(eW.TI, n),
            style: a ?? void 0,
            "aria-hidden": !0,
            children: (0, i.jsx)("div", { className: eW.Pt }),
        })
    );
}
let nP = o()(C.bo, 200),
    nM = o()(C.Wi, 200),
    nw = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nD = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nU = [],
    nG = l.memo(function (e) {
        let t,
            n,
            s,
            a,
            {
                pickerIntention: o,
                channel: et,
                closePopout: es,
                hasTabWrapper: er = !1,
                onSelectEmoji: ea,
                containerWidth: eo,
                guildId: ec,
                onNavigateAway: eu,
                persistSearch: ed,
                analyticsOverride: em = nw,
                messageId: ef,
                showAddEmojiButton: eh,
                showOptionsButton: eg,
                showOnlyUnicode: eE = !1,
                headerLead: eI,
                ref: ep,
                combinedSearch: ex,
                defaultSearchPlaceholder: ey,
                isViewingEmojiPacks: ej,
                onViewEmojiPacksChange: eN,
            } = e,
            [e_, ev] = l.useState(null),
            eb = l.useRef(""),
            eR = (0, V.RQ)((e) => e.searchQuery),
            eO = l.useRef(null),
            eT = l.useRef(null),
            ek = l.useRef(null),
            eP = (0, w.H)("emoji_picker") && !eE && (0, R.z)(o);
        l.useEffect(() => {
            eP && (0, D.Fp)();
        }, [eP]);
        let [eM, ew] = l.useState(!1),
            eD = eP && (ej ?? eM),
            eU = eN ?? ew,
            eG = l.useCallback(() => {
                ((0, V.Ri)(""), eU(!0));
            }, [eU]),
            eF = l.useRef(null),
            eK = l.useRef(null),
            eJ =
                ((t = l.useRef(!1)),
                (n = l.useCallback(() => {
                    t.current = eF.current?.contains(document.activeElement) === !0;
                }, [eF])),
                (s = l.useRef(eD)),
                l.useEffect(() => {
                    (s.current && !eD && t.current && ek.current?.focus(), (t.current = !1), (s.current = eD));
                }, [eD, ek]),
                n),
            eV = l.useCallback(() => {
                (eJ(), eU(!1));
            }, [eJ, eU]),
            [eH, eB] = (0, N.kn)(eP && !eD ? nD : nU),
            eq = eH === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eQ = l.useCallback(
                (e) => {
                    (e === eA.i.USER_DISMISS && ek.current?.focus(), eB(e));
                },
                [eB],
            ),
            e0 = l.useCallback((e) => {
                (ek.current?.focus(), (0, D.M5)(e));
            }, []),
            e1 = (0, G.A)(eP),
            e2 = (0, d.bG)([Y.A], () => (null == et && null != ec ? Y.A.getDefaultChannel(ec) : null), [et, ec]),
            e3 = et ?? e2,
            e5 = e3?.getGuildId() ?? ec ?? null,
            [e4, e8] = l.useState(!1),
            e6 = l.useRef(null),
            e9 = q.default.getCurrentUser(),
            e7 = (0, ee.ki)(e9),
            te = e4 && e7,
            tt = te && null != ef ? ef : null,
            tn = (function (e) {
                let t = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
                    [n, i] = l.useState(e),
                    [s, r] = l.useState(null);
                return (
                    n !== e && (i(e), r(e || t ? null : (s ?? 0) + 1)),
                    l.useEffect(() => {
                        if (null == s) return;
                        let e = setTimeout(() => r(null), 300);
                        return () => clearTimeout(e);
                    }, [s]),
                    null != s
                );
            })(te),
            ti = te || tn;
        ti &&
            (function () {
                if (!nL && "u" > typeof CSS && null != CSS.registerProperty)
                    for (let e of ((nL = !0), nT))
                        try {
                            CSS.registerProperty(e);
                        } catch {
                            continue;
                        }
            })();
        let tl = l.useRef(null),
            [ts, tr] = l.useState(null);
        l.useEffect(() => {
            if (!ti) return;
            let e = tl.current?.parentElement;
            if (null != e)
                return (
                    t(),
                    e.addEventListener("scroll", t, { capture: !0, passive: !0 }),
                    () => e.removeEventListener("scroll", t, { capture: !0 })
                );
            function t() {
                let e = eT.current?.getScrollerNode();
                if (null == e) return void tr(null);
                let t = e.getBoundingClientRect().top,
                    n = e.scrollTop > 0 ? e.querySelectorAll(`.${CSS.escape(ng.ln)}`) : [],
                    i = null;
                for (let e of n) {
                    let n = e.getBoundingClientRect();
                    n.top <= t + 1 && n.bottom > t && (i = e);
                }
                tr(i);
            }
        }, [ti]);
        let { location: ta } = (0, E.p)(),
            { page: to, section: tc, object: tu, openPopoutType: td, popoutLocation: tm } = em,
            tf = l.useMemo(() => ({ ...ta, section: tc ?? eC.JJy.EMOJI_PICKER_POPOUT }), [ta, tc]),
            { analyticsLocations: th } = (0, j.Ay)(x.A.EMOJI_PICKER),
            tg = (0, n_.M)(o, e5, eE),
            tE = (0, d.bG)([X.Ay], () => X.Ay.emojiPickerSortOrder),
            tI = tg ? tE : tK.h.DEFAULT,
            tp = (0, d.bG)([P.Ay], () =>
                (0, el.P5)(tI)
                    ? o === e$.EmojiIntention.REACTION
                        ? P.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : P.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : el.Bi,
            ),
            tA = l.useCallback((e, t) => (nS.has(t.type) ? (0, n_.A)(e, tI, tp) : e), [tI, tp]),
            { diversitySurrogate: tx } = (0, d.cf)([P.Ay], () => ({ diversitySurrogate: P.Ay.diversitySurrogate })),
            ty = null != ex,
            tj = ty && "" !== eR,
            tN = (0, C.sL)(ty ? "" : eR, e3, o, eE),
            t_ = l.useCallback(() => ek.current?.focus(), [ek]);
        (0, ei.A)(tj, t_);
        let tC = null == tN ? 0 : tN.locked.length + tN.unlocked.length,
            tS = Z.iM.useSetting(),
            tv = l.useMemo(() => new Set(tS), [tS]),
            tb = l.useCallback((e) => {
                Z.iM.updateSetting(Array.from(e));
            }, []),
            tR = (0, B.oV)({
                gridWrapperRef: eO,
                containerWidth: eo,
                showingEmptyState: tj,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: tO,
                sectionDescriptors: tT,
                emojiGrid: tL,
                columnCounts: tk,
            } = (0, T.wu)({
                gridWidth: tR,
                fallbackGuildId: e5,
                channel: e3,
                pickerIntention: o,
                emojiSearchResults: tN,
                collapsedSections: tv,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: nC,
                pinnedPacks: e1,
                showOnlyUnicode: eE,
                sortSectionEmojis: tI === tK.h.DEFAULT ? void 0 : tA,
            }),
            { newlyAddedEmojis: tP } = (0, v.A)(e5, o);
        (0, S.y)({ intention: o, isBurstReaction: e4, analyticsObject: tu });
        let tM = l.useCallback(() => {
            let e = tP.length > 0 ? tP[0].id : null;
            ((0, K.uV)(e5, e), (0, S.A)({ intention: o, isBurstReaction: e4, analyticsObject: tu }));
        }, [tP, e5, o, e4, tu]);
        l.useImperativeHandle(ep, () => ({ onPickerOpen: tM }), [tM]);
        let tw = l.useCallback(() => {
                (es(),
                    eu?.(),
                    (0, z.A)({
                        subscriptionTier: nf.pe.TIER_2,
                        analyticsLocations: [...th, x.A.EMOJI_PACKS],
                        analyticsObject: { ...tf, object: eC.ZSU.EMOJI },
                    }));
            }, [tf, th, es, eu]),
            tD = (0, T.Mq)({
                pickerIntention: o,
                selectedChannel: e3,
                fallbackGuildId: e5,
                closePopout: es,
                onSelectEmoji: ea,
                setUpsellConfigs: (e) => {
                    e?.type === T.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === M.i.PACK ? tw() : ev(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eR
                        ? (0, C.Wf)({
                              emoji: e.emoji,
                              location: { ...tf, object: eC.ZSU.EMOJI },
                              searchQuery: eR,
                              isLocked: null != t,
                              intention: o,
                              messageId: ef,
                          })
                        : (0, C._7)({
                              emoji: e.emoji,
                              location: { ...tf, object: tu ?? eC.ZSU.EMOJI, ...(null != to && { page: to }) },
                              pickerIntention: o,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === eS.tm.NEWLY_ADDED_EMOJI && F.A.isNewerThanLastSeen(e5, e.emoji.id),
                              isBurstReaction: e4,
                              messageId: ef,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, C.C5)({ emoji: e.emoji, location: { ...tf, object: eC.ZSU.EMOJI } });
                },
            }),
            tU = l.useCallback(() => {
                (es(), eu?.());
            }, [es, eu]),
            {
                getItemProps: tG,
                getRowProps: tF,
                gridContainerProps: tJ,
                handleGridContainerKeyDown: tV,
                isUsingKeyboardNavigation: tH,
            } = (function (e) {
                let {
                        analyticsLocation: t,
                        pickerIntention: n,
                        columnCounts: i,
                        onSelectEmoji: s,
                        onSelectPackEmoji: r,
                        emojiGrid: a,
                        emojiList: o,
                        channelGuildId: c,
                        isBurstReaction: m,
                    } = e,
                    f = (0, d.bG)([P.Ay], () => P.Ay.getDisambiguatedEmojiContext(c), [c]),
                    g = l.useCallback(
                        (e, i) => {
                            if (e.type === T.bm.EMOJI) {
                                if (e.emoji.type === M.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (f.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, h.Sw)(e.emoji)
                                        : ((0, C.C5)({ emoji: e.emoji, location: { ...t, object: eC.ZSU.EMOJI } }),
                                          (0, h.V4)(e.emoji)));
                                let l = {
                                    page: null != c ? eC.liQ.GUILD_CHANNEL : eC.liQ.DM_CHANNEL,
                                    section: eC.JJy.EMOJI_PICKER_POPOUT,
                                    object: eC.ZSU.EMOJI,
                                };
                                (m &&
                                    (l = {
                                        page: null != c ? eC.liQ.GUILD_CHANNEL : eC.liQ.DM_CHANNEL,
                                        section: eC.JJy.EMOJI_PICKER_POPOUT,
                                        object: eC.ZSU.EMOJI,
                                    }),
                                    (0, C._7)({
                                        emoji: e.emoji,
                                        location: l,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === eS.tm.NEWLY_ADDED_EMOJI &&
                                            F.A.isNewerThanLastSeen(c, e.emoji.id),
                                    }),
                                    s({ emoji: e.emoji, willClose: !i.shiftKey, isBurst: m }));
                            }
                        },
                        [s, r, c, n, f, t, m],
                    ),
                    {
                        gridDispatch: E,
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: y,
                    } = (0, B.Ff)({
                        columnCounts: i,
                        gridNavigatorId: eS.lq,
                        itemGrid: a,
                        itemList: o,
                        onGridNavigatorItemSelect: g,
                        onGridNavigatorPositionChange: nO,
                    });
                return (
                    l.useEffect(
                        () =>
                            J.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: i } = e;
                                    i !== H.t.GRID_NAVIGATOR_EVENT && E({ type: u.n.SET_FOCUSED_POSITION, x: t, y: n });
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
                analyticsLocation: tf,
                columnCounts: tk,
                onSelectEmoji: ea,
                onSelectPackEmoji: tD,
                emojiGrid: tL,
                emojiList: eT,
                channelGuildId: e5,
                isBurstReaction: te,
            });
        (((e, t) => {
            let [n, i] = l.useState(null);
            (l.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                l.useEffect(() => {
                    i(J.Om.getState().activeCategoryIndex);
                }, [e]));
        })(eo, eT),
            l.useLayoutEffect(() => {
                ek.current?.focus();
            }, [eo, ek]),
            l.useEffect(() => {
                eD && "" !== eR && eU(!1);
            }, [eD, eR, eU]),
            l.useEffect(() => {
                ed || (0, V.Ri)("");
            }, [ed]),
            l.useEffect(
                () => (
                    Q.default.track(eC.HAw.OPEN_POPOUT, {
                        type: td ?? "Emoji Picker",
                        guild_id: e5,
                        location: tm,
                        ...(0, y.dI)(e3),
                    }),
                    () => {
                        (nP.cancel(), nM.cancel());
                    }
                ),
                [td, e5, tm, e3],
            ),
            (0, I.Ay)(() => ((0, C.V$)({ intention: o, location: tf }), (eb.current = eR), J.Om.resetStoreState)),
            l.useEffect(() => () => (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = J.Om.getState().inspectedExpressionPosition;
                tL[t]?.[e] == null && 0 !== e && J.Om.setInspectedExpressionPosition(0, 0);
            }, [tL]),
            l.useEffect(() => {
                if (("" === eb.current && "" !== eR && (0, C.EG)(tf, o), "" !== eR && eb.current !== eR && !ty)) {
                    let e = J.Om.getAnalyticsId();
                    0 === tC
                        ? nP({ location: tf, searchQuery: eR, intention: o, loadId: e })
                        : nM({
                              totalResults: tC,
                              numEmojiLocked: tN?.locked.length ?? 0,
                              location: tf,
                              searchQuery: eR,
                              intention: o,
                              loadId: e,
                          });
                }
                eb.current = eR;
            }, [eR, tf, tC, tN, o, ty]));
        let tB = er ? "div" : f.l,
            t$ = l.useId(),
            tz = null != eI && !er;
        function tX(e, t) {
            tD(e, { ...t, isBurst: te });
        }
        e_?.type === T.a2.PREMIUM
            ? (a = (0, i.jsx)(k.default, {
                  onUpsellClicked: tU,
                  emojiDescriptor: e_.emojiDescriptor,
                  pickerIntention: o,
                  analyticsLocation: tf,
                  onClose: () => ev(null),
                  channel: e3,
              }))
            : e_?.type === T.a2.ROLE_SUBSCRIPTION &&
              (a = (0, i.jsx)($.A, { onClose: () => ev(null), guildId: e_.guildId, emojiId: e_.emojiId }));
        let tZ = (0, p.A)((e, t, n) => {
                tX(
                    {
                        type: T.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: nC,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eS.s.PACK,
                        subCategory: eS.tm.NONE,
                    },
                    n,
                );
            }),
            tY = (0, i.jsx)(eZ, {
                channel: e3,
                headerLead: eI,
                headerLeadId: t$,
                pickerIntention: o,
                emojiListRef: eT,
                onKeyDown: (e) => {
                    tj ? eK.current?.handleKeyDown(e) : eD || tV?.(e);
                },
                searchBarRef: ek,
                isBurstReaction: e4,
                hasNitro: e7,
                onBurstReactionToggle: function () {
                    (e8(!e4), ek.current?.focus());
                },
                burstToggleRef: e6,
                showAddEmojiButton: eh,
                showOptionsButton: eg,
                showSortOptions: tg,
                closePopout: es,
                defaultSearchPlaceholder: ey,
                isShowingSearchResults: tj,
            }),
            tq = [];
        P.Ay.hasFavoriteEmojis(e5) || tq.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tQ = (0, i.jsxs)(l.Fragment, {
                children: [
                    er ? tY : null,
                    (0, i.jsxs)("div", {
                        className: eW.uK,
                        ref: eO,
                        children: [
                            ti ? (0, i.jsx)(nk, { panelRef: tl }) : null,
                            (0, i.jsxs)("div", {
                                inert: eD,
                                children: [
                                    (0, i.jsx)(L.A, { channel: e3, closePopout: es }),
                                    (0, i.jsx)(_.Ay, {
                                        contentTypes: tq,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, i.jsx)(O.A, { markAsDismissed: () => n(eA.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, i.jsxs)("div", {
                                className: eW.Iy,
                                id: eS.lq,
                                ...tJ,
                                inert: eD,
                                children: [
                                    ti && ts?.isConnected === !0
                                        ? (0, c.createPortal)(
                                              (0, i.jsx)("div", {
                                                  className: eW.Uq,
                                                  "aria-hidden": !0,
                                                  children: (0, i.jsx)(nk, { panelRef: tl, className: eW.A5 }),
                                              }),
                                              ts,
                                          )
                                        : null,
                                    null != tR
                                        ? (0, i.jsx)(nj, {
                                              collapsedSections: tv,
                                              diversitySurrogate: tx,
                                              emojiGrid: tL,
                                              emojiListRef: eT,
                                              emojiSize: nC,
                                              getEmojiItemProps: tG,
                                              getEmojiRowProps: tF,
                                              gridWidth: tR,
                                              isUsingKeyboardNavigation: tH,
                                              onEmojiSelect: tX,
                                              onRemovePack: e0,
                                              onViewEmojiPacks: eP ? eG : void 0,
                                              showEmojiPacksDiscovery: eq,
                                              onDismissEmojiPacksDiscovery: eQ,
                                              setUpsellConfigs: ev,
                                              rowCount: tL.length,
                                              rowCountBySection: tO,
                                              sectionDescriptors: tT,
                                              setCollapsedSections: tb,
                                              channelGuildId: e5,
                                              messageId: ef,
                                              isBurstReaction: te,
                                              canReorderFavorites: tI === tK.h.DEFAULT,
                                          })
                                        : null,
                                ],
                            }),
                            eD ? null : (0, i.jsx)(tW, { className: eW.GU }),
                            eD
                                ? (0, i.jsx)("div", {
                                      className: eW.JZ,
                                      ref: eF,
                                      children: (0, i.jsx)(U.A, { onSelectEmoji: tZ, listClassName: eW.N }),
                                  })
                                : null,
                        ],
                    }),
                    eD
                        ? null
                        : (0, i.jsx)(eY.Yz, {
                              emojiGrid: tL,
                              className: eW.qV,
                              guildId: e5,
                              pickerIntention: o,
                              channel: e3,
                              burstPreviewMessageId: tt,
                          }),
                    eD ? null : a,
                    o === e$.EmojiIntention.REACTION
                        ? (0, i.jsx)(b.A, { targetElementRef: e6, shouldShow: e4 && !e7, onDismiss: () => e8(!1) })
                        : null,
                ],
            }),
            t0 = (0, i.jsx)(g.A, {
                ...tf,
                children: (0, i.jsxs)(tB, {
                    id: eS.Do,
                    "aria-labelledby": er ? eS.k1 : tz ? ez(t$) : void 0,
                    "aria-describedby": tz ? eX(t$) : void 0,
                    role: er ? "tabpanel" : void 0,
                    className: r()(eW.iE, { [eW.r6]: er, [eW.T2]: null != eI, [eW.cB]: ti, [eW.dp]: tn }),
                    children: [
                        ti
                            ? (0, i.jsx)("div", {
                                  ref: tl,
                                  className: eW.TI,
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)("div", { className: eW.Pt }),
                              })
                            : null,
                        ti
                            ? (0, i.jsxs)("div", {
                                  className: eW.Wu,
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsxs)("div", {
                                          className: eW.Zl,
                                          children: [
                                              (0, i.jsx)("div", { className: eW.oS }),
                                              (0, i.jsx)("div", { className: eW.Jt }),
                                          ],
                                      }),
                                      (0, i.jsxs)("div", {
                                          className: eW.WL,
                                          children: [
                                              (0, i.jsx)("div", { className: eW.OJ }),
                                              (0, i.jsx)("div", { className: r()(eW.OJ, eW.GR) }),
                                          ],
                                      }),
                                  ],
                              })
                            : null,
                        er ? null : tY,
                        (0, i.jsx)("div", {
                            className: eW.Fb,
                            onScroll: nv,
                            onMouseLeave: nb,
                            onMouseMove: nR,
                            children:
                                tj && null != ex
                                    ? (0, i.jsxs)(l.Fragment, {
                                          children: [
                                              er ? tY : null,
                                              (0, i.jsx)(en.Ay, {
                                                  ref: eK,
                                                  channel: e3,
                                                  pickerIntention: o,
                                                  config: ex,
                                                  primaryType: "emoji",
                                                  setUpsellConfigs: ev,
                                                  analyticsLocation: tf,
                                                  closePopout: es,
                                                  isBurstReaction: te,
                                                  messageId: ef,
                                              }),
                                              a,
                                          ],
                                      })
                                    : tQ,
                        }),
                        tj
                            ? null
                            : (0, i.jsx)(eL, {
                                  className: eW.jv,
                                  emojiListRef: eT,
                                  sectionDescriptors: tT,
                                  intention: o,
                                  channel: e3,
                                  fallbackGuildId: e5,
                                  pinnedPacks: e1,
                                  showOnlyUnicode: eE,
                                  onViewEmojiPacks: eP ? eG : void 0,
                                  onLeaveEmojiPacks: eD ? eV : void 0,
                                  isViewingEmojiPacks: eD,
                                  showEmojiPacksDiscovery: eq,
                                  onDismissEmojiPacksDiscovery: eB,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(j.f5, { value: th, children: t0 });
    });
