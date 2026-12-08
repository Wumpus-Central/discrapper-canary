(n.r(t), n.d(t, { EmojiPickerContainerContext: () => nl, default: () => nd }), n(321073));
var i,
    l = n(477900),
    s = n(582128),
    r = n(503698),
    o = n.n(r),
    a = n(649852),
    c = n.n(a),
    u = n(788413),
    d = n(855986),
    m = n(554146),
    f = n(319060),
    h = n(305866),
    g = n(554375),
    E = n(820284),
    p = n(212245),
    I = n(964486),
    A = n(765548),
    x = n(793574),
    y = n(149468),
    _ = n(688810),
    j = n(263775),
    N = n(379848),
    C = n(121681),
    S = n(770335),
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
    G = n(778705),
    F = n(253932),
    K = n(808728),
    J = n(287809),
    V = n(129230),
    H = n(474090),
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
    ec = n(997758),
    eu = n(792996),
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
var eh = n(318845),
    eg = n(407698),
    eE = n(941971),
    ep = n(531685),
    eI = n(535622),
    eA = n(724511),
    ex = n(484333),
    ey = n(732139),
    e_ = n(652215),
    ej = n(698279);
let eN = "expression-guild-",
    { itemIdForIndex: eC } = (0, eh.J)(eN),
    eS = `${eN}view-emoji-packs`,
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
        h = (0, Q.rm)(eC(n)),
        g = a.type === ey.s.GUILD || a.type === ey.s.PACK ? null : a.id,
        E = t === n,
        p = !d && u,
        I = a.type === ey.s.GUILD ? a.guild : null,
        A = a.type === ey.s.PACK ? a.pack : null,
        x = (0, l.jsxs)(ee.D, {
            innerRef: m,
            ...h,
            "aria-label": a.type === ey.s.PACK ? a.pack.name : (0, B.wt)(a, I),
            className: o()({
                [em.ZG]: null != I,
                [em.td]: null != A,
                [em.Q0]: null != A && E,
                [em.Bj]: null == I && null == A,
                [em.s6]: null == I && null == A && E,
                [em.xg]: a.type === ey.s.RECENT,
            }),
            onClick: () => {
                (null != I &&
                    V.default.track(e_.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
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
                a.type === ey.s.GUILD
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
                null == I && null != g
                    ? (0, l.jsx)(eI.A, { categoryId: g, className: em.Yl, height: eR, width: eR, size: "custom" })
                    : null,
            ],
        }),
        y = r[n + 1],
        _ = r[n - 1],
        j = null != A && null != _ && _.type !== ey.s.PACK,
        N = null != A && y?.type !== ey.s.PACK,
        C = null != y && a.type === ey.s.GUILD && y.type !== ey.s.GUILD;
    return null != I
        ? (0, l.jsxs)(s.Fragment, {
              children: [
                  (0, l.jsx)(eg.Q, { guild: I, children: x }),
                  C ? (0, l.jsx)("hr", { className: em.ny }, "separator") : null,
              ],
          })
        : null != A
          ? (0, l.jsxs)(s.Fragment, {
                children: [
                    j ? (0, l.jsx)("hr", { className: em.ny }) : null,
                    (0, l.jsx)(et.m, { ariaHidden: !0, position: "right", text: A.name, children: x }),
                    N ? (0, l.jsx)("hr", { className: em.ny }) : null,
                ],
            })
          : x;
}
let eJ = (e) => {
    let {
            className: t,
            emojiListRef: n,
            sectionDescriptors: i,
            intention: r,
            channel: a,
            fallbackGuildId: c,
            showOnlyUnicode: u = !1,
            pinnedPacks: m,
            onViewEmojiPacks: f,
            showEmojiPacksDiscovery: h,
            onDismissEmojiPacksDiscovery: g,
        } = e,
        E = L.Om.useStore((e) => e.activeCategoryIndex),
        I = (0, ex.cr)({ sectionDescriptors: i, emojiListRef: n }),
        A = (0, p.p)(),
        x = (0, B.ss)(r, a, { guildId: a?.guild_id ?? c }),
        y = s.useMemo(() => (0, Z.t)(u ? (0, B.CQ)() : x, m), [x, m, u]),
        _ = s.useRef(null),
        j = (0, d.bG)([ep.A], () => ep.A.isFocused()),
        N = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion, []),
        C = s.useMemo(
            () =>
                Y().memoize(
                    (e, t) => {
                        let n = y[t];
                        if (null != n)
                            return (0, l.jsx)(
                                eK,
                                {
                                    activeIndex: E,
                                    analyticsContext: A,
                                    categories: y,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: I,
                                    isWindowFocused: j,
                                    useReducedMotion: N,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [E, A, y, I, j, N],
        ),
        S = s.useMemo(() => [8, 8, 0, 8], []),
        v = null != f ? eF : 0,
        b = s.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, l.jsx)(
                        ef,
                        { listItemId: eS, onClick: f, showDiscoveryDot: h, onDismissDiscovery: g },
                        "view-emoji-packs",
                    );
                };
        }, [f, h, g]),
        R = s.useCallback(
            (e, t) => {
                let n = y[t];
                if (n.type === ey.s.RECENT) return ew;
                if (n.type === ey.s.PACK) {
                    let e = y[t - 1],
                        n = y[t + 1];
                    return eD + (Number(null != e && e.type !== ey.s.PACK) + Number(n?.type !== ey.s.PACK)) * eM;
                }
                if (n.type === ey.s.GUILD) {
                    let e = y[t + 1];
                    return null != e && e.type !== ey.s.GUILD ? eU : eD;
                }
                return eG;
            },
            [y],
        ),
        {
            nonUnicodeCategoryCount: O,
            firstUnicodeCategoryIndex: T,
            firstUnicodeCategoryOffsetTop: k,
            rowCountBySection: P,
        } = s.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                i = 0;
            y.forEach((l) => {
                l.type === ey.s.GUILD || l.type === ey.s.PACK
                    ? ((t += 1), (n += 1))
                    : l.type === ey.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let l = [e, n, i],
                s = y.some((e) => e.type === ey.s.PACK) ? (y[0]?.type === ey.s.PACK ? 1 : 2) : 0,
                r = v + ew + t * eD + eU + s * eM;
            return {
                nonUnicodeCategoryCount: t,
                firstUnicodeCategoryIndex: t,
                firstUnicodeCategoryOffsetTop: r,
                rowCountBySection: l,
            };
        }, [y, v]),
        [w, M] = s.useState(!0);
    s.useLayoutEffect(() => {
        M(O >= 7);
    }, [O]);
    let D = s.useCallback(
            (e) => {
                let t = _.current?.getListDimensions();
                null == t || (e + t.height - eL >= k ? M(!1) : M(!0));
            },
            [k],
        ),
        U = s.useCallback(
            (e) => {
                (e(T), _.current?.scrollTo(k));
            },
            [k, T],
        ),
        G = s.useCallback(
            (e, t) => {
                let n = y[e];
                if (null == n) return 0;
                let i = w ? ek : 0;
                if (n.type === ey.s.RECENT) return t ? 0 : eO;
                if (n.type === ey.s.PACK) return t ? i : eb;
                if (n.type === ey.s.GUILD) {
                    let n = y[e + 1];
                    return null != n && n.type !== ey.s.GUILD ? (t ? eL + -2 * eP + eb + i : eb) : t ? i : eb;
                }
                return t ? eb + i : 2 * eb;
            },
            [y, w],
        ),
        F = s.useMemo(
            () =>
                function (e, t) {
                    return (0, l.jsx)(s.Fragment, { children: t }, e);
                },
            [],
        ),
        K = w ? "shortcut" : "hiddenshortcut";
    return (0, l.jsx)(eh.A, {
        categoryListRef: _,
        expressionsListRef: n,
        className: t,
        store: L.Om,
        categories: y,
        listPadding: S,
        onScroll: D,
        renderCategoryListItem: C,
        renderSection: F,
        rowCount: y.length,
        categoryHeight: R,
        getScrollOffsetForIndex: G,
        rowCountBySection: P,
        navId: "emoji-picker-categories",
        itemIdPrefix: eN,
        renderListHeader: b,
        listHeaderHeight: v,
        children: (e) =>
            O >= 7 &&
            (0, l.jsx)(
                ee.D,
                {
                    "aria-hidden": !w,
                    "aria-label": eu.intl.string(eu.t.dT0ctw),
                    className: o()(em.KB, { [em.h_]: !w }),
                    tabIndex: w ? 0 : -1,
                    onClick: () => U(e),
                    children: (0, l.jsx)(en.ReactionIcon, {
                        size: "custom",
                        color: "currentColor",
                        height: eR,
                        width: eR,
                    }),
                },
                K,
            ),
    });
};
var eV = n(624751),
    eH = n(156150),
    e$ = n(717421),
    eB = n(343032),
    eW = n(683063),
    ez = n(448645),
    eX = n(748798);
let eZ = { tension: 750, mass: 2.5, friction: 70 };
function eq(e) {
    let { checked: t, onClick: n, buttonRef: i } = e,
        r = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion),
        a = J.default.getCurrentUser(),
        c = null != a && !(0, ez.TW)(a),
        u = c ? [] : [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP],
        [f, h] = (0, j.kn)(u),
        [g, E] = s.useState(!1),
        [p, I] = (0, e$.z)(() => ({})),
        A = (0, eH.animated)(eB.SuperReactionIcon);
    s.useEffect(() => {
        let e = f === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP;
        e && (h(ea.i.DISMISS), setTimeout(() => E(e), 200));
    }, [f, h]);
    let x = g ? eu.intl.string(eu.t["Osi/uy"]) : t && !c ? eu.intl.string(eu.t["5cRA/b"]) : eu.intl.string(eu.t.buV4av),
        y = g ? eu.intl.string(eu.t.ORK94p) : void 0;
    return (0, l.jsx)(eW.u, {
        position: "top",
        title: y,
        body: x,
        asset: (0, l.jsx)(er.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: g,
        children: (0, l.jsx)(ee.D, {
            innerRef: i,
            "aria-label": x,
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
        d = (0, e1.Us)() === e_.BRT.OVERLAY,
        m = c || o,
        f = s.useCallback(
            async (e, i, l) => {
                (u(!0),
                    n(),
                    await (0, eQ.f)({
                        userImage: { data: e, file: i, image: l },
                        guildId: t?.guild_id ?? null,
                        analyticsLocation: {
                            section: e_.JJy.EXPRESSION_PICKER,
                            page: t?.guild_id != null ? e_.liQ.GUILD_CHANNEL : e_.liQ.DM_CHANNEL,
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
                        (y.Ay.trackWithMetadata(e_.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
                            guild_id: t?.guild_id ?? null,
                            channel_id: t?.id ?? null,
                            location_section: e_.JJy.EXPRESSION_PICKER,
                            location_page: t?.guild_id != null ? e_.liQ.GUILD_CHANNEL : e_.liQ.DM_CHANNEL,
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
let e9 = function (e) {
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
            onBurstReactionToggle: h,
            burstToggleRef: g,
            renderHeader: E,
            showAddEmojiButton: p = !0,
            closePopout: I,
        } = e,
        A = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(e4.A, {
                    emojiListRef: r,
                    gridNavigatorId: ey.lq,
                    onKeyDown: a,
                    ref: d,
                    onFocus: c,
                    autoFocus: u,
                    defaultSearchPlaceholder: (0, B.wT)(i, f),
                }),
                i === e8.EmojiIntention.REACTION ? (0, l.jsx)(eq, { checked: f, onClick: h, buttonRef: g }) : null,
                n ?? (0, l.jsx)(e5.A, { searchBarRef: d, className: e6.fx, selectedSurrogate: m }),
                i !== e8.EmojiIntention.NO_CUSTOM_EMOJI && p ? (0, l.jsx)(e3, { channel: t, closePopout: I }) : null,
            ],
        });
    return (0, l.jsx)("div", { className: o()(e6.wx, s), children: null != E ? E(A) : A });
};
var e7 = n(462887),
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
        case ex.bm.EMOJI:
            t = f?.emoji;
            break;
        case ex.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: f?.guildId, allNamesString: f?.name };
            break;
        default:
            t = null;
    }
    let h = (0, d.bG)([tl.A], () => (null !== t && t.type === S.i.GUILD ? tl.A.getGuild(t.guildId) : null), [t]),
        g = (0, d.bG)([tt.A], () => (null !== t && t.type === S.i.PACK ? tt.A.getPack(t.packId) : null), [t]),
        E = (0, d.bG)([ep.A], () => ep.A.isFocused()),
        p = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion, []),
        I = F.Sf.useSetting(),
        A = (0, B.O7)(a, ta(t) ? t : null),
        x = (0, d.bG)([C.Ay], () => C.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: y } = (0, z.A)(a, c),
        _ = f?.type === ex.bm.EMOJI ? f.subCategory : ey.tm.NONE;
    if (
        (s.useEffect(() => {
            let e = Date.now();
            return () => {
                Date.now() - e >= 250 &&
                    ta(t) &&
                    _ !== ey.tm.NONE &&
                    (_ === ey.tm.NEWLY_ADDED_EMOJI &&
                        null !== t &&
                        t.type === S.i.GUILD &&
                        (0, k.mz)(t.guildId, y[0].id),
                    null != m.source &&
                        (0, B.yB)({
                            emoji: t,
                            subCategory: _,
                            position: f.columnIndex + 1,
                            newlyAddedHighlight: _ === ey.tm.NEWLY_ADDED_EMOJI && T.A.isNewerThanLastSeen(a, t.id),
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
                    ? (0, l.jsx)("img", { className: to.Kk, src: (0, e7.M)(r) ? o : a, alt: "" })
                    : (0, l.jsx)("img", { className: to.Kk, src: (0, e7.M)(r) ? t : i, alt: "" });
            }
        })(t, { allowAnimatedEmoji: I, sectionsExpandedFromThreeRows: x, theme: ti.A.theme }),
        N =
            null != h
                ? (0, l.jsx)(eA.A, { className: to.__invalid_guildIcon, guild: h, shouldAnimate: !p && E })
                : null;
    i =
        "EXPAND_OR_COLLAPSE_EMOJI" === t.type
            ? x.has(t.guildId)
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
    })({ inspectedEmoji: t, channel: u, guildId: a, intention: c, guild: h, pack: g });
    return (0, l.jsx)(tn.A, {
        className: r,
        graphicPrimary: j,
        graphicSecondary: N,
        titlePrimary: i,
        titleSecondary: v,
        isFavorite: A,
        emojiSubCategory: _,
    });
});
n(30146);
var tu = n(607399),
    td = n(393001),
    tm = n(123292),
    tf = n(646514),
    th = n(765178),
    tg = n(331322),
    tE = n(537652),
    tp = n(962125),
    tI = n(856459),
    tA = n(240864),
    tx = n(286509),
    ty = n(526292),
    t_ = n(89366),
    tj = n(694080),
    tN = n(82498),
    tC = n(202639),
    tS = n(414872),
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
    tV = Y().memoize(
        (e) => `${e * e8.he.DiversityPerRow}px ${e * Math.ceil(tw.Ay.numDiversitySprites / e8.he.DiversityPerRow)}px`,
    ),
    tH = s.memo(function (e) {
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
                              (s = tV(i)),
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
            size: h,
            surrogateCodePoint: g,
            allowAnimatedEmoji: E,
            selectedItemClassName: p,
            inNitroLockedSection: I,
            ref: A,
            ...x
        } = e,
        y = (0, d.bG)([tl.A], () => (n.type === S.i.GUILD ? tl.A.getGuild(n.guildId) : void 0), [n]);
    return (0, l.jsx)(tb.vN, {
        children: (0, l.jsx)("button", {
            ...x,
            className: o()(t$._X, { [t$.lG]: s, [t$.Lh]: r, [t$.Bx]: a, [p ?? ""]: a, [t$.TV]: u }),
            "data-type": w.g.EMOJI,
            "data-id": n.id,
            "data-name": n.name,
            "data-surrogates": "surrogates" in n ? n.surrogates : null,
            "data-animated": n.animated ? "true" : null,
            ref: A,
            children: (0, l.jsx)(tH, {
                "aria-label":
                    ((t = (0, tr.N)(n)),
                    (y?.name != null &&
                        (t = eu.intl.formatToPlainString(eu.t["nXv4/B"], { names: t, guildName: y.name })),
                    i)
                        ? eu.intl.formatToPlainString(eu.t["9FI9Z0"], { names: t })
                        : t),
                columnIndex: m,
                rowIndex: f,
                emoji: n,
                size: h,
                surrogateCodePoint: g,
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
            showEmojiFavoriteTooltip: h,
            surrogateCodePoint: g,
            selectedItemClassName: E,
            getEmojiItemProps: p,
            isMediumSize: I,
            isLargeSize: A,
            pulseItemKey: x,
            allowAnimatedEmoji: y,
            setPulseItemKey: _,
            messageId: j,
            isBurstReaction: N,
            rowPosition: v,
            inNitroLockedSection: b,
        } = e,
        [R, O] = s.useState(""),
        T = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion),
        k = (0, d.bG)([C.Ay], () => C.Ay.getDisambiguatedEmojiContext(a), [a]),
        L = s.useRef(null),
        { emoji: P, size: w, isDisabled: M, columnIndex: D } = t;
    function G() {
        m.current || f.current || c(t);
    }
    let { ref: F, tabIndex: K, onFocus: J, ...V } = p(D, o) ?? {},
        H =
            R !== `${D}:${o}`
                ? (0, l.jsx)(tB, {
                      ref: F,
                      emoji: P,
                      isFavorite: k.isFavoriteEmojiWithoutFetchingLatest(P),
                      isLargeSize: A,
                      isMediumSize: I,
                      isInspected: r,
                      isDisabled: M,
                      showPulse: x === i,
                      allowAnimatedEmoji: y,
                      onFocus: J ?? G,
                      onMouseMove: G,
                      onClick: (e) => {
                          if (
                              null != L.current &&
                              null != v &&
                              null != j &&
                              !e.shiftKey &&
                              null != P.name &&
                              N &&
                              !T &&
                              y
                          ) {
                              let e = null == P.id ? tw.Ay.convertNameToSurrogate(P.name) : P.name,
                                  t = L.current.getBoundingClientRect();
                              ((t.x = v.x + (D + 1) * w), O(`${D}:${o}`), (0, tM.h)(j, e, P.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || f.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !C.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(P) &&
                                  _(i),
                                  (0, U.sF)(U._2.FAVORITE_EMOJI_TOOLTIP),
                                  u(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                          })(e);
                      },
                      onContextMenu: function (e) {
                          (0, tP.L3)(e, async () => {
                              let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                  n.bind(n, 233503),
                              );
                              return (t) => (0, l.jsx)(e, { ...t, showFavoriteOnly: P.type === S.i.PACK });
                          });
                      },
                      tabIndex: K,
                      columnIndex: D,
                      rowIndex: o,
                      size: w,
                      surrogateCodePoint: g,
                      selectedItemClassName: E,
                      inNitroLockedSection: b,
                  })
                : null;
    return (0, s.createElement)(
        "li",
        { ...V, key: i, ref: L },
        h
            ? (0, l.jsx)(et.m, {
                  text: eu.intl.formatToPlainString(eu.t.glqNsf, { key: (0, tD.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: H,
              })
            : H,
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
            rowIndex: h,
            allowAnimatedEmoji: g,
            showEmojiFavoriteTooltip: E,
            channelGuildId: p,
            category: I,
            selectedItemClassName: A,
            messageId: x,
            isBurstReaction: y,
            inNitroLockedSection: _,
            handleScrollUpOnSectionCollapse: j,
        } = e,
        N = n(619508),
        C = n(404828),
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
    let J = i === ey.as.LARGE,
        H = i === ey.as.MEDIUM;
    function $(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case ex.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: i } = e,
                    c = D.rowIndex === n && D.columnIndex === i,
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, e7.M)(w)
                                ? O
                                : P
                            : (0, e7.M)(w)
                              ? N
                              : C
                        : c
                          ? (0, e7.M)(w)
                              ? R
                              : k
                          : (0, e7.M)(w)
                            ? v
                            : b,
                    g = eu.intl.string(e.sectionCollapsedToThreeRows ? eu.t.NZI2Zk : eu.t["/K2RDH"]);
                return (function () {
                    let {
                            onMouseEnter: n,
                            onMouseLeave: i,
                            handleSelect: r,
                            icon: c,
                            ariaLabel: d,
                            shouldShowRoundHighlight: g,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { visibleRowIndex: E, columnIndex: p } = e,
                        { ref: I, tabIndex: x, onFocus: y, ..._ } = u(p, h) ?? {},
                        j = D.rowIndex === E && D.columnIndex === p;
                    function N() {
                        m.current || f.current || a(e);
                    }
                    return (0, s.createElement)(
                        "li",
                        { ..._, key: t },
                        (0, l.jsx)(tb.vN, {
                            children: (0, l.jsx)("button", {
                                "aria-label": d,
                                ref: I,
                                className: o()(t$._X, {
                                    [t$.lG]: J,
                                    [t$.Lh]: H,
                                    [t$.Bx]: j && !g,
                                    [A ?? ""]: j,
                                    [t$.TV]: G === t,
                                }),
                                onFocus: y ?? N,
                                onMouseOver: N,
                                onMouseEnter: n,
                                onMouseLeave: i,
                                onClick: r,
                                tabIndex: x,
                                children: c,
                            }),
                        }),
                    );
                })({
                    handleSelect: function (t) {
                        e.type !== ex.bm.EXPAND_OR_COLLAPSE_EMOJIS ||
                            (t.stopPropagation(),
                            m.current ||
                                f.current ||
                                (r(e, { isFinalSelection: !0, toggleFavorite: !1 }),
                                (0, tT.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                V.default.track(e_.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, l.jsx)("img", { className: t$.Kk, src: d, alt: "" }),
                    ariaLabel: g,
                    shouldShowRoundHighlight: !0,
                });
            }
            case ex.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: i } = e,
                    s = D.rowIndex === i && D.columnIndex === n;
                return (0, l.jsx)(
                    tW,
                    {
                        rowIndex: h,
                        descriptor: e,
                        emojiItemKey: t,
                        isInspected: s,
                        isScrolling: m,
                        isUsingKeyboardNavigation: f,
                        surrogateCodePoint: c,
                        allowAnimatedEmoji: g,
                        selectedItemClassName: A,
                        onSelect: r,
                        onInspect: a,
                        channelGuildId: p,
                        getEmojiItemProps: u,
                        isMediumSize: H,
                        isLargeSize: J,
                        pulseItemKey: G,
                        setPulseItemKey: F,
                        showEmojiFavoriteTooltip: E,
                        messageId: x,
                        isBurstReaction: y,
                        rowPosition: K?.current?.getBoundingClientRect(),
                        inNitroLockedSection: _,
                    },
                    t,
                );
            }
        }
    }
    function B(e) {
        return (0, l.jsx)("ul", {
            ...d(h),
            className: o()(t$.ND, { [t$.HO]: J, [t$.X$]: H }),
            ref: K,
            children: e.map($),
        });
    }
    if (I !== ey.s.TOP_GUILD_EMOJI) return B(t);
    let W = t.filter(
            (e) =>
                e.subCategory === ey.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === ey.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === S.i.GUILD &&
                    !T.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        z = t.filter(
            (e) =>
                e.subCategory === ey.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === S.i.GUILD &&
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
                              className: o()(t$.lD, { [t$.EI]: J, [t$.qU]: H, [t$.Wk]: W.length > 0 }),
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
                showEmojiPacksDiscovery: h,
                onDismissEmojiPacksDiscovery: g,
                setUpsellConfigs: E,
                sectionDescriptors: I,
                rowCountBySection: A,
                collapsedSections: y,
                setCollapsedSections: j,
                getEmojiItemProps: N,
                getEmojiRowProps: C,
                rowCount: S,
                isUsingKeyboardNavigation: b,
                channelGuildId: R,
                messageId: O,
                isBurstReaction: T,
                listHeaderClassName: k,
            } = e,
            D = +!!(0, v.H)("emoji_picker_list"),
            G = (0, P.RQ)((e) => e.searchQuery),
            K = "" !== G,
            $ = h && null != f,
            W = 0;
        $ && (W = K ? t8 : t4);
        let z = s.useCallback(
                (e) => {
                    (a.current?.scrollTo(0), g(e));
                },
                [a, g],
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
            et = (0, H.ki)(ee),
            { location: en } = (0, p.p)(),
            { analyticsLocations: ei } = (0, _.Ay)(),
            [el, es] = s.useState(0),
            [eo, ea] = s.useState(!1),
            {
                listPadding: ed,
                renderRow: em,
                renderSection: ef,
                renderSectionHeader: eh,
                renderSectionFooter: eg,
                sectionMarginBottom: eE,
                sectionHeaderHeight: ep,
                sectionFooterHeight: eN,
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
                        getEmojiItemProps: h,
                        getEmojiRowProps: g,
                        isScrolling: E,
                        isUsingKeyboardNavigation: I,
                        allowAnimatedEmoji: A,
                        channelGuildId: x,
                        messageId: y,
                        isBurstReaction: _,
                        listHeaderClassName: j,
                        activeSectionIndex: N,
                        emojiListRef: C,
                        hasListHeader: S,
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
                                    V.default.track(e_.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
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
                            i = e.type === ex.bm.EMOJI ? (0, tr.N)(e.emoji) : e.name;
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
                                        getEmojiItemProps: h,
                                        getEmojiRowProps: g,
                                        isScrolling: E,
                                        isUsingKeyboardNavigation: I,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: M,
                                        channelGuildId: x,
                                        category: s.sectionId,
                                        selectedItemClassName: tq.__invalid_selectedItem,
                                        messageId: y,
                                        isBurstReaction: _,
                                        inNitroLockedSection: s.isNitroLocked,
                                        handleScrollUpOnSectionCollapse: function () {
                                            C.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [i, m, r, R, P, a, h, g, E, I, A, M, x, y, _, C],
                    );
                s.useEffect(() => () => D.cache?.clear?.(), [D]);
                let G = s.useMemo(
                        () =>
                            Y().memoize((e) => {
                                let n = m[e];
                                if (null == n) return;
                                let { guild: i, pack: s, categoryId: r, type: a, sectionId: u } = n;
                                if (a === ey.s.SEARCH_RESULTS) return;
                                let d = (function (e) {
                                        let { type: t, guild: n, categoryId: i } = e;
                                        return t === ey.s.PACK
                                            ? (0, l.jsx)(er.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === ey.s.GUILD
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
                                let h = N === e,
                                    g = n.isNitroLocked,
                                    E = g && !h,
                                    p = g && h,
                                    I =
                                        a === ey.s.PACK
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
                                    tx.A,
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
                        [m, t, k, j, N, c],
                    ),
                    F = (0, ty.k0)(),
                    K = s.useCallback(
                        (e, n) => {
                            let i = m[e],
                                s = T(e),
                                r = O(e),
                                a = i.type === ey.s.PACK && 0 === i.count;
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
                                    ? (0, l.jsx)(tS.a, {})
                                    : (0, l.jsx)(tS.A, {})
                                : O(e)
                                  ? (0, l.jsx)("div", { className: tq.pQ })
                                  : null,
                        [T, O, F],
                    ),
                    H = s.useCallback((e) => (T(e) ? 41 : 33 * !!O(e)), [T, O]),
                    $ = s.useCallback(
                        (e) =>
                            e === m.length - 1 ||
                            t.has(m[e]?.sectionId) ||
                            (m[e]?.type === ey.s.PACK && m[e]?.count === 0) ||
                            T(e) ||
                            O(e)
                                ? 0
                                : t3,
                        [t, m, T, O],
                    );
                return {
                    listPadding: s.useMemo(() => ["" === u || S ? tY : t1, tQ, t0, 0], [u, S]),
                    renderRow: D,
                    renderSection: K,
                    renderSectionHeader: G,
                    renderSectionFooter: J,
                    sectionMarginBottom: $,
                    sectionHeaderHeight: s.useCallback((e) => (m[e].type === ey.s.SEARCH_RESULTS ? 0 : t2), [m]),
                    sectionFooterHeight: H,
                };
            })({
                collapsedSections: y,
                diversitySurrogate: i,
                emojiGrid: r,
                emojiSize: c,
                onEmojiSelect: u,
                onRemovePack: m,
                searchQuery: G,
                sectionDescriptors: I,
                setCollapsedSections: j,
                getEmojiItemProps: N,
                getEmojiRowProps: C,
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
            eC = s.useCallback(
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
            eC(a.current?.getScrollerNode()?.scrollTop ?? 0);
        }, [a, eC, I, A, G, W]);
        let eS = (0, M.Fk)({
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
                    (eS(e),
                        eC(e),
                        t9({
                            emojiListRef: a,
                            sectionDescriptors: I,
                            scrollTop: e,
                            searchQuery: G,
                            setShowUpsell: ea,
                        }));
                },
                [eS, eC, a, I, G, ea],
            ),
            eb = I.length > 0;
        (s.useEffect(() => {
            eo &&
                (V.default.track(e_.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tX.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, tj.sq)(e_.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, tN.uq)(tX.e.EMOJI_PICKER_FLOATING_UPSELL)));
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
                        ? th.O.announce(eu.intl.string(eu.t.uZ4F2O), "polite")
                        : th.O.announce(eu.intl.string(eu.t.IxxiKF), "assertive"),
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
                          renderSectionHeader: eh,
                          renderSectionFooter: eg,
                          rowCount: S,
                          rowCountBySection: A,
                          rowHeight: c + 2 * t5,
                          sectionHeaderHeight: ep,
                          sectionMarginBottom: eE,
                          sectionFooterHeight: eN,
                          stickyHeaders: !0,
                          ref: a,
                      })
                    : $
                      ? (0, l.jsxs)(tg.B, {
                            className: tq.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [X(), (0, l.jsx)(tE.A, { message: eO, className: tq.XE })],
                        })
                      : (0, l.jsx)(tE.A, { message: eO, className: tq.BZ }),
                et || tu.Fr
                    ? null
                    : (0, l.jsx)(tC.d, {
                          showUpsell: eo,
                          text:
                              ((t = (0, ez.Dd)(tX.PremiumTypes.TIER_2)),
                              eu.intl.format(eu.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      E({ type: ex.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, t_.qD)()), (0, ez.LE)(n, tX.pe.TIER_2) ?? eu.intl.string(eu.t.BmJkbd)),
                          buttonAnalyticsObject: { section: e_.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(tv.l, {
                              size: "sm",
                              className: tq.ij,
                              location: x.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    t9 = Y().throttle(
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
var t7 = n(178898),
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
                emojiSize: f = ey.as.MEDIUM,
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
                ref: eh,
                isViewingEmojiPacks: eg,
                onViewEmojiPacksChange: eE,
            } = e,
            { onFocus: ep, onKeyDown: eI, autoFocus: eA = !0, accessory: ej } = el,
            eN = (0, d.bG)([K.A], () => (null != a ? K.A.getDefaultChannel(a) : null), [a]),
            [eC, eS] = s.useState(null),
            ev = s.useRef(""),
            eb = (0, P.RQ)((e) => e.searchQuery),
            eR = s.useRef(null),
            eO = s.useRef(null),
            eT = s.useRef(null),
            ek = (0, v.H)("emoji_picker") && !em && (0, Z.z)(i);
        s.useEffect(() => {
            ek && (0, b.Fp)();
        }, [ek]);
        let [eL, eP] = s.useState(!1),
            ew = ek && (eg ?? eL),
            eM = eE ?? eP,
            eD = s.useCallback(() => eM(!0), [eM]),
            [eU, eG] = (0, j.kn)(!ek || er || ew ? nu : nc),
            eF = eU === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eK = s.useCallback(
                (e) => {
                    (e === ea.i.USER_DISMISS && eT.current?.focus(), eG(e));
                },
                [eG],
            ),
            eH = s.useCallback((e) => {
                (eT.current?.focus(), (0, b.M5)(e));
            }, []),
            e$ = (0, O.A)(ek);
        null == r && null != eN && (r = eN);
        let eB = r?.getGuildId() ?? a ?? null,
            [eW, ez] = s.useState(!1),
            eX = s.useRef(null),
            eZ = J.default.getCurrentUser(),
            eq = (0, H.ki)(eZ),
            eY = eW && eq;
        s.useImperativeHandle(eh, () => ({ onPickerOpen: tf }));
        let { location: eQ } = (0, p.p)(),
            { page: e0, section: e1, object: e2, openPopoutType: e3, popoutLocation: e5 } = ei,
            e4 = s.useMemo(() => ({ ...eQ, section: e1 ?? e_.JJy.EMOJI_PICKER_POPOUT }), [eQ, e1]),
            { analyticsLocations: e7 } = (0, _.Ay)(x.A.EMOJI_PICKER),
            { diversitySurrogate: te } = (0, d.cf)([C.Ay], () => ({ diversitySurrogate: C.Ay.diversitySurrogate })),
            tt = (0, B.sL)(eb, r, i, em),
            tn = null == tt ? 0 : tt.locked.length + tt.unlocked.length,
            ti = F.iM.useSetting(),
            tl = s.useMemo(() => new Set(ti), [ti]),
            ts = s.useCallback((e) => {
                F.iM.updateSetting(Array.from(e));
            }, []),
            tr = (0, M.oV)({
                gridWrapperRef: eR,
                containerWidth: Y,
                showingEmptyState: ew,
                listPaddingLeft: nn,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: to,
                sectionDescriptors: ta,
                emojiGrid: tu,
                columnCounts: td,
            } = (0, ex.wu)({
                gridWidth: tr,
                fallbackGuildId: eB,
                channel: r,
                pickerIntention: i,
                emojiSearchResults: tt,
                collapsedSections: tl,
                emojiPaddingHorizontal: nt,
                emojiSpriteSize: f,
                pinnedPacks: e$,
                showOnlyUnicode: em,
            }),
            { newlyAddedEmojis: tm } = (0, z.A)(eB, i);
        (0, W.y)({ intention: i, isBurstReaction: eW, analyticsObject: e2 });
        let tf = s.useCallback(() => {
                let e = tm.length > 0 ? tm[0].id : null;
                ((0, k.uV)(eB, e), (0, W.A)({ intention: i, isBurstReaction: eW, analyticsObject: e2 }));
            }, [tm, eB, i, eW, e2]),
            th = s.useCallback(() => {
                (c(),
                    Q?.(),
                    (0, G.A)({
                        subscriptionTier: tX.pe.TIER_2,
                        analyticsLocations: [...e7, x.A.EMOJI_PACKS],
                        analyticsObject: { ...e4, object: e_.ZSU.EMOJI },
                    }));
            }, [e4, e7, c, Q]),
            tg = (0, ex.Mq)({
                pickerIntention: i,
                selectedChannel: r,
                fallbackGuildId: eB,
                closePopout: c,
                onSelectEmoji: q,
                setUpsellConfigs: (e) => {
                    e?.type === ex.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === S.i.PACK ? th() : eS(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eb
                        ? (0, B.Wf)({
                              emoji: e.emoji,
                              location: { ...e4, object: e_.ZSU.EMOJI },
                              searchQuery: eb,
                              isLocked: null != t,
                              intention: i,
                              messageId: eo,
                          })
                        : (0, B._7)({
                              emoji: e.emoji,
                              location: { ...e4, object: e2 ?? e_.ZSU.EMOJI, ...(null != e0 && { page: e0 }) },
                              pickerIntention: i,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === ey.tm.NEWLY_ADDED_EMOJI && T.A.isNewerThanLastSeen(eB, e.emoji.id),
                              isBurstReaction: eW,
                              messageId: eo,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, B.C5)({ emoji: e.emoji, location: { ...e4, object: e_.ZSU.EMOJI } });
                },
            }),
            tE = s.useCallback(() => {
                (c(), Q?.());
            }, [c, Q]),
            {
                getItemProps: tp,
                getRowProps: tI,
                gridContainerProps: tA,
                handleGridContainerKeyDown: tx,
                isUsingKeyboardNavigation: ty,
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
                    f = (0, d.bG)([C.Ay], () => C.Ay.getDisambiguatedEmojiContext(c), [c]),
                    h = s.useCallback(
                        (e, i) => {
                            if (e.type === ex.bm.EMOJI) {
                                if (e.emoji.type === S.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (f.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, g.Sw)(e.emoji)
                                        : ((0, B.C5)({ emoji: e.emoji, location: { ...t, object: e_.ZSU.EMOJI } }),
                                          (0, g.V4)(e.emoji)));
                                let s = {
                                    page: null != c ? e_.liQ.GUILD_CHANNEL : e_.liQ.DM_CHANNEL,
                                    section: e_.JJy.EMOJI_PICKER_POPOUT,
                                    object: e_.ZSU.EMOJI,
                                };
                                (m &&
                                    (s = {
                                        page: null != c ? e_.liQ.GUILD_CHANNEL : e_.liQ.DM_CHANNEL,
                                        section: e_.JJy.EMOJI_PICKER_POPOUT,
                                        object: e_.ZSU.EMOJI,
                                    }),
                                    (0, B._7)({
                                        emoji: e.emoji,
                                        location: s,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === ey.tm.NEWLY_ADDED_EMOJI &&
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
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: y,
                    } = (0, M.Ff)({
                        columnCounts: i,
                        gridNavigatorId: ey.lq,
                        itemGrid: o,
                        itemList: a,
                        onGridNavigatorItemSelect: h,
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
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: y,
                    }
                );
            })({
                pickerIntention: i,
                analyticsLocation: e4,
                columnCounts: td,
                onSelectEmoji: q,
                onSelectPackEmoji: tg,
                emojiGrid: tu,
                emojiList: eO,
                channelGuildId: eB,
                isBurstReaction: eY,
            });
        (((e, t) => {
            let [n, i] = s.useState(null);
            (s.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                s.useEffect(() => {
                    i(L.Om.getState().activeCategoryIndex);
                }, [e]));
        })(Y, eO),
            s.useLayoutEffect(() => {
                eA && eT.current?.focus();
            }, [Y, te, eT, eA]),
            (t = s.useRef(ew)),
            s.useEffect(() => {
                (eA && t.current && !ew && eT.current?.focus(), (t.current = ew));
            }, [eA, ew, eT]),
            s.useEffect(() => {
                ee || (0, P.Ri)("");
            }, [ee]),
            s.useEffect(
                () => (
                    V.default.track(e_.HAw.OPEN_POPOUT, {
                        type: e3 ?? "Emoji Picker",
                        guild_id: eB,
                        location: e5,
                        ...(0, y.dI)(r),
                    }),
                    () => {
                        (nr.cancel(), no.cancel());
                    }
                ),
                [e3, eB, e5, r],
            ),
            (0, I.Ay)(() => ((0, B.V$)({ intention: i, location: e4 }), (ev.current = eb), L.Om.resetStoreState)),
            s.useEffect(() => () => (0, U.sF)(U._2.FAVORITE_EMOJI_TOOLTIP), []),
            s.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = L.Om.getState().inspectedExpressionPosition;
                tu[t]?.[e] == null && 0 !== e && L.Om.setInspectedExpressionPosition(0, 0);
            }, [tu]),
            s.useEffect(() => {
                if (("" === ev.current && "" !== eb && (0, B.EG)(e4, i), "" !== eb && ev.current !== eb)) {
                    let e = L.Om.getAnalyticsId();
                    0 === tn
                        ? nr({ location: e4, searchQuery: eb, intention: i, loadId: e })
                        : no({
                              totalResults: tn,
                              numEmojiLocked: tt?.locked.length ?? 0,
                              location: e4,
                              searchQuery: eb,
                              intention: i,
                              loadId: e,
                          });
                }
                ev.current = eb;
            }, [eb, e4, tn, tt, i]));
        let t_ = es ?? ($ ? "div" : h.l),
            tj = null != tr;
        function tN(e, t) {
            tg(e, { ...t, isBurst: eY });
        }
        eC?.type === ex.a2.PREMIUM
            ? (n = (0, l.jsx)(ne.default, {
                  onUpsellClicked: tE,
                  emojiDescriptor: eC.emojiDescriptor,
                  pickerIntention: i,
                  analyticsLocation: e4,
                  onClose: () => eS(null),
                  channel: r,
              }))
            : eC?.type === ex.a2.ROLE_SUBSCRIPTION &&
              (n = (0, l.jsx)(D.A, { onClose: () => eS(null), guildId: eC.guildId, emojiId: eC.emojiId }));
        let tC = (0, A.A)((e, t, n) => {
                tN(
                    {
                        type: ex.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: f,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: ey.s.PACK,
                        subCategory: ey.tm.NONE,
                    },
                    n,
                );
            }),
            tS = (0, l.jsx)(e9, {
                channel: r,
                pickerIntention: i,
                emojiListRef: eO,
                onKeyDown: (e) => {
                    (tx?.(e), eI?.(e));
                },
                searchBarRef: eT,
                onFocus: ep,
                autoFocus: eA,
                accessory: ej,
                headerClassName: en,
                diversitySurrogate: te,
                isBurstReaction: eW,
                onBurstReactionToggle: function () {
                    (ez(!eW), eT.current?.focus());
                },
                burstToggleRef: eX,
                renderHeader: ec,
                showAddEmojiButton: ef,
                closePopout: c,
            }),
            tv = [];
        C.Ay.hasFavoriteEmojis(eB) || tv.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tb = (0, l.jsxs)(s.Fragment, {
                children: [
                    $ ? tS : null,
                    (0, l.jsxs)("div", {
                        className: e6.uK,
                        ref: eR,
                        children: [
                            (0, l.jsxs)("div", {
                                children: [
                                    (0, l.jsx)(t7.A, { channel: r, closePopout: c }),
                                    (0, l.jsx)(N.Ay, {
                                        contentTypes: tv,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, l.jsx)(eV.A, { markAsDismissed: () => n(ea.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            er
                                ? null
                                : (0, l.jsx)("div", {
                                      className: e6.Iy,
                                      id: ey.lq,
                                      ...tA,
                                      children: tj
                                          ? (0, l.jsx)(t6, {
                                                collapsedSections: tl,
                                                diversitySurrogate: te,
                                                emojiGrid: tu,
                                                emojiListRef: eO,
                                                emojiSize: f,
                                                getEmojiItemProps: tp,
                                                getEmojiRowProps: tI,
                                                gridWidth: tr,
                                                isUsingKeyboardNavigation: ty,
                                                onEmojiSelect: tN,
                                                onRemovePack: eH,
                                                onViewEmojiPacks: ek ? eD : void 0,
                                                showEmojiPacksDiscovery: eF,
                                                onDismissEmojiPacksDiscovery: eK,
                                                setUpsellConfigs: eS,
                                                rowCount: tu.length,
                                                rowCountBySection: to,
                                                sectionDescriptors: ta,
                                                setCollapsedSections: ts,
                                                channelGuildId: eB,
                                                messageId: eo,
                                                isBurstReaction: eY,
                                                listHeaderClassName: eu,
                                            })
                                          : null,
                                  }),
                        ],
                    }),
                    (0, l.jsx)(tc, { emojiGrid: tu, className: e6.qV, guildId: eB, pickerIntention: i, channel: r }),
                    n,
                    i === e8.EmojiIntention.REACTION
                        ? (0, l.jsx)(X.A, { targetElementRef: eX, shouldShow: eW && !eq, onDismiss: () => ez(!1) })
                        : null,
                ],
            }),
            tR = (0, l.jsx)(E.A, {
                ...e4,
                children: (0, l.jsxs)(t_, {
                    id: ey.Do,
                    "aria-labelledby": $ && !ew ? ey.k1 : void 0,
                    role: $ && !ew ? "tabpanel" : void 0,
                    className: o()(e6.iE, { [e6.r6]: $, [e6.cB]: eY }),
                    children: [
                        $ || ew ? null : tS,
                        (0, l.jsx)("div", {
                            className: o()(e6.Fb, et, { [e6.eW]: ew && !$ }),
                            onScroll: ni,
                            children: ew ? (0, l.jsx)(R.A, { onBack: () => eM?.(!1), onSelectEmoji: tC }) : tb,
                        }),
                        er || ew
                            ? null
                            : (0, l.jsx)(eJ, {
                                  className: o()(e6.jv, ed),
                                  emojiListRef: eO,
                                  sectionDescriptors: ta,
                                  intention: i,
                                  channel: r,
                                  fallbackGuildId: eB,
                                  showOnlyUnicode: em,
                                  pinnedPacks: e$,
                                  onViewEmojiPacks: ek ? eD : void 0,
                                  showEmojiPacksDiscovery: eF,
                                  onDismissEmojiPacksDiscovery: eG,
                              }),
                    ],
                }),
            });
        return (0, l.jsx)(_.f5, { value: e7, children: tR });
    });
