(n.d(t, { A: () => nY }), n(321073));
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(732787),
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
    j = n(263775),
    C = n(379848),
    _ = n(822123),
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
    eg = n(531685),
    eh = n(400041),
    eE = n(950979),
    ep = n(360627),
    eI = n(515293),
    eA = n(866665),
    ey = n(939249),
    ex = n(403581),
    eS = n(329921),
    ej = n(713517),
    eC = n(941971),
    e_ = n(49999),
    eN = n(146587),
    ev = n(203494),
    eb = n(468785),
    eR = n(352412);
function eO(e) {
    let { onClick: t, listItemId: n, isSelected: s = !1, showDiscoveryDot: o, onDismissDiscovery: a } = e,
        c = eN.intl.string(ev.default["3D0GLv"]),
        u = (0, ec.rm)(n),
        d = l.useRef(null),
        { isHoveringOrFocusing: m } = (0, ej.A)(d);
    return (0, i.jsxs)(l.Fragment, {
        children: [
            (0, i.jsx)(eA.m, {
                ariaHidden: !0,
                position: "right",
                text: c,
                children: (0, i.jsxs)("div", {
                    className: eR.HE,
                    children: [
                        (0, i.jsxs)(ey.D, {
                            innerRef: d,
                            ...u,
                            "aria-label": o ? `${c}, ${eN.intl.string(eN.t.y2b7CA)}` : c,
                            "aria-current": s ? "true" : void 0,
                            className: r()(eb.Vs, eb._V, { [eb.z]: s }),
                            onClick: function () {
                                (o && a(e_.i.TAKE_ACTION), t());
                            },
                            children: [
                                (0, i.jsx)("div", {
                                    className: eb.G3,
                                    children: (0, i.jsx)(eC.A, { selected: s, hovered: m }),
                                }),
                                (0, i.jsx)(ex.NitroWheelIcon, {
                                    size: "custom",
                                    width: 20,
                                    height: 20,
                                    color: "currentColor",
                                    className: eb.Yl,
                                }),
                            ],
                        }),
                        o ? (0, i.jsx)(eS.N, { className: eR.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: eb.me }),
        ],
    });
}
var eT = n(732139),
    ek = n(698279),
    eL = n(972802);
let eP = "expression-guild-",
    { itemIdForIndex: ew } = (0, ef.J)(eP),
    eM = `${eP}view-emoji-packs`,
    eD = [];
function eU(e) {
    let {
            activeIndex: t,
            categoryIndex: n,
            analyticsContext: s,
            categories: o,
            category: a,
            emojiGuildId: c,
            handleCategorySelect: u,
            isWindowFocused: m,
            useReducedMotion: f,
            isViewingEmojiPacks: h,
        } = e,
        E = (0, ec.rm)(ew(n)),
        p = a.type === eT.s.FAVORITES,
        I = (0, d.yK)([P.Ay], () =>
            p ? P.Ay.getDisambiguatedEmojiContext(c).favoriteEmojisWithoutFetchingLatest : eD,
        ),
        A = (0, eI.S5)(I, g.oF),
        [y, x] = l.useState(!1);
    null == A || y || x(!0);
    let S = !h && t === n,
        j = !f && m,
        C = a.type === eT.s.GUILD ? a.guild : null,
        N = a.type === eT.s.PACK ? a.pack : null,
        v = a.type === eT.s.GUILD || a.type === eT.s.PACK ? null : a.id,
        b = o[n + 1],
        R = o[n - 1],
        O = null != N && null != R && R.type !== eT.s.PACK,
        T = null != N && b?.type !== eT.s.PACK,
        k = null != b && null != C && b.type !== eT.s.GUILD;
    return (0, i.jsxs)(l.Fragment, {
        children: [
            O ? (0, i.jsx)(eE.iQ, {}) : null,
            (0, i.jsxs)(eE.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case eT.s.GUILD:
                            return e.guild.name;
                        case eT.s.PACK:
                            return e.pack.name;
                        case eT.s.UNICODE:
                            return (0, _.Nu)(e.id);
                        default:
                            return e.name;
                    }
                })(a),
                isSelected: S,
                isGlyph: null != v,
                listItemProps: E,
                onClick: (e) => {
                    ((0, ep.t_)(e, {
                        location: s?.location,
                        tab: ek.kx.EMOJI,
                        section: (0, ep.m_)(a.type),
                        categoryIndex: n,
                        numCategories: o.length,
                        guildId: C?.id ?? null,
                    }),
                        u(n));
                },
                children: [
                    null != C
                        ? (0, i.jsx)(eh.A, {
                              guild: C,
                              isSelected: S,
                              shouldAnimate: j,
                              isLocked: a.type === eT.s.GUILD && a.isNitroLocked,
                          })
                        : null,
                    null != N
                        ? (0, i.jsx)(ed.A, {
                              alt: "",
                              animated: !f,
                              shouldAnimate: j,
                              className: eR.ty,
                              emojiId: N.representativeEmojiId,
                          })
                        : null,
                    null != v && null != A
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(eL.iF, eL.gl),
                                  children: (0, i.jsx)(ed.A, {
                                      alt: "",
                                      animated: A.animated && !f,
                                      shouldAnimate: j,
                                      className: eR.ty,
                                      emojiId: A.id,
                                      src: null == A.id ? A.url : void 0,
                                  }),
                              },
                              `favorited-${(0, g.oF)(A)}`,
                          )
                        : null != v
                          ? (0, i.jsx)(em.A, {
                                categoryId: v,
                                className: r()(eE.FB.categoryIcon, { [eL.Rx]: y }),
                                height: 20,
                                width: 20,
                                size: "custom",
                            })
                          : null,
                ],
            }),
            k || T ? (0, i.jsx)(eE.iQ, {}) : null,
        ],
    });
}
let eG = (e) => {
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
        S = l.useCallback(
            (e) => {
                (g?.(), x(e));
            },
            [g, x],
        ),
        j = (0, E.p)(),
        C = a?.guild_id ?? c,
        N = (0, _.ss)(o, a, { guildId: C }),
        v = l.useMemo(() => (0, R.t)(m ? (0, _.CQ)() : N, u), [N, u, m]),
        b = l.useRef(null),
        O = (0, d.bG)([eg.A], () => eg.A.isFocused()),
        k = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        L = l.useMemo(
            () =>
                ea().memoize(
                    (e, t) => {
                        let n = v[t];
                        if (null != n)
                            return (0, i.jsx)(
                                eU,
                                {
                                    activeIndex: y,
                                    analyticsContext: j,
                                    categories: v,
                                    category: n,
                                    categoryIndex: t,
                                    emojiGuildId: C,
                                    handleCategorySelect: S,
                                    isWindowFocused: O,
                                    useReducedMotion: k,
                                    isViewingEmojiPacks: h,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [y, j, v, C, S, O, k, h],
        ),
        P = 65 * (null != f),
        w = l.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, i.jsx)(
                        eO,
                        { listItemId: eM, onClick: f, isSelected: h, showDiscoveryDot: p, onDismissDiscovery: I },
                        "view-emoji-packs",
                    );
                };
        }, [f, h, p, I]),
        M = l.useCallback(
            (e, t) => {
                let n = v[t],
                    i = v[t - 1],
                    l = v[t + 1];
                return n.type === eT.s.PACK
                    ? 52 + 13 * (Number(null != i && i.type !== eT.s.PACK) + Number(l?.type !== eT.s.PACK))
                    : n.type === eT.s.GUILD && null != l && l.type !== eT.s.GUILD
                      ? 65
                      : 52;
            },
            [v],
        ),
        {
            nonUnicodeCategoryCount: D,
            firstUnicodeCategoryOffsetTop: U,
            rowCountBySection: G,
        } = l.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                i = 0;
            v.forEach((l) => {
                l.type === eT.s.GUILD || l.type === eT.s.PACK
                    ? ((t += 1), (n += 1))
                    : l.type === eT.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let l = v.some((e) => e.type === eT.s.PACK) ? (v[0]?.type === eT.s.PACK ? 1 : 2) : 0,
                s = P + 52 * t + 13 + 13 * l;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: s, rowCountBySection: [e, n, i] };
        }, [v, P]),
        F = l.useCallback(() => b.current?.getSectionDescriptors()[2]?.offset.top ?? U, [U]),
        K = l.useCallback(
            (e) => {
                let t = v[e],
                    n = v[e + 1];
                return t?.type === eT.s.GUILD && null != n && n.type !== eT.s.GUILD;
            },
            [v],
        ),
        {
            railClassName: H,
            isShowingShortcut: V,
            updateScrollState: $,
            getScrollOffsetForIndex: B,
        } = (0, eE.gc)({
            categoryListRef: b,
            categoryCount: v.length,
            hasShortcut: D >= 7,
            getShortcutTop: F,
            hasSeparatorAt: K,
        }),
        W = l.useCallback(
            (e) => {
                (g?.(), e(D), b.current?.scrollTo(F()));
            },
            [F, D, g],
        ),
        z = l.useMemo(
            () =>
                function (e, t) {
                    return (0, i.jsx)(l.Fragment, { children: t }, e);
                },
            [],
        );
    return (0, i.jsx)(ef.A, {
        categoryListRef: b,
        expressionsListRef: n,
        className: r()(t, H),
        store: J.Om,
        categories: v,
        listPadding: eE.yq,
        onScroll: $,
        renderCategoryListItem: L,
        renderSection: z,
        rowCount: v.length,
        categoryHeight: M,
        getScrollOffsetForIndex: B,
        rowCountBySection: G,
        navId: "emoji-picker-categories",
        itemIdPrefix: eP,
        renderListHeader: w,
        listHeaderHeight: P,
        children: (e) =>
            V
                ? (0, i.jsx)(eE.V$, { icon: eu.ReactionIcon, label: eN.intl.string(eN.t.dT0ctw), onClick: () => W(e) })
                : null,
    });
};
var eF = n(534514),
    eK = n(834730),
    eJ = n(672594),
    eH = n(728655),
    eV = n(802455),
    e$ = n(683063),
    eB = n(876798),
    eW = n(343032),
    ez = n(865703),
    eX = n(652215),
    eZ = n(54939),
    eq = n(48936);
let eY = (40 * ez.x.NORMAL) / 39;
function eQ(e) {
    let { checked: t, hasNitro: n, onClick: s, buttonRef: o } = e,
        a = n ? [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [u, f] = (0, j.kn)(a),
        [g, h] = l.useState(!1),
        E = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        [p, I] = l.useState(null),
        [y, x] = l.useState(!1),
        S = l.useCallback(() => {
            (o.current?.classList.remove(eq.M5), I(null), x(!1));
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
    let _ = l.useRef(void 0);
    (l.useEffect(() => () => clearTimeout(_.current), []),
        l.useEffect(() => {
            u === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP &&
                (f(e_.i.DISMISS), (_.current = setTimeout(() => h(!0), 200)));
        }, [u, f]));
    let N = g ? eN.intl.string(eN.t["Osi/uy"]) : t && n ? eN.intl.string(eN.t["5cRA/b"]) : eN.intl.string(eN.t.buV4av);
    return (0, i.jsx)(e$.u, {
        position: "top",
        title: g ? eN.intl.string(eN.t.ORK94p) : void 0,
        body: N,
        asset: (0, i.jsx)(ex.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: g,
        ariaHidden: !0,
        children: (0, i.jsxs)("div", {
            ref: o,
            className: r()(eq.iv, eZ.FW, { [eq.M5]: null != p && y }),
            children: [
                null != p
                    ? (0, c.createPortal)(
                          (0, i.jsx)("div", {
                              ref: C,
                              className: eq.Nk,
                              style: { left: p.center.x, top: p.center.y },
                              "aria-hidden": !0,
                              children: (0, i.jsx)(
                                  ez.A,
                                  { className: "", effect: p.effect, emojiSize: eY, onComplete: S },
                                  p.effect.animationId,
                              ),
                          }),
                          document.body,
                      )
                    : null,
                (0, i.jsx)(eB.k, {
                    icon: eW.SuperReactionIcon,
                    variant: "icon-only",
                    size: "sm",
                    pressed: t,
                    "aria-label": eN.intl.string(eN.t.buV4av),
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
                            h(!1));
                    },
                }),
            ],
        }),
    });
}
var e0 = n(307731),
    e1 = n(876468);
function e2(e) {
    return `${e}-title`;
}
function e3(e) {
    return `${e}-subtitle`;
}
let e5 = function (e) {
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
            showAddEmojiButton: g = !0,
            showOptionsButton: h = !0,
            showSortOptions: E,
            closePopout: p,
            defaultSearchPlaceholder: I,
            isShowingSearchResults: A = !1,
        } = e,
        y = (0, el.vm)(),
        x = !0 === h,
        S = s !== e0.EmojiIntention.NO_CUSTOM_EMOJI && !0 === g,
        j = s === e0.EmojiIntention.REACTION && A;
    return (0, i.jsxs)("div", {
        className: e1.wx,
        children: [
            null != n
                ? (0, i.jsxs)("div", {
                      className: e1.ev,
                      children: [
                          (0, i.jsx)(eF.D, { id: e2(l), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, i.jsx)(eK.E, {
                              id: e3(l),
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: n.subtitle,
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: e1.U1,
                children: [
                    (0, i.jsx)(eJ.A, {
                        emojiListRef: o,
                        gridNavigatorId: eT.lq,
                        onKeyDown: a,
                        ref: c,
                        autoFocus: !0,
                        defaultSearchPlaceholder: I ?? (0, _.wT)(s, u),
                        activeDescendant: A ? y : void 0,
                    }),
                    s === e0.EmojiIntention.REACTION
                        ? (0, i.jsx)(eQ, { checked: u, hasNitro: d, onClick: m, buttonRef: f })
                        : null,
                    x || S
                        ? (0, i.jsx)("div", {
                              className: r()(e1.y4, { [e1.u9]: j }),
                              inert: j,
                              children: (0, i.jsxs)("div", {
                                  className: e1.Af,
                                  children: [
                                      x ? (0, i.jsx)(eH.A, { options: { type: "emoji", showSortOptions: E } }) : null,
                                      S ? (0, i.jsx)(eV.A, { channel: t, closePopout: p }) : null,
                                  ],
                              }),
                          })
                        : null,
                ],
            }),
        ],
    });
};
var e4 = n(8517),
    e8 = n(607399),
    e6 = n(393001),
    e7 = n(123292),
    e9 = n(646514),
    te = n(765178),
    tt = n(331322),
    tn = n(537652),
    ti = n(962125),
    tl = n(856459),
    ts = n(240864),
    tr = n(526292),
    to = n(89366),
    ta = n(694080),
    tc = n(82498),
    tu = n(202639),
    td = n(414872),
    tm = n(521440),
    tf = n(690521),
    tg = n(927578),
    th = n(240248),
    tE = n(814174),
    tp = n(546117),
    tI = n(37925),
    tA = n(182694),
    ty = n(914374),
    tx = n(612324),
    tS = n(462887),
    tj = n(559106),
    tC = n(304072),
    t_ = n(736653),
    tN = n(189551),
    tv = n(594061),
    tb = n(771104),
    tR = n(425763),
    tO = n(442433),
    tT = n(7584),
    tk = n(147421),
    tL = n(71393),
    tP = n(723702),
    tw = n(109365),
    tM = n(414603),
    tD = n(196765),
    tU = n(683071),
    tG = n(817281),
    tF = n(627167),
    tK = n(877158),
    tJ = n(429107);
let tH = (0, tD.v)(() => ({ notice: null }));
function tV() {
    tH.setState({ notice: null });
}
function t$() {
    (tG.Ay.updatedUnsyncedSettings({ emojiPickerSortOrder: tF.h.DEFAULT }), tV());
}
function tB(e) {
    let { className: t } = e,
        n = tH((e) => e.notice),
        [s, o] = l.useState(n);
    (null != n && n !== s && o(n),
        l.useEffect(() => {
            if (null == n) return;
            let e = setTimeout(tV, 5e3);
            return () => clearTimeout(e);
        }, [n]),
        l.useEffect(() => tV, []));
    let a = null == n,
        c = s?.reason ?? "outside-favorites";
    return (0, i.jsx)("div", {
        className: r()(tJ.l, t, { [tJ.t]: a }),
        "aria-hidden": a,
        children: (0, i.jsx)(tU.w, {
            type: "info",
            role: "status",
            hidden: a,
            message: eN.intl.string("sort" === c ? tK.default.zkXn2B : tK.default.jRSNUe),
            action: "sort" === c ? { text: eN.intl.string(tK.default["4w8hVb"]), onClick: t$ } : void 0,
            onDismiss: tV,
        }),
    });
}
var tW = n(126600),
    tz = n(840508),
    tX = n(204581),
    tZ = n(352944);
let tq = "EXPRESSION_PICKER_FAVORITE_EMOJI",
    tY = "data-expression-reorder-row",
    tQ = "--custom-emoji-reorder-column-pitch",
    t0 = "--custom-emoji-reorder-row-pitch",
    t1 = `var(${tQ}, 100%)`,
    t2 = `var(${t0}, 100%)`,
    t3 = (0, tD.v)(() => ({ drag: null }));
function t5() {
    null != t3.getState().drag && t3.setState({ drag: null });
}
function t4(e, t) {
    let { drag: n } = t3.getState(),
        i = Math.max(0, Math.min(e, t - 1));
    null != n && n.toIndex !== i && t3.setState({ drag: { ...n, toIndex: i } });
}
function t8(e) {
    let t = e.closest(`[${tA.uQ}]`);
    return Array.from(t?.querySelectorAll(`[${tY}]`) ?? []);
}
function t6(e, t) {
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
    let { emojis: n, reorderableCount: i } = t,
        { drag: l } = t3.getState(),
        s = n[l?.toIndex ?? -1];
    null != l &&
        null != s &&
        (l.fromIndex !== l.toIndex &&
            x.Ay.trackWithMetadata(eX.HAw.EXPRESSION_FAVORITES_REORDERED, {
                expression_type: "emoji",
                from_index: l.fromIndex,
                to_index: l.toIndex,
                num_favorites: i,
                input_method: (0, tR.ny)() ? "keyboard" : "pointer",
            }),
        (0, g.Sx)(e.emoji, s));
}
var t9 = n(814750),
    ne = n(510366),
    nt = n(310774);
function nn(e) {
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
            isCarried: g = !1,
            size: h,
            surrogateCodePoint: E,
            allowAnimatedEmoji: p,
            inNitroLockedSection: I,
            ref: A,
            ...y
        } = e,
        x = (0, d.bG)([tL.A], () => (t.type === w.i.GUILD ? tL.A.getGuild(t.guildId) : void 0), [t]),
        S = (0, tf.N)(t);
    x?.name != null && (S = eN.intl.formatToPlainString(eN.t["nXv4/B"], { names: S, guildName: x.name }));
    let j = n ? eN.intl.formatToPlainString(eN.t["9FI9Z0"], { names: S }) : S,
        C = a ? `${j}, ${eN.intl.string(tK.default.q1D42l)}` : j,
        _ = a && !I;
    return (0, i.jsx)(tj.vN, {
        children: (0, i.jsxs)("button", {
            ...y,
            className: r()(nt._X, ne._, {
                [nt.lG]: l,
                [nt.Lh]: s,
                [nt.Bx]: o,
                [nt.XC]: f,
                [nt.O2]: g,
                [nt.lT]: m,
                [t9.O]: _,
                [nt.TV]: c,
            }),
            "data-dnd-name": u ? S : void 0,
            "data-type": V.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: A,
            children: [
                (0, i.jsx)(tM.A, { "aria-label": C, emoji: t, size: h, surrogateCodePoint: E, allowAnimatedEmoji: p }),
                _ ? (0, i.jsx)(tw.A, {}) : null,
            ],
        }),
    });
}
function ni(e) {
    let { ref: t, cellIndex: n, reorderRow: s, isDragging: r, ...o } = e,
        a = (function (e, t, n) {
            let { emojis: i, reorderableCount: s } = n,
                r = l.useRef(null),
                [, o, a] = (0, tW.i)(
                    () => ({
                        type: tq,
                        item: () => {
                            let n = r.current?.closest(`[${tY}]`);
                            if (null != n) {
                                let e = t8(n);
                                !(function (e, t, n) {
                                    let i = t.closest(`[${tA.uQ}]`);
                                    if (null == i) return;
                                    let l = e.indexOf(t),
                                        s = e[l + 1] ?? e[l - 1],
                                        r = null == s ? t.offsetHeight : Math.abs(s.offsetTop - t.offsetTop);
                                    (i.style.setProperty(tQ, `${n}px`), i.style.setProperty(t0, `${r}px`));
                                })(e, n, t6(e, n).pitch);
                            }
                            return (t3.setState({ drag: { emoji: e, fromIndex: t, toIndex: t } }), { emoji: e });
                        },
                        end: t5,
                    }),
                    [e, t],
                );
            l.useEffect(() => {
                a((0, tZ.n)());
            }, [a]);
            let [, c] = (0, tz.H)(
                () => ({
                    accept: tq,
                    canDrop: (t) => (0, tR.ny)() && t.emoji !== e,
                    hover: () => {
                        let { drag: e } = t3.getState();
                        null != e && (0, tR.ny)() && t4(t > e.fromIndex ? t - 1 : t, s);
                    },
                    drop: (e) => t7(e, { emojis: i, reorderableCount: s }),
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
        c = (0, tR.VU)(),
        u = (0, tx.A)(a, t ?? null);
    return (0, i.jsx)(nn, { ...o, ref: u, isReorderable: !0, isDragging: r, isCarried: !0 === r && !c });
}
function nl(e) {
    let { reason: t, ...n } = e,
        [s, r] = l.useState(!1);
    return (
        l.useEffect(() => {
            if (!s) return;
            let e = setTimeout(() => r(!1), 400);
            return () => clearTimeout(e);
        }, [s]),
        (0, i.jsx)(nn, {
            ...n,
            isShaking: s,
            draggable: !0,
            onDragStart: (e) => {
                (e.preventDefault(),
                    r(!0),
                    x.Ay.trackWithMetadata(eX.HAw.EXPRESSION_FAVORITES_REORDER_BLOCKED, {
                        expression_type: "emoji",
                        reason: "sort" === t ? "sort_order" : "outside_favorites",
                        sort_order: X.Ay.emojiPickerSortOrder,
                    }),
                    tH.setState({ notice: { reason: t, shownAt: Date.now() } }));
            },
        })
    );
}
function ns(e) {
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
            setPulseItemKey: j,
            messageId: C,
            isBurstReaction: _,
            rowPosition: N,
            inNitroLockedSection: v,
            canReorderFavorites: b,
            reorderRow: R,
        } = e,
        [O, T] = l.useState(""),
        k = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion),
        L = (0, d.bG)([P.Ay], () => P.Ay.getDisambiguatedEmojiContext(c), [c]),
        M = l.useRef(null),
        { emoji: D, size: U, isDisabled: G, columnIndex: F, category: K } = t,
        J = K === eT.s.FAVORITES,
        H = b && J && !G && null != R,
        V = H || G ? null : J ? "sort" : "outside-favorites",
        $ = null == R ? -1 : R.firstCellIndex + F,
        B = (function (e, t) {
            let n = t3((n) => {
                    var i, l;
                    return null == n.drag || t <= 0
                        ? null
                        : ((i = n.drag.fromIndex),
                          (l = n.drag.toIndex),
                          e === i ? l : i < l ? (e > i && e <= l ? e - 1 : e) : e >= l && e < i ? e + 1 : e);
                }),
                i = t3((t) => null != t.drag && t.drag.fromIndex === e),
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
                    let e = { transform: `translate(calc(${t1} * ${o}), calc(${t2} * ${a}))` };
                    return null == d
                        ? e
                        : {
                              ...e,
                              "--custom-emoji-reorder-wrap-from-x": `calc(${t1} * ${d.fromColumn})`,
                              "--custom-emoji-reorder-wrap-from-y": `calc(${t2} * ${d.fromRow})`,
                              "--custom-emoji-reorder-wrap-to-x": `calc(${t1} * ${o})`,
                              "--custom-emoji-reorder-wrap-to-y": `calc(${t2} * ${a})`,
                              "--custom-emoji-reorder-wrap-exit-x": `calc(${t1} * ${0.5 * d.exit})`,
                          };
                }, [o, a, d]);
            return { isDragging: i, isShifting: s, wrapRunId: d?.runId ?? null, style: m };
        })($, R?.columnCount ?? 0),
        z = t3((e) => null != e.drag),
        X = r()({
            [nt.D1]: B.isShifting,
            [nt.Z]: null != B.wrapRunId && B.wrapRunId % 2 == 1,
            [nt.ub]: null != B.wrapRunId && B.wrapRunId % 2 == 0,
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
                if (null != M.current && null != N && null != C && !e.shiftKey && null != D.name && _ && !k && S) {
                    let e = null == D.id ? tT.Ay.convertNameToSurrogate(D.name) : D.name,
                        t = M.current.getBoundingClientRect();
                    ((t.x = N.x + (F + 1) * U), T(`${F}:${a}`), (0, tk.h)(C, e, D.id, t));
                }
                !(function (e) {
                    if ((e.stopPropagation(), f.current || g.current)) return;
                    let n = e.altKey;
                    (n && !P.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(D) && j(s),
                        (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP),
                        m(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                })(e);
            },
            onContextMenu: function (e) {
                (0, tO.L3)(e, async () => {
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
                ? null != V
                    ? (0, i.jsx)(nl, { ...et, reason: V })
                    : H && null != R
                      ? (0, i.jsx)(ni, { ...et, cellIndex: $, reorderRow: R, isDragging: B.isDragging })
                      : (0, i.jsx)(nn, { ...et })
                : null;
    return (0, l.createElement)(
        "li",
        { ...ee, key: s, ref: M, className: "" === X ? void 0 : X, style: B.style },
        h
            ? (0, i.jsx)(eA.m, {
                  text: eN.intl.formatToPlainString(eN.t.glqNsf, { key: (0, tP.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  shouldShow: !z,
                  children: en,
              })
            : en,
    );
}
let nr = { emojis: [], reorderableCount: 0 },
    no = (e) => {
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
                reorderRow: j,
                handleScrollUpOnSectionCollapse: C,
            } = e,
            _ = n(619508),
            N = n(404828),
            v = n(600003),
            b = n(318121),
            R = n(443336),
            O = n(258901),
            k = n(135974),
            L = n(8013),
            P = (0, t_.Ay)(),
            M = J.Om.getState(),
            [D, U] = l.useState(M.inspectedExpressionPosition),
            [G, K] = (0, tC.A)(null, 300),
            H = l.useRef(null),
            V = (function (e) {
                let { emojis: t, reorderableCount: n } = e,
                    i = l.useRef(null),
                    [, s] = (0, tz.H)(
                        () => ({
                            accept: tq,
                            canDrop: () => !(0, tR.ny)(),
                            hover: (e, t) => {
                                let l = t.getClientOffset(),
                                    s = i.current;
                                null != l &&
                                    null != s &&
                                    t4(
                                        (function (e, t, n) {
                                            let i = t8(e),
                                                l = (function (e, t, n) {
                                                    for (let t of e) {
                                                        let { top: e, bottom: i } = t.getBoundingClientRect();
                                                        if (n >= e && n < i) return t;
                                                    }
                                                    return t;
                                                })(i, e, n),
                                                s = Number(l.getAttribute(tY)),
                                                { left: r } = l.getBoundingClientRect(),
                                                { start: o, cellWidth: a, pitch: c } = t6(i, l);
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
                            drop: (e) => t7(e, { emojis: t, reorderableCount: n }),
                        }),
                        [t, n],
                    );
                return l.useCallback(
                    (e) => {
                        ((i.current = e), s(e));
                    },
                    [s],
                );
            })(j ?? nr),
            $ = (0, tx.A)(H, null == j ? null : V);
        (l.useEffect(
            () =>
                J.Om.subscribe(
                    (e) => e.inspectedExpressionPosition,
                    (e) => U(e),
                ),
            [],
        ),
            l.useEffect(() => {
                tv.bW.loadIfNecessary();
            }, []));
        let B = s === eT.as.LARGE,
            W = s === eT.as.MEDIUM;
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
                                ? (0, tS.M)(P)
                                    ? O
                                    : L
                                : (0, tS.M)(P)
                                  ? _
                                  : N
                            : c
                              ? (0, tS.M)(P)
                                  ? R
                                  : k
                              : (0, tS.M)(P)
                                ? v
                                : b,
                        h = eN.intl.string(e.sectionCollapsedToThreeRows ? eN.t.NZI2Zk : eN.t["/K2RDH"]);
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
                        function j() {
                            m.current || f.current || a(e);
                        }
                        return (0, l.createElement)(
                            "li",
                            { ...x, key: t },
                            (0, i.jsx)(tj.vN, {
                                children: (0, i.jsx)("button", {
                                    "aria-label": d,
                                    ref: I,
                                    className: r()(nt._X, {
                                        [nt.lG]: B,
                                        [nt.Lh]: W,
                                        [nt.Bx]: S && !h,
                                        [nt.TV]: G === t,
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
                                    (0, tN.G)(e.guildId),
                                    e.sectionCollapsedToThreeRows || C(),
                                    Q.default.track(eX.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                        collapsed: e.sectionCollapsedToThreeRows,
                                        guild_id: e.guildId,
                                    })));
                        },
                        icon: (0, i.jsx)("img", { className: nt.Kk, src: d, alt: "" }),
                        ariaLabel: h,
                        shouldShowRoundHighlight: !0,
                    });
                }
                case T.bm.EMOJI: {
                    let { columnIndex: n, visibleRowIndex: l } = e,
                        s = z(l, n);
                    return (0, i.jsx)(
                        ns,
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
                            reorderRow: j,
                        },
                        t,
                    );
                }
            }
        }
        function Z(e) {
            return (0, i.jsx)("ul", {
                ...d(g),
                [tY]: j?.firstCellIndex,
                className: r()(nt.ND, { [nt.HO]: B, [nt.X$]: W }),
                ref: $,
                children: e.map(X),
            });
        }
        if (I !== eT.s.TOP_GUILD_EMOJI) return Z(t);
        let q = t.filter(
                (e) =>
                    e.subCategory === eT.tm.TOP_GUILD_EMOJI ||
                    (e.subCategory === eT.tm.NEWLY_ADDED_EMOJI &&
                        e.emoji.type === w.i.GUILD &&
                        !F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
            ),
            Y = t.filter(
                (e) =>
                    e.subCategory === eT.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === w.i.GUILD &&
                    F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
            );
        return 0 === Y.length
            ? Z(t)
            : (0, i.jsxs)("div", {
                  className: nt.Ng,
                  children: [
                      (0, i.jsx)("div", { className: r()(nt.V6, { [nt.$3]: 0 === q.length }), children: Z(q) }),
                      (0, i.jsxs)("div", {
                          className: nt.bc,
                          children: [
                              (0, i.jsx)("div", {
                                  className: r()(nt.eE, { [nt.eM]: 1 === Y.length, [nt.Wk]: q.length > 0 }),
                                  children: Z(Y),
                              }),
                              (0, i.jsxs)("div", {
                                  className: r()(nt.lD, { [nt.EI]: B, [nt.qU]: W, [nt.Wk]: q.length > 0 }),
                                  children: [
                                      (0, i.jsx)(tb.A, { foreground: nt.rI }),
                                      (0, i.jsx)(eK.E, {
                                          variant: "body-xs/semibold",
                                          color: "text-overlay-light",
                                          children: eN.intl.string(eN.t.y2b7CA),
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  ],
              });
    };
var na = n(750506),
    nc = n(815807),
    nu = n(268463);
function nd() {
    let e,
        t,
        n,
        s,
        r,
        {
            emoji: o,
            getPointer: a,
            settlePointerOutside: c,
        } = ((e = (0, tR.VU)()),
        (t = t3((e) => e.drag?.emoji ?? null)),
        (n = (0, tX.u)().getMonitor()),
        (s = l.useCallback(() => n.getClientOffset(), [n])),
        (r = l.useCallback(() => {
            let { drag: e } = t3.getState();
            null != e &&
                e.toIndex !== e.fromIndex &&
                0 === n.getTargetIds().length &&
                t3.setState({ drag: { ...e, toIndex: e.fromIndex } });
        }, [n])),
        l.useEffect(() => t5, []),
        { emoji: e ? null : t, getPointer: s, settlePointerOutside: r }),
        u = (0, d.bG)([A.Ay], () => A.Ay.useReducedMotion, []),
        m = l.useRef(null),
        f = l.useMemo(() => {
            if (null == o) return null;
            let { id: e, name: t, animated: n } = (0, nc.jq)(o);
            return (0, tf.Ez)({ id: e, name: t, animated: n }, 96);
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
        : (0, i.jsx)(na.Ay, {
              children: (0, i.jsx)("div", {
                  ref: m,
                  className: nu.q,
                  style: { opacity: 0 },
                  "aria-hidden": !0,
                  children: (0, i.jsx)("img", { className: nu.Z, src: f, alt: "" }),
              }),
          });
}
var nm = n(682901),
    nf = n(650583),
    ng = n(524177),
    nh = n(703305),
    nE = n(315584);
let np = 0;
function nI() {
    0 !== np && (window.cancelAnimationFrame(np), (np = 0));
}
let nA = tl.D + (0, th.xI)(e9.A.space.PX_10),
    ny = nA + 8,
    nx = l.memo(function (e) {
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
                collapsedSections: j,
                setCollapsedSections: C,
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
        G && (F = U ? ny : nA);
        let K = l.useCallback(
                (e) => {
                    (c.current?.scrollTo(0), p(e));
                },
                [c, p],
            ),
            B = l.useCallback(
                () =>
                    G && null != g
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(nE.cn, { [nE.tY]: U }),
                                  onKeyDown: (e) => {
                                      e.key !== nf.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(tl.A, { onViewEmojiPacks: g, onDismiss: K }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [G, U, g, K],
            ),
            z = l.useRef(!1),
            X = J.Om.useStore((e) => e.activeCategoryIndex),
            q = Z.Sf.useSetting(),
            et = (0, d.bG)([Y.default], () => Y.default.getCurrentUser()),
            en = (0, ee.ki)(et),
            { location: ei } = (0, E.p)(),
            { analyticsLocations: el } = (0, S.Ay)(),
            [es, er] = l.useState(!1),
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
                        canReorderFavorites: j,
                        emojiListRef: C,
                        hasListHeader: N,
                    } = e,
                    v = (0, E.p)(),
                    b = l.useMemo(() => ("" !== n ? e6.A.convert.toCodePoint(n) : ""), [n]),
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
                    } = (0, tA.Ay)({ listRef: C, collapsedSections: t, setCollapsedSections: f }),
                    M = l.useCallback(
                        (e, t) => {
                            let n = m.findIndex((t) => t.sectionId === e),
                                i = m[n],
                                l = k(e, n);
                            null != i &&
                                (0, ep.sj)({
                                    location: v.location,
                                    tab: ek.kx.EMOJI,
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
                            i = e.type === T.bm.EMOJI ? (0, tf.N)(e.emoji) : e.name;
                        (nI(),
                            (np = window.requestAnimationFrame(() => {
                                (J.Om.setInspectedExpressionPosition(t, n, V.t.MOUSE_EVENT),
                                    J.Om.setSearchPlaceholder(i),
                                    (np = 0));
                            })));
                    }, []),
                    U = (0, d.bG)([W.HP], () => W.HP.hasHotspot(W._2.FAVORITE_EMOJI_TOOLTIP), []),
                    G = l.useMemo(() => {
                        if (!j) return null;
                        let e = (e) => e[0]?.type === T.bm.EMOJI && e[0].category === eT.s.FAVORITES,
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
                            ea().memoize((e, t) => {
                                let n = s[e],
                                    l = m[t.sectionIndex],
                                    r =
                                        null != G && l.sectionId === eT.s.FAVORITES
                                            ? {
                                                  firstCellIndex: (e - G.firstRowIndex) * G.columnCount,
                                                  columnCount: G.columnCount,
                                                  emojis: G.emojis,
                                                  reorderableCount: G.reorderableCount,
                                              }
                                            : null;
                                return (0, i.jsx)(
                                    no,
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
                                        category: l.sectionId,
                                        messageId: x,
                                        isBurstReaction: S,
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
                        [s, m, o, b, D, a, g, h, p, I, A, U, y, x, S, j, G, C],
                    );
                l.useEffect(() => () => F.cache?.clear?.(), [F]);
                let K = l.useMemo(
                        () =>
                            ea().memoize((e) => {
                                let t = m[e];
                                if (null == t) return;
                                let { guild: n, pack: l, categoryId: s, type: o, sectionId: a } = t;
                                if (o === eT.s.SEARCH_RESULTS) return;
                                let u = (function (e) {
                                        let { type: t, guild: n, categoryId: l } = e;
                                        return t === eT.s.PACK
                                            ? (0, i.jsx)(ex.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === eT.s.GUILD
                                              ? null == n
                                                  ? null
                                                  : (0, i.jsx)(eh.A, {
                                                        guild: n,
                                                        size: 16,
                                                        shouldAnimate: !1,
                                                        className: ng.I4,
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
                                null != s && (d = (0, _.Nu)(s, n?.name));
                                let f = L(a),
                                    g = w(a),
                                    h =
                                        g.isVisible && null != t.previewEmojis
                                            ? (0, i.jsx)(ty.A, {
                                                  emojis: t.previewEmojis,
                                                  totalCount: t.count,
                                                  className: g.className,
                                              })
                                            : null,
                                    E =
                                        o === eT.s.PACK
                                            ? (0, i.jsx)(e7.Q, {
                                                  text: eN.intl.string(ev.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eN.intl.string(ev.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== nf.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    tp.Ay,
                                    {
                                        className: r()(ng.ln, nh.bV),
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
                    H = (0, tr.k0)(),
                    $ = l.useCallback(
                        (e, n) => {
                            let l = m[e],
                                s = O(e),
                                o = R(e),
                                a = 0 === e ? l.isNitroLocked : O(e - 1),
                                c = l.type === eT.s.PACK && 0 === l.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    [tA.uQ]: e,
                                    className: r()(nE.Wy, ng.uW, P(l.sectionId), {
                                        [nE.YD]: e === m.length - 1,
                                        [nE.jl]: t.has(l.sectionId) || c,
                                        [nh.ES]: l.isNitroLocked,
                                        [nh.yW]: a,
                                        [nh.Mk]: o,
                                        [nE.T5]: s || o,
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
                                ? H
                                    ? (0, i.jsx)(
                                          "div",
                                          { [tA.zZ]: !0, children: (0, i.jsx)(td.a, {}) },
                                          "nitro-start-divider",
                                      )
                                    : (0, i.jsx)(tI.p, {}, "nitro-start-divider")
                                : R(e)
                                  ? (0, i.jsx)(tI.v, {}, "nitro-end-divider")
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
                    sectionHeaderHeight: l.useCallback((e) => 40 * (m[e].type !== eT.s.SEARCH_RESULTS), [m]),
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
            (t = l.useCallback(() => {
                let e = c.current?.getScrollerNode();
                if (null == e) return;
                let t = e.querySelectorAll(`.${CSS.escape(nh.ES)}`),
                    n = e.querySelector(`.${CSS.escape(nh.yW)}`);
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
                            setShowUpsell: er,
                        }));
                },
                [eI, c, A, D, er],
            ),
            ey = A.length > 0;
        (l.useEffect(() => {
            es &&
                (Q.default.track(eX.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: nm.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: ei,
                    location_stack: el,
                }),
                (0, ta.sq)(eX.U7l.PREMIUM_UPSELL_VIEWED, el, () => (0, tc.uq)(nm.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [ei, el, es]),
            l.useEffect(() => {
                "" !== D && er(!1);
            }, [D]));
        let eS = l.useRef(null);
        l.useEffect(
            () => (
                clearTimeout(eS.current),
                (eS.current = setTimeout(() => {
                    (ey
                        ? te.O.announce(eN.intl.string(eN.t.uZ4F2O), "polite")
                        : te.O.announce(eN.intl.string(eN.t.IxxiKF), "assertive"),
                        (eS.current = null));
                }, 200)),
                () => {
                    clearTimeout(eS.current);
                }
            ),
            [ey, D],
        );
        let ej = (0, i.jsx)(eK.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eN.intl.string(eN.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: nE.AD,
            children: [
                ey
                    ? (0, i.jsx)(ti.A, {
                          role: "none presentation",
                          className: nE.p_,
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
                      ? (0, i.jsxs)(tt.B, {
                            className: nE.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [B(), (0, i.jsx)(tn.A, { message: ej, className: nE.XE })],
                        })
                      : (0, i.jsx)(tn.A, { message: ej, className: nE.BZ }),
                P ? (0, i.jsx)(nd, {}) : null,
                en || e8.Fr
                    ? null
                    : (0, i.jsx)(tE.A, {
                          children: (0, i.jsx)(tu.d, {
                              className: nh.Kv,
                              showUpsell: es,
                              text:
                                  ((n = (0, tg.Dd)(nm.PremiumTypes.TIER_2)),
                                  eN.intl.format(eN.t.gMVjeS, {
                                      nitroTierName: n,
                                      onClick: () => {
                                          I({ type: T.a2.PREMIUM, emojiDescriptor: void 0 });
                                      },
                                  })),
                              button: ((s = (0, to.qD)()), (0, tg.LE)(s, nm.pe.TIER_2) ?? eN.intl.string(eN.t.BmJkbd)),
                              buttonAnalyticsObject: { section: eX.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                              leadingAction: (0, i.jsx)(tm.l, {
                                  size: "sm",
                                  className: nh.ij,
                                  location: y.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                              }),
                          }),
                      }),
            ],
        });
    }),
    nS = ea().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: l, setShowUpsell: s } = e;
            s(
                (0, ts.s)({ listRef: t, searchQuery: l, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var nj = n(580055);
n(667532);
var nC = n(158390),
    n_ = n(354430),
    nN = n(498642);
let nv = new Map(),
    nb = [],
    nR = new Set(),
    nO = new Map(),
    nT = new Map(),
    nk = new Map(),
    nL = !1,
    nP = 0;
function nw(e) {
    return (nT.get(e) ?? 0) > 0;
}
function nM() {
    for (let [e, t] of nk) {
        if (!0 === n_.A.getIsFetching(e)) continue;
        nk.delete(e);
        let n = n_.A.getTopEmojiIdsByGuildId(e);
        null != n && n !== t ? nR.add(e) : nw(e) && nD([e]);
    }
}
function nD(e) {
    let t = [];
    for (let n of e)
        if (!nR.has(n)) {
            if (!0 === n_.A.getIsFetching(n)) {
                (nk.set(n, n_.A.getTopEmojiIdsByGuildId(n)), nL || ((nL = !0), n_.A.addChangeListener(nM)));
                continue;
            }
            (nR.add(n), null == n_.A.getTopEmojiIdsByGuildId(n) ? t.push(n) : nb.push(n));
        }
    (nb.unshift(...t),
        (function e() {
            for (; nP < 4 && nb.length > 0;) {
                let t = nb.shift();
                if (null == t) return;
                (nP++,
                    (async function (t) {
                        try {
                            let e = await (0, K.l2)(t),
                                n = nO.get(t);
                            e
                                ? n?.succeed()
                                : (null == n && ((n = new nC.A(5e3, 3e5)), nO.set(t, n)),
                                  n.fail(() => {
                                      (nR.delete(t), nw(t) && nD([t]));
                                  }));
                        } finally {
                            (nP--, e());
                        }
                    })(t));
            }
        })());
}
let nU = eT.as.MEDIUM,
    nG = new Set([eT.s.GUILD, eT.s.PACK, eT.s.UNICODE, eT.s.FAVORITES, eT.s.RECENT]);
function nF(e) {
    return e.stopPropagation();
}
function nK() {
    (nI(), (0, ei.Uf)(J.Om));
}
function nJ(e) {
    (0, ei.J2)(e) && nK();
}
function nH(e, t) {
    J.Om.setInspectedExpressionPosition(e, t, V.t.GRID_NAVIGATOR_EVENT);
}
let nV = [
        { name: "--custom-burst-pulse-travel", syntax: "<angle>", inherits: !0, initialValue: "0deg" },
        { name: "--custom-burst-pulse-spread", syntax: "<angle>", inherits: !0, initialValue: "16deg" },
        { name: "--custom-burst-pulse-depth", syntax: "<length>", inherits: !0, initialValue: "16px" },
        { name: "--custom-burst-pulse-color", syntax: "<color>", inherits: !0, initialValue: "#b88cf5" },
    ],
    n$ = !1;
function nB(e) {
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
            className: r()(e1.TI, n),
            style: o ?? void 0,
            "aria-hidden": !0,
            children: (0, i.jsx)("div", { className: e1.Pt }),
        })
    );
}
let nW = a()(_.bo, 200),
    nz = a()(_.Wi, 200),
    nX = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nZ = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nq = [],
    nY = l.memo(function (e) {
        let t,
            n,
            s,
            o,
            a,
            ei,
            {
                pickerIntention: eo,
                channel: ea,
                closePopout: ec,
                hasTabWrapper: eu = !1,
                onSelectEmoji: ed,
                containerWidth: em,
                guildId: ef,
                onNavigateAway: eg,
                persistSearch: eh,
                analyticsOverride: eE = nX,
                messageId: ep,
                showAddEmojiButton: eI,
                showOptionsButton: eA,
                showOnlyUnicode: ey = !1,
                headerLead: ex,
                ref: eS,
                searchConfig: ej,
                defaultSearchPlaceholder: eC,
                isViewingEmojiPacks: eN,
                onViewEmojiPacksChange: ev,
                upsellContainer: eb,
            } = e,
            [eR, eO] = l.useState(null),
            ek = l.useRef(""),
            eL = (0, H.RQ)((e) => e.searchQuery),
            eP = l.useRef(null),
            ew = l.useRef(null),
            eM = l.useRef(null),
            eD = (0, M.H)("emoji_picker") && !ey && (0, R.z)(eo);
        l.useEffect(() => {
            eD && (0, D.Fp)();
        }, [eD]);
        let [eU, eF] = l.useState(!1),
            eK = eD && (eN ?? eU),
            eJ = ev ?? eF,
            eH = l.useCallback(() => {
                ((0, H.Ri)(""), eJ(!0));
            }, [eJ]),
            eV = l.useRef(null),
            e$ = l.useRef(null),
            eB =
                ((t = l.useRef(!1)),
                (n = l.useCallback(() => {
                    t.current = eV.current?.contains(document.activeElement) === !0;
                }, [eV])),
                (s = l.useRef(eK)),
                l.useEffect(() => {
                    (s.current && !eK && t.current && eM.current?.focus(), (t.current = !1), (s.current = eK));
                }, [eK, eM]),
                n),
            eW = l.useCallback(() => {
                (eB(), eJ(!1));
            }, [eB, eJ]),
            [ez, eZ] = (0, j.kn)(eD && !eK ? nZ : nq),
            eq = ez === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eY = l.useCallback(
                (e) => {
                    (e === e_.i.USER_DISMISS && eM.current?.focus(), eZ(e));
                },
                [eZ],
            ),
            eQ = l.useCallback((e) => {
                (eM.current?.focus(), (0, D.M5)(e));
            }, []),
            e8 = (0, G.A)(eD),
            e6 = (0, d.bG)([q.A], () => (null == ea && null != ef ? q.A.getDefaultChannel(ef) : null), [ea, ef]),
            e7 = ea ?? e6,
            e9 = e7?.getGuildId() ?? ef ?? null,
            [te, tt] = l.useState(!1),
            tn = l.useRef(null),
            ti = Y.default.getCurrentUser(),
            tl = (0, ee.ki)(ti),
            ts = te && tl,
            tr = ts && null != ep ? ep : null,
            to = (function (e) {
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
            })(ts),
            ta = ts || to;
        ta &&
            (function () {
                if (!n$ && "u" > typeof CSS && null != CSS.registerProperty)
                    for (let e of ((n$ = !0), nV))
                        try {
                            CSS.registerProperty(e);
                        } catch {
                            continue;
                        }
            })();
        let tc = l.useRef(null),
            [tu, td] = l.useState(null);
        l.useEffect(() => {
            if (!ta) return;
            let e = tc.current?.parentElement;
            if (null != e)
                return (
                    t(),
                    e.addEventListener("scroll", t, { capture: !0, passive: !0 }),
                    () => e.removeEventListener("scroll", t, { capture: !0 })
                );
            function t() {
                let e = ew.current?.getScrollerNode() ?? e$.current?.getScrollerNode();
                if (null == e) return void td(null);
                let t = e.getBoundingClientRect().top,
                    n = e.scrollTop > 0 ? e.querySelectorAll(`.${CSS.escape(ng.ln)}`) : [],
                    i = null;
                for (let e of n) {
                    let n = e.getBoundingClientRect();
                    n.top <= t + 1 && n.bottom > t && (i = e);
                }
                td(i);
            }
        }, [ta, eL]);
        let { location: tm } = (0, E.p)(),
            { page: tf, section: tg, object: th, openPopoutType: tE, popoutLocation: tp } = eE,
            tI = l.useMemo(() => ({ ...tm, section: tg ?? eX.JJy.EMOJI_PICKER_POPOUT }), [tm, tg]),
            { analyticsLocations: tA } = (0, S.Ay)(y.A.EMOJI_PICKER),
            ty = (0, nj.M)(eo, e9, ey),
            tx = (0, d.bG)([X.Ay], () => X.Ay.emojiPickerSortOrder),
            tS = ty ? tx : tF.h.DEFAULT,
            tj = (0, d.bG)([P.Ay], () =>
                (0, er.P5)(tS)
                    ? eo === e0.EmojiIntention.REACTION
                        ? P.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : P.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : er.Bi,
            ),
            tC = (function (e) {
                let t = e === tF.h.POPULAR,
                    [n, i] = l.useState(0);
                l.useEffect(() => {
                    if (!t) return;
                    let e = null,
                        n = () => {
                            e ??= requestAnimationFrame(() => {
                                ((e = null), i((e) => e + 1));
                            });
                        };
                    return (
                        n_.A.addChangeListener(n),
                        () => {
                            (n_.A.removeChangeListener(n), null != e && cancelAnimationFrame(e));
                        }
                    );
                }, [t]);
                let s = (0, d.bG)([nN.A], () => (t ? nN.A.getMemberCounts() : null));
                return l.useMemo(() => {
                    if (!t) return nv;
                    let e = new Map(),
                        { topEmojisByGuildId: n } = n_.A.getState();
                    for (let [t, i] of Object.entries(n)) {
                        let n = s?.[t] ?? 1;
                        i.forEach((t, i) => e.set(t, n / (i + 1)));
                    }
                    return e;
                }, [t, s, n]);
            })(tS),
            t_ = l.useCallback((e, t) => (nG.has(t.type) ? (0, nj.A)(e, tS, tj, tC) : e), [tS, tj, tC]),
            { diversitySurrogate: tN } = (0, d.cf)([P.Ay], () => ({ diversitySurrogate: P.Ay.diversitySurrogate })),
            tv = eo === e0.EmojiIntention.REACTION,
            tb = l.useMemo(
                () => ej ?? (tv ? { emoji: { onSelect: ed }, stickers: null, gifs: null, isTabScoped: !0 } : void 0),
                [ej, tv, ed],
            ),
            tR = null != tb,
            tO = tR && "" !== eL,
            tT = tv && tO,
            tk = (0, _.sL)(tR ? "" : eL, e7, eo, { showOnlyUnicode: ey }),
            tL = l.useCallback(() => eM.current?.focus(), [eM]);
        (0, es.A)(tO, tL);
        let tP = null == tk ? 0 : tk.locked.length + tk.unlocked.length,
            tw = Z.iM.useSetting(),
            tM = l.useMemo(() => new Set(tw), [tw]),
            tD = l.useCallback((e) => {
                Z.iM.updateSetting(Array.from(e));
            }, []),
            tU = (0, $.oV)({
                gridWrapperRef: eP,
                containerWidth: em,
                showingEmptyState: tO,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: tG,
                sectionDescriptors: tK,
                emojiGrid: tJ,
                columnCounts: tH,
            } = (0, T.wu)({
                gridWidth: tU,
                fallbackGuildId: e9,
                channel: e7,
                pickerIntention: eo,
                emojiSearchResults: tk,
                collapsedSections: tM,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: nU,
                pinnedPacks: e8,
                showOnlyUnicode: ey,
                sortSectionEmojis: tS === tF.h.DEFAULT ? void 0 : t_,
            });
        ((o = tS === tF.h.POPULAR),
            (a = l.useMemo(
                () =>
                    o
                        ? (function (e) {
                              let t = new Set();
                              for (let n of e)
                                  for (let e of n)
                                      e.type === T.bm.EMOJI && e.emoji.type === w.i.GUILD && t.add(e.emoji.guildId);
                              return [...t];
                          })(tJ).join(",")
                        : "",
                [o, tJ],
            )),
            l.useEffect(() => {
                if ("" === a) return;
                let e = a.split(",");
                for (let t of e) nT.set(t, (nT.get(t) ?? 0) + 1);
                return (
                    nD(e),
                    () => {
                        for (let t of e) {
                            let e = (nT.get(t) ?? 1) - 1;
                            e > 0 ? nT.set(t, e) : nT.delete(t);
                        }
                    }
                );
            }, [a]));
        let { newlyAddedEmojis: tV } = (0, v.A)(e9, eo),
            t$ = tM.size;
        (0, N.y)({
            intention: eo,
            isBurstReaction: te,
            analyticsObject: th,
            extraProperties: { sort_order: tS, num_sections_collapsed: t$ },
        });
        let tW = l.useCallback(
            (e) => {
                let t = tV.length > 0 ? tV[0].id : null;
                ((0, K.uV)(e9, t),
                    (0, N.A)({
                        intention: eo,
                        isBurstReaction: te,
                        analyticsObject: th,
                        extraProperties: { ...e, sort_order: tS, num_sections_collapsed: t$ },
                    }));
            },
            [tV, e9, eo, te, th, tS, t$],
        );
        l.useImperativeHandle(eS, () => ({ onPickerOpen: tW }), [tW]);
        let tz = l.useCallback(() => {
                (ec(),
                    eg?.(),
                    (0, z.A)({
                        subscriptionTier: nm.pe.TIER_2,
                        analyticsLocations: [...tA, y.A.EMOJI_PACKS],
                        analyticsObject: { ...tI, object: eX.ZSU.EMOJI },
                    }));
            }, [tI, tA, ec, eg]),
            tX = (0, T.Mq)({
                pickerIntention: eo,
                selectedChannel: e7,
                fallbackGuildId: e9,
                closePopout: ec,
                onSelectEmoji: ed,
                setUpsellConfigs: (e) => {
                    e?.type === T.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === w.i.PACK ? tz() : eO(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eL
                        ? (0, _.Wf)({
                              emoji: e.emoji,
                              location: { ...tI, object: eX.ZSU.EMOJI },
                              searchQuery: eL,
                              isLocked: null != t,
                              intention: eo,
                              messageId: ep,
                          })
                        : (0, _._7)({
                              emoji: e.emoji,
                              location: { ...tI, object: th ?? eX.ZSU.EMOJI, ...(null != tf && { page: tf }) },
                              pickerIntention: eo,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === eT.tm.NEWLY_ADDED_EMOJI && F.A.isNewerThanLastSeen(e9, e.emoji.id),
                              isBurstReaction: te,
                              messageId: ep,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, _.C5)({ emoji: e.emoji, location: { ...tI, object: eX.ZSU.EMOJI } });
                },
            }),
            tZ = l.useCallback(() => {
                (ec(), eg?.());
            }, [ec, eg]),
            {
                getItemProps: tq,
                getRowProps: tY,
                gridContainerProps: tQ,
                handleGridContainerKeyDown: t0,
                isUsingKeyboardNavigation: t1,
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
                    h = l.useCallback(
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
                                        ? (0, g.Sw)(e.emoji)
                                        : ((0, _.C5)({ emoji: e.emoji, location: { ...t, object: eX.ZSU.EMOJI } }),
                                          (0, g.V4)(e.emoji)));
                                let l = {
                                    page: null != c ? eX.liQ.GUILD_CHANNEL : eX.liQ.DM_CHANNEL,
                                    section: eX.JJy.EMOJI_PICKER_POPOUT,
                                    object: eX.ZSU.EMOJI,
                                };
                                (m &&
                                    (l = {
                                        page: null != c ? eX.liQ.GUILD_CHANNEL : eX.liQ.DM_CHANNEL,
                                        section: eX.JJy.EMOJI_PICKER_POPOUT,
                                        object: eX.ZSU.EMOJI,
                                    }),
                                    (0, _._7)({
                                        emoji: e.emoji,
                                        location: l,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === eT.tm.NEWLY_ADDED_EMOJI &&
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
                        gridNavigatorId: eT.lq,
                        itemGrid: o,
                        itemList: a,
                        onGridNavigatorItemSelect: h,
                        onGridNavigatorPositionChange: nH,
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
                pickerIntention: eo,
                analyticsLocation: tI,
                columnCounts: tH,
                onSelectEmoji: ed,
                onSelectPackEmoji: tX,
                emojiGrid: tJ,
                emojiList: ew,
                channelGuildId: e9,
                isBurstReaction: ts,
            });
        (((e, t) => {
            let [n, i] = l.useState(null);
            (l.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                l.useEffect(() => {
                    i(J.Om.getState().activeCategoryIndex);
                }, [e]));
        })(em, ew),
            l.useLayoutEffect(() => {
                eM.current?.focus();
            }, [em, eM]),
            l.useEffect(() => {
                eK && "" !== eL && eJ(!1);
            }, [eK, eL, eJ]),
            l.useEffect(() => {
                eh || (0, H.Ri)("");
            }, [eh]),
            l.useEffect(
                () => (
                    Q.default.track(eX.HAw.OPEN_POPOUT, {
                        type: tE ?? "Emoji Picker",
                        guild_id: e9,
                        location: tp,
                        ...(0, x.dI)(e7),
                    }),
                    () => {
                        (nW.cancel(), nz.cancel());
                    }
                ),
                [tE, e9, tp, e7],
            ),
            (0, p.Ay)(() => ((0, _.V$)({ intention: eo, location: tI }), (ek.current = eL), J.Om.resetStoreState)),
            l.useEffect(() => () => (0, W.sF)(W._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = J.Om.getState().inspectedExpressionPosition;
                tJ[t]?.[e] == null && 0 !== e && J.Om.setInspectedExpressionPosition(0, 0);
            }, [tJ]),
            l.useEffect(() => {
                if (("" === ek.current && "" !== eL && (0, _.EG)(tI, eo), "" !== eL && ek.current !== eL && !tR)) {
                    let e = J.Om.getAnalyticsId();
                    0 === tP
                        ? nW({ location: tI, searchQuery: eL, intention: eo, loadId: e })
                        : nz({
                              totalResults: tP,
                              numEmojiLocked: tk?.locked.length ?? 0,
                              location: tI,
                              searchQuery: eL,
                              intention: eo,
                              loadId: e,
                          });
                }
                ek.current = eL;
            }, [eL, tI, tP, tk, eo, tR]));
        let [t2, t3] = l.useState(null),
            t5 = eu ? eb : t2,
            t4 = eu ? "div" : f.l,
            t8 = l.useId(),
            t6 = null != ex && !eu;
        function t7(e, t) {
            tX(e, { ...t, isBurst: ts });
        }
        eR?.type === T.a2.PREMIUM
            ? ((ei = (0, i.jsx)(L.default, {
                  fillsPanel: !0,
                  onUpsellClicked: tZ,
                  emojiDescriptor: eR.emojiDescriptor,
                  pickerIntention: eo,
                  analyticsLocation: tI,
                  onClose: () => eO(null),
                  channel: e7,
              })),
              null != t5 && (ei = (0, c.createPortal)(ei, t5)))
            : eR?.type === T.a2.ROLE_SUBSCRIPTION &&
              (ei = (0, i.jsx)(B.A, { onClose: () => eO(null), guildId: eR.guildId, emojiId: eR.emojiId }));
        let t9 = (0, I.A)((e, t, n) => {
                t7(
                    {
                        type: T.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: nU,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eT.s.PACK,
                        subCategory: eT.tm.NONE,
                    },
                    n,
                );
            }),
            ne = (0, i.jsx)(e5, {
                channel: e7,
                headerLead: ex,
                headerLeadId: t8,
                pickerIntention: eo,
                emojiListRef: ew,
                onKeyDown: (e) => {
                    tO ? e$.current?.handleKeyDown(e) : eK || t0?.(e);
                },
                searchBarRef: eM,
                isBurstReaction: te,
                hasNitro: tl,
                onBurstReactionToggle: function () {
                    (tt(!te), eM.current?.focus());
                },
                burstToggleRef: tn,
                showAddEmojiButton: eI,
                showOptionsButton: eA,
                showSortOptions: ty,
                closePopout: ec,
                defaultSearchPlaceholder: eC,
                isShowingSearchResults: tO,
            }),
            nt = [];
        P.Ay.hasFavoriteEmojis(e9) || nt.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let nn = (0, i.jsxs)(l.Fragment, {
                children: [
                    eu ? ne : null,
                    (0, i.jsxs)("div", {
                        className: e1.uK,
                        ref: eP,
                        children: [
                            ta ? (0, i.jsx)(nB, { panelRef: tc }) : null,
                            (0, i.jsxs)("div", {
                                inert: eK,
                                children: [
                                    (0, i.jsx)(k.A, { channel: e7, closePopout: ec }),
                                    (0, i.jsx)(C.Ay, {
                                        contentTypes: nt,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, i.jsx)(O.A, { markAsDismissed: () => n(e_.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, i.jsxs)("div", {
                                className: e1.Iy,
                                id: eT.lq,
                                ...tQ,
                                inert: eK,
                                children: [
                                    ta && tu?.isConnected === !0
                                        ? (0, c.createPortal)(
                                              (0, i.jsx)("div", {
                                                  className: e1.Uq,
                                                  "aria-hidden": !0,
                                                  children: (0, i.jsx)(nB, { panelRef: tc, className: e1.A5 }),
                                              }),
                                              tu,
                                          )
                                        : null,
                                    null != tU
                                        ? (0, i.jsx)(nx, {
                                              collapsedSections: tM,
                                              diversitySurrogate: tN,
                                              emojiGrid: tJ,
                                              emojiListRef: ew,
                                              emojiSize: nU,
                                              getEmojiItemProps: tq,
                                              getEmojiRowProps: tY,
                                              gridWidth: tU,
                                              isUsingKeyboardNavigation: t1,
                                              onEmojiSelect: t7,
                                              onRemovePack: eQ,
                                              onViewEmojiPacks: eD ? eH : void 0,
                                              showEmojiPacksDiscovery: eq,
                                              onDismissEmojiPacksDiscovery: eY,
                                              setUpsellConfigs: eO,
                                              rowCount: tJ.length,
                                              rowCountBySection: tG,
                                              sectionDescriptors: tK,
                                              setCollapsedSections: tD,
                                              channelGuildId: e9,
                                              messageId: ep,
                                              isBurstReaction: ts,
                                              canReorderFavorites: tS === tF.h.DEFAULT,
                                          })
                                        : null,
                                ],
                            }),
                            eK ? null : (0, i.jsx)(tB, { className: e1.GU }),
                            eK
                                ? (0, i.jsx)("div", {
                                      className: e1.JZ,
                                      ref: eV,
                                      "data-packs-inline": !0,
                                      children: (0, i.jsx)(U.A, {
                                          onSelectEmoji: t9,
                                          listClassName: e1.N,
                                          headerClassName: e1.Uf,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                    eK
                        ? null
                        : (0, i.jsx)(e4.Yz, {
                              emojiGrid: tJ,
                              className: e1.qV,
                              guildId: e9,
                              pickerIntention: eo,
                              channel: e7,
                              burstPreviewMessageId: tr,
                          }),
                    eK ? null : ei,
                    eo === e0.EmojiIntention.REACTION
                        ? (0, i.jsx)(b.A, { targetElementRef: tn, shouldShow: te && !tl, onDismiss: () => tt(!1) })
                        : null,
                ],
            }),
            ni = (0, i.jsx)(h.A, {
                ...tI,
                children: (0, i.jsxs)(t4, {
                    id: eT.Do,
                    "aria-labelledby": eu ? eT.k1 : t6 ? e2(t8) : void 0,
                    "aria-describedby": t6 ? e3(t8) : void 0,
                    role: eu ? "tabpanel" : void 0,
                    ref: eu ? void 0 : t3,
                    className: r()(e1.iE, { [e1.r6]: eu, [e1.T2]: null != ex, [e1.cB]: ta, [e1.Kg]: tT, [e1.dp]: to }),
                    children: [
                        ta
                            ? (0, i.jsx)("div", {
                                  ref: tc,
                                  className: e1.TI,
                                  "aria-hidden": !0,
                                  children: (0, i.jsx)("div", { className: e1.Pt }),
                              })
                            : null,
                        ta
                            ? (0, i.jsxs)("div", {
                                  className: e1.Wu,
                                  "aria-hidden": !0,
                                  children: [
                                      (0, i.jsxs)("div", {
                                          className: e1.Zl,
                                          children: [
                                              (0, i.jsx)("div", { className: e1.oS }),
                                              (0, i.jsx)("div", { className: e1.Jt }),
                                          ],
                                      }),
                                      (0, i.jsxs)("div", {
                                          className: e1.WL,
                                          children: [
                                              (0, i.jsx)("div", { className: e1.OJ }),
                                              (0, i.jsx)("div", { className: r()(e1.OJ, e1.GR) }),
                                          ],
                                      }),
                                  ],
                              })
                            : null,
                        eu ? null : ne,
                        (0, i.jsxs)("div", {
                            className: e1.Fb,
                            onScroll: nF,
                            onMouseLeave: nK,
                            onMouseMove: nJ,
                            children: [
                                tO && null != tb
                                    ? (0, i.jsxs)(l.Fragment, {
                                          children: [
                                              eu ? ne : null,
                                              (0, i.jsx)(el.Ay, {
                                                  ref: e$,
                                                  channel: e7,
                                                  pickerIntention: eo,
                                                  config: tb,
                                                  primaryType: "emoji",
                                                  hasRail: !tv,
                                                  setUpsellConfigs: eO,
                                                  analyticsLocation: tI,
                                                  closePopout: ec,
                                                  isBurstReaction: ts,
                                                  messageId: ep,
                                              }),
                                              ei,
                                          ],
                                      })
                                    : nn,
                                (0, i.jsx)(et.dR, { className: e1.qV }),
                            ],
                        }),
                        tO
                            ? null
                            : (0, i.jsx)(eG, {
                                  className: e1.jv,
                                  emojiListRef: ew,
                                  sectionDescriptors: tK,
                                  intention: eo,
                                  channel: e7,
                                  fallbackGuildId: e9,
                                  pinnedPacks: e8,
                                  showOnlyUnicode: ey,
                                  onViewEmojiPacks: eD ? eH : void 0,
                                  onLeaveEmojiPacks: eK ? eW : void 0,
                                  isViewingEmojiPacks: eK,
                                  showEmojiPacksDiscovery: eq,
                                  onDismissEmojiPacksDiscovery: eZ,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(S.f5, { value: tA, children: (0, i.jsx)(en.$W, { children: ni }) });
    });
