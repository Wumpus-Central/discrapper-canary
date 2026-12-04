(n.r(t), n.d(t, { EmojiPickerContainerContext: () => ns, default: () => nd }), n(321073));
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
    g = n(305866),
    h = n(554375),
    E = n(820284),
    I = n(212245),
    p = n(964486),
    A = n(765548),
    y = n(793574),
    x = n(149468),
    _ = n(688810),
    j = n(263775),
    N = n(379848),
    C = n(121681),
    S = n(770335),
    b = n(490035),
    v = n(156880),
    O = n(429573),
    T = n(807300),
    R = n(598770),
    L = n(451731),
    P = n(850992),
    k = n(151271),
    M = n(60587),
    w = n(887695),
    D = n(564068),
    U = n(450510),
    G = n(778705),
    F = n(253932),
    K = n(808728),
    J = n(287809),
    V = n(129230),
    H = n(474090),
    B = n(240248),
    z = n(822123),
    W = n(141862),
    $ = n(316884),
    Z = n(370968),
    X = n(200589),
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
var eg = n(318845),
    eh = n(407698),
    eE = n(941971),
    eI = n(531685),
    ep = n(535622),
    eA = n(724511),
    ey = n(484333),
    ex = n(732139),
    e_ = n(652215),
    ej = n(698279);
let eN = "expression-guild-",
    { itemIdForIndex: eC } = (0, eg.J)(eN),
    eS = `${eN}view-emoji-packs`,
    eb = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_GUILD_CATEGORY_ICON_SIZE),
    ev = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_GUILD_CATEGORY_ICON_MARGIN_VERICAL),
    eO = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_SIZE),
    eT = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_MARGIN_VERTICAL),
    eR = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_PADDING),
    eL = (0, B.xI)(em.__invalid_unicodeCategoryShortcutHeight),
    eP = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_CATEGORY_SEPARATOR_SIZE),
    ek = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_CATEGORY_SEPARATOR_MARGIN_VERTICAL),
    eM = eO + ev + 2 * eR,
    ew = eP + 2 * ek,
    eD = eb + ev,
    eU = eD + ew,
    eG = eO + eT + 2 * eR,
    eF = eO + 2 * eR + 2 * ev + eP;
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
        g = (0, Q.rm)(eC(n)),
        h = o.type === ex.s.GUILD || o.type === ex.s.PACK ? null : o.id,
        E = t === n,
        I = !d && u,
        p = o.type === ex.s.GUILD ? o.guild : null,
        A = o.type === ex.s.PACK ? o.pack : null,
        y = (0, s.jsxs)(ee.D, {
            innerRef: m,
            ...g,
            "aria-label": o.type === ex.s.PACK ? o.pack.name : (0, z.wt)(o, p),
            className: a()({
                [em.ZG]: null != p,
                [em.td]: null != A,
                [em.Q0]: null != A && E,
                [em.Bj]: null == p && null == A,
                [em.s6]: null == p && null == A && E,
                [em.xg]: o.type === ex.s.RECENT,
            }),
            onClick: () => {
                (null != p &&
                    V.default.track(e_.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                        location: i?.location,
                        tab: ej.kx.EMOJI,
                        guild_id: p.id,
                    }),
                    c(n));
            },
            children: [
                (0, s.jsx)("div", {
                    className: em.a$,
                    children: (0, s.jsx)(eE.A, { hovered: f, selected: E, size: "small" }),
                }),
                o.type === ex.s.GUILD
                    ? (0, s.jsx)(eA.A, { guild: o.guild, isSelected: E, shouldAnimate: I, isLocked: o.isNitroLocked })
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
        x = r[n + 1],
        _ = r[n - 1],
        j = null != A && null != _ && _.type !== ex.s.PACK,
        N = null != A && x?.type !== ex.s.PACK,
        C = null != x && o.type === ex.s.GUILD && x.type !== ex.s.GUILD;
    return null != p
        ? (0, s.jsxs)(l.Fragment, {
              children: [
                  (0, s.jsx)(eh.Q, { guild: p, children: y }),
                  C ? (0, s.jsx)("hr", { className: em.ny }, "separator") : null,
              ],
          })
        : null != A
          ? (0, s.jsxs)(l.Fragment, {
                children: [
                    j ? (0, s.jsx)("hr", { className: em.ny }) : null,
                    (0, s.jsx)(et.m, { ariaHidden: !0, position: "right", text: A.name, children: y }),
                    N ? (0, s.jsx)("hr", { className: em.ny }) : null,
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
            showEmojiPacksDiscovery: g,
            onDismissEmojiPacksDiscovery: h,
        } = e,
        E = P.Om.useStore((e) => e.activeCategoryIndex),
        p = (0, ey.cr)({ sectionDescriptors: i, emojiListRef: n }),
        A = (0, I.p)(),
        y = (0, z.ss)(r, o, { guildId: o?.guild_id ?? c }),
        x = l.useMemo(() => (0, X.t)(u ? (0, z.CQ)() : y, m), [y, m, u]),
        _ = l.useRef(null),
        j = (0, d.bG)([eI.A], () => eI.A.isFocused()),
        N = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion, []),
        C = l.useMemo(
            () =>
                q().memoize(
                    (e, t) => {
                        let n = x[t];
                        if (null != n)
                            return (0, s.jsx)(
                                eK,
                                {
                                    activeIndex: E,
                                    analyticsContext: A,
                                    categories: x,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: p,
                                    isWindowFocused: j,
                                    useReducedMotion: N,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [E, A, x, p, j, N],
        ),
        S = l.useMemo(() => [8, 8, 0, 8], []),
        b = null != f ? eF : 0,
        v = l.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, s.jsx)(
                        ef,
                        { listItemId: eS, onClick: f, showDiscoveryDot: g, onDismissDiscovery: h },
                        "view-emoji-packs",
                    );
                };
        }, [f, g, h]),
        O = l.useCallback(
            (e, t) => {
                let n = x[t];
                if (n.type === ex.s.RECENT) return eM;
                if (n.type === ex.s.PACK) {
                    let e = x[t - 1],
                        n = x[t + 1];
                    return eD + (Number(null != e && e.type !== ex.s.PACK) + Number(n?.type !== ex.s.PACK)) * ew;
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
            nonUnicodeCategoryCount: T,
            firstUnicodeCategoryIndex: R,
            firstUnicodeCategoryOffsetTop: L,
            rowCountBySection: k,
        } = l.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                i = 0;
            x.forEach((s) => {
                s.type === ex.s.GUILD || s.type === ex.s.PACK
                    ? ((t += 1), (n += 1))
                    : s.type === ex.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let s = [e, n, i],
                l = x.some((e) => e.type === ex.s.PACK) ? (x[0]?.type === ex.s.PACK ? 1 : 2) : 0,
                r = b + eM + t * eD + eU + l * ew;
            return {
                nonUnicodeCategoryCount: t,
                firstUnicodeCategoryIndex: t,
                firstUnicodeCategoryOffsetTop: r,
                rowCountBySection: s,
            };
        }, [x, b]),
        [M, w] = l.useState(!0);
    l.useLayoutEffect(() => {
        w(T >= 7);
    }, [T]);
    let D = l.useCallback(
            (e) => {
                let t = _.current?.getListDimensions();
                null == t || (e + t.height - eP >= L ? w(!1) : w(!0));
            },
            [L],
        ),
        U = l.useCallback(
            (e) => {
                (e(R), _.current?.scrollTo(L));
            },
            [L, R],
        ),
        G = l.useCallback(
            (e, t) => {
                let n = x[e];
                if (null == n) return 0;
                let i = M ? eL : 0;
                if (n.type === ex.s.RECENT) return t ? 0 : eT;
                if (n.type === ex.s.PACK) return t ? i : ev;
                if (n.type === ex.s.GUILD) {
                    let n = x[e + 1];
                    return null != n && n.type !== ex.s.GUILD ? (t ? eP + -2 * ek + ev + i : ev) : t ? i : ev;
                }
                return t ? ev + i : 2 * ev;
            },
            [x, M],
        ),
        F = l.useMemo(
            () =>
                function (e, t) {
                    return (0, s.jsx)(l.Fragment, { children: t }, e);
                },
            [],
        ),
        K = M ? "shortcut" : "hiddenshortcut";
    return (0, s.jsx)(eg.A, {
        categoryListRef: _,
        expressionsListRef: n,
        className: t,
        store: P.Om,
        categories: x,
        listPadding: S,
        onScroll: D,
        renderCategoryListItem: C,
        renderSection: F,
        rowCount: x.length,
        categoryHeight: O,
        getScrollOffsetForIndex: G,
        rowCountBySection: k,
        navId: "emoji-picker-categories",
        itemIdPrefix: eN,
        renderListHeader: v,
        listHeaderHeight: b,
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
    ez = n(343032),
    eW = n(683063),
    e$ = n(463057),
    eZ = n(748798);
let eX = { tension: 750, mass: 2.5, friction: 70 };
function eY(e) {
    let { checked: t, onClick: n, buttonRef: i } = e,
        r = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion),
        o = J.default.getCurrentUser(),
        c = null != o && !(0, e$.TW)(o),
        u = c ? [] : [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP],
        [f, g] = (0, j.kn)(u),
        [h, E] = l.useState(!1),
        [I, p] = (0, eB.z)(() => ({})),
        A = (0, eH.animated)(ez.SuperReactionIcon);
    l.useEffect(() => {
        let e = f === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP;
        e && (g(eo.i.DISMISS), setTimeout(() => E(e), 200));
    }, [f, g]);
    let y = h ? eu.intl.string(eu.t["Osi/uy"]) : t && !c ? eu.intl.string(eu.t["5cRA/b"]) : eu.intl.string(eu.t.buV4av),
        x = h ? eu.intl.string(eu.t.ORK94p) : void 0;
    return (0, s.jsx)(eW.u, {
        position: "top",
        title: x,
        body: y,
        asset: (0, s.jsx)(er.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: h,
        children: (0, s.jsx)(ee.D, {
            innerRef: i,
            "aria-label": y,
            "aria-pressed": t,
            onClick: function () {
                (p({ from: { rotate: t ? "360deg" : "0deg" }, to: { rotate: t ? "0deg" : "360deg" }, config: eX }),
                    n?.(),
                    E(!1));
            },
            focusProps: { enabled: !1 },
            className: a()(eZ.Pf, { [eZ.wM]: t }),
            children: (0, s.jsx)(A, {
                style: r ? void 0 : I,
                size: "custom",
                width: 20,
                height: 20,
                color: t ? "white" : "currentColor",
                className: eZ.Kk,
            }),
        }),
    });
}
var eq = n(43990),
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
        d = (0, e1.Us)() === e_.BRT.OVERLAY,
        m = c || a,
        f = l.useCallback(
            async (e, i, s) => {
                (u(!0),
                    n(),
                    await (0, eQ.f)({
                        userImage: { data: e, file: i, image: s },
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
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(et.m, {
                asContainer: !0,
                text: d ? eu.intl.string(eu.t.RMbedC) : null,
                children: (0, s.jsx)(eq.$, {
                    text: eu.intl.string(eu.t.iMJO37),
                    variant: "secondary",
                    onClick: function () {
                        (x.Ay.trackWithMetadata(e_.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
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
let e7 = function (e) {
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
            onBurstReactionToggle: g,
            burstToggleRef: h,
            renderHeader: E,
            showAddEmojiButton: I = !0,
            closePopout: p,
        } = e,
        A = (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsx)(e8.A, {
                    emojiListRef: r,
                    gridNavigatorId: ex.lq,
                    onKeyDown: o,
                    ref: d,
                    onFocus: c,
                    autoFocus: u,
                    defaultSearchPlaceholder: (0, z.wT)(i, f),
                }),
                i === e4.EmojiIntention.REACTION ? (0, s.jsx)(eY, { checked: f, onClick: g, buttonRef: h }) : null,
                n ?? (0, s.jsx)(e5.A, { searchBarRef: d, className: e6.fx, selectedSurrogate: m }),
                i !== e4.EmojiIntention.NO_CUSTOM_EMOJI && I ? (0, s.jsx)(e3, { channel: t, closePopout: p }) : null,
            ],
        });
    return (0, s.jsx)("div", { className: a()(e6.wx, l), children: null != E ? E(A) : A });
};
var e9 = n(462887),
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
        case ey.bm.EMOJI:
            t = f?.emoji;
            break;
        case ey.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: f?.guildId, allNamesString: f?.name };
            break;
        default:
            t = null;
    }
    let g = (0, d.bG)([ts.A], () => (null !== t && t.type === S.i.GUILD ? ts.A.getGuild(t.guildId) : null), [t]),
        h = (0, d.bG)([tt.A], () => (null !== t && t.type === S.i.PACK ? tt.A.getPack(t.packId) : null), [t]),
        E = (0, d.bG)([eI.A], () => eI.A.isFocused()),
        I = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion, []),
        p = F.Sf.useSetting(),
        A = (0, z.O7)(o, to(t) ? t : null),
        y = (0, d.bG)([C.Ay], () => C.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: x } = (0, $.A)(o, c),
        _ = f?.type === ey.bm.EMOJI ? f.subCategory : ex.tm.NONE;
    if (
        (l.useEffect(() => {
            let e = Date.now();
            return () => {
                Date.now() - e >= 250 &&
                    to(t) &&
                    _ !== ex.tm.NONE &&
                    (_ === ex.tm.NEWLY_ADDED_EMOJI &&
                        null !== t &&
                        t.type === S.i.GUILD &&
                        (0, L.mz)(t.guildId, x[0].id),
                    null != m.source &&
                        (0, z.yB)({
                            emoji: t,
                            subCategory: _,
                            position: f.columnIndex + 1,
                            newlyAddedHighlight: _ === ex.tm.NEWLY_ADDED_EMOJI && R.A.isNewerThanLastSeen(o, t.id),
                        }));
            };
        }),
        null == t)
    )
        return null;
    let j = (function (e, t) {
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
                    ? (0, s.jsx)("img", { className: ta.Kk, src: (0, e9.M)(r) ? a : o, alt: "" })
                    : (0, s.jsx)("img", { className: ta.Kk, src: (0, e9.M)(r) ? t : i, alt: "" });
            }
        })(t, { allowAnimatedEmoji: p, sectionsExpandedFromThreeRows: y, theme: ti.A.theme }),
        N =
            null != g
                ? (0, s.jsx)(eA.A, { className: ta.__invalid_guildIcon, guild: g, shouldAnimate: !I && E })
                : null;
    i =
        "EXPAND_OR_COLLAPSE_EMOJI" === t.type
            ? y.has(t.guildId)
                ? eu.intl.string(eu.t["/K2RDH"])
                : eu.intl.string(eu.t.NZI2Zk)
            : (0, tr.N)(t);
    let b = (function (e) {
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
    })({ inspectedEmoji: t, channel: u, guildId: o, intention: c, guild: g, pack: h });
    return (0, s.jsx)(tn.A, {
        className: r,
        graphicPrimary: j,
        graphicSecondary: N,
        titlePrimary: i,
        titleSecondary: b,
        isFavorite: A,
        emojiSubCategory: _,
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
    tI = n(962125),
    tp = n(856459),
    tA = n(240864),
    ty = n(286509),
    tx = n(526292),
    t_ = n(89366),
    tj = n(694080),
    tN = n(82498),
    tC = n(202639),
    tS = n(414872),
    tb = n(521440),
    tv = n(559106),
    tO = n(304072),
    tT = n(736653),
    tR = n(189551),
    tL = n(594061),
    tP = n(771104),
    tk = n(442433),
    tM = n(7584),
    tw = n(147421),
    tD = n(723702),
    tU = n(140735),
    tG = n(194261),
    tF = n(336615),
    tK = n(955388);
let tJ = q().memoize(
        (e) =>
            `${e * e4.he.NonDiversityPerRow}px ${e * Math.ceil(tM.Ay.numNonDiversitySprites / e4.he.NonDiversityPerRow)}px`,
    ),
    tV = q().memoize(
        (e) => `${e * e4.he.DiversityPerRow}px ${e * Math.ceil(tM.Ay.numDiversitySprites / e4.he.DiversityPerRow)}px`,
    ),
    tH = l.memo(function (e) {
        let { emoji: t, size: i, surrogateCodePoint: r, allowAnimatedEmoji: o, "aria-label": c, isLocked: u } = e,
            d = (() => {
                if (!t.useSpriteSheet) {
                    let e = null == t.id ? t.url : tl.Ay.getEmojiURL({ id: t.id, animated: o && t.animated, size: 48 });
                    return null != e
                        ? (0, s.jsx)(tF.A, {
                              className: tK.N1,
                              "aria-label": c,
                              src: e,
                              size: i,
                              alt: (0, tr.N)(t) ?? "",
                          })
                        : null;
                }
                return (0, s.jsx)("div", {
                    className: a()(tK.xA, { [tK.N1]: u }),
                    style: (function (e, t, i) {
                        let s, l, r;
                        if (!e.useSpriteSheet) return;
                        let a = null != e.index ? e.index : 0;
                        e.hasDiversity
                            ? ((s = n(12303)(`./spritesheet-${t}-${i}.png.js`).default),
                              (l = tV(i)),
                              (r = e4.he.DiversityPerRow))
                            : ((s = n(145519)(`./spritesheet-emoji-${i}.png.js`).default),
                              (l = tJ(i)),
                              (r = e4.he.NonDiversityPerRow));
                        let o = (-a % r) * i,
                            c = -Math.floor(a / r) * i;
                        return {
                            backgroundImage: `url('${s}')`,
                            backgroundPosition: `${o}px ${c}px`,
                            backgroundSize: l,
                            height: i,
                            width: i,
                        };
                    })(t, r, i),
                    children: (0, s.jsx)(tU.A, { children: c }),
                });
            })();
        return (0, s.jsxs)(l.Fragment, {
            children: [
                d,
                u
                    ? (0, s.jsx)("div", {
                          className: tK.iD,
                          style: { width: i, height: i },
                          children: (0, s.jsx)(tG.LockIcon, { size: "xs", color: "currentColor", className: tK.fi }),
                      })
                    : null,
            ],
        });
    });
var tB = n(537911);
function tz(e) {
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
            size: g,
            surrogateCodePoint: h,
            allowAnimatedEmoji: E,
            selectedItemClassName: I,
            inNitroLockedSection: p,
            ref: A,
            ...y
        } = e,
        x = (0, d.bG)([ts.A], () => (n.type === S.i.GUILD ? ts.A.getGuild(n.guildId) : void 0), [n]);
    return (0, s.jsx)(tv.vN, {
        children: (0, s.jsx)("button", {
            ...y,
            className: a()(tB._X, { [tB.lG]: l, [tB.Lh]: r, [tB.Bx]: o, [I ?? ""]: o, [tB.TV]: u }),
            "data-type": M.g.EMOJI,
            "data-id": n.id,
            "data-name": n.name,
            "data-surrogates": "surrogates" in n ? n.surrogates : null,
            "data-animated": n.animated ? "true" : null,
            ref: A,
            children: (0, s.jsx)(tH, {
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
                isLocked: c && !p,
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
            showEmojiFavoriteTooltip: g,
            surrogateCodePoint: h,
            selectedItemClassName: E,
            getEmojiItemProps: I,
            isMediumSize: p,
            isLargeSize: A,
            pulseItemKey: y,
            allowAnimatedEmoji: x,
            setPulseItemKey: _,
            messageId: j,
            isBurstReaction: N,
            rowPosition: b,
            inNitroLockedSection: v,
        } = e,
        [O, T] = l.useState(""),
        R = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion),
        L = (0, d.bG)([C.Ay], () => C.Ay.getDisambiguatedEmojiContext(o), [o]),
        P = l.useRef(null),
        { emoji: k, size: M, isDisabled: w, columnIndex: D } = t;
    function G() {
        m.current || f.current || c(t);
    }
    let { ref: F, tabIndex: K, onFocus: J, ...V } = I(D, a) ?? {},
        H =
            O !== `${D}:${a}`
                ? (0, s.jsx)(tz, {
                      ref: F,
                      emoji: k,
                      isFavorite: L.isFavoriteEmojiWithoutFetchingLatest(k),
                      isLargeSize: A,
                      isMediumSize: p,
                      isInspected: r,
                      isDisabled: w,
                      showPulse: y === i,
                      allowAnimatedEmoji: x,
                      onFocus: J ?? G,
                      onMouseMove: G,
                      onClick: (e) => {
                          if (
                              null != P.current &&
                              null != b &&
                              null != j &&
                              !e.shiftKey &&
                              null != k.name &&
                              N &&
                              !R &&
                              x
                          ) {
                              let e = null == k.id ? tM.Ay.convertNameToSurrogate(k.name) : k.name,
                                  t = P.current.getBoundingClientRect();
                              ((t.x = b.x + (D + 1) * M), T(`${D}:${a}`), (0, tw.h)(j, e, k.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || f.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !C.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(k) &&
                                  _(i),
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
                      columnIndex: D,
                      rowIndex: a,
                      size: M,
                      surrogateCodePoint: h,
                      selectedItemClassName: E,
                      inNitroLockedSection: v,
                  })
                : null;
    return (0, l.createElement)(
        "li",
        { ...V, key: i, ref: P },
        g
            ? (0, s.jsx)(et.m, {
                  text: eu.intl.formatToPlainString(eu.t.glqNsf, { key: (0, tD.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: H,
              })
            : H,
    );
}
let t$ = (e) => {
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
            rowIndex: g,
            allowAnimatedEmoji: h,
            showEmojiFavoriteTooltip: E,
            channelGuildId: I,
            category: p,
            selectedItemClassName: A,
            messageId: y,
            isBurstReaction: x,
            inNitroLockedSection: _,
            handleScrollUpOnSectionCollapse: j,
        } = e,
        N = n(619508),
        C = n(404828),
        b = n(600003),
        v = n(318121),
        O = n(443336),
        T = n(258901),
        L = n(135974),
        k = n(8013),
        M = (0, tT.Ay)(),
        w = P.Om.getState(),
        [D, U] = l.useState(w.inspectedExpressionPosition),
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
    let J = i === ex.as.LARGE,
        H = i === ex.as.MEDIUM;
    function B(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case ey.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: i } = e,
                    c = D.rowIndex === n && D.columnIndex === i,
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, e9.M)(M)
                                ? T
                                : k
                            : (0, e9.M)(M)
                              ? N
                              : C
                        : c
                          ? (0, e9.M)(M)
                              ? O
                              : L
                          : (0, e9.M)(M)
                            ? b
                            : v,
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
                        { visibleRowIndex: E, columnIndex: I } = e,
                        { ref: p, tabIndex: y, onFocus: x, ..._ } = u(I, g) ?? {},
                        j = D.rowIndex === E && D.columnIndex === I;
                    function N() {
                        m.current || f.current || o(e);
                    }
                    return (0, l.createElement)(
                        "li",
                        { ..._, key: t },
                        (0, s.jsx)(tv.vN, {
                            children: (0, s.jsx)("button", {
                                "aria-label": d,
                                ref: p,
                                className: a()(tB._X, {
                                    [tB.lG]: J,
                                    [tB.Lh]: H,
                                    [tB.Bx]: j && !h,
                                    [A ?? ""]: j,
                                    [tB.TV]: G === t,
                                }),
                                onFocus: x ?? N,
                                onMouseOver: N,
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
                                (0, tR.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                V.default.track(e_.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, s.jsx)("img", { className: tB.Kk, src: d, alt: "" }),
                    ariaLabel: h,
                    shouldShowRoundHighlight: !0,
                });
            }
            case ey.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: i } = e,
                    l = D.rowIndex === i && D.columnIndex === n;
                return (0, s.jsx)(
                    tW,
                    {
                        rowIndex: g,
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
                        showEmojiFavoriteTooltip: E,
                        messageId: y,
                        isBurstReaction: x,
                        rowPosition: K?.current?.getBoundingClientRect(),
                        inNitroLockedSection: _,
                    },
                    t,
                );
            }
        }
    }
    function z(e) {
        return (0, s.jsx)("ul", {
            ...d(g),
            className: a()(tB.ND, { [tB.HO]: J, [tB.X$]: H }),
            ref: K,
            children: e.map(B),
        });
    }
    if (p !== ex.s.TOP_GUILD_EMOJI) return z(t);
    let W = t.filter(
            (e) =>
                e.subCategory === ex.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === ex.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === S.i.GUILD &&
                    !R.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        $ = t.filter(
            (e) =>
                e.subCategory === ex.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === S.i.GUILD &&
                R.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
        );
    return 0 === $.length
        ? z(t)
        : (0, s.jsxs)("div", {
              className: tB.Ng,
              children: [
                  (0, s.jsx)("div", { className: a()(tB.V6, { [tB.$3]: 0 === W.length }), children: z(W) }),
                  (0, s.jsxs)("div", {
                      className: tB.bc,
                      children: [
                          (0, s.jsx)("div", {
                              className: a()(tB.eE, { [tB.eM]: 1 === $.length, [tB.Wk]: W.length > 0 }),
                              children: z($),
                          }),
                          (0, s.jsxs)("div", {
                              className: a()(tB.lD, { [tB.EI]: J, [tB.qU]: H, [tB.Wk]: W.length > 0 }),
                              children: [
                                  (0, s.jsx)(tP.A, { foreground: tB.rI }),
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
var tZ = n(682901),
    tX = n(650583),
    tY = n(618723);
let tq = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_TOP),
    tQ = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_RIGHT),
    t0 = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_BOTTOM),
    t1 = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_SEARCH_RESULTS_PADDING_TOP),
    t2 = (0, B.xI)(f.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    t3 = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_SECTION_MARGIN_BOTTOM),
    t5 = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_CONTAINER_PADDING_VERTICAL),
    t8 = tp.D + (0, B.xI)(tf.A.space.PX_10),
    t4 = t8 + t1,
    t6 = l.memo(function (e) {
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
                showEmojiPacksDiscovery: g,
                onDismissEmojiPacksDiscovery: h,
                setUpsellConfigs: E,
                sectionDescriptors: p,
                rowCountBySection: A,
                collapsedSections: x,
                setCollapsedSections: j,
                getEmojiItemProps: N,
                getEmojiRowProps: C,
                rowCount: S,
                isUsingKeyboardNavigation: v,
                channelGuildId: O,
                messageId: T,
                isBurstReaction: R,
                listHeaderClassName: L,
            } = e,
            D = +!!(0, b.H)("emoji_picker_list"),
            G = (0, k.RQ)((e) => e.searchQuery),
            K = "" !== G,
            B = g && null != f,
            W = 0;
        B && (W = K ? t4 : t8);
        let $ = l.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), h(e));
                },
                [o, h],
            ),
            Z = l.useCallback(
                () =>
                    B && null != f
                        ? (0, s.jsx)(
                              "div",
                              {
                                  className: a()(tY.cn, { [tY.tY]: K }),
                                  onKeyDown: (e) => {
                                      e.key !== tX.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, s.jsx)(tp.A, { onViewEmojiPacks: f, onDismiss: $ }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [B, K, f, $],
            ),
            X = l.useRef(!1),
            Y = P.Om.useStore((e) => e.activeCategoryIndex),
            Q = F.Sf.useSetting(),
            ee = (0, d.bG)([J.default], () => J.default.getCurrentUser()),
            et = (0, H.ki)(ee),
            { location: en } = (0, I.p)(),
            { analyticsLocations: ei } = (0, _.Ay)(),
            [es, el] = l.useState(0),
            [ea, eo] = l.useState(!1),
            {
                listPadding: ed,
                renderRow: em,
                renderSection: ef,
                renderSectionHeader: eg,
                renderSectionFooter: eh,
                sectionMarginBottom: eE,
                sectionHeaderHeight: eI,
                sectionFooterHeight: eN,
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
                        getEmojiItemProps: g,
                        getEmojiRowProps: h,
                        isScrolling: E,
                        isUsingKeyboardNavigation: p,
                        allowAnimatedEmoji: A,
                        channelGuildId: y,
                        messageId: x,
                        isBurstReaction: _,
                        listHeaderClassName: j,
                        activeSectionIndex: N,
                        emojiListRef: C,
                        hasListHeader: S,
                    } = e,
                    b = (0, I.p)(),
                    v = l.useRef(0),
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
                                    V.default.track(e_.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                        location: b.location,
                                        tab: ej.kx.EMOJI,
                                        collapsed: !s,
                                        guild_id: n.id,
                                    }),
                                f(i));
                        },
                        [b, t, f],
                    ),
                    k = l.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === ey.bm.EMOJI ? (0, tr.N)(e.emoji) : e.name;
                        (0 !== v.current && window.cancelAnimationFrame(v.current),
                            (v.current = window.requestAnimationFrame(() => {
                                (P.Om.setInspectedExpressionPosition(t, n, M.t.MOUSE_EVENT),
                                    P.Om.setSearchPlaceholder(i),
                                    (v.current = 0));
                            })));
                    }, []),
                    w = (0, d.bG)([U.HP], () => U.HP.hasHotspot(U._2.FAVORITE_EMOJI_TOOLTIP), []),
                    D = l.useMemo(
                        () =>
                            q().memoize((e, t) => {
                                let n = i[e],
                                    l = m[t.sectionIndex];
                                return (0, s.jsx)(
                                    t$,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: r,
                                        surrogateCodePoint: O,
                                        onInspect: k,
                                        onSelect: o,
                                        getEmojiItemProps: g,
                                        getEmojiRowProps: h,
                                        isScrolling: E,
                                        isUsingKeyboardNavigation: p,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: w,
                                        channelGuildId: y,
                                        category: l.sectionId,
                                        selectedItemClassName: tY.__invalid_selectedItem,
                                        messageId: x,
                                        isBurstReaction: _,
                                        inNitroLockedSection: l.isNitroLocked,
                                        handleScrollUpOnSectionCollapse: function () {
                                            C.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [i, m, r, O, k, o, g, h, E, p, A, w, y, x, _, C],
                    );
                l.useEffect(() => () => D.cache?.clear?.(), [D]);
                let G = l.useMemo(
                        () =>
                            q().memoize((e) => {
                                let n = m[e];
                                if (null == n) return;
                                let { guild: i, pack: l, categoryId: r, type: o, sectionId: u } = n;
                                if (o === ex.s.SEARCH_RESULTS) return;
                                let d = (function (e) {
                                        let { type: t, guild: n, categoryId: i } = e;
                                        return t === ex.s.PACK
                                            ? (0, s.jsx)(er.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === ex.s.GUILD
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
                                null != r && (f = (0, z.Nu)(r, i?.name));
                                let g = N === e,
                                    h = n.isNitroLocked,
                                    E = h && !g,
                                    I = h && g,
                                    p =
                                        o === ex.s.PACK
                                            ? (0, s.jsx)("div", {
                                                  className: tY.uE,
                                                  children: (0, s.jsx)(tm.Q, {
                                                      text: eu.intl.string(ec.default["2zxYCx"]),
                                                      textVariant: "body-sm/medium",
                                                      variant: "secondary",
                                                      "aria-label": `${eu.intl.string(ec.default["2zxYCx"])} ${l.name}`,
                                                      onKeyDown: (e) => {
                                                          e.key !== tX.dh.ESCAPE && e.stopPropagation();
                                                      },
                                                      onClick: () => c(l.id),
                                                  }),
                                              })
                                            : void 0;
                                return (0, s.jsx)(
                                    ty.A,
                                    {
                                        className: a()(tY.wx, j, { [tY.RA]: E, [tY.sp]: I }),
                                        icon: d,
                                        isCollapsed: t.has(u),
                                        onClick: () => L(u, i),
                                        trailing: p,
                                        children: f,
                                    },
                                    u,
                                );
                            }),
                        [m, t, L, j, N, c],
                    ),
                    F = (0, tx.k0)(),
                    K = l.useCallback(
                        (e, n) => {
                            let i = m[e],
                                l = R(e),
                                r = T(e),
                                o = i.type === ex.s.PACK && 0 === i.count;
                            return (0, s.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    className: a()(tY.Wy, {
                                        [tY.YD]: e === m.length - 1,
                                        [tY.jl]: t.has(i.sectionId) || o,
                                        [tY.cW]: i.isNitroLocked,
                                        [tY.T5]: l || r,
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
                                  ? (0, s.jsx)("div", { className: tY.pQ })
                                  : null,
                        [R, T, F],
                    ),
                    H = l.useCallback((e) => (R(e) ? 41 : 33 * !!T(e)), [R, T]),
                    B = l.useCallback(
                        (e) =>
                            e === m.length - 1 ||
                            t.has(m[e]?.sectionId) ||
                            (m[e]?.type === ex.s.PACK && m[e]?.count === 0) ||
                            R(e) ||
                            T(e)
                                ? 0
                                : t3,
                        [t, m, R, T],
                    );
                return {
                    listPadding: l.useMemo(() => ["" === u || S ? tq : t1, tQ, t0, 0], [u, S]),
                    renderRow: D,
                    renderSection: K,
                    renderSectionHeader: G,
                    renderSectionFooter: J,
                    sectionMarginBottom: B,
                    sectionHeaderHeight: l.useCallback((e) => (m[e].type === ex.s.SEARCH_RESULTS ? 0 : t2), [m]),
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
                sectionDescriptors: p,
                setCollapsedSections: j,
                getEmojiItemProps: N,
                getEmojiRowProps: C,
                isScrolling: X,
                isUsingKeyboardNavigation: v,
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
                                t.findLastIndex((t) => t.offset.top <= e + D),
                                0,
                            ),
                        );
                },
                [o, D],
            );
        l.useLayoutEffect(() => {
            eC(o.current?.getScrollerNode()?.scrollTop ?? 0);
        }, [o, eC, p, A, G, W]);
        let eS = (0, w.Fk)({
            activeCategoryIndex: Y,
            isScrolling: X,
            listRef: o,
            onActiveCategoryIndexChange: function (e) {
                "" === G && P.Om.setActiveCategoryIndex(e);
            },
            scrollOffset: D,
            searchQuery: G,
            disableForSearch: !1,
        });
        (0, w.FV)({ searchQuery: G, activeCategoryIndex: Y, listRef: o });
        let eb = l.useCallback(
                (e) => {
                    (eS(e),
                        eC(e),
                        t7({
                            emojiListRef: o,
                            sectionDescriptors: p,
                            scrollTop: e,
                            searchQuery: G,
                            setShowUpsell: eo,
                        }));
                },
                [eS, eC, o, p, G, eo],
            ),
            ev = p.length > 0;
        (l.useEffect(() => {
            ea &&
                (V.default.track(e_.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tZ.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, tj.sq)(e_.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, tN.uq)(tZ.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, ea]),
            l.useEffect(() => {
                "" !== G && eo(!1);
            }, [G]));
        let eO = l.useRef(null);
        l.useEffect(
            () => (
                clearTimeout(eO.current),
                (eO.current = setTimeout(() => {
                    (ev
                        ? tg.O.announce(eu.intl.string(eu.t.uZ4F2O), "polite")
                        : tg.O.announce(eu.intl.string(eu.t.IxxiKF), "assertive"),
                        (eO.current = null));
                }, 200)),
                () => {
                    clearTimeout(eO.current);
                }
            ),
            [ev, G],
        );
        let eT = (0, s.jsx)(te.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eu.intl.string(eu.t.IxxiKF),
        });
        return (0, s.jsxs)("div", {
            className: tY.AD,
            children: [
                ev
                    ? (0, s.jsx)(tI.A, {
                          role: "none presentation",
                          className: tY.p_,
                          listPadding: ed,
                          renderListHeader: B ? Z : void 0,
                          listHeaderHeight: B ? W : void 0,
                          onScroll: eb,
                          renderRow: em,
                          renderSection: ef,
                          renderSectionHeader: eg,
                          renderSectionFooter: eh,
                          rowCount: S,
                          rowCountBySection: A,
                          rowHeight: c + 2 * t5,
                          sectionHeaderHeight: eI,
                          sectionMarginBottom: eE,
                          sectionFooterHeight: eN,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : B
                      ? (0, s.jsxs)(th.B, {
                            className: tY.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [Z(), (0, s.jsx)(tE.A, { message: eT, className: tY.XE })],
                        })
                      : (0, s.jsx)(tE.A, { message: eT, className: tY.BZ }),
                et || tu.Fr
                    ? null
                    : (0, s.jsx)(tC.d, {
                          showUpsell: ea,
                          text:
                              ((t = (0, e$.Dd)(tZ.PremiumTypes.TIER_2)),
                              eu.intl.format(eu.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      E({ type: ey.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, t_.qD)()), (0, e$.LE)(n, tZ.pe.TIER_2) ?? eu.intl.string(eu.t.BmJkbd)),
                          buttonAnalyticsObject: { section: e_.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, s.jsx)(tb.l, {
                              size: "sm",
                              className: tY.ij,
                              location: y.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    t7 = q().throttle(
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
var t9 = n(178898),
    ne = n(148361);
let nt = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_CONTAINER_PADDING_HORIZONTAL),
    nn = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_LEFT);
function ni(e) {
    return e.stopPropagation();
}
var ns =
    (((i = {})[(i.NONE = 0)] = "NONE"),
    (i[(i.TABS_EXPRESSION_PICKER = 1)] = "TABS_EXPRESSION_PICKER"),
    (i[(i.NO_TABS_EXPRESSION_PICKER = 2)] = "NO_TABS_EXPRESSION_PICKER"),
    i);
function nl(e, t) {
    P.Om.setInspectedExpressionPosition(e, t, M.t.GRID_NAVIGATOR_EVENT);
}
let nr = c()(z.bo, 200),
    na = c()(z.Wi, 200),
    no = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    nc = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    nu = [],
    nd = l.memo(function (e) {
        let t,
            n,
            {
                pickerIntention: i,
                channel: r,
                guildId: o,
                closePopout: c,
                emojiSize: f = ex.as.MEDIUM,
                hasTabWrapper: B = !1,
                onSelectEmoji: Y,
                containerWidth: q,
                onNavigateAway: Q,
                persistSearch: ee,
                className: et,
                headerClassName: en,
                analyticsOverride: ei = no,
                searchProps: es = {},
                wrapper: el,
                shouldHidePickerActions: er = !1,
                messageId: ea,
                renderHeader: ec,
                listHeaderClassName: eu,
                categoryListClassName: ed,
                showOnlyUnicode: em = !1,
                showAddEmojiButton: ef,
                ref: eg,
                isViewingEmojiPacks: eh,
                onViewEmojiPacksChange: eE,
            } = e,
            { onFocus: eI, onKeyDown: ep, autoFocus: eA = !0, accessory: ej } = es,
            eN = (0, d.bG)([K.A], () => (null != o ? K.A.getDefaultChannel(o) : null), [o]),
            [eC, eS] = l.useState(null),
            eb = l.useRef(""),
            ev = (0, k.RQ)((e) => e.searchQuery),
            eO = l.useRef(null),
            eT = l.useRef(null),
            eR = l.useRef(null),
            eL = (0, b.H)("emoji_picker") && !em && (0, X.z)(i);
        l.useEffect(() => {
            eL && (0, v.Fp)();
        }, [eL]);
        let [eP, ek] = l.useState(!1),
            eM = eL && (eh ?? eP),
            ew = eE ?? ek,
            eD = l.useCallback(() => ew(!0), [ew]),
            [eU, eG] = (0, j.kn)(!eL || er || eM ? nu : nc),
            eF = eU === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eK = l.useCallback(
                (e) => {
                    (e === eo.i.USER_DISMISS && eR.current?.focus(), eG(e));
                },
                [eG],
            ),
            eH = l.useCallback((e) => {
                (eR.current?.focus(), (0, v.M5)(e));
            }, []),
            eB = (0, T.A)(eL);
        null == r && null != eN && (r = eN);
        let ez = r?.getGuildId() ?? o ?? null,
            [eW, e$] = l.useState(!1),
            eZ = l.useRef(null),
            eX = J.default.getCurrentUser(),
            eY = (0, H.ki)(eX),
            eq = eW && eY;
        l.useImperativeHandle(eg, () => ({ onPickerOpen: tf }));
        let { location: eQ } = (0, I.p)(),
            { page: e0, section: e1, object: e2, openPopoutType: e3, popoutLocation: e5 } = ei,
            e8 = l.useMemo(() => ({ ...eQ, section: e1 ?? e_.JJy.EMOJI_PICKER_POPOUT }), [eQ, e1]),
            { analyticsLocations: e9 } = (0, _.Ay)(y.A.EMOJI_PICKER),
            { diversitySurrogate: te } = (0, d.cf)([C.Ay], () => ({ diversitySurrogate: C.Ay.diversitySurrogate })),
            tt = (0, z.sL)(ev, r, i, em),
            tn = null == tt ? 0 : tt.locked.length + tt.unlocked.length,
            ti = F.iM.useSetting(),
            ts = l.useMemo(() => new Set(ti), [ti]),
            tl = l.useCallback((e) => {
                F.iM.updateSetting(Array.from(e));
            }, []),
            tr = (0, w.oV)({
                gridWrapperRef: eO,
                containerWidth: q,
                showingEmptyState: eM,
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
                fallbackGuildId: ez,
                channel: r,
                pickerIntention: i,
                emojiSearchResults: tt,
                collapsedSections: ts,
                emojiPaddingHorizontal: nt,
                emojiSpriteSize: f,
                pinnedPacks: eB,
                showOnlyUnicode: em,
            }),
            { newlyAddedEmojis: tm } = (0, $.A)(ez, i);
        (0, W.y)({ intention: i, isBurstReaction: eW, analyticsObject: e2 });
        let tf = l.useCallback(() => {
                let e = tm.length > 0 ? tm[0].id : null;
                ((0, L.uV)(ez, e), (0, W.A)({ intention: i, isBurstReaction: eW, analyticsObject: e2 }));
            }, [tm, ez, i, eW, e2]),
            tg = l.useCallback(() => {
                (c(),
                    Q?.(),
                    (0, G.A)({
                        subscriptionTier: tZ.pe.TIER_2,
                        analyticsLocations: [...e9, y.A.EMOJI_PACKS],
                        analyticsObject: { ...e8, object: e_.ZSU.EMOJI },
                    }));
            }, [e8, e9, c, Q]),
            th = (0, ey.Mq)({
                pickerIntention: i,
                selectedChannel: r,
                fallbackGuildId: ez,
                closePopout: c,
                onSelectEmoji: Y,
                setUpsellConfigs: (e) => {
                    e?.type === ey.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === S.i.PACK ? tg() : eS(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== ev
                        ? (0, z.Wf)({
                              emoji: e.emoji,
                              location: { ...e8, object: e_.ZSU.EMOJI },
                              searchQuery: ev,
                              isLocked: null != t,
                              intention: i,
                              messageId: ea,
                          })
                        : (0, z._7)({
                              emoji: e.emoji,
                              location: { ...e8, object: e2 ?? e_.ZSU.EMOJI, ...(null != e0 && { page: e0 }) },
                              pickerIntention: i,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === ex.tm.NEWLY_ADDED_EMOJI && R.A.isNewerThanLastSeen(ez, e.emoji.id),
                              isBurstReaction: eW,
                              messageId: ea,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, z.C5)({ emoji: e.emoji, location: { ...e8, object: e_.ZSU.EMOJI } });
                },
            }),
            tE = l.useCallback(() => {
                (c(), Q?.());
            }, [c, Q]),
            {
                getItemProps: tI,
                getRowProps: tp,
                gridContainerProps: tA,
                handleGridContainerKeyDown: ty,
                isUsingKeyboardNavigation: tx,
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
                    g = l.useCallback(
                        (e, i) => {
                            if (e.type === ey.bm.EMOJI) {
                                if (e.emoji.type === S.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (f.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, h.Sw)(e.emoji)
                                        : ((0, z.C5)({ emoji: e.emoji, location: { ...t, object: e_.ZSU.EMOJI } }),
                                          (0, h.V4)(e.emoji)));
                                let l = {
                                    page: null != c ? e_.liQ.GUILD_CHANNEL : e_.liQ.DM_CHANNEL,
                                    section: e_.JJy.EMOJI_PICKER_POPOUT,
                                    object: e_.ZSU.EMOJI,
                                };
                                (m &&
                                    (l = {
                                        page: null != c ? e_.liQ.GUILD_CHANNEL : e_.liQ.DM_CHANNEL,
                                        section: e_.JJy.EMOJI_PICKER_POPOUT,
                                        object: e_.ZSU.EMOJI,
                                    }),
                                    (0, z._7)({
                                        emoji: e.emoji,
                                        location: l,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === ex.tm.NEWLY_ADDED_EMOJI &&
                                            R.A.isNewerThanLastSeen(c, e.emoji.id),
                                    }),
                                    s({ emoji: e.emoji, willClose: !i.shiftKey, isBurst: m }));
                            }
                        },
                        [s, r, c, n, f, t, m],
                    ),
                    {
                        gridDispatch: E,
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: y,
                        isUsingKeyboardNavigation: x,
                    } = (0, w.Ff)({
                        columnCounts: i,
                        gridNavigatorId: ex.lq,
                        itemGrid: a,
                        itemList: o,
                        onGridNavigatorItemSelect: g,
                        onGridNavigatorPositionChange: nl,
                    });
                return (
                    l.useEffect(
                        () =>
                            P.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: i } = e;
                                    i !== M.t.GRID_NAVIGATOR_EVENT && E({ type: u.n.SET_FOCUSED_POSITION, x: t, y: n });
                                },
                            ),
                        [E],
                    ),
                    {
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: y,
                        isUsingKeyboardNavigation: x,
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
                channelGuildId: ez,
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
                    V.default.track(e_.HAw.OPEN_POPOUT, {
                        type: e3 ?? "Emoji Picker",
                        guild_id: ez,
                        location: e5,
                        ...(0, x.dI)(r),
                    }),
                    () => {
                        (nr.cancel(), na.cancel());
                    }
                ),
                [e3, ez, e5, r],
            ),
            (0, p.Ay)(() => ((0, z.V$)({ intention: i, location: e8 }), (eb.current = ev), P.Om.resetStoreState)),
            l.useEffect(() => () => (0, U.sF)(U._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = P.Om.getState().inspectedExpressionPosition;
                tu[t]?.[e] == null && 0 !== e && P.Om.setInspectedExpressionPosition(0, 0);
            }, [tu]),
            l.useEffect(() => {
                if (("" === eb.current && "" !== ev && (0, z.EG)(e8, i), "" !== ev && eb.current !== ev)) {
                    let e = P.Om.getAnalyticsId();
                    0 === tn
                        ? nr({ location: e8, searchQuery: ev, intention: i, loadId: e })
                        : na({
                              totalResults: tn,
                              numEmojiLocked: tt?.locked.length ?? 0,
                              location: e8,
                              searchQuery: ev,
                              intention: i,
                              loadId: e,
                          });
                }
                eb.current = ev;
            }, [ev, e8, tn, tt, i]));
        let t_ = el ?? (B ? "div" : g.l),
            tj = null != tr;
        function tN(e, t) {
            th(e, { ...t, isBurst: eq });
        }
        eC?.type === ey.a2.PREMIUM
            ? (n = (0, s.jsx)(ne.default, {
                  onUpsellClicked: tE,
                  emojiDescriptor: eC.emojiDescriptor,
                  pickerIntention: i,
                  analyticsLocation: e8,
                  onClose: () => eS(null),
                  channel: r,
              }))
            : eC?.type === ey.a2.ROLE_SUBSCRIPTION &&
              (n = (0, s.jsx)(D.A, { onClose: () => eS(null), guildId: eC.guildId, emojiId: eC.emojiId }));
        let tC = (0, A.A)((e, t, n) => {
                tN(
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
            tS = (0, s.jsx)(e7, {
                channel: r,
                pickerIntention: i,
                emojiListRef: eT,
                onKeyDown: (e) => {
                    (ty?.(e), ep?.(e));
                },
                searchBarRef: eR,
                onFocus: eI,
                autoFocus: eA,
                accessory: ej,
                headerClassName: en,
                diversitySurrogate: te,
                isBurstReaction: eW,
                onBurstReactionToggle: function () {
                    (e$(!eW), eR.current?.focus());
                },
                burstToggleRef: eZ,
                renderHeader: ec,
                showAddEmojiButton: ef,
                closePopout: c,
            }),
            tb = [];
        C.Ay.hasFavoriteEmojis(ez) || tb.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tv = (0, s.jsxs)(l.Fragment, {
                children: [
                    B ? tS : null,
                    (0, s.jsxs)("div", {
                        className: e6.uK,
                        ref: eO,
                        children: [
                            (0, s.jsxs)("div", {
                                children: [
                                    (0, s.jsx)(t9.A, { channel: r, closePopout: c }),
                                    (0, s.jsx)(N.Ay, {
                                        contentTypes: tb,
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
                                      id: ex.lq,
                                      ...tA,
                                      children: tj
                                          ? (0, s.jsx)(t6, {
                                                collapsedSections: ts,
                                                diversitySurrogate: te,
                                                emojiGrid: tu,
                                                emojiListRef: eT,
                                                emojiSize: f,
                                                getEmojiItemProps: tI,
                                                getEmojiRowProps: tp,
                                                gridWidth: tr,
                                                isUsingKeyboardNavigation: tx,
                                                onEmojiSelect: tN,
                                                onRemovePack: eH,
                                                onViewEmojiPacks: eL ? eD : void 0,
                                                showEmojiPacksDiscovery: eF,
                                                onDismissEmojiPacksDiscovery: eK,
                                                setUpsellConfigs: eS,
                                                rowCount: tu.length,
                                                rowCountBySection: ta,
                                                sectionDescriptors: to,
                                                setCollapsedSections: tl,
                                                channelGuildId: ez,
                                                messageId: ea,
                                                isBurstReaction: eq,
                                                listHeaderClassName: eu,
                                            })
                                          : null,
                                  }),
                        ],
                    }),
                    (0, s.jsx)(tc, { emojiGrid: tu, className: e6.qV, guildId: ez, pickerIntention: i, channel: r }),
                    n,
                    i === e4.EmojiIntention.REACTION
                        ? (0, s.jsx)(Z.A, { targetElementRef: eZ, shouldShow: eW && !eY, onDismiss: () => e$(!1) })
                        : null,
                ],
            }),
            tO = (0, s.jsx)(E.A, {
                ...e8,
                children: (0, s.jsxs)(t_, {
                    id: ex.Do,
                    "aria-labelledby": B && !eM ? ex.k1 : void 0,
                    role: B && !eM ? "tabpanel" : void 0,
                    className: a()(e6.iE, { [e6.r6]: B, [e6.cB]: eq }),
                    children: [
                        B || eM ? null : tS,
                        (0, s.jsx)("div", {
                            className: a()(e6.Fb, et, { [e6.eW]: eM && !B }),
                            onScroll: ni,
                            children: eM ? (0, s.jsx)(O.A, { onBack: () => ew?.(!1), onSelectEmoji: tC }) : tv,
                        }),
                        er || eM
                            ? null
                            : (0, s.jsx)(eJ, {
                                  className: a()(e6.jv, ed),
                                  emojiListRef: eT,
                                  sectionDescriptors: to,
                                  intention: i,
                                  channel: r,
                                  fallbackGuildId: ez,
                                  showOnlyUnicode: em,
                                  pinnedPacks: eB,
                                  onViewEmojiPacks: eL ? eD : void 0,
                                  showEmojiPacksDiscovery: eF,
                                  onDismissEmojiPacksDiscovery: eG,
                              }),
                    ],
                }),
            });
        return (0, s.jsx)(_.f5, { value: e9, children: tO });
    });
