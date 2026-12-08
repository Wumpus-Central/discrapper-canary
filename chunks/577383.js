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
    I = n(212245),
    p = n(964486),
    A = n(765548),
    x = n(793574),
    y = n(149468),
    j = n(688810),
    _ = n(263775),
    N = n(379848),
    C = n(121681),
    S = n(770335),
    b = n(490035),
    v = n(156880),
    O = n(429573),
    R = n(807300),
    T = n(598770),
    k = n(451731),
    L = n(850992),
    P = n(151271),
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
    $ = n(822123),
    W = n(141862),
    z = n(316884),
    X = n(370968),
    Z = n(200589),
    Y = n(435558),
    q = n.n(Y),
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
    eI = n(531685),
    ep = n(535622),
    eA = n(724511),
    ex = n(484333),
    ey = n(732139),
    ej = n(652215),
    e_ = n(698279);
let eN = "expression-guild-",
    { itemIdForIndex: eC } = (0, eh.J)(eN),
    eS = `${eN}view-emoji-packs`,
    eb = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_GUILD_CATEGORY_ICON_SIZE),
    ev = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_GUILD_CATEGORY_ICON_MARGIN_VERICAL),
    eO = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_SIZE),
    eR = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_MARGIN_VERTICAL),
    eT = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_PADDING),
    ek = (0, B.xI)(em.__invalid_unicodeCategoryShortcutHeight),
    eL = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_CATEGORY_SEPARATOR_SIZE),
    eP = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_CATEGORY_SEPARATOR_MARGIN_VERTICAL),
    eM = eO + ev + 2 * eT,
    ew = eL + 2 * eP,
    eD = eb + ev,
    eU = eD + ew,
    eG = eO + eR + 2 * eT,
    eF = eO + 2 * eT + 2 * ev + eL;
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
        h = (0, Q.rm)(eC(n)),
        g = o.type === ey.s.GUILD || o.type === ey.s.PACK ? null : o.id,
        E = t === n,
        I = !d && u,
        p = o.type === ey.s.GUILD ? o.guild : null,
        A = o.type === ey.s.PACK ? o.pack : null,
        x = (0, l.jsxs)(ee.D, {
            innerRef: m,
            ...h,
            "aria-label": o.type === ey.s.PACK ? o.pack.name : (0, $.wt)(o, p),
            className: a()({
                [em.ZG]: null != p,
                [em.td]: null != A,
                [em.Q0]: null != A && E,
                [em.Bj]: null == p && null == A,
                [em.s6]: null == p && null == A && E,
                [em.xg]: o.type === ey.s.RECENT,
            }),
            onClick: () => {
                (null != p &&
                    V.default.track(ej.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                        location: i?.location,
                        tab: e_.kx.EMOJI,
                        guild_id: p.id,
                    }),
                    c(n));
            },
            children: [
                (0, l.jsx)("div", {
                    className: em.a$,
                    children: (0, l.jsx)(eE.A, { hovered: f, selected: E, size: "small" }),
                }),
                o.type === ey.s.GUILD
                    ? (0, l.jsx)(eA.A, { guild: o.guild, isSelected: E, shouldAnimate: I, isLocked: o.isNitroLocked })
                    : null,
                null != A
                    ? (0, l.jsx)(ei.A, {
                          alt: "",
                          animated: !d,
                          shouldAnimate: I,
                          className: em.ty,
                          emojiId: A.representativeEmojiId,
                      })
                    : null,
                null == p && null != g
                    ? (0, l.jsx)(ep.A, { categoryId: g, className: em.Yl, height: eO, width: eO, size: "custom" })
                    : null,
            ],
        }),
        y = r[n + 1],
        j = r[n - 1],
        _ = null != A && null != j && j.type !== ey.s.PACK,
        N = null != A && y?.type !== ey.s.PACK,
        C = null != y && o.type === ey.s.GUILD && y.type !== ey.s.GUILD;
    return null != p
        ? (0, l.jsxs)(s.Fragment, {
              children: [
                  (0, l.jsx)(eg.Q, { guild: p, children: x }),
                  C ? (0, l.jsx)("hr", { className: em.ny }, "separator") : null,
              ],
          })
        : null != A
          ? (0, l.jsxs)(s.Fragment, {
                children: [
                    _ ? (0, l.jsx)("hr", { className: em.ny }) : null,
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
            channel: o,
            fallbackGuildId: c,
            showOnlyUnicode: u = !1,
            pinnedPacks: m,
            onViewEmojiPacks: f,
            showEmojiPacksDiscovery: h,
            onDismissEmojiPacksDiscovery: g,
        } = e,
        E = L.Om.useStore((e) => e.activeCategoryIndex),
        p = (0, ex.cr)({ sectionDescriptors: i, emojiListRef: n }),
        A = (0, I.p)(),
        x = (0, $.ss)(r, o, { guildId: o?.guild_id ?? c }),
        y = s.useMemo(() => (0, Z.t)(u ? (0, $.CQ)() : x, m), [x, m, u]),
        j = s.useRef(null),
        _ = (0, d.bG)([eI.A], () => eI.A.isFocused()),
        N = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion, []),
        C = s.useMemo(
            () =>
                q().memoize(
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
                                    handleCategorySelect: p,
                                    isWindowFocused: _,
                                    useReducedMotion: N,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [E, A, y, p, _, N],
        ),
        S = s.useMemo(() => [8, 8, 0, 8], []),
        b = null != f ? eF : 0,
        v = s.useMemo(() => {
            if (null != f)
                return function () {
                    return (0, l.jsx)(
                        ef,
                        { listItemId: eS, onClick: f, showDiscoveryDot: h, onDismissDiscovery: g },
                        "view-emoji-packs",
                    );
                };
        }, [f, h, g]),
        O = s.useCallback(
            (e, t) => {
                let n = y[t];
                if (n.type === ey.s.RECENT) return eM;
                if (n.type === ey.s.PACK) {
                    let e = y[t - 1],
                        n = y[t + 1];
                    return eD + (Number(null != e && e.type !== ey.s.PACK) + Number(n?.type !== ey.s.PACK)) * ew;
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
            nonUnicodeCategoryCount: R,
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
                r = b + eM + t * eD + eU + s * ew;
            return {
                nonUnicodeCategoryCount: t,
                firstUnicodeCategoryIndex: t,
                firstUnicodeCategoryOffsetTop: r,
                rowCountBySection: l,
            };
        }, [y, b]),
        [M, w] = s.useState(!0);
    s.useLayoutEffect(() => {
        w(R >= 7);
    }, [R]);
    let D = s.useCallback(
            (e) => {
                let t = j.current?.getListDimensions();
                null == t || (e + t.height - eL >= k ? w(!1) : w(!0));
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
                let n = y[e];
                if (null == n) return 0;
                let i = M ? ek : 0;
                if (n.type === ey.s.RECENT) return t ? 0 : eR;
                if (n.type === ey.s.PACK) return t ? i : ev;
                if (n.type === ey.s.GUILD) {
                    let n = y[e + 1];
                    return null != n && n.type !== ey.s.GUILD ? (t ? eL + -2 * eP + ev + i : ev) : t ? i : ev;
                }
                return t ? ev + i : 2 * ev;
            },
            [y, M],
        ),
        F = s.useMemo(
            () =>
                function (e, t) {
                    return (0, l.jsx)(s.Fragment, { children: t }, e);
                },
            [],
        ),
        K = M ? "shortcut" : "hiddenshortcut";
    return (0, l.jsx)(eh.A, {
        categoryListRef: j,
        expressionsListRef: n,
        className: t,
        store: L.Om,
        categories: y,
        listPadding: S,
        onScroll: D,
        renderCategoryListItem: C,
        renderSection: F,
        rowCount: y.length,
        categoryHeight: O,
        getScrollOffsetForIndex: G,
        rowCountBySection: P,
        navId: "emoji-picker-categories",
        itemIdPrefix: eN,
        renderListHeader: v,
        listHeaderHeight: b,
        children: (e) =>
            R >= 7 &&
            (0, l.jsx)(
                ee.D,
                {
                    "aria-hidden": !M,
                    "aria-label": eu.intl.string(eu.t.dT0ctw),
                    className: a()(em.KB, { [em.h_]: !M }),
                    tabIndex: M ? 0 : -1,
                    onClick: () => U(e),
                    children: (0, l.jsx)(en.ReactionIcon, {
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
    e$ = n(343032),
    eW = n(683063),
    ez = n(448645),
    eX = n(748798);
let eZ = { tension: 750, mass: 2.5, friction: 70 };
function eY(e) {
    let { checked: t, onClick: n, buttonRef: i } = e,
        r = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion),
        o = J.default.getCurrentUser(),
        c = null != o && !(0, ez.TW)(o),
        u = c ? [] : [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP],
        [f, h] = (0, _.kn)(u),
        [g, E] = s.useState(!1),
        [I, p] = (0, eB.z)(() => ({})),
        A = (0, eH.animated)(e$.SuperReactionIcon);
    s.useEffect(() => {
        let e = f === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP;
        e && (h(eo.i.DISMISS), setTimeout(() => E(e), 200));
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
                (p({ from: { rotate: t ? "360deg" : "0deg" }, to: { rotate: t ? "0deg" : "360deg" }, config: eZ }),
                    n?.(),
                    E(!1));
            },
            focusProps: { enabled: !1 },
            className: a()(eX.Pf, { [eX.wM]: t }),
            children: (0, l.jsx)(A, {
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
var eq = n(43990),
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
                children: (0, l.jsx)(eq.$, {
                    text: eu.intl.string(eu.t.iMJO37),
                    variant: "secondary",
                    onClick: function () {
                        (y.Ay.trackWithMetadata(ej.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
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
            showAddEmojiButton: I = !0,
            closePopout: p,
        } = e,
        A = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(e4.A, {
                    emojiListRef: r,
                    gridNavigatorId: ey.lq,
                    onKeyDown: o,
                    ref: d,
                    onFocus: c,
                    autoFocus: u,
                    defaultSearchPlaceholder: (0, $.wT)(i, f),
                }),
                i === e8.EmojiIntention.REACTION ? (0, l.jsx)(eY, { checked: f, onClick: h, buttonRef: g }) : null,
                n ?? (0, l.jsx)(e5.A, { searchBarRef: d, className: e6.fx, selectedSurrogate: m }),
                i !== e8.EmojiIntention.NO_CUSTOM_EMOJI && I ? (0, l.jsx)(e3, { channel: t, closePopout: p }) : null,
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
        E = (0, d.bG)([eI.A], () => eI.A.isFocused()),
        I = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion, []),
        p = F.Sf.useSetting(),
        A = (0, $.O7)(o, to(t) ? t : null),
        x = (0, d.bG)([C.Ay], () => C.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: y } = (0, z.A)(o, c),
        j = f?.type === ex.bm.EMOJI ? f.subCategory : ey.tm.NONE;
    if (
        (s.useEffect(() => {
            let e = Date.now();
            return () => {
                Date.now() - e >= 250 &&
                    to(t) &&
                    j !== ey.tm.NONE &&
                    (j === ey.tm.NEWLY_ADDED_EMOJI &&
                        null !== t &&
                        t.type === S.i.GUILD &&
                        (0, k.mz)(t.guildId, y[0].id),
                    null != m.source &&
                        (0, $.yB)({
                            emoji: t,
                            subCategory: j,
                            position: f.columnIndex + 1,
                            newlyAddedHighlight: j === ey.tm.NEWLY_ADDED_EMOJI && T.A.isNewerThanLastSeen(o, t.id),
                        }));
            };
        }),
        null == t)
    )
        return null;
    let _ = (function (e, t) {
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
        })(t, { allowAnimatedEmoji: p, sectionsExpandedFromThreeRows: x, theme: ti.A.theme }),
        N =
            null != h
                ? (0, l.jsx)(eA.A, { className: ta.__invalid_guildIcon, guild: h, shouldAnimate: !I && E })
                : null;
    i =
        "EXPAND_OR_COLLAPSE_EMOJI" === t.type
            ? x.has(t.guildId)
                ? eu.intl.string(eu.t["/K2RDH"])
                : eu.intl.string(eu.t.NZI2Zk)
            : (0, tr.N)(t);
    let b = (function (e) {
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
        graphicPrimary: _,
        graphicSecondary: N,
        titlePrimary: i,
        titleSecondary: b,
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
    tI = n(962125),
    tp = n(856459),
    tA = n(240864),
    tx = n(286509),
    ty = n(526292),
    tj = n(89366),
    t_ = n(694080),
    tN = n(82498),
    tC = n(202639),
    tS = n(414872),
    tb = n(521440),
    tv = n(559106),
    tO = n(304072),
    tR = n(736653),
    tT = n(189551),
    tk = n(594061),
    tL = n(771104),
    tP = n(442433),
    tM = n(7584),
    tw = n(147421),
    tD = n(723702),
    tU = n(140735),
    tG = n(194261),
    tF = n(336615),
    tK = n(955388);
let tJ = q().memoize(
        (e) =>
            `${e * e8.he.NonDiversityPerRow}px ${e * Math.ceil(tM.Ay.numNonDiversitySprites / e8.he.NonDiversityPerRow)}px`,
    ),
    tV = q().memoize(
        (e) => `${e * e8.he.DiversityPerRow}px ${e * Math.ceil(tM.Ay.numDiversitySprites / e8.he.DiversityPerRow)}px`,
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
var tB = n(537911);
function t$(e) {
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
            selectedItemClassName: I,
            inNitroLockedSection: p,
            ref: A,
            ...x
        } = e,
        y = (0, d.bG)([tl.A], () => (n.type === S.i.GUILD ? tl.A.getGuild(n.guildId) : void 0), [n]);
    return (0, l.jsx)(tv.vN, {
        children: (0, l.jsx)("button", {
            ...x,
            className: a()(tB._X, { [tB.lG]: s, [tB.Lh]: r, [tB.Bx]: o, [I ?? ""]: o, [tB.TV]: u }),
            "data-type": M.g.EMOJI,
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
            showEmojiFavoriteTooltip: h,
            surrogateCodePoint: g,
            selectedItemClassName: E,
            getEmojiItemProps: I,
            isMediumSize: p,
            isLargeSize: A,
            pulseItemKey: x,
            allowAnimatedEmoji: y,
            setPulseItemKey: j,
            messageId: _,
            isBurstReaction: N,
            rowPosition: b,
            inNitroLockedSection: v,
        } = e,
        [O, R] = s.useState(""),
        T = (0, d.bG)([el.Ay], () => el.Ay.useReducedMotion),
        k = (0, d.bG)([C.Ay], () => C.Ay.getDisambiguatedEmojiContext(o), [o]),
        L = s.useRef(null),
        { emoji: P, size: M, isDisabled: w, columnIndex: D } = t;
    function G() {
        m.current || f.current || c(t);
    }
    let { ref: F, tabIndex: K, onFocus: J, ...V } = I(D, a) ?? {},
        H =
            O !== `${D}:${a}`
                ? (0, l.jsx)(t$, {
                      ref: F,
                      emoji: P,
                      isFavorite: k.isFavoriteEmojiWithoutFetchingLatest(P),
                      isLargeSize: A,
                      isMediumSize: p,
                      isInspected: r,
                      isDisabled: w,
                      showPulse: x === i,
                      allowAnimatedEmoji: y,
                      onFocus: J ?? G,
                      onMouseMove: G,
                      onClick: (e) => {
                          if (
                              null != L.current &&
                              null != b &&
                              null != _ &&
                              !e.shiftKey &&
                              null != P.name &&
                              N &&
                              !T &&
                              y
                          ) {
                              let e = null == P.id ? tM.Ay.convertNameToSurrogate(P.name) : P.name,
                                  t = L.current.getBoundingClientRect();
                              ((t.x = b.x + (D + 1) * M), R(`${D}:${a}`), (0, tw.h)(_, e, P.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || f.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !C.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(P) &&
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
                              return (t) => (0, l.jsx)(e, { ...t, showFavoriteOnly: P.type === S.i.PACK });
                          });
                      },
                      tabIndex: K,
                      columnIndex: D,
                      rowIndex: a,
                      size: M,
                      surrogateCodePoint: g,
                      selectedItemClassName: E,
                      inNitroLockedSection: v,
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
            channelGuildId: I,
            category: p,
            selectedItemClassName: A,
            messageId: x,
            isBurstReaction: y,
            inNitroLockedSection: j,
            handleScrollUpOnSectionCollapse: _,
        } = e,
        N = n(619508),
        C = n(404828),
        b = n(600003),
        v = n(318121),
        O = n(443336),
        R = n(258901),
        k = n(135974),
        P = n(8013),
        M = (0, tR.Ay)(),
        w = L.Om.getState(),
        [D, U] = s.useState(w.inspectedExpressionPosition),
        [G, F] = (0, tO.A)(null, 300),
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
    function B(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case ex.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: i } = e,
                    c = D.rowIndex === n && D.columnIndex === i,
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, e7.M)(M)
                                ? R
                                : P
                            : (0, e7.M)(M)
                              ? N
                              : C
                        : c
                          ? (0, e7.M)(M)
                              ? O
                              : k
                          : (0, e7.M)(M)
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
                        { visibleRowIndex: E, columnIndex: I } = e,
                        { ref: p, tabIndex: x, onFocus: y, ...j } = u(I, h) ?? {},
                        _ = D.rowIndex === E && D.columnIndex === I;
                    function N() {
                        m.current || f.current || o(e);
                    }
                    return (0, s.createElement)(
                        "li",
                        { ...j, key: t },
                        (0, l.jsx)(tv.vN, {
                            children: (0, l.jsx)("button", {
                                "aria-label": d,
                                ref: p,
                                className: a()(tB._X, {
                                    [tB.lG]: J,
                                    [tB.Lh]: H,
                                    [tB.Bx]: _ && !g,
                                    [A ?? ""]: _,
                                    [tB.TV]: G === t,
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
                                e.sectionCollapsedToThreeRows || _(),
                                V.default.track(ej.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, l.jsx)("img", { className: tB.Kk, src: d, alt: "" }),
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
                        onInspect: o,
                        channelGuildId: I,
                        getEmojiItemProps: u,
                        isMediumSize: H,
                        isLargeSize: J,
                        pulseItemKey: G,
                        setPulseItemKey: F,
                        showEmojiFavoriteTooltip: E,
                        messageId: x,
                        isBurstReaction: y,
                        rowPosition: K?.current?.getBoundingClientRect(),
                        inNitroLockedSection: j,
                    },
                    t,
                );
            }
        }
    }
    function $(e) {
        return (0, l.jsx)("ul", {
            ...d(h),
            className: a()(tB.ND, { [tB.HO]: J, [tB.X$]: H }),
            ref: K,
            children: e.map(B),
        });
    }
    if (p !== ey.s.TOP_GUILD_EMOJI) return $(t);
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
        ? $(t)
        : (0, l.jsxs)("div", {
              className: tB.Ng,
              children: [
                  (0, l.jsx)("div", { className: a()(tB.V6, { [tB.$3]: 0 === W.length }), children: $(W) }),
                  (0, l.jsxs)("div", {
                      className: tB.bc,
                      children: [
                          (0, l.jsx)("div", {
                              className: a()(tB.eE, { [tB.eM]: 1 === z.length, [tB.Wk]: W.length > 0 }),
                              children: $(z),
                          }),
                          (0, l.jsxs)("div", {
                              className: a()(tB.lD, { [tB.EI]: J, [tB.qU]: H, [tB.Wk]: W.length > 0 }),
                              children: [
                                  (0, l.jsx)(tL.A, { foreground: tB.rI }),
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
    tY = n(618723);
let tq = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_TOP),
    tQ = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_RIGHT),
    t0 = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_BOTTOM),
    t1 = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_SEARCH_RESULTS_PADDING_TOP),
    t2 = (0, B.xI)(f.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    t3 = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_SECTION_MARGIN_BOTTOM),
    t5 = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_CONTAINER_PADDING_VERTICAL),
    t4 = tp.D + (0, B.xI)(tf.A.space.PX_10),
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
                sectionDescriptors: p,
                rowCountBySection: A,
                collapsedSections: y,
                setCollapsedSections: _,
                getEmojiItemProps: N,
                getEmojiRowProps: C,
                rowCount: S,
                isUsingKeyboardNavigation: v,
                channelGuildId: O,
                messageId: R,
                isBurstReaction: T,
                listHeaderClassName: k,
            } = e,
            D = +!!(0, b.H)("emoji_picker_list"),
            G = (0, P.RQ)((e) => e.searchQuery),
            K = "" !== G,
            B = h && null != f,
            W = 0;
        B && (W = K ? t8 : t4);
        let z = s.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), g(e));
                },
                [o, g],
            ),
            X = s.useCallback(
                () =>
                    B && null != f
                        ? (0, l.jsx)(
                              "div",
                              {
                                  className: a()(tY.cn, { [tY.tY]: K }),
                                  onKeyDown: (e) => {
                                      e.key !== tZ.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, l.jsx)(tp.A, { onViewEmojiPacks: f, onDismiss: z }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [B, K, f, z],
            ),
            Z = s.useRef(!1),
            Y = L.Om.useStore((e) => e.activeCategoryIndex),
            Q = F.Sf.useSetting(),
            ee = (0, d.bG)([J.default], () => J.default.getCurrentUser()),
            et = (0, H.ki)(ee),
            { location: en } = (0, I.p)(),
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
                        getEmojiItemProps: h,
                        getEmojiRowProps: g,
                        isScrolling: E,
                        isUsingKeyboardNavigation: p,
                        allowAnimatedEmoji: A,
                        channelGuildId: x,
                        messageId: y,
                        isBurstReaction: j,
                        listHeaderClassName: _,
                        activeSectionIndex: N,
                        emojiListRef: C,
                        hasListHeader: S,
                    } = e,
                    b = (0, I.p)(),
                    v = s.useRef(0),
                    O = s.useMemo(() => ("" !== n ? td.A.convert.toCodePoint(n) : ""), [n]),
                    R = s.useCallback(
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
                                        location: b.location,
                                        tab: e_.kx.EMOJI,
                                        collapsed: !l,
                                        guild_id: n.id,
                                    }),
                                f(i));
                        },
                        [b, t, f],
                    ),
                    P = s.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === ex.bm.EMOJI ? (0, tr.N)(e.emoji) : e.name;
                        (0 !== v.current && window.cancelAnimationFrame(v.current),
                            (v.current = window.requestAnimationFrame(() => {
                                (L.Om.setInspectedExpressionPosition(t, n, M.t.MOUSE_EVENT),
                                    L.Om.setSearchPlaceholder(i),
                                    (v.current = 0));
                            })));
                    }, []),
                    w = (0, d.bG)([U.HP], () => U.HP.hasHotspot(U._2.FAVORITE_EMOJI_TOOLTIP), []),
                    D = s.useMemo(
                        () =>
                            q().memoize((e, t) => {
                                let n = i[e],
                                    s = m[t.sectionIndex];
                                return (0, l.jsx)(
                                    tz,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: r,
                                        surrogateCodePoint: O,
                                        onInspect: P,
                                        onSelect: o,
                                        getEmojiItemProps: h,
                                        getEmojiRowProps: g,
                                        isScrolling: E,
                                        isUsingKeyboardNavigation: p,
                                        rowIndex: e,
                                        allowAnimatedEmoji: A,
                                        showEmojiFavoriteTooltip: w,
                                        channelGuildId: x,
                                        category: s.sectionId,
                                        selectedItemClassName: tY.__invalid_selectedItem,
                                        messageId: y,
                                        isBurstReaction: j,
                                        inNitroLockedSection: s.isNitroLocked,
                                        handleScrollUpOnSectionCollapse: function () {
                                            C.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [i, m, r, O, P, o, h, g, E, p, A, w, x, y, j, C],
                    );
                s.useEffect(() => () => D.cache?.clear?.(), [D]);
                let G = s.useMemo(
                        () =>
                            q().memoize((e) => {
                                let n = m[e];
                                if (null == n) return;
                                let { guild: i, pack: s, categoryId: r, type: o, sectionId: u } = n;
                                if (o === ey.s.SEARCH_RESULTS) return;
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
                                                : (0, l.jsx)(ep.A, {
                                                      categoryId: i,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(n),
                                    f = s?.name ?? i?.name;
                                null != r && (f = (0, $.Nu)(r, i?.name));
                                let h = N === e,
                                    g = n.isNitroLocked,
                                    E = g && !h,
                                    I = g && h,
                                    p =
                                        o === ey.s.PACK
                                            ? (0, l.jsx)("div", {
                                                  className: tY.uE,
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
                                        className: a()(tY.wx, _, { [tY.RA]: E, [tY.sp]: I }),
                                        icon: d,
                                        isCollapsed: t.has(u),
                                        onClick: () => k(u, i),
                                        trailing: p,
                                        children: f,
                                    },
                                    u,
                                );
                            }),
                        [m, t, k, _, N, c],
                    ),
                    F = (0, ty.k0)(),
                    K = s.useCallback(
                        (e, n) => {
                            let i = m[e],
                                s = T(e),
                                r = R(e),
                                o = i.type === ey.s.PACK && 0 === i.count;
                            return (0, l.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    className: a()(tY.Wy, {
                                        [tY.YD]: e === m.length - 1,
                                        [tY.jl]: t.has(i.sectionId) || o,
                                        [tY.cW]: i.isNitroLocked,
                                        [tY.T5]: s || r,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, T, R],
                    ),
                    J = s.useCallback(
                        (e) =>
                            T(e)
                                ? F
                                    ? (0, l.jsx)(tS.a, {})
                                    : (0, l.jsx)(tS.A, {})
                                : R(e)
                                  ? (0, l.jsx)("div", { className: tY.pQ })
                                  : null,
                        [T, R, F],
                    ),
                    H = s.useCallback((e) => (T(e) ? 41 : 33 * !!R(e)), [T, R]),
                    B = s.useCallback(
                        (e) =>
                            e === m.length - 1 ||
                            t.has(m[e]?.sectionId) ||
                            (m[e]?.type === ey.s.PACK && m[e]?.count === 0) ||
                            T(e) ||
                            R(e)
                                ? 0
                                : t3,
                        [t, m, T, R],
                    );
                return {
                    listPadding: s.useMemo(() => ["" === u || S ? tq : t1, tQ, t0, 0], [u, S]),
                    renderRow: D,
                    renderSection: K,
                    renderSectionHeader: G,
                    renderSectionFooter: J,
                    sectionMarginBottom: B,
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
                sectionDescriptors: p,
                setCollapsedSections: _,
                getEmojiItemProps: N,
                getEmojiRowProps: C,
                isScrolling: Z,
                isUsingKeyboardNavigation: v,
                allowAnimatedEmoji: Q,
                channelGuildId: O,
                messageId: R,
                isBurstReaction: T,
                listHeaderClassName: k,
                activeSectionIndex: el,
                emojiListRef: o,
                hasListHeader: B,
            }),
            eC = s.useCallback(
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
            eC(o.current?.getScrollerNode()?.scrollTop ?? 0);
        }, [o, eC, p, A, G, W]);
        let eS = (0, w.Fk)({
            activeCategoryIndex: Y,
            isScrolling: Z,
            listRef: o,
            onActiveCategoryIndexChange: function (e) {
                "" === G && L.Om.setActiveCategoryIndex(e);
            },
            scrollOffset: D,
            searchQuery: G,
            disableForSearch: !1,
        });
        (0, w.FV)({ searchQuery: G, activeCategoryIndex: Y, listRef: o });
        let eb = s.useCallback(
                (e) => {
                    (eS(e),
                        eC(e),
                        t9({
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
        (s.useEffect(() => {
            ea &&
                (V.default.track(ej.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tX.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, t_.sq)(ej.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, tN.uq)(tX.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, ea]),
            s.useEffect(() => {
                "" !== G && eo(!1);
            }, [G]));
        let eO = s.useRef(null);
        s.useEffect(
            () => (
                clearTimeout(eO.current),
                (eO.current = setTimeout(() => {
                    (ev
                        ? th.O.announce(eu.intl.string(eu.t.uZ4F2O), "polite")
                        : th.O.announce(eu.intl.string(eu.t.IxxiKF), "assertive"),
                        (eO.current = null));
                }, 200)),
                () => {
                    clearTimeout(eO.current);
                }
            ),
            [ev, G],
        );
        let eR = (0, l.jsx)(te.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eu.intl.string(eu.t.IxxiKF),
        });
        return (0, l.jsxs)("div", {
            className: tY.AD,
            children: [
                ev
                    ? (0, l.jsx)(tI.A, {
                          role: "none presentation",
                          className: tY.p_,
                          listPadding: ed,
                          renderListHeader: B ? X : void 0,
                          listHeaderHeight: B ? W : void 0,
                          onScroll: eb,
                          renderRow: em,
                          renderSection: ef,
                          renderSectionHeader: eh,
                          renderSectionFooter: eg,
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
                      ? (0, l.jsxs)(tg.B, {
                            className: tY.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [X(), (0, l.jsx)(tE.A, { message: eR, className: tY.XE })],
                        })
                      : (0, l.jsx)(tE.A, { message: eR, className: tY.BZ }),
                et || tu.Fr
                    ? null
                    : (0, l.jsx)(tC.d, {
                          showUpsell: ea,
                          text:
                              ((t = (0, ez.Dd)(tX.PremiumTypes.TIER_2)),
                              eu.intl.format(eu.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      E({ type: ex.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, tj.qD)()), (0, ez.LE)(n, tX.pe.TIER_2) ?? eu.intl.string(eu.t.BmJkbd)),
                          buttonAnalyticsObject: { section: ej.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, l.jsx)(tb.l, {
                              size: "sm",
                              className: tY.ij,
                              location: x.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    t9 = q().throttle(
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
let nt = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_CONTAINER_PADDING_HORIZONTAL),
    nn = (0, B.xI)(f.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_LEFT);
function ni(e) {
    return e.stopPropagation();
}
var nl =
    (((i = {})[(i.NONE = 0)] = "NONE"),
    (i[(i.TABS_EXPRESSION_PICKER = 1)] = "TABS_EXPRESSION_PICKER"),
    (i[(i.NO_TABS_EXPRESSION_PICKER = 2)] = "NO_TABS_EXPRESSION_PICKER"),
    i);
function ns(e, t) {
    L.Om.setInspectedExpressionPosition(e, t, M.t.GRID_NAVIGATOR_EVENT);
}
let nr = c()($.bo, 200),
    na = c()($.Wi, 200),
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
                emojiSize: f = ey.as.MEDIUM,
                hasTabWrapper: B = !1,
                onSelectEmoji: Y,
                containerWidth: q,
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
            { onFocus: eI, onKeyDown: ep, autoFocus: eA = !0, accessory: e_ } = el,
            eN = (0, d.bG)([K.A], () => (null != o ? K.A.getDefaultChannel(o) : null), [o]),
            [eC, eS] = s.useState(null),
            eb = s.useRef(""),
            ev = (0, P.RQ)((e) => e.searchQuery),
            eO = s.useRef(null),
            eR = s.useRef(null),
            eT = s.useRef(null),
            ek = (0, b.H)("emoji_picker") && !em && (0, Z.z)(i);
        s.useEffect(() => {
            ek && (0, v.Fp)();
        }, [ek]);
        let [eL, eP] = s.useState(!1),
            eM = ek && (eg ?? eL),
            ew = eE ?? eP,
            eD = s.useCallback(() => ew(!0), [ew]),
            [eU, eG] = (0, _.kn)(!ek || er || eM ? nu : nc),
            eF = eU === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eK = s.useCallback(
                (e) => {
                    (e === eo.i.USER_DISMISS && eT.current?.focus(), eG(e));
                },
                [eG],
            ),
            eH = s.useCallback((e) => {
                (eT.current?.focus(), (0, v.M5)(e));
            }, []),
            eB = (0, R.A)(ek);
        null == r && null != eN && (r = eN);
        let e$ = r?.getGuildId() ?? o ?? null,
            [eW, ez] = s.useState(!1),
            eX = s.useRef(null),
            eZ = J.default.getCurrentUser(),
            eY = (0, H.ki)(eZ),
            eq = eW && eY;
        s.useImperativeHandle(eh, () => ({ onPickerOpen: tf }));
        let { location: eQ } = (0, I.p)(),
            { page: e0, section: e1, object: e2, openPopoutType: e3, popoutLocation: e5 } = ei,
            e4 = s.useMemo(() => ({ ...eQ, section: e1 ?? ej.JJy.EMOJI_PICKER_POPOUT }), [eQ, e1]),
            { analyticsLocations: e7 } = (0, j.Ay)(x.A.EMOJI_PICKER),
            { diversitySurrogate: te } = (0, d.cf)([C.Ay], () => ({ diversitySurrogate: C.Ay.diversitySurrogate })),
            tt = (0, $.sL)(ev, r, i, em),
            tn = null == tt ? 0 : tt.locked.length + tt.unlocked.length,
            ti = F.iM.useSetting(),
            tl = s.useMemo(() => new Set(ti), [ti]),
            ts = s.useCallback((e) => {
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
            } = (0, ex.wu)({
                gridWidth: tr,
                fallbackGuildId: e$,
                channel: r,
                pickerIntention: i,
                emojiSearchResults: tt,
                collapsedSections: tl,
                emojiPaddingHorizontal: nt,
                emojiSpriteSize: f,
                pinnedPacks: eB,
                showOnlyUnicode: em,
            }),
            { newlyAddedEmojis: tm } = (0, z.A)(e$, i);
        (0, W.y)({ intention: i, isBurstReaction: eW, analyticsObject: e2 });
        let tf = s.useCallback(() => {
                let e = tm.length > 0 ? tm[0].id : null;
                ((0, k.uV)(e$, e), (0, W.A)({ intention: i, isBurstReaction: eW, analyticsObject: e2 }));
            }, [tm, e$, i, eW, e2]),
            th = s.useCallback(() => {
                (c(),
                    Q?.(),
                    (0, G.A)({
                        subscriptionTier: tX.pe.TIER_2,
                        analyticsLocations: [...e7, x.A.EMOJI_PACKS],
                        analyticsObject: { ...e4, object: ej.ZSU.EMOJI },
                    }));
            }, [e4, e7, c, Q]),
            tg = (0, ex.Mq)({
                pickerIntention: i,
                selectedChannel: r,
                fallbackGuildId: e$,
                closePopout: c,
                onSelectEmoji: Y,
                setUpsellConfigs: (e) => {
                    e?.type === ex.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === S.i.PACK ? th() : eS(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== ev
                        ? (0, $.Wf)({
                              emoji: e.emoji,
                              location: { ...e4, object: ej.ZSU.EMOJI },
                              searchQuery: ev,
                              isLocked: null != t,
                              intention: i,
                              messageId: ea,
                          })
                        : (0, $._7)({
                              emoji: e.emoji,
                              location: { ...e4, object: e2 ?? ej.ZSU.EMOJI, ...(null != e0 && { page: e0 }) },
                              pickerIntention: i,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === ey.tm.NEWLY_ADDED_EMOJI && T.A.isNewerThanLastSeen(e$, e.emoji.id),
                              isBurstReaction: eW,
                              messageId: ea,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, $.C5)({ emoji: e.emoji, location: { ...e4, object: ej.ZSU.EMOJI } });
                },
            }),
            tE = s.useCallback(() => {
                (c(), Q?.());
            }, [c, Q]),
            {
                getItemProps: tI,
                getRowProps: tp,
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
                        emojiGrid: a,
                        emojiList: o,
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
                                        : ((0, $.C5)({ emoji: e.emoji, location: { ...t, object: ej.ZSU.EMOJI } }),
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
                                    (0, $._7)({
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
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: y,
                    } = (0, w.Ff)({
                        columnCounts: i,
                        gridNavigatorId: ey.lq,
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
                                    i !== M.t.GRID_NAVIGATOR_EVENT && E({ type: u.n.SET_FOCUSED_POSITION, x: t, y: n });
                                },
                            ),
                        [E],
                    ),
                    {
                        getItemProps: I,
                        getRowProps: p,
                        gridContainerProps: A,
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: y,
                    }
                );
            })({
                pickerIntention: i,
                analyticsLocation: e4,
                columnCounts: td,
                onSelectEmoji: Y,
                onSelectPackEmoji: tg,
                emojiGrid: tu,
                emojiList: eR,
                channelGuildId: e$,
                isBurstReaction: eq,
            });
        (((e, t) => {
            let [n, i] = s.useState(null);
            (s.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                s.useEffect(() => {
                    i(L.Om.getState().activeCategoryIndex);
                }, [e]));
        })(q, eR),
            s.useLayoutEffect(() => {
                eA && eT.current?.focus();
            }, [q, te, eT, eA]),
            (t = s.useRef(eM)),
            s.useEffect(() => {
                (eA && t.current && !eM && eT.current?.focus(), (t.current = eM));
            }, [eA, eM, eT]),
            s.useEffect(() => {
                ee || (0, P.Ri)("");
            }, [ee]),
            s.useEffect(
                () => (
                    V.default.track(ej.HAw.OPEN_POPOUT, {
                        type: e3 ?? "Emoji Picker",
                        guild_id: e$,
                        location: e5,
                        ...(0, y.dI)(r),
                    }),
                    () => {
                        (nr.cancel(), na.cancel());
                    }
                ),
                [e3, e$, e5, r],
            ),
            (0, p.Ay)(() => ((0, $.V$)({ intention: i, location: e4 }), (eb.current = ev), L.Om.resetStoreState)),
            s.useEffect(() => () => (0, U.sF)(U._2.FAVORITE_EMOJI_TOOLTIP), []),
            s.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = L.Om.getState().inspectedExpressionPosition;
                tu[t]?.[e] == null && 0 !== e && L.Om.setInspectedExpressionPosition(0, 0);
            }, [tu]),
            s.useEffect(() => {
                if (("" === eb.current && "" !== ev && (0, $.EG)(e4, i), "" !== ev && eb.current !== ev)) {
                    let e = L.Om.getAnalyticsId();
                    0 === tn
                        ? nr({ location: e4, searchQuery: ev, intention: i, loadId: e })
                        : na({
                              totalResults: tn,
                              numEmojiLocked: tt?.locked.length ?? 0,
                              location: e4,
                              searchQuery: ev,
                              intention: i,
                              loadId: e,
                          });
                }
                eb.current = ev;
            }, [ev, e4, tn, tt, i]));
        let tj = es ?? (B ? "div" : h.l),
            t_ = null != tr;
        function tN(e, t) {
            tg(e, { ...t, isBurst: eq });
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
                emojiListRef: eR,
                onKeyDown: (e) => {
                    (tx?.(e), ep?.(e));
                },
                searchBarRef: eT,
                onFocus: eI,
                autoFocus: eA,
                accessory: e_,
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
            tb = [];
        C.Ay.hasFavoriteEmojis(e$) || tb.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tv = (0, l.jsxs)(s.Fragment, {
                children: [
                    B ? tS : null,
                    (0, l.jsxs)("div", {
                        className: e6.uK,
                        ref: eO,
                        children: [
                            (0, l.jsxs)("div", {
                                children: [
                                    (0, l.jsx)(t7.A, { channel: r, closePopout: c }),
                                    (0, l.jsx)(N.Ay, {
                                        contentTypes: tb,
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
                                      id: ey.lq,
                                      ...tA,
                                      children: t_
                                          ? (0, l.jsx)(t6, {
                                                collapsedSections: tl,
                                                diversitySurrogate: te,
                                                emojiGrid: tu,
                                                emojiListRef: eR,
                                                emojiSize: f,
                                                getEmojiItemProps: tI,
                                                getEmojiRowProps: tp,
                                                gridWidth: tr,
                                                isUsingKeyboardNavigation: ty,
                                                onEmojiSelect: tN,
                                                onRemovePack: eH,
                                                onViewEmojiPacks: ek ? eD : void 0,
                                                showEmojiPacksDiscovery: eF,
                                                onDismissEmojiPacksDiscovery: eK,
                                                setUpsellConfigs: eS,
                                                rowCount: tu.length,
                                                rowCountBySection: ta,
                                                sectionDescriptors: to,
                                                setCollapsedSections: ts,
                                                channelGuildId: e$,
                                                messageId: ea,
                                                isBurstReaction: eq,
                                                listHeaderClassName: eu,
                                            })
                                          : null,
                                  }),
                        ],
                    }),
                    (0, l.jsx)(tc, { emojiGrid: tu, className: e6.qV, guildId: e$, pickerIntention: i, channel: r }),
                    n,
                    i === e8.EmojiIntention.REACTION
                        ? (0, l.jsx)(X.A, { targetElementRef: eX, shouldShow: eW && !eY, onDismiss: () => ez(!1) })
                        : null,
                ],
            }),
            tO = (0, l.jsx)(E.A, {
                ...e4,
                children: (0, l.jsxs)(tj, {
                    id: ey.Do,
                    "aria-labelledby": B && !eM ? ey.k1 : void 0,
                    role: B && !eM ? "tabpanel" : void 0,
                    className: a()(e6.iE, { [e6.r6]: B, [e6.cB]: eq }),
                    children: [
                        B || eM ? null : tS,
                        (0, l.jsx)("div", {
                            className: a()(e6.Fb, et, { [e6.eW]: eM && !B }),
                            onScroll: ni,
                            children: eM ? (0, l.jsx)(O.A, { onBack: () => ew?.(!1), onSelectEmoji: tC }) : tv,
                        }),
                        er || eM
                            ? null
                            : (0, l.jsx)(eJ, {
                                  className: a()(e6.jv, ed),
                                  emojiListRef: eR,
                                  sectionDescriptors: to,
                                  intention: i,
                                  channel: r,
                                  fallbackGuildId: e$,
                                  showOnlyUnicode: em,
                                  pinnedPacks: eB,
                                  onViewEmojiPacks: ek ? eD : void 0,
                                  showEmojiPacksDiscovery: eF,
                                  onDismissEmojiPacksDiscovery: eG,
                              }),
                    ],
                }),
            });
        return (0, l.jsx)(j.f5, { value: e7, children: tO });
    });
