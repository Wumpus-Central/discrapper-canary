(n.d(t, { A: () => nL }), n(321073));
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
    C = n(379848),
    N = n(822123),
    S = n(141862),
    v = n(316884),
    b = n(370968),
    R = n(200589),
    O = n(624751),
    T = n(484333),
    k = n(178898),
    w = n(148361),
    L = n(121681),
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
    et = n(126136),
    en = n(201087),
    ei = n(595631),
    el = n(773506),
    es = n(803246),
    er = n(435558),
    eo = n.n(er),
    ea = n(837381),
    ec = n(460905),
    eu = n(565645),
    ed = n(535622),
    em = n(318845),
    ef = n(531685),
    eh = n(400041),
    eg = n(950979),
    eE = n(360627),
    ep = n(866665),
    eI = n(939249),
    eA = n(403581),
    ey = n(329921),
    ex = n(713517),
    e_ = n(941971),
    ej = n(49999),
    eC = n(146587),
    eN = n(997758),
    eS = n(468785),
    ev = n(352412);
function eb(e) {
    let { onClick: t, listItemId: n, isSelected: s = !1, showDiscoveryDot: o, onDismissDiscovery: a } = e,
        c = eC.intl.string(eN.default["3D0GLv"]),
        u = (0, ea.rm)(n),
        d = l.useRef(null),
        { isHoveringOrFocusing: m } = (0, ex.A)(d);
    return (0, i.jsxs)(l.Fragment, {
        children: [
            (0, i.jsx)(ep.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, i.jsxs)("div", {
                    className: ev.HE,
                    children: [
                        (0, i.jsxs)(eI.D, {
                            innerRef: d,
                            ...u,
                            "aria-label": o ? `${c}, ${eC.intl.string(eC.t.y2b7CA)}` : c,
                            "aria-current": s ? "true" : void 0,
                            className: r()(eS.Vs, eS._V, { [eS.z]: s }),
                            onClick: function () {
                                (o && a(ej.i.TAKE_ACTION), t());
                            },
                            children: [
                                (0, i.jsx)("div", {
                                    className: eS.G3,
                                    children: (0, i.jsx)(e_.A, { selected: s, hovered: m }),
                                }),
                                (0, i.jsx)(eA.NitroWheelIcon, {
                                    size: "custom",
                                    width: 20,
                                    height: 20,
                                    color: "currentColor",
                                    className: eS.Yl,
                                }),
                            ],
                        }),
                        o ? (0, i.jsx)(ey.N, { className: ev.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: eS.me }),
        ],
    });
}
var eR = n(732139),
    eO = n(698279);
let eT = "expression-guild-",
    { itemIdForIndex: ek } = (0, em.J)(eT),
    ew = `${eT}view-emoji-packs`;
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
        m = (0, ea.rm)(ek(n)),
        f = !d && t === n,
        h = !u && c,
        g = o.type === eR.s.GUILD ? o.guild : null,
        E = o.type === eR.s.PACK ? o.pack : null,
        p = o.type === eR.s.GUILD || o.type === eR.s.PACK ? null : o.id,
        I = r[n + 1],
        A = r[n - 1],
        y = null != E && null != A && A.type !== eR.s.PACK,
        x = null != E && I?.type !== eR.s.PACK,
        _ = null != I && null != g && I.type !== eR.s.GUILD;
    return (0, i.jsxs)(l.Fragment, {
        children: [
            y ? (0, i.jsx)(eg.iQ, {}) : null,
            (0, i.jsxs)(eg.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case eR.s.GUILD:
                            return e.guild.name;
                        case eR.s.PACK:
                            return e.pack.name;
                        case eR.s.UNICODE:
                            return (0, N.Nu)(e.id);
                        default:
                            return e.name;
                    }
                })(o),
                isSelected: f,
                isGlyph: null != p,
                listItemProps: m,
                onClick: (e) => {
                    ((0, eE.t_)(e, {
                        location: s?.location,
                        tab: eO.kx.EMOJI,
                        section: (0, eE.m_)(o.type),
                        categoryIndex: n,
                        numCategories: r.length,
                        guildId: g?.id ?? null,
                    }),
                        a(n));
                },
                children: [
                    null != g
                        ? (0, i.jsx)(eh.A, {
                              guild: g,
                              isSelected: f,
                              shouldAnimate: h,
                              isLocked: o.type === eR.s.GUILD && o.isNitroLocked,
                          })
                        : null,
                    null != E
                        ? (0, i.jsx)(eu.A, {
                              alt: "",
                              animated: !u,
                              shouldAnimate: h,
                              className: ev.ty,
                              emojiId: E.representativeEmojiId,
                          })
                        : null,
                    null != p
                        ? (0, i.jsx)(ed.A, {
                              categoryId: p,
                              className: eg.FB.categoryIcon,
                              height: 20,
                              width: 20,
                              size: "custom",
                          })
                        : null,
                ],
            }),
            _ || x ? (0, i.jsx)(eg.iQ, {}) : null,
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
        C = (0, N.ss)(o, a, { guildId: a?.guild_id ?? c }),
        S = l.useMemo(() => (0, R.t)(m ? (0, N.CQ)() : C, u), [C, u, m]),
        v = l.useRef(null),
        b = (0, d.bG)([ef.A], () => ef.A.isFocused()),
        O = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        k = l.useMemo(
            () =>
                eo().memoize(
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
        w = 65 * (null != f),
        L = l.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, i.jsx)(
                        eb,
                        { listItemId: ew, onClick: f, isSelected: g, showDiscoveryDot: p, onDismissDiscovery: I },
                        "view-emoji-packs",
                    );
                };
        }, [f, g, p, I]),
        P = l.useCallback(
            (e, t) => {
                let n = S[t],
                    i = S[t - 1],
                    l = S[t + 1];
                return n.type === eR.s.PACK
                    ? 52 + 13 * (Number(null != i && i.type !== eR.s.PACK) + Number(l?.type !== eR.s.PACK))
                    : n.type === eR.s.GUILD && null != l && l.type !== eR.s.GUILD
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
                l.type === eR.s.GUILD || l.type === eR.s.PACK
                    ? ((t += 1), (n += 1))
                    : l.type === eR.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let l = S.some((e) => e.type === eR.s.PACK) ? (S[0]?.type === eR.s.PACK ? 1 : 2) : 0,
                s = w + 52 * t + 13 + 13 * l;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: s, rowCountBySection: [e, n, i] };
        }, [S, w]),
        G = l.useCallback(() => v.current?.getSectionDescriptors()[2]?.offset.top ?? D, [D]),
        F = l.useCallback(
            (e) => {
                let t = S[e],
                    n = S[e + 1];
                return t?.type === eR.s.GUILD && null != n && n.type !== eR.s.GUILD;
            },
            [S],
        ),
        {
            railClassName: K,
            isShowingShortcut: H,
            updateScrollState: V,
            getScrollOffsetForIndex: $,
        } = (0, eg.gc)({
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
    return (0, i.jsx)(em.A, {
        categoryListRef: v,
        expressionsListRef: n,
        className: r()(t, K),
        store: J.Om,
        categories: S,
        listPadding: eg.yq,
        onScroll: V,
        renderCategoryListItem: k,
        renderSection: W,
        rowCount: S.length,
        categoryHeight: P,
        getScrollOffsetForIndex: $,
        rowCountBySection: U,
        navId: "emoji-picker-categories",
        itemIdPrefix: eT,
        renderListHeader: L,
        listHeaderHeight: w,
        children: (e) =>
            H
                ? (0, i.jsx)(eg.V$, { icon: ec.ReactionIcon, label: eC.intl.string(eC.t.dT0ctw), onClick: () => B(e) })
                : null,
    });
};
var eM = n(534514),
    eD = n(834730),
    eU = n(672594),
    eG = n(728655),
    eF = n(802455),
    eK = n(683063),
    eJ = n(876798),
    eH = n(343032),
    eV = n(865703),
    e$ = n(652215),
    eB = n(54939),
    eW = n(48936);
let ez = (40 * eV.x.NORMAL) / 39;
function eZ(e) {
    let { checked: t, hasNitro: n, onClick: s, buttonRef: o } = e,
        a = n ? [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [u, f] = (0, j.kn)(a),
        [h, g] = l.useState(!1),
        E = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        [p, I] = l.useState(null),
        [y, x] = l.useState(!1),
        _ = l.useCallback(() => {
            (o.current?.classList.remove(eW.M5), I(null), x(!1));
        }, [o]),
        C = l.useRef(null);
    l.useEffect(() => {
        let e = C.current;
        if (null == p || null == e) return;
        let t = new MutationObserver(() => {
            null != e.querySelector("svg g") && x(!0);
        });
        return (t.observe(e, { childList: !0, subtree: !0 }), () => t.disconnect());
    }, [p]);
    let N = l.useRef(void 0);
    (l.useEffect(() => () => clearTimeout(N.current), []),
        l.useEffect(() => {
            u === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP &&
                (f(ej.i.DISMISS), (N.current = setTimeout(() => g(!0), 200)));
        }, [u, f]));
    let S = h ? eC.intl.string(eC.t["Osi/uy"]) : t && n ? eC.intl.string(eC.t["5cRA/b"]) : eC.intl.string(eC.t.buV4av);
    return (0, i.jsx)(eK.u, {
        position: "top",
        title: h ? eC.intl.string(eC.t.ORK94p) : void 0,
        body: S,
        asset: (0, i.jsx)(eA.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: h,
        ariaHidden: !0,
        children: (0, i.jsxs)("div", {
            ref: o,
            className: r()(eW.iv, eB.F, { [eW.M5]: null != p && y }),
            children: [
                null != p
                    ? (0, c.createPortal)(
                          (0, i.jsx)("div", {
                              ref: C,
                              className: eW.Nk,
                              style: { left: p.center.x, top: p.center.y },
                              "aria-hidden": !0,
                              children: (0, i.jsx)(
                                  eV.A,
                                  { className: "", effect: p.effect, emojiSize: ez, onComplete: _ },
                                  p.effect.animationId,
                              ),
                          }),
                          document.body,
                      )
                    : null,
                (0, i.jsx)(eJ.k, {
                    icon: eH.SuperReactionIcon,
                    variant: "icon-only",
                    size: "sm",
                    pressed: t,
                    "aria-label": eC.intl.string(eC.t.buV4av),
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
    eq = n(876468);
function eY(e) {
    return `${e}-title`;
}
function eQ(e) {
    return `${e}-subtitle`;
}
let e0 = function (e) {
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
        className: eq.wx,
        children: [
            null != n
                ? (0, i.jsxs)("div", {
                      className: eq.ev,
                      children: [
                          (0, i.jsx)(eM.D, { id: eY(l), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, i.jsx)(eD.E, {
                              id: eQ(l),
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: n.subtitle,
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eq.U1,
                children: [
                    (0, i.jsx)(eU.A, {
                        emojiListRef: r,
                        gridNavigatorId: eR.lq,
                        onKeyDown: o,
                        ref: a,
                        autoFocus: !0,
                        defaultSearchPlaceholder: p ?? (0, N.wT)(s, c),
                        activeDescendant: I ? A : void 0,
                    }),
                    s === eX.EmojiIntention.REACTION
                        ? (0, i.jsx)(eZ, { checked: c, hasNitro: u, onClick: d, buttonRef: m })
                        : null,
                    h ? (0, i.jsx)(eG.A, { options: { type: "emoji", showSortOptions: g } }) : null,
                    s !== eX.EmojiIntention.NO_CUSTOM_EMOJI && f
                        ? (0, i.jsx)(eF.A, { channel: t, closePopout: E })
                        : null,
                ],
            }),
        ],
    });
};
var e1 = n(148960),
    e2 = n(607399),
    e3 = n(393001),
    e5 = n(123292),
    e4 = n(646514),
    e8 = n(765178),
    e6 = n(331322),
    e7 = n(537652),
    e9 = n(962125),
    te = n(856459),
    tt = n(240864),
    tn = n(526292),
    ti = n(89366),
    tl = n(694080),
    ts = n(82498),
    tr = n(202639),
    to = n(414872),
    ta = n(521440),
    tc = n(690521),
    tu = n(927578),
    td = n(240248),
    tm = n(814174),
    tf = n(546117),
    th = n(37925),
    tg = n(182694),
    tE = n(914374),
    tp = n(612324),
    tI = n(462887),
    tA = n(559106),
    ty = n(304072),
    tx = n(736653),
    t_ = n(189551),
    tj = n(594061),
    tC = n(771104),
    tN = n(425763),
    tS = n(442433),
    tv = n(7584),
    tb = n(147421),
    tR = n(71393),
    tO = n(723702),
    tT = n(109365),
    tk = n(414603),
    tw = n(196765),
    tL = n(683071),
    tP = n(817281),
    tM = n(627167),
    tD = n(522174),
    tU = n(429107);
let tG = (0, tw.v)(() => ({ notice: null }));
function tF() {
    tG.setState({ notice: null });
}
function tK() {
    (tP.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: tM.h.DEFAULT }), tF());
}
function tJ(e) {
    let { className: t } = e,
        n = tG((e) => e.notice),
        [s, o] = l.useState(n);
    (null != n && n !== s && o(n),
        l.useEffect(() => {
            if (null == n) return;
            let e = setTimeout(tF, 5e3);
            return () => clearTimeout(e);
        }, [n]),
        l.useEffect(() => tF, []));
    let a = null == n,
        c = s?.reason ?? "outside-favorites";
    return (0, i.jsx)("div", {
        className: r()(tU.l, t, { [tU.t]: a }),
        "aria-hidden": a,
        children: (0, i.jsx)(tL.w, {
            type: "info",
            role: "status",
            hidden: a,
            message: eC.intl.string("sort" === c ? tD.default.zkXn2B : tD.default.jRSNUe),
            action: "sort" === c ? { text: eC.intl.string(tD.default["4w8hVb"]), onClick: tK } : void 0,
            onDismiss: tF,
        }),
    });
}
var tH = n(126600),
    tV = n(840508),
    t$ = n(204581),
    tB = n(352944);
let tW = "EXPRESSION_PICKER_FAVORITE_EMOJI",
    tz = "data-expression-reorder-row",
    tZ = "--custom-emoji-reorder-column-pitch",
    tX = "--custom-emoji-reorder-row-pitch",
    tq = `var(${tZ}, 100%)`,
    tY = `var(${tX}, 100%)`,
    tQ = (0, tw.v)(() => ({ drag: null }));
function t0() {
    null != tQ.getState().drag && tQ.setState({ drag: null });
}
function t1(e, t) {
    let { drag: n } = tQ.getState(),
        i = Math.max(0, Math.min(e, t - 1));
    null != n && n.toIndex !== i && tQ.setState({ drag: { ...n, toIndex: i } });
}
function t2(e) {
    let t = e.closest(`[${tg.uQ}]`);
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
    let { emojis: n, reorderableCount: i } = t,
        { drag: l } = tQ.getState(),
        s = n[l?.toIndex ?? -1];
    null != l &&
        null != s &&
        (l.fromIndex !== l.toIndex &&
            x.Ay.trackWithMetadata(e$.HAw.EXPRESSION_FAVORITES_REORDERED, {
                expression_type: "emoji",
                from_index: l.fromIndex,
                to_index: l.toIndex,
                num_favorites: i,
                input_method: (0, tN.ny)() ? "keyboard" : "pointer",
            }),
        (0, h.Sx)(e.emoji, s));
}
var t4 = n(814750),
    t8 = n(510366),
    t6 = n(310774);
function t7(e) {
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
        x = (0, d.bG)([tR.A], () => (t.type === P.i.GUILD ? tR.A.getGuild(t.guildId) : void 0), [t]),
        _ = (0, tc.N)(t);
    x?.name != null && (_ = eC.intl.formatToPlainString(eC.t["nXv4/B"], { names: _, guildName: x.name }));
    let j = n ? eC.intl.formatToPlainString(eC.t["9FI9Z0"], { names: _ }) : _,
        C = a ? `${j}, ${eC.intl.string(tD.default.q1D42l)}` : j,
        N = a && !I;
    return (0, i.jsx)(tA.vN, {
        children: (0, i.jsxs)("button", {
            ...y,
            className: r()(t6._X, t8._, {
                [t6.lG]: l,
                [t6.Lh]: s,
                [t6.Bx]: o,
                [t6.XC]: f,
                [t6.O2]: h,
                [t6.lT]: m,
                [t4.O]: N,
                [t6.TV]: c,
            }),
            "data-dnd-name": u ? _ : void 0,
            "data-type": V.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: A,
            children: [
                (0, i.jsx)(tk.A, { "aria-label": C, emoji: t, size: g, surrogateCodePoint: E, allowAnimatedEmoji: p }),
                N ? (0, i.jsx)(tT.A, {}) : null,
            ],
        }),
    });
}
function t9(e) {
    let { ref: t, cellIndex: n, reorderRow: s, isDragging: r, ...o } = e,
        a = (function (e, t, n) {
            let { emojis: i, reorderableCount: s } = n,
                r = l.useRef(null),
                [, o, a] = (0, tH.i)(
                    () => ({
                        type: tW,
                        item: () => {
                            let n = r.current?.closest(`[${tz}]`);
                            if (null != n) {
                                let e = t2(n);
                                !(function (e, t, n) {
                                    let i = t.closest(`[${tg.uQ}]`);
                                    if (null == i) return;
                                    let l = e.indexOf(t),
                                        s = e[l + 1] ?? e[l - 1],
                                        r = null == s ? t.offsetHeight : Math.abs(s.offsetTop - t.offsetTop);
                                    (i.style.setProperty(tZ, `${n}px`), i.style.setProperty(tX, `${r}px`));
                                })(e, n, t3(e, n).pitch);
                            }
                            return (tQ.setState({ drag: { emoji: e, fromIndex: t, toIndex: t } }), { emoji: e });
                        },
                        end: t0,
                    }),
                    [e, t],
                );
            l.useEffect(() => {
                a((0, tB.n)());
            }, [a]);
            let [, c] = (0, tV.H)(
                () => ({
                    accept: tW,
                    canDrop: (t) => (0, tN.ny)() && t.emoji !== e,
                    hover: () => {
                        let { drag: e } = tQ.getState();
                        null != e && (0, tN.ny)() && t1(t > e.fromIndex ? t - 1 : t, s);
                    },
                    drop: (e) => t5(e, { emojis: i, reorderableCount: s }),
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
        u = (0, tp.A)(a, t ?? null);
    return (0, i.jsx)(t7, { ...o, ref: u, isReorderable: !0, isDragging: r, isCarried: !0 === r && !c });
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
        (0, i.jsx)(t7, {
            ...n,
            isShaking: s,
            draggable: !0,
            onDragStart: (e) => {
                (e.preventDefault(),
                    r(!0),
                    x.Ay.trackWithMetadata(e$.HAw.EXPRESSION_FAVORITES_REORDER_BLOCKED, {
                        expression_type: "emoji",
                        reason: "sort" === t ? "sort_order" : "outside_favorites",
                        sort_order: Z.Ay.emojiPickerSortOrder,
                    }),
                    tG.setState({ notice: { reason: t, shownAt: Date.now() } }));
            },
        })
    );
}
function nt(e) {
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
            messageId: C,
            isBurstReaction: N,
            rowPosition: S,
            inNitroLockedSection: v,
            canReorderFavorites: b,
            reorderRow: R,
        } = e,
        [O, T] = l.useState(""),
        k = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        w = (0, d.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(c), [c]),
        M = l.useRef(null),
        { emoji: D, size: U, isDisabled: G, columnIndex: F, category: K } = t,
        J = K === eR.s.FAVORITES,
        H = b && J && !G && null != R,
        V = H || G ? null : J ? "sort" : "outside-favorites",
        $ = null == R ? -1 : R.firstCellIndex + F,
        B = (function (e, t) {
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
                    let e = { transform: `translate(calc(${tq} * ${o}), calc(${tY} * ${a}))` };
                    return null == d
                        ? e
                        : {
                              ...e,
                              "--custom-emoji-reorder-wrap-from-x": `calc(${tq} * ${d.fromColumn})`,
                              "--custom-emoji-reorder-wrap-from-y": `calc(${tY} * ${d.fromRow})`,
                              "--custom-emoji-reorder-wrap-to-x": `calc(${tq} * ${o})`,
                              "--custom-emoji-reorder-wrap-to-y": `calc(${tY} * ${a})`,
                              "--custom-emoji-reorder-wrap-exit-x": `calc(${tq} * ${0.5 * d.exit})`,
                          };
                }, [o, a, d]);
            return { isDragging: i, isShifting: s, wrapRunId: d?.runId ?? null, style: m };
        })($, R?.columnCount ?? 0),
        z = tQ((e) => null != e.drag),
        Z = r()({
            [t6.D1]: B.isShifting,
            [t6.Z]: null != B.wrapRunId && B.wrapRunId % 2 == 1,
            [t6.ub]: null != B.wrapRunId && B.wrapRunId % 2 == 0,
        });
    function X() {
        f.current || h.current || u(t);
    }
    let { ref: q, tabIndex: Y, onFocus: Q, ...ee } = p(F, a) ?? {},
        et = {
            ref: q,
            emoji: D,
            isFavorite: w.isFavoriteEmojiWithoutFetchingLatest(D),
            isLargeSize: y,
            isMediumSize: I,
            isInspected: o,
            isDisabled: G,
            showPulse: x === s,
            allowAnimatedEmoji: _,
            onFocus: Q ?? X,
            onMouseMove: X,
            onClick: (e) => {
                if (null != M.current && null != S && null != C && !e.shiftKey && null != D.name && N && !k && _) {
                    let e = null == D.id ? tv.Ay.convertNameToSurrogate(D.name) : D.name,
                        t = M.current.getBoundingClientRect();
                    ((t.x = S.x + (F + 1) * U), T(`${F}:${a}`), (0, tb.h)(C, e, D.id, t));
                }
                !(function (e) {
                    if ((e.stopPropagation(), f.current || h.current)) return;
                    let n = e.altKey;
                    (n && !L.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(D) && j(s),
                        (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP),
                        m(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                })(e);
            },
            onContextMenu: function (e) {
                (0, tS.L3)(e, async () => {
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
                    ? (0, i.jsx)(ne, { ...et, reason: V })
                    : H && null != R
                      ? (0, i.jsx)(t9, { ...et, cellIndex: $, reorderRow: R, isDragging: B.isDragging })
                      : (0, i.jsx)(t7, { ...et })
                : null;
    return (0, l.createElement)(
        "li",
        { ...ee, key: s, ref: M, className: "" === Z ? void 0 : Z, style: B.style },
        g
            ? (0, i.jsx)(ep.m, {
                  text: eC.intl.formatToPlainString(eC.t.glqNsf, { key: (0, tO.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  shouldShow: !z,
                  children: en,
              })
            : en,
    );
}
let nn = { emojis: [], reorderableCount: 0 },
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
                handleScrollUpOnSectionCollapse: C,
            } = e,
            N = n(619508),
            S = n(404828),
            v = n(600003),
            b = n(318121),
            R = n(443336),
            O = n(258901),
            k = n(135974),
            w = n(8013),
            L = (0, tx.Ay)(),
            M = J.Om.getState(),
            [D, U] = l.useState(M.inspectedExpressionPosition),
            [G, K] = (0, ty.A)(null, 300),
            H = l.useRef(null),
            V = (function (e) {
                let { emojis: t, reorderableCount: n } = e,
                    i = l.useRef(null),
                    [, s] = (0, tV.H)(
                        () => ({
                            accept: tW,
                            canDrop: () => !(0, tN.ny)(),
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
                                                { start: o, cellWidth: a, pitch: c } = t3(i, l);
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
                            drop: (e) => t5(e, { emojis: t, reorderableCount: n }),
                        }),
                        [t, n],
                    );
                return l.useCallback(
                    (e) => {
                        ((i.current = e), s(e));
                    },
                    [s],
                );
            })(j ?? nn),
            $ = (0, tp.A)(H, null == j ? null : V);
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
        let B = s === eR.as.LARGE,
            W = s === eR.as.MEDIUM;
        function z(e, t) {
            return null != D.source && D.rowIndex === e && D.columnIndex === t;
        }
        function Z(e) {
            let t = `${e.rowIndex}c${e.columnIndex}`;
            switch (e.type) {
                case T.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                    let { visibleRowIndex: n, columnIndex: s } = e,
                        c = z(n, s),
                        d = e.sectionCollapsedToThreeRows
                            ? c
                                ? (0, tI.M)(L)
                                    ? O
                                    : w
                                : (0, tI.M)(L)
                                  ? N
                                  : S
                            : c
                              ? (0, tI.M)(L)
                                  ? R
                                  : k
                              : (0, tI.M)(L)
                                ? v
                                : b,
                        g = eC.intl.string(e.sectionCollapsedToThreeRows ? eC.t.NZI2Zk : eC.t["/K2RDH"]);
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
                            (0, i.jsx)(tA.vN, {
                                children: (0, i.jsx)("button", {
                                    "aria-label": d,
                                    ref: I,
                                    className: r()(t6._X, {
                                        [t6.lG]: B,
                                        [t6.Lh]: W,
                                        [t6.Bx]: _ && !g,
                                        [t6.TV]: G === t,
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
                                    (0, t_.G)(e.guildId),
                                    e.sectionCollapsedToThreeRows || C(),
                                    Q.default.track(e$.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                        collapsed: e.sectionCollapsedToThreeRows,
                                        guild_id: e.guildId,
                                    })));
                        },
                        icon: (0, i.jsx)("img", { className: t6.Kk, src: d, alt: "" }),
                        ariaLabel: g,
                        shouldShowRoundHighlight: !0,
                    });
                }
                case T.bm.EMOJI: {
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
                            canReorderFavorites: _,
                            reorderRow: j,
                        },
                        t,
                    );
                }
            }
        }
        function X(e) {
            return (0, i.jsx)("ul", {
                ...d(h),
                [tz]: j?.firstCellIndex,
                className: r()(t6.ND, { [t6.HO]: B, [t6.X$]: W }),
                ref: $,
                children: e.map(Z),
            });
        }
        if (I !== eR.s.TOP_GUILD_EMOJI) return X(t);
        let q = t.filter(
                (e) =>
                    e.subCategory === eR.tm.TOP_GUILD_EMOJI ||
                    (e.subCategory === eR.tm.NEWLY_ADDED_EMOJI &&
                        e.emoji.type === P.i.GUILD &&
                        !F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
            ),
            Y = t.filter(
                (e) =>
                    e.subCategory === eR.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === P.i.GUILD &&
                    F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
            );
        return 0 === Y.length
            ? X(t)
            : (0, i.jsxs)("div", {
                  className: t6.Ng,
                  children: [
                      (0, i.jsx)("div", { className: r()(t6.V6, { [t6.$3]: 0 === q.length }), children: X(q) }),
                      (0, i.jsxs)("div", {
                          className: t6.bc,
                          children: [
                              (0, i.jsx)("div", {
                                  className: r()(t6.eE, { [t6.eM]: 1 === Y.length, [t6.Wk]: q.length > 0 }),
                                  children: X(Y),
                              }),
                              (0, i.jsxs)("div", {
                                  className: r()(t6.lD, { [t6.EI]: B, [t6.qU]: W, [t6.Wk]: q.length > 0 }),
                                  children: [
                                      (0, i.jsx)(tC.A, { foreground: t6.rI }),
                                      (0, i.jsx)(eD.E, {
                                          variant: "body-xs/semibold",
                                          color: "text-overlay-light",
                                          children: eC.intl.string(eC.t.y2b7CA),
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
function no() {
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
        (t = tQ((e) => e.drag?.emoji ?? null)),
        (n = (0, t$.u)().getMonitor()),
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
        u = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        m = l.useRef(null),
        f = l.useMemo(() => {
            if (null == o) return null;
            let { id: e, name: t, animated: n } = (0, ns.jq)(o);
            return (0, tc.Ez)({ id: e, name: t, animated: n }, 96);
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
var na = n(682901),
    nc = n(650583),
    nu = n(524177),
    nd = n(703305),
    nm = n(315584);
let nf = 0;
function nh() {
    0 !== nf && (window.cancelAnimationFrame(nf), (nf = 0));
}
let ng = te.D + (0, td.xI)(e4.A.space.PX_10),
    nE = ng + 8,
    np = l.memo(function (e) {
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
                setCollapsedSections: C,
                getEmojiItemProps: S,
                getEmojiRowProps: v,
                rowCount: b,
                isUsingKeyboardNavigation: R,
                channelGuildId: O,
                messageId: k,
                isBurstReaction: w,
                canReorderFavorites: L,
            } = e,
            P = (0, M.H)("emoji_picker_list"),
            D = (0, H.RQ)((e) => e.searchQuery),
            U = "" !== D,
            G = g && null != h,
            F = 0;
        G && (F = U ? nE : ng);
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
                                  className: r()(nm.cn, { [nm.tY]: U }),
                                  onKeyDown: (e) => {
                                      e.key !== nc.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(te.A, { onViewEmojiPacks: h, onDismiss: K }),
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
            { analyticsLocations: el } = (0, _.Ay)(),
            [es, er] = l.useState(!1),
            {
                listPadding: ea,
                renderRow: ec,
                renderSection: eu,
                renderSectionHeader: em,
                renderSectionFooter: ef,
                sectionHeaderHeight: eg,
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
                        emojiListRef: C,
                        hasListHeader: S,
                    } = e,
                    v = (0, E.p)(),
                    b = l.useMemo(() => ("" !== n ? e3.A.convert.toCodePoint(n) : ""), [n]),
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
                        isHeaderCollapsed: w,
                        getSectionClassName: L,
                        getPreview: P,
                    } = (0, tg.Ay)({ listRef: C, collapsedSections: t, setCollapsedSections: f }),
                    M = l.useCallback(
                        (e, t) => {
                            let n = m.findIndex((t) => t.sectionId === e),
                                i = m[n],
                                l = k(e, n);
                            null != i &&
                                (0, eE.sj)({
                                    location: v.location,
                                    tab: eO.kx.EMOJI,
                                    collapsed: !l,
                                    section: (0, eE.m_)(i.type),
                                    sectionIndex: n,
                                    source: (0, eE.zs)(t),
                                    guildId: i.guild?.id ?? null,
                                    numExpressions: i.count,
                                });
                        },
                        [v, m, k],
                    ),
                    D = l.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === T.bm.EMOJI ? (0, tc.N)(e.emoji) : e.name;
                        (nh(),
                            (nf = window.requestAnimationFrame(() => {
                                (J.Om.setInspectedExpressionPosition(t, n, V.t.MOUSE_EVENT),
                                    J.Om.setSearchPlaceholder(i),
                                    (nf = 0));
                            })));
                    }, []),
                    U = (0, d.bG)([W.HP], () => W.HP.hasHotspot(W._2.FAVORITE_EMOJI_TOOLTIP), []),
                    G = l.useMemo(() => {
                        if (!j) return null;
                        let e = (e) => e[0]?.type === T.bm.EMOJI && e[0].category === eR.s.FAVORITES,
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
                            eo().memoize((e, t) => {
                                let n = s[e],
                                    l = m[t.sectionIndex],
                                    r =
                                        null != G && l.sectionId === eR.s.FAVORITES
                                            ? {
                                                  firstCellIndex: (e - G.firstRowIndex) * G.columnCount,
                                                  columnCount: G.columnCount,
                                                  emojis: G.emojis,
                                                  reorderableCount: G.reorderableCount,
                                              }
                                            : null;
                                return (0, i.jsx)(
                                    ni,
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
                                            C.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [s, m, o, b, D, a, h, g, p, I, A, U, y, x, _, j, G, C],
                    );
                l.useEffect(() => () => F.cache?.clear?.(), [F]);
                let K = l.useMemo(
                        () =>
                            eo().memoize((e) => {
                                let t = m[e];
                                if (null == t) return;
                                let { guild: n, pack: l, categoryId: s, type: o, sectionId: a } = t;
                                if (o === eR.s.SEARCH_RESULTS) return;
                                let u = (function (e) {
                                        let { type: t, guild: n, categoryId: l } = e;
                                        return t === eR.s.PACK
                                            ? (0, i.jsx)(eA.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === eR.s.GUILD
                                              ? null == n
                                                  ? null
                                                  : (0, i.jsx)(eh.A, {
                                                        guild: n,
                                                        size: 16,
                                                        shouldAnimate: !1,
                                                        className: nu.I4,
                                                    })
                                              : null == l
                                                ? null
                                                : (0, i.jsx)(ed.A, {
                                                      categoryId: l,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(t),
                                    d = l?.name ?? n?.name;
                                null != s && (d = (0, N.Nu)(s, n?.name));
                                let f = w(a),
                                    h = P(a),
                                    g =
                                        h.isVisible && null != t.previewEmojis
                                            ? (0, i.jsx)(tE.A, {
                                                  emojis: t.previewEmojis,
                                                  totalCount: t.count,
                                                  className: h.className,
                                              })
                                            : null,
                                    E =
                                        o === eR.s.PACK
                                            ? (0, i.jsx)(e5.Q, {
                                                  text: eC.intl.string(eN.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eC.intl.string(eN.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== nc.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    tf.A,
                                    {
                                        className: r()(nu.ln, nd.bV),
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
                        [m, w, P, M, c],
                    ),
                    H = (0, tn.k0)(),
                    $ = l.useCallback(
                        (e, n) => {
                            let l = m[e],
                                s = O(e),
                                o = R(e),
                                a = 0 === e ? l.isNitroLocked : O(e - 1),
                                c = l.type === eR.s.PACK && 0 === l.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    [tg.uQ]: e,
                                    className: r()(nm.Wy, nu.uW, L(l.sectionId), {
                                        [nm.YD]: e === m.length - 1,
                                        [nm.jl]: t.has(l.sectionId) || c,
                                        [nd.ES]: l.isNitroLocked,
                                        [nd.yW]: a,
                                        [nd.Mk]: o,
                                        [nm.T5]: s || o,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, L, O, R],
                    ),
                    B = l.useCallback(
                        (e) =>
                            O(e)
                                ? H
                                    ? (0, i.jsx)(
                                          "div",
                                          { [tg.zZ]: !0, children: (0, i.jsx)(to.a, {}) },
                                          "nitro-start-divider",
                                      )
                                    : (0, i.jsx)(th.p, {}, "nitro-start-divider")
                                : R(e)
                                  ? (0, i.jsx)(th.v, {}, "nitro-end-divider")
                                  : null,
                        [O, R, H],
                    ),
                    z = l.useCallback((e) => (O(e) ? 41 : 33 * !!R(e)), [O, R]);
                return {
                    listPadding: l.useMemo(() => ["" === u || S ? 0 : 8, 0, 72, 0], [u, S]),
                    renderRow: F,
                    renderSection: $,
                    renderSectionHeader: K,
                    renderSectionFooter: B,
                    sectionHeaderHeight: l.useCallback((e) => 40 * (m[e].type !== eR.s.SEARCH_RESULTS), [m]),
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
                setCollapsedSections: C,
                getEmojiItemProps: S,
                getEmojiRowProps: v,
                isScrolling: z,
                isUsingKeyboardNavigation: R,
                allowAnimatedEmoji: q,
                channelGuildId: O,
                messageId: k,
                isBurstReaction: w,
                canReorderFavorites: L,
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
                let t = e.querySelectorAll(`.${CSS.escape(nd.ES)}`),
                    n = e.querySelector(`.${CSS.escape(nd.yW)}`);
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
                    (eI(e),
                        nI({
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
                (Q.default.track(e$.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: na.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: ei,
                    location_stack: el,
                }),
                (0, tl.sq)(e$.U7l.PREMIUM_UPSELL_VIEWED, el, () => (0, ts.uq)(na.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [ei, el, es]),
            l.useEffect(() => {
                "" !== D && er(!1);
            }, [D]));
        let e_ = l.useRef(null);
        l.useEffect(
            () => (
                clearTimeout(e_.current),
                (e_.current = setTimeout(() => {
                    (ex
                        ? e8.O.announce(eC.intl.string(eC.t.uZ4F2O), "polite")
                        : e8.O.announce(eC.intl.string(eC.t.IxxiKF), "assertive"),
                        (e_.current = null));
                }, 200)),
                () => {
                    clearTimeout(e_.current);
                }
            ),
            [ex, D],
        );
        let ej = (0, i.jsx)(eD.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eC.intl.string(eC.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: nm.AD,
            children: [
                ex
                    ? (0, i.jsx)(e9.A, {
                          role: "none presentation",
                          className: nm.p_,
                          listPadding: ea,
                          renderListHeader: G ? B : void 0,
                          listHeaderHeight: G ? F : void 0,
                          onScroll: ey,
                          renderRow: ec,
                          renderSection: eu,
                          renderSectionHeader: em,
                          renderSectionFooter: ef,
                          rowCount: b,
                          rowCountBySection: x,
                          rowHeight: u + 8 + 2,
                          sectionHeaderHeight: eg,
                          sectionFooterHeight: ep,
                          stickyHeaders: !0,
                          ref: c,
                      })
                    : G
                      ? (0, i.jsxs)(e6.B, {
                            className: nm.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [B(), (0, i.jsx)(e7.A, { message: ej, className: nm.XE })],
                        })
                      : (0, i.jsx)(e7.A, { message: ej, className: nm.BZ }),
                L ? (0, i.jsx)(no, {}) : null,
                en || e2.Fr
                    ? null
                    : (0, i.jsx)(tm.A, {
                          children: (0, i.jsx)(tr.d, {
                              className: nd.Kv,
                              showUpsell: es,
                              text:
                                  ((n = (0, tu.Dd)(na.PremiumTypes.TIER_2)),
                                  eC.intl.format(eC.t.gMVjeS, {
                                      nitroTierName: n,
                                      onClick: () => {
                                          I({ type: T.a2.PREMIUM, emojiDescriptor: void 0 });
                                      },
                                  })),
                              button: ((s = (0, ti.qD)()), (0, tu.LE)(s, na.pe.TIER_2) ?? eC.intl.string(eC.t.BmJkbd)),
                              buttonAnalyticsObject: { section: e$.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, i.jsx)(ta.l, {
                                  size: "sm",
                                  className: nd.ij,
                                  location: y.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                              }),
                          }),
                      }),
            ],
        });
    }),
    nI = eo().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: l, setShowUpsell: s } = e;
            s(
                (0, tt.s)({ listRef: t, searchQuery: l, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var nA = n(580055);
let ny = eR.as.MEDIUM,
    nx = new Set([eR.s.GUILD, eR.s.PACK, eR.s.UNICODE, eR.s.FAVORITES, eR.s.RECENT]);
function n_(e) {
    return e.stopPropagation();
}
function nj() {
    (nh(), (0, et.Uf)(J.Om));
}
function nC(e) {
    (0, et.J2)(e) && nj();
}
function nN(e, t) {
    J.Om.setInspectedExpressionPosition(e, t, V.t.GRID_NAVIGATOR_EVENT);
}
let nS = [
        { name: "--custom-burst-pulse-travel", syntax: "<angle>", inherits: !0, initialValue: "0deg" },
        { name: "--custom-burst-pulse-spread", syntax: "<angle>", inherits: !0, initialValue: "16deg" },
        { name: "--custom-burst-pulse-depth", syntax: "<length>", inherits: !0, initialValue: "16px" },
        { name: "--custom-burst-pulse-color", syntax: "<color>", inherits: !0, initialValue: "#b88cf5" },
    ],
    nv = !1;
function nb(e) {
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
            className: r()(eq.TI, n),
            style: o ?? void 0,
            "aria-hidden": !0,
            children: (0, i.jsx)("div", { className: eq.Pt }),
        })
    );
}
let nR = a()(N.bo, 200),
    nO = a()(N.Wi, 200),
    nT = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nk = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nw = [],
    nL = l.memo(function (e) {
        let t,
            n,
            s,
            o,
            {
                pickerIntention: a,
                channel: et,
                closePopout: er,
                hasTabWrapper: eo = !1,
                onSelectEmoji: ea,
                containerWidth: ec,
                guildId: eu,
                onNavigateAway: ed,
                persistSearch: em,
                analyticsOverride: ef = nT,
                messageId: eh,
                showAddEmojiButton: eg,
                showOptionsButton: eE,
                showOnlyUnicode: ep = !1,
                headerLead: eI,
                ref: eA,
                combinedSearch: ey,
                defaultSearchPlaceholder: ex,
                isViewingEmojiPacks: e_,
                onViewEmojiPacksChange: eC,
                upsellContainer: eN,
            } = e,
            [eS, ev] = l.useState(null),
            eb = l.useRef(""),
            eO = (0, H.RQ)((e) => e.searchQuery),
            eT = l.useRef(null),
            ek = l.useRef(null),
            ew = l.useRef(null),
            eL = (0, M.H)("emoji_picker") && !ep && (0, R.z)(a);
        l.useEffect(() => {
            eL && (0, D.Fp)();
        }, [eL]);
        let [eM, eD] = l.useState(!1),
            eU = eL && (e_ ?? eM),
            eG = eC ?? eD,
            eF = l.useCallback(() => {
                ((0, H.Ri)(""), eG(!0));
            }, [eG]),
            eK = l.useRef(null),
            eJ = l.useRef(null),
            eH =
                ((t = l.useRef(!1)),
                (n = l.useCallback(() => {
                    t.current = eK.current?.contains(document.activeElement) === !0;
                }, [eK])),
                (s = l.useRef(eU)),
                l.useEffect(() => {
                    (s.current && !eU && t.current && ew.current?.focus(), (t.current = !1), (s.current = eU));
                }, [eU, ew]),
                n),
            eV = l.useCallback(() => {
                (eH(), eG(!1));
            }, [eH, eG]),
            [eB, eW] = (0, j.kn)(eL && !eU ? nk : nw),
            ez = eB === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eZ = l.useCallback(
                (e) => {
                    (e === ej.i.USER_DISMISS && ew.current?.focus(), eW(e));
                },
                [eW],
            ),
            e2 = l.useCallback((e) => {
                (ew.current?.focus(), (0, D.M5)(e));
            }, []),
            e3 = (0, G.A)(eL),
            e5 = (0, d.bG)([q.A], () => (null == et && null != eu ? q.A.getDefaultChannel(eu) : null), [et, eu]),
            e4 = et ?? e5,
            e8 = e4?.getGuildId() ?? eu ?? null,
            [e6, e7] = l.useState(!1),
            e9 = l.useRef(null),
            te = Y.default.getCurrentUser(),
            tt = (0, ee.ki)(te),
            tn = e6 && tt,
            ti = tn && null != eh ? eh : null,
            tl = (function (e) {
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
            })(tn),
            ts = tn || tl;
        ts &&
            (function () {
                if (!nv && "u" > typeof CSS && null != CSS.registerProperty)
                    for (let e of ((nv = !0), nS))
                        try {
                            CSS.registerProperty(e);
                        } catch {
                            continue;
                        }
            })();
        let tr = l.useRef(null),
            [to, ta] = l.useState(null);
        l.useEffect(() => {
            if (!ts) return;
            let e = tr.current?.parentElement;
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
                    n = e.scrollTop > 0 ? e.querySelectorAll(`.${CSS.escape(nu.ln)}`) : [],
                    i = null;
                for (let e of n) {
                    let n = e.getBoundingClientRect();
                    n.top <= t + 1 && n.bottom > t && (i = e);
                }
                ta(i);
            }
        }, [ts]);
        let { location: tc } = (0, E.p)(),
            { page: tu, section: td, object: tm, openPopoutType: tf, popoutLocation: th } = ef,
            tg = l.useMemo(() => ({ ...tc, section: td ?? e$.JJy.EMOJI_PICKER_POPOUT }), [tc, td]),
            { analyticsLocations: tE } = (0, _.Ay)(y.A.EMOJI_PICKER),
            tp = (0, nA.M)(a, e8, ep),
            tI = (0, d.bG)([Z.Ay], () => Z.Ay.emojiPickerSortOrder),
            tA = tp ? tI : tM.h.DEFAULT,
            ty = (0, d.bG)([L.Ay], () =>
                (0, el.P5)(tA)
                    ? a === eX.EmojiIntention.REACTION
                        ? L.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : L.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : el.Bi,
            ),
            tx = l.useCallback((e, t) => (nx.has(t.type) ? (0, nA.A)(e, tA, ty) : e), [tA, ty]),
            { diversitySurrogate: t_ } = (0, d.cf)([L.Ay], () => ({ diversitySurrogate: L.Ay.diversitySurrogate })),
            tj = null != ey,
            tC = tj && "" !== eO,
            tN = (0, N.sL)(tj ? "" : eO, e4, a, { showOnlyUnicode: ep }),
            tS = l.useCallback(() => ew.current?.focus(), [ew]);
        (0, ei.A)(tC, tS);
        let tv = null == tN ? 0 : tN.locked.length + tN.unlocked.length,
            tb = X.iM.useSetting(),
            tR = l.useMemo(() => new Set(tb), [tb]),
            tO = l.useCallback((e) => {
                X.iM.updateSetting(Array.from(e));
            }, []),
            tT = (0, $.oV)({
                gridWrapperRef: eT,
                containerWidth: ec,
                showingEmptyState: tC,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: tk,
                sectionDescriptors: tw,
                emojiGrid: tL,
                columnCounts: tP,
            } = (0, T.wu)({
                gridWidth: tT,
                fallbackGuildId: e8,
                channel: e4,
                pickerIntention: a,
                emojiSearchResults: tN,
                collapsedSections: tR,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: ny,
                pinnedPacks: e3,
                showOnlyUnicode: ep,
                sortSectionEmojis: tA === tM.h.DEFAULT ? void 0 : tx,
            }),
            { newlyAddedEmojis: tD } = (0, v.A)(e8, a),
            tU = tR.size;
        (0, S.y)({
            intention: a,
            isBurstReaction: e6,
            analyticsObject: tm,
            extraProperties: { sort_order: tA, num_sections_collapsed: tU },
        });
        let tG = l.useCallback(
            (e) => {
                let t = tD.length > 0 ? tD[0].id : null;
                ((0, K.uV)(e8, t),
                    (0, S.A)({
                        intention: a,
                        isBurstReaction: e6,
                        analyticsObject: tm,
                        extraProperties: { ...e, sort_order: tA, num_sections_collapsed: tU },
                    }));
            },
            [tD, e8, a, e6, tm, tA, tU],
        );
        l.useImperativeHandle(eA, () => ({ onPickerOpen: tG }), [tG]);
        let tF = l.useCallback(() => {
                (er(),
                    ed?.(),
                    (0, z.A)({
                        subscriptionTier: na.pe.TIER_2,
                        analyticsLocations: [...tE, y.A.EMOJI_PACKS],
                        analyticsObject: { ...tg, object: e$.ZSU.EMOJI },
                    }));
            }, [tg, tE, er, ed]),
            tK = (0, T.Mq)({
                pickerIntention: a,
                selectedChannel: e4,
                fallbackGuildId: e8,
                closePopout: er,
                onSelectEmoji: ea,
                setUpsellConfigs: (e) => {
                    e?.type === T.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === P.i.PACK ? tF() : ev(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eO
                        ? (0, N.Wf)({
                              emoji: e.emoji,
                              location: { ...tg, object: e$.ZSU.EMOJI },
                              searchQuery: eO,
                              isLocked: null != t,
                              intention: a,
                              messageId: eh,
                          })
                        : (0, N._7)({
                              emoji: e.emoji,
                              location: { ...tg, object: tm ?? e$.ZSU.EMOJI, ...(null != tu && { page: tu }) },
                              pickerIntention: a,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === eR.tm.NEWLY_ADDED_EMOJI && F.A.isNewerThanLastSeen(e8, e.emoji.id),
                              isBurstReaction: e6,
                              messageId: eh,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, N.C5)({ emoji: e.emoji, location: { ...tg, object: e$.ZSU.EMOJI } });
                },
            }),
            tH = l.useCallback(() => {
                (er(), ed?.());
            }, [er, ed]),
            {
                getItemProps: tV,
                getRowProps: t$,
                gridContainerProps: tB,
                handleGridContainerKeyDown: tW,
                isUsingKeyboardNavigation: tz,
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
                    f = (0, d.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(c), [c]),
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
                                        : ((0, N.C5)({ emoji: e.emoji, location: { ...t, object: e$.ZSU.EMOJI } }),
                                          (0, h.V4)(e.emoji)));
                                let l = {
                                    page: null != c ? e$.liQ.GUILD_CHANNEL : e$.liQ.DM_CHANNEL,
                                    section: e$.JJy.EMOJI_PICKER_POPOUT,
                                    object: e$.ZSU.EMOJI,
                                };
                                (m &&
                                    (l = {
                                        page: null != c ? e$.liQ.GUILD_CHANNEL : e$.liQ.DM_CHANNEL,
                                        section: e$.JJy.EMOJI_PICKER_POPOUT,
                                        object: e$.ZSU.EMOJI,
                                    }),
                                    (0, N._7)({
                                        emoji: e.emoji,
                                        location: l,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === eR.tm.NEWLY_ADDED_EMOJI &&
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
                        gridNavigatorId: eR.lq,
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
                analyticsLocation: tg,
                columnCounts: tP,
                onSelectEmoji: ea,
                onSelectPackEmoji: tK,
                emojiGrid: tL,
                emojiList: ek,
                channelGuildId: e8,
                isBurstReaction: tn,
            });
        (((e, t) => {
            let [n, i] = l.useState(null);
            (l.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                l.useEffect(() => {
                    i(J.Om.getState().activeCategoryIndex);
                }, [e]));
        })(ec, ek),
            l.useLayoutEffect(() => {
                ew.current?.focus();
            }, [ec, ew]),
            l.useEffect(() => {
                eU && "" !== eO && eG(!1);
            }, [eU, eO, eG]),
            l.useEffect(() => {
                em || (0, H.Ri)("");
            }, [em]),
            l.useEffect(
                () => (
                    Q.default.track(e$.HAw.OPEN_POPOUT, {
                        type: tf ?? "Emoji Picker",
                        guild_id: e8,
                        location: th,
                        ...(0, x.dI)(e4),
                    }),
                    () => {
                        (nR.cancel(), nO.cancel());
                    }
                ),
                [tf, e8, th, e4],
            ),
            (0, p.Ay)(() => ((0, N.V$)({ intention: a, location: tg }), (eb.current = eO), J.Om.resetStoreState)),
            l.useEffect(() => () => (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = J.Om.getState().inspectedExpressionPosition;
                tL[t]?.[e] == null && 0 !== e && J.Om.setInspectedExpressionPosition(0, 0);
            }, [tL]),
            (0, es.A)(tL[0]?.[0] != null, J.Om.setInitialExpressionPosition),
            l.useEffect(() => {
                if (("" === eb.current && "" !== eO && (0, N.EG)(tg, a), "" !== eO && eb.current !== eO && !tj)) {
                    let e = J.Om.getAnalyticsId();
                    0 === tv
                        ? nR({ location: tg, searchQuery: eO, intention: a, loadId: e })
                        : nO({
                              totalResults: tv,
                              numEmojiLocked: tN?.locked.length ?? 0,
                              location: tg,
                              searchQuery: eO,
                              intention: a,
                              loadId: e,
                          });
                }
                eb.current = eO;
            }, [eO, tg, tv, tN, a, tj]));
        let [tZ, tX] = l.useState(null),
            tq = eo ? eN : tZ,
            tY = eo ? "div" : f.l,
            tQ = l.useId(),
            t0 = null != eI && !eo;
        function t1(e, t) {
            tK(e, { ...t, isBurst: tn });
        }
        eS?.type === T.a2.PREMIUM
            ? ((o = (0, i.jsx)(w.default, {
                  fillsPanel: !0,
                  onUpsellClicked: tH,
                  emojiDescriptor: eS.emojiDescriptor,
                  pickerIntention: a,
                  analyticsLocation: tg,
                  onClose: () => ev(null),
                  channel: e4,
              })),
              null != tq && (o = (0, c.createPortal)(o, tq)))
            : eS?.type === T.a2.ROLE_SUBSCRIPTION &&
              (o = (0, i.jsx)(B.A, { onClose: () => ev(null), guildId: eS.guildId, emojiId: eS.emojiId }));
        let t2 = (0, I.A)((e, t, n) => {
                t1(
                    {
                        type: T.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: ny,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eR.s.PACK,
                        subCategory: eR.tm.NONE,
                    },
                    n,
                );
            }),
            t3 = (0, i.jsx)(e0, {
                channel: e4,
                headerLead: eI,
                headerLeadId: tQ,
                pickerIntention: a,
                emojiListRef: ek,
                onKeyDown: (e) => {
                    tC ? eJ.current?.handleKeyDown(e) : eU || tW?.(e);
                },
                searchBarRef: ew,
                isBurstReaction: e6,
                hasNitro: tt,
                onBurstReactionToggle: function () {
                    (e7(!e6), ew.current?.focus());
                },
                burstToggleRef: e9,
                showAddEmojiButton: eg,
                showOptionsButton: eE,
                showSortOptions: tp,
                closePopout: er,
                defaultSearchPlaceholder: ex,
                isShowingSearchResults: tC,
            }),
            t5 = [];
        L.Ay.hasFavoriteEmojis(e8) || t5.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let t4 = (0, i.jsxs)(l.Fragment, {
                children: [
                    eo ? t3 : null,
                    (0, i.jsxs)("div", {
                        className: eq.uK,
                        ref: eT,
                        children: [
                            ts ? (0, i.jsx)(nb, { panelRef: tr }) : null,
                            (0, i.jsxs)("div", {
                                inert: eU,
                                children: [
                                    (0, i.jsx)(k.A, { channel: e4, closePopout: er }),
                                    (0, i.jsx)(C.Ay, {
                                        contentTypes: t5,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, i.jsx)(O.A, { markAsDismissed: () => n(ej.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, i.jsxs)("div", {
                                className: eq.Iy,
                                id: eR.lq,
                                ...tB,
                                inert: eU,
                                children: [
                                    ts && to?.isConnected === !0
                                        ? (0, c.createPortal)(
                                              (0, i.jsx)("div", {
                                                  className: eq.Uq,
                                                  "aria-hidden": !0,
                                                  children: (0, i.jsx)(nb, { panelRef: tr, className: eq.A5 }),
                                              }),
                                              to,
                                          )
                                        : null,
                                    null != tT
                                        ? (0, i.jsx)(np, {
                                              collapsedSections: tR,
                                              diversitySurrogate: t_,
                                              emojiGrid: tL,
                                              emojiListRef: ek,
                                              emojiSize: ny,
                                              getEmojiItemProps: tV,
                                              getEmojiRowProps: t$,
                                              gridWidth: tT,
                                              isUsingKeyboardNavigation: tz,
                                              onEmojiSelect: t1,
                                              onRemovePack: e2,
                                              onViewEmojiPacks: eL ? eF : void 0,
                                              showEmojiPacksDiscovery: ez,
                                              onDismissEmojiPacksDiscovery: eZ,
                                              setUpsellConfigs: ev,
                                              rowCount: tL.length,
                                              rowCountBySection: tk,
                                              sectionDescriptors: tw,
                                              setCollapsedSections: tO,
                                              channelGuildId: e8,
                                              messageId: eh,
                                              isBurstReaction: tn,
                                              canReorderFavorites: tA === tM.h.DEFAULT,
                                          })
                                        : null,
                                ],
                            }),
                            eU ? null : (0, i.jsx)(tJ, { className: eq.GU }),
                            eU
                                ? (0, i.jsx)("div", {
                                      className: eq.JZ,
                                      ref: eK,
                                      "data-packs-inline": !0,
                                      children: (0, i.jsx)(U.A, {
                                          onSelectEmoji: t2,
                                          listClassName: eq.N,
                                          headerClassName: eq.Uf,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    eU
                        ? null
                        : (0, i.jsx)(e1.Yz, {
                              emojiGrid: tL,
                              className: eq.qV,
                              guildId: e8,
                              pickerIntention: a,
                              channel: e4,
                              burstPreviewMessageId: ti,
                          }),
                    eU ? null : o,
                    a === eX.EmojiIntention.REACTION
                        ? (0, i.jsx)(b.A, { targetElementRef: e9, shouldShow: e6 && !tt, onDismiss: () => e7(!1) })
                        : null,
                ],
            }),
            t8 = (0, i.jsx)(g.A, {
                ...tg,
                children: (0, i.jsxs)(tY, {
                    id: eR.Do,
                    "aria-labelledby": eo ? eR.k1 : t0 ? eY(tQ) : void 0,
                    "aria-describedby": t0 ? eQ(tQ) : void 0,
                    role: eo ? "tabpanel" : void 0,
                    ref: eo ? void 0 : tX,
                    className: r()(eq.iE, { [eq.r6]: eo, [eq.T2]: null != eI, [eq.cB]: ts, [eq.dp]: tl }),
                    children: [
                        ts
                            ? (0, i.jsx)("div", {
                                  ref: tr,
                                  className: eq.TI,
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)("div", { className: eq.Pt }),
                              })
                            : null,
                        ts
                            ? (0, i.jsxs)("div", {
                                  className: eq.Wu,
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsxs)("div", {
                                          className: eq.Zl,
                                          children: [
                                              (0, i.jsx)("div", { className: eq.oS }),
                                              (0, i.jsx)("div", { className: eq.Jt }),
                                          ],
                                      }),
                                      (0, i.jsxs)("div", {
                                          className: eq.WL,
                                          children: [
                                              (0, i.jsx)("div", { className: eq.OJ }),
                                              (0, i.jsx)("div", { className: r()(eq.OJ, eq.GR) }),
                                          ],
                                      }),
                                  ],
                              })
                            : null,
                        eo ? null : t3,
                        (0, i.jsx)("div", {
                            className: eq.Fb,
                            onScroll: n_,
                            onMouseLeave: nj,
                            onMouseMove: nC,
                            children:
                                tC && null != ey
                                    ? (0, i.jsxs)(l.Fragment, {
                                          children: [
                                              eo ? t3 : null,
                                              (0, i.jsx)(en.Ay, {
                                                  ref: eJ,
                                                  channel: e4,
                                                  pickerIntention: a,
                                                  config: ey,
                                                  primaryType: "emoji",
                                                  setUpsellConfigs: ev,
                                                  analyticsLocation: tg,
                                                  closePopout: er,
                                                  isBurstReaction: tn,
                                                  messageId: eh,
                                              }),
                                              o,
                                          ],
                                      })
                                    : t4,
                        }),
                        tC
                            ? null
                            : (0, i.jsx)(eP, {
                                  className: eq.jv,
                                  emojiListRef: ek,
                                  sectionDescriptors: tw,
                                  intention: a,
                                  channel: e4,
                                  fallbackGuildId: e8,
                                  pinnedPacks: e3,
                                  showOnlyUnicode: ep,
                                  onViewEmojiPacks: eL ? eF : void 0,
                                  onLeaveEmojiPacks: eU ? eV : void 0,
                                  isViewingEmojiPacks: eU,
                                  showEmojiPacksDiscovery: ez,
                                  onDismissEmojiPacksDiscovery: eW,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(_.f5, { value: tE, children: t8 });
    });
