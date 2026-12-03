(n.r(t), n.d(t, { EmojiPickerContainerContext: () => t7, default: () => nl }), n(321073));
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
    g = n(554375),
    h = n(820284),
    I = n(212245),
    p = n(964486),
    A = n(765548),
    x = n(793574),
    _ = n(149468),
    y = n(688810),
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
    X = n(316884),
    Z = n(370968),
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
    eg = n(407698),
    eh = n(941971),
    eI = n(531685),
    ep = n(535622),
    eA = n(724511),
    ex = n(484333),
    e_ = n(732139),
    ey = n(652215),
    ej = n(698279);
let eN = "expression-guild-",
    { itemIdForIndex: eC } = (0, eE.J)(eN),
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
    eD = eP + 2 * ek,
    ew = eb + ev,
    eU = ew + eD,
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
        E = (0, Q.rm)(eC(n)),
        g = o.type === e_.s.GUILD || o.type === e_.s.PACK ? null : o.id,
        h = t === n,
        I = !d && u,
        p = o.type === e_.s.GUILD ? o.guild : null,
        A = o.type === e_.s.PACK ? o.pack : null,
        x = (0, s.jsxs)(ee.D, {
            innerRef: m,
            ...E,
            "aria-label": o.type === e_.s.PACK ? o.pack.name : (0, W.wt)(o, p),
            className: a()({
                [em.ZG]: null != p,
                [em.td]: null != A,
                [em.Q0]: null != A && h,
                [em.Bj]: null == p && null == A,
                [em.s6]: null == p && null == A && h,
                [em.xg]: o.type === e_.s.RECENT,
            }),
            onClick: () => {
                (null != p &&
                    V.default.track(ey.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                        location: i?.location,
                        tab: ej.kx.EMOJI,
                        guild_id: p.id,
                    }),
                    c(n));
            },
            children: [
                (0, s.jsx)("div", {
                    className: em.a$,
                    children: (0, s.jsx)(eh.A, { hovered: f, selected: h, size: "small" }),
                }),
                o.type === e_.s.GUILD
                    ? (0, s.jsx)(eA.A, { guild: o.guild, isSelected: h, shouldAnimate: I, isLocked: o.isNitroLocked })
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
                null == p && null != g
                    ? (0, s.jsx)(ep.A, { categoryId: g, className: em.Yl, height: eO, width: eO, size: "custom" })
                    : null,
            ],
        }),
        _ = r[n + 1],
        y = r[n - 1],
        j = null != A && null != y && y.type !== e_.s.PACK,
        N = null != A && _?.type !== e_.s.PACK,
        C = null != _ && o.type === e_.s.GUILD && _.type !== e_.s.GUILD;
    return null != p
        ? (0, s.jsxs)(l.Fragment, {
              children: [
                  (0, s.jsx)(eg.Q, { guild: p, children: x }),
                  C ? (0, s.jsx)("hr", { className: em.ny }, "separator") : null,
              ],
          })
        : null != A
          ? (0, s.jsxs)(l.Fragment, {
                children: [
                    j ? (0, s.jsx)("hr", { className: em.ny }) : null,
                    (0, s.jsx)(et.m, { ariaHidden: !0, position: "right", text: A.name, children: x }),
                    N ? (0, s.jsx)("hr", { className: em.ny }) : null,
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
            channel: o,
            fallbackGuildId: c,
            showOnlyUnicode: u = !1,
            pinnedPacks: m,
            onViewEmojiPacks: f,
            showEmojiPacksDiscovery: E,
            onDismissEmojiPacksDiscovery: g,
        } = e,
        h = P.Om.useStore((e) => e.activeCategoryIndex),
        p = (0, ex.cr)({ sectionDescriptors: i, emojiListRef: n }),
        A = (0, I.p)(),
        x = (0, W.ss)(r, o, { guildId: o?.guild_id ?? c }),
        _ = l.useMemo(() => (0, $.t)(u ? (0, W.CQ)() : x, m), [x, m, u]),
        y = l.useRef(null),
        j = (0, d.bG)([eI.A], () => eI.A.isFocused()),
        N = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion, []),
        C = l.useMemo(
            () =>
                q().memoize(
                    (e, t) => {
                        let n = _[t];
                        if (null != n)
                            return (0, s.jsx)(
                                eK,
                                {
                                    activeIndex: h,
                                    analyticsContext: A,
                                    categories: _,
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
            [h, A, _, p, j, N],
        ),
        S = l.useMemo(() => [8, 8, 0, 8], []),
        b = null != f ? eF : 0,
        v = l.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, s.jsx)(
                        ef,
                        { listItemId: eS, onClick: f, showDiscoveryDot: E, onDismissDiscovery: g },
                        "view-emoji-packs",
                    );
                };
        }, [f, E, g]),
        O = l.useCallback(
            (e, t) => {
                let n = _[t];
                if (n.type === e_.s.RECENT) return eM;
                if (n.type === e_.s.PACK) {
                    let e = _[t - 1],
                        n = _[t + 1];
                    return ew + (Number(null != e && e.type !== e_.s.PACK) + Number(n?.type !== e_.s.PACK)) * eD;
                }
                if (n.type === e_.s.GUILD) {
                    let e = _[t + 1];
                    return null != e && e.type !== e_.s.GUILD ? eU : ew;
                }
                return eG;
            },
            [_],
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
            _.forEach((s) => {
                s.type === e_.s.GUILD || s.type === e_.s.PACK
                    ? ((t += 1), (n += 1))
                    : s.type === e_.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let s = [e, n, i],
                l = _.some((e) => e.type === e_.s.PACK) ? (_[0]?.type === e_.s.PACK ? 1 : 2) : 0,
                r = b + eM + t * ew + eU + l * eD;
            return {
                nonUnicodeCategoryCount: t,
                firstUnicodeCategoryIndex: t,
                firstUnicodeCategoryOffsetTop: r,
                rowCountBySection: s,
            };
        }, [_, b]),
        [M, D] = l.useState(!0);
    l.useLayoutEffect(() => {
        D(T >= 7);
    }, [T]);
    let w = l.useCallback(
            (e) => {
                let t = y.current?.getListDimensions();
                null == t || (e + t.height - eP >= L ? D(!1) : D(!0));
            },
            [L],
        ),
        U = l.useCallback(
            (e) => {
                (e(R), y.current?.scrollTo(L));
            },
            [L, R],
        ),
        G = l.useCallback(
            (e, t) => {
                let n = _[e];
                if (null == n) return 0;
                let i = M ? eL : 0;
                if (n.type === e_.s.RECENT) return t ? 0 : eT;
                if (n.type === e_.s.PACK) return t ? i : ev;
                if (n.type === e_.s.GUILD) {
                    let n = _[e + 1];
                    return null != n && n.type !== e_.s.GUILD ? (t ? eP + -2 * ek + ev + i : ev) : t ? i : ev;
                }
                return t ? ev + i : 2 * ev;
            },
            [_, M],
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
        categoryListRef: y,
        expressionsListRef: n,
        className: t,
        store: P.Om,
        categories: _,
        listPadding: S,
        onScroll: w,
        renderCategoryListItem: C,
        renderSection: F,
        rowCount: _.length,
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
    eW = n(343032),
    ez = n(683063),
    eX = n(463057),
    eZ = n(748798);
let e$ = { tension: 750, mass: 2.5, friction: 70 };
function eY(e) {
    let { checked: t, onClick: n, buttonRef: i } = e,
        r = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion),
        o = J.default.getCurrentUser(),
        c = null != o && !(0, eX.TW)(o),
        u = c ? [] : [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP],
        [f, E] = (0, j.kn)(u),
        [g, h] = l.useState(!1),
        [I, p] = (0, eB.z)(() => ({})),
        A = (0, eH.animated)(eW.SuperReactionIcon);
    l.useEffect(() => {
        let e = f === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP;
        e && (E(eo.i.DISMISS), setTimeout(() => h(e), 200));
    }, [f, E]);
    let x = g ? eu.intl.string(eu.t["Osi/uy"]) : t && !c ? eu.intl.string(eu.t["5cRA/b"]) : eu.intl.string(eu.t.buV4av),
        _ = g ? eu.intl.string(eu.t.ORK94p) : void 0;
    return (0, s.jsx)(ez.u, {
        position: "top",
        title: _,
        body: x,
        asset: (0, s.jsx)(er.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: g,
        children: (0, s.jsx)(ee.D, {
            innerRef: i,
            "aria-label": x,
            "aria-pressed": t,
            onClick: function () {
                (p({ from: { rotate: t ? "360deg" : "0deg" }, to: { rotate: t ? "0deg" : "360deg" }, config: e$ }),
                    n?.(),
                    h(!1));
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
        d = (0, e1.Us)() === ey.BRT.OVERLAY,
        m = c || a,
        f = l.useCallback(
            async (e, i, s) => {
                (u(!0),
                    n(),
                    await (0, eQ.f)({
                        userImage: { data: e, file: i, image: s },
                        guildId: t?.guild_id ?? null,
                        analyticsLocation: {
                            section: ey.JJy.EXPRESSION_PICKER,
                            page: t?.guild_id != null ? ey.liQ.GUILD_CHANNEL : ey.liQ.DM_CHANNEL,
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
                        (_.Ay.trackWithMetadata(ey.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
                            guild_id: t?.guild_id ?? null,
                            channel_id: t?.id ?? null,
                            location_section: ey.JJy.EXPRESSION_PICKER,
                            location_page: t?.guild_id != null ? ey.liQ.GUILD_CHANNEL : ey.liQ.DM_CHANNEL,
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
            onBurstReactionToggle: E,
            burstToggleRef: g,
            renderHeader: h,
            showAddEmojiButton: I = !0,
            closePopout: p,
        } = e,
        A = (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsx)(e8.A, {
                    emojiListRef: r,
                    gridNavigatorId: e_.lq,
                    onKeyDown: o,
                    ref: d,
                    onFocus: c,
                    autoFocus: u,
                    defaultSearchPlaceholder: (0, W.wT)(i, f),
                }),
                i === e4.EmojiIntention.REACTION ? (0, s.jsx)(eY, { checked: f, onClick: E, buttonRef: g }) : null,
                n ?? (0, s.jsx)(e5.A, { searchBarRef: d, className: e6.fx, selectedSurrogate: m }),
                i !== e4.EmojiIntention.NO_CUSTOM_EMOJI && I ? (0, s.jsx)(e3, { channel: t, closePopout: p }) : null,
            ],
        });
    return (0, s.jsx)("div", { className: a()(e6.wx, l), children: null != h ? h(A) : A });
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
        case ex.bm.EMOJI:
            t = f?.emoji;
            break;
        case ex.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: f?.guildId, allNamesString: f?.name };
            break;
        default:
            t = null;
    }
    let E = (0, d.bG)([ts.A], () => (null !== t && t.type === S.i.GUILD ? ts.A.getGuild(t.guildId) : null), [t]),
        g = (0, d.bG)([tt.A], () => (null !== t && t.type === S.i.PACK ? tt.A.getPack(t.packId) : null), [t]),
        h = (0, d.bG)([eI.A], () => eI.A.isFocused()),
        I = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion, []),
        p = F.Sf.useSetting(),
        A = (0, W.O7)(o, to(t) ? t : null),
        x = (0, d.bG)([C.Ay], () => C.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: _ } = (0, X.A)(o, c),
        y = f?.type === ex.bm.EMOJI ? f.subCategory : e_.tm.NONE;
    if (
        (l.useEffect(() => {
            let e = Date.now();
            return () => {
                Date.now() - e >= 250 &&
                    to(t) &&
                    y !== e_.tm.NONE &&
                    (y === e_.tm.NEWLY_ADDED_EMOJI &&
                        null !== t &&
                        t.type === S.i.GUILD &&
                        (0, L.mz)(t.guildId, _[0].id),
                    null != m.source &&
                        (0, W.yB)({
                            emoji: t,
                            subCategory: y,
                            position: f.columnIndex + 1,
                            newlyAddedHighlight: y === e_.tm.NEWLY_ADDED_EMOJI && R.A.isNewerThanLastSeen(o, t.id),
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
        })(t, { allowAnimatedEmoji: p, sectionsExpandedFromThreeRows: x, theme: ti.A.theme }),
        N =
            null != E
                ? (0, s.jsx)(eA.A, { className: ta.__invalid_guildIcon, guild: E, shouldAnimate: !I && h })
                : null;
    i =
        "EXPAND_OR_COLLAPSE_EMOJI" === t.type
            ? x.has(t.guildId)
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
    })({ inspectedEmoji: t, channel: u, guildId: o, intention: c, guild: E, pack: g });
    return (0, s.jsx)(tn.A, {
        className: r,
        graphicPrimary: j,
        graphicSecondary: N,
        titlePrimary: i,
        titleSecondary: b,
        isFavorite: A,
        emojiSubCategory: y,
    });
});
n(30146);
var tu = n(607399),
    td = n(393001),
    tm = n(123292),
    tf = n(646514),
    tE = n(765178),
    tg = n(331322),
    th = n(537652),
    tI = n(962125),
    tp = n(856459),
    tA = n(240864),
    tx = n(286509),
    t_ = n(526292),
    ty = n(89366),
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
            surrogateCodePoint: g,
            allowAnimatedEmoji: h,
            selectedItemClassName: I,
            inNitroLockedSection: p,
            ref: A,
            ...x
        } = e,
        _ = (0, d.bG)([ts.A], () => (n.type === S.i.GUILD ? ts.A.getGuild(n.guildId) : void 0), [n]);
    return (0, s.jsx)(tv.vN, {
        children: (0, s.jsx)("button", {
            ...x,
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
                    (_?.name != null &&
                        (t = eu.intl.formatToPlainString(eu.t["nXv4/B"], { names: t, guildName: _.name })),
                    i)
                        ? eu.intl.formatToPlainString(eu.t["9FI9Z0"], { names: t })
                        : t),
                columnIndex: m,
                rowIndex: f,
                emoji: n,
                size: E,
                surrogateCodePoint: g,
                allowAnimatedEmoji: h,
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
            surrogateCodePoint: g,
            selectedItemClassName: h,
            getEmojiItemProps: I,
            isMediumSize: p,
            isLargeSize: A,
            pulseItemKey: x,
            allowAnimatedEmoji: _,
            setPulseItemKey: y,
            messageId: j,
            isBurstReaction: N,
            rowPosition: b,
            inNitroLockedSection: v,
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
                      showPulse: x === i,
                      allowAnimatedEmoji: _,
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
                              _
                          ) {
                              let e = null == k.id ? tM.Ay.convertNameToSurrogate(k.name) : k.name,
                                  t = P.current.getBoundingClientRect();
                              ((t.x = b.x + (w + 1) * M), T(`${w}:${a}`), (0, tD.h)(j, e, k.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || f.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !C.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(k) &&
                                  y(i),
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
                      surrogateCodePoint: g,
                      selectedItemClassName: h,
                      inNitroLockedSection: v,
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
            allowAnimatedEmoji: g,
            showEmojiFavoriteTooltip: h,
            channelGuildId: I,
            category: p,
            selectedItemClassName: A,
            messageId: x,
            isBurstReaction: _,
            inNitroLockedSection: y,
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
    let J = i === e_.as.LARGE,
        H = i === e_.as.MEDIUM;
    function B(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case ex.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: i } = e,
                    c = w.rowIndex === n && w.columnIndex === i,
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
                        { visibleRowIndex: h, columnIndex: I } = e,
                        { ref: p, tabIndex: x, onFocus: _, ...y } = u(I, E) ?? {},
                        j = w.rowIndex === h && w.columnIndex === I;
                    function N() {
                        m.current || f.current || o(e);
                    }
                    return (0, l.createElement)(
                        "li",
                        { ...y, key: t },
                        (0, s.jsx)(tv.vN, {
                            children: (0, s.jsx)("button", {
                                "aria-label": d,
                                ref: p,
                                className: a()(tG._X, {
                                    [tG.lG]: J,
                                    [tG.Lh]: H,
                                    [tG.Bx]: j && !g,
                                    [A ?? ""]: j,
                                    [tG.TV]: G === t,
                                }),
                                onFocus: _ ?? N,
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
                                (0, tR.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                V.default.track(ey.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, s.jsx)("img", { className: tG.Kk, src: d, alt: "" }),
                    ariaLabel: g,
                    shouldShowRoundHighlight: !0,
                });
            }
            case ex.bm.EMOJI: {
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
                        allowAnimatedEmoji: g,
                        selectedItemClassName: A,
                        onSelect: r,
                        onInspect: o,
                        channelGuildId: I,
                        getEmojiItemProps: u,
                        isMediumSize: H,
                        isLargeSize: J,
                        pulseItemKey: G,
                        setPulseItemKey: F,
                        showEmojiFavoriteTooltip: h,
                        messageId: x,
                        isBurstReaction: _,
                        rowPosition: K?.current?.getBoundingClientRect(),
                        inNitroLockedSection: y,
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
    if (p !== e_.s.TOP_GUILD_EMOJI) return W(t);
    let z = t.filter(
            (e) =>
                e.subCategory === e_.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === e_.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === S.i.GUILD &&
                    !R.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        X = t.filter(
            (e) =>
                e.subCategory === e_.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === S.i.GUILD &&
                R.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
        );
    return 0 === X.length
        ? W(t)
        : (0, s.jsxs)("div", {
              className: tG.Ng,
              children: [
                  (0, s.jsx)("div", { className: a()(tG.V6, { [tG.$3]: 0 === z.length }), children: W(z) }),
                  (0, s.jsxs)("div", {
                      className: tG.bc,
                      children: [
                          (0, s.jsx)("div", {
                              className: a()(tG.eE, { [tG.eM]: 1 === X.length, [tG.Wk]: z.length > 0 }),
                              children: W(X),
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
    tX = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_BOTTOM),
    tZ = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_SEARCH_RESULTS_PADDING_TOP),
    t$ = (0, B.xI)(f.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    tY = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_SECTION_MARGIN_BOTTOM),
    tq = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_CONTAINER_PADDING_VERTICAL),
    tQ = tp.D + (0, B.xI)(tf.A.space.PX_10),
    t0 = tQ + tZ,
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
                onDismissEmojiPacksDiscovery: g,
                setUpsellConfigs: h,
                sectionDescriptors: p,
                rowCountBySection: A,
                collapsedSections: _,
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
            w = +!!(0, b.H)("emoji_picker_list"),
            G = (0, k.RQ)((e) => e.searchQuery),
            K = "" !== G,
            B = E && null != f,
            z = 0;
        B && (z = K ? t0 : tQ);
        let X = l.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), g(e));
                },
                [o, g],
            ),
            Z = l.useCallback(
                () =>
                    B && null != f
                        ? (0, s.jsx)(
                              "div",
                              {
                                  className: a()(tB.cn, { [tB.tY]: K }),
                                  onKeyDown: (e) => {
                                      e.key !== tH.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, s.jsx)(tp.A, { onViewEmojiPacks: f, onDismiss: X }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [B, K, f, X],
            ),
            $ = l.useRef(!1),
            Y = P.Om.useStore((e) => e.activeCategoryIndex),
            Q = F.Sf.useSetting(),
            ee = (0, d.bG)([J.default], () => J.default.getCurrentUser()),
            et = (0, H.ki)(ee),
            { location: en } = (0, I.p)(),
            { analyticsLocations: ei } = (0, y.Ay)(),
            [es, el] = l.useState(0),
            [ea, eo] = l.useState(!1),
            {
                listPadding: ed,
                renderRow: em,
                renderSection: ef,
                renderSectionHeader: eE,
                renderSectionFooter: eg,
                sectionMarginBottom: eh,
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
                        getEmojiItemProps: E,
                        getEmojiRowProps: g,
                        isScrolling: h,
                        isUsingKeyboardNavigation: p,
                        allowAnimatedEmoji: A,
                        channelGuildId: x,
                        messageId: _,
                        isBurstReaction: y,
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
                                    V.default.track(ey.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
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
                            i = e.type === ex.bm.EMOJI ? (0, tr.N)(e.emoji) : e.name;
                        (0 !== v.current && window.cancelAnimationFrame(v.current),
                            (v.current = window.requestAnimationFrame(() => {
                                (P.Om.setInspectedExpressionPosition(t, n, M.t.MOUSE_EVENT),
                                    P.Om.setSearchPlaceholder(i),
                                    (v.current = 0));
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
                                        getEmojiRowProps: g,
                                        isScrolling: h,
                                        isUsingKeyboardNavigation: p,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: D,
                                        channelGuildId: x,
                                        category: l.sectionId,
                                        selectedItemClassName: tB.__invalid_selectedItem,
                                        messageId: _,
                                        isBurstReaction: y,
                                        inNitroLockedSection: l.isNitroLocked,
                                        handleScrollUpOnSectionCollapse: function () {
                                            C.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [i, m, r, O, k, o, E, g, h, p, A, D, x, _, y, C],
                    );
                l.useEffect(() => () => w.cache?.clear?.(), [w]);
                let G = l.useMemo(
                        () =>
                            q().memoize((e) => {
                                let n = m[e];
                                if (null == n) return;
                                let { guild: i, pack: l, categoryId: r, type: o, sectionId: u } = n;
                                if (o === e_.s.SEARCH_RESULTS) return;
                                let d = (function (e) {
                                        let { type: t, guild: n, categoryId: i } = e;
                                        return t === e_.s.PACK
                                            ? (0, s.jsx)(er.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === e_.s.GUILD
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
                                let E = N === e,
                                    g = n.isNitroLocked,
                                    h = g && !E,
                                    I = g && E,
                                    p =
                                        o === e_.s.PACK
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
                                    tx.A,
                                    {
                                        className: a()(tB.wx, j, { [tB.RA]: h, [tB.sp]: I }),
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
                    F = (0, t_.k0)(),
                    K = l.useCallback(
                        (e, n) => {
                            let i = m[e],
                                l = R(e),
                                r = T(e),
                                o = i.type === e_.s.PACK && 0 === i.count;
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
                            (m[e]?.type === e_.s.PACK && m[e]?.count === 0) ||
                            R(e) ||
                            T(e)
                                ? 0
                                : tY,
                        [t, m, R, T],
                    );
                return {
                    listPadding: l.useMemo(() => ["" === u || S ? tW : tZ, tz, tX, 0], [u, S]),
                    renderRow: w,
                    renderSection: K,
                    renderSectionHeader: G,
                    renderSectionFooter: J,
                    sectionMarginBottom: B,
                    sectionHeaderHeight: l.useCallback((e) => (m[e].type === e_.s.SEARCH_RESULTS ? 0 : t$), [m]),
                    sectionFooterHeight: H,
                };
            })({
                collapsedSections: _,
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
                isScrolling: $,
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
        let eb = l.useCallback(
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
            ev = p.length > 0;
        (l.useEffect(() => {
            ea &&
                (V.default.track(ey.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tV.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, tj.sq)(ey.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, tN.uq)(tV.e.EMOJI_PICKER_FLOATING_UPSELL)));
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
                        ? tE.O.announce(eu.intl.string(eu.t.uZ4F2O), "polite")
                        : tE.O.announce(eu.intl.string(eu.t.IxxiKF), "assertive"),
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
            className: tB.AD,
            children: [
                ev
                    ? (0, s.jsx)(tI.A, {
                          role: "none presentation",
                          className: tB.p_,
                          listPadding: ed,
                          renderListHeader: B ? Z : void 0,
                          listHeaderHeight: B ? z : void 0,
                          onScroll: eb,
                          renderRow: em,
                          renderSection: ef,
                          renderSectionHeader: eE,
                          renderSectionFooter: eg,
                          rowCount: S,
                          rowCountBySection: A,
                          rowHeight: c + 2 * tq,
                          sectionHeaderHeight: eI,
                          sectionMarginBottom: eh,
                          sectionFooterHeight: eN,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : B
                      ? (0, s.jsxs)(tg.B, {
                            className: tB.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [Z(), (0, s.jsx)(th.A, { message: eT, className: tB.XE })],
                        })
                      : (0, s.jsx)(th.A, { message: eT, className: tB.BZ }),
                et || tu.Fr
                    ? null
                    : (0, s.jsx)(tC.d, {
                          showUpsell: ea,
                          text:
                              ((t = (0, eX.Dd)(tV.PremiumTypes.TIER_2)),
                              eu.intl.format(eu.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      h({ type: ex.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, ty.qD)()), (0, eX.LE)(n, tV.pe.TIER_2) ?? eu.intl.string(eu.t.BmJkbd)),
                          buttonAnalyticsObject: { section: ey.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, s.jsx)(tb.l, {
                              size: "sm",
                              className: tB.ij,
                              location: x.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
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
var t7 =
    (((i = {})[(i.NONE = 0)] = "NONE"),
    (i[(i.TABS_EXPRESSION_PICKER = 1)] = "TABS_EXPRESSION_PICKER"),
    (i[(i.NO_TABS_EXPRESSION_PICKER = 2)] = "NO_TABS_EXPRESSION_PICKER"),
    i);
function t9(e, t) {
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
                emojiSize: f = e_.as.MEDIUM,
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
                isViewingEmojiPacks: eg,
                onViewEmojiPacksChange: eh,
            } = e,
            { onFocus: eI, onKeyDown: ep, autoFocus: eA = !0, accessory: ej } = es,
            eN = (0, d.bG)([K.A], () => (null != o ? K.A.getDefaultChannel(o) : null), [o]),
            [eC, eS] = l.useState(null),
            eb = l.useRef(""),
            ev = (0, k.RQ)((e) => e.searchQuery),
            eO = l.useRef(null),
            eT = l.useRef(null),
            eR = l.useRef(null),
            eL = (0, b.H)("emoji_picker") && !em && (0, $.z)(i);
        l.useEffect(() => {
            eL && (0, v.Fp)();
        }, [eL]);
        let [eP, ek] = l.useState(!1),
            eM = eL && (eg ?? eP),
            eD = eh ?? ek,
            ew = l.useCallback(() => eD(!0), [eD]),
            [eU, eG] = (0, j.kn)(!eL || er || eM ? ns : ni),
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
        let eW = r?.getGuildId() ?? o ?? null,
            [ez, eX] = l.useState(!1),
            eZ = l.useRef(null),
            e$ = J.default.getCurrentUser(),
            eY = (0, H.ki)(e$),
            eq = ez && eY;
        l.useImperativeHandle(eE, () => ({ onPickerOpen: tf }));
        let { location: eQ } = (0, I.p)(),
            { page: e0, section: e1, object: e2, openPopoutType: e3, popoutLocation: e5 } = ei,
            e8 = l.useMemo(() => ({ ...eQ, section: e1 ?? ey.JJy.EMOJI_PICKER_POPOUT }), [eQ, e1]),
            { analyticsLocations: e9 } = (0, y.Ay)(x.A.EMOJI_PICKER),
            { diversitySurrogate: te } = (0, d.cf)([C.Ay], () => ({ diversitySurrogate: C.Ay.diversitySurrogate })),
            tt = (0, W.sL)(ev, r, i, em),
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
            } = (0, ex.wu)({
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
            { newlyAddedEmojis: tm } = (0, X.A)(eW, i);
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
                        analyticsLocations: [...e9, x.A.EMOJI_PACKS],
                        analyticsObject: { ...e8, object: ey.ZSU.EMOJI },
                    }));
            }, [e8, e9, c, Q]),
            tg = (0, ex.Mq)({
                pickerIntention: i,
                selectedChannel: r,
                fallbackGuildId: eW,
                closePopout: c,
                onSelectEmoji: Y,
                setUpsellConfigs: (e) => {
                    e?.type === ex.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === S.i.PACK ? tE() : eS(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== ev
                        ? (0, W.Wf)({
                              emoji: e.emoji,
                              location: { ...e8, object: ey.ZSU.EMOJI },
                              searchQuery: ev,
                              isLocked: null != t,
                              intention: i,
                              messageId: ea,
                          })
                        : (0, W._7)({
                              emoji: e.emoji,
                              location: { ...e8, object: e2 ?? ey.ZSU.EMOJI, ...(null != e0 && { page: e0 }) },
                              pickerIntention: i,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === e_.tm.NEWLY_ADDED_EMOJI && R.A.isNewerThanLastSeen(eW, e.emoji.id),
                              isBurstReaction: ez,
                              messageId: ea,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, W.C5)({ emoji: e.emoji, location: { ...e8, object: ey.ZSU.EMOJI } });
                },
            }),
            th = l.useCallback(() => {
                (c(), Q?.());
            }, [c, Q]),
            {
                getItemProps: tI,
                getRowProps: tp,
                gridContainerProps: tA,
                handleGridContainerKeyDown: tx,
                isUsingKeyboardNavigation: t_,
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
                                        : ((0, W.C5)({ emoji: e.emoji, location: { ...t, object: ey.ZSU.EMOJI } }),
                                          (0, g.V4)(e.emoji)));
                                let l = {
                                    page: null != c ? ey.liQ.GUILD_CHANNEL : ey.liQ.DM_CHANNEL,
                                    section: ey.JJy.EMOJI_PICKER_POPOUT,
                                    object: ey.ZSU.EMOJI,
                                };
                                (m &&
                                    (l = {
                                        page: null != c ? ey.liQ.GUILD_CHANNEL : ey.liQ.DM_CHANNEL,
                                        section: ey.JJy.EMOJI_PICKER_POPOUT,
                                        object: ey.ZSU.EMOJI,
                                    }),
                                    (0, W._7)({
                                        emoji: e.emoji,
                                        location: l,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === e_.tm.NEWLY_ADDED_EMOJI &&
                                            R.A.isNewerThanLastSeen(c, e.emoji.id),
                                    }),
                                    s({ emoji: e.emoji, willClose: !i.shiftKey, isBurst: m }));
                            }
                        },
                        [s, r, c, n, f, t, m],
                    ),
                    {
                        gridDispatch: h,
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: _,
                    } = (0, D.Ff)({
                        columnCounts: i,
                        gridNavigatorId: e_.lq,
                        itemGrid: a,
                        itemList: o,
                        onGridNavigatorItemSelect: E,
                        onGridNavigatorPositionChange: t9,
                    });
                return (
                    l.useEffect(
                        () =>
                            P.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: i } = e;
                                    i !== M.t.GRID_NAVIGATOR_EVENT && h({ type: u.n.SET_FOCUSED_POSITION, x: t, y: n });
                                },
                            ),
                        [h],
                    ),
                    {
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: _,
                    }
                );
            })({
                pickerIntention: i,
                analyticsLocation: e8,
                columnCounts: td,
                onSelectEmoji: Y,
                onSelectPackEmoji: tg,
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
                    V.default.track(ey.HAw.OPEN_POPOUT, {
                        type: e3 ?? "Emoji Picker",
                        guild_id: eW,
                        location: e5,
                        ...(0, _.dI)(r),
                    }),
                    () => {
                        (ne.cancel(), nt.cancel());
                    }
                ),
                [e3, eW, e5, r],
            ),
            (0, p.Ay)(() => ((0, W.V$)({ intention: i, location: e8 }), (eb.current = ev), P.Om.resetStoreState)),
            l.useEffect(() => () => (0, U.sF)(U._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = P.Om.getState().inspectedExpressionPosition;
                tu[t]?.[e] == null && 0 !== e && P.Om.setInspectedExpressionPosition(0, 0);
            }, [tu]),
            l.useEffect(() => {
                if (("" === eb.current && "" !== ev && (0, W.EG)(e8, i), "" !== ev && eb.current !== ev)) {
                    let e = P.Om.getAnalyticsId();
                    0 === tn
                        ? ne({ location: e8, searchQuery: ev, intention: i, loadId: e })
                        : nt({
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
        let ty = el ?? (B ? "div" : E.l),
            tj = null != tr;
        function tN(e, t) {
            tg(e, { ...t, isBurst: eq });
        }
        eC?.type === ex.a2.PREMIUM
            ? (n = (0, s.jsx)(t5.default, {
                  onUpsellClicked: th,
                  emojiDescriptor: eC.emojiDescriptor,
                  pickerIntention: i,
                  analyticsLocation: e8,
                  onClose: () => eS(null),
                  channel: r,
              }))
            : eC?.type === ex.a2.ROLE_SUBSCRIPTION &&
              (n = (0, s.jsx)(w.A, { onClose: () => eS(null), guildId: eC.guildId, emojiId: eC.emojiId }));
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
                        category: e_.s.PACK,
                        subCategory: e_.tm.NONE,
                    },
                    n,
                );
            }),
            tS = (0, s.jsx)(e7, {
                channel: r,
                pickerIntention: i,
                emojiListRef: eT,
                onKeyDown: (e) => {
                    (tx?.(e), ep?.(e));
                },
                searchBarRef: eR,
                onFocus: eI,
                autoFocus: eA,
                accessory: ej,
                headerClassName: en,
                diversitySurrogate: te,
                isBurstReaction: ez,
                onBurstReactionToggle: function () {
                    (eX(!ez), eR.current?.focus());
                },
                burstToggleRef: eZ,
                renderHeader: ec,
                showAddEmojiButton: ef,
                closePopout: c,
            }),
            tb = [];
        C.Ay.hasFavoriteEmojis(eW) || tb.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tv = (0, s.jsxs)(l.Fragment, {
                children: [
                    B ? tS : null,
                    (0, s.jsxs)("div", {
                        className: e6.uK,
                        ref: eO,
                        children: [
                            (0, s.jsxs)("div", {
                                children: [
                                    (0, s.jsx)(t3.A, { channel: r, closePopout: c }),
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
                                      id: e_.lq,
                                      ...tA,
                                      children: tj
                                          ? (0, s.jsx)(t1, {
                                                collapsedSections: ts,
                                                diversitySurrogate: te,
                                                emojiGrid: tu,
                                                emojiListRef: eT,
                                                emojiSize: f,
                                                getEmojiItemProps: tI,
                                                getEmojiRowProps: tp,
                                                gridWidth: tr,
                                                isUsingKeyboardNavigation: t_,
                                                onEmojiSelect: tN,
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
                        ? (0, s.jsx)(Z.A, { targetElementRef: eZ, shouldShow: ez && !eY, onDismiss: () => eX(!1) })
                        : null,
                ],
            }),
            tO = (0, s.jsx)(h.A, {
                ...e8,
                children: (0, s.jsxs)(ty, {
                    id: e_.Do,
                    "aria-labelledby": B && !eM ? e_.k1 : void 0,
                    role: B && !eM ? "tabpanel" : void 0,
                    className: a()(e6.iE, { [e6.r6]: B, [e6.cB]: eq }),
                    children: [
                        B || eM ? null : tS,
                        (0, s.jsx)("div", {
                            className: a()(e6.Fb, et, { [e6.eW]: eM && !B }),
                            onScroll: t6,
                            children: eM ? (0, s.jsx)(O.A, { onBack: () => eD?.(!1), onSelectEmoji: tC }) : tv,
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
        return (0, s.jsx)(y.f5, { value: e9, children: tO });
    });
