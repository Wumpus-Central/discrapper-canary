(n.d(t, { A: () => nK }), n(321073));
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
    p = n(964486),
    I = n(765548),
    A = n(775602),
    y = n(793574),
    x = n(149468),
    j = n(688810),
    N = n(263775),
    C = n(379848),
    S = n(822123),
    _ = n(141862),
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
    ep = n(403581),
    eI = n(329921),
    eA = n(713517),
    ey = n(941971),
    ex = n(49999),
    ej = n(792996),
    eN = n(997758),
    eC = n(468785),
    eS = n(352412);
function e_(e) {
    let { onClick: t, listItemId: n, isSelected: s = !1, showDiscoveryDot: a, onDismissDiscovery: o } = e,
        c = ej.intl.string(eN.default["3D0GLv"]),
        u = (0, ea.rm)(n),
        d = l.useRef(null),
        { isHoveringOrFocusing: m } = (0, eA.A)(d);
    return (0, i.jsxs)(l.Fragment, {
        children: [
            (0, i.jsx)(eg.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, i.jsxs)("div", {
                    className: eS.HE,
                    children: [
                        (0, i.jsxs)(eE.D, {
                            innerRef: d,
                            ...u,
                            "aria-label": a ? `${c}, ${ej.intl.string(ej.t.y2b7CA)}` : c,
                            "aria-current": s ? "true" : void 0,
                            className: r()(eC.Vs, eC._V, { [eC.z]: s }),
                            onClick: function () {
                                (a && o(ex.i.TAKE_ACTION), t());
                            },
                            children: [
                                (0, i.jsx)("div", {
                                    className: eC.G3,
                                    children: (0, i.jsx)(ey.A, { selected: s, hovered: m }),
                                }),
                                (0, i.jsx)(ep.NitroWheelIcon, {
                                    size: "custom",
                                    width: 20,
                                    height: 20,
                                    color: "currentColor",
                                    className: eC.Yl,
                                }),
                            ],
                        }),
                        a ? (0, i.jsx)(eI.N, { className: eS.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: eC.me }),
        ],
    });
}
var ev = n(652215),
    eb = n(732139),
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
            category: a,
            handleCategorySelect: o,
            isWindowFocused: c,
            useReducedMotion: u,
            isViewingEmojiPacks: d,
        } = e,
        m = (0, ea.rm)(eT(n)),
        f = !d && t === n,
        h = !u && c,
        g = a.type === eb.s.GUILD ? a.guild : null,
        E = a.type === eb.s.PACK ? a.pack : null,
        p = a.type === eb.s.GUILD || a.type === eb.s.PACK ? null : a.id,
        I = r[n + 1],
        A = r[n - 1],
        y = null != E && null != A && A.type !== eb.s.PACK,
        x = null != E && I?.type !== eb.s.PACK,
        j = null != I && null != g && I.type !== eb.s.GUILD;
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
                            return (0, S.Nu)(e.id);
                        default:
                            return e.name;
                    }
                })(a),
                isSelected: f,
                isGlyph: null != p,
                listItemProps: m,
                onClick: () => {
                    (null != g &&
                        Q.default.track(ev.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                            location: s?.location,
                            tab: eR.kx.EMOJI,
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
                              isLocked: a.type === eb.s.GUILD && a.isNitroLocked,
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
            j || x ? (0, i.jsx)(eh.iQ, {}) : null,
        ],
    });
}
let eP = (e) => {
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
            showEmojiPacksDiscovery: p,
            onDismissEmojiPacksDiscovery: I,
        } = e,
        y = J.Om.useStore((e) => e.activeCategoryIndex),
        x = (0, T.cr)({ sectionDescriptors: s, emojiListRef: n }),
        j = l.useCallback(
            (e) => {
                (h?.(), x(e));
            },
            [h, x],
        ),
        N = (0, E.p)(),
        C = (0, S.ss)(a, o, { guildId: o?.guild_id ?? c }),
        _ = l.useMemo(() => (0, R.t)(m ? (0, S.CQ)() : C, u), [C, u, m]),
        v = l.useRef(null),
        b = (0, d.bG)([em.A], () => em.A.isFocused()),
        O = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        k = l.useMemo(
            () =>
                er().memoize(
                    (e, t) => {
                        let n = _[t];
                        if (null != n)
                            return (0, i.jsx)(
                                eL,
                                {
                                    activeIndex: y,
                                    analyticsContext: N,
                                    categories: _,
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
            [y, N, _, j, b, O, g],
        ),
        L = 65 * (null != f),
        P = l.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, i.jsx)(
                        e_,
                        { listItemId: ek, onClick: f, isSelected: g, showDiscoveryDot: p, onDismissDiscovery: I },
                        "view-emoji-packs",
                    );
                };
        }, [f, g, p, I]),
        w = l.useCallback(
            (e, t) => {
                let n = _[t],
                    i = _[t - 1],
                    l = _[t + 1];
                return n.type === eb.s.PACK
                    ? 52 + 13 * (Number(null != i && i.type !== eb.s.PACK) + Number(l?.type !== eb.s.PACK))
                    : n.type === eb.s.GUILD && null != l && l.type !== eb.s.GUILD
                      ? 65
                      : 52;
            },
            [_],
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
            _.forEach((l) => {
                l.type === eb.s.GUILD || l.type === eb.s.PACK
                    ? ((t += 1), (n += 1))
                    : l.type === eb.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let l = _.some((e) => e.type === eb.s.PACK) ? (_[0]?.type === eb.s.PACK ? 1 : 2) : 0,
                s = L + 52 * t + 13 + 13 * l;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: s, rowCountBySection: [e, n, i] };
        }, [_, L]),
        G = l.useCallback(() => v.current?.getSectionDescriptors()[2]?.offset.top ?? D, [D]),
        F = l.useCallback(
            (e) => {
                let t = _[e],
                    n = _[e + 1];
                return t?.type === eb.s.GUILD && null != n && n.type !== eb.s.GUILD;
            },
            [_],
        ),
        {
            railClassName: K,
            isShowingShortcut: V,
            updateScrollState: H,
            getScrollOffsetForIndex: $,
        } = (0, eh.gc)({
            categoryListRef: v,
            categoryCount: _.length,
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
        categories: _,
        listPadding: eh.yq,
        onScroll: H,
        renderCategoryListItem: k,
        renderSection: W,
        rowCount: _.length,
        categoryHeight: w,
        getScrollOffsetForIndex: $,
        rowCountBySection: U,
        navId: "emoji-picker-categories",
        itemIdPrefix: eO,
        renderListHeader: P,
        listHeaderHeight: L,
        children: (e) =>
            V
                ? (0, i.jsx)(eh.V$, { icon: eo.ReactionIcon, label: ej.intl.string(ej.t.dT0ctw), onClick: () => B(e) })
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
    eH = n(54939),
    e$ = n(48936);
let eB = (40 * eV.x.NORMAL) / 39;
function eW(e) {
    let { checked: t, hasNitro: n, onClick: s, buttonRef: a } = e,
        o = n ? [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [u, f] = (0, N.kn)(o),
        [h, g] = l.useState(!1),
        E = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        [p, I] = l.useState(null),
        [y, x] = l.useState(!1),
        j = l.useCallback(() => {
            (a.current?.classList.remove(e$.M5), I(null), x(!1));
        }, [a]),
        C = l.useRef(null);
    l.useEffect(() => {
        let e = C.current;
        if (null == p || null == e) return;
        let t = new MutationObserver(() => {
            null != e.querySelector("svg g") && x(!0);
        });
        return (t.observe(e, { childList: !0, subtree: !0 }), () => t.disconnect());
    }, [p]);
    let S = l.useRef(void 0);
    (l.useEffect(() => () => clearTimeout(S.current), []),
        l.useEffect(() => {
            u === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP &&
                (f(ex.i.DISMISS), (S.current = setTimeout(() => g(!0), 200)));
        }, [u, f]));
    let _ = h ? ej.intl.string(ej.t["Osi/uy"]) : t && n ? ej.intl.string(ej.t["5cRA/b"]) : ej.intl.string(ej.t.buV4av);
    return (0, i.jsx)(eF.u, {
        position: "top",
        title: h ? ej.intl.string(ej.t.ORK94p) : void 0,
        body: _,
        asset: (0, i.jsx)(ep.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: h,
        ariaHidden: !0,
        children: (0, i.jsxs)("div", {
            ref: a,
            className: r()(e$.iv, { [e$.M5]: null != p && y }),
            children: [
                null != p
                    ? (0, c.createPortal)(
                          (0, i.jsx)("div", {
                              ref: C,
                              className: e$.Nk,
                              style: { left: p.center.x, top: p.center.y },
                              "aria-hidden": !0,
                              children: (0, i.jsx)(
                                  eV.A,
                                  { className: "", effect: p.effect, emojiSize: eB, onComplete: j },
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
                    className: t ? eH.w : void 0,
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
                                      })(a.current),
                            l = a.current?.getBoundingClientRect();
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
var ez = n(307731),
    eX = n(876468);
function eZ(e) {
    return `${e}-title`;
}
function eq(e) {
    return `${e}-subtitle`;
}
let eY = function (e) {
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
            defaultSearchPlaceholder: p,
            isShowingSearchResults: I = !1,
        } = e,
        A = (0, en.vm)();
    return (0, i.jsxs)("div", {
        className: eX.wx,
        children: [
            null != n
                ? (0, i.jsxs)("div", {
                      className: eX.ev,
                      children: [
                          (0, i.jsx)(ew.D, { id: eZ(l), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, i.jsx)(eM.E, {
                              id: eq(l),
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: n.subtitle,
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eX.U1,
                children: [
                    (0, i.jsx)(eD.A, {
                        emojiListRef: r,
                        gridNavigatorId: eb.lq,
                        onKeyDown: a,
                        ref: o,
                        autoFocus: !0,
                        defaultSearchPlaceholder: p ?? (0, S.wT)(s, c),
                        activeDescendant: I ? A : void 0,
                    }),
                    s === ez.EmojiIntention.REACTION
                        ? (0, i.jsx)(eW, { checked: c, hasNitro: u, onClick: d, buttonRef: m })
                        : null,
                    h ? (0, i.jsx)(eU.A, { options: { type: "emoji", showSortOptions: g } }) : null,
                    s !== ez.EmojiIntention.NO_CUSTOM_EMOJI && f
                        ? (0, i.jsx)(eG.A, { channel: t, closePopout: E })
                        : null,
                ],
            }),
        ],
    });
};
var eQ = n(148960),
    e0 = n(607399),
    e1 = n(393001),
    e2 = n(123292),
    e3 = n(646514),
    e5 = n(765178),
    e4 = n(331322),
    e8 = n(537652),
    e6 = n(962125),
    e9 = n(856459),
    e7 = n(240864),
    te = n(526292),
    tt = n(89366),
    tn = n(694080),
    ti = n(82498),
    tl = n(202639),
    ts = n(414872),
    tr = n(521440),
    ta = n(690521),
    to = n(448645),
    tc = n(240248),
    tu = n(814174),
    td = n(546117),
    tm = n(37925),
    tf = n(182694),
    th = n(914374),
    tg = n(612324),
    tE = n(462887),
    tp = n(559106),
    tI = n(304072),
    tA = n(736653),
    ty = n(189551),
    tx = n(594061),
    tj = n(771104),
    tN = n(425763),
    tC = n(442433),
    tS = n(7584),
    t_ = n(147421),
    tv = n(71393),
    tb = n(723702),
    tR = n(109365),
    tO = n(140735),
    tT = n(336615),
    tk = n(486020),
    tL = n(348601);
let tP = er().memoize(
        (e) =>
            `${e * ez.he.NonDiversityPerRow}px ${e * Math.ceil(tS.Ay.numNonDiversitySprites / ez.he.NonDiversityPerRow)}px`,
    ),
    tw = er().memoize(
        (e) => `${e * ez.he.DiversityPerRow}px ${e * Math.ceil(tS.Ay.numDiversitySprites / ez.he.DiversityPerRow)}px`,
    ),
    tM = new Set(),
    tD = new Set(),
    tU = new Set(),
    tG = l.memo(function (e) {
        let t,
            { emoji: s, size: r, surrogateCodePoint: a, allowAnimatedEmoji: o, "aria-label": c } = e,
            u = s.type === w.i.UNICODE && !0 === s.useSpriteSheet ? s : null,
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
                            : (tU.add(e),
                              tM.has(d) ||
                                  tD.has(d) ||
                                  (tD.add(d),
                                  !(async function (e) {
                                      let t = new Image();
                                      ((t.src = e),
                                          await Promise.allSettled([t.decode()]),
                                          tD.delete(e),
                                          tM.add(e),
                                          tU.forEach((e) => e()));
                                  })(d)),
                              () => {
                                  tU.delete(e);
                              }),
                    [d],
                )),
                l.useSyncExternalStore(t, () => null == d || tM.has(d)));
        if (null != u && null != d) {
            let e, t, n, l;
            return (0, i.jsx)("div", {
                className: tL.x,
                style:
                    ((e = u.index ?? 0),
                    (n = (-e % (t = u.hasDiversity ? ez.he.DiversityPerRow : ez.he.NonDiversityPerRow)) * r),
                    (l = -Math.floor(e / t) * r),
                    {
                        backgroundImage: `url('${d}')`,
                        backgroundPosition: `${n}px ${l}px`,
                        backgroundSize: u.hasDiversity ? tw(r) : tP(r),
                        height: r,
                        width: r,
                    }),
                [tT.J]: !m || void 0,
                children: (0, i.jsx)(tO.A, { children: c }),
            });
        }
        let f = null == s.id ? s.url : tk.Ay.getEmojiURL({ id: s.id, animated: o && s.animated, size: 48 });
        return null == f ? null : (0, i.jsx)(tT.A, { "aria-label": c, src: f, size: r, alt: (0, ta.N)(s) ?? "" }, f);
    });
var tF = n(196765),
    tK = n(683071),
    tJ = n(817281),
    tV = n(627167),
    tH = n(522174),
    t$ = n(429107);
let tB = (0, tF.v)(() => ({ notice: null }));
function tW() {
    tB.setState({ notice: null });
}
function tz() {
    (tJ.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: tV.h.DEFAULT }), tW());
}
function tX(e) {
    let { className: t } = e,
        n = tB((e) => e.notice),
        [s, a] = l.useState(n);
    (null != n && n !== s && a(n),
        l.useEffect(() => {
            if (null == n) return;
            let e = setTimeout(tW, 5e3);
            return () => clearTimeout(e);
        }, [n]),
        l.useEffect(() => tW, []));
    let o = null == n,
        c = s?.reason ?? "outside-favorites";
    return (0, i.jsx)("div", {
        className: r()(t$.l, t, { [t$.t]: o }),
        "aria-hidden": o,
        children: (0, i.jsx)(tK.w, {
            type: "info",
            role: "status",
            hidden: o,
            message: ej.intl.string("sort" === c ? tH.default.zkXn2B : tH.default.jRSNUe),
            action: "sort" === c ? { text: ej.intl.string(tH.default["4w8hVb"]), onClick: tz } : void 0,
            onDismiss: tW,
        }),
    });
}
var tZ = n(126600),
    tq = n(840508),
    tY = n(204581),
    tQ = n(352944);
let t0 = "EXPRESSION_PICKER_FAVORITE_EMOJI",
    t1 = "data-expression-reorder-row",
    t2 = "--custom-emoji-reorder-column-pitch",
    t3 = "--custom-emoji-reorder-row-pitch",
    t5 = `var(${t2}, 100%)`,
    t4 = `var(${t3}, 100%)`,
    t8 = (0, tF.v)(() => ({ drag: null }));
function t6() {
    null != t8.getState().drag && t8.setState({ drag: null });
}
function t9(e, t) {
    let { drag: n } = t8.getState(),
        i = Math.max(0, Math.min(e, t - 1));
    null != n && n.toIndex !== i && t8.setState({ drag: { ...n, toIndex: i } });
}
function t7(e) {
    let t = e.closest(`[${tf.uQ}]`);
    return Array.from(t?.querySelectorAll(`[${t1}]`) ?? []);
}
function ne(e, t) {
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
function nt(e, t) {
    let n = t[t8.getState().drag?.toIndex ?? -1];
    null != n && (0, h.Sx)(e.emoji, n);
}
var nn = n(814750),
    ni = n(510366),
    nl = n(310774);
function ns(e) {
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
            allowAnimatedEmoji: p,
            inNitroLockedSection: I,
            ref: A,
            ...y
        } = e,
        x = (0, d.bG)([tv.A], () => (t.type === w.i.GUILD ? tv.A.getGuild(t.guildId) : void 0), [t]),
        j = (0, ta.N)(t);
    x?.name != null && (j = ej.intl.formatToPlainString(ej.t["nXv4/B"], { names: j, guildName: x.name }));
    let N = n ? ej.intl.formatToPlainString(ej.t["9FI9Z0"], { names: j }) : j,
        C = o ? `${N}, ${ej.intl.string(tH.default.q1D42l)}` : N,
        S = o && !I;
    return (0, i.jsx)(tp.vN, {
        children: (0, i.jsxs)("button", {
            ...y,
            className: r()(nl._X, ni._, {
                [nl.lG]: l,
                [nl.Lh]: s,
                [nl.Bx]: a,
                [nl.XC]: f,
                [nl.O2]: h,
                [nl.lT]: m,
                [nn.O]: S,
                [nl.TV]: c,
            }),
            "data-dnd-name": u ? j : void 0,
            "data-type": H.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: A,
            children: [
                (0, i.jsx)(tG, { "aria-label": C, emoji: t, size: g, surrogateCodePoint: E, allowAnimatedEmoji: p }),
                S ? (0, i.jsx)(tR.A, {}) : null,
            ],
        }),
    });
}
function nr(e) {
    let { ref: t, cellIndex: n, reorderRow: s, isDragging: r, ...a } = e,
        o = (function (e, t, n) {
            let { emojis: i, reorderableCount: s } = n,
                r = l.useRef(null),
                [, a, o] = (0, tZ.i)(
                    () => ({
                        type: t0,
                        item: () => {
                            let n = r.current?.closest(`[${t1}]`);
                            if (null != n) {
                                let e = t7(n);
                                !(function (e, t, n) {
                                    let i = t.closest(`[${tf.uQ}]`);
                                    if (null == i) return;
                                    let l = e.indexOf(t),
                                        s = e[l + 1] ?? e[l - 1],
                                        r = null == s ? t.offsetHeight : Math.abs(s.offsetTop - t.offsetTop);
                                    (i.style.setProperty(t2, `${n}px`), i.style.setProperty(t3, `${r}px`));
                                })(e, n, ne(e, n).pitch);
                            }
                            return (t8.setState({ drag: { emoji: e, fromIndex: t, toIndex: t } }), { emoji: e });
                        },
                        end: t6,
                    }),
                    [e, t],
                );
            l.useEffect(() => {
                o((0, tQ.n)());
            }, [o]);
            let [, c] = (0, tq.H)(
                () => ({
                    accept: t0,
                    canDrop: (t) => (0, tN.ny)() && t.emoji !== e,
                    hover: () => {
                        let { drag: e } = t8.getState();
                        null != e && (0, tN.ny)() && t9(t > e.fromIndex ? t - 1 : t, s);
                    },
                    drop: (e) => nt(e, i),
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
        c = (0, tN.VU)(),
        u = (0, tg.A)(o, t ?? null);
    return (0, i.jsx)(ns, { ...a, ref: u, isReorderable: !0, isDragging: r, isCarried: !0 === r && !c });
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
        (0, i.jsx)(ns, {
            ...n,
            isShaking: s,
            draggable: !0,
            onDragStart: (e) => {
                (e.preventDefault(), r(!0), tB.setState({ notice: { reason: t, shownAt: Date.now() } }));
            },
        })
    );
}
function no(e) {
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
            getEmojiItemProps: p,
            isMediumSize: I,
            isLargeSize: y,
            pulseItemKey: x,
            allowAnimatedEmoji: j,
            setPulseItemKey: N,
            messageId: C,
            isBurstReaction: S,
            rowPosition: _,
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
            let n = t8((n) => {
                    var i, l;
                    return null == n.drag || t <= 0
                        ? null
                        : ((i = n.drag.fromIndex),
                          (l = n.drag.toIndex),
                          e === i ? l : i < l ? (e > i && e <= l ? e - 1 : e) : e >= l && e < i ? e + 1 : e);
                }),
                i = t8((t) => null != t.drag && t.drag.fromIndex === e),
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
                    let e = { transform: `translate(calc(${t5} * ${a}), calc(${t4} * ${o}))` };
                    return null == d
                        ? e
                        : {
                              ...e,
                              "--custom-emoji-reorder-wrap-from-x": `calc(${t5} * ${d.fromColumn})`,
                              "--custom-emoji-reorder-wrap-from-y": `calc(${t4} * ${d.fromRow})`,
                              "--custom-emoji-reorder-wrap-to-x": `calc(${t5} * ${a})`,
                              "--custom-emoji-reorder-wrap-to-y": `calc(${t4} * ${o})`,
                              "--custom-emoji-reorder-wrap-exit-x": `calc(${t5} * ${0.5 * d.exit})`,
                          };
                }, [a, o, d]);
            return { isDragging: i, isShifting: s, wrapRunId: d?.runId ?? null, style: m };
        })($, R?.columnCount ?? 0),
        z = r()({
            [nl.D1]: B.isShifting,
            [nl.Z]: null != B.wrapRunId && B.wrapRunId % 2 == 1,
            [nl.ub]: null != B.wrapRunId && B.wrapRunId % 2 == 0,
        });
    function X() {
        f.current || h.current || u(t);
    }
    let { ref: Z, tabIndex: q, onFocus: Y, ...Q } = p(F, o) ?? {},
        ee = {
            ref: Z,
            emoji: D,
            isFavorite: L.isFavoriteEmojiWithoutFetchingLatest(D),
            isLargeSize: y,
            isMediumSize: I,
            isInspected: a,
            isDisabled: G,
            showPulse: x === s,
            allowAnimatedEmoji: j,
            onFocus: Y ?? X,
            onMouseMove: X,
            onClick: (e) => {
                if (null != M.current && null != _ && null != C && !e.shiftKey && null != D.name && S && !k && j) {
                    let e = null == D.id ? tS.Ay.convertNameToSurrogate(D.name) : D.name,
                        t = M.current.getBoundingClientRect();
                    ((t.x = _.x + (F + 1) * U), T(`${F}:${o}`), (0, t_.h)(C, e, D.id, t));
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
                (0, tC.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(n.bind(n, 233503));
                    return (t) => (0, i.jsx)(e, { ...t, showFavoriteOnly: D.type === w.i.PACK });
                });
            },
            tabIndex: q,
            columnIndex: F,
            rowIndex: o,
            size: U,
            surrogateCodePoint: E,
            inNitroLockedSection: v,
        },
        et =
            O !== `${F}:${o}`
                ? null != H
                    ? (0, i.jsx)(na, { ...ee, reason: H })
                    : V && null != R
                      ? (0, i.jsx)(nr, { ...ee, cellIndex: $, reorderRow: R, isDragging: B.isDragging })
                      : (0, i.jsx)(ns, { ...ee })
                : null;
    return (0, l.createElement)(
        "li",
        { ...Q, key: s, ref: M, className: "" === z ? void 0 : z, style: B.style },
        g
            ? (0, i.jsx)(eg.m, {
                  text: ej.intl.formatToPlainString(ej.t.glqNsf, { key: (0, tb.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: et,
              })
            : et,
    );
}
let nc = { emojis: [], reorderableCount: 0 },
    nu = (e) => {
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
                channelGuildId: p,
                category: I,
                messageId: A,
                isBurstReaction: y,
                inNitroLockedSection: x,
                canReorderFavorites: j,
                reorderRow: N,
                handleScrollUpOnSectionCollapse: C,
            } = e,
            S = n(619508),
            _ = n(404828),
            v = n(600003),
            b = n(318121),
            R = n(443336),
            O = n(258901),
            k = n(135974),
            L = n(8013),
            P = (0, tA.Ay)(),
            M = J.Om.getState(),
            [D, U] = l.useState(M.inspectedExpressionPosition),
            [G, K] = (0, tI.A)(null, 300),
            V = l.useRef(null),
            H = (function (e) {
                let { emojis: t, reorderableCount: n } = e,
                    i = l.useRef(null),
                    [, s] = (0, tq.H)(
                        () => ({
                            accept: t0,
                            canDrop: () => !(0, tN.ny)(),
                            hover: (e, t) => {
                                let l = t.getClientOffset(),
                                    s = i.current;
                                null != l &&
                                    null != s &&
                                    t9(
                                        (function (e, t, n) {
                                            let i = t7(e),
                                                l = (function (e, t, n) {
                                                    for (let t of e) {
                                                        let { top: e, bottom: i } = t.getBoundingClientRect();
                                                        if (n >= e && n < i) return t;
                                                    }
                                                    return t;
                                                })(i, e, n),
                                                s = Number(l.getAttribute(t1)),
                                                { left: r } = l.getBoundingClientRect(),
                                                { start: a, cellWidth: o, pitch: c } = ne(i, l);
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
                            drop: (e) => nt(e, t),
                        }),
                        [t, n],
                    );
                return l.useCallback(
                    (e) => {
                        ((i.current = e), s(e));
                    },
                    [s],
                );
            })(N ?? nc),
            $ = (0, tg.A)(V, null == N ? null : H);
        (l.useEffect(
            () =>
                J.Om.subscribe(
                    (e) => e.inspectedExpressionPosition,
                    (e) => U(e),
                ),
            [],
        ),
            l.useEffect(() => {
                tx.bW.loadIfNecessary();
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
                                ? (0, tE.M)(P)
                                    ? O
                                    : L
                                : (0, tE.M)(P)
                                  ? S
                                  : _
                            : c
                              ? (0, tE.M)(P)
                                  ? R
                                  : k
                              : (0, tE.M)(P)
                                ? v
                                : b,
                        g = ej.intl.string(e.sectionCollapsedToThreeRows ? ej.t.NZI2Zk : ej.t["/K2RDH"]);
                    return (function () {
                        let {
                                onMouseEnter: n,
                                onMouseLeave: s,
                                handleSelect: a,
                                icon: c,
                                ariaLabel: d,
                                shouldShowRoundHighlight: g,
                            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            { visibleRowIndex: E, columnIndex: p } = e,
                            { ref: I, tabIndex: A, onFocus: y, ...x } = u(p, h) ?? {},
                            j = z(E, p);
                        function N() {
                            m.current || f.current || o(e);
                        }
                        return (0, l.createElement)(
                            "li",
                            { ...x, key: t },
                            (0, i.jsx)(tp.vN, {
                                children: (0, i.jsx)("button", {
                                    "aria-label": d,
                                    ref: I,
                                    className: r()(nl._X, {
                                        [nl.lG]: B,
                                        [nl.Lh]: W,
                                        [nl.Bx]: j && !g,
                                        [nl.TV]: G === t,
                                    }),
                                    onFocus: y ?? N,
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
                                    (0, ty.G)(e.guildId),
                                    e.sectionCollapsedToThreeRows || C(),
                                    Q.default.track(ev.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                        collapsed: e.sectionCollapsedToThreeRows,
                                        guild_id: e.guildId,
                                    })));
                        },
                        icon: (0, i.jsx)("img", { className: nl.Kk, src: d, alt: "" }),
                        ariaLabel: g,
                        shouldShowRoundHighlight: !0,
                    });
                }
                case T.bm.EMOJI: {
                    let { columnIndex: n, visibleRowIndex: l } = e,
                        s = z(l, n);
                    return (0, i.jsx)(
                        no,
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
                [t1]: N?.firstCellIndex,
                className: r()(nl.ND, { [nl.HO]: B, [nl.X$]: W }),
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
                  className: nl.Ng,
                  children: [
                      (0, i.jsx)("div", { className: r()(nl.V6, { [nl.$3]: 0 === q.length }), children: Z(q) }),
                      (0, i.jsxs)("div", {
                          className: nl.bc,
                          children: [
                              (0, i.jsx)("div", {
                                  className: r()(nl.eE, { [nl.eM]: 1 === Y.length, [nl.Wk]: q.length > 0 }),
                                  children: Z(Y),
                              }),
                              (0, i.jsxs)("div", {
                                  className: r()(nl.lD, { [nl.EI]: B, [nl.qU]: W, [nl.Wk]: q.length > 0 }),
                                  children: [
                                      (0, i.jsx)(tj.A, { foreground: nl.rI }),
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
var nd = n(750506),
    nm = n(815807),
    nf = n(268463);
function nh() {
    let e,
        t,
        n,
        s,
        r,
        {
            emoji: a,
            getPointer: o,
            settlePointerOutside: c,
        } = ((e = (0, tN.VU)()),
        (t = t8((e) => e.drag?.emoji ?? null)),
        (n = (0, tY.u)().getMonitor()),
        (s = l.useCallback(() => n.getClientOffset(), [n])),
        (r = l.useCallback(() => {
            let { drag: e } = t8.getState();
            null != e &&
                e.toIndex !== e.fromIndex &&
                0 === n.getTargetIds().length &&
                t8.setState({ drag: { ...e, toIndex: e.fromIndex } });
        }, [n])),
        l.useEffect(() => t6, []),
        { emoji: e ? null : t, getPointer: s, settlePointerOutside: r }),
        u = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        m = l.useRef(null),
        f = l.useMemo(() => {
            if (null == a) return null;
            let { id: e, name: t, animated: n } = (0, nm.jq)(a);
            return (0, ta.Ez)({ id: e, name: t, animated: n }, 96);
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
        : (0, i.jsx)(nd.Ay, {
              children: (0, i.jsx)("div", {
                  ref: m,
                  className: nf.q,
                  style: { opacity: 0 },
                  "aria-hidden": !0,
                  children: (0, i.jsx)("img", { className: nf.Z, src: f, alt: "" }),
              }),
          });
}
var ng = n(682901),
    nE = n(650583),
    np = n(524177),
    nI = n(703305),
    nA = n(315584);
let ny = 0;
function nx() {
    0 !== ny && (window.cancelAnimationFrame(ny), (ny = 0));
}
let nj = e9.D + (0, tc.xI)(e3.A.space.PX_10),
    nN = nj + 8,
    nC = l.memo(function (e) {
        let t,
            n,
            s,
            {
                diversitySurrogate: a,
                emojiGrid: o,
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
                collapsedSections: N,
                setCollapsedSections: C,
                getEmojiItemProps: _,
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
                                  className: r()(nA.cn, { [nA.tY]: U }),
                                  onKeyDown: (e) => {
                                      e.key !== nE.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(e9.A, { onViewEmojiPacks: h, onDismiss: K }),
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
            { analyticsLocations: el } = (0, j.Ay)(),
            [es, ea] = l.useState(!1),
            {
                listPadding: eo,
                renderRow: ec,
                renderSection: ed,
                renderSectionHeader: em,
                renderSectionFooter: eh,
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
                        isBurstReaction: j,
                        canReorderFavorites: N,
                        emojiListRef: C,
                        hasListHeader: _,
                    } = e,
                    v = (0, E.p)(),
                    b = l.useMemo(() => ("" !== n ? e1.A.convert.toCodePoint(n) : ""), [n]),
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
                    } = (0, tf.Ay)({ listRef: C, collapsedSections: t, setCollapsedSections: f }),
                    M = l.useCallback(
                        function (e) {
                            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                n = m.findIndex((t) => t.sectionId === e),
                                i = k(e, n);
                            null != t &&
                                Q.default.track(ev.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                    location: v.location,
                                    tab: eR.kx.EMOJI,
                                    collapsed: !i,
                                    guild_id: t.id,
                                });
                        },
                        [v, m, k],
                    ),
                    D = l.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === T.bm.EMOJI ? (0, ta.N)(e.emoji) : e.name;
                        (nx(),
                            (ny = window.requestAnimationFrame(() => {
                                (J.Om.setInspectedExpressionPosition(t, n, H.t.MOUSE_EVENT),
                                    J.Om.setSearchPlaceholder(i),
                                    (ny = 0));
                            })));
                    }, []),
                    U = (0, d.bG)([W.HP], () => W.HP.hasHotspot(W._2.FAVORITE_EMOJI_TOOLTIP), []),
                    G = l.useMemo(() => {
                        if (!N) return null;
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
                    }, [N, s]),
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
                                    nu,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: a,
                                        surrogateCodePoint: b,
                                        onInspect: D,
                                        onSelect: o,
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
                        [s, m, a, b, D, o, h, g, p, I, A, U, y, x, j, N, G, C],
                    );
                l.useEffect(() => () => F.cache?.clear?.(), [F]);
                let K = l.useMemo(
                        () =>
                            er().memoize((e) => {
                                let t = m[e];
                                if (null == t) return;
                                let { guild: n, pack: l, categoryId: s, type: a, sectionId: o } = t;
                                if (a === eb.s.SEARCH_RESULTS) return;
                                let u = (function (e) {
                                        let { type: t, guild: n, categoryId: l } = e;
                                        return t === eb.s.PACK
                                            ? (0, i.jsx)(ep.NitroWheelIcon, {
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
                                                        className: np.I4,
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
                                null != s && (d = (0, S.Nu)(s, n?.name));
                                let f = L(o),
                                    h = w(o),
                                    g =
                                        h.isVisible && null != t.previewEmojis
                                            ? (0, i.jsx)(th.A, {
                                                  emojis: t.previewEmojis,
                                                  totalCount: t.count,
                                                  className: h.className,
                                              })
                                            : null,
                                    E =
                                        a === eb.s.PACK
                                            ? (0, i.jsx)(e2.Q, {
                                                  text: ej.intl.string(eN.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${ej.intl.string(eN.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== nE.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    td.A,
                                    {
                                        className: r()(np.ln, nI.bV),
                                        icon: u,
                                        isCollapsed: f,
                                        collapsedPreview: g,
                                        isPreviewShown: h.isVisible,
                                        onClick: () => M(o, n),
                                        trailing: E,
                                        children: d,
                                    },
                                    o,
                                );
                            }),
                        [m, L, w, M, c],
                    ),
                    V = (0, te.k0)(),
                    $ = l.useCallback(
                        (e, n) => {
                            let l = m[e],
                                s = O(e),
                                a = R(e),
                                o = 0 === e ? l.isNitroLocked : O(e - 1),
                                c = l.type === eb.s.PACK && 0 === l.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    [tf.uQ]: e,
                                    className: r()(nA.Wy, np.uW, P(l.sectionId), {
                                        [nA.YD]: e === m.length - 1,
                                        [nA.jl]: t.has(l.sectionId) || c,
                                        [nI.ES]: l.isNitroLocked,
                                        [nI.yW]: o,
                                        [nI.Mk]: a,
                                        [nA.T5]: s || a,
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
                                          { [tf.zZ]: !0, children: (0, i.jsx)(ts.a, {}) },
                                          "nitro-start-divider",
                                      )
                                    : (0, i.jsx)(tm.p, {}, "nitro-start-divider")
                                : R(e)
                                  ? (0, i.jsx)(tm.v, {}, "nitro-end-divider")
                                  : null,
                        [O, R, V],
                    ),
                    z = l.useCallback((e) => (O(e) ? 41 : 33 * !!R(e)), [O, R]);
                return {
                    listPadding: l.useMemo(() => ["" === u || _ ? 0 : 8, 0, 72, 0], [u, _]),
                    renderRow: F,
                    renderSection: $,
                    renderSectionHeader: K,
                    renderSectionFooter: B,
                    sectionHeaderHeight: l.useCallback((e) => 40 * (m[e].type !== eb.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: z,
                };
            })({
                collapsedSections: N,
                diversitySurrogate: a,
                emojiGrid: o,
                emojiSize: u,
                onEmojiSelect: m,
                onRemovePack: f,
                searchQuery: D,
                sectionDescriptors: A,
                setCollapsedSections: C,
                getEmojiItemProps: _,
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
            eI = (0, $.Fk)({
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
                let t = e.querySelectorAll(`.${CSS.escape(nI.ES)}`),
                    n = e.querySelector(`.${CSS.escape(nI.yW)}`);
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
        let eA = l.useCallback(
                (e) => {
                    (eI(e),
                        nS({
                            emojiListRef: c,
                            sectionDescriptors: A,
                            scrollTop: e,
                            searchQuery: D,
                            setShowUpsell: ea,
                        }));
                },
                [eI, c, A, D, ea],
            ),
            ey = A.length > 0;
        (l.useEffect(() => {
            es &&
                (Q.default.track(ev.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: ng.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: ei,
                    location_stack: el,
                }),
                (0, tn.sq)(ev.U7l.PREMIUM_UPSELL_VIEWED, el, () => (0, ti.uq)(ng.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [ei, el, es]),
            l.useEffect(() => {
                "" !== D && ea(!1);
            }, [D]));
        let ex = l.useRef(null);
        l.useEffect(
            () => (
                clearTimeout(ex.current),
                (ex.current = setTimeout(() => {
                    (ey
                        ? e5.O.announce(ej.intl.string(ej.t.uZ4F2O), "polite")
                        : e5.O.announce(ej.intl.string(ej.t.IxxiKF), "assertive"),
                        (ex.current = null));
                }, 200)),
                () => {
                    clearTimeout(ex.current);
                }
            ),
            [ey, D],
        );
        let eC = (0, i.jsx)(eM.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: ej.intl.string(ej.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: nA.AD,
            children: [
                ey
                    ? (0, i.jsx)(e6.A, {
                          role: "none presentation",
                          className: nA.p_,
                          listPadding: eo,
                          renderListHeader: G ? B : void 0,
                          listHeaderHeight: G ? F : void 0,
                          onScroll: eA,
                          renderRow: ec,
                          renderSection: ed,
                          renderSectionHeader: em,
                          renderSectionFooter: eh,
                          rowCount: b,
                          rowCountBySection: x,
                          rowHeight: u + 8 + 2,
                          sectionHeaderHeight: eg,
                          sectionFooterHeight: eE,
                          stickyHeaders: !0,
                          ref: c,
                      })
                    : G
                      ? (0, i.jsxs)(e4.B, {
                            className: nA.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [B(), (0, i.jsx)(e8.A, { message: eC, className: nA.XE })],
                        })
                      : (0, i.jsx)(e8.A, { message: eC, className: nA.BZ }),
                P ? (0, i.jsx)(nh, {}) : null,
                en || e0.Fr
                    ? null
                    : (0, i.jsx)(tu.A, {
                          children: (0, i.jsx)(tl.d, {
                              className: nI.Kv,
                              showUpsell: es,
                              text:
                                  ((n = (0, to.Dd)(ng.PremiumTypes.TIER_2)),
                                  ej.intl.format(ej.t.gMVjeS, {
                                      nitroTierName: n,
                                      onClick: () => {
                                          I({ type: T.a2.PREMIUM, emojiDescriptor: void 0 });
                                      },
                                  })),
                              button: ((s = (0, tt.qD)()), (0, to.LE)(s, ng.pe.TIER_2) ?? ej.intl.string(ej.t.BmJkbd)),
                              buttonAnalyticsObject: { section: ev.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, i.jsx)(tr.l, {
                                  size: "sm",
                                  className: nI.ij,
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
                (0, e7.s)({ listRef: t, searchQuery: l, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var n_ = n(580055);
let nv = eb.as.MEDIUM,
    nb = new Set([eb.s.GUILD, eb.s.PACK, eb.s.UNICODE, eb.s.FAVORITES, eb.s.RECENT]);
function nR(e) {
    return e.stopPropagation();
}
function nO() {
    (nx(), (0, et.Uf)(J.Om));
}
function nT(e) {
    (0, et.J2)(e) && nO();
}
function nk(e, t) {
    J.Om.setInspectedExpressionPosition(e, t, H.t.GRID_NAVIGATOR_EVENT);
}
let nL = [
        { name: "--custom-burst-pulse-travel", syntax: "<angle>", inherits: !0, initialValue: "0deg" },
        { name: "--custom-burst-pulse-spread", syntax: "<angle>", inherits: !0, initialValue: "16deg" },
        { name: "--custom-burst-pulse-depth", syntax: "<length>", inherits: !0, initialValue: "16px" },
        { name: "--custom-burst-pulse-color", syntax: "<color>", inherits: !0, initialValue: "#b88cf5" },
    ],
    nP = !1;
function nw(e) {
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
            className: r()(eX.TI, n),
            style: a ?? void 0,
            "aria-hidden": !0,
            children: (0, i.jsx)("div", { className: eX.Pt }),
        })
    );
}
let nM = o()(S.bo, 200),
    nD = o()(S.Wi, 200),
    nU = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nG = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nF = [],
    nK = l.memo(function (e) {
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
                analyticsOverride: em = nU,
                messageId: ef,
                showAddEmojiButton: eh,
                showOptionsButton: eg,
                showOnlyUnicode: eE = !1,
                headerLead: ep,
                ref: eI,
                combinedSearch: eA,
                defaultSearchPlaceholder: ey,
                isViewingEmojiPacks: ej,
                onViewEmojiPacksChange: eN,
                upsellContainer: eC,
            } = e,
            [eS, e_] = l.useState(null),
            eR = l.useRef(""),
            eO = (0, V.RQ)((e) => e.searchQuery),
            eT = l.useRef(null),
            ek = l.useRef(null),
            eL = l.useRef(null),
            ew = (0, M.H)("emoji_picker") && !eE && (0, R.z)(o);
        l.useEffect(() => {
            ew && (0, D.Fp)();
        }, [ew]);
        let [eM, eD] = l.useState(!1),
            eU = ew && (ej ?? eM),
            eG = eN ?? eD,
            eF = l.useCallback(() => {
                ((0, V.Ri)(""), eG(!0));
            }, [eG]),
            eK = l.useRef(null),
            eJ = l.useRef(null),
            eV =
                ((t = l.useRef(!1)),
                (n = l.useCallback(() => {
                    t.current = eK.current?.contains(document.activeElement) === !0;
                }, [eK])),
                (s = l.useRef(eU)),
                l.useEffect(() => {
                    (s.current && !eU && t.current && eL.current?.focus(), (t.current = !1), (s.current = eU));
                }, [eU, eL]),
                n),
            eH = l.useCallback(() => {
                (eV(), eG(!1));
            }, [eV, eG]),
            [e$, eB] = (0, N.kn)(ew && !eU ? nG : nF),
            eW = e$ === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            e0 = l.useCallback(
                (e) => {
                    (e === ex.i.USER_DISMISS && eL.current?.focus(), eB(e));
                },
                [eB],
            ),
            e1 = l.useCallback((e) => {
                (eL.current?.focus(), (0, D.M5)(e));
            }, []),
            e2 = (0, G.A)(ew),
            e3 = (0, d.bG)([q.A], () => (null == et && null != ec ? q.A.getDefaultChannel(ec) : null), [et, ec]),
            e5 = et ?? e3,
            e4 = e5?.getGuildId() ?? ec ?? null,
            [e8, e6] = l.useState(!1),
            e9 = l.useRef(null),
            e7 = Y.default.getCurrentUser(),
            te = (0, ee.ki)(e7),
            tt = e8 && te,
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
                if (!nP && "u" > typeof CSS && null != CSS.registerProperty)
                    for (let e of ((nP = !0), nL))
                        try {
                            CSS.registerProperty(e);
                        } catch {
                            continue;
                        }
            })();
        let ts = l.useRef(null),
            [tr, ta] = l.useState(null);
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
                let e = ek.current?.getScrollerNode();
                if (null == e) return void ta(null);
                let t = e.getBoundingClientRect().top,
                    n = e.scrollTop > 0 ? e.querySelectorAll(`.${CSS.escape(np.ln)}`) : [],
                    i = null;
                for (let e of n) {
                    let n = e.getBoundingClientRect();
                    n.top <= t + 1 && n.bottom > t && (i = e);
                }
                ta(i);
            }
        }, [tl]);
        let { location: to } = (0, E.p)(),
            { page: tc, section: tu, object: td, openPopoutType: tm, popoutLocation: tf } = em,
            th = l.useMemo(() => ({ ...to, section: tu ?? ev.JJy.EMOJI_PICKER_POPOUT }), [to, tu]),
            { analyticsLocations: tg } = (0, j.Ay)(y.A.EMOJI_PICKER),
            tE = (0, n_.M)(o, e4, eE),
            tp = (0, d.bG)([X.Ay], () => X.Ay.emojiPickerSortOrder),
            tI = tE ? tp : tV.h.DEFAULT,
            tA = (0, d.bG)([P.Ay], () =>
                (0, el.P5)(tI)
                    ? o === ez.EmojiIntention.REACTION
                        ? P.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : P.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : el.Bi,
            ),
            ty = l.useCallback((e, t) => (nb.has(t.type) ? (0, n_.A)(e, tI, tA) : e), [tI, tA]),
            { diversitySurrogate: tx } = (0, d.cf)([P.Ay], () => ({ diversitySurrogate: P.Ay.diversitySurrogate })),
            tj = null != eA,
            tN = tj && "" !== eO,
            tC = (0, S.sL)(tj ? "" : eO, e5, o, eE),
            tS = l.useCallback(() => eL.current?.focus(), [eL]);
        (0, ei.A)(tN, tS);
        let t_ = null == tC ? 0 : tC.locked.length + tC.unlocked.length,
            tv = Z.iM.useSetting(),
            tb = l.useMemo(() => new Set(tv), [tv]),
            tR = l.useCallback((e) => {
                Z.iM.updateSetting(Array.from(e));
            }, []),
            tO = (0, $.oV)({
                gridWrapperRef: eT,
                containerWidth: eo,
                showingEmptyState: tN,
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
                fallbackGuildId: e4,
                channel: e5,
                pickerIntention: o,
                emojiSearchResults: tC,
                collapsedSections: tb,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: nv,
                pinnedPacks: e2,
                showOnlyUnicode: eE,
                sortSectionEmojis: tI === tV.h.DEFAULT ? void 0 : ty,
            }),
            { newlyAddedEmojis: tw } = (0, v.A)(e4, o);
        (0, _.y)({ intention: o, isBurstReaction: e8, analyticsObject: td });
        let tM = l.useCallback(() => {
            let e = tw.length > 0 ? tw[0].id : null;
            ((0, K.uV)(e4, e), (0, _.A)({ intention: o, isBurstReaction: e8, analyticsObject: td }));
        }, [tw, e4, o, e8, td]);
        l.useImperativeHandle(eI, () => ({ onPickerOpen: tM }), [tM]);
        let tD = l.useCallback(() => {
                (es(),
                    eu?.(),
                    (0, z.A)({
                        subscriptionTier: ng.pe.TIER_2,
                        analyticsLocations: [...tg, y.A.EMOJI_PACKS],
                        analyticsObject: { ...th, object: ev.ZSU.EMOJI },
                    }));
            }, [th, tg, es, eu]),
            tU = (0, T.Mq)({
                pickerIntention: o,
                selectedChannel: e5,
                fallbackGuildId: e4,
                closePopout: es,
                onSelectEmoji: ea,
                setUpsellConfigs: (e) => {
                    e?.type === T.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === w.i.PACK ? tD() : e_(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eO
                        ? (0, S.Wf)({
                              emoji: e.emoji,
                              location: { ...th, object: ev.ZSU.EMOJI },
                              searchQuery: eO,
                              isLocked: null != t,
                              intention: o,
                              messageId: ef,
                          })
                        : (0, S._7)({
                              emoji: e.emoji,
                              location: { ...th, object: td ?? ev.ZSU.EMOJI, ...(null != tc && { page: tc }) },
                              pickerIntention: o,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === eb.tm.NEWLY_ADDED_EMOJI && F.A.isNewerThanLastSeen(e4, e.emoji.id),
                              isBurstReaction: e8,
                              messageId: ef,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, S.C5)({ emoji: e.emoji, location: { ...th, object: ev.ZSU.EMOJI } });
                },
            }),
            tG = l.useCallback(() => {
                (es(), eu?.());
            }, [es, eu]),
            {
                getItemProps: tF,
                getRowProps: tK,
                gridContainerProps: tJ,
                handleGridContainerKeyDown: tH,
                isUsingKeyboardNavigation: t$,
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
                                if (e.emoji.type === w.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (f.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, h.Sw)(e.emoji)
                                        : ((0, S.C5)({ emoji: e.emoji, location: { ...t, object: ev.ZSU.EMOJI } }),
                                          (0, h.V4)(e.emoji)));
                                let l = {
                                    page: null != c ? ev.liQ.GUILD_CHANNEL : ev.liQ.DM_CHANNEL,
                                    section: ev.JJy.EMOJI_PICKER_POPOUT,
                                    object: ev.ZSU.EMOJI,
                                };
                                (m &&
                                    (l = {
                                        page: null != c ? ev.liQ.GUILD_CHANNEL : ev.liQ.DM_CHANNEL,
                                        section: ev.JJy.EMOJI_PICKER_POPOUT,
                                        object: ev.ZSU.EMOJI,
                                    }),
                                    (0, S._7)({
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
                        itemGrid: a,
                        itemList: o,
                        onGridNavigatorItemSelect: g,
                        onGridNavigatorPositionChange: nk,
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
                pickerIntention: o,
                analyticsLocation: th,
                columnCounts: tP,
                onSelectEmoji: ea,
                onSelectPackEmoji: tU,
                emojiGrid: tL,
                emojiList: ek,
                channelGuildId: e4,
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
        })(eo, ek),
            l.useLayoutEffect(() => {
                eL.current?.focus();
            }, [eo, eL]),
            l.useEffect(() => {
                eU && "" !== eO && eG(!1);
            }, [eU, eO, eG]),
            l.useEffect(() => {
                ed || (0, V.Ri)("");
            }, [ed]),
            l.useEffect(
                () => (
                    Q.default.track(ev.HAw.OPEN_POPOUT, {
                        type: tm ?? "Emoji Picker",
                        guild_id: e4,
                        location: tf,
                        ...(0, x.dI)(e5),
                    }),
                    () => {
                        (nM.cancel(), nD.cancel());
                    }
                ),
                [tm, e4, tf, e5],
            ),
            (0, p.Ay)(() => ((0, S.V$)({ intention: o, location: th }), (eR.current = eO), J.Om.resetStoreState)),
            l.useEffect(() => () => (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = J.Om.getState().inspectedExpressionPosition;
                tL[t]?.[e] == null && 0 !== e && J.Om.setInspectedExpressionPosition(0, 0);
            }, [tL]),
            l.useEffect(() => {
                if (("" === eR.current && "" !== eO && (0, S.EG)(th, o), "" !== eO && eR.current !== eO && !tj)) {
                    let e = J.Om.getAnalyticsId();
                    0 === t_
                        ? nM({ location: th, searchQuery: eO, intention: o, loadId: e })
                        : nD({
                              totalResults: t_,
                              numEmojiLocked: tC?.locked.length ?? 0,
                              location: th,
                              searchQuery: eO,
                              intention: o,
                              loadId: e,
                          });
                }
                eR.current = eO;
            }, [eO, th, t_, tC, o, tj]));
        let [tB, tW] = l.useState(null),
            tz = er ? eC : tB,
            tZ = er ? "div" : f.l,
            tq = l.useId(),
            tY = null != ep && !er;
        function tQ(e, t) {
            tU(e, { ...t, isBurst: tt });
        }
        eS?.type === T.a2.PREMIUM
            ? ((a = (0, i.jsx)(L.default, {
                  fillsPanel: !0,
                  onUpsellClicked: tG,
                  emojiDescriptor: eS.emojiDescriptor,
                  pickerIntention: o,
                  analyticsLocation: th,
                  onClose: () => e_(null),
                  channel: e5,
              })),
              null != tz && (a = (0, c.createPortal)(a, tz)))
            : eS?.type === T.a2.ROLE_SUBSCRIPTION &&
              (a = (0, i.jsx)(B.A, { onClose: () => e_(null), guildId: eS.guildId, emojiId: eS.emojiId }));
        let t0 = (0, I.A)((e, t, n) => {
                tQ(
                    {
                        type: T.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: nv,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eb.s.PACK,
                        subCategory: eb.tm.NONE,
                    },
                    n,
                );
            }),
            t1 = (0, i.jsx)(eY, {
                channel: e5,
                headerLead: ep,
                headerLeadId: tq,
                pickerIntention: o,
                emojiListRef: ek,
                onKeyDown: (e) => {
                    tN ? eJ.current?.handleKeyDown(e) : eU || tH?.(e);
                },
                searchBarRef: eL,
                isBurstReaction: e8,
                hasNitro: te,
                onBurstReactionToggle: function () {
                    (e6(!e8), eL.current?.focus());
                },
                burstToggleRef: e9,
                showAddEmojiButton: eh,
                showOptionsButton: eg,
                showSortOptions: tE,
                closePopout: es,
                defaultSearchPlaceholder: ey,
                isShowingSearchResults: tN,
            }),
            t2 = [];
        P.Ay.hasFavoriteEmojis(e4) || t2.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let t3 = (0, i.jsxs)(l.Fragment, {
                children: [
                    er ? t1 : null,
                    (0, i.jsxs)("div", {
                        className: eX.uK,
                        ref: eT,
                        children: [
                            tl ? (0, i.jsx)(nw, { panelRef: ts }) : null,
                            (0, i.jsxs)("div", {
                                inert: eU,
                                children: [
                                    (0, i.jsx)(k.A, { channel: e5, closePopout: es }),
                                    (0, i.jsx)(C.Ay, {
                                        contentTypes: t2,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, i.jsx)(O.A, { markAsDismissed: () => n(ex.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, i.jsxs)("div", {
                                className: eX.Iy,
                                id: eb.lq,
                                ...tJ,
                                inert: eU,
                                children: [
                                    tl && tr?.isConnected === !0
                                        ? (0, c.createPortal)(
                                              (0, i.jsx)("div", {
                                                  className: eX.Uq,
                                                  "aria-hidden": !0,
                                                  children: (0, i.jsx)(nw, { panelRef: ts, className: eX.A5 }),
                                              }),
                                              tr,
                                          )
                                        : null,
                                    null != tO
                                        ? (0, i.jsx)(nC, {
                                              collapsedSections: tb,
                                              diversitySurrogate: tx,
                                              emojiGrid: tL,
                                              emojiListRef: ek,
                                              emojiSize: nv,
                                              getEmojiItemProps: tF,
                                              getEmojiRowProps: tK,
                                              gridWidth: tO,
                                              isUsingKeyboardNavigation: t$,
                                              onEmojiSelect: tQ,
                                              onRemovePack: e1,
                                              onViewEmojiPacks: ew ? eF : void 0,
                                              showEmojiPacksDiscovery: eW,
                                              onDismissEmojiPacksDiscovery: e0,
                                              setUpsellConfigs: e_,
                                              rowCount: tL.length,
                                              rowCountBySection: tT,
                                              sectionDescriptors: tk,
                                              setCollapsedSections: tR,
                                              channelGuildId: e4,
                                              messageId: ef,
                                              isBurstReaction: tt,
                                              canReorderFavorites: tI === tV.h.DEFAULT,
                                          })
                                        : null,
                                ],
                            }),
                            eU ? null : (0, i.jsx)(tX, { className: eX.GU }),
                            eU
                                ? (0, i.jsx)("div", {
                                      className: eX.JZ,
                                      ref: eK,
                                      "data-packs-inline": !0,
                                      children: (0, i.jsx)(U.A, {
                                          onSelectEmoji: t0,
                                          listClassName: eX.N,
                                          headerClassName: eX.Uf,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    eU
                        ? null
                        : (0, i.jsx)(eQ.Yz, {
                              emojiGrid: tL,
                              className: eX.qV,
                              guildId: e4,
                              pickerIntention: o,
                              channel: e5,
                              burstPreviewMessageId: tn,
                          }),
                    eU ? null : a,
                    o === ez.EmojiIntention.REACTION
                        ? (0, i.jsx)(b.A, { targetElementRef: e9, shouldShow: e8 && !te, onDismiss: () => e6(!1) })
                        : null,
                ],
            }),
            t5 = (0, i.jsx)(g.A, {
                ...th,
                children: (0, i.jsxs)(tZ, {
                    id: eb.Do,
                    "aria-labelledby": er ? eb.k1 : tY ? eZ(tq) : void 0,
                    "aria-describedby": tY ? eq(tq) : void 0,
                    role: er ? "tabpanel" : void 0,
                    ref: er ? void 0 : tW,
                    className: r()(eX.iE, { [eX.r6]: er, [eX.T2]: null != ep, [eX.cB]: tl, [eX.dp]: ti }),
                    children: [
                        tl
                            ? (0, i.jsx)("div", {
                                  ref: ts,
                                  className: eX.TI,
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)("div", { className: eX.Pt }),
                              })
                            : null,
                        tl
                            ? (0, i.jsxs)("div", {
                                  className: eX.Wu,
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsxs)("div", {
                                          className: eX.Zl,
                                          children: [
                                              (0, i.jsx)("div", { className: eX.oS }),
                                              (0, i.jsx)("div", { className: eX.Jt }),
                                          ],
                                      }),
                                      (0, i.jsxs)("div", {
                                          className: eX.WL,
                                          children: [
                                              (0, i.jsx)("div", { className: eX.OJ }),
                                              (0, i.jsx)("div", { className: r()(eX.OJ, eX.GR) }),
                                          ],
                                      }),
                                  ],
                              })
                            : null,
                        er ? null : t1,
                        (0, i.jsx)("div", {
                            className: eX.Fb,
                            onScroll: nR,
                            onMouseLeave: nO,
                            onMouseMove: nT,
                            children:
                                tN && null != eA
                                    ? (0, i.jsxs)(l.Fragment, {
                                          children: [
                                              er ? t1 : null,
                                              (0, i.jsx)(en.Ay, {
                                                  ref: eJ,
                                                  channel: e5,
                                                  pickerIntention: o,
                                                  config: eA,
                                                  primaryType: "emoji",
                                                  setUpsellConfigs: e_,
                                                  analyticsLocation: th,
                                                  closePopout: es,
                                                  isBurstReaction: tt,
                                                  messageId: ef,
                                              }),
                                              a,
                                          ],
                                      })
                                    : t3,
                        }),
                        tN
                            ? null
                            : (0, i.jsx)(eP, {
                                  className: eX.jv,
                                  emojiListRef: ek,
                                  sectionDescriptors: tk,
                                  intention: o,
                                  channel: e5,
                                  fallbackGuildId: e4,
                                  pinnedPacks: e2,
                                  showOnlyUnicode: eE,
                                  onViewEmojiPacks: ew ? eF : void 0,
                                  onLeaveEmojiPacks: eU ? eH : void 0,
                                  isViewingEmojiPacks: eU,
                                  showEmojiPacksDiscovery: eW,
                                  onDismissEmojiPacksDiscovery: eB,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(j.f5, { value: tg, children: t5 });
    });
