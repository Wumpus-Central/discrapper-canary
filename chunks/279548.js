(n.r(t), n.d(t, { EmojiPickerContainerContext: () => t9, default: () => nl }), n(321073));
var i,
    s = n(477900),
    l = n(582128),
    r = n(503698),
    a = n.n(r),
    o = n(649852),
    c = n.n(o),
    u = n(788413),
    d = n(855986),
    m = n(554146),
    f = n(319060),
    E = n(305866),
    h = n(554375),
    g = n(820284),
    I = n(212245),
    p = n(964486),
    A = n(765548),
    _ = n(793574),
    y = n(149468),
    x = n(688810),
    N = n(263775),
    j = n(379848),
    C = n(121681),
    S = n(770335),
    v = n(490035),
    b = n(156880),
    O = n(429573),
    T = n(807300),
    R = n(598770),
    L = n(451731),
    P = n(850992),
    k = n(151271),
    M = n(60587),
    D = n(887695),
    w = n(564068),
    U = n(450510),
    G = n(778705),
    F = n(253932),
    K = n(808728),
    J = n(287809),
    V = n(129230),
    H = n(474090),
    B = n(240248),
    W = n(822123),
    z = n(141862),
    Z = n(316884),
    X = n(370968),
    $ = n(200589),
    Y = n(435558),
    q = n.n(Y),
    Q = n(837381),
    ee = n(939249),
    et = n(866665),
    en = n(460905),
    ei = n(565645),
    es = n(775602),
    el = n(713517),
    er = n(403581),
    ea = n(329921),
    eo = n(49999),
    ec = n(997758),
    eu = n(792996),
    ed = n(938612),
    em = n(342379);
function ef(e) {
    let { onClick: t, listItemId: n, showDiscoveryDot: i, onDismissDiscovery: l } = e,
        r = eu.intl.string(ec.default["3D0GLv"]),
        o = (0, Q.rm)(n);
    return (0, s.jsx)("div", {
        className: ed.nM,
        children: (0, s.jsxs)("div", {
            className: ed.Jn,
            children: [
                (0, s.jsx)(et.m, {
                    ariaHidden: !0,
                    position: "right",
                    text: r,
                    children: (0, s.jsx)(ee.D, {
                        ...o,
                        "aria-label": i ? `${r}, ${eu.intl.string(eu.t.y2b7CA)}` : r,
                        className: a()(ed.x6, { [em.Bj]: !i }),
                        "data-show-discovery": i,
                        onClick: function () {
                            (i && l(eo.i.TAKE_ACTION), t());
                        },
                        children: (0, s.jsx)(er.NitroWheelIcon, {
                            size: "md",
                            color: "currentColor",
                            className: i ? void 0 : em.Yl,
                        }),
                    }),
                }),
                i && (0, s.jsx)(ea.N, { className: ed.aW, size: "md", cutout: "base-lower" }),
            ],
        }),
    });
}
var eE = n(318845),
    eh = n(407698),
    eg = n(941971),
    eI = n(531685),
    ep = n(535622),
    eA = n(724511),
    e_ = n(484333),
    ey = n(732139),
    ex = n(652215),
    eN = n(698279);
let ej = "expression-guild-",
    { itemIdForIndex: eC } = (0, eE.J)(ej),
    eS = `${ej}view-emoji-packs`,
    ev = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_GUILD_CATEGORY_ICON_SIZE),
    eb = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_GUILD_CATEGORY_ICON_MARGIN_VERICAL),
    eO = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_SIZE),
    eT = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_MARGIN_VERTICAL),
    eR = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_PADDING),
    eL = (0, B.xI)(em.__invalid_unicodeCategoryShortcutHeight),
    eP = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_CATEGORY_SEPARATOR_SIZE),
    ek = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_CATEGORY_SEPARATOR_MARGIN_VERTICAL),
    eM = eO + eb + 2 * eR,
    eD = eP + 2 * ek,
    ew = ev + eb,
    eU = ew + eD,
    eG = eO + eT + 2 * eR,
    eF = eO + 2 * eR + 2 * eb + eP;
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
        m = l.useRef(null),
        { isHoveringOrFocusing: f } = (0, el.A)(m),
        E = (0, Q.rm)(eC(n)),
        h = o.type === ey.s.GUILD || o.type === ey.s.PACK ? null : o.id,
        g = t === n,
        I = !d && u,
        p = o.type === ey.s.GUILD ? o.guild : null,
        A = o.type === ey.s.PACK ? o.pack : null,
        _ = (0, s.jsxs)(ee.D, {
            innerRef: m,
            ...E,
            "aria-label": o.type === ey.s.PACK ? o.pack.name : (0, W.wt)(o, p),
            className: a()({
                [em.ZG]: null != p,
                [em.td]: null != A,
                [em.Q0]: null != A && g,
                [em.Bj]: null == p && null == A,
                [em.s6]: null == p && null == A && g,
                [em.xg]: o.type === ey.s.RECENT,
            }),
            onClick: () => {
                (null != p &&
                    V.default.track(ex.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                        location: i?.location,
                        tab: eN.kx.EMOJI,
                        guild_id: p.id,
                    }),
                    c(n));
            },
            children: [
                (0, s.jsx)("div", {
                    className: em.a$,
                    children: (0, s.jsx)(eg.A, { hovered: f, selected: g, size: "small" }),
                }),
                o.type === ey.s.GUILD
                    ? (0, s.jsx)(eA.A, { guild: o.guild, isSelected: g, shouldAnimate: I, isLocked: o.isNitroLocked })
                    : null,
                null != A
                    ? (0, s.jsx)(ei.A, {
                          alt: "",
                          animated: !d,
                          shouldAnimate: I,
                          className: em.ty,
                          emojiId: A.representativeEmojiId,
                      })
                    : null,
                null == p && null != h
                    ? (0, s.jsx)(ep.A, { categoryId: h, className: em.Yl, height: eO, width: eO, size: "custom" })
                    : null,
            ],
        }),
        y = r[n + 1],
        x = r[n - 1],
        N = null != A && null != x && x.type !== ey.s.PACK,
        j = null != A && y?.type !== ey.s.PACK,
        C = null != y && o.type === ey.s.GUILD && y.type !== ey.s.GUILD;
    return null != p
        ? (0, s.jsxs)(l.Fragment, {
              children: [
                  (0, s.jsx)(eh.Q, { guild: p, children: _ }),
                  C ? (0, s.jsx)("hr", { className: em.ny }, "separator") : null,
              ],
          })
        : null != A
          ? (0, s.jsxs)(l.Fragment, {
                children: [
                    N ? (0, s.jsx)("hr", { className: em.ny }) : null,
                    (0, s.jsx)(et.m, { ariaHidden: !0, position: "right", text: A.name, children: _ }),
                    j ? (0, s.jsx)("hr", { className: em.ny }) : null,
                ],
            })
          : _;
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
            showEmojiPacksDiscovery: E,
            onDismissEmojiPacksDiscovery: h,
        } = e,
        g = P.Om.useStore((e) => e.activeCategoryIndex),
        p = (0, e_.cr)({ sectionDescriptors: i, emojiListRef: n }),
        A = (0, I.p)(),
        _ = (0, W.ss)(r, o, { guildId: o?.guild_id ?? c }),
        y = l.useMemo(() => (0, $.t)(u ? (0, W.CQ)() : _, m), [_, m, u]),
        x = l.useRef(null),
        N = (0, d.bG)([eI.A], () => eI.A.isFocused()),
        j = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion, []),
        C = l.useMemo(
            () =>
                q().memoize(
                    (e, t) => {
                        let n = y[t];
                        if (null != n)
                            return (0, s.jsx)(
                                eK,
                                {
                                    activeIndex: g,
                                    analyticsContext: A,
                                    categories: y,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: p,
                                    isWindowFocused: N,
                                    useReducedMotion: j,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [g, A, y, p, N, j],
        ),
        S = l.useMemo(() => [8, 8, 0, 8], []),
        v = null != f ? eF : 0,
        b = l.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, s.jsx)(
                        ef,
                        { listItemId: eS, onClick: f, showDiscoveryDot: E, onDismissDiscovery: h },
                        "view-emoji-packs",
                    );
                };
        }, [f, E, h]),
        O = l.useCallback(
            (e, t) => {
                let n = y[t];
                if (n.type === ey.s.RECENT) return eM;
                if (n.type === ey.s.PACK) {
                    let e = y[t - 1],
                        n = y[t + 1];
                    return ew + (Number(null != e && e.type !== ey.s.PACK) + Number(n?.type !== ey.s.PACK)) * eD;
                }
                if (n.type === ey.s.GUILD) {
                    let e = y[t + 1];
                    return null != e && e.type !== ey.s.GUILD ? eU : ew;
                }
                return eG;
            },
            [y],
        ),
        {
            nonUnicodeCategoryCount: T,
            firstUnicodeCategoryIndex: R,
            firstUnicodeCategoryOffsetTop: L,
            rowCountBySection: k,
        } = l.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                i = 0;
            y.forEach((s) => {
                s.type === ey.s.GUILD || s.type === ey.s.PACK
                    ? ((t += 1), (n += 1))
                    : s.type === ey.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let s = [e, n, i],
                l = y.some((e) => e.type === ey.s.PACK) ? (y[0]?.type === ey.s.PACK ? 1 : 2) : 0,
                r = v + eM + t * ew + eU + l * eD;
            return {
                nonUnicodeCategoryCount: t,
                firstUnicodeCategoryIndex: t,
                firstUnicodeCategoryOffsetTop: r,
                rowCountBySection: s,
            };
        }, [y, v]),
        [M, D] = l.useState(!0);
    l.useLayoutEffect(() => {
        D(T >= 7);
    }, [T]);
    let w = l.useCallback(
            (e) => {
                let t = x.current?.getListDimensions();
                null == t || (e + t.height - eP >= L ? D(!1) : D(!0));
            },
            [L],
        ),
        U = l.useCallback(
            (e) => {
                (e(R), x.current?.scrollTo(L));
            },
            [L, R],
        ),
        G = l.useCallback(
            (e, t) => {
                let n = y[e];
                if (null == n) return 0;
                let i = M ? eL : 0;
                if (n.type === ey.s.RECENT) return t ? 0 : eT;
                if (n.type === ey.s.PACK) return t ? i : eb;
                if (n.type === ey.s.GUILD) {
                    let n = y[e + 1];
                    return null != n && n.type !== ey.s.GUILD ? (t ? eP + -2 * ek + eb + i : eb) : t ? i : eb;
                }
                return t ? eb + i : 2 * eb;
            },
            [y, M],
        ),
        F = l.useMemo(
            () =>
                function (e, t) {
                    return (0, s.jsx)(l.Fragment, { children: t }, e);
                },
            [],
        ),
        K = M ? "shortcut" : "hiddenshortcut";
    return (0, s.jsx)(eE.A, {
        categoryListRef: x,
        expressionsListRef: n,
        className: t,
        store: P.Om,
        categories: y,
        listPadding: S,
        onScroll: w,
        renderCategoryListItem: C,
        renderSection: F,
        rowCount: y.length,
        categoryHeight: O,
        getScrollOffsetForIndex: G,
        rowCountBySection: k,
        navId: "emoji-picker-categories",
        itemIdPrefix: ej,
        renderListHeader: b,
        listHeaderHeight: v,
        children: (e) =>
            T >= 7 &&
            (0, s.jsx)(
                ee.D,
                {
                    "aria-hidden": !M,
                    "aria-label": eu.intl.string(eu.t.dT0ctw),
                    className: a()(em.KB, { [em.h_]: !M }),
                    tabIndex: M ? 0 : -1,
                    onClick: () => U(e),
                    children: (0, s.jsx)(en.ReactionIcon, {
                        size: "custom",
                        color: "currentColor",
                        height: eO,
                        width: eO,
                    }),
                },
                K,
            ),
    });
};
var eV = n(624751),
    eH = n(156150),
    eB = n(717421),
    eW = n(343032),
    ez = n(683063),
    eZ = n(463057),
    eX = n(748798);
let e$ = { tension: 750, mass: 2.5, friction: 70 };
function eY(e) {
    let { checked: t, onClick: n, buttonRef: i } = e,
        r = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion),
        o = J.default.getCurrentUser(),
        c = null != o && !(0, eZ.TW)(o),
        u = c ? [] : [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP],
        [f, E] = (0, N.kn)(u),
        [h, g] = l.useState(!1),
        [I, p] = (0, eB.z)(() => ({})),
        A = (0, eH.animated)(eW.SuperReactionIcon);
    l.useEffect(() => {
        let e = f === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP;
        e && (E(eo.i.DISMISS), setTimeout(() => g(e), 200));
    }, [f, E]);
    let _ = h ? eu.intl.string(eu.t["Osi/uy"]) : t && !c ? eu.intl.string(eu.t["5cRA/b"]) : eu.intl.string(eu.t.buV4av),
        y = h ? eu.intl.string(eu.t.ORK94p) : void 0;
    return (0, s.jsx)(ez.u, {
        position: "top",
        title: y,
        body: _,
        asset: (0, s.jsx)(er.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: h,
        children: (0, s.jsx)(ee.D, {
            innerRef: i,
            "aria-label": _,
            "aria-pressed": t,
            onClick: function () {
                (p({ from: { rotate: t ? "360deg" : "0deg" }, to: { rotate: t ? "0deg" : "360deg" }, config: e$ }),
                    n?.(),
                    g(!1));
            },
            focusProps: { enabled: !1 },
            className: a()(eX.Pf, { [eX.wM]: t }),
            children: (0, s.jsx)(A, {
                style: r ? void 0 : I,
                size: "custom",
                width: 20,
                height: 20,
                color: t ? "white" : "currentColor",
                className: eX.Kk,
            }),
        }),
    });
}
var eq = n(821609),
    eQ = n(644508),
    e0 = n(824832),
    e1 = n(267102),
    e2 = n(242812);
function e3(e) {
    let { channel: t, closePopout: n } = e,
        i = l.useRef(null),
        r = l.useRef(0),
        [a, o] = l.useState(!1),
        [c, u] = l.useState(!1),
        d = (0, e1.Us)() === ex.BRT.OVERLAY,
        m = c || a,
        f = l.useCallback(
            async (e, i, s) => {
                (u(!0),
                    n(),
                    await (0, eQ.f)({
                        userImage: { data: e, file: i, image: s },
                        guildId: t?.guild_id ?? null,
                        analyticsLocation: {
                            section: ex.JJy.EXPRESSION_PICKER,
                            page: t?.guild_id != null ? ex.liQ.GUILD_CHANNEL : ex.liQ.DM_CHANNEL,
                        },
                    }),
                    (r.current += 1),
                    u(!1));
            },
            [t, n],
        );
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(et.m, {
                asContainer: !0,
                text: d ? eu.intl.string(eu.t.RMbedC) : null,
                children: (0, s.jsx)(eq.$, {
                    text: eu.intl.string(eu.t.iMJO37),
                    variant: "secondary",
                    onClick: function () {
                        (y.Ay.trackWithMetadata(ex.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
                            guild_id: t?.guild_id ?? null,
                            channel_id: t?.id ?? null,
                            location_section: ex.JJy.EXPRESSION_PICKER,
                            location_page: t?.guild_id != null ? ex.liQ.GUILD_CHANNEL : ex.liQ.DM_CHANNEL,
                        }),
                            i.current?.activateUploadDialogue());
                    },
                    disabled: m || d,
                }),
            }),
            (0, s.jsx)("div", {
                className: e2.F,
                children: (0, s.jsx)(e0.Ay, { ref: i, onChange: f, setLoading: o, disabled: m }, r.current),
            }),
        ],
    });
}
var e5 = n(4703),
    e8 = n(672594),
    e4 = n(307731),
    e6 = n(381575);
let e9 = function (e) {
    let {
            channel: t,
            accessory: n,
            pickerIntention: i,
            headerClassName: l,
            emojiListRef: r,
            onKeyDown: o,
            onFocus: c,
            autoFocus: u,
            searchBarRef: d,
            diversitySurrogate: m,
            isBurstReaction: f,
            onBurstReactionToggle: E,
            burstToggleRef: h,
            renderHeader: g,
            showAddEmojiButton: I = !0,
            closePopout: p,
        } = e,
        A = (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsx)(e8.A, {
                    emojiListRef: r,
                    gridNavigatorId: ey.lq,
                    onKeyDown: o,
                    ref: d,
                    onFocus: c,
                    autoFocus: u,
                    defaultSearchPlaceholder: (0, W.wT)(i, f),
                }),
                i === e4.EmojiIntention.REACTION ? (0, s.jsx)(eY, { checked: f, onClick: E, buttonRef: h }) : null,
                n ?? (0, s.jsx)(e5.A, { searchBarRef: d, className: e6.fx, selectedSurrogate: m }),
                i !== e4.EmojiIntention.NO_CUSTOM_EMOJI && I ? (0, s.jsx)(e3, { channel: t, closePopout: p }) : null,
            ],
        });
    return (0, s.jsx)("div", { className: a()(e6.wx, l), children: null != g ? g(A) : A });
};
var e7 = n(462887),
    te = n(834730),
    tt = n(956396),
    tn = n(371680),
    ti = n(413599),
    ts = n(71393),
    tl = n(486020),
    tr = n(690521),
    ta = n(977566);
function to(e) {
    return null != e && "animated" in e;
}
let tc = l.memo(function (e) {
    let t,
        i,
        { className: r, emojiGrid: a, guildId: o, pickerIntention: c, channel: u } = e,
        m = P.Om.useStore((e) => e.inspectedExpressionPosition),
        f = l.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = m;
            return a[e]?.[t];
        }, [a, m]);
    switch (f?.type) {
        case e_.bm.EMOJI:
            t = f?.emoji;
            break;
        case e_.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: f?.guildId, allNamesString: f?.name };
            break;
        default:
            t = null;
    }
    let E = (0, d.bG)([ts.A], () => (null !== t && t.type === S.i.GUILD ? ts.A.getGuild(t.guildId) : null), [t]),
        h = (0, d.bG)([tt.A], () => (null !== t && t.type === S.i.PACK ? tt.A.getPack(t.packId) : null), [t]),
        g = (0, d.bG)([eI.A], () => eI.A.isFocused()),
        I = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion, []),
        p = F.Sf.useSetting(),
        A = (0, W.O7)(o, to(t) ? t : null),
        _ = (0, d.bG)([C.Ay], () => C.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: y } = (0, Z.A)(o, c),
        x = f?.type === e_.bm.EMOJI ? f.subCategory : ey.tm.NONE;
    if (
        (l.useEffect(() => {
            let e = Date.now();
            return () => {
                Date.now() - e >= 250 &&
                    to(t) &&
                    x !== ey.tm.NONE &&
                    (x === ey.tm.NEWLY_ADDED_EMOJI &&
                        null !== t &&
                        t.type === S.i.GUILD &&
                        (0, L.mz)(t.guildId, y[0].id),
                    null != m.source &&
                        (0, W.yB)({
                            emoji: t,
                            subCategory: x,
                            position: f.columnIndex + 1,
                            newlyAddedHighlight: x === ey.tm.NEWLY_ADDED_EMOJI && R.A.isNewerThanLastSeen(o, t.id),
                        }));
            };
        }),
        null == t)
    )
        return null;
    let N = (function (e, t) {
            let { allowAnimatedEmoji: i, sectionsExpandedFromThreeRows: l, theme: r } = t;
            if (to(e)) {
                let t = null != e.id ? tl.Ay.getEmojiURL({ id: e.id, animated: i && e.animated, size: 28 }) : e.url;
                return "" === t
                    ? (0, s.jsx)(te.E, {
                          variant: "body-md/normal",
                          className: ta.J_,
                          children: "surrogates" in e ? e.surrogates : null,
                      })
                    : (0, s.jsx)("img", { alt: (0, tr.N)(e) ?? "", src: t, className: ta.Zg });
            }
            if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
            {
                let t = n(619508),
                    i = n(404828),
                    a = n(600003),
                    o = n(318121);
                return l.has(e.guildId)
                    ? (0, s.jsx)("img", { className: ta.Kk, src: (0, e7.M)(r) ? a : o, alt: "" })
                    : (0, s.jsx)("img", { className: ta.Kk, src: (0, e7.M)(r) ? t : i, alt: "" });
            }
        })(t, { allowAnimatedEmoji: p, sectionsExpandedFromThreeRows: _, theme: ti.A.theme }),
        j =
            null != E
                ? (0, s.jsx)(eA.A, { className: ta.__invalid_guildIcon, guild: E, shouldAnimate: !I && g })
                : null;
    i =
        "EXPAND_OR_COLLAPSE_EMOJI" === t.type
            ? _.has(t.guildId)
                ? eu.intl.string(eu.t["/K2RDH"])
                : eu.intl.string(eu.t.NZI2Zk)
            : (0, tr.N)(t);
    let v = (function (e) {
        let { inspectedEmoji: t, guild: n, pack: i } = e,
            l = to(t);
        return null != n && l
            ? eu.intl.format(eu.t.KFW2aY, { guildName: n.name })
            : null != i && l
              ? eu.intl.format(ec.default.VEfeux, {
                    packName: (0, s.jsxs)(s.Fragment, {
                        children: [
                            (0, s.jsx)(er.NitroWheelIcon, {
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
    })({ inspectedEmoji: t, channel: u, guildId: o, intention: c, guild: E, pack: h });
    return (0, s.jsx)(tn.A, {
        className: r,
        graphicPrimary: N,
        graphicSecondary: j,
        titlePrimary: i,
        titleSecondary: v,
        isFavorite: A,
        emojiSubCategory: x,
    });
});
n(30146);
var tu = n(607399),
    td = n(393001),
    tm = n(123292),
    tf = n(646514),
    tE = n(765178),
    th = n(331322),
    tg = n(537652),
    tI = n(962125),
    tp = n(856459),
    tA = n(240864),
    t_ = n(286509),
    ty = n(526292),
    tx = n(89366),
    tN = n(694080),
    tj = n(82498),
    tC = n(202639),
    tS = n(414872),
    tv = n(521440),
    tb = n(559106),
    tO = n(304072),
    tT = n(736653),
    tR = n(189551),
    tL = n(594061),
    tP = n(771104),
    tk = n(442433),
    tM = n(7584),
    tD = n(147421),
    tw = n(723702),
    tU = n(379350),
    tG = n(537911);
function tF(e) {
    let t,
        {
            emoji: n,
            isFavorite: i,
            isLargeSize: l,
            isMediumSize: r,
            isInspected: o,
            isDisabled: c,
            showPulse: u,
            columnIndex: m,
            rowIndex: f,
            size: E,
            surrogateCodePoint: h,
            allowAnimatedEmoji: g,
            selectedItemClassName: I,
            inNitroLockedSection: p,
            ref: A,
            ..._
        } = e,
        y = (0, d.bG)([ts.A], () => (n.type === S.i.GUILD ? ts.A.getGuild(n.guildId) : void 0), [n]);
    return (0, s.jsx)(tb.vN, {
        children: (0, s.jsx)("button", {
            ..._,
            className: a()(tG._X, { [tG.lG]: l, [tG.Lh]: r, [tG.Bx]: o, [I ?? ""]: o, [tG.TV]: u }),
            "data-type": M.g.EMOJI,
            "data-id": n.id,
            "data-name": n.name,
            "data-surrogates": "surrogates" in n ? n.surrogates : null,
            "data-animated": n.animated ? "true" : null,
            ref: A,
            children: (0, s.jsx)(tU.A, {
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
                size: E,
                surrogateCodePoint: h,
                allowAnimatedEmoji: g,
                isLocked: c && !p,
            }),
        }),
    });
}
function tK(e) {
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
            showEmojiFavoriteTooltip: E,
            surrogateCodePoint: h,
            selectedItemClassName: g,
            getEmojiItemProps: I,
            isMediumSize: p,
            isLargeSize: A,
            pulseItemKey: _,
            allowAnimatedEmoji: y,
            setPulseItemKey: x,
            messageId: N,
            isBurstReaction: j,
            rowPosition: v,
            inNitroLockedSection: b,
        } = e,
        [O, T] = l.useState(""),
        R = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion),
        L = (0, d.bG)([C.Ay], () => C.Ay.getDisambiguatedEmojiContext(o), [o]),
        P = l.useRef(null),
        { emoji: k, size: M, isDisabled: D, columnIndex: w } = t;
    function G() {
        m.current || f.current || c(t);
    }
    let { ref: F, tabIndex: K, onFocus: J, ...V } = I(w, a) ?? {},
        H =
            O !== `${w}:${a}`
                ? (0, s.jsx)(tF, {
                      ref: F,
                      emoji: k,
                      isFavorite: L.isFavoriteEmojiWithoutFetchingLatest(k),
                      isLargeSize: A,
                      isMediumSize: p,
                      isInspected: r,
                      isDisabled: D,
                      showPulse: _ === i,
                      allowAnimatedEmoji: y,
                      onFocus: J ?? G,
                      onMouseMove: G,
                      onClick: (e) => {
                          if (
                              null != P.current &&
                              null != v &&
                              null != N &&
                              !e.shiftKey &&
                              null != k.name &&
                              j &&
                              !R &&
                              y
                          ) {
                              let e = null == k.id ? tM.Ay.convertNameToSurrogate(k.name) : k.name,
                                  t = P.current.getBoundingClientRect();
                              ((t.x = v.x + (w + 1) * M), T(`${w}:${a}`), (0, tD.h)(N, e, k.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || f.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !C.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(k) &&
                                  x(i),
                                  (0, U.sF)(U._2.FAVORITE_EMOJI_TOOLTIP),
                                  u(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                          })(e);
                      },
                      onContextMenu: function (e) {
                          (0, tk.L3)(e, async () => {
                              let { default: e } = await Promise.all([n.e(904774), n.e(446132)]).then(
                                  n.bind(n, 233503),
                              );
                              return (t) => (0, s.jsx)(e, { ...t, showFavoriteOnly: k.type === S.i.PACK });
                          });
                      },
                      tabIndex: K,
                      columnIndex: w,
                      rowIndex: a,
                      size: M,
                      surrogateCodePoint: h,
                      selectedItemClassName: g,
                      inNitroLockedSection: b,
                  })
                : null;
    return (0, l.createElement)(
        "li",
        { ...V, key: i, ref: P },
        E
            ? (0, s.jsx)(et.m, {
                  text: eu.intl.formatToPlainString(eu.t.glqNsf, { key: (0, tw.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: H,
              })
            : H,
    );
}
let tJ = (e) => {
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
            rowIndex: E,
            allowAnimatedEmoji: h,
            showEmojiFavoriteTooltip: g,
            channelGuildId: I,
            category: p,
            selectedItemClassName: A,
            messageId: _,
            isBurstReaction: y,
            inNitroLockedSection: x,
            handleScrollUpOnSectionCollapse: N,
        } = e,
        j = n(619508),
        C = n(404828),
        v = n(600003),
        b = n(318121),
        O = n(443336),
        T = n(258901),
        L = n(135974),
        k = n(8013),
        M = (0, tT.Ay)(),
        D = P.Om.getState(),
        [w, U] = l.useState(D.inspectedExpressionPosition),
        [G, F] = (0, tO.A)(null, 300),
        K = l.useRef(null);
    (l.useEffect(
        () =>
            P.Om.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => U(e),
            ),
        [],
    ),
        l.useEffect(() => {
            tL.bW.loadIfNecessary();
        }, []));
    let J = i === ey.as.LARGE,
        H = i === ey.as.MEDIUM;
    function B(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case e_.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: i } = e,
                    c = w.rowIndex === n && w.columnIndex === i,
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, e7.M)(M)
                                ? T
                                : k
                            : (0, e7.M)(M)
                              ? j
                              : C
                        : c
                          ? (0, e7.M)(M)
                              ? O
                              : L
                          : (0, e7.M)(M)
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
                        { visibleRowIndex: g, columnIndex: I } = e,
                        { ref: p, tabIndex: _, onFocus: y, ...x } = u(I, E) ?? {},
                        N = w.rowIndex === g && w.columnIndex === I;
                    function j() {
                        m.current || f.current || o(e);
                    }
                    return (0, l.createElement)(
                        "li",
                        { ...x, key: t },
                        (0, s.jsx)(tb.vN, {
                            children: (0, s.jsx)("button", {
                                "aria-label": d,
                                ref: p,
                                className: a()(tG._X, {
                                    [tG.lG]: J,
                                    [tG.Lh]: H,
                                    [tG.Bx]: N && !h,
                                    [A ?? ""]: N,
                                    [tG.TV]: G === t,
                                }),
                                onFocus: y ?? j,
                                onMouseOver: j,
                                onMouseEnter: n,
                                onMouseLeave: i,
                                onClick: r,
                                tabIndex: _,
                                children: c,
                            }),
                        }),
                    );
                })({
                    handleSelect: function (t) {
                        e.type !== e_.bm.EXPAND_OR_COLLAPSE_EMOJIS ||
                            (t.stopPropagation(),
                            m.current ||
                                f.current ||
                                (r(e, { isFinalSelection: !0, toggleFavorite: !1 }),
                                (0, tR.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || N(),
                                V.default.track(ex.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, s.jsx)("img", { className: tG.Kk, src: d, alt: "" }),
                    ariaLabel: h,
                    shouldShowRoundHighlight: !0,
                });
            }
            case e_.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: i } = e,
                    l = w.rowIndex === i && w.columnIndex === n;
                return (0, s.jsx)(
                    tK,
                    {
                        rowIndex: E,
                        descriptor: e,
                        emojiItemKey: t,
                        isInspected: l,
                        isScrolling: m,
                        isUsingKeyboardNavigation: f,
                        surrogateCodePoint: c,
                        allowAnimatedEmoji: h,
                        selectedItemClassName: A,
                        onSelect: r,
                        onInspect: o,
                        channelGuildId: I,
                        getEmojiItemProps: u,
                        isMediumSize: H,
                        isLargeSize: J,
                        pulseItemKey: G,
                        setPulseItemKey: F,
                        showEmojiFavoriteTooltip: g,
                        messageId: _,
                        isBurstReaction: y,
                        rowPosition: K?.current?.getBoundingClientRect(),
                        inNitroLockedSection: x,
                    },
                    t,
                );
            }
        }
    }
    function W(e) {
        return (0, s.jsx)("ul", {
            ...d(E),
            className: a()(tG.ND, { [tG.HO]: J, [tG.X$]: H }),
            ref: K,
            children: e.map(B),
        });
    }
    if (p !== ey.s.TOP_GUILD_EMOJI) return W(t);
    let z = t.filter(
            (e) =>
                e.subCategory === ey.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === ey.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === S.i.GUILD &&
                    !R.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        Z = t.filter(
            (e) =>
                e.subCategory === ey.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === S.i.GUILD &&
                R.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
        );
    return 0 === Z.length
        ? W(t)
        : (0, s.jsxs)("div", {
              className: tG.Ng,
              children: [
                  (0, s.jsx)("div", { className: a()(tG.V6, { [tG.$3]: 0 === z.length }), children: W(z) }),
                  (0, s.jsxs)("div", {
                      className: tG.bc,
                      children: [
                          (0, s.jsx)("div", {
                              className: a()(tG.eE, { [tG.eM]: 1 === Z.length, [tG.Wk]: z.length > 0 }),
                              children: W(Z),
                          }),
                          (0, s.jsxs)("div", {
                              className: a()(tG.lD, { [tG.EI]: J, [tG.qU]: H, [tG.Wk]: z.length > 0 }),
                              children: [
                                  (0, s.jsx)(tP.A, { foreground: tG.rI }),
                                  (0, s.jsx)(te.E, {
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
var tV = n(682901),
    tH = n(650583),
    tB = n(618723);
let tW = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_TOP),
    tz = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_RIGHT),
    tZ = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_BOTTOM),
    tX = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_SEARCH_RESULTS_PADDING_TOP),
    t$ = (0, B.xI)(f.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    tY = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_SECTION_MARGIN_BOTTOM),
    tq = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_CONTAINER_PADDING_VERTICAL),
    tQ = tp.D + (0, B.xI)(tf.A.space.PX_10),
    t0 = tQ + tX,
    t1 = l.memo(function (e) {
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
                showEmojiPacksDiscovery: E,
                onDismissEmojiPacksDiscovery: h,
                setUpsellConfigs: g,
                sectionDescriptors: p,
                rowCountBySection: A,
                collapsedSections: y,
                setCollapsedSections: N,
                getEmojiItemProps: j,
                getEmojiRowProps: C,
                rowCount: S,
                isUsingKeyboardNavigation: b,
                channelGuildId: O,
                messageId: T,
                isBurstReaction: R,
                listHeaderClassName: L,
            } = e,
            w = +!!(0, v.H)("emoji_picker_list"),
            G = (0, k.RQ)((e) => e.searchQuery),
            K = "" !== G,
            B = E && null != f,
            z = 0;
        B && (z = K ? t0 : tQ);
        let Z = l.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), h(e));
                },
                [o, h],
            ),
            X = l.useCallback(
                () =>
                    B && null != f
                        ? (0, s.jsx)(
                              "div",
                              {
                                  className: a()(tB.cn, { [tB.tY]: K }),
                                  onKeyDown: (e) => {
                                      e.key !== tH.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, s.jsx)(tp.A, { onViewEmojiPacks: f, onDismiss: Z }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [B, K, f, Z],
            ),
            $ = l.useRef(!1),
            Y = P.Om.useStore((e) => e.activeCategoryIndex),
            Q = F.Sf.useSetting(),
            ee = (0, d.bG)([J.default], () => J.default.getCurrentUser()),
            et = (0, H.ki)(ee),
            { location: en } = (0, I.p)(),
            { analyticsLocations: ei } = (0, x.Ay)(),
            [es, el] = l.useState(0),
            [ea, eo] = l.useState(!1),
            {
                listPadding: ed,
                renderRow: em,
                renderSection: ef,
                renderSectionHeader: eE,
                renderSectionFooter: eh,
                sectionMarginBottom: eg,
                sectionHeaderHeight: eI,
                sectionFooterHeight: ej,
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
                        getEmojiItemProps: E,
                        getEmojiRowProps: h,
                        isScrolling: g,
                        isUsingKeyboardNavigation: p,
                        allowAnimatedEmoji: A,
                        channelGuildId: _,
                        messageId: y,
                        isBurstReaction: x,
                        listHeaderClassName: N,
                        activeSectionIndex: j,
                        emojiListRef: C,
                        hasListHeader: S,
                    } = e,
                    v = (0, I.p)(),
                    b = l.useRef(0),
                    O = l.useMemo(() => ("" !== n ? td.A.convert.toCodePoint(n) : ""), [n]),
                    T = l.useCallback(
                        (e) => {
                            let t = m[e],
                                n = m[e + 1];
                            return e >= m.length - 1 ? t.isNitroLocked : t.isNitroLocked && !n.isNitroLocked;
                        },
                        [m],
                    ),
                    R = l.useCallback(
                        (e) => {
                            if (e >= m.length - 1) return !1;
                            let t = m[e],
                                n = m[e + 1];
                            return !t.isNitroLocked && n.isNitroLocked;
                        },
                        [m],
                    ),
                    L = l.useCallback(
                        function (e) {
                            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                i = new Set(t),
                                s = t.has(e);
                            (s ? i.delete(e) : i.add(e),
                                null != n &&
                                    V.default.track(ex.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                        location: v.location,
                                        tab: eN.kx.EMOJI,
                                        collapsed: !s,
                                        guild_id: n.id,
                                    }),
                                f(i));
                        },
                        [v, t, f],
                    ),
                    k = l.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === e_.bm.EMOJI ? (0, tr.N)(e.emoji) : e.name;
                        (0 !== b.current && window.cancelAnimationFrame(b.current),
                            (b.current = window.requestAnimationFrame(() => {
                                (P.Om.setInspectedExpressionPosition(t, n, M.t.MOUSE_EVENT),
                                    P.Om.setSearchPlaceholder(i),
                                    (b.current = 0));
                            })));
                    }, []),
                    D = (0, d.bG)([U.HP], () => U.HP.hasHotspot(U._2.FAVORITE_EMOJI_TOOLTIP), []),
                    w = l.useMemo(
                        () =>
                            q().memoize((e, t) => {
                                let n = i[e],
                                    l = m[t.sectionIndex];
                                return (0, s.jsx)(
                                    tJ,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: r,
                                        surrogateCodePoint: O,
                                        onInspect: k,
                                        onSelect: o,
                                        getEmojiItemProps: E,
                                        getEmojiRowProps: h,
                                        isScrolling: g,
                                        isUsingKeyboardNavigation: p,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: D,
                                        channelGuildId: _,
                                        category: l.sectionId,
                                        selectedItemClassName: tB.__invalid_selectedItem,
                                        messageId: y,
                                        isBurstReaction: x,
                                        inNitroLockedSection: l.isNitroLocked,
                                        handleScrollUpOnSectionCollapse: function () {
                                            C.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [i, m, r, O, k, o, E, h, g, p, A, D, _, y, x, C],
                    );
                l.useEffect(() => () => w.cache?.clear?.(), [w]);
                let G = l.useMemo(
                        () =>
                            q().memoize((e) => {
                                let n = m[e];
                                if (null == n) return;
                                let { guild: i, pack: l, categoryId: r, type: o, sectionId: u } = n;
                                if (o === ey.s.SEARCH_RESULTS) return;
                                let d = (function (e) {
                                        let { type: t, guild: n, categoryId: i } = e;
                                        return t === ey.s.PACK
                                            ? (0, s.jsx)(er.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === ey.s.GUILD
                                              ? null == n
                                                  ? null
                                                  : (0, s.jsx)(eA.A, { guild: n, height: 16, width: 16 })
                                              : null == i
                                                ? null
                                                : (0, s.jsx)(ep.A, {
                                                      categoryId: i,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(n),
                                    f = l?.name ?? i?.name;
                                null != r && (f = (0, W.Nu)(r, i?.name));
                                let E = j === e,
                                    h = n.isNitroLocked,
                                    g = h && !E,
                                    I = h && E,
                                    p =
                                        o === ey.s.PACK
                                            ? (0, s.jsx)("div", {
                                                  className: tB.uE,
                                                  children: (0, s.jsx)(tm.Q, {
                                                      text: eu.intl.string(ec.default["2zxYCx"]),
                                                      textVariant: "body-sm/medium",
                                                      variant: "secondary",
                                                      "aria-label": `${eu.intl.string(ec.default["2zxYCx"])} ${l.name}`,
                                                      onKeyDown: (e) => {
                                                          e.key !== tH.dh.ESCAPE && e.stopPropagation();
                                                      },
                                                      onClick: () => c(l.id),
                                                  }),
                                              })
                                            : void 0;
                                return (0, s.jsx)(
                                    t_.A,
                                    {
                                        className: a()(tB.wx, N, { [tB.RA]: g, [tB.sp]: I }),
                                        icon: d,
                                        isCollapsed: t.has(u),
                                        onClick: () => L(u, i),
                                        trailing: p,
                                        children: f,
                                    },
                                    u,
                                );
                            }),
                        [m, t, L, N, j, c],
                    ),
                    F = (0, ty.k0)(),
                    K = l.useCallback(
                        (e, n) => {
                            let i = m[e],
                                l = R(e),
                                r = T(e),
                                o = i.type === ey.s.PACK && 0 === i.count;
                            return (0, s.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    className: a()(tB.Wy, {
                                        [tB.YD]: e === m.length - 1,
                                        [tB.jl]: t.has(i.sectionId) || o,
                                        [tB.cW]: i.isNitroLocked,
                                        [tB.T5]: l || r,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, R, T],
                    ),
                    J = l.useCallback(
                        (e) =>
                            R(e)
                                ? F
                                    ? (0, s.jsx)(tS.a, {})
                                    : (0, s.jsx)(tS.A, {})
                                : T(e)
                                  ? (0, s.jsx)("div", { className: tB.pQ })
                                  : null,
                        [R, T, F],
                    ),
                    H = l.useCallback((e) => (R(e) ? 41 : 33 * !!T(e)), [R, T]),
                    B = l.useCallback(
                        (e) =>
                            e === m.length - 1 ||
                            t.has(m[e]?.sectionId) ||
                            (m[e]?.type === ey.s.PACK && m[e]?.count === 0) ||
                            R(e) ||
                            T(e)
                                ? 0
                                : tY,
                        [t, m, R, T],
                    );
                return {
                    listPadding: l.useMemo(() => ["" === u || S ? tW : tX, tz, tZ, 0], [u, S]),
                    renderRow: w,
                    renderSection: K,
                    renderSectionHeader: G,
                    renderSectionFooter: J,
                    sectionMarginBottom: B,
                    sectionHeaderHeight: l.useCallback((e) => (m[e].type === ey.s.SEARCH_RESULTS ? 0 : t$), [m]),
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
                sectionDescriptors: p,
                setCollapsedSections: N,
                getEmojiItemProps: j,
                getEmojiRowProps: C,
                isScrolling: $,
                isUsingKeyboardNavigation: b,
                allowAnimatedEmoji: Q,
                channelGuildId: O,
                messageId: T,
                isBurstReaction: R,
                listHeaderClassName: L,
                activeSectionIndex: es,
                emojiListRef: o,
                hasListHeader: B,
            }),
            eC = l.useCallback(
                (e) => {
                    let t = o.current?.getSectionDescriptors();
                    null == t ||
                        el(
                            Math.max(
                                t.findLastIndex((t) => t.offset.top <= e + w),
                                0,
                            ),
                        );
                },
                [o, w],
            );
        l.useLayoutEffect(() => {
            eC(o.current?.getScrollerNode()?.scrollTop ?? 0);
        }, [o, eC, p, A, G, z]);
        let eS = (0, D.Fk)({
            activeCategoryIndex: Y,
            isScrolling: $,
            listRef: o,
            onActiveCategoryIndexChange: function (e) {
                "" === G && P.Om.setActiveCategoryIndex(e);
            },
            scrollOffset: w,
            searchQuery: G,
            disableForSearch: !1,
        });
        (0, D.FV)({ searchQuery: G, activeCategoryIndex: Y, listRef: o });
        let ev = l.useCallback(
                (e) => {
                    (eS(e),
                        eC(e),
                        t2({
                            emojiListRef: o,
                            sectionDescriptors: p,
                            scrollTop: e,
                            searchQuery: G,
                            setShowUpsell: eo,
                        }));
                },
                [eS, eC, o, p, G, eo],
            ),
            eb = p.length > 0;
        (l.useEffect(() => {
            ea &&
                (V.default.track(ex.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tV.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, tN.sq)(ex.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, tj.uq)(tV.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, ea]),
            l.useEffect(() => {
                "" !== G && eo(!1);
            }, [G]));
        let eO = l.useRef(null);
        l.useEffect(
            () => (
                clearTimeout(eO.current),
                (eO.current = setTimeout(() => {
                    (eb
                        ? tE.O.announce(eu.intl.string(eu.t.uZ4F2O), "polite")
                        : tE.O.announce(eu.intl.string(eu.t.IxxiKF), "assertive"),
                        (eO.current = null));
                }, 200)),
                () => {
                    clearTimeout(eO.current);
                }
            ),
            [eb, G],
        );
        let eT = (0, s.jsx)(te.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eu.intl.string(eu.t.IxxiKF),
        });
        return (0, s.jsxs)("div", {
            className: tB.AD,
            children: [
                eb
                    ? (0, s.jsx)(tI.A, {
                          role: "none presentation",
                          className: tB.p_,
                          listPadding: ed,
                          renderListHeader: B ? X : void 0,
                          listHeaderHeight: B ? z : void 0,
                          onScroll: ev,
                          renderRow: em,
                          renderSection: ef,
                          renderSectionHeader: eE,
                          renderSectionFooter: eh,
                          rowCount: S,
                          rowCountBySection: A,
                          rowHeight: c + 2 * tq,
                          sectionHeaderHeight: eI,
                          sectionMarginBottom: eg,
                          sectionFooterHeight: ej,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : B
                      ? (0, s.jsxs)(th.B, {
                            className: tB.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [X(), (0, s.jsx)(tg.A, { message: eT, className: tB.XE })],
                        })
                      : (0, s.jsx)(tg.A, { message: eT, className: tB.BZ }),
                et || tu.Fr
                    ? null
                    : (0, s.jsx)(tC.d, {
                          showUpsell: ea,
                          text:
                              ((t = (0, eZ.Dd)(tV.PremiumTypes.TIER_2)),
                              eu.intl.format(eu.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      g({ type: e_.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, tx.qD)()), (0, eZ.LE)(n, tV.pe.TIER_2) ?? eu.intl.string(eu.t.BmJkbd)),
                          buttonAnalyticsObject: { section: ex.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, s.jsx)(tv.l, {
                              size: "sm",
                              className: tB.ij,
                              location: _.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    t2 = q().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: s, setShowUpsell: l } = e;
            l(
                (0, tA.s)({ listRef: t, searchQuery: s, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var t3 = n(178898),
    t5 = n(148361);
let t8 = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_CONTAINER_PADDING_HORIZONTAL),
    t4 = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_LEFT);
function t6(e) {
    return e.stopPropagation();
}
var t9 =
    (((i = {})[(i.NONE = 0)] = "NONE"),
    (i[(i.TABS_EXPRESSION_PICKER = 1)] = "TABS_EXPRESSION_PICKER"),
    (i[(i.NO_TABS_EXPRESSION_PICKER = 2)] = "NO_TABS_EXPRESSION_PICKER"),
    i);
function t7(e, t) {
    P.Om.setInspectedExpressionPosition(e, t, M.t.GRID_NAVIGATOR_EVENT);
}
let ne = c()(W.bo, 200),
    nt = c()(W.Wi, 200),
    nn = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    ni = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    ns = [],
    nl = l.memo(function (e) {
        let t,
            n,
            {
                pickerIntention: i,
                channel: r,
                guildId: o,
                closePopout: c,
                emojiSize: f = ey.as.MEDIUM,
                hasTabWrapper: B = !1,
                onSelectEmoji: Y,
                containerWidth: q,
                onNavigateAway: Q,
                persistSearch: ee,
                className: et,
                headerClassName: en,
                analyticsOverride: ei = nn,
                searchProps: es = {},
                wrapper: el,
                shouldHidePickerActions: er = !1,
                messageId: ea,
                renderHeader: ec,
                listHeaderClassName: eu,
                categoryListClassName: ed,
                showOnlyUnicode: em = !1,
                showAddEmojiButton: ef,
                ref: eE,
                isViewingEmojiPacks: eh,
                onViewEmojiPacksChange: eg,
            } = e,
            { onFocus: eI, onKeyDown: ep, autoFocus: eA = !0, accessory: eN } = es,
            ej = (0, d.bG)([K.A], () => (null != o ? K.A.getDefaultChannel(o) : null), [o]),
            [eC, eS] = l.useState(null),
            ev = l.useRef(""),
            eb = (0, k.RQ)((e) => e.searchQuery),
            eO = l.useRef(null),
            eT = l.useRef(null),
            eR = l.useRef(null),
            eL = (0, v.H)("emoji_picker") && !em && (0, $.z)(i);
        l.useEffect(() => {
            eL && (0, b.Fp)();
        }, [eL]);
        let [eP, ek] = l.useState(!1),
            eM = eL && (eh ?? eP),
            eD = eg ?? ek,
            ew = l.useCallback(() => eD(!0), [eD]),
            [eU, eG] = (0, N.kn)(!eL || er || eM ? ns : ni),
            eF = eU === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eK = l.useCallback(
                (e) => {
                    (e === eo.i.USER_DISMISS && eR.current?.focus(), eG(e));
                },
                [eG],
            ),
            eH = l.useCallback((e) => {
                (eR.current?.focus(), (0, b.M5)(e));
            }, []),
            eB = (0, T.A)(eL);
        null == r && null != ej && (r = ej);
        let eW = r?.getGuildId() ?? o ?? null,
            [ez, eZ] = l.useState(!1),
            eX = l.useRef(null),
            e$ = J.default.getCurrentUser(),
            eY = (0, H.ki)(e$),
            eq = ez && eY;
        l.useImperativeHandle(eE, () => ({ onPickerOpen: tf }));
        let { location: eQ } = (0, I.p)(),
            { page: e0, section: e1, object: e2, openPopoutType: e3, popoutLocation: e5 } = ei,
            e8 = l.useMemo(() => ({ ...eQ, section: e1 ?? ex.JJy.EMOJI_PICKER_POPOUT }), [eQ, e1]),
            { analyticsLocations: e7 } = (0, x.Ay)(_.A.EMOJI_PICKER),
            { diversitySurrogate: te } = (0, d.cf)([C.Ay], () => ({ diversitySurrogate: C.Ay.diversitySurrogate })),
            tt = (0, W.sL)(eb, r, i, em),
            tn = null == tt ? 0 : tt.locked.length + tt.unlocked.length,
            ti = F.iM.useSetting(),
            ts = l.useMemo(() => new Set(ti), [ti]),
            tl = l.useCallback((e) => {
                F.iM.updateSetting(Array.from(e));
            }, []),
            tr = (0, D.oV)({
                gridWrapperRef: eO,
                containerWidth: q,
                showingEmptyState: eM,
                listPaddingLeft: t4,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: ta,
                sectionDescriptors: to,
                emojiGrid: tu,
                columnCounts: td,
            } = (0, e_.wu)({
                gridWidth: tr,
                fallbackGuildId: eW,
                channel: r,
                pickerIntention: i,
                emojiSearchResults: tt,
                collapsedSections: ts,
                emojiPaddingHorizontal: t8,
                emojiSpriteSize: f,
                pinnedPacks: eB,
                showOnlyUnicode: em,
            }),
            { newlyAddedEmojis: tm } = (0, Z.A)(eW, i);
        (0, z.y)({ intention: i, isBurstReaction: ez, analyticsObject: e2 });
        let tf = l.useCallback(() => {
                let e = tm.length > 0 ? tm[0].id : null;
                ((0, L.uV)(eW, e), (0, z.A)({ intention: i, isBurstReaction: ez, analyticsObject: e2 }));
            }, [tm, eW, i, ez, e2]),
            tE = l.useCallback(() => {
                (c(),
                    Q?.(),
                    (0, G.A)({
                        subscriptionTier: tV.pe.TIER_2,
                        analyticsLocations: [...e7, _.A.EMOJI_PACKS],
                        analyticsObject: { ...e8, object: ex.ZSU.EMOJI },
                    }));
            }, [e8, e7, c, Q]),
            th = (0, e_.Mq)({
                pickerIntention: i,
                selectedChannel: r,
                fallbackGuildId: eW,
                closePopout: c,
                onSelectEmoji: Y,
                setUpsellConfigs: (e) => {
                    e?.type === e_.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === S.i.PACK ? tE() : eS(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eb
                        ? (0, W.Wf)({
                              emoji: e.emoji,
                              location: { ...e8, object: ex.ZSU.EMOJI },
                              searchQuery: eb,
                              isLocked: null != t,
                              intention: i,
                              messageId: ea,
                          })
                        : (0, W._7)({
                              emoji: e.emoji,
                              location: { ...e8, object: e2 ?? ex.ZSU.EMOJI, ...(null != e0 && { page: e0 }) },
                              pickerIntention: i,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === ey.tm.NEWLY_ADDED_EMOJI && R.A.isNewerThanLastSeen(eW, e.emoji.id),
                              isBurstReaction: ez,
                              messageId: ea,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, W.C5)({ emoji: e.emoji, location: { ...e8, object: ex.ZSU.EMOJI } });
                },
            }),
            tg = l.useCallback(() => {
                (c(), Q?.());
            }, [c, Q]),
            {
                getItemProps: tI,
                getRowProps: tp,
                gridContainerProps: tA,
                handleGridContainerKeyDown: t_,
                isUsingKeyboardNavigation: ty,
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
                    f = (0, d.bG)([C.Ay], () => C.Ay.getDisambiguatedEmojiContext(c), [c]),
                    E = l.useCallback(
                        (e, i) => {
                            if (e.type === e_.bm.EMOJI) {
                                if (e.emoji.type === S.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (f.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, h.Sw)(e.emoji)
                                        : ((0, W.C5)({ emoji: e.emoji, location: { ...t, object: ex.ZSU.EMOJI } }),
                                          (0, h.V4)(e.emoji)));
                                let l = {
                                    page: null != c ? ex.liQ.GUILD_CHANNEL : ex.liQ.DM_CHANNEL,
                                    section: ex.JJy.EMOJI_PICKER_POPOUT,
                                    object: ex.ZSU.EMOJI,
                                };
                                (m &&
                                    (l = {
                                        page: null != c ? ex.liQ.GUILD_CHANNEL : ex.liQ.DM_CHANNEL,
                                        section: ex.JJy.EMOJI_PICKER_POPOUT,
                                        object: ex.ZSU.EMOJI,
                                    }),
                                    (0, W._7)({
                                        emoji: e.emoji,
                                        location: l,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === ey.tm.NEWLY_ADDED_EMOJI &&
                                            R.A.isNewerThanLastSeen(c, e.emoji.id),
                                    }),
                                    s({ emoji: e.emoji, willClose: !i.shiftKey, isBurst: m }));
                            }
                        },
                        [s, r, c, n, f, t, m],
                    ),
                    {
                        gridDispatch: g,
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: _,
                        isUsingKeyboardNavigation: y,
                    } = (0, D.Ff)({
                        columnCounts: i,
                        gridNavigatorId: ey.lq,
                        itemGrid: a,
                        itemList: o,
                        onGridNavigatorItemSelect: E,
                        onGridNavigatorPositionChange: t7,
                    });
                return (
                    l.useEffect(
                        () =>
                            P.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: i } = e;
                                    i !== M.t.GRID_NAVIGATOR_EVENT && g({ type: u.n.SET_FOCUSED_POSITION, x: t, y: n });
                                },
                            ),
                        [g],
                    ),
                    {
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: _,
                        isUsingKeyboardNavigation: y,
                    }
                );
            })({
                pickerIntention: i,
                analyticsLocation: e8,
                columnCounts: td,
                onSelectEmoji: Y,
                onSelectPackEmoji: th,
                emojiGrid: tu,
                emojiList: eT,
                channelGuildId: eW,
                isBurstReaction: eq,
            });
        (((e, t) => {
            let [n, i] = l.useState(null);
            (l.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                l.useEffect(() => {
                    i(P.Om.getState().activeCategoryIndex);
                }, [e]));
        })(q, eT),
            l.useLayoutEffect(() => {
                eA && eR.current?.focus();
            }, [q, te, eR, eA]),
            (t = l.useRef(eM)),
            l.useEffect(() => {
                (eA && t.current && !eM && eR.current?.focus(), (t.current = eM));
            }, [eA, eM, eR]),
            l.useEffect(() => {
                ee || (0, k.Ri)("");
            }, [ee]),
            l.useEffect(
                () => (
                    V.default.track(ex.HAw.OPEN_POPOUT, {
                        type: e3 ?? "Emoji Picker",
                        guild_id: eW,
                        location: e5,
                        ...(0, y.dI)(r),
                    }),
                    () => {
                        (ne.cancel(), nt.cancel());
                    }
                ),
                [e3, eW, e5, r],
            ),
            (0, p.Ay)(() => ((0, W.V$)({ intention: i, location: e8 }), (ev.current = eb), P.Om.resetStoreState)),
            l.useEffect(() => () => (0, U.sF)(U._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = P.Om.getState().inspectedExpressionPosition;
                tu[t]?.[e] == null && 0 !== e && P.Om.setInspectedExpressionPosition(0, 0);
            }, [tu]),
            l.useEffect(() => {
                if (("" === ev.current && "" !== eb && (0, W.EG)(e8, i), "" !== eb && ev.current !== eb)) {
                    let e = P.Om.getAnalyticsId();
                    0 === tn
                        ? ne({ location: e8, searchQuery: eb, intention: i, loadId: e })
                        : nt({
                              totalResults: tn,
                              numEmojiLocked: tt?.locked.length ?? 0,
                              location: e8,
                              searchQuery: eb,
                              intention: i,
                              loadId: e,
                          });
                }
                ev.current = eb;
            }, [eb, e8, tn, tt, i]));
        let tx = el ?? (B ? "div" : E.l),
            tN = null != tr;
        function tj(e, t) {
            th(e, { ...t, isBurst: eq });
        }
        eC?.type === e_.a2.PREMIUM
            ? (n = (0, s.jsx)(t5.default, {
                  onUpsellClicked: tg,
                  emojiDescriptor: eC.emojiDescriptor,
                  pickerIntention: i,
                  analyticsLocation: e8,
                  onClose: () => eS(null),
                  channel: r,
              }))
            : eC?.type === e_.a2.ROLE_SUBSCRIPTION &&
              (n = (0, s.jsx)(w.A, { onClose: () => eS(null), guildId: eC.guildId, emojiId: eC.emojiId }));
        let tC = (0, A.A)((e, t, n) => {
                tj(
                    {
                        type: e_.bm.EMOJI,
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
            tS = (0, s.jsx)(e9, {
                channel: r,
                pickerIntention: i,
                emojiListRef: eT,
                onKeyDown: (e) => {
                    (t_?.(e), ep?.(e));
                },
                searchBarRef: eR,
                onFocus: eI,
                autoFocus: eA,
                accessory: eN,
                headerClassName: en,
                diversitySurrogate: te,
                isBurstReaction: ez,
                onBurstReactionToggle: function () {
                    (eZ(!ez), eR.current?.focus());
                },
                burstToggleRef: eX,
                renderHeader: ec,
                showAddEmojiButton: ef,
                closePopout: c,
            }),
            tv = [];
        C.Ay.hasFavoriteEmojis(eW) || tv.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tb = (0, s.jsxs)(l.Fragment, {
                children: [
                    B ? tS : null,
                    (0, s.jsxs)("div", {
                        className: e6.uK,
                        ref: eO,
                        children: [
                            (0, s.jsxs)("div", {
                                children: [
                                    (0, s.jsx)(t3.A, { channel: r, closePopout: c }),
                                    (0, s.jsx)(j.Ay, {
                                        contentTypes: tv,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, s.jsx)(eV.A, { markAsDismissed: () => n(eo.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            er
                                ? null
                                : (0, s.jsx)("div", {
                                      className: e6.Iy,
                                      id: ey.lq,
                                      ...tA,
                                      children: tN
                                          ? (0, s.jsx)(t1, {
                                                collapsedSections: ts,
                                                diversitySurrogate: te,
                                                emojiGrid: tu,
                                                emojiListRef: eT,
                                                emojiSize: f,
                                                getEmojiItemProps: tI,
                                                getEmojiRowProps: tp,
                                                gridWidth: tr,
                                                isUsingKeyboardNavigation: ty,
                                                onEmojiSelect: tj,
                                                onRemovePack: eH,
                                                onViewEmojiPacks: eL ? ew : void 0,
                                                showEmojiPacksDiscovery: eF,
                                                onDismissEmojiPacksDiscovery: eK,
                                                setUpsellConfigs: eS,
                                                rowCount: tu.length,
                                                rowCountBySection: ta,
                                                sectionDescriptors: to,
                                                setCollapsedSections: tl,
                                                channelGuildId: eW,
                                                messageId: ea,
                                                isBurstReaction: eq,
                                                listHeaderClassName: eu,
                                            })
                                          : null,
                                  }),
                        ],
                    }),
                    (0, s.jsx)(tc, { emojiGrid: tu, className: e6.qV, guildId: eW, pickerIntention: i, channel: r }),
                    n,
                    i === e4.EmojiIntention.REACTION
                        ? (0, s.jsx)(X.A, { targetElementRef: eX, shouldShow: ez && !eY, onDismiss: () => eZ(!1) })
                        : null,
                ],
            }),
            tO = (0, s.jsx)(g.A, {
                ...e8,
                children: (0, s.jsxs)(tx, {
                    id: ey.Do,
                    "aria-labelledby": B && !eM ? ey.k1 : void 0,
                    role: B && !eM ? "tabpanel" : void 0,
                    className: a()(e6.iE, { [e6.r6]: B, [e6.cB]: eq }),
                    children: [
                        B || eM ? null : tS,
                        (0, s.jsx)("div", {
                            className: a()(e6.Fb, et, { [e6.eW]: eM && !B }),
                            onScroll: t6,
                            children: eM ? (0, s.jsx)(O.A, { onBack: () => eD?.(!1), onSelectEmoji: tC }) : tb,
                        }),
                        er || eM
                            ? null
                            : (0, s.jsx)(eJ, {
                                  className: a()(e6.jv, ed),
                                  emojiListRef: eT,
                                  sectionDescriptors: to,
                                  intention: i,
                                  channel: r,
                                  fallbackGuildId: eW,
                                  showOnlyUnicode: em,
                                  pinnedPacks: eB,
                                  onViewEmojiPacks: eL ? ew : void 0,
                                  showEmojiPacksDiscovery: eF,
                                  onDismissEmojiPacksDiscovery: eG,
                              }),
                    ],
                }),
            });
        return (0, s.jsx)(x.f5, { value: e7, children: tO });
    });
