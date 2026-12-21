(n.r(t), n.d(t, { EmojiPickerContainerContext: () => nl, default: () => nd }), n(321073));
var i,
    l = n(477900),
    s = n(582128),
    r = n(503698),
    o = n.n(r),
    a = n(732787),
    c = n.n(a),
    u = n(788413),
    d = n(855986),
    m = n(554146),
    f = n(319060),
    g = n(305866),
    h = n(554375),
    E = n(820284),
    p = n(212245),
    I = n(964486),
    A = n(765548),
    y = n(793574),
    x = n(149468),
    S = n(688810),
    j = n(263775),
    C = n(379848),
    _ = n(121681),
    N = n(770335),
    v = n(490035),
    b = n(156880),
    R = n(429573),
    O = n(807300),
    T = n(598770),
    k = n(451731),
    L = n(850992),
    P = n(151271),
    w = n(60587),
    M = n(887695),
    D = n(564068),
    U = n(450510),
    G = n(19399),
    F = n(253932),
    K = n(808728),
    J = n(287809),
    H = n(129230),
    V = n(474090),
    $ = n(240248),
    B = n(822123),
    W = n(141862),
    z = n(316884),
    X = n(370968),
    Z = n(200589),
    q = n(435558),
    Y = n.n(q),
    Q = n(837381),
    ee = n(939249),
    et = n(866665),
    en = n(460905),
    ei = n(565645),
    el = n(775602),
    es = n(713517),
    er = n(403581),
    eo = n(329921),
    ea = n(49999),
    ec = n(393700),
    eu = n(146587),
    ed = n(938612),
    em = n(342379);
function ef(e) {
    let { onClick: t, listItemId: n, showDiscoveryDot: i, onDismissDiscovery: s } = e,
        r = eu.intl.string(ec.default["3D0GLv"]),
        a = (0, Q.rm)(n);
    return (0, l.jsx)("div", {
        className: ed.nM,
        children: (0, l.jsxs)("div", {
            className: ed.Jn,
            children: [
                (0, l.jsx)(et.m, {
                    ariaHidden: !0,
                    position: "right",
                    text: r,
                    children: (0, l.jsx)(ee.D, {
                        ...a,
                        "aria-label": i ? `${r}, ${eu.intl.string(eu.t.y2b7CA)}` : r,
                        className: o()(ed.x6, { [em.Bj]: !i }),
                        "data-show-discovery": i,
                        onClick: function () {
                            (i && s(ea.i.TAKE_ACTION), t());
                        },
                        children: (0, l.jsx)(er.NitroWheelIcon, {
                            size: "md",
                            color: "currentColor",
                            className: i ? void 0 : em.Yl,
                        }),
                    }),
                }),
                i && (0, l.jsx)(eo.N, { className: ed.aW, size: "md", cutout: "base-lower" }),
            ],
        }),
    });
}
var eg = n(318845),
    eh = n(407698),
    eE = n(941971),
    ep = n(531685),
    eI = n(535622),
    eA = n(724511),
    ey = n(484333),
    ex = n(732139),
    eS = n(652215),
    ej = n(698279);
let eC = "expression-guild-",
    { itemIdForIndex: e_ } = (0, eg.J)(eC),
    eN = `${eC}view-emoji-packs`,
    ev = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_GUILD_CATEGORY_ICON_SIZE),
    eb = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_GUILD_CATEGORY_ICON_MARGIN_VERICAL),
    eR = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_SIZE),
    eO = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_MARGIN_VERTICAL),
    eT = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_PADDING),
    ek = (0, $.xI)(em.__invalid_unicodeCategoryShortcutHeight),
    eL = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_CATEGORY_SEPARATOR_SIZE),
    eP = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_CATEGORY_SEPARATOR_MARGIN_VERTICAL),
    ew = eR + eb + 2 * eT,
    eM = eL + 2 * eP,
    eD = ev + eb,
    eU = eD + eM,
    eG = eR + eO + 2 * eT,
    eF = eR + 2 * eT + 2 * eb + eL;
function eK(e) {
    let {
            activeIndex: t,
            categoryIndex: n,
            analyticsContext: i,
            categories: r,
            category: a,
            handleCategorySelect: c,
            isWindowFocused: u,
            useReducedMotion: d,
        } = e,
        m = s.useRef(null),
        { isHoveringOrFocusing: f } = (0, es.A)(m),
        g = (0, Q.rm)(e_(n)),
        h = a.type === ex.s.GUILD || a.type === ex.s.PACK ? null : a.id,
        E = t === n,
        p = !d && u,
        I = a.type === ex.s.GUILD ? a.guild : null,
        A = a.type === ex.s.PACK ? a.pack : null,
        y = (0, l.jsxs)(ee.D, {
            innerRef: m,
            ...g,
            "aria-label": a.type === ex.s.PACK ? a.pack.name : (0, B.wt)(a, I),
            className: o()({
                [em.ZG]: null != I,
                [em.td]: null != A,
                [em.Q0]: null != A && E,
                [em.Bj]: null == I && null == A,
                [em.s6]: null == I && null == A && E,
                [em.xg]: a.type === ex.s.RECENT,
            }),
            onClick: () => {
                (null != I &&
                    H.default.track(eS.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                        location: i?.location,
                        tab: ej.kx.EMOJI,
                        guild_id: I.id,
                    }),
                    c(n));
            },
            children: [
                (0, l.jsx)("div", {
                    className: em.a$,
                    children: (0, l.jsx)(eE.A, { hovered: f, selected: E, size: "small" }),
                }),
                a.type === ex.s.GUILD
                    ? (0, l.jsx)(eA.A, { guild: a.guild, isSelected: E, shouldAnimate: p, isLocked: a.isNitroLocked })
                    : null,
                null != A
                    ? (0, l.jsx)(ei.A, {
                          alt: "",
                          animated: !d,
                          shouldAnimate: p,
                          className: em.ty,
                          emojiId: A.representativeEmojiId,
                      })
                    : null,
                null == I && null != h
                    ? (0, l.jsx)(eI.A, { categoryId: h, className: em.Yl, height: eR, width: eR, size: "custom" })
                    : null,
            ],
        }),
        x = r[n + 1],
        S = r[n - 1],
        j = null != A && null != S && S.type !== ex.s.PACK,
        C = null != A && x?.type !== ex.s.PACK,
        _ = null != x && a.type === ex.s.GUILD && x.type !== ex.s.GUILD;
    return null != I
        ? (0, l.jsxs)(s.Fragment, {
              children: [
                  (0, l.jsx)(eh.Q, { guild: I, children: y }),
                  _ ? (0, l.jsx)("hr", { className: em.ny }, "separator") : null,
              ],
          })
        : null != A
          ? (0, l.jsxs)(s.Fragment, {
                children: [
                    j ? (0, l.jsx)("hr", { className: em.ny }) : null,
                    (0, l.jsx)(et.m, { ariaHidden: !0, position: "right", text: A.name, children: y }),
                    C ? (0, l.jsx)("hr", { className: em.ny }) : null,
                ],
            })
          : y;
}
let eJ = (e) => {
    let {
            className: t,
            emojiListRef: n,
            sectionDescriptors: i,
            intention: r,
            bypassPremiumEmojiEntitlement: a = !1,
            channel: c,
            fallbackGuildId: u,
            showOnlyUnicode: m = !1,
            pinnedPacks: f,
            onViewEmojiPacks: g,
            showEmojiPacksDiscovery: h,
            onDismissEmojiPacksDiscovery: E,
        } = e,
        I = L.Om.useStore((e) => e.activeCategoryIndex),
        A = (0, ey.cr)({ sectionDescriptors: i, emojiListRef: n }),
        y = (0, p.p)(),
        x = (0, B.ss)(r, c, { guildId: c?.guild_id ?? u, bypassPremiumEmojiEntitlement: a }),
        S = s.useMemo(() => (0, Z.t)(m ? (0, B.CQ)() : x, f), [x, f, m]),
        j = s.useRef(null),
        C = (0, d.bG)([ep.A], () => ep.A.isFocused()),
        _ = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion, []),
        N = s.useMemo(
            () =>
                Y().memoize(
                    (e, t) => {
                        let n = S[t];
                        if (null != n)
                            return (0, l.jsx)(
                                eK,
                                {
                                    activeIndex: I,
                                    analyticsContext: y,
                                    categories: S,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: A,
                                    isWindowFocused: C,
                                    useReducedMotion: _,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [I, y, S, A, C, _],
        ),
        v = s.useMemo(() => [8, 8, 0, 8], []),
        b = null != g ? eF : 0,
        R = s.useMemo(() => {
            if (null != g)
                return function () {
                    return (0, l.jsx)(
                        ef,
                        { listItemId: eN, onClick: g, showDiscoveryDot: h, onDismissDiscovery: E },
                        "view-emoji-packs",
                    );
                };
        }, [g, h, E]),
        O = s.useCallback(
            (e, t) => {
                let n = S[t];
                if (n.type === ex.s.RECENT) return ew;
                if (n.type === ex.s.PACK) {
                    let e = S[t - 1],
                        n = S[t + 1];
                    return eD + (Number(null != e && e.type !== ex.s.PACK) + Number(n?.type !== ex.s.PACK)) * eM;
                }
                if (n.type === ex.s.GUILD) {
                    let e = S[t + 1];
                    return null != e && e.type !== ex.s.GUILD ? eU : eD;
                }
                return eG;
            },
            [S],
        ),
        {
            nonUnicodeCategoryCount: T,
            firstUnicodeCategoryIndex: k,
            firstUnicodeCategoryOffsetTop: P,
            rowCountBySection: w,
        } = s.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                i = 0;
            S.forEach((l) => {
                l.type === ex.s.GUILD || l.type === ex.s.PACK
                    ? ((t += 1), (n += 1))
                    : l.type === ex.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let l = [e, n, i],
                s = S.some((e) => e.type === ex.s.PACK) ? (S[0]?.type === ex.s.PACK ? 1 : 2) : 0,
                r = b + ew + t * eD + eU + s * eM;
            return {
                nonUnicodeCategoryCount: t,
                firstUnicodeCategoryIndex: t,
                firstUnicodeCategoryOffsetTop: r,
                rowCountBySection: l,
            };
        }, [S, b]),
        [M, D] = s.useState(!0);
    s.useLayoutEffect(() => {
        D(T >= 7);
    }, [T]);
    let U = s.useCallback(
            (e) => {
                let t = j.current?.getListDimensions();
                null == t || (e + t.height - eL >= P ? D(!1) : D(!0));
            },
            [P],
        ),
        G = s.useCallback(
            (e) => {
                (e(k), j.current?.scrollTo(P));
            },
            [P, k],
        ),
        F = s.useCallback(
            (e, t) => {
                let n = S[e];
                if (null == n) return 0;
                let i = M ? ek : 0;
                if (n.type === ex.s.RECENT) return t ? 0 : eO;
                if (n.type === ex.s.PACK) return t ? i : eb;
                if (n.type === ex.s.GUILD) {
                    let n = S[e + 1];
                    return null != n && n.type !== ex.s.GUILD ? (t ? eL + -2 * eP + eb + i : eb) : t ? i : eb;
                }
                return t ? eb + i : 2 * eb;
            },
            [S, M],
        ),
        K = s.useMemo(
            () =>
                function (e, t) {
                    return (0, l.jsx)(s.Fragment, { children: t }, e);
                },
            [],
        ),
        J = M ? "shortcut" : "hiddenshortcut";
    return (0, l.jsx)(eg.A, {
        categoryListRef: j,
        expressionsListRef: n,
        className: t,
        store: L.Om,
        categories: S,
        listPadding: v,
        onScroll: U,
        renderCategoryListItem: N,
        renderSection: K,
        rowCount: S.length,
        categoryHeight: O,
        getScrollOffsetForIndex: F,
        rowCountBySection: w,
        navId: "emoji-picker-categories",
        itemIdPrefix: eC,
        renderListHeader: R,
        listHeaderHeight: b,
        children: (e) =>
            T >= 7 &&
            (0, l.jsx)(
                ee.D,
                {
                    "aria-hidden": !M,
                    "aria-label": eu.intl.string(eu.t.dT0ctw),
                    className: o()(em.KB, { [em.h_]: !M }),
                    tabIndex: M ? 0 : -1,
                    onClick: () => G(e),
                    children: (0, l.jsx)(en.ReactionIcon, {
                        size: "custom",
                        color: "currentColor",
                        height: eR,
                        width: eR,
                    }),
                },
                J,
            ),
    });
};
var eH = n(624751),
    eV = n(534798),
    e$ = n(717421),
    eB = n(343032),
    eW = n(683063),
    ez = n(927578),
    eX = n(748798);
let eZ = { tension: 750, mass: 2.5, friction: 70 };
function eq(e) {
    let { checked: t, onClick: n, buttonRef: i } = e,
        r = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion),
        a = J.default.getCurrentUser(),
        c = null != a && !(0, ez.TW)(a),
        u = c ? [] : [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP],
        [f, g] = (0, j.kn)(u),
        [h, E] = s.useState(!1),
        [p, I] = (0, e$.z)(() => ({})),
        A = (0, eV.animated)(eB.SuperReactionIcon);
    s.useEffect(() => {
        let e = f === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP;
        e && (g(ea.i.DISMISS), setTimeout(() => E(e), 200));
    }, [f, g]);
    let y = h ? eu.intl.string(eu.t["Osi/uy"]) : t && !c ? eu.intl.string(eu.t["5cRA/b"]) : eu.intl.string(eu.t.buV4av),
        x = h ? eu.intl.string(eu.t.ORK94p) : void 0;
    return (0, l.jsx)(eW.u, {
        position: "top",
        title: x,
        body: y,
        asset: (0, l.jsx)(er.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: h,
        children: (0, l.jsx)(ee.D, {
            innerRef: i,
            "aria-label": y,
            "aria-pressed": t,
            onClick: function () {
                (I({ from: { rotate: t ? "360deg" : "0deg" }, to: { rotate: t ? "0deg" : "360deg" }, config: eZ }),
                    n?.(),
                    E(!1));
            },
            focusProps: { enabled: !1 },
            className: o()(eX.Pf, { [eX.wM]: t }),
            children: (0, l.jsx)(A, {
                style: r ? void 0 : p,
                size: "custom",
                width: 20,
                height: 20,
                color: t ? "white" : "currentColor",
                className: eX.Kk,
            }),
        }),
    });
}
var eY = n(43990),
    eQ = n(644508),
    e0 = n(824832),
    e1 = n(267102),
    e2 = n(242812);
function e3(e) {
    let { channel: t, closePopout: n } = e,
        i = s.useRef(null),
        r = s.useRef(0),
        [o, a] = s.useState(!1),
        [c, u] = s.useState(!1),
        d = (0, e1.Us)() === eS.BRT.OVERLAY,
        m = c || o,
        f = s.useCallback(
            async (e, i, l) => {
                (u(!0),
                    n(),
                    await (0, eQ.f)({
                        userImage: { data: e, file: i, image: l },
                        guildId: t?.guild_id ?? null,
                        analyticsLocation: {
                            section: eS.JJy.EXPRESSION_PICKER,
                            page: t?.guild_id != null ? eS.liQ.GUILD_CHANNEL : eS.liQ.DM_CHANNEL,
                        },
                    }),
                    (r.current += 1),
                    u(!1));
            },
            [t, n],
        );
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(et.m, {
                asContainer: !0,
                text: d ? eu.intl.string(eu.t.RMbedC) : null,
                children: (0, l.jsx)(eY.$, {
                    text: eu.intl.string(eu.t.iMJO37),
                    variant: "secondary",
                    onClick: function () {
                        (x.Ay.trackWithMetadata(eS.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
                            guild_id: t?.guild_id ?? null,
                            channel_id: t?.id ?? null,
                            location_section: eS.JJy.EXPRESSION_PICKER,
                            location_page: t?.guild_id != null ? eS.liQ.GUILD_CHANNEL : eS.liQ.DM_CHANNEL,
                        }),
                            i.current?.activateUploadDialogue());
                    },
                    disabled: m || d,
                }),
            }),
            (0, l.jsx)("div", {
                className: e2.F,
                children: (0, l.jsx)(e0.Ay, { ref: i, onChange: f, setLoading: a, disabled: m }, r.current),
            }),
        ],
    });
}
var e5 = n(4703),
    e4 = n(672594),
    e8 = n(307731),
    e6 = n(381575);
let e7 = function (e) {
    let {
            channel: t,
            accessory: n,
            pickerIntention: i,
            headerClassName: s,
            emojiListRef: r,
            onKeyDown: a,
            onFocus: c,
            autoFocus: u,
            searchBarRef: d,
            diversitySurrogate: m,
            isBurstReaction: f,
            onBurstReactionToggle: g,
            burstToggleRef: h,
            renderHeader: E,
            showAddEmojiButton: p = !0,
            closePopout: I,
        } = e,
        A = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(e4.A, {
                    emojiListRef: r,
                    gridNavigatorId: ex.lq,
                    onKeyDown: a,
                    ref: d,
                    onFocus: c,
                    autoFocus: u,
                    defaultSearchPlaceholder: (0, B.wT)(i, f),
                }),
                i === e8.EmojiIntention.REACTION ? (0, l.jsx)(eq, { checked: f, onClick: g, buttonRef: h }) : null,
                n ?? (0, l.jsx)(e5.A, { searchBarRef: d, className: e6.fx, selectedSurrogate: m }),
                i !== e8.EmojiIntention.NO_CUSTOM_EMOJI && p ? (0, l.jsx)(e3, { channel: t, closePopout: I }) : null,
            ],
        });
    return (0, l.jsx)("div", { className: o()(e6.wx, s), children: null != E ? E(A) : A });
};
var e9 = n(462887),
    te = n(834730),
    tt = n(956396),
    tn = n(371680),
    ti = n(413599),
    tl = n(71393),
    ts = n(486020),
    tr = n(690521),
    to = n(977566);
function ta(e) {
    return null != e && "animated" in e;
}
let tc = s.memo(function (e) {
    let t,
        i,
        { className: r, emojiGrid: o, guildId: a, pickerIntention: c, channel: u } = e,
        m = L.Om.useStore((e) => e.inspectedExpressionPosition),
        f = s.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = m;
            return o[e]?.[t];
        }, [o, m]);
    switch (f?.type) {
        case ey.bm.EMOJI:
            t = f?.emoji;
            break;
        case ey.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: f?.guildId, allNamesString: f?.name };
            break;
        default:
            t = null;
    }
    let g = (0, d.bG)([tl.A], () => (null !== t && t.type === N.i.GUILD ? tl.A.getGuild(t.guildId) : null), [t]),
        h = (0, d.bG)([tt.A], () => (null !== t && t.type === N.i.PACK ? tt.A.getPack(t.packId) : null), [t]),
        E = (0, d.bG)([ep.A], () => ep.A.isFocused()),
        p = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion, []),
        I = F.Sf.useSetting(),
        A = (0, B.O7)(a, ta(t) ? t : null),
        y = (0, d.bG)([_.Ay], () => _.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: x } = (0, z.A)(a, c),
        S = f?.type === ey.bm.EMOJI ? f.subCategory : ex.tm.NONE;
    if (
        (s.useEffect(() => {
            let e = Date.now();
            return () => {
                Date.now() - e >= 250 &&
                    ta(t) &&
                    S !== ex.tm.NONE &&
                    (S === ex.tm.NEWLY_ADDED_EMOJI &&
                        null !== t &&
                        t.type === N.i.GUILD &&
                        (0, k.mz)(t.guildId, x[0].id),
                    null != m.source &&
                        (0, B.yB)({
                            emoji: t,
                            subCategory: S,
                            position: f.columnIndex + 1,
                            newlyAddedHighlight: S === ex.tm.NEWLY_ADDED_EMOJI && T.A.isNewerThanLastSeen(a, t.id),
                        }));
            };
        }),
        null == t)
    )
        return null;
    let j = (function (e, t) {
            let { allowAnimatedEmoji: i, sectionsExpandedFromThreeRows: s, theme: r } = t;
            if (ta(e)) {
                let t = null != e.id ? ts.Ay.getEmojiURL({ id: e.id, animated: i && e.animated, size: 28 }) : e.url;
                return "" === t
                    ? (0, l.jsx)(te.E, {
                          variant: "body-md/normal",
                          className: to.J_,
                          children: "surrogates" in e ? e.surrogates : null,
                      })
                    : (0, l.jsx)("img", { alt: (0, tr.N)(e) ?? "", src: t, className: to.Zg });
            }
            if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
            {
                let t = n(619508),
                    i = n(404828),
                    o = n(600003),
                    a = n(318121);
                return s.has(e.guildId)
                    ? (0, l.jsx)("img", { className: to.Kk, src: (0, e9.M)(r) ? o : a, alt: "" })
                    : (0, l.jsx)("img", { className: to.Kk, src: (0, e9.M)(r) ? t : i, alt: "" });
            }
        })(t, { allowAnimatedEmoji: I, sectionsExpandedFromThreeRows: y, theme: ti.A.theme }),
        C =
            null != g
                ? (0, l.jsx)(eA.A, { className: to.__invalid_guildIcon, guild: g, shouldAnimate: !p && E })
                : null;
    i =
        "EXPAND_OR_COLLAPSE_EMOJI" === t.type
            ? y.has(t.guildId)
                ? eu.intl.string(eu.t["/K2RDH"])
                : eu.intl.string(eu.t.NZI2Zk)
            : (0, tr.N)(t);
    let v = (function (e) {
        let { inspectedEmoji: t, guild: n, pack: i } = e,
            s = ta(t);
        return null != n && s
            ? eu.intl.format(eu.t.KFW2aY, { guildName: n.name })
            : null != i && s
              ? eu.intl.format(ec.default.VEfeux, {
                    packName: (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)(er.NitroWheelIcon, {
                                size: "custom",
                                width: 10,
                                height: 10,
                                color: "currentColor",
                                className: to.C5,
                                "aria-label": eu.intl.string(ec.default.leUgZw),
                            }),
                            " ",
                            i.name,
                        ],
                    }),
                })
              : null;
    })({ inspectedEmoji: t, channel: u, guildId: a, intention: c, guild: g, pack: h });
    return (0, l.jsx)(tn.A, {
        className: r,
        graphicPrimary: j,
        graphicSecondary: C,
        titlePrimary: i,
        titleSecondary: v,
        isFavorite: A,
        emojiSubCategory: S,
    });
});
n(30146);
var tu = n(607399),
    td = n(393001),
    tm = n(123292),
    tf = n(646514),
    tg = n(765178),
    th = n(331322),
    tE = n(537652),
    tp = n(962125),
    tI = n(856459),
    tA = n(240864),
    ty = n(286509),
    tx = n(526292),
    tS = n(89366),
    tj = n(694080),
    tC = n(82498),
    t_ = n(202639),
    tN = n(414872),
    tv = n(521440),
    tb = n(559106),
    tR = n(304072),
    tO = n(736653),
    tT = n(189551),
    tk = n(594061),
    tL = n(771104),
    tP = n(442433),
    tw = n(7584),
    tM = n(147421),
    tD = n(723702),
    tU = n(140735),
    tG = n(194261),
    tF = n(336615),
    tK = n(955388);
let tJ = Y().memoize(
        (e) =>
            `${e * e8.he.NonDiversityPerRow}px ${e * Math.ceil(tw.Ay.numNonDiversitySprites / e8.he.NonDiversityPerRow)}px`,
    ),
    tH = Y().memoize(
        (e) => `${e * e8.he.DiversityPerRow}px ${e * Math.ceil(tw.Ay.numDiversitySprites / e8.he.DiversityPerRow)}px`,
    ),
    tV = s.memo(function (e) {
        let { emoji: t, size: i, surrogateCodePoint: r, allowAnimatedEmoji: a, "aria-label": c, isLocked: u } = e,
            d = (() => {
                if (!t.useSpriteSheet) {
                    let e = null == t.id ? t.url : ts.Ay.getEmojiURL({ id: t.id, animated: a && t.animated, size: 48 });
                    return null != e
                        ? (0, l.jsx)(tF.A, {
                              className: tK.N1,
                              "aria-label": c,
                              src: e,
                              size: i,
                              alt: (0, tr.N)(t) ?? "",
                          })
                        : null;
                }
                return (0, l.jsx)("div", {
                    className: o()(tK.xA, { [tK.N1]: u }),
                    style: (function (e, t, i) {
                        let l, s, r;
                        if (!e.useSpriteSheet) return;
                        let o = null != e.index ? e.index : 0;
                        e.hasDiversity
                            ? ((l = n(12303)(`./spritesheet-${t}-${i}.png.js`).default),
                              (s = tH(i)),
                              (r = e8.he.DiversityPerRow))
                            : ((l = n(145519)(`./spritesheet-emoji-${i}.png.js`).default),
                              (s = tJ(i)),
                              (r = e8.he.NonDiversityPerRow));
                        let a = (-o % r) * i,
                            c = -Math.floor(o / r) * i;
                        return {
                            backgroundImage: `url('${l}')`,
                            backgroundPosition: `${a}px ${c}px`,
                            backgroundSize: s,
                            height: i,
                            width: i,
                        };
                    })(t, r, i),
                    children: (0, l.jsx)(tU.A, { children: c }),
                });
            })();
        return (0, l.jsxs)(s.Fragment, {
            children: [
                d,
                u
                    ? (0, l.jsx)("div", {
                          className: tK.iD,
                          style: { width: i, height: i },
                          children: (0, l.jsx)(tG.LockIcon, { size: "xs", color: "currentColor", className: tK.fi }),
                      })
                    : null,
            ],
        });
    });
var t$ = n(537911);
function tB(e) {
    let t,
        {
            emoji: n,
            isFavorite: i,
            isLargeSize: s,
            isMediumSize: r,
            isInspected: a,
            isDisabled: c,
            showPulse: u,
            columnIndex: m,
            rowIndex: f,
            size: g,
            surrogateCodePoint: h,
            allowAnimatedEmoji: E,
            selectedItemClassName: p,
            inNitroLockedSection: I,
            ref: A,
            ...y
        } = e,
        x = (0, d.bG)([tl.A], () => (n.type === N.i.GUILD ? tl.A.getGuild(n.guildId) : void 0), [n]);
    return (0, l.jsx)(tb.vN, {
        children: (0, l.jsx)("button", {
            ...y,
            className: o()(t$._X, { [t$.lG]: s, [t$.Lh]: r, [t$.Bx]: a, [p ?? ""]: a, [t$.TV]: u }),
            "data-type": w.g.EMOJI,
            "data-id": n.id,
            "data-name": n.name,
            "data-surrogates": "surrogates" in n ? n.surrogates : null,
            "data-animated": n.animated ? "true" : null,
            ref: A,
            children: (0, l.jsx)(tV, {
                "aria-label":
                    ((t = (0, tr.N)(n)),
                    (x?.name != null &&
                        (t = eu.intl.formatToPlainString(eu.t["nXv4/B"], { names: t, guildName: x.name })),
                    i)
                        ? eu.intl.formatToPlainString(eu.t["9FI9Z0"], { names: t })
                        : t),
                columnIndex: m,
                rowIndex: f,
                emoji: n,
                size: g,
                surrogateCodePoint: h,
                allowAnimatedEmoji: E,
                isLocked: c && !I,
            }),
        }),
    });
}
function tW(e) {
    let {
            descriptor: t,
            emojiItemKey: i,
            isInspected: r,
            rowIndex: o,
            channelGuildId: a,
            onInspect: c,
            onSelect: u,
            isScrolling: m,
            isUsingKeyboardNavigation: f,
            showEmojiFavoriteTooltip: g,
            surrogateCodePoint: h,
            selectedItemClassName: E,
            getEmojiItemProps: p,
            isMediumSize: I,
            isLargeSize: A,
            pulseItemKey: y,
            allowAnimatedEmoji: x,
            setPulseItemKey: S,
            messageId: j,
            isBurstReaction: C,
            rowPosition: v,
            inNitroLockedSection: b,
        } = e,
        [R, O] = s.useState(""),
        T = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion),
        k = (0, d.bG)([_.Ay], () => _.Ay.getDisambiguatedEmojiContext(a), [a]),
        L = s.useRef(null),
        { emoji: P, size: w, isDisabled: M, columnIndex: D } = t;
    function G() {
        m.current || f.current || c(t);
    }
    let { ref: F, tabIndex: K, onFocus: J, ...H } = p(D, o) ?? {},
        V =
            R !== `${D}:${o}`
                ? (0, l.jsx)(tB, {
                      ref: F,
                      emoji: P,
                      isFavorite: k.isFavoriteEmojiWithoutFetchingLatest(P),
                      isLargeSize: A,
                      isMediumSize: I,
                      isInspected: r,
                      isDisabled: M,
                      showPulse: y === i,
                      allowAnimatedEmoji: x,
                      onFocus: J ?? G,
                      onMouseMove: G,
                      onClick: (e) => {
                          if (
                              null != L.current &&
                              null != v &&
                              null != j &&
                              !e.shiftKey &&
                              null != P.name &&
                              C &&
                              !T &&
                              x
                          ) {
                              let e = null == P.id ? tw.Ay.convertNameToSurrogate(P.name) : P.name,
                                  t = L.current.getBoundingClientRect();
                              ((t.x = v.x + (D + 1) * w), O(`${D}:${o}`), (0, tM.h)(j, e, P.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || f.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !_.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(P) &&
                                  S(i),
                                  (0, U.sF)(U._2.FAVORITE_EMOJI_TOOLTIP),
                                  u(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                          })(e);
                      },
                      onContextMenu: function (e) {
                          (0, tP.L3)(e, async () => {
                              let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                  n.bind(n, 233503),
                              );
                              return (t) => (0, l.jsx)(e, { ...t, showFavoriteOnly: P.type === N.i.PACK });
                          });
                      },
                      tabIndex: K,
                      columnIndex: D,
                      rowIndex: o,
                      size: w,
                      surrogateCodePoint: h,
                      selectedItemClassName: E,
                      inNitroLockedSection: b,
                  })
                : null;
    return (0, s.createElement)(
        "li",
        { ...H, key: i, ref: L },
        g
            ? (0, l.jsx)(et.m, {
                  text: eu.intl.formatToPlainString(eu.t.glqNsf, { key: (0, tD.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: V,
              })
            : V,
    );
}
let tz = (e) => {
    let {
            emojiDescriptors: t,
            emojiSize: i,
            onSelect: r,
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
            selectedItemClassName: A,
            messageId: y,
            isBurstReaction: x,
            inNitroLockedSection: S,
            handleScrollUpOnSectionCollapse: j,
        } = e,
        C = n(619508),
        _ = n(404828),
        v = n(600003),
        b = n(318121),
        R = n(443336),
        O = n(258901),
        k = n(135974),
        P = n(8013),
        w = (0, tO.Ay)(),
        M = L.Om.getState(),
        [D, U] = s.useState(M.inspectedExpressionPosition),
        [G, F] = (0, tR.A)(null, 300),
        K = s.useRef(null);
    (s.useEffect(
        () =>
            L.Om.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => U(e),
            ),
        [],
    ),
        s.useEffect(() => {
            tk.bW.loadIfNecessary();
        }, []));
    let J = i === ex.as.LARGE,
        V = i === ex.as.MEDIUM;
    function $(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case ey.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: i } = e,
                    c = D.rowIndex === n && D.columnIndex === i,
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, e9.M)(w)
                                ? O
                                : P
                            : (0, e9.M)(w)
                              ? C
                              : _
                        : c
                          ? (0, e9.M)(w)
                              ? R
                              : k
                          : (0, e9.M)(w)
                            ? v
                            : b,
                    h = eu.intl.string(e.sectionCollapsedToThreeRows ? eu.t.NZI2Zk : eu.t["/K2RDH"]);
                return (function () {
                    let {
                            onMouseEnter: n,
                            onMouseLeave: i,
                            handleSelect: r,
                            icon: c,
                            ariaLabel: d,
                            shouldShowRoundHighlight: h,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { visibleRowIndex: E, columnIndex: p } = e,
                        { ref: I, tabIndex: y, onFocus: x, ...S } = u(p, g) ?? {},
                        j = D.rowIndex === E && D.columnIndex === p;
                    function C() {
                        m.current || f.current || a(e);
                    }
                    return (0, s.createElement)(
                        "li",
                        { ...S, key: t },
                        (0, l.jsx)(tb.vN, {
                            children: (0, l.jsx)("button", {
                                "aria-label": d,
                                ref: I,
                                className: o()(t$._X, {
                                    [t$.lG]: J,
                                    [t$.Lh]: V,
                                    [t$.Bx]: j && !h,
                                    [A ?? ""]: j,
                                    [t$.TV]: G === t,
                                }),
                                onFocus: x ?? C,
                                onMouseOver: C,
                                onMouseEnter: n,
                                onMouseLeave: i,
                                onClick: r,
                                tabIndex: y,
                                children: c,
                            }),
                        }),
                    );
                })({
                    handleSelect: function (t) {
                        e.type !== ey.bm.EXPAND_OR_COLLAPSE_EMOJIS ||
                            (t.stopPropagation(),
                            m.current ||
                                f.current ||
                                (r(e, { isFinalSelection: !0, toggleFavorite: !1 }),
                                (0, tT.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                H.default.track(eS.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, l.jsx)("img", { className: t$.Kk, src: d, alt: "" }),
                    ariaLabel: h,
                    shouldShowRoundHighlight: !0,
                });
            }
            case ey.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: i } = e,
                    s = D.rowIndex === i && D.columnIndex === n;
                return (0, l.jsx)(
                    tW,
                    {
                        rowIndex: g,
                        descriptor: e,
                        emojiItemKey: t,
                        isInspected: s,
                        isScrolling: m,
                        isUsingKeyboardNavigation: f,
                        surrogateCodePoint: c,
                        allowAnimatedEmoji: h,
                        selectedItemClassName: A,
                        onSelect: r,
                        onInspect: a,
                        channelGuildId: p,
                        getEmojiItemProps: u,
                        isMediumSize: V,
                        isLargeSize: J,
                        pulseItemKey: G,
                        setPulseItemKey: F,
                        showEmojiFavoriteTooltip: E,
                        messageId: y,
                        isBurstReaction: x,
                        rowPosition: K?.current?.getBoundingClientRect(),
                        inNitroLockedSection: S,
                    },
                    t,
                );
            }
        }
    }
    function B(e) {
        return (0, l.jsx)("ul", {
            ...d(g),
            className: o()(t$.ND, { [t$.HO]: J, [t$.X$]: V }),
            ref: K,
            children: e.map($),
        });
    }
    if (I !== ex.s.TOP_GUILD_EMOJI) return B(t);
    let W = t.filter(
            (e) =>
                e.subCategory === ex.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === ex.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === N.i.GUILD &&
                    !T.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        z = t.filter(
            (e) =>
                e.subCategory === ex.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === N.i.GUILD &&
                T.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
        );
    return 0 === z.length
        ? B(t)
        : (0, l.jsxs)("div", {
              className: t$.Ng,
              children: [
                  (0, l.jsx)("div", { className: o()(t$.V6, { [t$.$3]: 0 === W.length }), children: B(W) }),
                  (0, l.jsxs)("div", {
                      className: t$.bc,
                      children: [
                          (0, l.jsx)("div", {
                              className: o()(t$.eE, { [t$.eM]: 1 === z.length, [t$.Wk]: W.length > 0 }),
                              children: B(z),
                          }),
                          (0, l.jsxs)("div", {
                              className: o()(t$.lD, { [t$.EI]: J, [t$.qU]: V, [t$.Wk]: W.length > 0 }),
                              children: [
                                  (0, l.jsx)(tL.A, { foreground: t$.rI }),
                                  (0, l.jsx)(te.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-overlay-light",
                                      children: eu.intl.string(eu.t.y2b7CA),
                                  }),
                              ],
                          }),
                      ],
                  }),
              ],
          });
};
var tX = n(682901),
    tZ = n(650583),
    tq = n(618723);
let tY = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_TOP),
    tQ = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_RIGHT),
    t0 = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_BOTTOM),
    t1 = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_SEARCH_RESULTS_PADDING_TOP),
    t2 = (0, $.xI)(f.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    t3 = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_SECTION_MARGIN_BOTTOM),
    t5 = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_CONTAINER_PADDING_VERTICAL),
    t4 = tI.D + (0, $.xI)(tf.A.space.PX_10),
    t8 = t4 + t1,
    t6 = s.memo(function (e) {
        let t,
            n,
            {
                diversitySurrogate: i,
                emojiGrid: r,
                emojiListRef: a,
                emojiSize: c,
                onEmojiSelect: u,
                onRemovePack: m,
                onViewEmojiPacks: f,
                showEmojiPacksDiscovery: g,
                onDismissEmojiPacksDiscovery: h,
                setUpsellConfigs: E,
                sectionDescriptors: I,
                rowCountBySection: A,
                collapsedSections: x,
                setCollapsedSections: j,
                getEmojiItemProps: C,
                getEmojiRowProps: _,
                rowCount: N,
                isUsingKeyboardNavigation: b,
                channelGuildId: R,
                messageId: O,
                isBurstReaction: T,
                listHeaderClassName: k,
            } = e,
            D = +!!(0, v.H)("emoji_picker_list"),
            G = (0, P.RQ)((e) => e.searchQuery),
            K = "" !== G,
            $ = g && null != f,
            W = 0;
        $ && (W = K ? t8 : t4);
        let z = s.useCallback(
                (e) => {
                    (a.current?.scrollTo(0), h(e));
                },
                [a, h],
            ),
            X = s.useCallback(
                () =>
                    $ && null != f
                        ? (0, l.jsx)(
                              "div",
                              {
                                  className: o()(tq.cn, { [tq.tY]: K }),
                                  onKeyDown: (e) => {
                                      e.key !== tZ.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, l.jsx)(tI.A, { onViewEmojiPacks: f, onDismiss: z }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [$, K, f, z],
            ),
            Z = s.useRef(!1),
            q = L.Om.useStore((e) => e.activeCategoryIndex),
            Q = F.Sf.useSetting(),
            ee = (0, d.bG)([J.default], () => J.default.getCurrentUser()),
            et = (0, V.ki)(ee),
            { location: en } = (0, p.p)(),
            { analyticsLocations: ei } = (0, S.Ay)(),
            [el, es] = s.useState(0),
            [eo, ea] = s.useState(!1),
            {
                listPadding: ed,
                renderRow: em,
                renderSection: ef,
                renderSectionHeader: eg,
                renderSectionFooter: eh,
                sectionMarginBottom: eE,
                sectionHeaderHeight: ep,
                sectionFooterHeight: eC,
            } = (function (e) {
                let {
                        collapsedSections: t,
                        diversitySurrogate: n,
                        emojiGrid: i,
                        emojiSize: r,
                        onEmojiSelect: a,
                        onRemovePack: c,
                        searchQuery: u,
                        sectionDescriptors: m,
                        setCollapsedSections: f,
                        getEmojiItemProps: g,
                        getEmojiRowProps: h,
                        isScrolling: E,
                        isUsingKeyboardNavigation: I,
                        allowAnimatedEmoji: A,
                        channelGuildId: y,
                        messageId: x,
                        isBurstReaction: S,
                        listHeaderClassName: j,
                        activeSectionIndex: C,
                        emojiListRef: _,
                        hasListHeader: N,
                    } = e,
                    v = (0, p.p)(),
                    b = s.useRef(0),
                    R = s.useMemo(() => ("" !== n ? td.A.convert.toCodePoint(n) : ""), [n]),
                    O = s.useCallback(
                        (e) => {
                            let t = m[e],
                                n = m[e + 1];
                            return e >= m.length - 1 ? t.isNitroLocked : t.isNitroLocked && !n.isNitroLocked;
                        },
                        [m],
                    ),
                    T = s.useCallback(
                        (e) => {
                            if (e >= m.length - 1) return !1;
                            let t = m[e],
                                n = m[e + 1];
                            return !t.isNitroLocked && n.isNitroLocked;
                        },
                        [m],
                    ),
                    k = s.useCallback(
                        function (e) {
                            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                i = new Set(t),
                                l = t.has(e);
                            (l ? i.delete(e) : i.add(e),
                                null != n &&
                                    H.default.track(eS.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                        location: v.location,
                                        tab: ej.kx.EMOJI,
                                        collapsed: !l,
                                        guild_id: n.id,
                                    }),
                                f(i));
                        },
                        [v, t, f],
                    ),
                    P = s.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === ey.bm.EMOJI ? (0, tr.N)(e.emoji) : e.name;
                        (0 !== b.current && window.cancelAnimationFrame(b.current),
                            (b.current = window.requestAnimationFrame(() => {
                                (L.Om.setInspectedExpressionPosition(t, n, w.t.MOUSE_EVENT),
                                    L.Om.setSearchPlaceholder(i),
                                    (b.current = 0));
                            })));
                    }, []),
                    M = (0, d.bG)([U.HP], () => U.HP.hasHotspot(U._2.FAVORITE_EMOJI_TOOLTIP), []),
                    D = s.useMemo(
                        () =>
                            Y().memoize((e, t) => {
                                let n = i[e],
                                    s = m[t.sectionIndex];
                                return (0, l.jsx)(
                                    tz,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: r,
                                        surrogateCodePoint: R,
                                        onInspect: P,
                                        onSelect: a,
                                        getEmojiItemProps: g,
                                        getEmojiRowProps: h,
                                        isScrolling: E,
                                        isUsingKeyboardNavigation: I,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: M,
                                        channelGuildId: y,
                                        category: s.sectionId,
                                        selectedItemClassName: tq.__invalid_selectedItem,
                                        messageId: x,
                                        isBurstReaction: S,
                                        inNitroLockedSection: s.isNitroLocked,
                                        handleScrollUpOnSectionCollapse: function () {
                                            _.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [i, m, r, R, P, a, g, h, E, I, A, M, y, x, S, _],
                    );
                s.useEffect(() => () => D.cache?.clear?.(), [D]);
                let G = s.useMemo(
                        () =>
                            Y().memoize((e) => {
                                let n = m[e];
                                if (null == n) return;
                                let { guild: i, pack: s, categoryId: r, type: a, sectionId: u } = n;
                                if (a === ex.s.SEARCH_RESULTS) return;
                                let d = (function (e) {
                                        let { type: t, guild: n, categoryId: i } = e;
                                        return t === ex.s.PACK
                                            ? (0, l.jsx)(er.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === ex.s.GUILD
                                              ? null == n
                                                  ? null
                                                  : (0, l.jsx)(eA.A, { guild: n, height: 16, width: 16 })
                                              : null == i
                                                ? null
                                                : (0, l.jsx)(eI.A, {
                                                      categoryId: i,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(n),
                                    f = s?.name ?? i?.name;
                                null != r && (f = (0, B.Nu)(r, i?.name));
                                let g = C === e,
                                    h = n.isNitroLocked,
                                    E = h && !g,
                                    p = h && g,
                                    I =
                                        a === ex.s.PACK
                                            ? (0, l.jsx)("div", {
                                                  className: tq.uE,
                                                  children: (0, l.jsx)(tm.Q, {
                                                      text: eu.intl.string(ec.default["2zxYCx"]),
                                                      textVariant: "body-sm/medium",
                                                      variant: "secondary",
                                                      "aria-label": `${eu.intl.string(ec.default["2zxYCx"])} ${s.name}`,
                                                      onKeyDown: (e) => {
                                                          e.key !== tZ.dh.ESCAPE && e.stopPropagation();
                                                      },
                                                      onClick: () => c(s.id),
                                                  }),
                                              })
                                            : void 0;
                                return (0, l.jsx)(
                                    ty.A,
                                    {
                                        className: o()(tq.wx, j, { [tq.RA]: E, [tq.sp]: p }),
                                        icon: d,
                                        isCollapsed: t.has(u),
                                        onClick: () => k(u, i),
                                        trailing: I,
                                        children: f,
                                    },
                                    u,
                                );
                            }),
                        [m, t, k, j, C, c],
                    ),
                    F = (0, tx.k0)(),
                    K = s.useCallback(
                        (e, n) => {
                            let i = m[e],
                                s = T(e),
                                r = O(e),
                                a = i.type === ex.s.PACK && 0 === i.count;
                            return (0, l.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    className: o()(tq.Wy, {
                                        [tq.YD]: e === m.length - 1,
                                        [tq.jl]: t.has(i.sectionId) || a,
                                        [tq.cW]: i.isNitroLocked,
                                        [tq.T5]: s || r,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, T, O],
                    ),
                    J = s.useCallback(
                        (e) =>
                            T(e)
                                ? F
                                    ? (0, l.jsx)(tN.a, {})
                                    : (0, l.jsx)(tN.A, {})
                                : O(e)
                                  ? (0, l.jsx)("div", { className: tq.pQ })
                                  : null,
                        [T, O, F],
                    ),
                    V = s.useCallback((e) => (T(e) ? 41 : 33 * !!O(e)), [T, O]),
                    $ = s.useCallback(
                        (e) =>
                            e === m.length - 1 ||
                            t.has(m[e]?.sectionId) ||
                            (m[e]?.type === ex.s.PACK && m[e]?.count === 0) ||
                            T(e) ||
                            O(e)
                                ? 0
                                : t3,
                        [t, m, T, O],
                    );
                return {
                    listPadding: s.useMemo(() => ["" === u || N ? tY : t1, tQ, t0, 0], [u, N]),
                    renderRow: D,
                    renderSection: K,
                    renderSectionHeader: G,
                    renderSectionFooter: J,
                    sectionMarginBottom: $,
                    sectionHeaderHeight: s.useCallback((e) => (m[e].type === ex.s.SEARCH_RESULTS ? 0 : t2), [m]),
                    sectionFooterHeight: V,
                };
            })({
                collapsedSections: x,
                diversitySurrogate: i,
                emojiGrid: r,
                emojiSize: c,
                onEmojiSelect: u,
                onRemovePack: m,
                searchQuery: G,
                sectionDescriptors: I,
                setCollapsedSections: j,
                getEmojiItemProps: C,
                getEmojiRowProps: _,
                isScrolling: Z,
                isUsingKeyboardNavigation: b,
                allowAnimatedEmoji: Q,
                channelGuildId: R,
                messageId: O,
                isBurstReaction: T,
                listHeaderClassName: k,
                activeSectionIndex: el,
                emojiListRef: a,
                hasListHeader: $,
            }),
            e_ = s.useCallback(
                (e) => {
                    let t = a.current?.getSectionDescriptors();
                    null == t ||
                        es(
                            Math.max(
                                t.findLastIndex((t) => t.offset.top <= e + D),
                                0,
                            ),
                        );
                },
                [a, D],
            );
        s.useLayoutEffect(() => {
            e_(a.current?.getScrollerNode()?.scrollTop ?? 0);
        }, [a, e_, I, A, G, W]);
        let eN = (0, M.Fk)({
            activeCategoryIndex: q,
            isScrolling: Z,
            listRef: a,
            onActiveCategoryIndexChange: function (e) {
                "" === G && L.Om.setActiveCategoryIndex(e);
            },
            scrollOffset: D,
            searchQuery: G,
            disableForSearch: !1,
        });
        (0, M.FV)({ searchQuery: G, activeCategoryIndex: q, listRef: a });
        let ev = s.useCallback(
                (e) => {
                    (eN(e),
                        e_(e),
                        t7({
                            emojiListRef: a,
                            sectionDescriptors: I,
                            scrollTop: e,
                            searchQuery: G,
                            setShowUpsell: ea,
                        }));
                },
                [eN, e_, a, I, G, ea],
            ),
            eb = I.length > 0;
        (s.useEffect(() => {
            eo &&
                (H.default.track(eS.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tX.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, tj.sq)(eS.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, tC.uq)(tX.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, eo]),
            s.useEffect(() => {
                "" !== G && ea(!1);
            }, [G]));
        let eR = s.useRef(null);
        s.useEffect(
            () => (
                clearTimeout(eR.current),
                (eR.current = setTimeout(() => {
                    (eb
                        ? tg.O.announce(eu.intl.string(eu.t.uZ4F2O), "polite")
                        : tg.O.announce(eu.intl.string(eu.t.IxxiKF), "assertive"),
                        (eR.current = null));
                }, 200)),
                () => {
                    clearTimeout(eR.current);
                }
            ),
            [eb, G],
        );
        let eO = (0, l.jsx)(te.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eu.intl.string(eu.t.IxxiKF),
        });
        return (0, l.jsxs)("div", {
            className: tq.AD,
            children: [
                eb
                    ? (0, l.jsx)(tp.A, {
                          role: "none presentation",
                          className: tq.p_,
                          listPadding: ed,
                          renderListHeader: $ ? X : void 0,
                          listHeaderHeight: $ ? W : void 0,
                          onScroll: ev,
                          renderRow: em,
                          renderSection: ef,
                          renderSectionHeader: eg,
                          renderSectionFooter: eh,
                          rowCount: N,
                          rowCountBySection: A,
                          rowHeight: c + 2 * t5,
                          sectionHeaderHeight: ep,
                          sectionMarginBottom: eE,
                          sectionFooterHeight: eC,
                          stickyHeaders: !0,
                          ref: a,
                      })
                    : $
                      ? (0, l.jsxs)(th.B, {
                            className: tq.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [X(), (0, l.jsx)(tE.A, { message: eO, className: tq.XE })],
                        })
                      : (0, l.jsx)(tE.A, { message: eO, className: tq.BZ }),
                et || tu.Fr
                    ? null
                    : (0, l.jsx)(t_.d, {
                          showUpsell: eo,
                          text:
                              ((t = (0, ez.Dd)(tX.PremiumTypes.TIER_2)),
                              eu.intl.format(eu.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      E({ type: ey.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, tS.qD)()), (0, ez.LE)(n, tX.pe.TIER_2) ?? eu.intl.string(eu.t.BmJkbd)),
                          buttonAnalyticsObject: { section: eS.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(tv.l, {
                              size: "sm",
                              className: tq.ij,
                              location: y.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    t7 = Y().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: l, setShowUpsell: s } = e;
            s(
                (0, tA.s)({ listRef: t, searchQuery: l, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var t9 = n(178898),
    ne = n(148361);
let nt = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_CONTAINER_PADDING_HORIZONTAL),
    nn = (0, $.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_LEFT);
function ni(e) {
    return e.stopPropagation();
}
var nl =
    (((i = {})[(i.NONE = 0)] = "NONE"),
    (i[(i.TABS_EXPRESSION_PICKER = 1)] = "TABS_EXPRESSION_PICKER"),
    (i[(i.NO_TABS_EXPRESSION_PICKER = 2)] = "NO_TABS_EXPRESSION_PICKER"),
    i);
function ns(e, t) {
    L.Om.setInspectedExpressionPosition(e, t, w.t.GRID_NAVIGATOR_EVENT);
}
let nr = c()(B.bo, 200),
    no = c()(B.Wi, 200),
    na = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nc = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nu = [],
    nd = s.memo(function (e) {
        let t,
            n,
            {
                pickerIntention: i,
                channel: r,
                guildId: a,
                closePopout: c,
                emojiSize: f = ex.as.MEDIUM,
                hasTabWrapper: $ = !1,
                onSelectEmoji: q,
                containerWidth: Y,
                onNavigateAway: Q,
                persistSearch: ee,
                className: et,
                headerClassName: en,
                analyticsOverride: ei = na,
                searchProps: el = {},
                wrapper: es,
                shouldHidePickerActions: er = !1,
                messageId: eo,
                renderHeader: ec,
                listHeaderClassName: eu,
                categoryListClassName: ed,
                showOnlyUnicode: em = !1,
                showAddEmojiButton: ef,
                bypassPremiumEmojiEntitlement: eg = !1,
                ref: eh,
                isViewingEmojiPacks: eE,
                onViewEmojiPacksChange: ep,
            } = e,
            { onFocus: eI, onKeyDown: eA, autoFocus: ej = !0, accessory: eC } = el,
            e_ = (0, d.bG)([K.A], () => (null != a ? K.A.getDefaultChannel(a) : null), [a]),
            [eN, ev] = s.useState(null),
            eb = s.useRef(""),
            eR = (0, P.RQ)((e) => e.searchQuery),
            eO = s.useRef(null),
            eT = s.useRef(null),
            ek = s.useRef(null),
            eL = (0, v.H)("emoji_picker") && !em && (0, Z.z)(i);
        s.useEffect(() => {
            eL && (0, b.Fp)();
        }, [eL]);
        let [eP, ew] = s.useState(!1),
            eM = eL && (eE ?? eP),
            eD = ep ?? ew,
            eU = s.useCallback(() => eD(!0), [eD]),
            [eG, eF] = (0, j.kn)(!eL || er || eM ? nu : nc),
            eK = eG === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eV = s.useCallback(
                (e) => {
                    (e === ea.i.USER_DISMISS && ek.current?.focus(), eF(e));
                },
                [eF],
            ),
            e$ = s.useCallback((e) => {
                (ek.current?.focus(), (0, b.M5)(e));
            }, []),
            eB = (0, O.A)(eL);
        null == r && null != e_ && (r = e_);
        let eW = r?.getGuildId() ?? a ?? null,
            [ez, eX] = s.useState(!1),
            eZ = s.useRef(null),
            eq = J.default.getCurrentUser(),
            eY = (0, V.ki)(eq),
            eQ = ez && eY;
        s.useImperativeHandle(eh, () => ({ onPickerOpen: tg }));
        let { location: e0 } = (0, p.p)(),
            { page: e1, section: e2, object: e3, openPopoutType: e5, popoutLocation: e4 } = ei,
            e9 = s.useMemo(() => ({ ...e0, section: e2 ?? eS.JJy.EMOJI_PICKER_POPOUT }), [e0, e2]),
            { analyticsLocations: te } = (0, S.Ay)(y.A.EMOJI_PICKER),
            { diversitySurrogate: tt } = (0, d.cf)([_.Ay], () => ({ diversitySurrogate: _.Ay.diversitySurrogate })),
            tn = (0, B.sL)(eR, r, i, { showOnlyUnicode: em, bypassPremiumEmojiEntitlement: eg }),
            ti = null == tn ? 0 : tn.locked.length + tn.unlocked.length,
            tl = F.iM.useSetting(),
            ts = s.useMemo(() => new Set(tl), [tl]),
            tr = s.useCallback((e) => {
                F.iM.updateSetting(Array.from(e));
            }, []),
            to = (0, M.oV)({
                gridWrapperRef: eO,
                containerWidth: Y,
                showingEmptyState: eM,
                listPaddingLeft: nn,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: ta,
                sectionDescriptors: tu,
                emojiGrid: td,
                columnCounts: tm,
            } = (0, ey.wu)({
                gridWidth: to,
                fallbackGuildId: eW,
                channel: r,
                pickerIntention: i,
                bypassPremiumEmojiEntitlement: eg,
                emojiSearchResults: tn,
                collapsedSections: ts,
                emojiPaddingHorizontal: nt,
                emojiSpriteSize: f,
                pinnedPacks: eB,
                showOnlyUnicode: em,
            }),
            { newlyAddedEmojis: tf } = (0, z.A)(eW, i);
        (0, W.y)({ intention: i, isBurstReaction: ez, analyticsObject: e3 });
        let tg = s.useCallback(() => {
                let e = tf.length > 0 ? tf[0].id : null;
                ((0, k.uV)(eW, e), (0, W.A)({ intention: i, isBurstReaction: ez, analyticsObject: e3 }));
            }, [tf, eW, i, ez, e3]),
            th = s.useCallback(() => {
                (c(),
                    Q?.(),
                    (0, G.A)({
                        subscriptionTier: tX.pe.TIER_2,
                        analyticsLocations: [...te, y.A.EMOJI_PACKS],
                        analyticsObject: { ...e9, object: eS.ZSU.EMOJI },
                    }));
            }, [e9, te, c, Q]),
            tE = (0, ey.Mq)({
                pickerIntention: i,
                bypassPremiumEmojiEntitlement: eg,
                selectedChannel: r,
                fallbackGuildId: eW,
                closePopout: c,
                onSelectEmoji: q,
                setUpsellConfigs: (e) => {
                    e?.type === ey.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === N.i.PACK ? th() : ev(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eR
                        ? (0, B.Wf)({
                              emoji: e.emoji,
                              location: { ...e9, object: eS.ZSU.EMOJI },
                              searchQuery: eR,
                              isLocked: null != t,
                              intention: i,
                              messageId: eo,
                          })
                        : (0, B._7)({
                              emoji: e.emoji,
                              location: { ...e9, object: e3 ?? eS.ZSU.EMOJI, ...(null != e1 && { page: e1 }) },
                              pickerIntention: i,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === ex.tm.NEWLY_ADDED_EMOJI && T.A.isNewerThanLastSeen(eW, e.emoji.id),
                              isBurstReaction: ez,
                              messageId: eo,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, B.C5)({ emoji: e.emoji, location: { ...e9, object: eS.ZSU.EMOJI } });
                },
            }),
            tp = s.useCallback(() => {
                (c(), Q?.());
            }, [c, Q]),
            {
                getItemProps: tI,
                getRowProps: tA,
                gridContainerProps: ty,
                handleGridContainerKeyDown: tx,
                isUsingKeyboardNavigation: tS,
            } = (function (e) {
                let {
                        analyticsLocation: t,
                        pickerIntention: n,
                        columnCounts: i,
                        onSelectEmoji: l,
                        onSelectPackEmoji: r,
                        emojiGrid: o,
                        emojiList: a,
                        channelGuildId: c,
                        isBurstReaction: m,
                    } = e,
                    f = (0, d.bG)([_.Ay], () => _.Ay.getDisambiguatedEmojiContext(c), [c]),
                    g = s.useCallback(
                        (e, i) => {
                            if (e.type === ey.bm.EMOJI) {
                                if (e.emoji.type === N.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (f.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, h.Sw)(e.emoji)
                                        : ((0, B.C5)({ emoji: e.emoji, location: { ...t, object: eS.ZSU.EMOJI } }),
                                          (0, h.V4)(e.emoji)));
                                let s = {
                                    page: null != c ? eS.liQ.GUILD_CHANNEL : eS.liQ.DM_CHANNEL,
                                    section: eS.JJy.EMOJI_PICKER_POPOUT,
                                    object: eS.ZSU.EMOJI,
                                };
                                (m &&
                                    (s = {
                                        page: null != c ? eS.liQ.GUILD_CHANNEL : eS.liQ.DM_CHANNEL,
                                        section: eS.JJy.EMOJI_PICKER_POPOUT,
                                        object: eS.ZSU.EMOJI,
                                    }),
                                    (0, B._7)({
                                        emoji: e.emoji,
                                        location: s,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === ex.tm.NEWLY_ADDED_EMOJI &&
                                            T.A.isNewerThanLastSeen(c, e.emoji.id),
                                    }),
                                    l({ emoji: e.emoji, willClose: !i.shiftKey, isBurst: m }));
                            }
                        },
                        [l, r, c, n, f, t, m],
                    ),
                    {
                        gridDispatch: E,
                        getItemProps: p,
                        getRowProps: I,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: y,
                        isUsingKeyboardNavigation: x,
                    } = (0, M.Ff)({
                        columnCounts: i,
                        gridNavigatorId: ex.lq,
                        itemGrid: o,
                        itemList: a,
                        onGridNavigatorItemSelect: g,
                        onGridNavigatorPositionChange: ns,
                    });
                return (
                    s.useEffect(
                        () =>
                            L.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: i } = e;
                                    i !== w.t.GRID_NAVIGATOR_EVENT && E({ type: u.n.SET_FOCUSED_POSITION, x: t, y: n });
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
                pickerIntention: i,
                analyticsLocation: e9,
                columnCounts: tm,
                onSelectEmoji: q,
                onSelectPackEmoji: tE,
                emojiGrid: td,
                emojiList: eT,
                channelGuildId: eW,
                isBurstReaction: eQ,
            });
        (((e, t) => {
            let [n, i] = s.useState(null);
            (s.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                s.useEffect(() => {
                    i(L.Om.getState().activeCategoryIndex);
                }, [e]));
        })(Y, eT),
            s.useLayoutEffect(() => {
                ej && ek.current?.focus();
            }, [Y, tt, ek, ej]),
            (t = s.useRef(eM)),
            s.useEffect(() => {
                (ej && t.current && !eM && ek.current?.focus(), (t.current = eM));
            }, [ej, eM, ek]),
            s.useEffect(() => {
                ee || (0, P.Ri)("");
            }, [ee]),
            s.useEffect(
                () => (
                    H.default.track(eS.HAw.OPEN_POPOUT, {
                        type: e5 ?? "Emoji Picker",
                        guild_id: eW,
                        location: e4,
                        ...(0, x.dI)(r),
                    }),
                    () => {
                        (nr.cancel(), no.cancel());
                    }
                ),
                [e5, eW, e4, r],
            ),
            (0, I.Ay)(() => ((0, B.V$)({ intention: i, location: e9 }), (eb.current = eR), L.Om.resetStoreState)),
            s.useEffect(() => () => (0, U.sF)(U._2.FAVORITE_EMOJI_TOOLTIP), []),
            s.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = L.Om.getState().inspectedExpressionPosition;
                td[t]?.[e] == null && 0 !== e && L.Om.setInspectedExpressionPosition(0, 0);
            }, [td]),
            s.useEffect(() => {
                if (("" === eb.current && "" !== eR && (0, B.EG)(e9, i), "" !== eR && eb.current !== eR)) {
                    let e = L.Om.getAnalyticsId();
                    0 === ti
                        ? nr({ location: e9, searchQuery: eR, intention: i, loadId: e })
                        : no({
                              totalResults: ti,
                              numEmojiLocked: tn?.locked.length ?? 0,
                              location: e9,
                              searchQuery: eR,
                              intention: i,
                              loadId: e,
                          });
                }
                eb.current = eR;
            }, [eR, e9, ti, tn, i]));
        let tj = es ?? ($ ? "div" : g.l),
            tC = null != to;
        function t_(e, t) {
            tE(e, { ...t, isBurst: eQ });
        }
        eN?.type === ey.a2.PREMIUM
            ? (n = (0, l.jsx)(ne.default, {
                  onUpsellClicked: tp,
                  emojiDescriptor: eN.emojiDescriptor,
                  pickerIntention: i,
                  analyticsLocation: e9,
                  onClose: () => ev(null),
                  channel: r,
              }))
            : eN?.type === ey.a2.ROLE_SUBSCRIPTION &&
              (n = (0, l.jsx)(D.A, { onClose: () => ev(null), guildId: eN.guildId, emojiId: eN.emojiId }));
        let tN = (0, A.A)((e, t, n) => {
                t_(
                    {
                        type: ey.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: f,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: ex.s.PACK,
                        subCategory: ex.tm.NONE,
                    },
                    n,
                );
            }),
            tv = (0, l.jsx)(e7, {
                channel: r,
                pickerIntention: i,
                emojiListRef: eT,
                onKeyDown: (e) => {
                    (tx?.(e), eA?.(e));
                },
                searchBarRef: ek,
                onFocus: eI,
                autoFocus: ej,
                accessory: eC,
                headerClassName: en,
                diversitySurrogate: tt,
                isBurstReaction: ez,
                onBurstReactionToggle: function () {
                    (eX(!ez), ek.current?.focus());
                },
                burstToggleRef: eZ,
                renderHeader: ec,
                showAddEmojiButton: ef,
                closePopout: c,
            }),
            tb = [];
        _.Ay.hasFavoriteEmojis(eW) || tb.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tR = (0, l.jsxs)(s.Fragment, {
                children: [
                    $ ? tv : null,
                    (0, l.jsxs)("div", {
                        className: e6.uK,
                        ref: eO,
                        children: [
                            (0, l.jsxs)("div", {
                                children: [
                                    (0, l.jsx)(t9.A, { channel: r, closePopout: c }),
                                    (0, l.jsx)(C.Ay, {
                                        contentTypes: tb,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, l.jsx)(eH.A, { markAsDismissed: () => n(ea.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            er
                                ? null
                                : (0, l.jsx)("div", {
                                      className: e6.Iy,
                                      id: ex.lq,
                                      ...ty,
                                      children: tC
                                          ? (0, l.jsx)(t6, {
                                                collapsedSections: ts,
                                                diversitySurrogate: tt,
                                                emojiGrid: td,
                                                emojiListRef: eT,
                                                emojiSize: f,
                                                getEmojiItemProps: tI,
                                                getEmojiRowProps: tA,
                                                gridWidth: to,
                                                isUsingKeyboardNavigation: tS,
                                                onEmojiSelect: t_,
                                                onRemovePack: e$,
                                                onViewEmojiPacks: eL ? eU : void 0,
                                                showEmojiPacksDiscovery: eK,
                                                onDismissEmojiPacksDiscovery: eV,
                                                setUpsellConfigs: ev,
                                                rowCount: td.length,
                                                rowCountBySection: ta,
                                                sectionDescriptors: tu,
                                                setCollapsedSections: tr,
                                                channelGuildId: eW,
                                                messageId: eo,
                                                isBurstReaction: eQ,
                                                listHeaderClassName: eu,
                                            })
                                          : null,
                                  }),
                        ],
                    }),
                    (0, l.jsx)(tc, { emojiGrid: td, className: e6.qV, guildId: eW, pickerIntention: i, channel: r }),
                    n,
                    i === e8.EmojiIntention.REACTION
                        ? (0, l.jsx)(X.A, { targetElementRef: eZ, shouldShow: ez && !eY, onDismiss: () => eX(!1) })
                        : null,
                ],
            }),
            tO = (0, l.jsx)(E.A, {
                ...e9,
                children: (0, l.jsxs)(tj, {
                    id: ex.Do,
                    "aria-labelledby": $ && !eM ? ex.k1 : void 0,
                    role: $ && !eM ? "tabpanel" : void 0,
                    className: o()(e6.iE, { [e6.r6]: $, [e6.cB]: eQ }),
                    children: [
                        $ || eM ? null : tv,
                        (0, l.jsx)("div", {
                            className: o()(e6.Fb, et, { [e6.eW]: eM && !$ }),
                            onScroll: ni,
                            children: eM ? (0, l.jsx)(R.A, { onBack: () => eD?.(!1), onSelectEmoji: tN }) : tR,
                        }),
                        er || eM
                            ? null
                            : (0, l.jsx)(eJ, {
                                  className: o()(e6.jv, ed),
                                  emojiListRef: eT,
                                  sectionDescriptors: tu,
                                  intention: i,
                                  bypassPremiumEmojiEntitlement: eg,
                                  channel: r,
                                  fallbackGuildId: eW,
                                  showOnlyUnicode: em,
                                  pinnedPacks: eB,
                                  onViewEmojiPacks: eL ? eU : void 0,
                                  showEmojiPacksDiscovery: eK,
                                  onDismissEmojiPacksDiscovery: eF,
                              }),
                    ],
                }),
            });
        return (0, l.jsx)(S.f5, { value: te, children: tO });
    });
