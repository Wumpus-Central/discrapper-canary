(n.d(t, { A: () => nP }), n(321073));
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
    C = n(688810),
    _ = n(263775),
    j = n(379848),
    S = n(822123),
    N = n(141862),
    v = n(316884),
    b = n(370968),
    R = n(200589),
    O = n(624751),
    T = n(484333),
    k = n(178898),
    L = n(148361),
    w = n(121681),
    P = n(770335),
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
    Z = n(964404),
    X = n(253932),
    q = n(808728),
    Y = n(287809),
    Q = n(129230),
    ee = n(474090),
    et = n(974504),
    en = n(225076),
    ei = n(126136),
    el = n(463180),
    es = n(595631),
    er = n(773506),
    eo = n(435558),
    ea = n.n(eo),
    ec = n(837381),
    eu = n(460905),
    ed = n(565645),
    em = n(535622),
    ef = n(318845),
    eh = n(531685),
    eg = n(400041),
    eE = n(950979),
    ep = n(360627),
    eI = n(866665),
    eA = n(939249),
    ey = n(403581),
    ex = n(329921),
    eC = n(713517),
    e_ = n(941971),
    ej = n(49999),
    eS = n(146587),
    eN = n(997758),
    ev = n(468785),
    eb = n(352412);
function eR(e) {
    let { onClick: t, listItemId: n, isSelected: s = !1, showDiscoveryDot: o, onDismissDiscovery: a } = e,
        c = eS.intl.string(eN.default["3D0GLv"]),
        u = (0, ec.rm)(n),
        d = l.useRef(null),
        { isHoveringOrFocusing: m } = (0, eC.A)(d);
    return (0, i.jsxs)(l.Fragment, {
        children: [
            (0, i.jsx)(eI.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, i.jsxs)("div", {
                    className: eb.HE,
                    children: [
                        (0, i.jsxs)(eA.D, {
                            innerRef: d,
                            ...u,
                            "aria-label": o ? `${c}, ${eS.intl.string(eS.t.y2b7CA)}` : c,
                            "aria-current": s ? "true" : void 0,
                            className: r()(ev.Vs, ev._V, { [ev.z]: s }),
                            onClick: function () {
                                (o && a(ej.i.TAKE_ACTION), t());
                            },
                            children: [
                                (0, i.jsx)("div", {
                                    className: ev.G3,
                                    children: (0, i.jsx)(e_.A, { selected: s, hovered: m }),
                                }),
                                (0, i.jsx)(ey.NitroWheelIcon, {
                                    size: "custom",
                                    width: 20,
                                    height: 20,
                                    color: "currentColor",
                                    className: ev.Yl,
                                }),
                            ],
                        }),
                        o ? (0, i.jsx)(ex.N, { className: eb.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: ev.me }),
        ],
    });
}
var eO = n(732139),
    eT = n(698279);
let ek = "expression-guild-",
    { itemIdForIndex: eL } = (0, ef.J)(ek),
    ew = `${ek}view-emoji-packs`;
function eP(e) {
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
        h = !u && c,
        g = o.type === eO.s.GUILD ? o.guild : null,
        E = o.type === eO.s.PACK ? o.pack : null,
        p = o.type === eO.s.GUILD || o.type === eO.s.PACK ? null : o.id,
        I = r[n + 1],
        A = r[n - 1],
        y = null != E && null != A && A.type !== eO.s.PACK,
        x = null != E && I?.type !== eO.s.PACK,
        C = null != I && null != g && I.type !== eO.s.GUILD;
    return (0, i.jsxs)(l.Fragment, {
        children: [
            y ? (0, i.jsx)(eE.iQ, {}) : null,
            (0, i.jsxs)(eE.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case eO.s.GUILD:
                            return e.guild.name;
                        case eO.s.PACK:
                            return e.pack.name;
                        case eO.s.UNICODE:
                            return (0, S.Nu)(e.id);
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
                        guildId: g?.id ?? null,
                    }),
                        a(n));
                },
                children: [
                    null != g
                        ? (0, i.jsx)(eg.A, {
                              guild: g,
                              isSelected: f,
                              shouldAnimate: h,
                              isLocked: o.type === eO.s.GUILD && o.isNitroLocked,
                          })
                        : null,
                    null != E
                        ? (0, i.jsx)(ed.A, {
                              alt: "",
                              animated: !u,
                              shouldAnimate: h,
                              className: eb.ty,
                              emojiId: E.representativeEmojiId,
                          })
                        : null,
                    null != p
                        ? (0, i.jsx)(em.A, {
                              categoryId: p,
                              className: eE.FB.categoryIcon,
                              height: 20,
                              width: 20,
                              size: "custom",
                          })
                        : null,
                ],
            }),
            C || x ? (0, i.jsx)(eE.iQ, {}) : null,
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
            onLeaveEmojiPacks: h,
            isViewingEmojiPacks: g = !1,
            showEmojiPacksDiscovery: p,
            onDismissEmojiPacksDiscovery: I,
        } = e,
        y = J.Om.useStore((e) => e.activeCategoryIndex),
        x = (0, T.cr)({ sectionDescriptors: s, emojiListRef: n }),
        C = l.useCallback(
            (e) => {
                (h?.(), x(e));
            },
            [h, x],
        ),
        _ = (0, E.p)(),
        j = (0, S.ss)(o, a, { guildId: a?.guild_id ?? c }),
        N = l.useMemo(() => (0, R.t)(m ? (0, S.CQ)() : j, u), [j, u, m]),
        v = l.useRef(null),
        b = (0, d.bG)([eh.A], () => eh.A.isFocused()),
        O = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        k = l.useMemo(
            () =>
                ea().memoize(
                    (e, t) => {
                        let n = N[t];
                        if (null != n)
                            return (0, i.jsx)(
                                eP,
                                {
                                    activeIndex: y,
                                    analyticsContext: _,
                                    categories: N,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: C,
                                    isWindowFocused: b,
                                    useReducedMotion: O,
                                    isViewingEmojiPacks: g,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [y, _, N, C, b, O, g],
        ),
        L = 65 * (null != f),
        w = l.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, i.jsx)(
                        eR,
                        { listItemId: ew, onClick: f, isSelected: g, showDiscoveryDot: p, onDismissDiscovery: I },
                        "view-emoji-packs",
                    );
                };
        }, [f, g, p, I]),
        P = l.useCallback(
            (e, t) => {
                let n = N[t],
                    i = N[t - 1],
                    l = N[t + 1];
                return n.type === eO.s.PACK
                    ? 52 + 13 * (Number(null != i && i.type !== eO.s.PACK) + Number(l?.type !== eO.s.PACK))
                    : n.type === eO.s.GUILD && null != l && l.type !== eO.s.GUILD
                      ? 65
                      : 52;
            },
            [N],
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
            N.forEach((l) => {
                l.type === eO.s.GUILD || l.type === eO.s.PACK
                    ? ((t += 1), (n += 1))
                    : l.type === eO.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let l = N.some((e) => e.type === eO.s.PACK) ? (N[0]?.type === eO.s.PACK ? 1 : 2) : 0,
                s = L + 52 * t + 13 + 13 * l;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: s, rowCountBySection: [e, n, i] };
        }, [N, L]),
        G = l.useCallback(() => v.current?.getSectionDescriptors()[2]?.offset.top ?? D, [D]),
        F = l.useCallback(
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
    return (0, i.jsx)(ef.A, {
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
        categoryHeight: P,
        getScrollOffsetForIndex: $,
        rowCountBySection: U,
        navId: "emoji-picker-categories",
        itemIdPrefix: ek,
        renderListHeader: w,
        listHeaderHeight: L,
        children: (e) =>
            H
                ? (0, i.jsx)(eE.V$, { icon: eu.ReactionIcon, label: eS.intl.string(eS.t.dT0ctw), onClick: () => B(e) })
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
let eZ = (40 * e$.x.NORMAL) / 39;
function eX(e) {
    let { checked: t, hasNitro: n, onClick: s, buttonRef: o } = e,
        a = n ? [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [u, f] = (0, _.kn)(a),
        [h, g] = l.useState(!1),
        E = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        [p, I] = l.useState(null),
        [y, x] = l.useState(!1),
        C = l.useCallback(() => {
            (o.current?.classList.remove(ez.M5), I(null), x(!1));
        }, [o]),
        j = l.useRef(null);
    l.useEffect(() => {
        let e = j.current;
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
                (f(ej.i.DISMISS), (S.current = setTimeout(() => g(!0), 200)));
        }, [u, f]));
    let N = h ? eS.intl.string(eS.t["Osi/uy"]) : t && n ? eS.intl.string(eS.t["5cRA/b"]) : eS.intl.string(eS.t.buV4av);
    return (0, i.jsx)(eJ.u, {
        position: "top",
        title: h ? eS.intl.string(eS.t.ORK94p) : void 0,
        body: N,
        asset: (0, i.jsx)(ey.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: h,
        ariaHidden: !0,
        children: (0, i.jsxs)("div", {
            ref: o,
            className: r()(ez.iv, eW.FW, { [ez.M5]: null != p && y }),
            children: [
                null != p
                    ? (0, c.createPortal)(
                          (0, i.jsx)("div", {
                              ref: j,
                              className: ez.Nk,
                              style: { left: p.center.x, top: p.center.y },
                              "aria-hidden": !0,
                              children: (0, i.jsx)(
                                  e$.A,
                                  { className: "", effect: p.effect, emojiSize: eZ, onComplete: C },
                                  p.effect.animationId,
                              ),
                          }),
                          document.body,
                      )
                    : null,
                (0, i.jsx)(eH.k, {
                    icon: eV.SuperReactionIcon,
                    variant: "icon-only",
                    size: "sm",
                    pressed: t,
                    "aria-label": eS.intl.string(eS.t.buV4av),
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
            headerLeadId: l,
            pickerIntention: s,
            emojiListRef: o,
            onKeyDown: a,
            searchBarRef: c,
            isBurstReaction: u,
            hasNitro: d,
            onBurstReactionToggle: m,
            burstToggleRef: f,
            showAddEmojiButton: h = !0,
            showOptionsButton: g = !0,
            showSortOptions: E,
            closePopout: p,
            defaultSearchPlaceholder: I,
            isShowingSearchResults: A = !1,
        } = e,
        y = (0, el.vm)(),
        x = !0 === g,
        C = s !== eq.EmojiIntention.NO_CUSTOM_EMOJI && !0 === h,
        _ = s === eq.EmojiIntention.REACTION && A;
    return (0, i.jsxs)("div", {
        className: eY.wx,
        children: [
            null != n
                ? (0, i.jsxs)("div", {
                      className: eY.ev,
                      children: [
                          (0, i.jsx)(eD.D, { id: eQ(l), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, i.jsx)(eU.E, {
                              id: e0(l),
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: n.subtitle,
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eY.U1,
                children: [
                    (0, i.jsx)(eG.A, {
                        emojiListRef: o,
                        gridNavigatorId: eO.lq,
                        onKeyDown: a,
                        ref: c,
                        autoFocus: !0,
                        defaultSearchPlaceholder: I ?? (0, S.wT)(s, u),
                        activeDescendant: A ? y : void 0,
                    }),
                    s === eq.EmojiIntention.REACTION
                        ? (0, i.jsx)(eX, { checked: u, hasNitro: d, onClick: m, buttonRef: f })
                        : null,
                    x || C
                        ? (0, i.jsx)("div", {
                              className: r()(eY.y4, { [eY.u9]: _ }),
                              inert: _,
                              children: (0, i.jsxs)("div", {
                                  className: eY.Af,
                                  children: [
                                      x ? (0, i.jsx)(eF.A, { options: { type: "emoji", showSortOptions: E } }) : null,
                                      C ? (0, i.jsx)(eK.A, { channel: t, closePopout: p }) : null,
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
    ti = n(526292),
    tl = n(89366),
    ts = n(694080),
    tr = n(82498),
    to = n(202639),
    ta = n(414872),
    tc = n(521440),
    tu = n(690521),
    td = n(927578),
    tm = n(240248),
    tf = n(814174),
    th = n(546117),
    tg = n(37925),
    tE = n(182694),
    tp = n(914374),
    tI = n(612324),
    tA = n(462887),
    ty = n(559106),
    tx = n(304072),
    tC = n(736653),
    t_ = n(189551),
    tj = n(594061),
    tS = n(771104),
    tN = n(425763),
    tv = n(442433),
    tb = n(7584),
    tR = n(147421),
    tO = n(71393),
    tT = n(723702),
    tk = n(109365),
    tL = n(414603),
    tw = n(196765),
    tP = n(683071),
    tM = n(817281),
    tD = n(627167),
    tU = n(522174),
    tG = n(429107);
let tF = (0, tw.v)(() => ({ notice: null }));
function tK() {
    tF.setState({ notice: null });
}
function tJ() {
    (tM.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: tD.h.DEFAULT }), tK());
}
function tH(e) {
    let { className: t } = e,
        n = tF((e) => e.notice),
        [s, o] = l.useState(n);
    (null != n && n !== s && o(n),
        l.useEffect(() => {
            if (null == n) return;
            let e = setTimeout(tK, 5e3);
            return () => clearTimeout(e);
        }, [n]),
        l.useEffect(() => tK, []));
    let a = null == n,
        c = s?.reason ?? "outside-favorites";
    return (0, i.jsx)("div", {
        className: r()(tG.l, t, { [tG.t]: a }),
        "aria-hidden": a,
        children: (0, i.jsx)(tP.w, {
            type: "info",
            role: "status",
            hidden: a,
            message: eS.intl.string("sort" === c ? tU.default.zkXn2B : tU.default.jRSNUe),
            action: "sort" === c ? { text: eS.intl.string(tU.default["4w8hVb"]), onClick: tJ } : void 0,
            onDismiss: tK,
        }),
    });
}
var tV = n(126600),
    t$ = n(840508),
    tB = n(204581),
    tW = n(352944);
let tz = "EXPRESSION_PICKER_FAVORITE_EMOJI",
    tZ = "data-expression-reorder-row",
    tX = "--custom-emoji-reorder-column-pitch",
    tq = "--custom-emoji-reorder-row-pitch",
    tY = `var(${tX}, 100%)`,
    tQ = `var(${tq}, 100%)`,
    t0 = (0, tw.v)(() => ({ drag: null }));
function t1() {
    null != t0.getState().drag && t0.setState({ drag: null });
}
function t2(e, t) {
    let { drag: n } = t0.getState(),
        i = Math.max(0, Math.min(e, t - 1));
    null != n && n.toIndex !== i && t0.setState({ drag: { ...n, toIndex: i } });
}
function t3(e) {
    let t = e.closest(`[${tE.uQ}]`);
    return Array.from(t?.querySelectorAll(`[${tZ}]`) ?? []);
}
function t5(e, t) {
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
function t4(e, t) {
    let { emojis: n, reorderableCount: i } = t,
        { drag: l } = t0.getState(),
        s = n[l?.toIndex ?? -1];
    null != l &&
        null != s &&
        (l.fromIndex !== l.toIndex &&
            x.Ay.trackWithMetadata(eB.HAw.EXPRESSION_FAVORITES_REORDERED, {
                expression_type: "emoji",
                from_index: l.fromIndex,
                to_index: l.toIndex,
                num_favorites: i,
                input_method: (0, tN.ny)() ? "keyboard" : "pointer",
            }),
        (0, h.Sx)(e.emoji, s));
}
var t8 = n(814750),
    t6 = n(510366),
    t7 = n(310774);
function t9(e) {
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
        x = (0, d.bG)([tO.A], () => (t.type === P.i.GUILD ? tO.A.getGuild(t.guildId) : void 0), [t]),
        C = (0, tu.N)(t);
    x?.name != null && (C = eS.intl.formatToPlainString(eS.t["nXv4/B"], { names: C, guildName: x.name }));
    let _ = n ? eS.intl.formatToPlainString(eS.t["9FI9Z0"], { names: C }) : C,
        j = a ? `${_}, ${eS.intl.string(tU.default.q1D42l)}` : _,
        S = a && !I;
    return (0, i.jsx)(ty.vN, {
        children: (0, i.jsxs)("button", {
            ...y,
            className: r()(t7._X, t6._, {
                [t7.lG]: l,
                [t7.Lh]: s,
                [t7.Bx]: o,
                [t7.XC]: f,
                [t7.O2]: h,
                [t7.lT]: m,
                [t8.O]: S,
                [t7.TV]: c,
            }),
            "data-dnd-name": u ? C : void 0,
            "data-type": V.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: A,
            children: [
                (0, i.jsx)(tL.A, { "aria-label": j, emoji: t, size: g, surrogateCodePoint: E, allowAnimatedEmoji: p }),
                S ? (0, i.jsx)(tk.A, {}) : null,
            ],
        }),
    });
}
function ne(e) {
    let { ref: t, cellIndex: n, reorderRow: s, isDragging: r, ...o } = e,
        a = (function (e, t, n) {
            let { emojis: i, reorderableCount: s } = n,
                r = l.useRef(null),
                [, o, a] = (0, tV.i)(
                    () => ({
                        type: tz,
                        item: () => {
                            let n = r.current?.closest(`[${tZ}]`);
                            if (null != n) {
                                let e = t3(n);
                                !(function (e, t, n) {
                                    let i = t.closest(`[${tE.uQ}]`);
                                    if (null == i) return;
                                    let l = e.indexOf(t),
                                        s = e[l + 1] ?? e[l - 1],
                                        r = null == s ? t.offsetHeight : Math.abs(s.offsetTop - t.offsetTop);
                                    (i.style.setProperty(tX, `${n}px`), i.style.setProperty(tq, `${r}px`));
                                })(e, n, t5(e, n).pitch);
                            }
                            return (t0.setState({ drag: { emoji: e, fromIndex: t, toIndex: t } }), { emoji: e });
                        },
                        end: t1,
                    }),
                    [e, t],
                );
            l.useEffect(() => {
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
                    drop: (e) => t4(e, { emojis: i, reorderableCount: s }),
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
        u = (0, tI.A)(a, t ?? null);
    return (0, i.jsx)(t9, { ...o, ref: u, isReorderable: !0, isDragging: r, isCarried: !0 === r && !c });
}
function nt(e) {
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
                (e.preventDefault(),
                    r(!0),
                    x.Ay.trackWithMetadata(eB.HAw.EXPRESSION_FAVORITES_REORDER_BLOCKED, {
                        expression_type: "emoji",
                        reason: "sort" === t ? "sort_order" : "outside_favorites",
                        sort_order: Z.Ay.emojiPickerSortOrder,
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
            isUsingKeyboardNavigation: h,
            showEmojiFavoriteTooltip: g,
            surrogateCodePoint: E,
            getEmojiItemProps: p,
            isMediumSize: I,
            isLargeSize: y,
            pulseItemKey: x,
            allowAnimatedEmoji: C,
            setPulseItemKey: _,
            messageId: j,
            isBurstReaction: S,
            rowPosition: N,
            inNitroLockedSection: v,
            canReorderFavorites: b,
            reorderRow: R,
        } = e,
        [O, T] = l.useState(""),
        k = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        L = (0, d.bG)([w.Ay], () => w.Ay.getDisambiguatedEmojiContext(c), [c]),
        M = l.useRef(null),
        { emoji: D, size: U, isDisabled: G, columnIndex: F, category: K } = t,
        J = K === eO.s.FAVORITES,
        H = b && J && !G && null != R,
        V = H || G ? null : J ? "sort" : "outside-favorites",
        $ = null == R ? -1 : R.firstCellIndex + F,
        B = (function (e, t) {
            let n = t0((n) => {
                    var i, l;
                    return null == n.drag || t <= 0
                        ? null
                        : ((i = n.drag.fromIndex),
                          (l = n.drag.toIndex),
                          e === i ? l : i < l ? (e > i && e <= l ? e - 1 : e) : e >= l && e < i ? e + 1 : e);
                }),
                i = t0((t) => null != t.drag && t.drag.fromIndex === e),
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
            return { isDragging: i, isShifting: s, wrapRunId: d?.runId ?? null, style: m };
        })($, R?.columnCount ?? 0),
        z = t0((e) => null != e.drag),
        Z = r()({
            [t7.D1]: B.isShifting,
            [t7.Z]: null != B.wrapRunId && B.wrapRunId % 2 == 1,
            [t7.ub]: null != B.wrapRunId && B.wrapRunId % 2 == 0,
        });
    function X() {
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
            allowAnimatedEmoji: C,
            onFocus: Q ?? X,
            onMouseMove: X,
            onClick: (e) => {
                if (null != M.current && null != N && null != j && !e.shiftKey && null != D.name && S && !k && C) {
                    let e = null == D.id ? tb.Ay.convertNameToSurrogate(D.name) : D.name,
                        t = M.current.getBoundingClientRect();
                    ((t.x = N.x + (F + 1) * U), T(`${F}:${a}`), (0, tR.h)(j, e, D.id, t));
                }
                !(function (e) {
                    if ((e.stopPropagation(), f.current || h.current)) return;
                    let n = e.altKey;
                    (n && !w.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(D) && _(s),
                        (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP),
                        m(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                })(e);
            },
            onContextMenu: function (e) {
                (0, tv.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(n.bind(n, 233503));
                    return (t) => (0, i.jsx)(e, { ...t, showFavoriteOnly: D.type === P.i.PACK });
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
                    ? (0, i.jsx)(nt, { ...et, reason: V })
                    : H && null != R
                      ? (0, i.jsx)(ne, { ...et, cellIndex: $, reorderRow: R, isDragging: B.isDragging })
                      : (0, i.jsx)(t9, { ...et })
                : null;
    return (0, l.createElement)(
        "li",
        { ...ee, key: s, ref: M, className: "" === Z ? void 0 : Z, style: B.style },
        g
            ? (0, i.jsx)(eI.m, {
                  text: eS.intl.formatToPlainString(eS.t.glqNsf, { key: (0, tT.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  shouldShow: !z,
                  children: en,
              })
            : en,
    );
}
let ni = { emojis: [], reorderableCount: 0 },
    nl = (e) => {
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
                canReorderFavorites: C,
                reorderRow: _,
                handleScrollUpOnSectionCollapse: j,
            } = e,
            S = n(619508),
            N = n(404828),
            v = n(600003),
            b = n(318121),
            R = n(443336),
            O = n(258901),
            k = n(135974),
            L = n(8013),
            w = (0, tC.Ay)(),
            M = J.Om.getState(),
            [D, U] = l.useState(M.inspectedExpressionPosition),
            [G, K] = (0, tx.A)(null, 300),
            H = l.useRef(null),
            V = (function (e) {
                let { emojis: t, reorderableCount: n } = e,
                    i = l.useRef(null),
                    [, s] = (0, t$.H)(
                        () => ({
                            accept: tz,
                            canDrop: () => !(0, tN.ny)(),
                            hover: (e, t) => {
                                let l = t.getClientOffset(),
                                    s = i.current;
                                null != l &&
                                    null != s &&
                                    t2(
                                        (function (e, t, n) {
                                            let i = t3(e),
                                                l = (function (e, t, n) {
                                                    for (let t of e) {
                                                        let { top: e, bottom: i } = t.getBoundingClientRect();
                                                        if (n >= e && n < i) return t;
                                                    }
                                                    return t;
                                                })(i, e, n),
                                                s = Number(l.getAttribute(tZ)),
                                                { left: r } = l.getBoundingClientRect(),
                                                { start: o, cellWidth: a, pitch: c } = t5(i, l);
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
                            drop: (e) => t4(e, { emojis: t, reorderableCount: n }),
                        }),
                        [t, n],
                    );
                return l.useCallback(
                    (e) => {
                        ((i.current = e), s(e));
                    },
                    [s],
                );
            })(_ ?? ni),
            $ = (0, tI.A)(H, null == _ ? null : V);
        (l.useEffect(
            () =>
                J.Om.subscribe(
                    (e) => e.inspectedExpressionPosition,
                    (e) => U(e),
                ),
            [],
        ),
            l.useEffect(() => {
                tj.bW.loadIfNecessary();
            }, []));
        let B = s === eO.as.LARGE,
            W = s === eO.as.MEDIUM;
        function z(e, t) {
            return D.rowIndex === e && D.columnIndex === t;
        }
        function Z(e) {
            let t = `${e.rowIndex}c${e.columnIndex}`;
            switch (e.type) {
                case T.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                    let { visibleRowIndex: n, columnIndex: s } = e,
                        c = z(n, s),
                        d = e.sectionCollapsedToThreeRows
                            ? c
                                ? (0, tA.M)(w)
                                    ? O
                                    : L
                                : (0, tA.M)(w)
                                  ? S
                                  : N
                            : c
                              ? (0, tA.M)(w)
                                  ? R
                                  : k
                              : (0, tA.M)(w)
                                ? v
                                : b,
                        g = eS.intl.string(e.sectionCollapsedToThreeRows ? eS.t.NZI2Zk : eS.t["/K2RDH"]);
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
                            C = z(E, p);
                        function _() {
                            m.current || f.current || a(e);
                        }
                        return (0, l.createElement)(
                            "li",
                            { ...x, key: t },
                            (0, i.jsx)(ty.vN, {
                                children: (0, i.jsx)("button", {
                                    "aria-label": d,
                                    ref: I,
                                    className: r()(t7._X, {
                                        [t7.lG]: B,
                                        [t7.Lh]: W,
                                        [t7.Bx]: C && !g,
                                        [t7.TV]: G === t,
                                    }),
                                    onFocus: y ?? _,
                                    onMouseOver: _,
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
                                    (0, t_.G)(e.guildId),
                                    e.sectionCollapsedToThreeRows || j(),
                                    Q.default.track(eB.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                        collapsed: e.sectionCollapsedToThreeRows,
                                        guild_id: e.guildId,
                                    })));
                        },
                        icon: (0, i.jsx)("img", { className: t7.Kk, src: d, alt: "" }),
                        ariaLabel: g,
                        shouldShowRoundHighlight: !0,
                    });
                }
                case T.bm.EMOJI: {
                    let { columnIndex: n, visibleRowIndex: l } = e,
                        s = z(l, n);
                    return (0, i.jsx)(
                        nn,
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
                            rowPosition: H?.current?.getBoundingClientRect(),
                            inNitroLockedSection: x,
                            canReorderFavorites: C,
                            reorderRow: _,
                        },
                        t,
                    );
                }
            }
        }
        function X(e) {
            return (0, i.jsx)("ul", {
                ...d(h),
                [tZ]: _?.firstCellIndex,
                className: r()(t7.ND, { [t7.HO]: B, [t7.X$]: W }),
                ref: $,
                children: e.map(Z),
            });
        }
        if (I !== eO.s.TOP_GUILD_EMOJI) return X(t);
        let q = t.filter(
                (e) =>
                    e.subCategory === eO.tm.TOP_GUILD_EMOJI ||
                    (e.subCategory === eO.tm.NEWLY_ADDED_EMOJI &&
                        e.emoji.type === P.i.GUILD &&
                        !F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
            ),
            Y = t.filter(
                (e) =>
                    e.subCategory === eO.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === P.i.GUILD &&
                    F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
            );
        return 0 === Y.length
            ? X(t)
            : (0, i.jsxs)("div", {
                  className: t7.Ng,
                  children: [
                      (0, i.jsx)("div", { className: r()(t7.V6, { [t7.$3]: 0 === q.length }), children: X(q) }),
                      (0, i.jsxs)("div", {
                          className: t7.bc,
                          children: [
                              (0, i.jsx)("div", {
                                  className: r()(t7.eE, { [t7.eM]: 1 === Y.length, [t7.Wk]: q.length > 0 }),
                                  children: X(Y),
                              }),
                              (0, i.jsxs)("div", {
                                  className: r()(t7.lD, { [t7.EI]: B, [t7.qU]: W, [t7.Wk]: q.length > 0 }),
                                  children: [
                                      (0, i.jsx)(tS.A, { foreground: t7.rI }),
                                      (0, i.jsx)(eU.E, {
                                          variant: "body-xs/semibold",
                                          color: "text-overlay-light",
                                          children: eS.intl.string(eS.t.y2b7CA),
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
        (s = l.useCallback(() => n.getClientOffset(), [n])),
        (r = l.useCallback(() => {
            let { drag: e } = t0.getState();
            null != e &&
                e.toIndex !== e.fromIndex &&
                0 === n.getTargetIds().length &&
                t0.setState({ drag: { ...e, toIndex: e.fromIndex } });
        }, [n])),
        l.useEffect(() => t1, []),
        { emoji: e ? null : t, getPointer: s, settlePointerOutside: r }),
        u = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        m = l.useRef(null),
        f = l.useMemo(() => {
            if (null == o) return null;
            let { id: e, name: t, animated: n } = (0, nr.jq)(o);
            return (0, tu.Ez)({ id: e, name: t, animated: n }, 96);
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
        : (0, i.jsx)(ns.Ay, {
              children: (0, i.jsx)("div", {
                  ref: m,
                  className: no.q,
                  style: { opacity: 0 },
                  "aria-hidden": !0,
                  children: (0, i.jsx)("img", { className: no.Z, src: f, alt: "" }),
              }),
          });
}
var nc = n(682901),
    nu = n(650583),
    nd = n(524177),
    nm = n(703305),
    nf = n(315584);
let nh = 0;
function ng() {
    0 !== nh && (window.cancelAnimationFrame(nh), (nh = 0));
}
let nE = tt.D + (0, tm.xI)(e8.A.space.PX_10),
    np = nE + 8,
    nI = l.memo(function (e) {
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
                collapsedSections: _,
                setCollapsedSections: j,
                getEmojiItemProps: N,
                getEmojiRowProps: v,
                rowCount: b,
                isUsingKeyboardNavigation: R,
                channelGuildId: O,
                messageId: k,
                isBurstReaction: L,
                canReorderFavorites: w,
            } = e,
            P = (0, M.H)("emoji_picker_list"),
            D = (0, H.RQ)((e) => e.searchQuery),
            U = "" !== D,
            G = g && null != h,
            F = 0;
        G && (F = U ? np : nE);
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
                                  className: r()(nf.cn, { [nf.tY]: U }),
                                  onKeyDown: (e) => {
                                      e.key !== nu.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(tt.A, { onViewEmojiPacks: h, onDismiss: K }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [G, U, h, K],
            ),
            z = l.useRef(!1),
            Z = J.Om.useStore((e) => e.activeCategoryIndex),
            q = X.Sf.useSetting(),
            et = (0, d.bG)([Y.default], () => Y.default.getCurrentUser()),
            en = (0, ee.ki)(et),
            { location: ei } = (0, E.p)(),
            { analyticsLocations: el } = (0, C.Ay)(),
            [es, er] = l.useState(!1),
            {
                listPadding: eo,
                renderRow: ec,
                renderSection: eu,
                renderSectionHeader: ed,
                renderSectionFooter: ef,
                sectionHeaderHeight: eh,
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
                        getEmojiItemProps: h,
                        getEmojiRowProps: g,
                        isScrolling: p,
                        isUsingKeyboardNavigation: I,
                        allowAnimatedEmoji: A,
                        channelGuildId: y,
                        messageId: x,
                        isBurstReaction: C,
                        canReorderFavorites: _,
                        emojiListRef: j,
                        hasListHeader: N,
                    } = e,
                    v = (0, E.p)(),
                    b = l.useMemo(() => ("" !== n ? e5.A.convert.toCodePoint(n) : ""), [n]),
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
                        getSectionClassName: w,
                        getPreview: P,
                    } = (0, tE.Ay)({ listRef: j, collapsedSections: t, setCollapsedSections: f }),
                    M = l.useCallback(
                        (e, t) => {
                            let n = m.findIndex((t) => t.sectionId === e),
                                i = m[n],
                                l = k(e, n);
                            null != i &&
                                (0, ep.sj)({
                                    location: v.location,
                                    tab: eT.kx.EMOJI,
                                    collapsed: !l,
                                    section: (0, ep.m_)(i.type),
                                    sectionIndex: n,
                                    source: (0, ep.zs)(t),
                                    guildId: i.guild?.id ?? null,
                                    numExpressions: i.count,
                                });
                        },
                        [v, m, k],
                    ),
                    D = l.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === T.bm.EMOJI ? (0, tu.N)(e.emoji) : e.name;
                        (ng(),
                            (nh = window.requestAnimationFrame(() => {
                                (J.Om.setInspectedExpressionPosition(t, n, V.t.MOUSE_EVENT),
                                    J.Om.setSearchPlaceholder(i),
                                    (nh = 0));
                            })));
                    }, []),
                    U = (0, d.bG)([W.HP], () => W.HP.hasHotspot(W._2.FAVORITE_EMOJI_TOOLTIP), []),
                    G = l.useMemo(() => {
                        if (!_) return null;
                        let e = (e) => e[0]?.type === T.bm.EMOJI && e[0].category === eO.s.FAVORITES,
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
                    }, [_, s]),
                    F = l.useMemo(
                        () =>
                            ea().memoize((e, t) => {
                                let n = s[e],
                                    l = m[t.sectionIndex],
                                    r =
                                        null != G && l.sectionId === eO.s.FAVORITES
                                            ? {
                                                  firstCellIndex: (e - G.firstRowIndex) * G.columnCount,
                                                  columnCount: G.columnCount,
                                                  emojis: G.emojis,
                                                  reorderableCount: G.reorderableCount,
                                              }
                                            : null;
                                return (0, i.jsx)(
                                    nl,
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
                                        isBurstReaction: C,
                                        inNitroLockedSection: l.isNitroLocked,
                                        canReorderFavorites: _,
                                        reorderRow: r,
                                        handleScrollUpOnSectionCollapse: function () {
                                            j.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [s, m, o, b, D, a, h, g, p, I, A, U, y, x, C, _, G, j],
                    );
                l.useEffect(() => () => F.cache?.clear?.(), [F]);
                let K = l.useMemo(
                        () =>
                            ea().memoize((e) => {
                                let t = m[e];
                                if (null == t) return;
                                let { guild: n, pack: l, categoryId: s, type: o, sectionId: a } = t;
                                if (o === eO.s.SEARCH_RESULTS) return;
                                let u = (function (e) {
                                        let { type: t, guild: n, categoryId: l } = e;
                                        return t === eO.s.PACK
                                            ? (0, i.jsx)(ey.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === eO.s.GUILD
                                              ? null == n
                                                  ? null
                                                  : (0, i.jsx)(eg.A, {
                                                        guild: n,
                                                        size: 16,
                                                        shouldAnimate: !1,
                                                        className: nd.I4,
                                                    })
                                              : null == l
                                                ? null
                                                : (0, i.jsx)(em.A, {
                                                      categoryId: l,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(t),
                                    d = l?.name ?? n?.name;
                                null != s && (d = (0, S.Nu)(s, n?.name));
                                let f = L(a),
                                    h = P(a),
                                    g =
                                        h.isVisible && null != t.previewEmojis
                                            ? (0, i.jsx)(tp.A, {
                                                  emojis: t.previewEmojis,
                                                  totalCount: t.count,
                                                  className: h.className,
                                              })
                                            : null,
                                    E =
                                        o === eO.s.PACK
                                            ? (0, i.jsx)(e4.Q, {
                                                  text: eS.intl.string(eN.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eS.intl.string(eN.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== nu.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    th.Ay,
                                    {
                                        className: r()(nd.ln, nm.bV),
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
                        [m, L, P, M, c],
                    ),
                    H = (0, ti.k0)(),
                    $ = l.useCallback(
                        (e, n) => {
                            let l = m[e],
                                s = O(e),
                                o = R(e),
                                a = 0 === e ? l.isNitroLocked : O(e - 1),
                                c = l.type === eO.s.PACK && 0 === l.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    [tE.uQ]: e,
                                    className: r()(nf.Wy, nd.uW, w(l.sectionId), {
                                        [nf.YD]: e === m.length - 1,
                                        [nf.jl]: t.has(l.sectionId) || c,
                                        [nm.ES]: l.isNitroLocked,
                                        [nm.yW]: a,
                                        [nm.Mk]: o,
                                        [nf.T5]: s || o,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, w, O, R],
                    ),
                    B = l.useCallback(
                        (e) =>
                            O(e)
                                ? H
                                    ? (0, i.jsx)(
                                          "div",
                                          { [tE.zZ]: !0, children: (0, i.jsx)(ta.a, {}) },
                                          "nitro-start-divider",
                                      )
                                    : (0, i.jsx)(tg.p, {}, "nitro-start-divider")
                                : R(e)
                                  ? (0, i.jsx)(tg.v, {}, "nitro-end-divider")
                                  : null,
                        [O, R, H],
                    ),
                    z = l.useCallback((e) => (O(e) ? 41 : 33 * !!R(e)), [O, R]);
                return {
                    listPadding: l.useMemo(() => ["" === u || N ? 0 : 8, 0, 72, 0], [u, N]),
                    renderRow: F,
                    renderSection: $,
                    renderSectionHeader: K,
                    renderSectionFooter: B,
                    sectionHeaderHeight: l.useCallback((e) => 40 * (m[e].type !== eO.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: z,
                };
            })({
                collapsedSections: _,
                diversitySurrogate: o,
                emojiGrid: a,
                emojiSize: u,
                onEmojiSelect: m,
                onRemovePack: f,
                searchQuery: D,
                sectionDescriptors: A,
                setCollapsedSections: j,
                getEmojiItemProps: N,
                getEmojiRowProps: v,
                isScrolling: z,
                isUsingKeyboardNavigation: R,
                allowAnimatedEmoji: q,
                channelGuildId: O,
                messageId: k,
                isBurstReaction: L,
                canReorderFavorites: w,
                emojiListRef: c,
                hasListHeader: G,
            }),
            eI = (0, $.Fk)({
                activeCategoryIndex: Z,
                isScrolling: z,
                listRef: c,
                onActiveCategoryIndexChange: function (e) {
                    "" === D && J.Om.setActiveCategoryIndex(e);
                },
                scrollOffset: +!!P,
                searchQuery: D,
                disableForSearch: !1,
            });
        ((0, $.FV)({ searchQuery: D, activeCategoryIndex: Z, listRef: c }),
            (t = l.useCallback(() => {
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
            l.useLayoutEffect(t),
            l.useEffect(() => {
                let e = c.current?.getScrollerNode();
                if (null != e)
                    return (e.addEventListener("scroll", t, { passive: !0 }), () => e.removeEventListener("scroll", t));
            }, [c, t]));
        let eA = l.useCallback(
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
        (l.useEffect(() => {
            es &&
                (Q.default.track(eB.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: nc.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: ei,
                    location_stack: el,
                }),
                (0, ts.sq)(eB.U7l.PREMIUM_UPSELL_VIEWED, el, () => (0, tr.uq)(nc.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [ei, el, es]),
            l.useEffect(() => {
                "" !== D && er(!1);
            }, [D]));
        let eC = l.useRef(null);
        l.useEffect(
            () => (
                clearTimeout(eC.current),
                (eC.current = setTimeout(() => {
                    (ex
                        ? e6.O.announce(eS.intl.string(eS.t.uZ4F2O), "polite")
                        : e6.O.announce(eS.intl.string(eS.t.IxxiKF), "assertive"),
                        (eC.current = null));
                }, 200)),
                () => {
                    clearTimeout(eC.current);
                }
            ),
            [ex, D],
        );
        let e_ = (0, i.jsx)(eU.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eS.intl.string(eS.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: nf.AD,
            children: [
                ex
                    ? (0, i.jsx)(te.A, {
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
                          sectionHeaderHeight: eh,
                          sectionFooterHeight: eE,
                          stickyHeaders: !0,
                          ref: c,
                      })
                    : G
                      ? (0, i.jsxs)(e7.B, {
                            className: nf.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [B(), (0, i.jsx)(e9.A, { message: e_, className: nf.XE })],
                        })
                      : (0, i.jsx)(e9.A, { message: e_, className: nf.BZ }),
                w ? (0, i.jsx)(na, {}) : null,
                en || e3.Fr
                    ? null
                    : (0, i.jsx)(tf.A, {
                          children: (0, i.jsx)(to.d, {
                              className: nm.Kv,
                              showUpsell: es,
                              text:
                                  ((n = (0, td.Dd)(nc.PremiumTypes.TIER_2)),
                                  eS.intl.format(eS.t.gMVjeS, {
                                      nitroTierName: n,
                                      onClick: () => {
                                          I({ type: T.a2.PREMIUM, emojiDescriptor: void 0 });
                                      },
                                  })),
                              button: ((s = (0, tl.qD)()), (0, td.LE)(s, nc.pe.TIER_2) ?? eS.intl.string(eS.t.BmJkbd)),
                              buttonAnalyticsObject: { section: eB.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, i.jsx)(tc.l, {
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
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: l, setShowUpsell: s } = e;
            s(
                (0, tn.s)({ listRef: t, searchQuery: l, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var ny = n(580055);
let nx = eO.as.MEDIUM,
    nC = new Set([eO.s.GUILD, eO.s.PACK, eO.s.UNICODE, eO.s.FAVORITES, eO.s.RECENT]);
function n_(e) {
    return e.stopPropagation();
}
function nj() {
    (ng(), (0, ei.Uf)(J.Om));
}
function nS(e) {
    (0, ei.J2)(e) && nj();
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
            className: r()(eY.TI, n),
            style: o ?? void 0,
            "aria-hidden": !0,
            children: (0, i.jsx)("div", { className: eY.Pt }),
        })
    );
}
let nO = a()(S.bo, 200),
    nT = a()(S.Wi, 200),
    nk = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nL = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nw = [],
    nP = l.memo(function (e) {
        let t,
            n,
            s,
            o,
            {
                pickerIntention: a,
                channel: ei,
                closePopout: eo,
                hasTabWrapper: ea = !1,
                onSelectEmoji: ec,
                containerWidth: eu,
                guildId: ed,
                onNavigateAway: em,
                persistSearch: ef,
                analyticsOverride: eh = nk,
                messageId: eg,
                showAddEmojiButton: eE,
                showOptionsButton: ep,
                showOnlyUnicode: eI = !1,
                headerLead: eA,
                ref: ey,
                searchConfig: ex,
                defaultSearchPlaceholder: eC,
                isViewingEmojiPacks: e_,
                onViewEmojiPacksChange: eS,
                upsellContainer: eN,
            } = e,
            [ev, eb] = l.useState(null),
            eR = l.useRef(""),
            eT = (0, H.RQ)((e) => e.searchQuery),
            ek = l.useRef(null),
            eL = l.useRef(null),
            ew = l.useRef(null),
            eP = (0, M.H)("emoji_picker") && !eI && (0, R.z)(a);
        l.useEffect(() => {
            eP && (0, D.Fp)();
        }, [eP]);
        let [eD, eU] = l.useState(!1),
            eG = eP && (e_ ?? eD),
            eF = eS ?? eU,
            eK = l.useCallback(() => {
                ((0, H.Ri)(""), eF(!0));
            }, [eF]),
            eJ = l.useRef(null),
            eH = l.useRef(null),
            eV =
                ((t = l.useRef(!1)),
                (n = l.useCallback(() => {
                    t.current = eJ.current?.contains(document.activeElement) === !0;
                }, [eJ])),
                (s = l.useRef(eG)),
                l.useEffect(() => {
                    (s.current && !eG && t.current && ew.current?.focus(), (t.current = !1), (s.current = eG));
                }, [eG, ew]),
                n),
            e$ = l.useCallback(() => {
                (eV(), eF(!1));
            }, [eV, eF]),
            [eW, ez] = (0, _.kn)(eP && !eG ? nL : nw),
            eZ = eW === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eX = l.useCallback(
                (e) => {
                    (e === ej.i.USER_DISMISS && ew.current?.focus(), ez(e));
                },
                [ez],
            ),
            e3 = l.useCallback((e) => {
                (ew.current?.focus(), (0, D.M5)(e));
            }, []),
            e5 = (0, G.A)(eP),
            e4 = (0, d.bG)([q.A], () => (null == ei && null != ed ? q.A.getDefaultChannel(ed) : null), [ei, ed]),
            e8 = ei ?? e4,
            e6 = e8?.getGuildId() ?? ed ?? null,
            [e7, e9] = l.useState(!1),
            te = l.useRef(null),
            tt = Y.default.getCurrentUser(),
            tn = (0, ee.ki)(tt),
            ti = e7 && tn,
            tl = ti && null != eg ? eg : null,
            ts = (function (e) {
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
            })(ti),
            tr = ti || ts;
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
        let to = l.useRef(null),
            [ta, tc] = l.useState(null);
        l.useEffect(() => {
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
                    i = null;
                for (let e of n) {
                    let n = e.getBoundingClientRect();
                    n.top <= t + 1 && n.bottom > t && (i = e);
                }
                tc(i);
            }
        }, [tr, eT]);
        let { location: tu } = (0, E.p)(),
            { page: td, section: tm, object: tf, openPopoutType: th, popoutLocation: tg } = eh,
            tE = l.useMemo(() => ({ ...tu, section: tm ?? eB.JJy.EMOJI_PICKER_POPOUT }), [tu, tm]),
            { analyticsLocations: tp } = (0, C.Ay)(y.A.EMOJI_PICKER),
            tI = (0, ny.M)(a, e6, eI),
            tA = (0, d.bG)([Z.Ay], () => Z.Ay.emojiPickerSortOrder),
            ty = tI ? tA : tD.h.DEFAULT,
            tx = (0, d.bG)([w.Ay], () =>
                (0, er.P5)(ty)
                    ? a === eq.EmojiIntention.REACTION
                        ? w.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : w.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : er.Bi,
            ),
            tC = l.useCallback((e, t) => (nC.has(t.type) ? (0, ny.A)(e, ty, tx) : e), [ty, tx]),
            { diversitySurrogate: t_ } = (0, d.cf)([w.Ay], () => ({ diversitySurrogate: w.Ay.diversitySurrogate })),
            tj = a === eq.EmojiIntention.REACTION,
            tS = l.useMemo(
                () => ex ?? (tj ? { emoji: { onSelect: ec }, stickers: null, gifs: null, isTabScoped: !0 } : void 0),
                [ex, tj, ec],
            ),
            tN = null != tS,
            tv = tN && "" !== eT,
            tb = tj && tv,
            tR = (0, S.sL)(tN ? "" : eT, e8, a, { showOnlyUnicode: eI }),
            tO = l.useCallback(() => ew.current?.focus(), [ew]);
        (0, es.A)(tv, tO);
        let tT = null == tR ? 0 : tR.locked.length + tR.unlocked.length,
            tk = X.iM.useSetting(),
            tL = l.useMemo(() => new Set(tk), [tk]),
            tw = l.useCallback((e) => {
                X.iM.updateSetting(Array.from(e));
            }, []),
            tP = (0, $.oV)({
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
                gridWidth: tP,
                fallbackGuildId: e6,
                channel: e8,
                pickerIntention: a,
                emojiSearchResults: tR,
                collapsedSections: tL,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: nx,
                pinnedPacks: e5,
                showOnlyUnicode: eI,
                sortSectionEmojis: ty === tD.h.DEFAULT ? void 0 : tC,
            }),
            { newlyAddedEmojis: tK } = (0, v.A)(e6, a),
            tJ = tL.size;
        (0, N.y)({
            intention: a,
            isBurstReaction: e7,
            analyticsObject: tf,
            extraProperties: { sort_order: ty, num_sections_collapsed: tJ },
        });
        let tV = l.useCallback(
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
        l.useImperativeHandle(ey, () => ({ onPickerOpen: tV }), [tV]);
        let t$ = l.useCallback(() => {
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
                    e?.type === T.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === P.i.PACK ? t$() : eb(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eT
                        ? (0, S.Wf)({
                              emoji: e.emoji,
                              location: { ...tE, object: eB.ZSU.EMOJI },
                              searchQuery: eT,
                              isLocked: null != t,
                              intention: a,
                              messageId: eg,
                          })
                        : (0, S._7)({
                              emoji: e.emoji,
                              location: { ...tE, object: tf ?? eB.ZSU.EMOJI, ...(null != td && { page: td }) },
                              pickerIntention: a,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === eO.tm.NEWLY_ADDED_EMOJI && F.A.isNewerThanLastSeen(e6, e.emoji.id),
                              isBurstReaction: e7,
                              messageId: eg,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, S.C5)({ emoji: e.emoji, location: { ...tE, object: eB.ZSU.EMOJI } });
                },
            }),
            tW = l.useCallback(() => {
                (eo(), em?.());
            }, [eo, em]),
            {
                getItemProps: tz,
                getRowProps: tZ,
                gridContainerProps: tX,
                handleGridContainerKeyDown: tq,
                isUsingKeyboardNavigation: tY,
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
                    f = (0, d.bG)([w.Ay], () => w.Ay.getDisambiguatedEmojiContext(c), [c]),
                    g = l.useCallback(
                        (e, i) => {
                            if (e.type === T.bm.EMOJI) {
                                if (e.emoji.type === P.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (f.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, h.Sw)(e.emoji)
                                        : ((0, S.C5)({ emoji: e.emoji, location: { ...t, object: eB.ZSU.EMOJI } }),
                                          (0, h.V4)(e.emoji)));
                                let l = {
                                    page: null != c ? eB.liQ.GUILD_CHANNEL : eB.liQ.DM_CHANNEL,
                                    section: eB.JJy.EMOJI_PICKER_POPOUT,
                                    object: eB.ZSU.EMOJI,
                                };
                                (m &&
                                    (l = {
                                        page: null != c ? eB.liQ.GUILD_CHANNEL : eB.liQ.DM_CHANNEL,
                                        section: eB.JJy.EMOJI_PICKER_POPOUT,
                                        object: eB.ZSU.EMOJI,
                                    }),
                                    (0, S._7)({
                                        emoji: e.emoji,
                                        location: l,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === eO.tm.NEWLY_ADDED_EMOJI &&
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
                        gridNavigatorId: eO.lq,
                        itemGrid: o,
                        itemList: a,
                        onGridNavigatorItemSelect: g,
                        onGridNavigatorPositionChange: nN,
                    });
                return (
                    l.useEffect(
                        () =>
                            J.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: i } = e;
                                    i !== V.t.GRID_NAVIGATOR_EVENT && E({ type: u.n.SET_FOCUSED_POSITION, x: t, y: n });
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
                isBurstReaction: ti,
            });
        (((e, t) => {
            let [n, i] = l.useState(null);
            (l.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                l.useEffect(() => {
                    i(J.Om.getState().activeCategoryIndex);
                }, [e]));
        })(eu, eL),
            l.useLayoutEffect(() => {
                ew.current?.focus();
            }, [eu, ew]),
            l.useEffect(() => {
                eG && "" !== eT && eF(!1);
            }, [eG, eT, eF]),
            l.useEffect(() => {
                ef || (0, H.Ri)("");
            }, [ef]),
            l.useEffect(
                () => (
                    Q.default.track(eB.HAw.OPEN_POPOUT, {
                        type: th ?? "Emoji Picker",
                        guild_id: e6,
                        location: tg,
                        ...(0, x.dI)(e8),
                    }),
                    () => {
                        (nO.cancel(), nT.cancel());
                    }
                ),
                [th, e6, tg, e8],
            ),
            (0, p.Ay)(() => ((0, S.V$)({ intention: a, location: tE }), (eR.current = eT), J.Om.resetStoreState)),
            l.useEffect(() => () => (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = J.Om.getState().inspectedExpressionPosition;
                tG[t]?.[e] == null && 0 !== e && J.Om.setInspectedExpressionPosition(0, 0);
            }, [tG]),
            l.useEffect(() => {
                if (("" === eR.current && "" !== eT && (0, S.EG)(tE, a), "" !== eT && eR.current !== eT && !tN)) {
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
        let [tQ, t0] = l.useState(null),
            t1 = ea ? eN : tQ,
            t2 = ea ? "div" : f.l,
            t3 = l.useId(),
            t5 = null != eA && !ea;
        function t4(e, t) {
            tB(e, { ...t, isBurst: ti });
        }
        ev?.type === T.a2.PREMIUM
            ? ((o = (0, i.jsx)(L.default, {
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
              (o = (0, i.jsx)(B.A, { onClose: () => eb(null), guildId: ev.guildId, emojiId: ev.emojiId }));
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
            t6 = (0, i.jsx)(e1, {
                channel: e8,
                headerLead: eA,
                headerLeadId: t3,
                pickerIntention: a,
                emojiListRef: eL,
                onKeyDown: (e) => {
                    tv ? eH.current?.handleKeyDown(e) : eG || tq?.(e);
                },
                searchBarRef: ew,
                isBurstReaction: e7,
                hasNitro: tn,
                onBurstReactionToggle: function () {
                    (e9(!e7), ew.current?.focus());
                },
                burstToggleRef: te,
                showAddEmojiButton: eE,
                showOptionsButton: ep,
                showSortOptions: tI,
                closePopout: eo,
                defaultSearchPlaceholder: eC,
                isShowingSearchResults: tv,
            }),
            t7 = [];
        w.Ay.hasFavoriteEmojis(e6) || t7.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let t9 = (0, i.jsxs)(l.Fragment, {
                children: [
                    ea ? t6 : null,
                    (0, i.jsxs)("div", {
                        className: eY.uK,
                        ref: ek,
                        children: [
                            tr ? (0, i.jsx)(nR, { panelRef: to }) : null,
                            (0, i.jsxs)("div", {
                                inert: eG,
                                children: [
                                    (0, i.jsx)(k.A, { channel: e8, closePopout: eo }),
                                    (0, i.jsx)(j.Ay, {
                                        contentTypes: t7,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, i.jsx)(O.A, { markAsDismissed: () => n(ej.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, i.jsxs)("div", {
                                className: eY.Iy,
                                id: eO.lq,
                                ...tX,
                                inert: eG,
                                children: [
                                    tr && ta?.isConnected === !0
                                        ? (0, c.createPortal)(
                                              (0, i.jsx)("div", {
                                                  className: eY.Uq,
                                                  "aria-hidden": !0,
                                                  children: (0, i.jsx)(nR, { panelRef: to, className: eY.A5 }),
                                              }),
                                              ta,
                                          )
                                        : null,
                                    null != tP
                                        ? (0, i.jsx)(nI, {
                                              collapsedSections: tL,
                                              diversitySurrogate: t_,
                                              emojiGrid: tG,
                                              emojiListRef: eL,
                                              emojiSize: nx,
                                              getEmojiItemProps: tz,
                                              getEmojiRowProps: tZ,
                                              gridWidth: tP,
                                              isUsingKeyboardNavigation: tY,
                                              onEmojiSelect: t4,
                                              onRemovePack: e3,
                                              onViewEmojiPacks: eP ? eK : void 0,
                                              showEmojiPacksDiscovery: eZ,
                                              onDismissEmojiPacksDiscovery: eX,
                                              setUpsellConfigs: eb,
                                              rowCount: tG.length,
                                              rowCountBySection: tM,
                                              sectionDescriptors: tU,
                                              setCollapsedSections: tw,
                                              channelGuildId: e6,
                                              messageId: eg,
                                              isBurstReaction: ti,
                                              canReorderFavorites: ty === tD.h.DEFAULT,
                                          })
                                        : null,
                                ],
                            }),
                            eG ? null : (0, i.jsx)(tH, { className: eY.GU }),
                            eG
                                ? (0, i.jsx)("div", {
                                      className: eY.JZ,
                                      ref: eJ,
                                      "data-packs-inline": !0,
                                      children: (0, i.jsx)(U.A, {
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
                        : (0, i.jsx)(e2.Yz, {
                              emojiGrid: tG,
                              className: eY.qV,
                              guildId: e6,
                              pickerIntention: a,
                              channel: e8,
                              burstPreviewMessageId: tl,
                          }),
                    eG ? null : o,
                    a === eq.EmojiIntention.REACTION
                        ? (0, i.jsx)(b.A, { targetElementRef: te, shouldShow: e7 && !tn, onDismiss: () => e9(!1) })
                        : null,
                ],
            }),
            ne = (0, i.jsx)(g.A, {
                ...tE,
                children: (0, i.jsxs)(t2, {
                    id: eO.Do,
                    "aria-labelledby": ea ? eO.k1 : t5 ? eQ(t3) : void 0,
                    "aria-describedby": t5 ? e0(t3) : void 0,
                    role: ea ? "tabpanel" : void 0,
                    ref: ea ? void 0 : t0,
                    className: r()(eY.iE, { [eY.r6]: ea, [eY.T2]: null != eA, [eY.cB]: tr, [eY.Kg]: tb, [eY.dp]: ts }),
                    children: [
                        tr
                            ? (0, i.jsx)("div", {
                                  ref: to,
                                  className: eY.TI,
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)("div", { className: eY.Pt }),
                              })
                            : null,
                        tr
                            ? (0, i.jsxs)("div", {
                                  className: eY.Wu,
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsxs)("div", {
                                          className: eY.Zl,
                                          children: [
                                              (0, i.jsx)("div", { className: eY.oS }),
                                              (0, i.jsx)("div", { className: eY.Jt }),
                                          ],
                                      }),
                                      (0, i.jsxs)("div", {
                                          className: eY.WL,
                                          children: [
                                              (0, i.jsx)("div", { className: eY.OJ }),
                                              (0, i.jsx)("div", { className: r()(eY.OJ, eY.GR) }),
                                          ],
                                      }),
                                  ],
                              })
                            : null,
                        ea ? null : t6,
                        (0, i.jsxs)("div", {
                            className: eY.Fb,
                            onScroll: n_,
                            onMouseLeave: nj,
                            onMouseMove: nS,
                            children: [
                                tv && null != tS
                                    ? (0, i.jsxs)(l.Fragment, {
                                          children: [
                                              ea ? t6 : null,
                                              (0, i.jsx)(el.Ay, {
                                                  ref: eH,
                                                  channel: e8,
                                                  pickerIntention: a,
                                                  config: tS,
                                                  primaryType: "emoji",
                                                  hasRail: !tj,
                                                  setUpsellConfigs: eb,
                                                  analyticsLocation: tE,
                                                  closePopout: eo,
                                                  isBurstReaction: ti,
                                                  messageId: eg,
                                              }),
                                              o,
                                          ],
                                      })
                                    : t9,
                                (0, i.jsx)(et.dR, { className: eY.qV }),
                            ],
                        }),
                        tv
                            ? null
                            : (0, i.jsx)(eM, {
                                  className: eY.jv,
                                  emojiListRef: eL,
                                  sectionDescriptors: tU,
                                  intention: a,
                                  channel: e8,
                                  fallbackGuildId: e6,
                                  pinnedPacks: e5,
                                  showOnlyUnicode: eI,
                                  onViewEmojiPacks: eP ? eK : void 0,
                                  onLeaveEmojiPacks: eG ? e$ : void 0,
                                  isViewingEmojiPacks: eG,
                                  showEmojiPacksDiscovery: eZ,
                                  onDismissEmojiPacksDiscovery: ez,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(C.f5, { value: tp, children: (0, i.jsx)(en.$W, { children: ne }) });
    });
