(n.d(t, { A: () => nJ }), n(321073));
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(649852),
    a = n.n(o),
    c = n(333007),
    u = n(788413),
    d = n(855986),
    m = n(554146),
    f = n(305866),
    h = n(554375),
    g = n(820284),
    E = n(212245),
    p = n(964486),
    I = n(765548),
    A = n(775602),
    y = n(793574),
    x = n(149468),
    _ = n(688810),
    j = n(263775),
    N = n(379848),
    C = n(822123),
    S = n(141862),
    v = n(316884),
    b = n(370968),
    R = n(200589),
    O = n(624751),
    T = n(484333),
    k = n(178898),
    L = n(148361),
    P = n(121681),
    w = n(770335),
    M = n(490035),
    D = n(156880),
    U = n(429573),
    G = n(807300),
    F = n(598770),
    K = n(451731),
    J = n(850992),
    V = n(151271),
    H = n(60587),
    $ = n(887695),
    B = n(564068),
    W = n(450510),
    z = n(778705),
    X = n(964404),
    Z = n(253932),
    q = n(808728),
    Y = n(287809),
    Q = n(129230),
    ee = n(474090),
    et = n(126136),
    en = n(201087),
    ei = n(595631),
    el = n(773506),
    es = n(435558),
    er = n.n(es),
    eo = n(837381),
    ea = n(460905),
    ec = n(565645),
    eu = n(535622),
    ed = n(318845),
    em = n(531685),
    ef = n(400041),
    eh = n(950979),
    eg = n(360627),
    eE = n(866665),
    ep = n(939249),
    eI = n(403581),
    eA = n(329921),
    ey = n(713517),
    ex = n(941971),
    e_ = n(49999),
    ej = n(792996),
    eN = n(997758),
    eC = n(468785),
    eS = n(352412);
function ev(e) {
    let { onClick: t, listItemId: n, isSelected: s = !1, showDiscoveryDot: o, onDismissDiscovery: a } = e,
        c = ej.intl.string(eN.default["3D0GLv"]),
        u = (0, eo.rm)(n),
        d = l.useRef(null),
        { isHoveringOrFocusing: m } = (0, ey.A)(d);
    return (0, i.jsxs)(l.Fragment, {
        children: [
            (0, i.jsx)(eE.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, i.jsxs)("div", {
                    className: eS.HE,
                    children: [
                        (0, i.jsxs)(ep.D, {
                            innerRef: d,
                            ...u,
                            "aria-label": o ? `${c}, ${ej.intl.string(ej.t.y2b7CA)}` : c,
                            "aria-current": s ? "true" : void 0,
                            className: r()(eC.Vs, eC._V, { [eC.z]: s }),
                            onClick: function () {
                                (o && a(e_.i.TAKE_ACTION), t());
                            },
                            children: [
                                (0, i.jsx)("div", {
                                    className: eC.G3,
                                    children: (0, i.jsx)(ex.A, { selected: s, hovered: m }),
                                }),
                                (0, i.jsx)(eI.NitroWheelIcon, {
                                    size: "custom",
                                    width: 20,
                                    height: 20,
                                    color: "currentColor",
                                    className: eC.Yl,
                                }),
                            ],
                        }),
                        o ? (0, i.jsx)(eA.N, { className: eS.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: eC.me }),
        ],
    });
}
var eb = n(732139),
    eR = n(698279);
let eO = "expression-guild-",
    { itemIdForIndex: eT } = (0, ed.J)(eO),
    ek = `${eO}view-emoji-packs`;
function eL(e) {
    let {
            activeIndex: t,
            categoryIndex: n,
            analyticsContext: s,
            categories: r,
            category: o,
            handleCategorySelect: a,
            isWindowFocused: c,
            useReducedMotion: u,
            isViewingEmojiPacks: d,
        } = e,
        m = (0, eo.rm)(eT(n)),
        f = !d && t === n,
        h = !u && c,
        g = o.type === eb.s.GUILD ? o.guild : null,
        E = o.type === eb.s.PACK ? o.pack : null,
        p = o.type === eb.s.GUILD || o.type === eb.s.PACK ? null : o.id,
        I = r[n + 1],
        A = r[n - 1],
        y = null != E && null != A && A.type !== eb.s.PACK,
        x = null != E && I?.type !== eb.s.PACK,
        _ = null != I && null != g && I.type !== eb.s.GUILD;
    return (0, i.jsxs)(l.Fragment, {
        children: [
            y ? (0, i.jsx)(eh.iQ, {}) : null,
            (0, i.jsxs)(eh.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case eb.s.GUILD:
                            return e.guild.name;
                        case eb.s.PACK:
                            return e.pack.name;
                        case eb.s.UNICODE:
                            return (0, C.Nu)(e.id);
                        default:
                            return e.name;
                    }
                })(o),
                isSelected: f,
                isGlyph: null != p,
                listItemProps: m,
                onClick: (e) => {
                    ((0, eg.t_)(e, {
                        location: s?.location,
                        tab: eR.kx.EMOJI,
                        section: (0, eg.m_)(o.type),
                        categoryIndex: n,
                        numCategories: r.length,
                        guildId: g?.id ?? null,
                    }),
                        a(n));
                },
                children: [
                    null != g
                        ? (0, i.jsx)(ef.A, {
                              guild: g,
                              isSelected: f,
                              shouldAnimate: h,
                              isLocked: o.type === eb.s.GUILD && o.isNitroLocked,
                          })
                        : null,
                    null != E
                        ? (0, i.jsx)(ec.A, {
                              alt: "",
                              animated: !u,
                              shouldAnimate: h,
                              className: eS.ty,
                              emojiId: E.representativeEmojiId,
                          })
                        : null,
                    null != p
                        ? (0, i.jsx)(eu.A, {
                              categoryId: p,
                              className: eh.FB.categoryIcon,
                              height: 20,
                              width: 20,
                              size: "custom",
                          })
                        : null,
                ],
            }),
            _ || x ? (0, i.jsx)(eh.iQ, {}) : null,
        ],
    });
}
let eP = (e) => {
    let {
            className: t,
            emojiListRef: n,
            sectionDescriptors: s,
            intention: o,
            channel: a,
            fallbackGuildId: c,
            pinnedPacks: u,
            showOnlyUnicode: m = !1,
            onViewEmojiPacks: f,
            onLeaveEmojiPacks: h,
            isViewingEmojiPacks: g = !1,
            showEmojiPacksDiscovery: p,
            onDismissEmojiPacksDiscovery: I,
        } = e,
        y = J.Om.useStore((e) => e.activeCategoryIndex),
        x = (0, T.cr)({ sectionDescriptors: s, emojiListRef: n }),
        _ = l.useCallback(
            (e) => {
                (h?.(), x(e));
            },
            [h, x],
        ),
        j = (0, E.p)(),
        N = (0, C.ss)(o, a, { guildId: a?.guild_id ?? c }),
        S = l.useMemo(() => (0, R.t)(m ? (0, C.CQ)() : N, u), [N, u, m]),
        v = l.useRef(null),
        b = (0, d.bG)([em.A], () => em.A.isFocused()),
        O = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        k = l.useMemo(
            () =>
                er().memoize(
                    (e, t) => {
                        let n = S[t];
                        if (null != n)
                            return (0, i.jsx)(
                                eL,
                                {
                                    activeIndex: y,
                                    analyticsContext: j,
                                    categories: S,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: _,
                                    isWindowFocused: b,
                                    useReducedMotion: O,
                                    isViewingEmojiPacks: g,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [y, j, S, _, b, O, g],
        ),
        L = 65 * (null != f),
        P = l.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, i.jsx)(
                        ev,
                        { listItemId: ek, onClick: f, isSelected: g, showDiscoveryDot: p, onDismissDiscovery: I },
                        "view-emoji-packs",
                    );
                };
        }, [f, g, p, I]),
        w = l.useCallback(
            (e, t) => {
                let n = S[t],
                    i = S[t - 1],
                    l = S[t + 1];
                return n.type === eb.s.PACK
                    ? 52 + 13 * (Number(null != i && i.type !== eb.s.PACK) + Number(l?.type !== eb.s.PACK))
                    : n.type === eb.s.GUILD && null != l && l.type !== eb.s.GUILD
                      ? 65
                      : 52;
            },
            [S],
        ),
        {
            nonUnicodeCategoryCount: M,
            firstUnicodeCategoryOffsetTop: D,
            rowCountBySection: U,
        } = l.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                i = 0;
            S.forEach((l) => {
                l.type === eb.s.GUILD || l.type === eb.s.PACK
                    ? ((t += 1), (n += 1))
                    : l.type === eb.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let l = S.some((e) => e.type === eb.s.PACK) ? (S[0]?.type === eb.s.PACK ? 1 : 2) : 0,
                s = L + 52 * t + 13 + 13 * l;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: s, rowCountBySection: [e, n, i] };
        }, [S, L]),
        G = l.useCallback(() => v.current?.getSectionDescriptors()[2]?.offset.top ?? D, [D]),
        F = l.useCallback(
            (e) => {
                let t = S[e],
                    n = S[e + 1];
                return t?.type === eb.s.GUILD && null != n && n.type !== eb.s.GUILD;
            },
            [S],
        ),
        {
            railClassName: K,
            isShowingShortcut: V,
            updateScrollState: H,
            getScrollOffsetForIndex: $,
        } = (0, eh.gc)({
            categoryListRef: v,
            categoryCount: S.length,
            hasShortcut: M >= 7,
            getShortcutTop: G,
            hasSeparatorAt: F,
        }),
        B = l.useCallback(
            (e) => {
                (h?.(), e(M), v.current?.scrollTo(G()));
            },
            [G, M, h],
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
        renderCategoryListItem: k,
        renderSection: W,
        rowCount: S.length,
        categoryHeight: w,
        getScrollOffsetForIndex: $,
        rowCountBySection: U,
        navId: "emoji-picker-categories",
        itemIdPrefix: eO,
        renderListHeader: P,
        listHeaderHeight: L,
        children: (e) =>
            V
                ? (0, i.jsx)(eh.V$, { icon: ea.ReactionIcon, label: ej.intl.string(ej.t.dT0ctw), onClick: () => B(e) })
                : null,
    });
};
var ew = n(534514),
    eM = n(834730),
    eD = n(672594),
    eU = n(728655),
    eG = n(802455),
    eF = n(683063),
    eK = n(343032),
    eJ = n(58736),
    eV = n(865703),
    eH = n(652215),
    e$ = n(54939),
    eB = n(48936);
let eW = (40 * eV.x.NORMAL) / 39;
function ez(e) {
    let { checked: t, hasNitro: n, onClick: s, buttonRef: o } = e,
        a = n ? [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [u, f] = (0, j.kn)(a),
        [h, g] = l.useState(!1),
        E = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        [p, I] = l.useState(null),
        [y, x] = l.useState(!1),
        _ = l.useCallback(() => {
            (o.current?.classList.remove(eB.M5), I(null), x(!1));
        }, [o]),
        N = l.useRef(null);
    l.useEffect(() => {
        let e = N.current;
        if (null == p || null == e) return;
        let t = new MutationObserver(() => {
            null != e.querySelector("svg g") && x(!0);
        });
        return (t.observe(e, { childList: !0, subtree: !0 }), () => t.disconnect());
    }, [p]);
    let C = l.useRef(void 0);
    (l.useEffect(() => () => clearTimeout(C.current), []),
        l.useEffect(() => {
            u === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP &&
                (f(e_.i.DISMISS), (C.current = setTimeout(() => g(!0), 200)));
        }, [u, f]));
    let S = h ? ej.intl.string(ej.t["Osi/uy"]) : t && n ? ej.intl.string(ej.t["5cRA/b"]) : ej.intl.string(ej.t.buV4av);
    return (0, i.jsx)(eF.u, {
        position: "top",
        title: h ? ej.intl.string(ej.t.ORK94p) : void 0,
        body: S,
        asset: (0, i.jsx)(eI.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: h,
        ariaHidden: !0,
        children: (0, i.jsxs)("div", {
            ref: o,
            className: r()(eB.iv, { [eB.M5]: null != p && y }),
            children: [
                null != p
                    ? (0, c.createPortal)(
                          (0, i.jsx)("div", {
                              ref: N,
                              className: eB.Nk,
                              style: { left: p.center.x, top: p.center.y },
                              "aria-hidden": !0,
                              children: (0, i.jsx)(
                                  eV.A,
                                  { className: "", effect: p.effect, emojiSize: eW, onComplete: _ },
                                  p.effect.animationId,
                              ),
                          }),
                          document.body,
                      )
                    : null,
                (0, i.jsx)(eJ.Ay.Icon, {
                    icon: eK.SuperReactionIcon,
                    role: "switch",
                    "aria-checked": t,
                    selected: t,
                    className: t ? e$.w : void 0,
                    "aria-label": ej.intl.string(ej.t.buV4av),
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
                                      })(o.current),
                            l = o.current?.getBoundingClientRect();
                        (x(!1),
                            t && I(null),
                            null != i &&
                                null != l &&
                                I({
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
var eX = n(307731),
    eZ = n(876468);
function eq(e) {
    return `${e}-title`;
}
function eY(e) {
    return `${e}-subtitle`;
}
let eQ = function (e) {
    let {
            channel: t,
            headerLead: n,
            headerLeadId: l,
            pickerIntention: s,
            emojiListRef: r,
            onKeyDown: o,
            searchBarRef: a,
            isBurstReaction: c,
            hasNitro: u,
            onBurstReactionToggle: d,
            burstToggleRef: m,
            showAddEmojiButton: f = !0,
            showOptionsButton: h = !0,
            showSortOptions: g,
            closePopout: E,
            defaultSearchPlaceholder: p,
            isShowingSearchResults: I = !1,
        } = e,
        A = (0, en.vm)();
    return (0, i.jsxs)("div", {
        className: eZ.wx,
        children: [
            null != n
                ? (0, i.jsxs)("div", {
                      className: eZ.ev,
                      children: [
                          (0, i.jsx)(ew.D, { id: eq(l), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, i.jsx)(eM.E, {
                              id: eY(l),
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: n.subtitle,
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eZ.U1,
                children: [
                    (0, i.jsx)(eD.A, {
                        emojiListRef: r,
                        gridNavigatorId: eb.lq,
                        onKeyDown: o,
                        ref: a,
                        autoFocus: !0,
                        defaultSearchPlaceholder: p ?? (0, C.wT)(s, c),
                        activeDescendant: I ? A : void 0,
                    }),
                    s === eX.EmojiIntention.REACTION
                        ? (0, i.jsx)(ez, { checked: c, hasNitro: u, onClick: d, buttonRef: m })
                        : null,
                    h ? (0, i.jsx)(eU.A, { options: { type: "emoji", showSortOptions: g } }) : null,
                    s !== eX.EmojiIntention.NO_CUSTOM_EMOJI && f
                        ? (0, i.jsx)(eG.A, { channel: t, closePopout: E })
                        : null,
                ],
            }),
        ],
    });
};
var e0 = n(148960),
    e1 = n(607399),
    e2 = n(393001),
    e3 = n(123292),
    e5 = n(646514),
    e8 = n(765178),
    e4 = n(331322),
    e6 = n(537652),
    e9 = n(962125),
    e7 = n(856459),
    te = n(240864),
    tt = n(526292),
    tn = n(89366),
    ti = n(694080),
    tl = n(82498),
    ts = n(202639),
    tr = n(414872),
    to = n(521440),
    ta = n(690521),
    tc = n(927578),
    tu = n(240248),
    td = n(814174),
    tm = n(546117),
    tf = n(37925),
    th = n(182694),
    tg = n(914374),
    tE = n(612324),
    tp = n(462887),
    tI = n(559106),
    tA = n(304072),
    ty = n(736653),
    tx = n(189551),
    t_ = n(594061),
    tj = n(771104),
    tN = n(425763),
    tC = n(442433),
    tS = n(7584),
    tv = n(147421),
    tb = n(71393),
    tR = n(723702),
    tO = n(109365),
    tT = n(140735),
    tk = n(336615),
    tL = n(486020),
    tP = n(348601);
let tw = er().memoize(
        (e) =>
            `${e * eX.he.NonDiversityPerRow}px ${e * Math.ceil(tS.Ay.numNonDiversitySprites / eX.he.NonDiversityPerRow)}px`,
    ),
    tM = er().memoize(
        (e) => `${e * eX.he.DiversityPerRow}px ${e * Math.ceil(tS.Ay.numDiversitySprites / eX.he.DiversityPerRow)}px`,
    ),
    tD = new Set(),
    tU = new Set(),
    tG = new Set(),
    tF = l.memo(function (e) {
        let t,
            { emoji: s, size: r, surrogateCodePoint: o, allowAnimatedEmoji: a, "aria-label": c } = e,
            u = s.type === w.i.UNICODE && !0 === s.useSpriteSheet ? s : null,
            d =
                null == u
                    ? null
                    : u.hasDiversity
                      ? n(12303)(`./spritesheet-${o}-${r}.png.js`).default
                      : n(145519)(`./spritesheet-emoji-${r}.png.js`).default,
            m =
                ((t = l.useCallback(
                    (e) =>
                        null == d
                            ? () => {}
                            : (tG.add(e),
                              tD.has(d) ||
                                  tU.has(d) ||
                                  (tU.add(d),
                                  !(async function (e) {
                                      let t = new Image();
                                      ((t.src = e),
                                          await Promise.allSettled([t.decode()]),
                                          tU.delete(e),
                                          tD.add(e),
                                          tG.forEach((e) => e()));
                                  })(d)),
                              () => {
                                  tG.delete(e);
                              }),
                    [d],
                )),
                l.useSyncExternalStore(t, () => null == d || tD.has(d)));
        if (null != u && null != d) {
            let e, t, n, l;
            return (0, i.jsx)("div", {
                className: tP.x,
                style:
                    ((e = u.index ?? 0),
                    (n = (-e % (t = u.hasDiversity ? eX.he.DiversityPerRow : eX.he.NonDiversityPerRow)) * r),
                    (l = -Math.floor(e / t) * r),
                    {
                        backgroundImage: `url('${d}')`,
                        backgroundPosition: `${n}px ${l}px`,
                        backgroundSize: u.hasDiversity ? tM(r) : tw(r),
                        height: r,
                        width: r,
                    }),
                [tk.J]: !m || void 0,
                children: (0, i.jsx)(tT.A, { children: c }),
            });
        }
        let f = null == s.id ? s.url : tL.Ay.getEmojiURL({ id: s.id, animated: a && s.animated, size: 48 });
        return null == f ? null : (0, i.jsx)(tk.A, { "aria-label": c, src: f, size: r, alt: (0, ta.N)(s) ?? "" }, f);
    });
var tK = n(196765),
    tJ = n(683071),
    tV = n(817281),
    tH = n(627167),
    t$ = n(522174),
    tB = n(429107);
let tW = (0, tK.v)(() => ({ notice: null }));
function tz() {
    tW.setState({ notice: null });
}
function tX() {
    (tV.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: tH.h.DEFAULT }), tz());
}
function tZ(e) {
    let { className: t } = e,
        n = tW((e) => e.notice),
        [s, o] = l.useState(n);
    (null != n && n !== s && o(n),
        l.useEffect(() => {
            if (null == n) return;
            let e = setTimeout(tz, 5e3);
            return () => clearTimeout(e);
        }, [n]),
        l.useEffect(() => tz, []));
    let a = null == n,
        c = s?.reason ?? "outside-favorites";
    return (0, i.jsx)("div", {
        className: r()(tB.l, t, { [tB.t]: a }),
        "aria-hidden": a,
        children: (0, i.jsx)(tJ.w, {
            type: "info",
            role: "status",
            hidden: a,
            message: ej.intl.string("sort" === c ? t$.default.zkXn2B : t$.default.jRSNUe),
            action: "sort" === c ? { text: ej.intl.string(t$.default["4w8hVb"]), onClick: tX } : void 0,
            onDismiss: tz,
        }),
    });
}
var tq = n(126600),
    tY = n(840508),
    tQ = n(204581),
    t0 = n(352944);
let t1 = "EXPRESSION_PICKER_FAVORITE_EMOJI",
    t2 = "data-expression-reorder-row",
    t3 = "--custom-emoji-reorder-column-pitch",
    t5 = "--custom-emoji-reorder-row-pitch",
    t8 = `var(${t3}, 100%)`,
    t4 = `var(${t5}, 100%)`,
    t6 = (0, tK.v)(() => ({ drag: null }));
function t9() {
    null != t6.getState().drag && t6.setState({ drag: null });
}
function t7(e, t) {
    let { drag: n } = t6.getState(),
        i = Math.max(0, Math.min(e, t - 1));
    null != n && n.toIndex !== i && t6.setState({ drag: { ...n, toIndex: i } });
}
function ne(e) {
    let t = e.closest(`[${th.uQ}]`);
    return Array.from(t?.querySelectorAll(`[${t2}]`) ?? []);
}
function nt(e, t) {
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
function nn(e, t) {
    let { emojis: n, reorderableCount: i } = t,
        { drag: l } = t6.getState(),
        s = n[l?.toIndex ?? -1];
    null != l &&
        null != s &&
        (l.fromIndex !== l.toIndex &&
            x.Ay.trackWithMetadata(eH.HAw.EXPRESSION_FAVORITES_REORDERED, {
                expression_type: "emoji",
                from_index: l.fromIndex,
                to_index: l.toIndex,
                num_favorites: i,
                input_method: (0, tN.ny)() ? "keyboard" : "pointer",
            }),
        (0, h.Sx)(e.emoji, s));
}
var ni = n(814750),
    nl = n(510366),
    ns = n(310774);
function nr(e) {
    let {
            emoji: t,
            isFavorite: n,
            isLargeSize: l,
            isMediumSize: s,
            isInspected: o,
            isDisabled: a,
            showPulse: c,
            isReorderable: u = !1,
            isShaking: m = !1,
            isDragging: f = !1,
            isCarried: h = !1,
            size: g,
            surrogateCodePoint: E,
            allowAnimatedEmoji: p,
            inNitroLockedSection: I,
            ref: A,
            ...y
        } = e,
        x = (0, d.bG)([tb.A], () => (t.type === w.i.GUILD ? tb.A.getGuild(t.guildId) : void 0), [t]),
        _ = (0, ta.N)(t);
    x?.name != null && (_ = ej.intl.formatToPlainString(ej.t["nXv4/B"], { names: _, guildName: x.name }));
    let j = n ? ej.intl.formatToPlainString(ej.t["9FI9Z0"], { names: _ }) : _,
        N = a ? `${j}, ${ej.intl.string(t$.default.q1D42l)}` : j,
        C = a && !I;
    return (0, i.jsx)(tI.vN, {
        children: (0, i.jsxs)("button", {
            ...y,
            className: r()(ns._X, nl._, {
                [ns.lG]: l,
                [ns.Lh]: s,
                [ns.Bx]: o,
                [ns.XC]: f,
                [ns.O2]: h,
                [ns.lT]: m,
                [ni.O]: C,
                [ns.TV]: c,
            }),
            "data-dnd-name": u ? _ : void 0,
            "data-type": H.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: A,
            children: [
                (0, i.jsx)(tF, { "aria-label": N, emoji: t, size: g, surrogateCodePoint: E, allowAnimatedEmoji: p }),
                C ? (0, i.jsx)(tO.A, {}) : null,
            ],
        }),
    });
}
function no(e) {
    let { ref: t, cellIndex: n, reorderRow: s, isDragging: r, ...o } = e,
        a = (function (e, t, n) {
            let { emojis: i, reorderableCount: s } = n,
                r = l.useRef(null),
                [, o, a] = (0, tq.i)(
                    () => ({
                        type: t1,
                        item: () => {
                            let n = r.current?.closest(`[${t2}]`);
                            if (null != n) {
                                let e = ne(n);
                                !(function (e, t, n) {
                                    let i = t.closest(`[${th.uQ}]`);
                                    if (null == i) return;
                                    let l = e.indexOf(t),
                                        s = e[l + 1] ?? e[l - 1],
                                        r = null == s ? t.offsetHeight : Math.abs(s.offsetTop - t.offsetTop);
                                    (i.style.setProperty(t3, `${n}px`), i.style.setProperty(t5, `${r}px`));
                                })(e, n, nt(e, n).pitch);
                            }
                            return (t6.setState({ drag: { emoji: e, fromIndex: t, toIndex: t } }), { emoji: e });
                        },
                        end: t9,
                    }),
                    [e, t],
                );
            l.useEffect(() => {
                a((0, t0.n)());
            }, [a]);
            let [, c] = (0, tY.H)(
                () => ({
                    accept: t1,
                    canDrop: (t) => (0, tN.ny)() && t.emoji !== e,
                    hover: () => {
                        let { drag: e } = t6.getState();
                        null != e && (0, tN.ny)() && t7(t > e.fromIndex ? t - 1 : t, s);
                    },
                    drop: (e) => nn(e, { emojis: i, reorderableCount: s }),
                }),
                [e, t, i, s],
            );
            return l.useCallback(
                (e) => {
                    ((r.current = e), o(c(e)));
                },
                [o, c],
            );
        })(o.emoji, n, s),
        c = (0, tN.VU)(),
        u = (0, tE.A)(a, t ?? null);
    return (0, i.jsx)(nr, { ...o, ref: u, isReorderable: !0, isDragging: r, isCarried: !0 === r && !c });
}
function na(e) {
    let { reason: t, ...n } = e,
        [s, r] = l.useState(!1);
    return (
        l.useEffect(() => {
            if (!s) return;
            let e = setTimeout(() => r(!1), 400);
            return () => clearTimeout(e);
        }, [s]),
        (0, i.jsx)(nr, {
            ...n,
            isShaking: s,
            draggable: !0,
            onDragStart: (e) => {
                (e.preventDefault(),
                    r(!0),
                    x.Ay.trackWithMetadata(eH.HAw.EXPRESSION_FAVORITES_REORDER_BLOCKED, {
                        expression_type: "emoji",
                        reason: "sort" === t ? "sort_order" : "outside_favorites",
                        sort_order: X.Ay.emojiPickerSortOrder,
                    }),
                    tW.setState({ notice: { reason: t, shownAt: Date.now() } }));
            },
        })
    );
}
function nc(e) {
    let {
            descriptor: t,
            emojiItemKey: s,
            isInspected: o,
            rowIndex: a,
            channelGuildId: c,
            onInspect: u,
            onSelect: m,
            isScrolling: f,
            isUsingKeyboardNavigation: h,
            showEmojiFavoriteTooltip: g,
            surrogateCodePoint: E,
            getEmojiItemProps: p,
            isMediumSize: I,
            isLargeSize: y,
            pulseItemKey: x,
            allowAnimatedEmoji: _,
            setPulseItemKey: j,
            messageId: N,
            isBurstReaction: C,
            rowPosition: S,
            inNitroLockedSection: v,
            canReorderFavorites: b,
            reorderRow: R,
        } = e,
        [O, T] = l.useState(""),
        k = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        L = (0, d.bG)([P.Ay], () => P.Ay.getDisambiguatedEmojiContext(c), [c]),
        M = l.useRef(null),
        { emoji: D, size: U, isDisabled: G, columnIndex: F, category: K } = t,
        J = K === eb.s.FAVORITES,
        V = b && J && !G && null != R,
        H = V || G ? null : J ? "sort" : "outside-favorites",
        $ = null == R ? -1 : R.firstCellIndex + F,
        B = (function (e, t) {
            let n = t6((n) => {
                    var i, l;
                    return null == n.drag || t <= 0
                        ? null
                        : ((i = n.drag.fromIndex),
                          (l = n.drag.toIndex),
                          e === i ? l : i < l ? (e > i && e <= l ? e - 1 : e) : e >= l && e < i ? e + 1 : e);
                }),
                i = t6((t) => null != t.drag && t.drag.fromIndex === e),
                s = null != n,
                r = n ?? e,
                o = s ? (r % t) - (e % t) : 0,
                a = s ? Math.floor(r / t) - Math.floor(e / t) : 0,
                [c, u] = l.useState({ isShifting: s, previewIndex: r, wrap: null });
            if (c.isShifting !== s || c.previewIndex !== r) {
                let n = Math.floor(c.previewIndex / t) - Math.floor(e / t),
                    l = c.isShifting && s && !i && n !== a;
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
                    if (0 === o && 0 === a && null == d) return;
                    let e = { transform: `translate(calc(${t8} * ${o}), calc(${t4} * ${a}))` };
                    return null == d
                        ? e
                        : {
                              ...e,
                              "--custom-emoji-reorder-wrap-from-x": `calc(${t8} * ${d.fromColumn})`,
                              "--custom-emoji-reorder-wrap-from-y": `calc(${t4} * ${d.fromRow})`,
                              "--custom-emoji-reorder-wrap-to-x": `calc(${t8} * ${o})`,
                              "--custom-emoji-reorder-wrap-to-y": `calc(${t4} * ${a})`,
                              "--custom-emoji-reorder-wrap-exit-x": `calc(${t8} * ${0.5 * d.exit})`,
                          };
                }, [o, a, d]);
            return { isDragging: i, isShifting: s, wrapRunId: d?.runId ?? null, style: m };
        })($, R?.columnCount ?? 0),
        z = t6((e) => null != e.drag),
        X = r()({
            [ns.D1]: B.isShifting,
            [ns.Z]: null != B.wrapRunId && B.wrapRunId % 2 == 1,
            [ns.ub]: null != B.wrapRunId && B.wrapRunId % 2 == 0,
        });
    function Z() {
        f.current || h.current || u(t);
    }
    let { ref: q, tabIndex: Y, onFocus: Q, ...ee } = p(F, a) ?? {},
        et = {
            ref: q,
            emoji: D,
            isFavorite: L.isFavoriteEmojiWithoutFetchingLatest(D),
            isLargeSize: y,
            isMediumSize: I,
            isInspected: o,
            isDisabled: G,
            showPulse: x === s,
            allowAnimatedEmoji: _,
            onFocus: Q ?? Z,
            onMouseMove: Z,
            onClick: (e) => {
                if (null != M.current && null != S && null != N && !e.shiftKey && null != D.name && C && !k && _) {
                    let e = null == D.id ? tS.Ay.convertNameToSurrogate(D.name) : D.name,
                        t = M.current.getBoundingClientRect();
                    ((t.x = S.x + (F + 1) * U), T(`${F}:${a}`), (0, tv.h)(N, e, D.id, t));
                }
                !(function (e) {
                    if ((e.stopPropagation(), f.current || h.current)) return;
                    let n = e.altKey;
                    (n && !P.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(D) && j(s),
                        (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP),
                        m(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                })(e);
            },
            onContextMenu: function (e) {
                (0, tC.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(n.bind(n, 233503));
                    return (t) => (0, i.jsx)(e, { ...t, showFavoriteOnly: D.type === w.i.PACK });
                });
            },
            tabIndex: Y,
            columnIndex: F,
            rowIndex: a,
            size: U,
            surrogateCodePoint: E,
            inNitroLockedSection: v,
        },
        en =
            O !== `${F}:${a}`
                ? null != H
                    ? (0, i.jsx)(na, { ...et, reason: H })
                    : V && null != R
                      ? (0, i.jsx)(no, { ...et, cellIndex: $, reorderRow: R, isDragging: B.isDragging })
                      : (0, i.jsx)(nr, { ...et })
                : null;
    return (0, l.createElement)(
        "li",
        { ...ee, key: s, ref: M, className: "" === X ? void 0 : X, style: B.style },
        g
            ? (0, i.jsx)(eE.m, {
                  text: ej.intl.formatToPlainString(ej.t.glqNsf, { key: (0, tR.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  shouldShow: !z,
                  children: en,
              })
            : en,
    );
}
let nu = { emojis: [], reorderableCount: 0 },
    nd = (e) => {
        let {
                emojiDescriptors: t,
                emojiSize: s,
                onSelect: o,
                onInspect: a,
                surrogateCodePoint: c,
                getEmojiItemProps: u,
                getEmojiRowProps: d,
                isScrolling: m,
                isUsingKeyboardNavigation: f,
                rowIndex: h,
                allowAnimatedEmoji: g,
                showEmojiFavoriteTooltip: E,
                channelGuildId: p,
                category: I,
                messageId: A,
                isBurstReaction: y,
                inNitroLockedSection: x,
                canReorderFavorites: _,
                reorderRow: j,
                handleScrollUpOnSectionCollapse: N,
            } = e,
            C = n(619508),
            S = n(404828),
            v = n(600003),
            b = n(318121),
            R = n(443336),
            O = n(258901),
            k = n(135974),
            L = n(8013),
            P = (0, ty.Ay)(),
            M = J.Om.getState(),
            [D, U] = l.useState(M.inspectedExpressionPosition),
            [G, K] = (0, tA.A)(null, 300),
            V = l.useRef(null),
            H = (function (e) {
                let { emojis: t, reorderableCount: n } = e,
                    i = l.useRef(null),
                    [, s] = (0, tY.H)(
                        () => ({
                            accept: t1,
                            canDrop: () => !(0, tN.ny)(),
                            hover: (e, t) => {
                                let l = t.getClientOffset(),
                                    s = i.current;
                                null != l &&
                                    null != s &&
                                    t7(
                                        (function (e, t, n) {
                                            let i = ne(e),
                                                l = (function (e, t, n) {
                                                    for (let t of e) {
                                                        let { top: e, bottom: i } = t.getBoundingClientRect();
                                                        if (n >= e && n < i) return t;
                                                    }
                                                    return t;
                                                })(i, e, n),
                                                s = Number(l.getAttribute(t2)),
                                                { left: r } = l.getBoundingClientRect(),
                                                { start: o, cellWidth: a, pitch: c } = nt(i, l);
                                            return (
                                                s +
                                                Math.max(
                                                    0,
                                                    Math.min(
                                                        c > 0 ? Math.round((t - r - o - a / 2) / c) : 0,
                                                        l.childElementCount - 1,
                                                    ),
                                                )
                                            );
                                        })(s, l.x, l.y),
                                        n,
                                    );
                            },
                            drop: (e) => nn(e, { emojis: t, reorderableCount: n }),
                        }),
                        [t, n],
                    );
                return l.useCallback(
                    (e) => {
                        ((i.current = e), s(e));
                    },
                    [s],
                );
            })(j ?? nu),
            $ = (0, tE.A)(V, null == j ? null : H);
        (l.useEffect(
            () =>
                J.Om.subscribe(
                    (e) => e.inspectedExpressionPosition,
                    (e) => U(e),
                ),
            [],
        ),
            l.useEffect(() => {
                t_.bW.loadIfNecessary();
            }, []));
        let B = s === eb.as.LARGE,
            W = s === eb.as.MEDIUM;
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
                                ? (0, tp.M)(P)
                                    ? O
                                    : L
                                : (0, tp.M)(P)
                                  ? C
                                  : S
                            : c
                              ? (0, tp.M)(P)
                                  ? R
                                  : k
                              : (0, tp.M)(P)
                                ? v
                                : b,
                        g = ej.intl.string(e.sectionCollapsedToThreeRows ? ej.t.NZI2Zk : ej.t["/K2RDH"]);
                    return (function () {
                        let {
                                onMouseEnter: n,
                                onMouseLeave: s,
                                handleSelect: o,
                                icon: c,
                                ariaLabel: d,
                                shouldShowRoundHighlight: g,
                            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            { visibleRowIndex: E, columnIndex: p } = e,
                            { ref: I, tabIndex: A, onFocus: y, ...x } = u(p, h) ?? {},
                            _ = z(E, p);
                        function j() {
                            m.current || f.current || a(e);
                        }
                        return (0, l.createElement)(
                            "li",
                            { ...x, key: t },
                            (0, i.jsx)(tI.vN, {
                                children: (0, i.jsx)("button", {
                                    "aria-label": d,
                                    ref: I,
                                    className: r()(ns._X, {
                                        [ns.lG]: B,
                                        [ns.Lh]: W,
                                        [ns.Bx]: _ && !g,
                                        [ns.TV]: G === t,
                                    }),
                                    onFocus: y ?? j,
                                    onMouseOver: j,
                                    onMouseEnter: n,
                                    onMouseLeave: s,
                                    onClick: o,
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
                                    (o(e, { isFinalSelection: !0, toggleFavorite: !1 }),
                                    (0, tx.G)(e.guildId),
                                    e.sectionCollapsedToThreeRows || N(),
                                    Q.default.track(eH.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                        collapsed: e.sectionCollapsedToThreeRows,
                                        guild_id: e.guildId,
                                    })));
                        },
                        icon: (0, i.jsx)("img", { className: ns.Kk, src: d, alt: "" }),
                        ariaLabel: g,
                        shouldShowRoundHighlight: !0,
                    });
                }
                case T.bm.EMOJI: {
                    let { columnIndex: n, visibleRowIndex: l } = e,
                        s = z(l, n);
                    return (0, i.jsx)(
                        nc,
                        {
                            rowIndex: h,
                            descriptor: e,
                            emojiItemKey: t,
                            isInspected: s,
                            isScrolling: m,
                            isUsingKeyboardNavigation: f,
                            surrogateCodePoint: c,
                            allowAnimatedEmoji: g,
                            onSelect: o,
                            onInspect: a,
                            channelGuildId: p,
                            getEmojiItemProps: u,
                            isMediumSize: W,
                            isLargeSize: B,
                            pulseItemKey: G,
                            setPulseItemKey: K,
                            showEmojiFavoriteTooltip: E,
                            messageId: A,
                            isBurstReaction: y,
                            rowPosition: V?.current?.getBoundingClientRect(),
                            inNitroLockedSection: x,
                            canReorderFavorites: _,
                            reorderRow: j,
                        },
                        t,
                    );
                }
            }
        }
        function Z(e) {
            return (0, i.jsx)("ul", {
                ...d(h),
                [t2]: j?.firstCellIndex,
                className: r()(ns.ND, { [ns.HO]: B, [ns.X$]: W }),
                ref: $,
                children: e.map(X),
            });
        }
        if (I !== eb.s.TOP_GUILD_EMOJI) return Z(t);
        let q = t.filter(
                (e) =>
                    e.subCategory === eb.tm.TOP_GUILD_EMOJI ||
                    (e.subCategory === eb.tm.NEWLY_ADDED_EMOJI &&
                        e.emoji.type === w.i.GUILD &&
                        !F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
            ),
            Y = t.filter(
                (e) =>
                    e.subCategory === eb.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === w.i.GUILD &&
                    F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
            );
        return 0 === Y.length
            ? Z(t)
            : (0, i.jsxs)("div", {
                  className: ns.Ng,
                  children: [
                      (0, i.jsx)("div", { className: r()(ns.V6, { [ns.$3]: 0 === q.length }), children: Z(q) }),
                      (0, i.jsxs)("div", {
                          className: ns.bc,
                          children: [
                              (0, i.jsx)("div", {
                                  className: r()(ns.eE, { [ns.eM]: 1 === Y.length, [ns.Wk]: q.length > 0 }),
                                  children: Z(Y),
                              }),
                              (0, i.jsxs)("div", {
                                  className: r()(ns.lD, { [ns.EI]: B, [ns.qU]: W, [ns.Wk]: q.length > 0 }),
                                  children: [
                                      (0, i.jsx)(tj.A, { foreground: ns.rI }),
                                      (0, i.jsx)(eM.E, {
                                          variant: "body-xs/semibold",
                                          color: "text-overlay-light",
                                          children: ej.intl.string(ej.t.y2b7CA),
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  ],
              });
    };
var nm = n(750506),
    nf = n(815807),
    nh = n(268463);
function ng() {
    let e,
        t,
        n,
        s,
        r,
        {
            emoji: o,
            getPointer: a,
            settlePointerOutside: c,
        } = ((e = (0, tN.VU)()),
        (t = t6((e) => e.drag?.emoji ?? null)),
        (n = (0, tQ.u)().getMonitor()),
        (s = l.useCallback(() => n.getClientOffset(), [n])),
        (r = l.useCallback(() => {
            let { drag: e } = t6.getState();
            null != e &&
                e.toIndex !== e.fromIndex &&
                0 === n.getTargetIds().length &&
                t6.setState({ drag: { ...e, toIndex: e.fromIndex } });
        }, [n])),
        l.useEffect(() => t9, []),
        { emoji: e ? null : t, getPointer: s, settlePointerOutside: r }),
        u = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        m = l.useRef(null),
        f = l.useMemo(() => {
            if (null == o) return null;
            let { id: e, name: t, animated: n } = (0, nf.jq)(o);
            return (0, ta.Ez)({ id: e, name: t, animated: n }, 96);
        }, [o]);
    return (l.useEffect(() => {
        if (null == o) return;
        let e = null,
            t = performance.now(),
            n = 0,
            i = 0,
            l = 0,
            s = () => {
                ((l = requestAnimationFrame(s)), c());
                let r = m.current,
                    o = a();
                null != r &&
                    null != o &&
                    (u ||
                        (null != e &&
                            o.x !== e &&
                            ((n = Math.max(-26, Math.min(26, (o.x - e) * 2))), (t = performance.now())),
                        (e = o.x),
                        performance.now() - t > 80 && (n = 0),
                        (i += (n - i) * 0.18)),
                    (r.style.opacity = "1"),
                    (r.style.transform = `translate3d(${o.x}px, ${o.y}px, 0) translate(-50%, -50%) rotate(${i}deg)`));
            };
        return ((l = requestAnimationFrame(s)), () => cancelAnimationFrame(l));
    }, [o, a, c, u]),
    null == o || null == f || "" === f)
        ? null
        : (0, i.jsx)(nm.Ay, {
              children: (0, i.jsx)("div", {
                  ref: m,
                  className: nh.q,
                  style: { opacity: 0 },
                  "aria-hidden": !0,
                  children: (0, i.jsx)("img", { className: nh.Z, src: f, alt: "" }),
              }),
          });
}
var nE = n(682901),
    np = n(650583),
    nI = n(524177),
    nA = n(703305),
    ny = n(315584);
let nx = 0;
function n_() {
    0 !== nx && (window.cancelAnimationFrame(nx), (nx = 0));
}
let nj = e7.D + (0, tu.xI)(e5.A.space.PX_10),
    nN = nj + 8,
    nC = l.memo(function (e) {
        let t,
            n,
            s,
            {
                diversitySurrogate: o,
                emojiGrid: a,
                emojiListRef: c,
                emojiSize: u,
                onEmojiSelect: m,
                onRemovePack: f,
                onViewEmojiPacks: h,
                showEmojiPacksDiscovery: g,
                onDismissEmojiPacksDiscovery: p,
                setUpsellConfigs: I,
                sectionDescriptors: A,
                rowCountBySection: x,
                collapsedSections: j,
                setCollapsedSections: N,
                getEmojiItemProps: S,
                getEmojiRowProps: v,
                rowCount: b,
                isUsingKeyboardNavigation: R,
                channelGuildId: O,
                messageId: k,
                isBurstReaction: L,
                canReorderFavorites: P,
            } = e,
            w = (0, M.H)("emoji_picker_list"),
            D = (0, V.RQ)((e) => e.searchQuery),
            U = "" !== D,
            G = g && null != h,
            F = 0;
        G && (F = U ? nN : nj);
        let K = l.useCallback(
                (e) => {
                    (c.current?.scrollTo(0), p(e));
                },
                [c, p],
            ),
            B = l.useCallback(
                () =>
                    G && null != h
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(ny.cn, { [ny.tY]: U }),
                                  onKeyDown: (e) => {
                                      e.key !== np.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(e7.A, { onViewEmojiPacks: h, onDismiss: K }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [G, U, h, K],
            ),
            z = l.useRef(!1),
            X = J.Om.useStore((e) => e.activeCategoryIndex),
            q = Z.Sf.useSetting(),
            et = (0, d.bG)([Y.default], () => Y.default.getCurrentUser()),
            en = (0, ee.ki)(et),
            { location: ei } = (0, E.p)(),
            { analyticsLocations: el } = (0, _.Ay)(),
            [es, eo] = l.useState(!1),
            {
                listPadding: ea,
                renderRow: ec,
                renderSection: ed,
                renderSectionHeader: em,
                renderSectionFooter: eh,
                sectionHeaderHeight: eE,
                sectionFooterHeight: ep,
            } = (function (e) {
                let {
                        collapsedSections: t,
                        diversitySurrogate: n,
                        emojiGrid: s,
                        emojiSize: o,
                        onEmojiSelect: a,
                        onRemovePack: c,
                        searchQuery: u,
                        sectionDescriptors: m,
                        setCollapsedSections: f,
                        getEmojiItemProps: h,
                        getEmojiRowProps: g,
                        isScrolling: p,
                        isUsingKeyboardNavigation: I,
                        allowAnimatedEmoji: A,
                        channelGuildId: y,
                        messageId: x,
                        isBurstReaction: _,
                        canReorderFavorites: j,
                        emojiListRef: N,
                        hasListHeader: S,
                    } = e,
                    v = (0, E.p)(),
                    b = l.useMemo(() => ("" !== n ? e2.A.convert.toCodePoint(n) : ""), [n]),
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
                        toggleSection: k,
                        isHeaderCollapsed: L,
                        getSectionClassName: P,
                        getPreview: w,
                    } = (0, th.Ay)({ listRef: N, collapsedSections: t, setCollapsedSections: f }),
                    M = l.useCallback(
                        (e, t) => {
                            let n = m.findIndex((t) => t.sectionId === e),
                                i = m[n],
                                l = k(e, n);
                            null != i &&
                                (0, eg.sj)({
                                    location: v.location,
                                    tab: eR.kx.EMOJI,
                                    collapsed: !l,
                                    section: (0, eg.m_)(i.type),
                                    sectionIndex: n,
                                    source: (0, eg.zs)(t),
                                    guildId: i.guild?.id ?? null,
                                    numExpressions: i.count,
                                });
                        },
                        [v, m, k],
                    ),
                    D = l.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === T.bm.EMOJI ? (0, ta.N)(e.emoji) : e.name;
                        (n_(),
                            (nx = window.requestAnimationFrame(() => {
                                (J.Om.setInspectedExpressionPosition(t, n, H.t.MOUSE_EVENT),
                                    J.Om.setSearchPlaceholder(i),
                                    (nx = 0));
                            })));
                    }, []),
                    U = (0, d.bG)([W.HP], () => W.HP.hasHotspot(W._2.FAVORITE_EMOJI_TOOLTIP), []),
                    G = l.useMemo(() => {
                        if (!j) return null;
                        let e = (e) => e[0]?.type === T.bm.EMOJI && e[0].category === eb.s.FAVORITES,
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
                    }, [j, s]),
                    F = l.useMemo(
                        () =>
                            er().memoize((e, t) => {
                                let n = s[e],
                                    l = m[t.sectionIndex],
                                    r =
                                        null != G && l.sectionId === eb.s.FAVORITES
                                            ? {
                                                  firstCellIndex: (e - G.firstRowIndex) * G.columnCount,
                                                  columnCount: G.columnCount,
                                                  emojis: G.emojis,
                                                  reorderableCount: G.reorderableCount,
                                              }
                                            : null;
                                return (0, i.jsx)(
                                    nd,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: o,
                                        surrogateCodePoint: b,
                                        onInspect: D,
                                        onSelect: a,
                                        getEmojiItemProps: h,
                                        getEmojiRowProps: g,
                                        isScrolling: p,
                                        isUsingKeyboardNavigation: I,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: U,
                                        channelGuildId: y,
                                        category: l.sectionId,
                                        messageId: x,
                                        isBurstReaction: _,
                                        inNitroLockedSection: l.isNitroLocked,
                                        canReorderFavorites: j,
                                        reorderRow: r,
                                        handleScrollUpOnSectionCollapse: function () {
                                            N.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [s, m, o, b, D, a, h, g, p, I, A, U, y, x, _, j, G, N],
                    );
                l.useEffect(() => () => F.cache?.clear?.(), [F]);
                let K = l.useMemo(
                        () =>
                            er().memoize((e) => {
                                let t = m[e];
                                if (null == t) return;
                                let { guild: n, pack: l, categoryId: s, type: o, sectionId: a } = t;
                                if (o === eb.s.SEARCH_RESULTS) return;
                                let u = (function (e) {
                                        let { type: t, guild: n, categoryId: l } = e;
                                        return t === eb.s.PACK
                                            ? (0, i.jsx)(eI.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === eb.s.GUILD
                                              ? null == n
                                                  ? null
                                                  : (0, i.jsx)(ef.A, {
                                                        guild: n,
                                                        size: 16,
                                                        shouldAnimate: !1,
                                                        className: nI.I4,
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
                                let f = L(a),
                                    h = w(a),
                                    g =
                                        h.isVisible && null != t.previewEmojis
                                            ? (0, i.jsx)(tg.A, {
                                                  emojis: t.previewEmojis,
                                                  totalCount: t.count,
                                                  className: h.className,
                                              })
                                            : null,
                                    E =
                                        o === eb.s.PACK
                                            ? (0, i.jsx)(e3.Q, {
                                                  text: ej.intl.string(eN.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${ej.intl.string(eN.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== np.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    tm.A,
                                    {
                                        className: r()(nI.ln, nA.bV),
                                        icon: u,
                                        isCollapsed: f,
                                        collapsedPreview: g,
                                        isPreviewShown: h.isVisible,
                                        onClick: (e) => M(a, e),
                                        trailing: E,
                                        children: d,
                                    },
                                    a,
                                );
                            }),
                        [m, L, w, M, c],
                    ),
                    V = (0, tt.k0)(),
                    $ = l.useCallback(
                        (e, n) => {
                            let l = m[e],
                                s = O(e),
                                o = R(e),
                                a = 0 === e ? l.isNitroLocked : O(e - 1),
                                c = l.type === eb.s.PACK && 0 === l.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    [th.uQ]: e,
                                    className: r()(ny.Wy, nI.uW, P(l.sectionId), {
                                        [ny.YD]: e === m.length - 1,
                                        [ny.jl]: t.has(l.sectionId) || c,
                                        [nA.ES]: l.isNitroLocked,
                                        [nA.yW]: a,
                                        [nA.Mk]: o,
                                        [ny.T5]: s || o,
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
                                ? V
                                    ? (0, i.jsx)(
                                          "div",
                                          { [th.zZ]: !0, children: (0, i.jsx)(tr.a, {}) },
                                          "nitro-start-divider",
                                      )
                                    : (0, i.jsx)(tf.p, {}, "nitro-start-divider")
                                : R(e)
                                  ? (0, i.jsx)(tf.v, {}, "nitro-end-divider")
                                  : null,
                        [O, R, V],
                    ),
                    z = l.useCallback((e) => (O(e) ? 41 : 33 * !!R(e)), [O, R]);
                return {
                    listPadding: l.useMemo(() => ["" === u || S ? 0 : 8, 0, 72, 0], [u, S]),
                    renderRow: F,
                    renderSection: $,
                    renderSectionHeader: K,
                    renderSectionFooter: B,
                    sectionHeaderHeight: l.useCallback((e) => 40 * (m[e].type !== eb.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: z,
                };
            })({
                collapsedSections: j,
                diversitySurrogate: o,
                emojiGrid: a,
                emojiSize: u,
                onEmojiSelect: m,
                onRemovePack: f,
                searchQuery: D,
                sectionDescriptors: A,
                setCollapsedSections: N,
                getEmojiItemProps: S,
                getEmojiRowProps: v,
                isScrolling: z,
                isUsingKeyboardNavigation: R,
                allowAnimatedEmoji: q,
                channelGuildId: O,
                messageId: k,
                isBurstReaction: L,
                canReorderFavorites: P,
                emojiListRef: c,
                hasListHeader: G,
            }),
            eA = (0, $.Fk)({
                activeCategoryIndex: X,
                isScrolling: z,
                listRef: c,
                onActiveCategoryIndexChange: function (e) {
                    "" === D && J.Om.setActiveCategoryIndex(e);
                },
                scrollOffset: +!!w,
                searchQuery: D,
                disableForSearch: !1,
            });
        ((0, $.FV)({ searchQuery: D, activeCategoryIndex: X, listRef: c }),
            (t = l.useCallback(() => {
                let e = c.current?.getScrollerNode();
                if (null == e) return;
                let t = e.querySelectorAll(`.${CSS.escape(nA.ES)}`),
                    n = e.querySelector(`.${CSS.escape(nA.yW)}`);
                for (let e of t)
                    e !== n &&
                        (null == n
                            ? e.style.removeProperty("--custom-nitro-glow-offset")
                            : e.style.setProperty("--custom-nitro-glow-offset", `${e.offsetTop - n.offsetTop + 44}px`));
            }, [c])),
            l.useLayoutEffect(t),
            l.useEffect(() => {
                let e = c.current?.getScrollerNode();
                if (null != e)
                    return (e.addEventListener("scroll", t, { passive: !0 }), () => e.removeEventListener("scroll", t));
            }, [c, t]));
        let ey = l.useCallback(
                (e) => {
                    (eA(e),
                        nS({
                            emojiListRef: c,
                            sectionDescriptors: A,
                            scrollTop: e,
                            searchQuery: D,
                            setShowUpsell: eo,
                        }));
                },
                [eA, c, A, D, eo],
            ),
            ex = A.length > 0;
        (l.useEffect(() => {
            es &&
                (Q.default.track(eH.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: nE.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: ei,
                    location_stack: el,
                }),
                (0, ti.sq)(eH.U7l.PREMIUM_UPSELL_VIEWED, el, () => (0, tl.uq)(nE.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [ei, el, es]),
            l.useEffect(() => {
                "" !== D && eo(!1);
            }, [D]));
        let e_ = l.useRef(null);
        l.useEffect(
            () => (
                clearTimeout(e_.current),
                (e_.current = setTimeout(() => {
                    (ex
                        ? e8.O.announce(ej.intl.string(ej.t.uZ4F2O), "polite")
                        : e8.O.announce(ej.intl.string(ej.t.IxxiKF), "assertive"),
                        (e_.current = null));
                }, 200)),
                () => {
                    clearTimeout(e_.current);
                }
            ),
            [ex, D],
        );
        let eC = (0, i.jsx)(eM.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: ej.intl.string(ej.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: ny.AD,
            children: [
                ex
                    ? (0, i.jsx)(e9.A, {
                          role: "none presentation",
                          className: ny.p_,
                          listPadding: ea,
                          renderListHeader: G ? B : void 0,
                          listHeaderHeight: G ? F : void 0,
                          onScroll: ey,
                          renderRow: ec,
                          renderSection: ed,
                          renderSectionHeader: em,
                          renderSectionFooter: eh,
                          rowCount: b,
                          rowCountBySection: x,
                          rowHeight: u + 8 + 2,
                          sectionHeaderHeight: eE,
                          sectionFooterHeight: ep,
                          stickyHeaders: !0,
                          ref: c,
                      })
                    : G
                      ? (0, i.jsxs)(e4.B, {
                            className: ny.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [B(), (0, i.jsx)(e6.A, { message: eC, className: ny.XE })],
                        })
                      : (0, i.jsx)(e6.A, { message: eC, className: ny.BZ }),
                P ? (0, i.jsx)(ng, {}) : null,
                en || e1.Fr
                    ? null
                    : (0, i.jsx)(td.A, {
                          children: (0, i.jsx)(ts.d, {
                              className: nA.Kv,
                              showUpsell: es,
                              text:
                                  ((n = (0, tc.Dd)(nE.PremiumTypes.TIER_2)),
                                  ej.intl.format(ej.t.gMVjeS, {
                                      nitroTierName: n,
                                      onClick: () => {
                                          I({ type: T.a2.PREMIUM, emojiDescriptor: void 0 });
                                      },
                                  })),
                              button: ((s = (0, tn.qD)()), (0, tc.LE)(s, nE.pe.TIER_2) ?? ej.intl.string(ej.t.BmJkbd)),
                              buttonAnalyticsObject: { section: eH.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, i.jsx)(to.l, {
                                  size: "sm",
                                  className: nA.ij,
                                  location: y.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                              }),
                          }),
                      }),
            ],
        });
    }),
    nS = er().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: l, setShowUpsell: s } = e;
            s(
                (0, te.s)({ listRef: t, searchQuery: l, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var nv = n(580055);
let nb = eb.as.MEDIUM,
    nR = new Set([eb.s.GUILD, eb.s.PACK, eb.s.UNICODE, eb.s.FAVORITES, eb.s.RECENT]);
function nO(e) {
    return e.stopPropagation();
}
function nT() {
    (n_(), (0, et.Uf)(J.Om));
}
function nk(e) {
    (0, et.J2)(e) && nT();
}
function nL(e, t) {
    J.Om.setInspectedExpressionPosition(e, t, H.t.GRID_NAVIGATOR_EVENT);
}
let nP = [
        { name: "--custom-burst-pulse-travel", syntax: "<angle>", inherits: !0, initialValue: "0deg" },
        { name: "--custom-burst-pulse-spread", syntax: "<angle>", inherits: !0, initialValue: "16deg" },
        { name: "--custom-burst-pulse-depth", syntax: "<length>", inherits: !0, initialValue: "16px" },
        { name: "--custom-burst-pulse-color", syntax: "<color>", inherits: !0, initialValue: "#b88cf5" },
    ],
    nw = !1;
function nM(e) {
    let { panelRef: t, className: n } = e,
        s = l.useRef(null),
        [o, a] = l.useState(null);
    return (
        l.useLayoutEffect(() => {
            let e = t.current,
                n = s.current?.parentElement;
            if (null == e || null == n) return;
            function i() {
                if (null == e || null == n) return;
                let t = e.getBoundingClientRect(),
                    i = n.getBoundingClientRect();
                a({ inset: "auto", top: t.top - i.top, left: t.left - i.left, width: t.width, height: t.height });
            }
            i();
            let l = new ResizeObserver(i);
            return (l.observe(e), l.observe(n), () => l.disconnect());
        }, [t]),
        (0, i.jsx)("div", {
            ref: s,
            className: r()(eZ.TI, n),
            style: o ?? void 0,
            "aria-hidden": !0,
            children: (0, i.jsx)("div", { className: eZ.Pt }),
        })
    );
}
let nD = a()(C.bo, 200),
    nU = a()(C.Wi, 200),
    nG = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nF = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nK = [],
    nJ = l.memo(function (e) {
        let t,
            n,
            s,
            o,
            {
                pickerIntention: a,
                channel: et,
                closePopout: es,
                hasTabWrapper: er = !1,
                onSelectEmoji: eo,
                containerWidth: ea,
                guildId: ec,
                onNavigateAway: eu,
                persistSearch: ed,
                analyticsOverride: em = nG,
                messageId: ef,
                showAddEmojiButton: eh,
                showOptionsButton: eg,
                showOnlyUnicode: eE = !1,
                headerLead: ep,
                ref: eI,
                combinedSearch: eA,
                defaultSearchPlaceholder: ey,
                isViewingEmojiPacks: ex,
                onViewEmojiPacksChange: ej,
                upsellContainer: eN,
            } = e,
            [eC, eS] = l.useState(null),
            ev = l.useRef(""),
            eR = (0, V.RQ)((e) => e.searchQuery),
            eO = l.useRef(null),
            eT = l.useRef(null),
            ek = l.useRef(null),
            eL = (0, M.H)("emoji_picker") && !eE && (0, R.z)(a);
        l.useEffect(() => {
            eL && (0, D.Fp)();
        }, [eL]);
        let [ew, eM] = l.useState(!1),
            eD = eL && (ex ?? ew),
            eU = ej ?? eM,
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
            [e$, eB] = (0, j.kn)(eL && !eD ? nF : nK),
            eW = e$ === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            ez = l.useCallback(
                (e) => {
                    (e === e_.i.USER_DISMISS && ek.current?.focus(), eB(e));
                },
                [eB],
            ),
            e1 = l.useCallback((e) => {
                (ek.current?.focus(), (0, D.M5)(e));
            }, []),
            e2 = (0, G.A)(eL),
            e3 = (0, d.bG)([q.A], () => (null == et && null != ec ? q.A.getDefaultChannel(ec) : null), [et, ec]),
            e5 = et ?? e3,
            e8 = e5?.getGuildId() ?? ec ?? null,
            [e4, e6] = l.useState(!1),
            e9 = l.useRef(null),
            e7 = Y.default.getCurrentUser(),
            te = (0, ee.ki)(e7),
            tt = e4 && te,
            tn = tt && null != ef ? ef : null,
            ti = (function (e) {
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
            })(tt),
            tl = tt || ti;
        tl &&
            (function () {
                if (!nw && "u" > typeof CSS && null != CSS.registerProperty)
                    for (let e of ((nw = !0), nP))
                        try {
                            CSS.registerProperty(e);
                        } catch {
                            continue;
                        }
            })();
        let ts = l.useRef(null),
            [tr, to] = l.useState(null);
        l.useEffect(() => {
            if (!tl) return;
            let e = ts.current?.parentElement;
            if (null != e)
                return (
                    t(),
                    e.addEventListener("scroll", t, { capture: !0, passive: !0 }),
                    () => e.removeEventListener("scroll", t, { capture: !0 })
                );
            function t() {
                let e = eT.current?.getScrollerNode();
                if (null == e) return void to(null);
                let t = e.getBoundingClientRect().top,
                    n = e.scrollTop > 0 ? e.querySelectorAll(`.${CSS.escape(nI.ln)}`) : [],
                    i = null;
                for (let e of n) {
                    let n = e.getBoundingClientRect();
                    n.top <= t + 1 && n.bottom > t && (i = e);
                }
                to(i);
            }
        }, [tl]);
        let { location: ta } = (0, E.p)(),
            { page: tc, section: tu, object: td, openPopoutType: tm, popoutLocation: tf } = em,
            th = l.useMemo(() => ({ ...ta, section: tu ?? eH.JJy.EMOJI_PICKER_POPOUT }), [ta, tu]),
            { analyticsLocations: tg } = (0, _.Ay)(y.A.EMOJI_PICKER),
            tE = (0, nv.M)(a, e8, eE),
            tp = (0, d.bG)([X.Ay], () => X.Ay.emojiPickerSortOrder),
            tI = tE ? tp : tH.h.DEFAULT,
            tA = (0, d.bG)([P.Ay], () =>
                (0, el.P5)(tI)
                    ? a === eX.EmojiIntention.REACTION
                        ? P.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : P.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : el.Bi,
            ),
            ty = l.useCallback((e, t) => (nR.has(t.type) ? (0, nv.A)(e, tI, tA) : e), [tI, tA]),
            { diversitySurrogate: tx } = (0, d.cf)([P.Ay], () => ({ diversitySurrogate: P.Ay.diversitySurrogate })),
            t_ = null != eA,
            tj = t_ && "" !== eR,
            tN = (0, C.sL)(t_ ? "" : eR, e5, a, eE),
            tC = l.useCallback(() => ek.current?.focus(), [ek]);
        (0, ei.A)(tj, tC);
        let tS = null == tN ? 0 : tN.locked.length + tN.unlocked.length,
            tv = Z.iM.useSetting(),
            tb = l.useMemo(() => new Set(tv), [tv]),
            tR = l.useCallback((e) => {
                Z.iM.updateSetting(Array.from(e));
            }, []),
            tO = (0, $.oV)({
                gridWrapperRef: eO,
                containerWidth: ea,
                showingEmptyState: tj,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: tT,
                sectionDescriptors: tk,
                emojiGrid: tL,
                columnCounts: tP,
            } = (0, T.wu)({
                gridWidth: tO,
                fallbackGuildId: e8,
                channel: e5,
                pickerIntention: a,
                emojiSearchResults: tN,
                collapsedSections: tb,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: nb,
                pinnedPacks: e2,
                showOnlyUnicode: eE,
                sortSectionEmojis: tI === tH.h.DEFAULT ? void 0 : ty,
            }),
            { newlyAddedEmojis: tw } = (0, v.A)(e8, a),
            tM = tb.size;
        (0, S.y)({
            intention: a,
            isBurstReaction: e4,
            analyticsObject: td,
            extraProperties: { sort_order: tI, num_sections_collapsed: tM },
        });
        let tD = l.useCallback(
            (e) => {
                let t = tw.length > 0 ? tw[0].id : null;
                ((0, K.uV)(e8, t),
                    (0, S.A)({
                        intention: a,
                        isBurstReaction: e4,
                        analyticsObject: td,
                        extraProperties: { ...e, sort_order: tI, num_sections_collapsed: tM },
                    }));
            },
            [tw, e8, a, e4, td, tI, tM],
        );
        l.useImperativeHandle(eI, () => ({ onPickerOpen: tD }), [tD]);
        let tU = l.useCallback(() => {
                (es(),
                    eu?.(),
                    (0, z.A)({
                        subscriptionTier: nE.pe.TIER_2,
                        analyticsLocations: [...tg, y.A.EMOJI_PACKS],
                        analyticsObject: { ...th, object: eH.ZSU.EMOJI },
                    }));
            }, [th, tg, es, eu]),
            tG = (0, T.Mq)({
                pickerIntention: a,
                selectedChannel: e5,
                fallbackGuildId: e8,
                closePopout: es,
                onSelectEmoji: eo,
                setUpsellConfigs: (e) => {
                    e?.type === T.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === w.i.PACK ? tU() : eS(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eR
                        ? (0, C.Wf)({
                              emoji: e.emoji,
                              location: { ...th, object: eH.ZSU.EMOJI },
                              searchQuery: eR,
                              isLocked: null != t,
                              intention: a,
                              messageId: ef,
                          })
                        : (0, C._7)({
                              emoji: e.emoji,
                              location: { ...th, object: td ?? eH.ZSU.EMOJI, ...(null != tc && { page: tc }) },
                              pickerIntention: a,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === eb.tm.NEWLY_ADDED_EMOJI && F.A.isNewerThanLastSeen(e8, e.emoji.id),
                              isBurstReaction: e4,
                              messageId: ef,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, C.C5)({ emoji: e.emoji, location: { ...th, object: eH.ZSU.EMOJI } });
                },
            }),
            tF = l.useCallback(() => {
                (es(), eu?.());
            }, [es, eu]),
            {
                getItemProps: tK,
                getRowProps: tJ,
                gridContainerProps: tV,
                handleGridContainerKeyDown: t$,
                isUsingKeyboardNavigation: tB,
            } = (function (e) {
                let {
                        analyticsLocation: t,
                        pickerIntention: n,
                        columnCounts: i,
                        onSelectEmoji: s,
                        onSelectPackEmoji: r,
                        emojiGrid: o,
                        emojiList: a,
                        channelGuildId: c,
                        isBurstReaction: m,
                    } = e,
                    f = (0, d.bG)([P.Ay], () => P.Ay.getDisambiguatedEmojiContext(c), [c]),
                    g = l.useCallback(
                        (e, i) => {
                            if (e.type === T.bm.EMOJI) {
                                if (e.emoji.type === w.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (f.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, h.Sw)(e.emoji)
                                        : ((0, C.C5)({ emoji: e.emoji, location: { ...t, object: eH.ZSU.EMOJI } }),
                                          (0, h.V4)(e.emoji)));
                                let l = {
                                    page: null != c ? eH.liQ.GUILD_CHANNEL : eH.liQ.DM_CHANNEL,
                                    section: eH.JJy.EMOJI_PICKER_POPOUT,
                                    object: eH.ZSU.EMOJI,
                                };
                                (m &&
                                    (l = {
                                        page: null != c ? eH.liQ.GUILD_CHANNEL : eH.liQ.DM_CHANNEL,
                                        section: eH.JJy.EMOJI_PICKER_POPOUT,
                                        object: eH.ZSU.EMOJI,
                                    }),
                                    (0, C._7)({
                                        emoji: e.emoji,
                                        location: l,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === eb.tm.NEWLY_ADDED_EMOJI &&
                                            F.A.isNewerThanLastSeen(c, e.emoji.id),
                                    }),
                                    s({ emoji: e.emoji, willClose: !i.shiftKey, isBurst: m }));
                            }
                        },
                        [s, r, c, n, f, t, m],
                    ),
                    {
                        gridDispatch: E,
                        getItemProps: p,
                        getRowProps: I,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: y,
                        isUsingKeyboardNavigation: x,
                    } = (0, $.Ff)({
                        columnCounts: i,
                        gridNavigatorId: eb.lq,
                        itemGrid: o,
                        itemList: a,
                        onGridNavigatorItemSelect: g,
                        onGridNavigatorPositionChange: nL,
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
                        getItemProps: p,
                        getRowProps: I,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: y,
                        isUsingKeyboardNavigation: x,
                    }
                );
            })({
                pickerIntention: a,
                analyticsLocation: th,
                columnCounts: tP,
                onSelectEmoji: eo,
                onSelectPackEmoji: tG,
                emojiGrid: tL,
                emojiList: eT,
                channelGuildId: e8,
                isBurstReaction: tt,
            });
        (((e, t) => {
            let [n, i] = l.useState(null);
            (l.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                l.useEffect(() => {
                    i(J.Om.getState().activeCategoryIndex);
                }, [e]));
        })(ea, eT),
            l.useLayoutEffect(() => {
                ek.current?.focus();
            }, [ea, ek]),
            l.useEffect(() => {
                eD && "" !== eR && eU(!1);
            }, [eD, eR, eU]),
            l.useEffect(() => {
                ed || (0, V.Ri)("");
            }, [ed]),
            l.useEffect(
                () => (
                    Q.default.track(eH.HAw.OPEN_POPOUT, {
                        type: tm ?? "Emoji Picker",
                        guild_id: e8,
                        location: tf,
                        ...(0, x.dI)(e5),
                    }),
                    () => {
                        (nD.cancel(), nU.cancel());
                    }
                ),
                [tm, e8, tf, e5],
            ),
            (0, p.Ay)(() => ((0, C.V$)({ intention: a, location: th }), (ev.current = eR), J.Om.resetStoreState)),
            l.useEffect(() => () => (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = J.Om.getState().inspectedExpressionPosition;
                tL[t]?.[e] == null && 0 !== e && J.Om.setInspectedExpressionPosition(0, 0);
            }, [tL]),
            l.useEffect(() => {
                if (("" === ev.current && "" !== eR && (0, C.EG)(th, a), "" !== eR && ev.current !== eR && !t_)) {
                    let e = J.Om.getAnalyticsId();
                    0 === tS
                        ? nD({ location: th, searchQuery: eR, intention: a, loadId: e })
                        : nU({
                              totalResults: tS,
                              numEmojiLocked: tN?.locked.length ?? 0,
                              location: th,
                              searchQuery: eR,
                              intention: a,
                              loadId: e,
                          });
                }
                ev.current = eR;
            }, [eR, th, tS, tN, a, t_]));
        let [tW, tz] = l.useState(null),
            tX = er ? eN : tW,
            tq = er ? "div" : f.l,
            tY = l.useId(),
            tQ = null != ep && !er;
        function t0(e, t) {
            tG(e, { ...t, isBurst: tt });
        }
        eC?.type === T.a2.PREMIUM
            ? ((o = (0, i.jsx)(L.default, {
                  fillsPanel: !0,
                  onUpsellClicked: tF,
                  emojiDescriptor: eC.emojiDescriptor,
                  pickerIntention: a,
                  analyticsLocation: th,
                  onClose: () => eS(null),
                  channel: e5,
              })),
              null != tX && (o = (0, c.createPortal)(o, tX)))
            : eC?.type === T.a2.ROLE_SUBSCRIPTION &&
              (o = (0, i.jsx)(B.A, { onClose: () => eS(null), guildId: eC.guildId, emojiId: eC.emojiId }));
        let t1 = (0, I.A)((e, t, n) => {
                t0(
                    {
                        type: T.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: nb,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eb.s.PACK,
                        subCategory: eb.tm.NONE,
                    },
                    n,
                );
            }),
            t2 = (0, i.jsx)(eQ, {
                channel: e5,
                headerLead: ep,
                headerLeadId: tY,
                pickerIntention: a,
                emojiListRef: eT,
                onKeyDown: (e) => {
                    tj ? eK.current?.handleKeyDown(e) : eD || t$?.(e);
                },
                searchBarRef: ek,
                isBurstReaction: e4,
                hasNitro: te,
                onBurstReactionToggle: function () {
                    (e6(!e4), ek.current?.focus());
                },
                burstToggleRef: e9,
                showAddEmojiButton: eh,
                showOptionsButton: eg,
                showSortOptions: tE,
                closePopout: es,
                defaultSearchPlaceholder: ey,
                isShowingSearchResults: tj,
            }),
            t3 = [];
        P.Ay.hasFavoriteEmojis(e8) || t3.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let t5 = (0, i.jsxs)(l.Fragment, {
                children: [
                    er ? t2 : null,
                    (0, i.jsxs)("div", {
                        className: eZ.uK,
                        ref: eO,
                        children: [
                            tl ? (0, i.jsx)(nM, { panelRef: ts }) : null,
                            (0, i.jsxs)("div", {
                                inert: eD,
                                children: [
                                    (0, i.jsx)(k.A, { channel: e5, closePopout: es }),
                                    (0, i.jsx)(N.Ay, {
                                        contentTypes: t3,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, i.jsx)(O.A, { markAsDismissed: () => n(e_.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, i.jsxs)("div", {
                                className: eZ.Iy,
                                id: eb.lq,
                                ...tV,
                                inert: eD,
                                children: [
                                    tl && tr?.isConnected === !0
                                        ? (0, c.createPortal)(
                                              (0, i.jsx)("div", {
                                                  className: eZ.Uq,
                                                  "aria-hidden": !0,
                                                  children: (0, i.jsx)(nM, { panelRef: ts, className: eZ.A5 }),
                                              }),
                                              tr,
                                          )
                                        : null,
                                    null != tO
                                        ? (0, i.jsx)(nC, {
                                              collapsedSections: tb,
                                              diversitySurrogate: tx,
                                              emojiGrid: tL,
                                              emojiListRef: eT,
                                              emojiSize: nb,
                                              getEmojiItemProps: tK,
                                              getEmojiRowProps: tJ,
                                              gridWidth: tO,
                                              isUsingKeyboardNavigation: tB,
                                              onEmojiSelect: t0,
                                              onRemovePack: e1,
                                              onViewEmojiPacks: eL ? eG : void 0,
                                              showEmojiPacksDiscovery: eW,
                                              onDismissEmojiPacksDiscovery: ez,
                                              setUpsellConfigs: eS,
                                              rowCount: tL.length,
                                              rowCountBySection: tT,
                                              sectionDescriptors: tk,
                                              setCollapsedSections: tR,
                                              channelGuildId: e8,
                                              messageId: ef,
                                              isBurstReaction: tt,
                                              canReorderFavorites: tI === tH.h.DEFAULT,
                                          })
                                        : null,
                                ],
                            }),
                            eD ? null : (0, i.jsx)(tZ, { className: eZ.GU }),
                            eD
                                ? (0, i.jsx)("div", {
                                      className: eZ.JZ,
                                      ref: eF,
                                      "data-packs-inline": !0,
                                      children: (0, i.jsx)(U.A, {
                                          onSelectEmoji: t1,
                                          listClassName: eZ.N,
                                          headerClassName: eZ.Uf,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    eD
                        ? null
                        : (0, i.jsx)(e0.Yz, {
                              emojiGrid: tL,
                              className: eZ.qV,
                              guildId: e8,
                              pickerIntention: a,
                              channel: e5,
                              burstPreviewMessageId: tn,
                          }),
                    eD ? null : o,
                    a === eX.EmojiIntention.REACTION
                        ? (0, i.jsx)(b.A, { targetElementRef: e9, shouldShow: e4 && !te, onDismiss: () => e6(!1) })
                        : null,
                ],
            }),
            t8 = (0, i.jsx)(g.A, {
                ...th,
                children: (0, i.jsxs)(tq, {
                    id: eb.Do,
                    "aria-labelledby": er ? eb.k1 : tQ ? eq(tY) : void 0,
                    "aria-describedby": tQ ? eY(tY) : void 0,
                    role: er ? "tabpanel" : void 0,
                    ref: er ? void 0 : tz,
                    className: r()(eZ.iE, { [eZ.r6]: er, [eZ.T2]: null != ep, [eZ.cB]: tl, [eZ.dp]: ti }),
                    children: [
                        tl
                            ? (0, i.jsx)("div", {
                                  ref: ts,
                                  className: eZ.TI,
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)("div", { className: eZ.Pt }),
                              })
                            : null,
                        tl
                            ? (0, i.jsxs)("div", {
                                  className: eZ.Wu,
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsxs)("div", {
                                          className: eZ.Zl,
                                          children: [
                                              (0, i.jsx)("div", { className: eZ.oS }),
                                              (0, i.jsx)("div", { className: eZ.Jt }),
                                          ],
                                      }),
                                      (0, i.jsxs)("div", {
                                          className: eZ.WL,
                                          children: [
                                              (0, i.jsx)("div", { className: eZ.OJ }),
                                              (0, i.jsx)("div", { className: r()(eZ.OJ, eZ.GR) }),
                                          ],
                                      }),
                                  ],
                              })
                            : null,
                        er ? null : t2,
                        (0, i.jsx)("div", {
                            className: eZ.Fb,
                            onScroll: nO,
                            onMouseLeave: nT,
                            onMouseMove: nk,
                            children:
                                tj && null != eA
                                    ? (0, i.jsxs)(l.Fragment, {
                                          children: [
                                              er ? t2 : null,
                                              (0, i.jsx)(en.Ay, {
                                                  ref: eK,
                                                  channel: e5,
                                                  pickerIntention: a,
                                                  config: eA,
                                                  primaryType: "emoji",
                                                  setUpsellConfigs: eS,
                                                  analyticsLocation: th,
                                                  closePopout: es,
                                                  isBurstReaction: tt,
                                                  messageId: ef,
                                              }),
                                              o,
                                          ],
                                      })
                                    : t5,
                        }),
                        tj
                            ? null
                            : (0, i.jsx)(eP, {
                                  className: eZ.jv,
                                  emojiListRef: eT,
                                  sectionDescriptors: tk,
                                  intention: a,
                                  channel: e5,
                                  fallbackGuildId: e8,
                                  pinnedPacks: e2,
                                  showOnlyUnicode: eE,
                                  onViewEmojiPacks: eL ? eG : void 0,
                                  onLeaveEmojiPacks: eD ? eV : void 0,
                                  isViewingEmojiPacks: eD,
                                  showEmojiPacksDiscovery: eW,
                                  onDismissEmojiPacksDiscovery: eB,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(_.f5, { value: tg, children: t8 });
    });
