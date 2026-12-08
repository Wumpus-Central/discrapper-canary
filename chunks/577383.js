(n.r(t), n.d(t, { EmojiPickerContainerContext: () => nl, default: () => nd }), n(321073));
var i,
    l = n(477900),
    s = n(582128),
    r = n(503698),
    a = n.n(r),
    o = n(649852),
    c = n.n(o),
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
    y = n(793574),
    x = n(149468),
    j = n(688810),
    N = n(263775),
    C = n(379848),
    S = n(121681),
    _ = n(770335),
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
    ea = n(329921),
    eo = n(49999),
    ec = n(997758),
    eu = n(792996),
    ed = n(938612),
    em = n(342379);
function ef(e) {
    let { onClick: t, listItemId: n, showDiscoveryDot: i, onDismissDiscovery: s } = e,
        r = eu.intl.string(ec.default["3D0GLv"]),
        o = (0, Q.rm)(n);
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
                        ...o,
                        "aria-label": i ? `${r}, ${eu.intl.string(eu.t.y2b7CA)}` : r,
                        className: a()(ed.x6, { [em.Bj]: !i }),
                        "data-show-discovery": i,
                        onClick: function () {
                            (i && s(eo.i.TAKE_ACTION), t());
                        },
                        children: (0, l.jsx)(er.NitroWheelIcon, {
                            size: "md",
                            color: "currentColor",
                            className: i ? void 0 : em.Yl,
                        }),
                    }),
                }),
                i && (0, l.jsx)(ea.N, { className: ed.aW, size: "md", cutout: "base-lower" }),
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
    ey = n(484333),
    ex = n(732139),
    ej = n(652215),
    eN = n(698279);
let eC = "expression-guild-",
    { itemIdForIndex: eS } = (0, eh.J)(eC),
    e_ = `${eC}view-emoji-packs`,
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
            category: o,
            handleCategorySelect: c,
            isWindowFocused: u,
            useReducedMotion: d,
        } = e,
        m = s.useRef(null),
        { isHoveringOrFocusing: f } = (0, es.A)(m),
        h = (0, Q.rm)(eS(n)),
        g = o.type === ex.s.GUILD || o.type === ex.s.PACK ? null : o.id,
        E = t === n,
        p = !d && u,
        I = o.type === ex.s.GUILD ? o.guild : null,
        A = o.type === ex.s.PACK ? o.pack : null,
        y = (0, l.jsxs)(ee.D, {
            innerRef: m,
            ...h,
            "aria-label": o.type === ex.s.PACK ? o.pack.name : (0, B.wt)(o, I),
            className: a()({
                [em.ZG]: null != I,
                [em.td]: null != A,
                [em.Q0]: null != A && E,
                [em.Bj]: null == I && null == A,
                [em.s6]: null == I && null == A && E,
                [em.xg]: o.type === ex.s.RECENT,
            }),
            onClick: () => {
                (null != I &&
                    V.default.track(ej.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                        location: i?.location,
                        tab: eN.kx.EMOJI,
                        guild_id: I.id,
                    }),
                    c(n));
            },
            children: [
                (0, l.jsx)("div", {
                    className: em.a$,
                    children: (0, l.jsx)(eE.A, { hovered: f, selected: E, size: "small" }),
                }),
                o.type === ex.s.GUILD
                    ? (0, l.jsx)(eA.A, { guild: o.guild, isSelected: E, shouldAnimate: p, isLocked: o.isNitroLocked })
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
        x = r[n + 1],
        j = r[n - 1],
        N = null != A && null != j && j.type !== ex.s.PACK,
        C = null != A && x?.type !== ex.s.PACK,
        S = null != x && o.type === ex.s.GUILD && x.type !== ex.s.GUILD;
    return null != I
        ? (0, l.jsxs)(s.Fragment, {
              children: [
                  (0, l.jsx)(eg.Q, { guild: I, children: y }),
                  S ? (0, l.jsx)("hr", { className: em.ny }, "separator") : null,
              ],
          })
        : null != A
          ? (0, l.jsxs)(s.Fragment, {
                children: [
                    N ? (0, l.jsx)("hr", { className: em.ny }) : null,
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
            channel: o,
            fallbackGuildId: c,
            showOnlyUnicode: u = !1,
            pinnedPacks: m,
            onViewEmojiPacks: f,
            showEmojiPacksDiscovery: h,
            onDismissEmojiPacksDiscovery: g,
        } = e,
        E = L.Om.useStore((e) => e.activeCategoryIndex),
        I = (0, ey.cr)({ sectionDescriptors: i, emojiListRef: n }),
        A = (0, p.p)(),
        y = (0, B.ss)(r, o, { guildId: o?.guild_id ?? c }),
        x = s.useMemo(() => (0, Z.t)(u ? (0, B.CQ)() : y, m), [y, m, u]),
        j = s.useRef(null),
        N = (0, d.bG)([ep.A], () => ep.A.isFocused()),
        C = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion, []),
        S = s.useMemo(
            () =>
                Y().memoize(
                    (e, t) => {
                        let n = x[t];
                        if (null != n)
                            return (0, l.jsx)(
                                eK,
                                {
                                    activeIndex: E,
                                    analyticsContext: A,
                                    categories: x,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: I,
                                    isWindowFocused: N,
                                    useReducedMotion: C,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [E, A, x, I, N, C],
        ),
        _ = s.useMemo(() => [8, 8, 0, 8], []),
        v = null != f ? eF : 0,
        b = s.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, l.jsx)(
                        ef,
                        { listItemId: e_, onClick: f, showDiscoveryDot: h, onDismissDiscovery: g },
                        "view-emoji-packs",
                    );
                };
        }, [f, h, g]),
        R = s.useCallback(
            (e, t) => {
                let n = x[t];
                if (n.type === ex.s.RECENT) return ew;
                if (n.type === ex.s.PACK) {
                    let e = x[t - 1],
                        n = x[t + 1];
                    return eD + (Number(null != e && e.type !== ex.s.PACK) + Number(n?.type !== ex.s.PACK)) * eM;
                }
                if (n.type === ex.s.GUILD) {
                    let e = x[t + 1];
                    return null != e && e.type !== ex.s.GUILD ? eU : eD;
                }
                return eG;
            },
            [x],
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
            x.forEach((l) => {
                l.type === ex.s.GUILD || l.type === ex.s.PACK
                    ? ((t += 1), (n += 1))
                    : l.type === ex.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let l = [e, n, i],
                s = x.some((e) => e.type === ex.s.PACK) ? (x[0]?.type === ex.s.PACK ? 1 : 2) : 0,
                r = v + ew + t * eD + eU + s * eM;
            return {
                nonUnicodeCategoryCount: t,
                firstUnicodeCategoryIndex: t,
                firstUnicodeCategoryOffsetTop: r,
                rowCountBySection: l,
            };
        }, [x, v]),
        [w, M] = s.useState(!0);
    s.useLayoutEffect(() => {
        M(O >= 7);
    }, [O]);
    let D = s.useCallback(
            (e) => {
                let t = j.current?.getListDimensions();
                null == t || (e + t.height - eL >= k ? M(!1) : M(!0));
            },
            [k],
        ),
        U = s.useCallback(
            (e) => {
                (e(T), j.current?.scrollTo(k));
            },
            [k, T],
        ),
        G = s.useCallback(
            (e, t) => {
                let n = x[e];
                if (null == n) return 0;
                let i = w ? ek : 0;
                if (n.type === ex.s.RECENT) return t ? 0 : eO;
                if (n.type === ex.s.PACK) return t ? i : eb;
                if (n.type === ex.s.GUILD) {
                    let n = x[e + 1];
                    return null != n && n.type !== ex.s.GUILD ? (t ? eL + -2 * eP + eb + i : eb) : t ? i : eb;
                }
                return t ? eb + i : 2 * eb;
            },
            [x, w],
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
        categoryListRef: j,
        expressionsListRef: n,
        className: t,
        store: L.Om,
        categories: x,
        listPadding: _,
        onScroll: D,
        renderCategoryListItem: S,
        renderSection: F,
        rowCount: x.length,
        categoryHeight: R,
        getScrollOffsetForIndex: G,
        rowCountBySection: P,
        navId: "emoji-picker-categories",
        itemIdPrefix: eC,
        renderListHeader: b,
        listHeaderHeight: v,
        children: (e) =>
            O >= 7 &&
            (0, l.jsx)(
                ee.D,
                {
                    "aria-hidden": !w,
                    "aria-label": eu.intl.string(eu.t.dT0ctw),
                    className: a()(em.KB, { [em.h_]: !w }),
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
        o = J.default.getCurrentUser(),
        c = null != o && !(0, ez.TW)(o),
        u = c ? [] : [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP],
        [f, h] = (0, N.kn)(u),
        [g, E] = s.useState(!1),
        [p, I] = (0, e$.z)(() => ({})),
        A = (0, eH.animated)(eB.SuperReactionIcon);
    s.useEffect(() => {
        let e = f === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP;
        e && (h(eo.i.DISMISS), setTimeout(() => E(e), 200));
    }, [f, h]);
    let y = g ? eu.intl.string(eu.t["Osi/uy"]) : t && !c ? eu.intl.string(eu.t["5cRA/b"]) : eu.intl.string(eu.t.buV4av),
        x = g ? eu.intl.string(eu.t.ORK94p) : void 0;
    return (0, l.jsx)(eW.u, {
        position: "top",
        title: x,
        body: y,
        asset: (0, l.jsx)(er.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: g,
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
            className: a()(eX.Pf, { [eX.wM]: t }),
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
        [a, o] = s.useState(!1),
        [c, u] = s.useState(!1),
        d = (0, e1.Us)() === ej.BRT.OVERLAY,
        m = c || a,
        f = s.useCallback(
            async (e, i, l) => {
                (u(!0),
                    n(),
                    await (0, eQ.f)({
                        userImage: { data: e, file: i, image: l },
                        guildId: t?.guild_id ?? null,
                        analyticsLocation: {
                            section: ej.JJy.EXPRESSION_PICKER,
                            page: t?.guild_id != null ? ej.liQ.GUILD_CHANNEL : ej.liQ.DM_CHANNEL,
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
                        (x.Ay.trackWithMetadata(ej.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
                            guild_id: t?.guild_id ?? null,
                            channel_id: t?.id ?? null,
                            location_section: ej.JJy.EXPRESSION_PICKER,
                            location_page: t?.guild_id != null ? ej.liQ.GUILD_CHANNEL : ej.liQ.DM_CHANNEL,
                        }),
                            i.current?.activateUploadDialogue());
                    },
                    disabled: m || d,
                }),
            }),
            (0, l.jsx)("div", {
                className: e2.F,
                children: (0, l.jsx)(e0.Ay, { ref: i, onChange: f, setLoading: o, disabled: m }, r.current),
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
            onKeyDown: o,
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
                    gridNavigatorId: ex.lq,
                    onKeyDown: o,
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
    return (0, l.jsx)("div", { className: a()(e6.wx, s), children: null != E ? E(A) : A });
};
var e7 = n(462887),
    te = n(834730),
    tt = n(956396),
    tn = n(371680),
    ti = n(413599),
    tl = n(71393),
    ts = n(486020),
    tr = n(690521),
    ta = n(977566);
function to(e) {
    return null != e && "animated" in e;
}
let tc = s.memo(function (e) {
    let t,
        i,
        { className: r, emojiGrid: a, guildId: o, pickerIntention: c, channel: u } = e,
        m = L.Om.useStore((e) => e.inspectedExpressionPosition),
        f = s.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = m;
            return a[e]?.[t];
        }, [a, m]);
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
    let h = (0, d.bG)([tl.A], () => (null !== t && t.type === _.i.GUILD ? tl.A.getGuild(t.guildId) : null), [t]),
        g = (0, d.bG)([tt.A], () => (null !== t && t.type === _.i.PACK ? tt.A.getPack(t.packId) : null), [t]),
        E = (0, d.bG)([ep.A], () => ep.A.isFocused()),
        p = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion, []),
        I = F.Sf.useSetting(),
        A = (0, B.O7)(o, to(t) ? t : null),
        y = (0, d.bG)([S.Ay], () => S.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: x } = (0, z.A)(o, c),
        j = f?.type === ey.bm.EMOJI ? f.subCategory : ex.tm.NONE;
    if (
        (s.useEffect(() => {
            let e = Date.now();
            return () => {
                Date.now() - e >= 250 &&
                    to(t) &&
                    j !== ex.tm.NONE &&
                    (j === ex.tm.NEWLY_ADDED_EMOJI &&
                        null !== t &&
                        t.type === _.i.GUILD &&
                        (0, k.mz)(t.guildId, x[0].id),
                    null != m.source &&
                        (0, B.yB)({
                            emoji: t,
                            subCategory: j,
                            position: f.columnIndex + 1,
                            newlyAddedHighlight: j === ex.tm.NEWLY_ADDED_EMOJI && T.A.isNewerThanLastSeen(o, t.id),
                        }));
            };
        }),
        null == t)
    )
        return null;
    let N = (function (e, t) {
            let { allowAnimatedEmoji: i, sectionsExpandedFromThreeRows: s, theme: r } = t;
            if (to(e)) {
                let t = null != e.id ? ts.Ay.getEmojiURL({ id: e.id, animated: i && e.animated, size: 28 }) : e.url;
                return "" === t
                    ? (0, l.jsx)(te.E, {
                          variant: "body-md/normal",
                          className: ta.J_,
                          children: "surrogates" in e ? e.surrogates : null,
                      })
                    : (0, l.jsx)("img", { alt: (0, tr.N)(e) ?? "", src: t, className: ta.Zg });
            }
            if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
            {
                let t = n(619508),
                    i = n(404828),
                    a = n(600003),
                    o = n(318121);
                return s.has(e.guildId)
                    ? (0, l.jsx)("img", { className: ta.Kk, src: (0, e7.M)(r) ? a : o, alt: "" })
                    : (0, l.jsx)("img", { className: ta.Kk, src: (0, e7.M)(r) ? t : i, alt: "" });
            }
        })(t, { allowAnimatedEmoji: I, sectionsExpandedFromThreeRows: y, theme: ti.A.theme }),
        C =
            null != h
                ? (0, l.jsx)(eA.A, { className: ta.__invalid_guildIcon, guild: h, shouldAnimate: !p && E })
                : null;
    i =
        "EXPAND_OR_COLLAPSE_EMOJI" === t.type
            ? y.has(t.guildId)
                ? eu.intl.string(eu.t["/K2RDH"])
                : eu.intl.string(eu.t.NZI2Zk)
            : (0, tr.N)(t);
    let v = (function (e) {
        let { inspectedEmoji: t, guild: n, pack: i } = e,
            s = to(t);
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
                                className: ta.C5,
                                "aria-label": eu.intl.string(ec.default.leUgZw),
                            }),
                            " ",
                            i.name,
                        ],
                    }),
                })
              : null;
    })({ inspectedEmoji: t, channel: u, guildId: o, intention: c, guild: h, pack: g });
    return (0, l.jsx)(tn.A, {
        className: r,
        graphicPrimary: N,
        graphicSecondary: C,
        titlePrimary: i,
        titleSecondary: v,
        isFavorite: A,
        emojiSubCategory: j,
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
    ty = n(286509),
    tx = n(526292),
    tj = n(89366),
    tN = n(694080),
    tC = n(82498),
    tS = n(202639),
    t_ = n(414872),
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
        let { emoji: t, size: i, surrogateCodePoint: r, allowAnimatedEmoji: o, "aria-label": c, isLocked: u } = e,
            d = (() => {
                if (!t.useSpriteSheet) {
                    let e = null == t.id ? t.url : ts.Ay.getEmojiURL({ id: t.id, animated: o && t.animated, size: 48 });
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
                    className: a()(tK.xA, { [tK.N1]: u }),
                    style: (function (e, t, i) {
                        let l, s, r;
                        if (!e.useSpriteSheet) return;
                        let a = null != e.index ? e.index : 0;
                        e.hasDiversity
                            ? ((l = n(12303)(`./spritesheet-${t}-${i}.png.js`).default),
                              (s = tV(i)),
                              (r = e8.he.DiversityPerRow))
                            : ((l = n(145519)(`./spritesheet-emoji-${i}.png.js`).default),
                              (s = tJ(i)),
                              (r = e8.he.NonDiversityPerRow));
                        let o = (-a % r) * i,
                            c = -Math.floor(a / r) * i;
                        return {
                            backgroundImage: `url('${l}')`,
                            backgroundPosition: `${o}px ${c}px`,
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
            isInspected: o,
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
            ...y
        } = e,
        x = (0, d.bG)([tl.A], () => (n.type === _.i.GUILD ? tl.A.getGuild(n.guildId) : void 0), [n]);
    return (0, l.jsx)(tb.vN, {
        children: (0, l.jsx)("button", {
            ...y,
            className: a()(t$._X, { [t$.lG]: s, [t$.Lh]: r, [t$.Bx]: o, [p ?? ""]: o, [t$.TV]: u }),
            "data-type": w.g.EMOJI,
            "data-id": n.id,
            "data-name": n.name,
            "data-surrogates": "surrogates" in n ? n.surrogates : null,
            "data-animated": n.animated ? "true" : null,
            ref: A,
            children: (0, l.jsx)(tH, {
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
            rowIndex: a,
            channelGuildId: o,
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
            pulseItemKey: y,
            allowAnimatedEmoji: x,
            setPulseItemKey: j,
            messageId: N,
            isBurstReaction: C,
            rowPosition: v,
            inNitroLockedSection: b,
        } = e,
        [R, O] = s.useState(""),
        T = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion),
        k = (0, d.bG)([S.Ay], () => S.Ay.getDisambiguatedEmojiContext(o), [o]),
        L = s.useRef(null),
        { emoji: P, size: w, isDisabled: M, columnIndex: D } = t;
    function G() {
        m.current || f.current || c(t);
    }
    let { ref: F, tabIndex: K, onFocus: J, ...V } = p(D, a) ?? {},
        H =
            R !== `${D}:${a}`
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
                              null != N &&
                              !e.shiftKey &&
                              null != P.name &&
                              C &&
                              !T &&
                              x
                          ) {
                              let e = null == P.id ? tw.Ay.convertNameToSurrogate(P.name) : P.name,
                                  t = L.current.getBoundingClientRect();
                              ((t.x = v.x + (D + 1) * w), O(`${D}:${a}`), (0, tM.h)(N, e, P.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || f.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !S.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(P) &&
                                  j(i),
                                  (0, U.sF)(U._2.FAVORITE_EMOJI_TOOLTIP),
                                  u(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                          })(e);
                      },
                      onContextMenu: function (e) {
                          (0, tP.L3)(e, async () => {
                              let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                  n.bind(n, 233503),
                              );
                              return (t) => (0, l.jsx)(e, { ...t, showFavoriteOnly: P.type === _.i.PACK });
                          });
                      },
                      tabIndex: K,
                      columnIndex: D,
                      rowIndex: a,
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
            selectedItemClassName: A,
            messageId: y,
            isBurstReaction: x,
            inNitroLockedSection: j,
            handleScrollUpOnSectionCollapse: N,
        } = e,
        C = n(619508),
        S = n(404828),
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
        H = i === ex.as.MEDIUM;
    function $(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case ey.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: i } = e,
                    c = D.rowIndex === n && D.columnIndex === i,
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, e7.M)(w)
                                ? O
                                : P
                            : (0, e7.M)(w)
                              ? C
                              : S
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
                        { ref: I, tabIndex: y, onFocus: x, ...j } = u(p, h) ?? {},
                        N = D.rowIndex === E && D.columnIndex === p;
                    function C() {
                        m.current || f.current || o(e);
                    }
                    return (0, s.createElement)(
                        "li",
                        { ...j, key: t },
                        (0, l.jsx)(tb.vN, {
                            children: (0, l.jsx)("button", {
                                "aria-label": d,
                                ref: I,
                                className: a()(t$._X, {
                                    [t$.lG]: J,
                                    [t$.Lh]: H,
                                    [t$.Bx]: N && !g,
                                    [A ?? ""]: N,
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
                                e.sectionCollapsedToThreeRows || N(),
                                V.default.track(ej.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, l.jsx)("img", { className: t$.Kk, src: d, alt: "" }),
                    ariaLabel: g,
                    shouldShowRoundHighlight: !0,
                });
            }
            case ey.bm.EMOJI: {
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
                        onInspect: o,
                        channelGuildId: p,
                        getEmojiItemProps: u,
                        isMediumSize: H,
                        isLargeSize: J,
                        pulseItemKey: G,
                        setPulseItemKey: F,
                        showEmojiFavoriteTooltip: E,
                        messageId: y,
                        isBurstReaction: x,
                        rowPosition: K?.current?.getBoundingClientRect(),
                        inNitroLockedSection: j,
                    },
                    t,
                );
            }
        }
    }
    function B(e) {
        return (0, l.jsx)("ul", {
            ...d(h),
            className: a()(t$.ND, { [t$.HO]: J, [t$.X$]: H }),
            ref: K,
            children: e.map($),
        });
    }
    if (I !== ex.s.TOP_GUILD_EMOJI) return B(t);
    let W = t.filter(
            (e) =>
                e.subCategory === ex.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === ex.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === _.i.GUILD &&
                    !T.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        z = t.filter(
            (e) =>
                e.subCategory === ex.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === _.i.GUILD &&
                T.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
        );
    return 0 === z.length
        ? B(t)
        : (0, l.jsxs)("div", {
              className: t$.Ng,
              children: [
                  (0, l.jsx)("div", { className: a()(t$.V6, { [t$.$3]: 0 === W.length }), children: B(W) }),
                  (0, l.jsxs)("div", {
                      className: t$.bc,
                      children: [
                          (0, l.jsx)("div", {
                              className: a()(t$.eE, { [t$.eM]: 1 === z.length, [t$.Wk]: W.length > 0 }),
                              children: B(z),
                          }),
                          (0, l.jsxs)("div", {
                              className: a()(t$.lD, { [t$.EI]: J, [t$.qU]: H, [t$.Wk]: W.length > 0 }),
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
                emojiListRef: o,
                emojiSize: c,
                onEmojiSelect: u,
                onRemovePack: m,
                onViewEmojiPacks: f,
                showEmojiPacksDiscovery: h,
                onDismissEmojiPacksDiscovery: g,
                setUpsellConfigs: E,
                sectionDescriptors: I,
                rowCountBySection: A,
                collapsedSections: x,
                setCollapsedSections: N,
                getEmojiItemProps: C,
                getEmojiRowProps: S,
                rowCount: _,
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
                    (o.current?.scrollTo(0), g(e));
                },
                [o, g],
            ),
            X = s.useCallback(
                () =>
                    $ && null != f
                        ? (0, l.jsx)(
                              "div",
                              {
                                  className: a()(tq.cn, { [tq.tY]: K }),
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
            { analyticsLocations: ei } = (0, j.Ay)(),
            [el, es] = s.useState(0),
            [ea, eo] = s.useState(!1),
            {
                listPadding: ed,
                renderRow: em,
                renderSection: ef,
                renderSectionHeader: eh,
                renderSectionFooter: eg,
                sectionMarginBottom: eE,
                sectionHeaderHeight: ep,
                sectionFooterHeight: eC,
            } = (function (e) {
                let {
                        collapsedSections: t,
                        diversitySurrogate: n,
                        emojiGrid: i,
                        emojiSize: r,
                        onEmojiSelect: o,
                        onRemovePack: c,
                        searchQuery: u,
                        sectionDescriptors: m,
                        setCollapsedSections: f,
                        getEmojiItemProps: h,
                        getEmojiRowProps: g,
                        isScrolling: E,
                        isUsingKeyboardNavigation: I,
                        allowAnimatedEmoji: A,
                        channelGuildId: y,
                        messageId: x,
                        isBurstReaction: j,
                        listHeaderClassName: N,
                        activeSectionIndex: C,
                        emojiListRef: S,
                        hasListHeader: _,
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
                                    V.default.track(ej.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                        location: v.location,
                                        tab: eN.kx.EMOJI,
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
                                        onSelect: o,
                                        getEmojiItemProps: h,
                                        getEmojiRowProps: g,
                                        isScrolling: E,
                                        isUsingKeyboardNavigation: I,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: M,
                                        channelGuildId: y,
                                        category: s.sectionId,
                                        selectedItemClassName: tq.__invalid_selectedItem,
                                        messageId: x,
                                        isBurstReaction: j,
                                        inNitroLockedSection: s.isNitroLocked,
                                        handleScrollUpOnSectionCollapse: function () {
                                            S.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [i, m, r, R, P, o, h, g, E, I, A, M, y, x, j, S],
                    );
                s.useEffect(() => () => D.cache?.clear?.(), [D]);
                let G = s.useMemo(
                        () =>
                            Y().memoize((e) => {
                                let n = m[e];
                                if (null == n) return;
                                let { guild: i, pack: s, categoryId: r, type: o, sectionId: u } = n;
                                if (o === ex.s.SEARCH_RESULTS) return;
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
                                let h = C === e,
                                    g = n.isNitroLocked,
                                    E = g && !h,
                                    p = g && h,
                                    I =
                                        o === ex.s.PACK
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
                                        className: a()(tq.wx, N, { [tq.RA]: E, [tq.sp]: p }),
                                        icon: d,
                                        isCollapsed: t.has(u),
                                        onClick: () => k(u, i),
                                        trailing: I,
                                        children: f,
                                    },
                                    u,
                                );
                            }),
                        [m, t, k, N, C, c],
                    ),
                    F = (0, tx.k0)(),
                    K = s.useCallback(
                        (e, n) => {
                            let i = m[e],
                                s = T(e),
                                r = O(e),
                                o = i.type === ex.s.PACK && 0 === i.count;
                            return (0, l.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    className: a()(tq.Wy, {
                                        [tq.YD]: e === m.length - 1,
                                        [tq.jl]: t.has(i.sectionId) || o,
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
                                    ? (0, l.jsx)(t_.a, {})
                                    : (0, l.jsx)(t_.A, {})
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
                            (m[e]?.type === ex.s.PACK && m[e]?.count === 0) ||
                            T(e) ||
                            O(e)
                                ? 0
                                : t3,
                        [t, m, T, O],
                    );
                return {
                    listPadding: s.useMemo(() => ["" === u || _ ? tY : t1, tQ, t0, 0], [u, _]),
                    renderRow: D,
                    renderSection: K,
                    renderSectionHeader: G,
                    renderSectionFooter: J,
                    sectionMarginBottom: $,
                    sectionHeaderHeight: s.useCallback((e) => (m[e].type === ex.s.SEARCH_RESULTS ? 0 : t2), [m]),
                    sectionFooterHeight: H,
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
                setCollapsedSections: N,
                getEmojiItemProps: C,
                getEmojiRowProps: S,
                isScrolling: Z,
                isUsingKeyboardNavigation: b,
                allowAnimatedEmoji: Q,
                channelGuildId: R,
                messageId: O,
                isBurstReaction: T,
                listHeaderClassName: k,
                activeSectionIndex: el,
                emojiListRef: o,
                hasListHeader: $,
            }),
            eS = s.useCallback(
                (e) => {
                    let t = o.current?.getSectionDescriptors();
                    null == t ||
                        es(
                            Math.max(
                                t.findLastIndex((t) => t.offset.top <= e + D),
                                0,
                            ),
                        );
                },
                [o, D],
            );
        s.useLayoutEffect(() => {
            eS(o.current?.getScrollerNode()?.scrollTop ?? 0);
        }, [o, eS, I, A, G, W]);
        let e_ = (0, M.Fk)({
            activeCategoryIndex: q,
            isScrolling: Z,
            listRef: o,
            onActiveCategoryIndexChange: function (e) {
                "" === G && L.Om.setActiveCategoryIndex(e);
            },
            scrollOffset: D,
            searchQuery: G,
            disableForSearch: !1,
        });
        (0, M.FV)({ searchQuery: G, activeCategoryIndex: q, listRef: o });
        let ev = s.useCallback(
                (e) => {
                    (e_(e),
                        eS(e),
                        t9({
                            emojiListRef: o,
                            sectionDescriptors: I,
                            scrollTop: e,
                            searchQuery: G,
                            setShowUpsell: eo,
                        }));
                },
                [e_, eS, o, I, G, eo],
            ),
            eb = I.length > 0;
        (s.useEffect(() => {
            ea &&
                (V.default.track(ej.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tX.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, tN.sq)(ej.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, tC.uq)(tX.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, ea]),
            s.useEffect(() => {
                "" !== G && eo(!1);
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
                          rowCount: _,
                          rowCountBySection: A,
                          rowHeight: c + 2 * t5,
                          sectionHeaderHeight: ep,
                          sectionMarginBottom: eE,
                          sectionFooterHeight: eC,
                          stickyHeaders: !0,
                          ref: o,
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
                    : (0, l.jsx)(tS.d, {
                          showUpsell: ea,
                          text:
                              ((t = (0, ez.Dd)(tX.PremiumTypes.TIER_2)),
                              eu.intl.format(eu.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      E({ type: ey.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, tj.qD)()), (0, ez.LE)(n, tX.pe.TIER_2) ?? eu.intl.string(eu.t.BmJkbd)),
                          buttonAnalyticsObject: { section: ej.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(tv.l, {
                              size: "sm",
                              className: tq.ij,
                              location: y.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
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
    na = c()(B.Wi, 200),
    no = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nc = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nu = [],
    nd = s.memo(function (e) {
        let t,
            n,
            {
                pickerIntention: i,
                channel: r,
                guildId: o,
                closePopout: c,
                emojiSize: f = ex.as.MEDIUM,
                hasTabWrapper: $ = !1,
                onSelectEmoji: q,
                containerWidth: Y,
                onNavigateAway: Q,
                persistSearch: ee,
                className: et,
                headerClassName: en,
                analyticsOverride: ei = no,
                searchProps: el = {},
                wrapper: es,
                shouldHidePickerActions: er = !1,
                messageId: ea,
                renderHeader: ec,
                listHeaderClassName: eu,
                categoryListClassName: ed,
                showOnlyUnicode: em = !1,
                showAddEmojiButton: ef,
                ref: eh,
                isViewingEmojiPacks: eg,
                onViewEmojiPacksChange: eE,
            } = e,
            { onFocus: ep, onKeyDown: eI, autoFocus: eA = !0, accessory: eN } = el,
            eC = (0, d.bG)([K.A], () => (null != o ? K.A.getDefaultChannel(o) : null), [o]),
            [eS, e_] = s.useState(null),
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
            [eU, eG] = (0, N.kn)(!ek || er || ew ? nu : nc),
            eF = eU === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eK = s.useCallback(
                (e) => {
                    (e === eo.i.USER_DISMISS && eT.current?.focus(), eG(e));
                },
                [eG],
            ),
            eH = s.useCallback((e) => {
                (eT.current?.focus(), (0, b.M5)(e));
            }, []),
            e$ = (0, O.A)(ek);
        null == r && null != eC && (r = eC);
        let eB = r?.getGuildId() ?? o ?? null,
            [eW, ez] = s.useState(!1),
            eX = s.useRef(null),
            eZ = J.default.getCurrentUser(),
            eq = (0, H.ki)(eZ),
            eY = eW && eq;
        s.useImperativeHandle(eh, () => ({ onPickerOpen: tf }));
        let { location: eQ } = (0, p.p)(),
            { page: e0, section: e1, object: e2, openPopoutType: e3, popoutLocation: e5 } = ei,
            e4 = s.useMemo(() => ({ ...eQ, section: e1 ?? ej.JJy.EMOJI_PICKER_POPOUT }), [eQ, e1]),
            { analyticsLocations: e7 } = (0, j.Ay)(y.A.EMOJI_PICKER),
            { diversitySurrogate: te } = (0, d.cf)([S.Ay], () => ({ diversitySurrogate: S.Ay.diversitySurrogate })),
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
                rowCountBySection: ta,
                sectionDescriptors: to,
                emojiGrid: tu,
                columnCounts: td,
            } = (0, ey.wu)({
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
                        analyticsLocations: [...e7, y.A.EMOJI_PACKS],
                        analyticsObject: { ...e4, object: ej.ZSU.EMOJI },
                    }));
            }, [e4, e7, c, Q]),
            tg = (0, ey.Mq)({
                pickerIntention: i,
                selectedChannel: r,
                fallbackGuildId: eB,
                closePopout: c,
                onSelectEmoji: q,
                setUpsellConfigs: (e) => {
                    e?.type === ey.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === _.i.PACK ? th() : e_(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eb
                        ? (0, B.Wf)({
                              emoji: e.emoji,
                              location: { ...e4, object: ej.ZSU.EMOJI },
                              searchQuery: eb,
                              isLocked: null != t,
                              intention: i,
                              messageId: ea,
                          })
                        : (0, B._7)({
                              emoji: e.emoji,
                              location: { ...e4, object: e2 ?? ej.ZSU.EMOJI, ...(null != e0 && { page: e0 }) },
                              pickerIntention: i,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === ex.tm.NEWLY_ADDED_EMOJI && T.A.isNewerThanLastSeen(eB, e.emoji.id),
                              isBurstReaction: eW,
                              messageId: ea,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, B.C5)({ emoji: e.emoji, location: { ...e4, object: ej.ZSU.EMOJI } });
                },
            }),
            tE = s.useCallback(() => {
                (c(), Q?.());
            }, [c, Q]),
            {
                getItemProps: tp,
                getRowProps: tI,
                gridContainerProps: tA,
                handleGridContainerKeyDown: ty,
                isUsingKeyboardNavigation: tx,
            } = (function (e) {
                let {
                        analyticsLocation: t,
                        pickerIntention: n,
                        columnCounts: i,
                        onSelectEmoji: l,
                        onSelectPackEmoji: r,
                        emojiGrid: a,
                        emojiList: o,
                        channelGuildId: c,
                        isBurstReaction: m,
                    } = e,
                    f = (0, d.bG)([S.Ay], () => S.Ay.getDisambiguatedEmojiContext(c), [c]),
                    h = s.useCallback(
                        (e, i) => {
                            if (e.type === ey.bm.EMOJI) {
                                if (e.emoji.type === _.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (f.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, g.Sw)(e.emoji)
                                        : ((0, B.C5)({ emoji: e.emoji, location: { ...t, object: ej.ZSU.EMOJI } }),
                                          (0, g.V4)(e.emoji)));
                                let s = {
                                    page: null != c ? ej.liQ.GUILD_CHANNEL : ej.liQ.DM_CHANNEL,
                                    section: ej.JJy.EMOJI_PICKER_POPOUT,
                                    object: ej.ZSU.EMOJI,
                                };
                                (m &&
                                    (s = {
                                        page: null != c ? ej.liQ.GUILD_CHANNEL : ej.liQ.DM_CHANNEL,
                                        section: ej.JJy.EMOJI_PICKER_POPOUT,
                                        object: ej.ZSU.EMOJI,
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
                        itemGrid: a,
                        itemList: o,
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
                        handleGridContainerKeyDown: y,
                        isUsingKeyboardNavigation: x,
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
                    V.default.track(ej.HAw.OPEN_POPOUT, {
                        type: e3 ?? "Emoji Picker",
                        guild_id: eB,
                        location: e5,
                        ...(0, x.dI)(r),
                    }),
                    () => {
                        (nr.cancel(), na.cancel());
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
                        : na({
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
        let tj = es ?? ($ ? "div" : h.l),
            tN = null != tr;
        function tC(e, t) {
            tg(e, { ...t, isBurst: eY });
        }
        eS?.type === ey.a2.PREMIUM
            ? (n = (0, l.jsx)(ne.default, {
                  onUpsellClicked: tE,
                  emojiDescriptor: eS.emojiDescriptor,
                  pickerIntention: i,
                  analyticsLocation: e4,
                  onClose: () => e_(null),
                  channel: r,
              }))
            : eS?.type === ey.a2.ROLE_SUBSCRIPTION &&
              (n = (0, l.jsx)(D.A, { onClose: () => e_(null), guildId: eS.guildId, emojiId: eS.emojiId }));
        let tS = (0, A.A)((e, t, n) => {
                tC(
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
            t_ = (0, l.jsx)(e9, {
                channel: r,
                pickerIntention: i,
                emojiListRef: eO,
                onKeyDown: (e) => {
                    (ty?.(e), eI?.(e));
                },
                searchBarRef: eT,
                onFocus: ep,
                autoFocus: eA,
                accessory: eN,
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
        S.Ay.hasFavoriteEmojis(eB) || tv.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tb = (0, l.jsxs)(s.Fragment, {
                children: [
                    $ ? t_ : null,
                    (0, l.jsxs)("div", {
                        className: e6.uK,
                        ref: eR,
                        children: [
                            (0, l.jsxs)("div", {
                                children: [
                                    (0, l.jsx)(t7.A, { channel: r, closePopout: c }),
                                    (0, l.jsx)(C.Ay, {
                                        contentTypes: tv,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, l.jsx)(eV.A, { markAsDismissed: () => n(eo.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            er
                                ? null
                                : (0, l.jsx)("div", {
                                      className: e6.Iy,
                                      id: ex.lq,
                                      ...tA,
                                      children: tN
                                          ? (0, l.jsx)(t6, {
                                                collapsedSections: tl,
                                                diversitySurrogate: te,
                                                emojiGrid: tu,
                                                emojiListRef: eO,
                                                emojiSize: f,
                                                getEmojiItemProps: tp,
                                                getEmojiRowProps: tI,
                                                gridWidth: tr,
                                                isUsingKeyboardNavigation: tx,
                                                onEmojiSelect: tC,
                                                onRemovePack: eH,
                                                onViewEmojiPacks: ek ? eD : void 0,
                                                showEmojiPacksDiscovery: eF,
                                                onDismissEmojiPacksDiscovery: eK,
                                                setUpsellConfigs: e_,
                                                rowCount: tu.length,
                                                rowCountBySection: ta,
                                                sectionDescriptors: to,
                                                setCollapsedSections: ts,
                                                channelGuildId: eB,
                                                messageId: ea,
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
                children: (0, l.jsxs)(tj, {
                    id: ex.Do,
                    "aria-labelledby": $ && !ew ? ex.k1 : void 0,
                    role: $ && !ew ? "tabpanel" : void 0,
                    className: a()(e6.iE, { [e6.r6]: $, [e6.cB]: eY }),
                    children: [
                        $ || ew ? null : t_,
                        (0, l.jsx)("div", {
                            className: a()(e6.Fb, et, { [e6.eW]: ew && !$ }),
                            onScroll: ni,
                            children: ew ? (0, l.jsx)(R.A, { onBack: () => eM?.(!1), onSelectEmoji: tS }) : tb,
                        }),
                        er || ew
                            ? null
                            : (0, l.jsx)(eJ, {
                                  className: a()(e6.jv, ed),
                                  emojiListRef: eO,
                                  sectionDescriptors: to,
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
        return (0, l.jsx)(j.f5, { value: e7, children: tR });
    });
