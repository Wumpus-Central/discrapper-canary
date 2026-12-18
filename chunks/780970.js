(n.d(t, { A: () => nw }), n(321073));
var l = n(477900),
    i = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(649852),
    a = n.n(o),
    c = n(333007),
    u = n(788413),
    d = n(855986),
    m = n(554146),
    f = n(305866),
    g = n(554375),
    h = n(820284),
    E = n(212245),
    p = n(964486),
    I = n(765548),
    A = n(775602),
    y = n(793574),
    x = n(149468),
    S = n(688810),
    C = n(263775),
    _ = n(379848),
    j = n(822123),
    N = n(141862),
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
    H = n(151271),
    V = n(60587),
    $ = n(887695),
    B = n(564068),
    W = n(450510),
    z = n(19399),
    X = n(964404),
    Z = n(253932),
    q = n(808728),
    Y = n(287809),
    Q = n(129230),
    ee = n(474090),
    et = n(974504),
    en = n(225076),
    el = n(126136),
    ei = n(463180),
    es = n(595631),
    er = n(773506),
    eo = n(435558),
    ea = n.n(eo),
    ec = n(837381),
    eu = n(460905),
    ed = n(565645),
    em = n(535622),
    ef = n(318845),
    eg = n(531685),
    eh = n(400041),
    eE = n(950979),
    ep = n(360627),
    eI = n(866665),
    eA = n(939249),
    ey = n(403581),
    ex = n(329921),
    eS = n(713517),
    eC = n(941971),
    e_ = n(49999),
    ej = n(146587),
    eN = n(203494),
    ev = n(468785),
    eb = n(352412);
function eR(e) {
    let { onClick: t, listItemId: n, isSelected: s = !1, showDiscoveryDot: o, onDismissDiscovery: a } = e,
        c = ej.intl.string(eN.default["3D0GLv"]),
        u = (0, ec.rm)(n),
        d = i.useRef(null),
        { isHoveringOrFocusing: m } = (0, eS.A)(d);
    return (0, l.jsxs)(i.Fragment, {
        children: [
            (0, l.jsx)(eI.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, l.jsxs)("div", {
                    className: eb.HE,
                    children: [
                        (0, l.jsxs)(eA.D, {
                            innerRef: d,
                            ...u,
                            "aria-label": o ? `${c}, ${ej.intl.string(ej.t.y2b7CA)}` : c,
                            "aria-current": s ? "true" : void 0,
                            className: r()(ev.Vs, ev._V, { [ev.z]: s }),
                            onClick: function () {
                                (o && a(e_.i.TAKE_ACTION), t());
                            },
                            children: [
                                (0, l.jsx)("div", {
                                    className: ev.G3,
                                    children: (0, l.jsx)(eC.A, { selected: s, hovered: m }),
                                }),
                                (0, l.jsx)(ey.NitroWheelIcon, {
                                    size: "custom",
                                    width: 20,
                                    height: 20,
                                    color: "currentColor",
                                    className: ev.Yl,
                                }),
                            ],
                        }),
                        o ? (0, l.jsx)(ex.N, { className: eb.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, l.jsx)("hr", { className: ev.me }),
        ],
    });
}
var eO = n(732139),
    eT = n(698279);
let ek = "expression-guild-",
    { itemIdForIndex: eL } = (0, ef.J)(ek),
    eP = `${ek}view-emoji-packs`;
function ew(e) {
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
        m = (0, ec.rm)(eL(n)),
        f = !d && t === n,
        g = !u && c,
        h = o.type === eO.s.GUILD ? o.guild : null,
        E = o.type === eO.s.PACK ? o.pack : null,
        p = o.type === eO.s.GUILD || o.type === eO.s.PACK ? null : o.id,
        I = r[n + 1],
        A = r[n - 1],
        y = null != E && null != A && A.type !== eO.s.PACK,
        x = null != E && I?.type !== eO.s.PACK,
        S = null != I && null != h && I.type !== eO.s.GUILD;
    return (0, l.jsxs)(i.Fragment, {
        children: [
            y ? (0, l.jsx)(eE.iQ, {}) : null,
            (0, l.jsxs)(eE.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case eO.s.GUILD:
                            return e.guild.name;
                        case eO.s.PACK:
                            return e.pack.name;
                        case eO.s.UNICODE:
                            return (0, j.Nu)(e.id);
                        default:
                            return e.name;
                    }
                })(o),
                isSelected: f,
                isGlyph: null != p,
                listItemProps: m,
                onClick: (e) => {
                    ((0, ep.t_)(e, {
                        location: s?.location,
                        tab: eT.kx.EMOJI,
                        section: (0, ep.m_)(o.type),
                        categoryIndex: n,
                        numCategories: r.length,
                        guildId: h?.id ?? null,
                    }),
                        a(n));
                },
                children: [
                    null != h
                        ? (0, l.jsx)(eh.A, {
                              guild: h,
                              isSelected: f,
                              shouldAnimate: g,
                              isLocked: o.type === eO.s.GUILD && o.isNitroLocked,
                          })
                        : null,
                    null != E
                        ? (0, l.jsx)(ed.A, {
                              alt: "",
                              animated: !u,
                              shouldAnimate: g,
                              className: eb.ty,
                              emojiId: E.representativeEmojiId,
                          })
                        : null,
                    null != p
                        ? (0, l.jsx)(em.A, {
                              categoryId: p,
                              className: eE.FB.categoryIcon,
                              height: 20,
                              width: 20,
                              size: "custom",
                          })
                        : null,
                ],
            }),
            S || x ? (0, l.jsx)(eE.iQ, {}) : null,
        ],
    });
}
let eM = (e) => {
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
            onLeaveEmojiPacks: g,
            isViewingEmojiPacks: h = !1,
            showEmojiPacksDiscovery: p,
            onDismissEmojiPacksDiscovery: I,
        } = e,
        y = J.Om.useStore((e) => e.activeCategoryIndex),
        x = (0, T.cr)({ sectionDescriptors: s, emojiListRef: n }),
        S = i.useCallback(
            (e) => {
                (g?.(), x(e));
            },
            [g, x],
        ),
        C = (0, E.p)(),
        _ = (0, j.ss)(o, a, { guildId: a?.guild_id ?? c }),
        N = i.useMemo(() => (0, R.t)(m ? (0, j.CQ)() : _, u), [_, u, m]),
        v = i.useRef(null),
        b = (0, d.bG)([eg.A], () => eg.A.isFocused()),
        O = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        k = i.useMemo(
            () =>
                ea().memoize(
                    (e, t) => {
                        let n = N[t];
                        if (null != n)
                            return (0, l.jsx)(
                                ew,
                                {
                                    activeIndex: y,
                                    analyticsContext: C,
                                    categories: N,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: S,
                                    isWindowFocused: b,
                                    useReducedMotion: O,
                                    isViewingEmojiPacks: h,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [y, C, N, S, b, O, h],
        ),
        L = 65 * (null != f),
        P = i.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, l.jsx)(
                        eR,
                        { listItemId: eP, onClick: f, isSelected: h, showDiscoveryDot: p, onDismissDiscovery: I },
                        "view-emoji-packs",
                    );
                };
        }, [f, h, p, I]),
        w = i.useCallback(
            (e, t) => {
                let n = N[t],
                    l = N[t - 1],
                    i = N[t + 1];
                return n.type === eO.s.PACK
                    ? 52 + 13 * (Number(null != l && l.type !== eO.s.PACK) + Number(i?.type !== eO.s.PACK))
                    : n.type === eO.s.GUILD && null != i && i.type !== eO.s.GUILD
                      ? 65
                      : 52;
            },
            [N],
        ),
        {
            nonUnicodeCategoryCount: M,
            firstUnicodeCategoryOffsetTop: D,
            rowCountBySection: U,
        } = i.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                l = 0;
            N.forEach((i) => {
                i.type === eO.s.GUILD || i.type === eO.s.PACK
                    ? ((t += 1), (n += 1))
                    : i.type === eO.s.UNICODE
                      ? (l += 1)
                      : ((e += 1), (t += 1));
            });
            let i = N.some((e) => e.type === eO.s.PACK) ? (N[0]?.type === eO.s.PACK ? 1 : 2) : 0,
                s = L + 52 * t + 13 + 13 * i;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: s, rowCountBySection: [e, n, l] };
        }, [N, L]),
        G = i.useCallback(() => v.current?.getSectionDescriptors()[2]?.offset.top ?? D, [D]),
        F = i.useCallback(
            (e) => {
                let t = N[e],
                    n = N[e + 1];
                return t?.type === eO.s.GUILD && null != n && n.type !== eO.s.GUILD;
            },
            [N],
        ),
        {
            railClassName: K,
            isShowingShortcut: H,
            updateScrollState: V,
            getScrollOffsetForIndex: $,
        } = (0, eE.gc)({
            categoryListRef: v,
            categoryCount: N.length,
            hasShortcut: M >= 7,
            getShortcutTop: G,
            hasSeparatorAt: F,
        }),
        B = i.useCallback(
            (e) => {
                (g?.(), e(M), v.current?.scrollTo(G()));
            },
            [G, M, g],
        ),
        W = i.useMemo(
            () =>
                function (e, t) {
                    return (0, l.jsx)(i.Fragment, { children: t }, e);
                },
            [],
        );
    return (0, l.jsx)(ef.A, {
        categoryListRef: v,
        expressionsListRef: n,
        className: r()(t, K),
        store: J.Om,
        categories: N,
        listPadding: eE.yq,
        onScroll: V,
        renderCategoryListItem: k,
        renderSection: W,
        rowCount: N.length,
        categoryHeight: w,
        getScrollOffsetForIndex: $,
        rowCountBySection: U,
        navId: "emoji-picker-categories",
        itemIdPrefix: ek,
        renderListHeader: P,
        listHeaderHeight: L,
        children: (e) =>
            H
                ? (0, l.jsx)(eE.V$, { icon: eu.ReactionIcon, label: ej.intl.string(ej.t.dT0ctw), onClick: () => B(e) })
                : null,
    });
};
var eD = n(534514),
    eU = n(834730),
    eG = n(672594),
    eF = n(728655),
    eK = n(802455),
    eJ = n(683063),
    eH = n(876798),
    eV = n(343032),
    e$ = n(865703),
    eB = n(652215),
    eW = n(54939),
    ez = n(48936);
let eX = (40 * e$.x.NORMAL) / 39;
function eZ(e) {
    let { checked: t, hasNitro: n, onClick: s, buttonRef: o } = e,
        a = n ? [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [u, f] = (0, C.kn)(a),
        [g, h] = i.useState(!1),
        E = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        [p, I] = i.useState(null),
        [y, x] = i.useState(!1),
        S = i.useCallback(() => {
            (o.current?.classList.remove(ez.M5), I(null), x(!1));
        }, [o]),
        _ = i.useRef(null);
    i.useEffect(() => {
        let e = _.current;
        if (null == p || null == e) return;
        let t = new MutationObserver(() => {
            null != e.querySelector("svg g") && x(!0);
        });
        return (t.observe(e, { childList: !0, subtree: !0 }), () => t.disconnect());
    }, [p]);
    let j = i.useRef(void 0);
    (i.useEffect(() => () => clearTimeout(j.current), []),
        i.useEffect(() => {
            u === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP &&
                (f(e_.i.DISMISS), (j.current = setTimeout(() => h(!0), 200)));
        }, [u, f]));
    let N = g ? ej.intl.string(ej.t["Osi/uy"]) : t && n ? ej.intl.string(ej.t["5cRA/b"]) : ej.intl.string(ej.t.buV4av);
    return (0, l.jsx)(eJ.u, {
        position: "top",
        title: g ? ej.intl.string(ej.t.ORK94p) : void 0,
        body: N,
        asset: (0, l.jsx)(ey.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: g,
        ariaHidden: !0,
        children: (0, l.jsxs)("div", {
            ref: o,
            className: r()(ez.iv, eW.FW, { [ez.M5]: null != p && y }),
            children: [
                null != p
                    ? (0, c.createPortal)(
                          (0, l.jsx)("div", {
                              ref: _,
                              className: ez.Nk,
                              style: { left: p.center.x, top: p.center.y },
                              "aria-hidden": !0,
                              children: (0, l.jsx)(
                                  e$.A,
                                  { className: "", effect: p.effect, emojiSize: eX, onComplete: S },
                                  p.effect.animationId,
                              ),
                          }),
                          document.body,
                      )
                    : null,
                (0, l.jsx)(eH.k, {
                    icon: eV.SuperReactionIcon,
                    variant: "icon-only",
                    size: "sm",
                    pressed: t,
                    "aria-label": ej.intl.string(ej.t.buV4av),
                    onClick: function () {
                        let e,
                            l =
                                t || !n || E
                                    ? null
                                    : (function (e) {
                                          let t = e?.querySelector("svg");
                                          if (null == t) return null;
                                          let n = t.style.color;
                                          t.style.color = "var(--icon-strong)";
                                          let l = getComputedStyle(t).color;
                                          t.style.color = n;
                                          let i = new XMLSerializer()
                                              .serializeToString(t)
                                              .replaceAll("currentColor", l);
                                          return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`;
                                      })(o.current),
                            i = o.current?.getBoundingClientRect();
                        (x(!1),
                            t && I(null),
                            null != l &&
                                null != i &&
                                I({
                                    effect: {
                                        channelId: "",
                                        emoji: {
                                            id: null,
                                            name: (e = `super-reaction-toggle-${Math.floor(16 * Math.random())}`),
                                            animated: !1,
                                        },
                                        animationId: e,
                                        url: l,
                                        color: "#b845c1",
                                    },
                                    center: { x: i.left + i.width / 2, y: i.top + i.height / 2 },
                                }),
                            s(),
                            h(!1));
                    },
                }),
            ],
        }),
    });
}
var eq = n(307731),
    eY = n(876468);
function eQ(e) {
    return `${e}-title`;
}
function e0(e) {
    return `${e}-subtitle`;
}
let e1 = function (e) {
    let {
            channel: t,
            headerLead: n,
            headerLeadId: i,
            pickerIntention: s,
            emojiListRef: o,
            onKeyDown: a,
            searchBarRef: c,
            isBurstReaction: u,
            hasNitro: d,
            onBurstReactionToggle: m,
            burstToggleRef: f,
            showAddEmojiButton: g = !0,
            showOptionsButton: h = !0,
            showSortOptions: E,
            closePopout: p,
            defaultSearchPlaceholder: I,
            isShowingSearchResults: A = !1,
        } = e,
        y = (0, ei.vm)(),
        x = !0 === h,
        S = s !== eq.EmojiIntention.NO_CUSTOM_EMOJI && !0 === g,
        C = s === eq.EmojiIntention.REACTION && A;
    return (0, l.jsxs)("div", {
        className: eY.wx,
        children: [
            null != n
                ? (0, l.jsxs)("div", {
                      className: eY.ev,
                      children: [
                          (0, l.jsx)(eD.D, { id: eQ(i), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, l.jsx)(eU.E, {
                              id: e0(i),
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: n.subtitle,
                          }),
                      ],
                  })
                : null,
            (0, l.jsxs)("div", {
                className: eY.U1,
                children: [
                    (0, l.jsx)(eG.A, {
                        emojiListRef: o,
                        gridNavigatorId: eO.lq,
                        onKeyDown: a,
                        ref: c,
                        autoFocus: !0,
                        defaultSearchPlaceholder: I ?? (0, j.wT)(s, u),
                        activeDescendant: A ? y : void 0,
                    }),
                    s === eq.EmojiIntention.REACTION
                        ? (0, l.jsx)(eZ, { checked: u, hasNitro: d, onClick: m, buttonRef: f })
                        : null,
                    x || S
                        ? (0, l.jsx)("div", {
                              className: r()(eY.y4, { [eY.u9]: C }),
                              inert: C,
                              children: (0, l.jsxs)("div", {
                                  className: eY.Af,
                                  children: [
                                      x ? (0, l.jsx)(eF.A, { options: { type: "emoji", showSortOptions: E } }) : null,
                                      S ? (0, l.jsx)(eK.A, { channel: t, closePopout: p }) : null,
                                  ],
                              }),
                          })
                        : null,
                ],
            }),
        ],
    });
};
var e2 = n(8517),
    e3 = n(607399),
    e5 = n(393001),
    e4 = n(123292),
    e8 = n(646514),
    e6 = n(765178),
    e7 = n(331322),
    e9 = n(537652),
    te = n(962125),
    tt = n(856459),
    tn = n(240864),
    tl = n(526292),
    ti = n(89366),
    ts = n(694080),
    tr = n(82498),
    to = n(202639),
    ta = n(414872),
    tc = n(521440),
    tu = n(690521),
    td = n(927578),
    tm = n(240248),
    tf = n(814174),
    tg = n(546117),
    th = n(37925),
    tE = n(182694),
    tp = n(914374),
    tI = n(612324),
    tA = n(462887),
    ty = n(559106),
    tx = n(304072),
    tS = n(736653),
    tC = n(189551),
    t_ = n(594061),
    tj = n(771104),
    tN = n(425763),
    tv = n(442433),
    tb = n(7584),
    tR = n(147421),
    tO = n(71393),
    tT = n(723702),
    tk = n(109365),
    tL = n(414603),
    tP = n(196765),
    tw = n(683071),
    tM = n(817281),
    tD = n(627167),
    tU = n(877158),
    tG = n(429107);
let tF = (0, tP.v)(() => ({ notice: null }));
function tK() {
    tF.setState({ notice: null });
}
function tJ() {
    (tM.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: tD.h.DEFAULT }), tK());
}
function tH(e) {
    let { className: t } = e,
        n = tF((e) => e.notice),
        [s, o] = i.useState(n);
    (null != n && n !== s && o(n),
        i.useEffect(() => {
            if (null == n) return;
            let e = setTimeout(tK, 5e3);
            return () => clearTimeout(e);
        }, [n]),
        i.useEffect(() => tK, []));
    let a = null == n,
        c = s?.reason ?? "outside-favorites";
    return (0, l.jsx)("div", {
        className: r()(tG.l, t, { [tG.t]: a }),
        "aria-hidden": a,
        children: (0, l.jsx)(tw.w, {
            type: "info",
            role: "status",
            hidden: a,
            message: ej.intl.string("sort" === c ? tU.default.zkXn2B : tU.default.jRSNUe),
            action: "sort" === c ? { text: ej.intl.string(tU.default["4w8hVb"]), onClick: tJ } : void 0,
            onDismiss: tK,
        }),
    });
}
var tV = n(126600),
    t$ = n(840508),
    tB = n(204581),
    tW = n(352944);
let tz = "EXPRESSION_PICKER_FAVORITE_EMOJI",
    tX = "data-expression-reorder-row",
    tZ = "--custom-emoji-reorder-column-pitch",
    tq = "--custom-emoji-reorder-row-pitch",
    tY = `var(${tZ}, 100%)`,
    tQ = `var(${tq}, 100%)`,
    t0 = (0, tP.v)(() => ({ drag: null }));
function t1() {
    null != t0.getState().drag && t0.setState({ drag: null });
}
function t2(e, t) {
    let { drag: n } = t0.getState(),
        l = Math.max(0, Math.min(e, t - 1));
    null != n && n.toIndex !== l && t0.setState({ drag: { ...n, toIndex: l } });
}
function t3(e) {
    let t = e.closest(`[${tE.uQ}]`);
    return Array.from(t?.querySelectorAll(`[${tX}]`) ?? []);
}
function t5(e, t) {
    for (let n of e.includes(t) ? e : [t, ...e]) {
        let e = n.querySelectorAll(":scope > li");
        if (e.length < 2) continue;
        let [t, l] = [e[0], e[1]];
        return { start: t.offsetLeft - n.offsetLeft, cellWidth: t.offsetWidth, pitch: l.offsetLeft - t.offsetLeft };
    }
    let n = t.querySelector(":scope > li"),
        l = null == n ? 0 : n.offsetLeft - t.offsetLeft,
        i = n?.offsetWidth ?? t.offsetWidth;
    return { start: l, cellWidth: i, pitch: i };
}
function t4(e, t) {
    let { emojis: n, reorderableCount: l } = t,
        { drag: i } = t0.getState(),
        s = n[i?.toIndex ?? -1];
    null != i &&
        null != s &&
        (i.fromIndex !== i.toIndex &&
            x.Ay.trackWithMetadata(eB.HAw.EXPRESSION_FAVORITES_REORDERED, {
                expression_type: "emoji",
                from_index: i.fromIndex,
                to_index: i.toIndex,
                num_favorites: l,
                input_method: (0, tN.ny)() ? "keyboard" : "pointer",
            }),
        (0, g.Sx)(e.emoji, s));
}
var t8 = n(814750),
    t6 = n(510366),
    t7 = n(310774);
function t9(e) {
    let {
            emoji: t,
            isFavorite: n,
            isLargeSize: i,
            isMediumSize: s,
            isInspected: o,
            isDisabled: a,
            showPulse: c,
            isReorderable: u = !1,
            isShaking: m = !1,
            isDragging: f = !1,
            isCarried: g = !1,
            size: h,
            surrogateCodePoint: E,
            allowAnimatedEmoji: p,
            inNitroLockedSection: I,
            ref: A,
            ...y
        } = e,
        x = (0, d.bG)([tO.A], () => (t.type === w.i.GUILD ? tO.A.getGuild(t.guildId) : void 0), [t]),
        S = (0, tu.N)(t);
    x?.name != null && (S = ej.intl.formatToPlainString(ej.t["nXv4/B"], { names: S, guildName: x.name }));
    let C = n ? ej.intl.formatToPlainString(ej.t["9FI9Z0"], { names: S }) : S,
        _ = a ? `${C}, ${ej.intl.string(tU.default.q1D42l)}` : C,
        j = a && !I;
    return (0, l.jsx)(ty.vN, {
        children: (0, l.jsxs)("button", {
            ...y,
            className: r()(t7._X, t6._, {
                [t7.lG]: i,
                [t7.Lh]: s,
                [t7.Bx]: o,
                [t7.XC]: f,
                [t7.O2]: g,
                [t7.lT]: m,
                [t8.O]: j,
                [t7.TV]: c,
            }),
            "data-dnd-name": u ? S : void 0,
            "data-type": V.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: A,
            children: [
                (0, l.jsx)(tL.A, { "aria-label": _, emoji: t, size: h, surrogateCodePoint: E, allowAnimatedEmoji: p }),
                j ? (0, l.jsx)(tk.A, {}) : null,
            ],
        }),
    });
}
function ne(e) {
    let { ref: t, cellIndex: n, reorderRow: s, isDragging: r, ...o } = e,
        a = (function (e, t, n) {
            let { emojis: l, reorderableCount: s } = n,
                r = i.useRef(null),
                [, o, a] = (0, tV.i)(
                    () => ({
                        type: tz,
                        item: () => {
                            let n = r.current?.closest(`[${tX}]`);
                            if (null != n) {
                                let e = t3(n);
                                !(function (e, t, n) {
                                    let l = t.closest(`[${tE.uQ}]`);
                                    if (null == l) return;
                                    let i = e.indexOf(t),
                                        s = e[i + 1] ?? e[i - 1],
                                        r = null == s ? t.offsetHeight : Math.abs(s.offsetTop - t.offsetTop);
                                    (l.style.setProperty(tZ, `${n}px`), l.style.setProperty(tq, `${r}px`));
                                })(e, n, t5(e, n).pitch);
                            }
                            return (t0.setState({ drag: { emoji: e, fromIndex: t, toIndex: t } }), { emoji: e });
                        },
                        end: t1,
                    }),
                    [e, t],
                );
            i.useEffect(() => {
                a((0, tW.n)());
            }, [a]);
            let [, c] = (0, t$.H)(
                () => ({
                    accept: tz,
                    canDrop: (t) => (0, tN.ny)() && t.emoji !== e,
                    hover: () => {
                        let { drag: e } = t0.getState();
                        null != e && (0, tN.ny)() && t2(t > e.fromIndex ? t - 1 : t, s);
                    },
                    drop: (e) => t4(e, { emojis: l, reorderableCount: s }),
                }),
                [e, t, l, s],
            );
            return i.useCallback(
                (e) => {
                    ((r.current = e), o(c(e)));
                },
                [o, c],
            );
        })(o.emoji, n, s),
        c = (0, tN.VU)(),
        u = (0, tI.A)(a, t ?? null);
    return (0, l.jsx)(t9, { ...o, ref: u, isReorderable: !0, isDragging: r, isCarried: !0 === r && !c });
}
function nt(e) {
    let { reason: t, ...n } = e,
        [s, r] = i.useState(!1);
    return (
        i.useEffect(() => {
            if (!s) return;
            let e = setTimeout(() => r(!1), 400);
            return () => clearTimeout(e);
        }, [s]),
        (0, l.jsx)(t9, {
            ...n,
            isShaking: s,
            draggable: !0,
            onDragStart: (e) => {
                (e.preventDefault(),
                    r(!0),
                    x.Ay.trackWithMetadata(eB.HAw.EXPRESSION_FAVORITES_REORDER_BLOCKED, {
                        expression_type: "emoji",
                        reason: "sort" === t ? "sort_order" : "outside_favorites",
                        sort_order: X.Ay.emojiPickerSortOrder,
                    }),
                    tF.setState({ notice: { reason: t, shownAt: Date.now() } }));
            },
        })
    );
}
function nn(e) {
    let {
            descriptor: t,
            emojiItemKey: s,
            isInspected: o,
            rowIndex: a,
            channelGuildId: c,
            onInspect: u,
            onSelect: m,
            isScrolling: f,
            isUsingKeyboardNavigation: g,
            showEmojiFavoriteTooltip: h,
            surrogateCodePoint: E,
            getEmojiItemProps: p,
            isMediumSize: I,
            isLargeSize: y,
            pulseItemKey: x,
            allowAnimatedEmoji: S,
            setPulseItemKey: C,
            messageId: _,
            isBurstReaction: j,
            rowPosition: N,
            inNitroLockedSection: v,
            canReorderFavorites: b,
            reorderRow: R,
        } = e,
        [O, T] = i.useState(""),
        k = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        L = (0, d.bG)([P.Ay], () => P.Ay.getDisambiguatedEmojiContext(c), [c]),
        M = i.useRef(null),
        { emoji: D, size: U, isDisabled: G, columnIndex: F, category: K } = t,
        J = K === eO.s.FAVORITES,
        H = b && J && !G && null != R,
        V = H || G ? null : J ? "sort" : "outside-favorites",
        $ = null == R ? -1 : R.firstCellIndex + F,
        B = (function (e, t) {
            let n = t0((n) => {
                    var l, i;
                    return null == n.drag || t <= 0
                        ? null
                        : ((l = n.drag.fromIndex),
                          (i = n.drag.toIndex),
                          e === l ? i : l < i ? (e > l && e <= i ? e - 1 : e) : e >= i && e < l ? e + 1 : e);
                }),
                l = t0((t) => null != t.drag && t.drag.fromIndex === e),
                s = null != n,
                r = n ?? e,
                o = s ? (r % t) - (e % t) : 0,
                a = s ? Math.floor(r / t) - Math.floor(e / t) : 0,
                [c, u] = i.useState({ isShifting: s, previewIndex: r, wrap: null });
            if (c.isShifting !== s || c.previewIndex !== r) {
                let n = Math.floor(c.previewIndex / t) - Math.floor(e / t),
                    i = c.isShifting && s && !l && n !== a;
                u({
                    isShifting: s,
                    previewIndex: r,
                    wrap: i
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
                m = i.useMemo(() => {
                    if (0 === o && 0 === a && null == d) return;
                    let e = { transform: `translate(calc(${tY} * ${o}), calc(${tQ} * ${a}))` };
                    return null == d
                        ? e
                        : {
                              ...e,
                              "--custom-emoji-reorder-wrap-from-x": `calc(${tY} * ${d.fromColumn})`,
                              "--custom-emoji-reorder-wrap-from-y": `calc(${tQ} * ${d.fromRow})`,
                              "--custom-emoji-reorder-wrap-to-x": `calc(${tY} * ${o})`,
                              "--custom-emoji-reorder-wrap-to-y": `calc(${tQ} * ${a})`,
                              "--custom-emoji-reorder-wrap-exit-x": `calc(${tY} * ${0.5 * d.exit})`,
                          };
                }, [o, a, d]);
            return { isDragging: l, isShifting: s, wrapRunId: d?.runId ?? null, style: m };
        })($, R?.columnCount ?? 0),
        z = t0((e) => null != e.drag),
        X = r()({
            [t7.D1]: B.isShifting,
            [t7.Z]: null != B.wrapRunId && B.wrapRunId % 2 == 1,
            [t7.ub]: null != B.wrapRunId && B.wrapRunId % 2 == 0,
        });
    function Z() {
        f.current || g.current || u(t);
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
            allowAnimatedEmoji: S,
            onFocus: Q ?? Z,
            onMouseMove: Z,
            onClick: (e) => {
                if (null != M.current && null != N && null != _ && !e.shiftKey && null != D.name && j && !k && S) {
                    let e = null == D.id ? tb.Ay.convertNameToSurrogate(D.name) : D.name,
                        t = M.current.getBoundingClientRect();
                    ((t.x = N.x + (F + 1) * U), T(`${F}:${a}`), (0, tR.h)(_, e, D.id, t));
                }
                !(function (e) {
                    if ((e.stopPropagation(), f.current || g.current)) return;
                    let n = e.altKey;
                    (n && !P.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(D) && C(s),
                        (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP),
                        m(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                })(e);
            },
            onContextMenu: function (e) {
                (0, tv.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(n.bind(n, 233503));
                    return (t) => (0, l.jsx)(e, { ...t, showFavoriteOnly: D.type === w.i.PACK });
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
                ? null != V
                    ? (0, l.jsx)(nt, { ...et, reason: V })
                    : H && null != R
                      ? (0, l.jsx)(ne, { ...et, cellIndex: $, reorderRow: R, isDragging: B.isDragging })
                      : (0, l.jsx)(t9, { ...et })
                : null;
    return (0, i.createElement)(
        "li",
        { ...ee, key: s, ref: M, className: "" === X ? void 0 : X, style: B.style },
        h
            ? (0, l.jsx)(eI.m, {
                  text: ej.intl.formatToPlainString(ej.t.glqNsf, { key: (0, tT.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  shouldShow: !z,
                  children: en,
              })
            : en,
    );
}
let nl = { emojis: [], reorderableCount: 0 },
    ni = (e) => {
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
                rowIndex: g,
                allowAnimatedEmoji: h,
                showEmojiFavoriteTooltip: E,
                channelGuildId: p,
                category: I,
                messageId: A,
                isBurstReaction: y,
                inNitroLockedSection: x,
                canReorderFavorites: S,
                reorderRow: C,
                handleScrollUpOnSectionCollapse: _,
            } = e,
            j = n(619508),
            N = n(404828),
            v = n(600003),
            b = n(318121),
            R = n(443336),
            O = n(258901),
            k = n(135974),
            L = n(8013),
            P = (0, tS.Ay)(),
            M = J.Om.getState(),
            [D, U] = i.useState(M.inspectedExpressionPosition),
            [G, K] = (0, tx.A)(null, 300),
            H = i.useRef(null),
            V = (function (e) {
                let { emojis: t, reorderableCount: n } = e,
                    l = i.useRef(null),
                    [, s] = (0, t$.H)(
                        () => ({
                            accept: tz,
                            canDrop: () => !(0, tN.ny)(),
                            hover: (e, t) => {
                                let i = t.getClientOffset(),
                                    s = l.current;
                                null != i &&
                                    null != s &&
                                    t2(
                                        (function (e, t, n) {
                                            let l = t3(e),
                                                i = (function (e, t, n) {
                                                    for (let t of e) {
                                                        let { top: e, bottom: l } = t.getBoundingClientRect();
                                                        if (n >= e && n < l) return t;
                                                    }
                                                    return t;
                                                })(l, e, n),
                                                s = Number(i.getAttribute(tX)),
                                                { left: r } = i.getBoundingClientRect(),
                                                { start: o, cellWidth: a, pitch: c } = t5(l, i);
                                            return (
                                                s +
                                                Math.max(
                                                    0,
                                                    Math.min(
                                                        c > 0 ? Math.round((t - r - o - a / 2) / c) : 0,
                                                        i.childElementCount - 1,
                                                    ),
                                                )
                                            );
                                        })(s, i.x, i.y),
                                        n,
                                    );
                            },
                            drop: (e) => t4(e, { emojis: t, reorderableCount: n }),
                        }),
                        [t, n],
                    );
                return i.useCallback(
                    (e) => {
                        ((l.current = e), s(e));
                    },
                    [s],
                );
            })(C ?? nl),
            $ = (0, tI.A)(H, null == C ? null : V);
        (i.useEffect(
            () =>
                J.Om.subscribe(
                    (e) => e.inspectedExpressionPosition,
                    (e) => U(e),
                ),
            [],
        ),
            i.useEffect(() => {
                t_.bW.loadIfNecessary();
            }, []));
        let B = s === eO.as.LARGE,
            W = s === eO.as.MEDIUM;
        function z(e, t) {
            return D.rowIndex === e && D.columnIndex === t;
        }
        function X(e) {
            let t = `${e.rowIndex}c${e.columnIndex}`;
            switch (e.type) {
                case T.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                    let { visibleRowIndex: n, columnIndex: s } = e,
                        c = z(n, s),
                        d = e.sectionCollapsedToThreeRows
                            ? c
                                ? (0, tA.M)(P)
                                    ? O
                                    : L
                                : (0, tA.M)(P)
                                  ? j
                                  : N
                            : c
                              ? (0, tA.M)(P)
                                  ? R
                                  : k
                              : (0, tA.M)(P)
                                ? v
                                : b,
                        h = ej.intl.string(e.sectionCollapsedToThreeRows ? ej.t.NZI2Zk : ej.t["/K2RDH"]);
                    return (function () {
                        let {
                                onMouseEnter: n,
                                onMouseLeave: s,
                                handleSelect: o,
                                icon: c,
                                ariaLabel: d,
                                shouldShowRoundHighlight: h,
                            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            { visibleRowIndex: E, columnIndex: p } = e,
                            { ref: I, tabIndex: A, onFocus: y, ...x } = u(p, g) ?? {},
                            S = z(E, p);
                        function C() {
                            m.current || f.current || a(e);
                        }
                        return (0, i.createElement)(
                            "li",
                            { ...x, key: t },
                            (0, l.jsx)(ty.vN, {
                                children: (0, l.jsx)("button", {
                                    "aria-label": d,
                                    ref: I,
                                    className: r()(t7._X, {
                                        [t7.lG]: B,
                                        [t7.Lh]: W,
                                        [t7.Bx]: S && !h,
                                        [t7.TV]: G === t,
                                    }),
                                    onFocus: y ?? C,
                                    onMouseOver: C,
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
                                    (0, tC.G)(e.guildId),
                                    e.sectionCollapsedToThreeRows || _(),
                                    Q.default.track(eB.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                        collapsed: e.sectionCollapsedToThreeRows,
                                        guild_id: e.guildId,
                                    })));
                        },
                        icon: (0, l.jsx)("img", { className: t7.Kk, src: d, alt: "" }),
                        ariaLabel: h,
                        shouldShowRoundHighlight: !0,
                    });
                }
                case T.bm.EMOJI: {
                    let { columnIndex: n, visibleRowIndex: i } = e,
                        s = z(i, n);
                    return (0, l.jsx)(
                        nn,
                        {
                            rowIndex: g,
                            descriptor: e,
                            emojiItemKey: t,
                            isInspected: s,
                            isScrolling: m,
                            isUsingKeyboardNavigation: f,
                            surrogateCodePoint: c,
                            allowAnimatedEmoji: h,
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
                            rowPosition: H?.current?.getBoundingClientRect(),
                            inNitroLockedSection: x,
                            canReorderFavorites: S,
                            reorderRow: C,
                        },
                        t,
                    );
                }
            }
        }
        function Z(e) {
            return (0, l.jsx)("ul", {
                ...d(g),
                [tX]: C?.firstCellIndex,
                className: r()(t7.ND, { [t7.HO]: B, [t7.X$]: W }),
                ref: $,
                children: e.map(X),
            });
        }
        if (I !== eO.s.TOP_GUILD_EMOJI) return Z(t);
        let q = t.filter(
                (e) =>
                    e.subCategory === eO.tm.TOP_GUILD_EMOJI ||
                    (e.subCategory === eO.tm.NEWLY_ADDED_EMOJI &&
                        e.emoji.type === w.i.GUILD &&
                        !F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
            ),
            Y = t.filter(
                (e) =>
                    e.subCategory === eO.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === w.i.GUILD &&
                    F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
            );
        return 0 === Y.length
            ? Z(t)
            : (0, l.jsxs)("div", {
                  className: t7.Ng,
                  children: [
                      (0, l.jsx)("div", { className: r()(t7.V6, { [t7.$3]: 0 === q.length }), children: Z(q) }),
                      (0, l.jsxs)("div", {
                          className: t7.bc,
                          children: [
                              (0, l.jsx)("div", {
                                  className: r()(t7.eE, { [t7.eM]: 1 === Y.length, [t7.Wk]: q.length > 0 }),
                                  children: Z(Y),
                              }),
                              (0, l.jsxs)("div", {
                                  className: r()(t7.lD, { [t7.EI]: B, [t7.qU]: W, [t7.Wk]: q.length > 0 }),
                                  children: [
                                      (0, l.jsx)(tj.A, { foreground: t7.rI }),
                                      (0, l.jsx)(eU.E, {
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
var ns = n(750506),
    nr = n(815807),
    no = n(268463);
function na() {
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
        (t = t0((e) => e.drag?.emoji ?? null)),
        (n = (0, tB.u)().getMonitor()),
        (s = i.useCallback(() => n.getClientOffset(), [n])),
        (r = i.useCallback(() => {
            let { drag: e } = t0.getState();
            null != e &&
                e.toIndex !== e.fromIndex &&
                0 === n.getTargetIds().length &&
                t0.setState({ drag: { ...e, toIndex: e.fromIndex } });
        }, [n])),
        i.useEffect(() => t1, []),
        { emoji: e ? null : t, getPointer: s, settlePointerOutside: r }),
        u = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        m = i.useRef(null),
        f = i.useMemo(() => {
            if (null == o) return null;
            let { id: e, name: t, animated: n } = (0, nr.jq)(o);
            return (0, tu.Ez)({ id: e, name: t, animated: n }, 96);
        }, [o]);
    return (i.useEffect(() => {
        if (null == o) return;
        let e = null,
            t = performance.now(),
            n = 0,
            l = 0,
            i = 0,
            s = () => {
                ((i = requestAnimationFrame(s)), c());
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
                        (l += (n - l) * 0.18)),
                    (r.style.opacity = "1"),
                    (r.style.transform = `translate3d(${o.x}px, ${o.y}px, 0) translate(-50%, -50%) rotate(${l}deg)`));
            };
        return ((i = requestAnimationFrame(s)), () => cancelAnimationFrame(i));
    }, [o, a, c, u]),
    null == o || null == f || "" === f)
        ? null
        : (0, l.jsx)(ns.Ay, {
              children: (0, l.jsx)("div", {
                  ref: m,
                  className: no.q,
                  style: { opacity: 0 },
                  "aria-hidden": !0,
                  children: (0, l.jsx)("img", { className: no.Z, src: f, alt: "" }),
              }),
          });
}
var nc = n(682901),
    nu = n(650583),
    nd = n(524177),
    nm = n(703305),
    nf = n(315584);
let ng = 0;
function nh() {
    0 !== ng && (window.cancelAnimationFrame(ng), (ng = 0));
}
let nE = tt.D + (0, tm.xI)(e8.A.space.PX_10),
    np = nE + 8,
    nI = i.memo(function (e) {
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
                onViewEmojiPacks: g,
                showEmojiPacksDiscovery: h,
                onDismissEmojiPacksDiscovery: p,
                setUpsellConfigs: I,
                sectionDescriptors: A,
                rowCountBySection: x,
                collapsedSections: C,
                setCollapsedSections: _,
                getEmojiItemProps: N,
                getEmojiRowProps: v,
                rowCount: b,
                isUsingKeyboardNavigation: R,
                channelGuildId: O,
                messageId: k,
                isBurstReaction: L,
                canReorderFavorites: P,
            } = e,
            w = (0, M.H)("emoji_picker_list"),
            D = (0, H.RQ)((e) => e.searchQuery),
            U = "" !== D,
            G = h && null != g,
            F = 0;
        G && (F = U ? np : nE);
        let K = i.useCallback(
                (e) => {
                    (c.current?.scrollTo(0), p(e));
                },
                [c, p],
            ),
            B = i.useCallback(
                () =>
                    G && null != g
                        ? (0, l.jsx)(
                              "div",
                              {
                                  className: r()(nf.cn, { [nf.tY]: U }),
                                  onKeyDown: (e) => {
                                      e.key !== nu.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, l.jsx)(tt.A, { onViewEmojiPacks: g, onDismiss: K }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [G, U, g, K],
            ),
            z = i.useRef(!1),
            X = J.Om.useStore((e) => e.activeCategoryIndex),
            q = Z.Sf.useSetting(),
            et = (0, d.bG)([Y.default], () => Y.default.getCurrentUser()),
            en = (0, ee.ki)(et),
            { location: el } = (0, E.p)(),
            { analyticsLocations: ei } = (0, S.Ay)(),
            [es, er] = i.useState(!1),
            {
                listPadding: eo,
                renderRow: ec,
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
                        emojiSize: o,
                        onEmojiSelect: a,
                        onRemovePack: c,
                        searchQuery: u,
                        sectionDescriptors: m,
                        setCollapsedSections: f,
                        getEmojiItemProps: g,
                        getEmojiRowProps: h,
                        isScrolling: p,
                        isUsingKeyboardNavigation: I,
                        allowAnimatedEmoji: A,
                        channelGuildId: y,
                        messageId: x,
                        isBurstReaction: S,
                        canReorderFavorites: C,
                        emojiListRef: _,
                        hasListHeader: N,
                    } = e,
                    v = (0, E.p)(),
                    b = i.useMemo(() => ("" !== n ? e5.A.convert.toCodePoint(n) : ""), [n]),
                    R = i.useCallback(
                        (e) => {
                            let t = m[e],
                                n = m[e + 1];
                            return e >= m.length - 1 ? t.isNitroLocked : t.isNitroLocked && !n.isNitroLocked;
                        },
                        [m],
                    ),
                    O = i.useCallback(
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
                    } = (0, tE.Ay)({ listRef: _, collapsedSections: t, setCollapsedSections: f }),
                    M = i.useCallback(
                        (e, t) => {
                            let n = m.findIndex((t) => t.sectionId === e),
                                l = m[n],
                                i = k(e, n);
                            null != l &&
                                (0, ep.sj)({
                                    location: v.location,
                                    tab: eT.kx.EMOJI,
                                    collapsed: !i,
                                    section: (0, ep.m_)(l.type),
                                    sectionIndex: n,
                                    source: (0, ep.zs)(t),
                                    guildId: l.guild?.id ?? null,
                                    numExpressions: l.count,
                                });
                        },
                        [v, m, k],
                    ),
                    D = i.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            l = e.type === T.bm.EMOJI ? (0, tu.N)(e.emoji) : e.name;
                        (nh(),
                            (ng = window.requestAnimationFrame(() => {
                                (J.Om.setInspectedExpressionPosition(t, n, V.t.MOUSE_EVENT),
                                    J.Om.setSearchPlaceholder(l),
                                    (ng = 0));
                            })));
                    }, []),
                    U = (0, d.bG)([W.HP], () => W.HP.hasHotspot(W._2.FAVORITE_EMOJI_TOOLTIP), []),
                    G = i.useMemo(() => {
                        if (!C) return null;
                        let e = (e) => e[0]?.type === T.bm.EMOJI && e[0].category === eO.s.FAVORITES,
                            t = s.findIndex(e);
                        if (-1 === t) return null;
                        let n = s.filter(e),
                            l = Math.max(...s.map((e) => e.length)),
                            i = n.flatMap((e) => e.flatMap((e) => (e.type === T.bm.EMOJI ? [e] : [])));
                        return {
                            firstRowIndex: t,
                            columnCount: l,
                            emojis: i.map((e) => e.emoji),
                            reorderableCount: i.filter((e) => !e.isDisabled).length,
                        };
                    }, [C, s]),
                    F = i.useMemo(
                        () =>
                            ea().memoize((e, t) => {
                                let n = s[e],
                                    i = m[t.sectionIndex],
                                    r =
                                        null != G && i.sectionId === eO.s.FAVORITES
                                            ? {
                                                  firstCellIndex: (e - G.firstRowIndex) * G.columnCount,
                                                  columnCount: G.columnCount,
                                                  emojis: G.emojis,
                                                  reorderableCount: G.reorderableCount,
                                              }
                                            : null;
                                return (0, l.jsx)(
                                    ni,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: o,
                                        surrogateCodePoint: b,
                                        onInspect: D,
                                        onSelect: a,
                                        getEmojiItemProps: g,
                                        getEmojiRowProps: h,
                                        isScrolling: p,
                                        isUsingKeyboardNavigation: I,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: U,
                                        channelGuildId: y,
                                        category: i.sectionId,
                                        messageId: x,
                                        isBurstReaction: S,
                                        inNitroLockedSection: i.isNitroLocked,
                                        canReorderFavorites: C,
                                        reorderRow: r,
                                        handleScrollUpOnSectionCollapse: function () {
                                            _.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [s, m, o, b, D, a, g, h, p, I, A, U, y, x, S, C, G, _],
                    );
                i.useEffect(() => () => F.cache?.clear?.(), [F]);
                let K = i.useMemo(
                        () =>
                            ea().memoize((e) => {
                                let t = m[e];
                                if (null == t) return;
                                let { guild: n, pack: i, categoryId: s, type: o, sectionId: a } = t;
                                if (o === eO.s.SEARCH_RESULTS) return;
                                let u = (function (e) {
                                        let { type: t, guild: n, categoryId: i } = e;
                                        return t === eO.s.PACK
                                            ? (0, l.jsx)(ey.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === eO.s.GUILD
                                              ? null == n
                                                  ? null
                                                  : (0, l.jsx)(eh.A, {
                                                        guild: n,
                                                        size: 16,
                                                        shouldAnimate: !1,
                                                        className: nd.I4,
                                                    })
                                              : null == i
                                                ? null
                                                : (0, l.jsx)(em.A, {
                                                      categoryId: i,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(t),
                                    d = i?.name ?? n?.name;
                                null != s && (d = (0, j.Nu)(s, n?.name));
                                let f = L(a),
                                    g = w(a),
                                    h =
                                        g.isVisible && null != t.previewEmojis
                                            ? (0, l.jsx)(tp.A, {
                                                  emojis: t.previewEmojis,
                                                  totalCount: t.count,
                                                  className: g.className,
                                              })
                                            : null,
                                    E =
                                        o === eO.s.PACK
                                            ? (0, l.jsx)(e4.Q, {
                                                  text: ej.intl.string(eN.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${ej.intl.string(eN.default["2zxYCx"])} ${i.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== nu.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(i.id),
                                              })
                                            : void 0;
                                return (0, l.jsx)(
                                    tg.Ay,
                                    {
                                        className: r()(nd.ln, nm.bV),
                                        icon: u,
                                        isCollapsed: f,
                                        collapsedPreview: h,
                                        isPreviewShown: g.isVisible,
                                        onClick: (e) => M(a, e),
                                        trailing: E,
                                        children: d,
                                    },
                                    a,
                                );
                            }),
                        [m, L, w, M, c],
                    ),
                    H = (0, tl.k0)(),
                    $ = i.useCallback(
                        (e, n) => {
                            let i = m[e],
                                s = O(e),
                                o = R(e),
                                a = 0 === e ? i.isNitroLocked : O(e - 1),
                                c = i.type === eO.s.PACK && 0 === i.count;
                            return (0, l.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    [tE.uQ]: e,
                                    className: r()(nf.Wy, nd.uW, P(i.sectionId), {
                                        [nf.YD]: e === m.length - 1,
                                        [nf.jl]: t.has(i.sectionId) || c,
                                        [nm.ES]: i.isNitroLocked,
                                        [nm.yW]: a,
                                        [nm.Mk]: o,
                                        [nf.T5]: s || o,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, P, O, R],
                    ),
                    B = i.useCallback(
                        (e) =>
                            O(e)
                                ? H
                                    ? (0, l.jsx)(
                                          "div",
                                          { [tE.zZ]: !0, children: (0, l.jsx)(ta.a, {}) },
                                          "nitro-start-divider",
                                      )
                                    : (0, l.jsx)(th.p, {}, "nitro-start-divider")
                                : R(e)
                                  ? (0, l.jsx)(th.v, {}, "nitro-end-divider")
                                  : null,
                        [O, R, H],
                    ),
                    z = i.useCallback((e) => (O(e) ? 41 : 33 * !!R(e)), [O, R]);
                return {
                    listPadding: i.useMemo(() => ["" === u || N ? 0 : 8, 0, 72, 0], [u, N]),
                    renderRow: F,
                    renderSection: $,
                    renderSectionHeader: K,
                    renderSectionFooter: B,
                    sectionHeaderHeight: i.useCallback((e) => 40 * (m[e].type !== eO.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: z,
                };
            })({
                collapsedSections: C,
                diversitySurrogate: o,
                emojiGrid: a,
                emojiSize: u,
                onEmojiSelect: m,
                onRemovePack: f,
                searchQuery: D,
                sectionDescriptors: A,
                setCollapsedSections: _,
                getEmojiItemProps: N,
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
            (t = i.useCallback(() => {
                let e = c.current?.getScrollerNode();
                if (null == e) return;
                let t = e.querySelectorAll(`.${CSS.escape(nm.ES)}`),
                    n = e.querySelector(`.${CSS.escape(nm.yW)}`);
                for (let e of t)
                    e !== n &&
                        (null == n
                            ? e.style.removeProperty("--custom-nitro-glow-offset")
                            : e.style.setProperty("--custom-nitro-glow-offset", `${e.offsetTop - n.offsetTop + 44}px`));
            }, [c])),
            i.useLayoutEffect(t),
            i.useEffect(() => {
                let e = c.current?.getScrollerNode();
                if (null != e)
                    return (e.addEventListener("scroll", t, { passive: !0 }), () => e.removeEventListener("scroll", t));
            }, [c, t]));
        let eA = i.useCallback(
                (e) => {
                    (eI(e),
                        nA({
                            emojiListRef: c,
                            sectionDescriptors: A,
                            scrollTop: e,
                            searchQuery: D,
                            setShowUpsell: er,
                        }));
                },
                [eI, c, A, D, er],
            ),
            ex = A.length > 0;
        (i.useEffect(() => {
            es &&
                (Q.default.track(eB.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: nc.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: el,
                    location_stack: ei,
                }),
                (0, ts.sq)(eB.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, tr.uq)(nc.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [el, ei, es]),
            i.useEffect(() => {
                "" !== D && er(!1);
            }, [D]));
        let eS = i.useRef(null);
        i.useEffect(
            () => (
                clearTimeout(eS.current),
                (eS.current = setTimeout(() => {
                    (ex
                        ? e6.O.announce(ej.intl.string(ej.t.uZ4F2O), "polite")
                        : e6.O.announce(ej.intl.string(ej.t.IxxiKF), "assertive"),
                        (eS.current = null));
                }, 200)),
                () => {
                    clearTimeout(eS.current);
                }
            ),
            [ex, D],
        );
        let eC = (0, l.jsx)(eU.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: ej.intl.string(ej.t.IxxiKF),
        });
        return (0, l.jsxs)("div", {
            className: nf.AD,
            children: [
                ex
                    ? (0, l.jsx)(te.A, {
                          role: "none presentation",
                          className: nf.p_,
                          listPadding: eo,
                          renderListHeader: G ? B : void 0,
                          listHeaderHeight: G ? F : void 0,
                          onScroll: eA,
                          renderRow: ec,
                          renderSection: eu,
                          renderSectionHeader: ed,
                          renderSectionFooter: ef,
                          rowCount: b,
                          rowCountBySection: x,
                          rowHeight: u + 8 + 2,
                          sectionHeaderHeight: eg,
                          sectionFooterHeight: eE,
                          stickyHeaders: !0,
                          ref: c,
                      })
                    : G
                      ? (0, l.jsxs)(e7.B, {
                            className: nf.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [B(), (0, l.jsx)(e9.A, { message: eC, className: nf.XE })],
                        })
                      : (0, l.jsx)(e9.A, { message: eC, className: nf.BZ }),
                P ? (0, l.jsx)(na, {}) : null,
                en || e3.Fr
                    ? null
                    : (0, l.jsx)(tf.A, {
                          children: (0, l.jsx)(to.d, {
                              className: nm.Kv,
                              showUpsell: es,
                              text:
                                  ((n = (0, td.Dd)(nc.PremiumTypes.TIER_2)),
                                  ej.intl.format(ej.t.gMVjeS, {
                                      nitroTierName: n,
                                      onClick: () => {
                                          I({ type: T.a2.PREMIUM, emojiDescriptor: void 0 });
                                      },
                                  })),
                              button: ((s = (0, ti.qD)()), (0, td.LE)(s, nc.pe.TIER_2) ?? ej.intl.string(ej.t.BmJkbd)),
                              buttonAnalyticsObject: { section: eB.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, l.jsx)(tc.l, {
                                  size: "sm",
                                  className: nm.ij,
                                  location: y.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                              }),
                          }),
                      }),
            ],
        });
    }),
    nA = ea().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: l, searchQuery: i, setShowUpsell: s } = e;
            s(
                (0, tn.s)({ listRef: t, searchQuery: i, nitroLockedSectionStates: n, scrollTop: l })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var ny = n(580055);
let nx = eO.as.MEDIUM,
    nS = new Set([eO.s.GUILD, eO.s.PACK, eO.s.UNICODE, eO.s.FAVORITES, eO.s.RECENT]);
function nC(e) {
    return e.stopPropagation();
}
function n_() {
    (nh(), (0, el.Uf)(J.Om));
}
function nj(e) {
    (0, el.J2)(e) && n_();
}
function nN(e, t) {
    J.Om.setInspectedExpressionPosition(e, t, V.t.GRID_NAVIGATOR_EVENT);
}
let nv = [
        { name: "--custom-burst-pulse-travel", syntax: "<angle>", inherits: !0, initialValue: "0deg" },
        { name: "--custom-burst-pulse-spread", syntax: "<angle>", inherits: !0, initialValue: "16deg" },
        { name: "--custom-burst-pulse-depth", syntax: "<length>", inherits: !0, initialValue: "16px" },
        { name: "--custom-burst-pulse-color", syntax: "<color>", inherits: !0, initialValue: "#b88cf5" },
    ],
    nb = !1;
function nR(e) {
    let { panelRef: t, className: n } = e,
        s = i.useRef(null),
        [o, a] = i.useState(null);
    return (
        i.useLayoutEffect(() => {
            let e = t.current,
                n = s.current?.parentElement;
            if (null == e || null == n) return;
            function l() {
                if (null == e || null == n) return;
                let t = e.getBoundingClientRect(),
                    l = n.getBoundingClientRect();
                a({ inset: "auto", top: t.top - l.top, left: t.left - l.left, width: t.width, height: t.height });
            }
            l();
            let i = new ResizeObserver(l);
            return (i.observe(e), i.observe(n), () => i.disconnect());
        }, [t]),
        (0, l.jsx)("div", {
            ref: s,
            className: r()(eY.TI, n),
            style: o ?? void 0,
            "aria-hidden": !0,
            children: (0, l.jsx)("div", { className: eY.Pt }),
        })
    );
}
let nO = a()(j.bo, 200),
    nT = a()(j.Wi, 200),
    nk = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nL = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nP = [],
    nw = i.memo(function (e) {
        let t,
            n,
            s,
            o,
            {
                pickerIntention: a,
                channel: el,
                closePopout: eo,
                hasTabWrapper: ea = !1,
                onSelectEmoji: ec,
                containerWidth: eu,
                guildId: ed,
                onNavigateAway: em,
                persistSearch: ef,
                analyticsOverride: eg = nk,
                messageId: eh,
                showAddEmojiButton: eE,
                showOptionsButton: ep,
                showOnlyUnicode: eI = !1,
                headerLead: eA,
                ref: ey,
                searchConfig: ex,
                defaultSearchPlaceholder: eS,
                isViewingEmojiPacks: eC,
                onViewEmojiPacksChange: ej,
                upsellContainer: eN,
            } = e,
            [ev, eb] = i.useState(null),
            eR = i.useRef(""),
            eT = (0, H.RQ)((e) => e.searchQuery),
            ek = i.useRef(null),
            eL = i.useRef(null),
            eP = i.useRef(null),
            ew = (0, M.H)("emoji_picker") && !eI && (0, R.z)(a);
        i.useEffect(() => {
            ew && (0, D.Fp)();
        }, [ew]);
        let [eD, eU] = i.useState(!1),
            eG = ew && (eC ?? eD),
            eF = ej ?? eU,
            eK = i.useCallback(() => {
                ((0, H.Ri)(""), eF(!0));
            }, [eF]),
            eJ = i.useRef(null),
            eH = i.useRef(null),
            eV =
                ((t = i.useRef(!1)),
                (n = i.useCallback(() => {
                    t.current = eJ.current?.contains(document.activeElement) === !0;
                }, [eJ])),
                (s = i.useRef(eG)),
                i.useEffect(() => {
                    (s.current && !eG && t.current && eP.current?.focus(), (t.current = !1), (s.current = eG));
                }, [eG, eP]),
                n),
            e$ = i.useCallback(() => {
                (eV(), eF(!1));
            }, [eV, eF]),
            [eW, ez] = (0, C.kn)(ew && !eG ? nL : nP),
            eX = eW === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eZ = i.useCallback(
                (e) => {
                    (e === e_.i.USER_DISMISS && eP.current?.focus(), ez(e));
                },
                [ez],
            ),
            e3 = i.useCallback((e) => {
                (eP.current?.focus(), (0, D.M5)(e));
            }, []),
            e5 = (0, G.A)(ew),
            e4 = (0, d.bG)([q.A], () => (null == el && null != ed ? q.A.getDefaultChannel(ed) : null), [el, ed]),
            e8 = el ?? e4,
            e6 = e8?.getGuildId() ?? ed ?? null,
            [e7, e9] = i.useState(!1),
            te = i.useRef(null),
            tt = Y.default.getCurrentUser(),
            tn = (0, ee.ki)(tt),
            tl = e7 && tn,
            ti = tl && null != eh ? eh : null,
            ts = (function (e) {
                let t = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
                    [n, l] = i.useState(e),
                    [s, r] = i.useState(null);
                return (
                    n !== e && (l(e), r(e || t ? null : (s ?? 0) + 1)),
                    i.useEffect(() => {
                        if (null == s) return;
                        let e = setTimeout(() => r(null), 300);
                        return () => clearTimeout(e);
                    }, [s]),
                    null != s
                );
            })(tl),
            tr = tl || ts;
        tr &&
            (function () {
                if (!nb && "u" > typeof CSS && null != CSS.registerProperty)
                    for (let e of ((nb = !0), nv))
                        try {
                            CSS.registerProperty(e);
                        } catch {
                            continue;
                        }
            })();
        let to = i.useRef(null),
            [ta, tc] = i.useState(null);
        i.useEffect(() => {
            if (!tr) return;
            let e = to.current?.parentElement;
            if (null != e)
                return (
                    t(),
                    e.addEventListener("scroll", t, { capture: !0, passive: !0 }),
                    () => e.removeEventListener("scroll", t, { capture: !0 })
                );
            function t() {
                let e = eL.current?.getScrollerNode() ?? eH.current?.getScrollerNode();
                if (null == e) return void tc(null);
                let t = e.getBoundingClientRect().top,
                    n = e.scrollTop > 0 ? e.querySelectorAll(`.${CSS.escape(nd.ln)}`) : [],
                    l = null;
                for (let e of n) {
                    let n = e.getBoundingClientRect();
                    n.top <= t + 1 && n.bottom > t && (l = e);
                }
                tc(l);
            }
        }, [tr, eT]);
        let { location: tu } = (0, E.p)(),
            { page: td, section: tm, object: tf, openPopoutType: tg, popoutLocation: th } = eg,
            tE = i.useMemo(() => ({ ...tu, section: tm ?? eB.JJy.EMOJI_PICKER_POPOUT }), [tu, tm]),
            { analyticsLocations: tp } = (0, S.Ay)(y.A.EMOJI_PICKER),
            tI = (0, ny.M)(a, e6, eI),
            tA = (0, d.bG)([X.Ay], () => X.Ay.emojiPickerSortOrder),
            ty = tI ? tA : tD.h.DEFAULT,
            tx = (0, d.bG)([P.Ay], () =>
                (0, er.P5)(ty)
                    ? a === eq.EmojiIntention.REACTION
                        ? P.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : P.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : er.Bi,
            ),
            tS = i.useCallback((e, t) => (nS.has(t.type) ? (0, ny.A)(e, ty, tx) : e), [ty, tx]),
            { diversitySurrogate: tC } = (0, d.cf)([P.Ay], () => ({ diversitySurrogate: P.Ay.diversitySurrogate })),
            t_ = a === eq.EmojiIntention.REACTION,
            tj = i.useMemo(
                () => ex ?? (t_ ? { emoji: { onSelect: ec }, stickers: null, gifs: null, isTabScoped: !0 } : void 0),
                [ex, t_, ec],
            ),
            tN = null != tj,
            tv = tN && "" !== eT,
            tb = t_ && tv,
            tR = (0, j.sL)(tN ? "" : eT, e8, a, { showOnlyUnicode: eI }),
            tO = i.useCallback(() => eP.current?.focus(), [eP]);
        (0, es.A)(tv, tO);
        let tT = null == tR ? 0 : tR.locked.length + tR.unlocked.length,
            tk = Z.iM.useSetting(),
            tL = i.useMemo(() => new Set(tk), [tk]),
            tP = i.useCallback((e) => {
                Z.iM.updateSetting(Array.from(e));
            }, []),
            tw = (0, $.oV)({
                gridWrapperRef: ek,
                containerWidth: eu,
                showingEmptyState: tv,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: tM,
                sectionDescriptors: tU,
                emojiGrid: tG,
                columnCounts: tF,
            } = (0, T.wu)({
                gridWidth: tw,
                fallbackGuildId: e6,
                channel: e8,
                pickerIntention: a,
                emojiSearchResults: tR,
                collapsedSections: tL,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: nx,
                pinnedPacks: e5,
                showOnlyUnicode: eI,
                sortSectionEmojis: ty === tD.h.DEFAULT ? void 0 : tS,
            }),
            { newlyAddedEmojis: tK } = (0, v.A)(e6, a),
            tJ = tL.size;
        (0, N.y)({
            intention: a,
            isBurstReaction: e7,
            analyticsObject: tf,
            extraProperties: { sort_order: ty, num_sections_collapsed: tJ },
        });
        let tV = i.useCallback(
            (e) => {
                let t = tK.length > 0 ? tK[0].id : null;
                ((0, K.uV)(e6, t),
                    (0, N.A)({
                        intention: a,
                        isBurstReaction: e7,
                        analyticsObject: tf,
                        extraProperties: { ...e, sort_order: ty, num_sections_collapsed: tJ },
                    }));
            },
            [tK, e6, a, e7, tf, ty, tJ],
        );
        i.useImperativeHandle(ey, () => ({ onPickerOpen: tV }), [tV]);
        let t$ = i.useCallback(() => {
                (eo(),
                    em?.(),
                    (0, z.A)({
                        subscriptionTier: nc.pe.TIER_2,
                        analyticsLocations: [...tp, y.A.EMOJI_PACKS],
                        analyticsObject: { ...tE, object: eB.ZSU.EMOJI },
                    }));
            }, [tE, tp, eo, em]),
            tB = (0, T.Mq)({
                pickerIntention: a,
                selectedChannel: e8,
                fallbackGuildId: e6,
                closePopout: eo,
                onSelectEmoji: ec,
                setUpsellConfigs: (e) => {
                    e?.type === T.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === w.i.PACK ? t$() : eb(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eT
                        ? (0, j.Wf)({
                              emoji: e.emoji,
                              location: { ...tE, object: eB.ZSU.EMOJI },
                              searchQuery: eT,
                              isLocked: null != t,
                              intention: a,
                              messageId: eh,
                          })
                        : (0, j._7)({
                              emoji: e.emoji,
                              location: { ...tE, object: tf ?? eB.ZSU.EMOJI, ...(null != td && { page: td }) },
                              pickerIntention: a,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === eO.tm.NEWLY_ADDED_EMOJI && F.A.isNewerThanLastSeen(e6, e.emoji.id),
                              isBurstReaction: e7,
                              messageId: eh,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, j.C5)({ emoji: e.emoji, location: { ...tE, object: eB.ZSU.EMOJI } });
                },
            }),
            tW = i.useCallback(() => {
                (eo(), em?.());
            }, [eo, em]),
            {
                getItemProps: tz,
                getRowProps: tX,
                gridContainerProps: tZ,
                handleGridContainerKeyDown: tq,
                isUsingKeyboardNavigation: tY,
            } = (function (e) {
                let {
                        analyticsLocation: t,
                        pickerIntention: n,
                        columnCounts: l,
                        onSelectEmoji: s,
                        onSelectPackEmoji: r,
                        emojiGrid: o,
                        emojiList: a,
                        channelGuildId: c,
                        isBurstReaction: m,
                    } = e,
                    f = (0, d.bG)([P.Ay], () => P.Ay.getDisambiguatedEmojiContext(c), [c]),
                    h = i.useCallback(
                        (e, l) => {
                            if (e.type === T.bm.EMOJI) {
                                if (e.emoji.type === w.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !l.shiftKey,
                                        toggleFavorite: l.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && l.altKey)
                                    return void (f.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, g.Sw)(e.emoji)
                                        : ((0, j.C5)({ emoji: e.emoji, location: { ...t, object: eB.ZSU.EMOJI } }),
                                          (0, g.V4)(e.emoji)));
                                let i = {
                                    page: null != c ? eB.liQ.GUILD_CHANNEL : eB.liQ.DM_CHANNEL,
                                    section: eB.JJy.EMOJI_PICKER_POPOUT,
                                    object: eB.ZSU.EMOJI,
                                };
                                (m &&
                                    (i = {
                                        page: null != c ? eB.liQ.GUILD_CHANNEL : eB.liQ.DM_CHANNEL,
                                        section: eB.JJy.EMOJI_PICKER_POPOUT,
                                        object: eB.ZSU.EMOJI,
                                    }),
                                    (0, j._7)({
                                        emoji: e.emoji,
                                        location: i,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === eO.tm.NEWLY_ADDED_EMOJI &&
                                            F.A.isNewerThanLastSeen(c, e.emoji.id),
                                    }),
                                    s({ emoji: e.emoji, willClose: !l.shiftKey, isBurst: m }));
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
                        columnCounts: l,
                        gridNavigatorId: eO.lq,
                        itemGrid: o,
                        itemList: a,
                        onGridNavigatorItemSelect: h,
                        onGridNavigatorPositionChange: nN,
                    });
                return (
                    i.useEffect(
                        () =>
                            J.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: l } = e;
                                    l !== V.t.GRID_NAVIGATOR_EVENT && E({ type: u.n.SET_FOCUSED_POSITION, x: t, y: n });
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
                analyticsLocation: tE,
                columnCounts: tF,
                onSelectEmoji: ec,
                onSelectPackEmoji: tB,
                emojiGrid: tG,
                emojiList: eL,
                channelGuildId: e6,
                isBurstReaction: tl,
            });
        (((e, t) => {
            let [n, l] = i.useState(null);
            (i.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), l(null));
            }, [t, n]),
                i.useEffect(() => {
                    l(J.Om.getState().activeCategoryIndex);
                }, [e]));
        })(eu, eL),
            i.useLayoutEffect(() => {
                eP.current?.focus();
            }, [eu, eP]),
            i.useEffect(() => {
                eG && "" !== eT && eF(!1);
            }, [eG, eT, eF]),
            i.useEffect(() => {
                ef || (0, H.Ri)("");
            }, [ef]),
            i.useEffect(
                () => (
                    Q.default.track(eB.HAw.OPEN_POPOUT, {
                        type: tg ?? "Emoji Picker",
                        guild_id: e6,
                        location: th,
                        ...(0, x.dI)(e8),
                    }),
                    () => {
                        (nO.cancel(), nT.cancel());
                    }
                ),
                [tg, e6, th, e8],
            ),
            (0, p.Ay)(() => ((0, j.V$)({ intention: a, location: tE }), (eR.current = eT), J.Om.resetStoreState)),
            i.useEffect(() => () => (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP), []),
            i.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = J.Om.getState().inspectedExpressionPosition;
                tG[t]?.[e] == null && 0 !== e && J.Om.setInspectedExpressionPosition(0, 0);
            }, [tG]),
            i.useEffect(() => {
                if (("" === eR.current && "" !== eT && (0, j.EG)(tE, a), "" !== eT && eR.current !== eT && !tN)) {
                    let e = J.Om.getAnalyticsId();
                    0 === tT
                        ? nO({ location: tE, searchQuery: eT, intention: a, loadId: e })
                        : nT({
                              totalResults: tT,
                              numEmojiLocked: tR?.locked.length ?? 0,
                              location: tE,
                              searchQuery: eT,
                              intention: a,
                              loadId: e,
                          });
                }
                eR.current = eT;
            }, [eT, tE, tT, tR, a, tN]));
        let [tQ, t0] = i.useState(null),
            t1 = ea ? eN : tQ,
            t2 = ea ? "div" : f.l,
            t3 = i.useId(),
            t5 = null != eA && !ea;
        function t4(e, t) {
            tB(e, { ...t, isBurst: tl });
        }
        ev?.type === T.a2.PREMIUM
            ? ((o = (0, l.jsx)(L.default, {
                  fillsPanel: !0,
                  onUpsellClicked: tW,
                  emojiDescriptor: ev.emojiDescriptor,
                  pickerIntention: a,
                  analyticsLocation: tE,
                  onClose: () => eb(null),
                  channel: e8,
              })),
              null != t1 && (o = (0, c.createPortal)(o, t1)))
            : ev?.type === T.a2.ROLE_SUBSCRIPTION &&
              (o = (0, l.jsx)(B.A, { onClose: () => eb(null), guildId: ev.guildId, emojiId: ev.emojiId }));
        let t8 = (0, I.A)((e, t, n) => {
                t4(
                    {
                        type: T.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: nx,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eO.s.PACK,
                        subCategory: eO.tm.NONE,
                    },
                    n,
                );
            }),
            t6 = (0, l.jsx)(e1, {
                channel: e8,
                headerLead: eA,
                headerLeadId: t3,
                pickerIntention: a,
                emojiListRef: eL,
                onKeyDown: (e) => {
                    tv ? eH.current?.handleKeyDown(e) : eG || tq?.(e);
                },
                searchBarRef: eP,
                isBurstReaction: e7,
                hasNitro: tn,
                onBurstReactionToggle: function () {
                    (e9(!e7), eP.current?.focus());
                },
                burstToggleRef: te,
                showAddEmojiButton: eE,
                showOptionsButton: ep,
                showSortOptions: tI,
                closePopout: eo,
                defaultSearchPlaceholder: eS,
                isShowingSearchResults: tv,
            }),
            t7 = [];
        P.Ay.hasFavoriteEmojis(e6) || t7.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let t9 = (0, l.jsxs)(i.Fragment, {
                children: [
                    ea ? t6 : null,
                    (0, l.jsxs)("div", {
                        className: eY.uK,
                        ref: ek,
                        children: [
                            tr ? (0, l.jsx)(nR, { panelRef: to }) : null,
                            (0, l.jsxs)("div", {
                                inert: eG,
                                children: [
                                    (0, l.jsx)(k.A, { channel: e8, closePopout: eo }),
                                    (0, l.jsx)(_.Ay, {
                                        contentTypes: t7,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, l.jsx)(O.A, { markAsDismissed: () => n(e_.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, l.jsxs)("div", {
                                className: eY.Iy,
                                id: eO.lq,
                                ...tZ,
                                inert: eG,
                                children: [
                                    tr && ta?.isConnected === !0
                                        ? (0, c.createPortal)(
                                              (0, l.jsx)("div", {
                                                  className: eY.Uq,
                                                  "aria-hidden": !0,
                                                  children: (0, l.jsx)(nR, { panelRef: to, className: eY.A5 }),
                                              }),
                                              ta,
                                          )
                                        : null,
                                    null != tw
                                        ? (0, l.jsx)(nI, {
                                              collapsedSections: tL,
                                              diversitySurrogate: tC,
                                              emojiGrid: tG,
                                              emojiListRef: eL,
                                              emojiSize: nx,
                                              getEmojiItemProps: tz,
                                              getEmojiRowProps: tX,
                                              gridWidth: tw,
                                              isUsingKeyboardNavigation: tY,
                                              onEmojiSelect: t4,
                                              onRemovePack: e3,
                                              onViewEmojiPacks: ew ? eK : void 0,
                                              showEmojiPacksDiscovery: eX,
                                              onDismissEmojiPacksDiscovery: eZ,
                                              setUpsellConfigs: eb,
                                              rowCount: tG.length,
                                              rowCountBySection: tM,
                                              sectionDescriptors: tU,
                                              setCollapsedSections: tP,
                                              channelGuildId: e6,
                                              messageId: eh,
                                              isBurstReaction: tl,
                                              canReorderFavorites: ty === tD.h.DEFAULT,
                                          })
                                        : null,
                                ],
                            }),
                            eG ? null : (0, l.jsx)(tH, { className: eY.GU }),
                            eG
                                ? (0, l.jsx)("div", {
                                      className: eY.JZ,
                                      ref: eJ,
                                      "data-packs-inline": !0,
                                      children: (0, l.jsx)(U.A, {
                                          onSelectEmoji: t8,
                                          listClassName: eY.N,
                                          headerClassName: eY.Uf,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    eG
                        ? null
                        : (0, l.jsx)(e2.Yz, {
                              emojiGrid: tG,
                              className: eY.qV,
                              guildId: e6,
                              pickerIntention: a,
                              channel: e8,
                              burstPreviewMessageId: ti,
                          }),
                    eG ? null : o,
                    a === eq.EmojiIntention.REACTION
                        ? (0, l.jsx)(b.A, { targetElementRef: te, shouldShow: e7 && !tn, onDismiss: () => e9(!1) })
                        : null,
                ],
            }),
            ne = (0, l.jsx)(h.A, {
                ...tE,
                children: (0, l.jsxs)(t2, {
                    id: eO.Do,
                    "aria-labelledby": ea ? eO.k1 : t5 ? eQ(t3) : void 0,
                    "aria-describedby": t5 ? e0(t3) : void 0,
                    role: ea ? "tabpanel" : void 0,
                    ref: ea ? void 0 : t0,
                    className: r()(eY.iE, { [eY.r6]: ea, [eY.T2]: null != eA, [eY.cB]: tr, [eY.Kg]: tb, [eY.dp]: ts }),
                    children: [
                        tr
                            ? (0, l.jsx)("div", {
                                  ref: to,
                                  className: eY.TI,
                                  "aria-hidden": !0,
                                  children: (0, l.jsx)("div", { className: eY.Pt }),
                              })
                            : null,
                        tr
                            ? (0, l.jsxs)("div", {
                                  className: eY.Wu,
                                  "aria-hidden": !0,
                                  children: [
                                      (0, l.jsxs)("div", {
                                          className: eY.Zl,
                                          children: [
                                              (0, l.jsx)("div", { className: eY.oS }),
                                              (0, l.jsx)("div", { className: eY.Jt }),
                                          ],
                                      }),
                                      (0, l.jsxs)("div", {
                                          className: eY.WL,
                                          children: [
                                              (0, l.jsx)("div", { className: eY.OJ }),
                                              (0, l.jsx)("div", { className: r()(eY.OJ, eY.GR) }),
                                          ],
                                      }),
                                  ],
                              })
                            : null,
                        ea ? null : t6,
                        (0, l.jsxs)("div", {
                            className: eY.Fb,
                            onScroll: nC,
                            onMouseLeave: n_,
                            onMouseMove: nj,
                            children: [
                                tv && null != tj
                                    ? (0, l.jsxs)(i.Fragment, {
                                          children: [
                                              ea ? t6 : null,
                                              (0, l.jsx)(ei.Ay, {
                                                  ref: eH,
                                                  channel: e8,
                                                  pickerIntention: a,
                                                  config: tj,
                                                  primaryType: "emoji",
                                                  hasRail: !t_,
                                                  setUpsellConfigs: eb,
                                                  analyticsLocation: tE,
                                                  closePopout: eo,
                                                  isBurstReaction: tl,
                                                  messageId: eh,
                                              }),
                                              o,
                                          ],
                                      })
                                    : t9,
                                (0, l.jsx)(et.dR, { className: eY.qV }),
                            ],
                        }),
                        tv
                            ? null
                            : (0, l.jsx)(eM, {
                                  className: eY.jv,
                                  emojiListRef: eL,
                                  sectionDescriptors: tU,
                                  intention: a,
                                  channel: e8,
                                  fallbackGuildId: e6,
                                  pinnedPacks: e5,
                                  showOnlyUnicode: eI,
                                  onViewEmojiPacks: ew ? eK : void 0,
                                  onLeaveEmojiPacks: eG ? e$ : void 0,
                                  isViewingEmojiPacks: eG,
                                  showEmojiPacksDiscovery: eX,
                                  onDismissEmojiPacksDiscovery: ez,
                              }),
                    ],
                }),
            });
        return (0, l.jsx)(S.f5, { value: tp, children: (0, l.jsx)(en.$W, { children: ne }) });
    });
