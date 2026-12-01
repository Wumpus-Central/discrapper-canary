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
    E = n(319060),
    I = n(305866),
    f = n(554375),
    g = n(820284),
    h = n(212245),
    A = n(964486),
    p = n(765548),
    N = n(793574),
    _ = n(149468),
    C = n(688810),
    j = n(263775),
    y = n(379848),
    x = n(121681),
    S = n(770335),
    O = n(490035),
    b = n(156880),
    v = n(429573),
    T = n(807300),
    R = n(598770),
    L = n(451731),
    P = n(850992),
    M = n(151271),
    D = n(60587),
    w = n(887695),
    k = n(564068),
    U = n(450510),
    G = n(778705),
    F = n(253932),
    J = n(808728),
    K = n(287809),
    V = n(129230),
    H = n(474090),
    B = n(240248),
    W = n(822123),
    z = n(141862),
    X = n(316884),
    Z = n(370968),
    Y = n(200589),
    $ = n(435558),
    q = n.n($),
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
function eE(e) {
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
var eI = n(318845),
    ef = n(407698),
    eg = n(941971),
    eh = n(531685),
    eA = n(535622),
    ep = n(724511),
    eN = n(484333),
    e_ = n(732139),
    eC = n(652215),
    ej = n(698279);
let ey = "expression-guild-",
    { itemIdForIndex: ex } = (0, eI.J)(ey),
    eS = `${ey}view-emoji-packs`,
    eO = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_GUILD_CATEGORY_ICON_SIZE),
    eb = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_GUILD_CATEGORY_ICON_MARGIN_VERICAL),
    ev = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_SIZE),
    eT = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_MARGIN_VERTICAL),
    eR = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_UNICODE_CATEGORY_ICON_PADDING),
    eL = (0, B.xI)(em.__invalid_unicodeCategoryShortcutHeight),
    eP = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_CATEGORY_SEPARATOR_SIZE),
    eM = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_CATEGORY_SEPARATOR_MARGIN_VERTICAL),
    eD = ev + eb + 2 * eR,
    ew = eP + 2 * eM,
    ek = eO + eb,
    eU = ek + ew,
    eG = ev + eT + 2 * eR,
    eF = ev + 2 * eR + 2 * eb + eP;
function eJ(e) {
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
        { isHoveringOrFocusing: E } = (0, el.A)(m),
        I = (0, Q.rm)(ex(n)),
        f = o.type === e_.s.GUILD || o.type === e_.s.PACK ? null : o.id,
        g = t === n,
        h = !d && u,
        A = o.type === e_.s.GUILD ? o.guild : null,
        p = o.type === e_.s.PACK ? o.pack : null,
        N = (0, s.jsxs)(ee.D, {
            innerRef: m,
            ...I,
            "aria-label": o.type === e_.s.PACK ? o.pack.name : (0, W.wt)(o, A),
            className: a()({
                [em.ZG]: null != A,
                [em.td]: null != p,
                [em.Q0]: null != p && g,
                [em.Bj]: null == A && null == p,
                [em.s6]: null == A && null == p && g,
                [em.xg]: o.type === e_.s.RECENT,
            }),
            onClick: () => {
                (null != A &&
                    V.default.track(eC.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                        location: i?.location,
                        tab: ej.kx.EMOJI,
                        guild_id: A.id,
                    }),
                    c(n));
            },
            children: [
                (0, s.jsx)("div", {
                    className: em.a$,
                    children: (0, s.jsx)(eg.A, { hovered: E, selected: g, size: "small" }),
                }),
                o.type === e_.s.GUILD
                    ? (0, s.jsx)(ep.A, { guild: o.guild, isSelected: g, shouldAnimate: h, isLocked: o.isNitroLocked })
                    : null,
                null != p
                    ? (0, s.jsx)(ei.A, {
                          alt: "",
                          animated: !d,
                          shouldAnimate: h,
                          className: em.ty,
                          emojiId: p.representativeEmojiId,
                      })
                    : null,
                null == A && null != f
                    ? (0, s.jsx)(eA.A, { categoryId: f, className: em.Yl, height: ev, width: ev, size: "custom" })
                    : null,
            ],
        }),
        _ = r[n + 1],
        C = r[n - 1],
        j = null != p && null != C && C.type !== e_.s.PACK,
        y = null != p && _?.type !== e_.s.PACK,
        x = null != _ && o.type === e_.s.GUILD && _.type !== e_.s.GUILD;
    return null != A
        ? (0, s.jsxs)(l.Fragment, {
              children: [
                  (0, s.jsx)(ef.Q, { guild: A, children: N }),
                  x ? (0, s.jsx)("hr", { className: em.ny }, "separator") : null,
              ],
          })
        : null != p
          ? (0, s.jsxs)(l.Fragment, {
                children: [
                    j ? (0, s.jsx)("hr", { className: em.ny }) : null,
                    (0, s.jsx)(et.m, { ariaHidden: !0, position: "right", text: p.name, children: N }),
                    y ? (0, s.jsx)("hr", { className: em.ny }) : null,
                ],
            })
          : N;
}
let eK = (e) => {
    let {
            className: t,
            emojiListRef: n,
            sectionDescriptors: i,
            intention: r,
            channel: o,
            fallbackGuildId: c,
            showOnlyUnicode: u = !1,
            pinnedPacks: m,
            onViewEmojiPacks: E,
            showEmojiPacksDiscovery: I,
            onDismissEmojiPacksDiscovery: f,
        } = e,
        g = P.Om.useStore((e) => e.activeCategoryIndex),
        A = (0, eN.cr)({ sectionDescriptors: i, emojiListRef: n }),
        p = (0, h.p)(),
        N = (0, W.ss)(r, o, { guildId: o?.guild_id ?? c }),
        _ = l.useMemo(() => (0, Y.t)(u ? (0, W.CQ)() : N, m), [N, m, u]),
        C = l.useRef(null),
        j = (0, d.bG)([eh.A], () => eh.A.isFocused()),
        y = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion, []),
        x = l.useMemo(
            () =>
                q().memoize(
                    (e, t) => {
                        let n = _[t];
                        if (null != n)
                            return (0, s.jsx)(
                                eJ,
                                {
                                    activeIndex: g,
                                    analyticsContext: p,
                                    categories: _,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: A,
                                    isWindowFocused: j,
                                    useReducedMotion: y,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [g, p, _, A, j, y],
        ),
        S = l.useMemo(() => [8, 8, 0, 8], []),
        O = null != E ? eF : 0,
        b = l.useMemo(() => {
            if (null != E)
                return function () {
                    return (0, s.jsx)(
                        eE,
                        { listItemId: eS, onClick: E, showDiscoveryDot: I, onDismissDiscovery: f },
                        "view-emoji-packs",
                    );
                };
        }, [E, I, f]),
        v = l.useCallback(
            (e, t) => {
                let n = _[t];
                if (n.type === e_.s.RECENT) return eD;
                if (n.type === e_.s.PACK) {
                    let e = _[t - 1],
                        n = _[t + 1];
                    return ek + (Number(null != e && e.type !== e_.s.PACK) + Number(n?.type !== e_.s.PACK)) * ew;
                }
                if (n.type === e_.s.GUILD) {
                    let e = _[t + 1];
                    return null != e && e.type !== e_.s.GUILD ? eU : ek;
                }
                return eG;
            },
            [_],
        ),
        {
            nonUnicodeCategoryCount: T,
            firstUnicodeCategoryIndex: R,
            firstUnicodeCategoryOffsetTop: L,
            rowCountBySection: M,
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
                r = O + eD + t * ek + eU + l * ew;
            return {
                nonUnicodeCategoryCount: t,
                firstUnicodeCategoryIndex: t,
                firstUnicodeCategoryOffsetTop: r,
                rowCountBySection: s,
            };
        }, [_, O]),
        [D, w] = l.useState(!0);
    l.useLayoutEffect(() => {
        w(T >= 7);
    }, [T]);
    let k = l.useCallback(
            (e) => {
                let t = C.current?.getListDimensions();
                null == t || (e + t.height - eP >= L ? w(!1) : w(!0));
            },
            [L],
        ),
        U = l.useCallback(
            (e) => {
                (e(R), C.current?.scrollTo(L));
            },
            [L, R],
        ),
        G = l.useCallback(
            (e, t) => {
                let n = _[e];
                if (null == n) return 0;
                let i = D ? eL : 0;
                if (n.type === e_.s.RECENT) return t ? 0 : eT;
                if (n.type === e_.s.PACK) return t ? i : eb;
                if (n.type === e_.s.GUILD) {
                    let n = _[e + 1];
                    return null != n && n.type !== e_.s.GUILD ? (t ? eP + -2 * eM + eb + i : eb) : t ? i : eb;
                }
                return t ? eb + i : 2 * eb;
            },
            [_, D],
        ),
        F = l.useMemo(
            () =>
                function (e, t) {
                    return (0, s.jsx)(l.Fragment, { children: t }, e);
                },
            [],
        ),
        J = D ? "shortcut" : "hiddenshortcut";
    return (0, s.jsx)(eI.A, {
        categoryListRef: C,
        expressionsListRef: n,
        className: t,
        store: P.Om,
        categories: _,
        listPadding: S,
        onScroll: k,
        renderCategoryListItem: x,
        renderSection: F,
        rowCount: _.length,
        categoryHeight: v,
        getScrollOffsetForIndex: G,
        rowCountBySection: M,
        navId: "emoji-picker-categories",
        itemIdPrefix: ey,
        renderListHeader: b,
        listHeaderHeight: O,
        children: (e) =>
            T >= 7 &&
            (0, s.jsx)(
                ee.D,
                {
                    "aria-hidden": !D,
                    "aria-label": eu.intl.string(eu.t.dT0ctw),
                    className: a()(em.KB, { [em.h_]: !D }),
                    tabIndex: D ? 0 : -1,
                    onClick: () => U(e),
                    children: (0, s.jsx)(en.ReactionIcon, {
                        size: "custom",
                        color: "currentColor",
                        height: ev,
                        width: ev,
                    }),
                },
                J,
            ),
    });
};
var eV = n(624751),
    eH = n(156150),
    eB = n(717421),
    eW = n(343032),
    ez = n(683063),
    eX = n(448645),
    eZ = n(748798);
let eY = { tension: 750, mass: 2.5, friction: 70 };
function e$(e) {
    let { checked: t, onClick: n, buttonRef: i } = e,
        r = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion),
        o = K.default.getCurrentUser(),
        c = null != o && !(0, eX.TW)(o),
        u = c ? [] : [m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP],
        [E, I] = (0, j.kn)(u),
        [f, g] = l.useState(!1),
        [h, A] = (0, eB.z)(() => ({})),
        p = (0, eH.animated)(eW.SuperReactionIcon);
    l.useEffect(() => {
        let e = E === m.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP;
        e && (I(eo.i.DISMISS), setTimeout(() => g(e), 200));
    }, [E, I]);
    let N = f ? eu.intl.string(eu.t["Osi/uy"]) : t && !c ? eu.intl.string(eu.t["5cRA/b"]) : eu.intl.string(eu.t.buV4av),
        _ = f ? eu.intl.string(eu.t.ORK94p) : void 0;
    return (0, s.jsx)(ez.u, {
        position: "top",
        title: _,
        body: N,
        asset: (0, s.jsx)(er.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: f,
        children: (0, s.jsx)(ee.D, {
            innerRef: i,
            "aria-label": N,
            "aria-pressed": t,
            onClick: function () {
                (A({ from: { rotate: t ? "360deg" : "0deg" }, to: { rotate: t ? "0deg" : "360deg" }, config: eY }),
                    n?.(),
                    g(!1));
            },
            focusProps: { enabled: !1 },
            className: a()(eZ.Pf, { [eZ.wM]: t }),
            children: (0, s.jsx)(p, {
                style: r ? void 0 : h,
                size: "custom",
                width: 20,
                height: 20,
                color: t ? "white" : "currentColor",
                className: eZ.Kk,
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
        d = (0, e1.Us)() === eC.BRT.OVERLAY,
        m = c || a,
        E = l.useCallback(
            async (e, i, s) => {
                (u(!0),
                    n(),
                    await (0, eQ.f)({
                        userImage: { data: e, file: i, image: s },
                        guildId: t?.guild_id ?? null,
                        analyticsLocation: {
                            section: eC.JJy.EXPRESSION_PICKER,
                            page: t?.guild_id != null ? eC.liQ.GUILD_CHANNEL : eC.liQ.DM_CHANNEL,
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
                        (_.Ay.trackWithMetadata(eC.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
                            guild_id: t?.guild_id ?? null,
                            channel_id: t?.id ?? null,
                            location_section: eC.JJy.EXPRESSION_PICKER,
                            location_page: t?.guild_id != null ? eC.liQ.GUILD_CHANNEL : eC.liQ.DM_CHANNEL,
                        }),
                            i.current?.activateUploadDialogue());
                    },
                    disabled: m || d,
                }),
            }),
            (0, s.jsx)("div", {
                className: e2.F,
                children: (0, s.jsx)(e0.Ay, { ref: i, onChange: E, setLoading: o, disabled: m }, r.current),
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
            headerClassName: l,
            emojiListRef: r,
            onKeyDown: o,
            onFocus: c,
            autoFocus: u,
            searchBarRef: d,
            diversitySurrogate: m,
            isBurstReaction: E,
            onBurstReactionToggle: I,
            burstToggleRef: f,
            renderHeader: g,
            showAddEmojiButton: h = !0,
            closePopout: A,
        } = e,
        p = (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsx)(e4.A, {
                    emojiListRef: r,
                    gridNavigatorId: e_.lq,
                    onKeyDown: o,
                    ref: d,
                    onFocus: c,
                    autoFocus: u,
                    defaultSearchPlaceholder: (0, W.wT)(i, E),
                }),
                i === e8.EmojiIntention.REACTION ? (0, s.jsx)(e$, { checked: E, onClick: I, buttonRef: f }) : null,
                n ?? (0, s.jsx)(e5.A, { searchBarRef: d, className: e6.fx, selectedSurrogate: m }),
                i !== e8.EmojiIntention.NO_CUSTOM_EMOJI && h ? (0, s.jsx)(e3, { channel: t, closePopout: A }) : null,
            ],
        });
    return (0, s.jsx)("div", { className: a()(e6.wx, l), children: null != g ? g(p) : p });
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
        E = l.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = m;
            return a[e]?.[t];
        }, [a, m]);
    switch (E?.type) {
        case eN.bm.EMOJI:
            t = E?.emoji;
            break;
        case eN.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: E?.guildId, allNamesString: E?.name };
            break;
        default:
            t = null;
    }
    let I = (0, d.bG)([ts.A], () => (null !== t && t.type === S.i.GUILD ? ts.A.getGuild(t.guildId) : null), [t]),
        f = (0, d.bG)([tt.A], () => (null !== t && t.type === S.i.PACK ? tt.A.getPack(t.packId) : null), [t]),
        g = (0, d.bG)([eh.A], () => eh.A.isFocused()),
        h = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion, []),
        A = F.Sf.useSetting(),
        p = (0, W.O7)(o, to(t) ? t : null),
        N = (0, d.bG)([x.Ay], () => x.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: _ } = (0, X.A)(o, c),
        C = E?.type === eN.bm.EMOJI ? E.subCategory : e_.tm.NONE;
    if (
        (l.useEffect(() => {
            let e = Date.now();
            return () => {
                Date.now() - e >= 250 &&
                    to(t) &&
                    C !== e_.tm.NONE &&
                    (C === e_.tm.NEWLY_ADDED_EMOJI &&
                        null !== t &&
                        t.type === S.i.GUILD &&
                        (0, L.mz)(t.guildId, _[0].id),
                    null != m.source &&
                        (0, W.yB)({
                            emoji: t,
                            subCategory: C,
                            position: E.columnIndex + 1,
                            newlyAddedHighlight: C === e_.tm.NEWLY_ADDED_EMOJI && R.A.isNewerThanLastSeen(o, t.id),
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
                    ? (0, s.jsx)("img", { className: ta.Kk, src: (0, e7.M)(r) ? a : o, alt: "" })
                    : (0, s.jsx)("img", { className: ta.Kk, src: (0, e7.M)(r) ? t : i, alt: "" });
            }
        })(t, { allowAnimatedEmoji: A, sectionsExpandedFromThreeRows: N, theme: ti.A.theme }),
        y =
            null != I
                ? (0, s.jsx)(ep.A, { className: ta.__invalid_guildIcon, guild: I, shouldAnimate: !h && g })
                : null;
    i =
        "EXPAND_OR_COLLAPSE_EMOJI" === t.type
            ? N.has(t.guildId)
                ? eu.intl.string(eu.t["/K2RDH"])
                : eu.intl.string(eu.t.NZI2Zk)
            : (0, tr.N)(t);
    let O = (function (e) {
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
    })({ inspectedEmoji: t, channel: u, guildId: o, intention: c, guild: I, pack: f });
    return (0, s.jsx)(tn.A, {
        className: r,
        graphicPrimary: j,
        graphicSecondary: y,
        titlePrimary: i,
        titleSecondary: O,
        isFavorite: p,
        emojiSubCategory: C,
    });
});
n(30146);
var tu = n(607399),
    td = n(393001),
    tm = n(123292),
    tE = n(646514),
    tI = n(765178),
    tf = n(331322),
    tg = n(537652),
    th = n(962125),
    tA = n(856459),
    tp = n(240864),
    tN = n(286509),
    t_ = n(526292),
    tC = n(89366),
    tj = n(739053),
    ty = n(82498),
    tx = n(202639),
    tS = n(414872),
    tO = n(521440),
    tb = n(559106),
    tv = n(304072),
    tT = n(736653),
    tR = n(189551),
    tL = n(594061),
    tP = n(771104),
    tM = n(442433),
    tD = n(7584),
    tw = n(147421),
    tk = n(723702),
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
            rowIndex: E,
            size: I,
            surrogateCodePoint: f,
            allowAnimatedEmoji: g,
            selectedItemClassName: h,
            inNitroLockedSection: A,
            ref: p,
            ...N
        } = e,
        _ = (0, d.bG)([ts.A], () => (n.type === S.i.GUILD ? ts.A.getGuild(n.guildId) : void 0), [n]);
    return (0, s.jsx)(tb.vN, {
        children: (0, s.jsx)("button", {
            ...N,
            className: a()(tG._X, { [tG.lG]: l, [tG.Lh]: r, [tG.Bx]: o, [h ?? ""]: o, [tG.TV]: u }),
            "data-type": D.g.EMOJI,
            "data-id": n.id,
            "data-name": n.name,
            "data-surrogates": "surrogates" in n ? n.surrogates : null,
            "data-animated": n.animated ? "true" : null,
            ref: p,
            children: (0, s.jsx)(tU.A, {
                "aria-label":
                    ((t = (0, tr.N)(n)),
                    (_?.name != null &&
                        (t = eu.intl.formatToPlainString(eu.t["nXv4/B"], { names: t, guildName: _.name })),
                    i)
                        ? eu.intl.formatToPlainString(eu.t["9FI9Z0"], { names: t })
                        : t),
                columnIndex: m,
                rowIndex: E,
                emoji: n,
                size: I,
                surrogateCodePoint: f,
                allowAnimatedEmoji: g,
                isLocked: c && !A,
            }),
        }),
    });
}
function tJ(e) {
    let {
            descriptor: t,
            emojiItemKey: i,
            isInspected: r,
            rowIndex: a,
            channelGuildId: o,
            onInspect: c,
            onSelect: u,
            isScrolling: m,
            isUsingKeyboardNavigation: E,
            showEmojiFavoriteTooltip: I,
            surrogateCodePoint: f,
            selectedItemClassName: g,
            getEmojiItemProps: h,
            isMediumSize: A,
            isLargeSize: p,
            pulseItemKey: N,
            allowAnimatedEmoji: _,
            setPulseItemKey: C,
            messageId: j,
            isBurstReaction: y,
            rowPosition: O,
            inNitroLockedSection: b,
        } = e,
        [v, T] = l.useState(""),
        R = (0, d.bG)([es.Ay], () => es.Ay.useReducedMotion),
        L = (0, d.bG)([x.Ay], () => x.Ay.getDisambiguatedEmojiContext(o), [o]),
        P = l.useRef(null),
        { emoji: M, size: D, isDisabled: w, columnIndex: k } = t;
    function G() {
        m.current || E.current || c(t);
    }
    let { ref: F, tabIndex: J, onFocus: K, ...V } = h(k, a) ?? {},
        H =
            v !== `${k}:${a}`
                ? (0, s.jsx)(tF, {
                      ref: F,
                      emoji: M,
                      isFavorite: L.isFavoriteEmojiWithoutFetchingLatest(M),
                      isLargeSize: p,
                      isMediumSize: A,
                      isInspected: r,
                      isDisabled: w,
                      showPulse: N === i,
                      allowAnimatedEmoji: _,
                      onFocus: K ?? G,
                      onMouseMove: G,
                      onClick: (e) => {
                          if (
                              null != P.current &&
                              null != O &&
                              null != j &&
                              !e.shiftKey &&
                              null != M.name &&
                              y &&
                              !R &&
                              _
                          ) {
                              let e = null == M.id ? tD.Ay.convertNameToSurrogate(M.name) : M.name,
                                  t = P.current.getBoundingClientRect();
                              ((t.x = O.x + (k + 1) * D), T(`${k}:${a}`), (0, tw.h)(j, e, M.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || E.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !x.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(M) &&
                                  C(i),
                                  (0, U.sF)(U._2.FAVORITE_EMOJI_TOOLTIP),
                                  u(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                          })(e);
                      },
                      onContextMenu: function (e) {
                          (0, tM.L3)(e, async () => {
                              let { default: e } = await Promise.all([
                                  n.e(73500),
                                  n.e(496715),
                                  n.e(904774),
                                  n.e(446132),
                              ]).then(n.bind(n, 233503));
                              return (t) => (0, s.jsx)(e, { ...t, showFavoriteOnly: M.type === S.i.PACK });
                          });
                      },
                      tabIndex: J,
                      columnIndex: k,
                      rowIndex: a,
                      size: D,
                      surrogateCodePoint: f,
                      selectedItemClassName: g,
                      inNitroLockedSection: b,
                  })
                : null;
    return (0, l.createElement)(
        "li",
        { ...V, key: i, ref: P },
        I
            ? (0, s.jsx)(et.m, {
                  text: eu.intl.formatToPlainString(eu.t.glqNsf, { key: (0, tk.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: H,
              })
            : H,
    );
}
let tK = (e) => {
    let {
            emojiDescriptors: t,
            emojiSize: i,
            onSelect: r,
            onInspect: o,
            surrogateCodePoint: c,
            getEmojiItemProps: u,
            getEmojiRowProps: d,
            isScrolling: m,
            isUsingKeyboardNavigation: E,
            rowIndex: I,
            allowAnimatedEmoji: f,
            showEmojiFavoriteTooltip: g,
            channelGuildId: h,
            category: A,
            selectedItemClassName: p,
            messageId: N,
            isBurstReaction: _,
            inNitroLockedSection: C,
            handleScrollUpOnSectionCollapse: j,
        } = e,
        y = n(619508),
        x = n(404828),
        O = n(600003),
        b = n(318121),
        v = n(443336),
        T = n(258901),
        L = n(135974),
        M = n(8013),
        D = (0, tT.Ay)(),
        w = P.Om.getState(),
        [k, U] = l.useState(w.inspectedExpressionPosition),
        [G, F] = (0, tv.A)(null, 300),
        J = l.useRef(null);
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
    let K = i === e_.as.LARGE,
        H = i === e_.as.MEDIUM;
    function B(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case eN.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: i } = e,
                    c = k.rowIndex === n && k.columnIndex === i,
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, e7.M)(D)
                                ? T
                                : M
                            : (0, e7.M)(D)
                              ? y
                              : x
                        : c
                          ? (0, e7.M)(D)
                              ? v
                              : L
                          : (0, e7.M)(D)
                            ? O
                            : b,
                    f = eu.intl.string(e.sectionCollapsedToThreeRows ? eu.t.NZI2Zk : eu.t["/K2RDH"]);
                return (function () {
                    let {
                            onMouseEnter: n,
                            onMouseLeave: i,
                            handleSelect: r,
                            icon: c,
                            ariaLabel: d,
                            shouldShowRoundHighlight: f,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { visibleRowIndex: g, columnIndex: h } = e,
                        { ref: A, tabIndex: N, onFocus: _, ...C } = u(h, I) ?? {},
                        j = k.rowIndex === g && k.columnIndex === h;
                    function y() {
                        m.current || E.current || o(e);
                    }
                    return (0, l.createElement)(
                        "li",
                        { ...C, key: t },
                        (0, s.jsx)(tb.vN, {
                            children: (0, s.jsx)("button", {
                                "aria-label": d,
                                ref: A,
                                className: a()(tG._X, {
                                    [tG.lG]: K,
                                    [tG.Lh]: H,
                                    [tG.Bx]: j && !f,
                                    [p ?? ""]: j,
                                    [tG.TV]: G === t,
                                }),
                                onFocus: _ ?? y,
                                onMouseOver: y,
                                onMouseEnter: n,
                                onMouseLeave: i,
                                onClick: r,
                                tabIndex: N,
                                children: c,
                            }),
                        }),
                    );
                })({
                    handleSelect: function (t) {
                        e.type !== eN.bm.EXPAND_OR_COLLAPSE_EMOJIS ||
                            (t.stopPropagation(),
                            m.current ||
                                E.current ||
                                (r(e, { isFinalSelection: !0, toggleFavorite: !1 }),
                                (0, tR.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                V.default.track(eC.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, s.jsx)("img", { className: tG.Kk, src: d, alt: "" }),
                    ariaLabel: f,
                    shouldShowRoundHighlight: !0,
                });
            }
            case eN.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: i } = e,
                    l = k.rowIndex === i && k.columnIndex === n;
                return (0, s.jsx)(
                    tJ,
                    {
                        rowIndex: I,
                        descriptor: e,
                        emojiItemKey: t,
                        isInspected: l,
                        isScrolling: m,
                        isUsingKeyboardNavigation: E,
                        surrogateCodePoint: c,
                        allowAnimatedEmoji: f,
                        selectedItemClassName: p,
                        onSelect: r,
                        onInspect: o,
                        channelGuildId: h,
                        getEmojiItemProps: u,
                        isMediumSize: H,
                        isLargeSize: K,
                        pulseItemKey: G,
                        setPulseItemKey: F,
                        showEmojiFavoriteTooltip: g,
                        messageId: N,
                        isBurstReaction: _,
                        rowPosition: J?.current?.getBoundingClientRect(),
                        inNitroLockedSection: C,
                    },
                    t,
                );
            }
        }
    }
    function W(e) {
        return (0, s.jsx)("ul", {
            ...d(I),
            className: a()(tG.ND, { [tG.HO]: K, [tG.X$]: H }),
            ref: J,
            children: e.map(B),
        });
    }
    if (A !== e_.s.TOP_GUILD_EMOJI) return W(t);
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
                              className: a()(tG.lD, { [tG.EI]: K, [tG.qU]: H, [tG.Wk]: z.length > 0 }),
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
let tW = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_TOP),
    tz = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_RIGHT),
    tX = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_BOTTOM),
    tZ = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_SEARCH_RESULTS_PADDING_TOP),
    tY = (0, B.xI)(E.A.EXPRESSION_PICKER_CONSTANTS_EXPRESSION_PICKER_LIST_SECTION_HEADING_HEIGHT),
    t$ = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_EMOJI_SECTION_MARGIN_BOTTOM),
    tq = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_EMOJI_CONTAINER_PADDING_VERTICAL),
    tQ = tA.D + (0, B.xI)(tE.A.space.PX_10),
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
                onViewEmojiPacks: E,
                showEmojiPacksDiscovery: I,
                onDismissEmojiPacksDiscovery: f,
                setUpsellConfigs: g,
                sectionDescriptors: A,
                rowCountBySection: p,
                collapsedSections: _,
                setCollapsedSections: j,
                getEmojiItemProps: y,
                getEmojiRowProps: x,
                rowCount: S,
                isUsingKeyboardNavigation: b,
                channelGuildId: v,
                messageId: T,
                isBurstReaction: R,
                listHeaderClassName: L,
            } = e,
            k = +!!(0, O.H)("emoji_picker_list"),
            G = (0, M.RQ)((e) => e.searchQuery),
            J = "" !== G,
            B = I && null != E,
            z = 0;
        B && (z = J ? t0 : tQ);
        let X = l.useCallback(
                (e) => {
                    (o.current?.scrollTo(0), f(e));
                },
                [o, f],
            ),
            Z = l.useCallback(
                () =>
                    B && null != E
                        ? (0, s.jsx)(
                              "div",
                              {
                                  className: a()(tB.cn, { [tB.tY]: J }),
                                  onKeyDown: (e) => {
                                      e.key !== tH.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, s.jsx)(tA.A, { onViewEmojiPacks: E, onDismiss: X }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [B, J, E, X],
            ),
            Y = l.useRef(!1),
            $ = P.Om.useStore((e) => e.activeCategoryIndex),
            Q = F.Sf.useSetting(),
            ee = (0, d.bG)([K.default], () => K.default.getCurrentUser()),
            et = (0, H.ki)(ee),
            { location: en } = (0, h.p)(),
            { analyticsLocations: ei } = (0, C.Ay)(),
            [es, el] = l.useState(0),
            [ea, eo] = l.useState(!1),
            {
                listPadding: ed,
                renderRow: em,
                renderSection: eE,
                renderSectionHeader: eI,
                renderSectionFooter: ef,
                sectionMarginBottom: eg,
                sectionHeaderHeight: eh,
                sectionFooterHeight: ey,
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
                        setCollapsedSections: E,
                        getEmojiItemProps: I,
                        getEmojiRowProps: f,
                        isScrolling: g,
                        isUsingKeyboardNavigation: A,
                        allowAnimatedEmoji: p,
                        channelGuildId: N,
                        messageId: _,
                        isBurstReaction: C,
                        listHeaderClassName: j,
                        activeSectionIndex: y,
                        emojiListRef: x,
                        hasListHeader: S,
                    } = e,
                    O = (0, h.p)(),
                    b = l.useRef(0),
                    v = l.useMemo(() => ("" !== n ? td.A.convert.toCodePoint(n) : ""), [n]),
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
                                    V.default.track(eC.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                        location: O.location,
                                        tab: ej.kx.EMOJI,
                                        collapsed: !s,
                                        guild_id: n.id,
                                    }),
                                E(i));
                        },
                        [O, t, E],
                    ),
                    M = l.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === eN.bm.EMOJI ? (0, tr.N)(e.emoji) : e.name;
                        (0 !== b.current && window.cancelAnimationFrame(b.current),
                            (b.current = window.requestAnimationFrame(() => {
                                (P.Om.setInspectedExpressionPosition(t, n, D.t.MOUSE_EVENT),
                                    P.Om.setSearchPlaceholder(i),
                                    (b.current = 0));
                            })));
                    }, []),
                    w = (0, d.bG)([U.HP], () => U.HP.hasHotspot(U._2.FAVORITE_EMOJI_TOOLTIP), []),
                    k = l.useMemo(
                        () =>
                            q().memoize((e, t) => {
                                let n = i[e],
                                    l = m[t.sectionIndex];
                                return (0, s.jsx)(
                                    tK,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: r,
                                        surrogateCodePoint: v,
                                        onInspect: M,
                                        onSelect: o,
                                        getEmojiItemProps: I,
                                        getEmojiRowProps: f,
                                        isScrolling: g,
                                        isUsingKeyboardNavigation: A,
                                        rowIndex: e,
                                        allowAnimatedEmoji: p,
                                        showEmojiFavoriteTooltip: w,
                                        channelGuildId: N,
                                        category: l.sectionId,
                                        selectedItemClassName: tB.__invalid_selectedItem,
                                        messageId: _,
                                        isBurstReaction: C,
                                        inNitroLockedSection: l.isNitroLocked,
                                        handleScrollUpOnSectionCollapse: function () {
                                            x.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [i, m, r, v, M, o, I, f, g, A, p, w, N, _, C, x],
                    );
                l.useEffect(() => () => k.cache?.clear?.(), [k]);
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
                                                  : (0, s.jsx)(ep.A, { guild: n, height: 16, width: 16 })
                                              : null == i
                                                ? null
                                                : (0, s.jsx)(eA.A, {
                                                      categoryId: i,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(n),
                                    E = l?.name ?? i?.name;
                                null != r && (E = (0, W.Nu)(r, i?.name));
                                let I = y === e,
                                    f = n.isNitroLocked,
                                    g = f && !I,
                                    h = f && I,
                                    A =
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
                                    tN.A,
                                    {
                                        className: a()(tB.wx, j, { [tB.RA]: g, [tB.sp]: h }),
                                        icon: d,
                                        isCollapsed: t.has(u),
                                        onClick: () => L(u, i),
                                        trailing: A,
                                        children: E,
                                    },
                                    u,
                                );
                            }),
                        [m, t, L, j, y, c],
                    ),
                    F = (0, t_.k0)(),
                    J = l.useCallback(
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
                    K = l.useCallback(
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
                                : t$,
                        [t, m, R, T],
                    );
                return {
                    listPadding: l.useMemo(() => ["" === u || S ? tW : tZ, tz, tX, 0], [u, S]),
                    renderRow: k,
                    renderSection: J,
                    renderSectionHeader: G,
                    renderSectionFooter: K,
                    sectionMarginBottom: B,
                    sectionHeaderHeight: l.useCallback((e) => (m[e].type === e_.s.SEARCH_RESULTS ? 0 : tY), [m]),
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
                sectionDescriptors: A,
                setCollapsedSections: j,
                getEmojiItemProps: y,
                getEmojiRowProps: x,
                isScrolling: Y,
                isUsingKeyboardNavigation: b,
                allowAnimatedEmoji: Q,
                channelGuildId: v,
                messageId: T,
                isBurstReaction: R,
                listHeaderClassName: L,
                activeSectionIndex: es,
                emojiListRef: o,
                hasListHeader: B,
            }),
            ex = l.useCallback(
                (e) => {
                    let t = o.current?.getSectionDescriptors();
                    null == t ||
                        el(
                            Math.max(
                                t.findLastIndex((t) => t.offset.top <= e + k),
                                0,
                            ),
                        );
                },
                [o, k],
            );
        l.useLayoutEffect(() => {
            ex(o.current?.getScrollerNode()?.scrollTop ?? 0);
        }, [o, ex, A, p, G, z]);
        let eS = (0, w.Fk)({
            activeCategoryIndex: $,
            isScrolling: Y,
            listRef: o,
            onActiveCategoryIndexChange: function (e) {
                "" === G && P.Om.setActiveCategoryIndex(e);
            },
            scrollOffset: k,
            searchQuery: G,
            disableForSearch: !1,
        });
        (0, w.FV)({ searchQuery: G, activeCategoryIndex: $, listRef: o });
        let eO = l.useCallback(
                (e) => {
                    (eS(e),
                        ex(e),
                        t2({
                            emojiListRef: o,
                            sectionDescriptors: A,
                            scrollTop: e,
                            searchQuery: G,
                            setShowUpsell: eo,
                        }));
                },
                [eS, ex, o, A, G, eo],
            ),
            eb = A.length > 0;
        (l.useEffect(() => {
            ea &&
                (V.default.track(eC.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tV.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: ei,
                }),
                (0, tj.sq)(eC.U7l.PREMIUM_UPSELL_VIEWED, ei, () => (0, ty.uq)(tV.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, ei, ea]),
            l.useEffect(() => {
                "" !== G && eo(!1);
            }, [G]));
        let ev = l.useRef(null);
        l.useEffect(
            () => (
                clearTimeout(ev.current),
                (ev.current = setTimeout(() => {
                    (eb
                        ? tI.O.announce(eu.intl.string(eu.t.uZ4F2O), "polite")
                        : tI.O.announce(eu.intl.string(eu.t.IxxiKF), "assertive"),
                        (ev.current = null));
                }, 200)),
                () => {
                    clearTimeout(ev.current);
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
                    ? (0, s.jsx)(th.A, {
                          role: "none presentation",
                          className: tB.p_,
                          listPadding: ed,
                          renderListHeader: B ? Z : void 0,
                          listHeaderHeight: B ? z : void 0,
                          onScroll: eO,
                          renderRow: em,
                          renderSection: eE,
                          renderSectionHeader: eI,
                          renderSectionFooter: ef,
                          rowCount: S,
                          rowCountBySection: p,
                          rowHeight: c + 2 * tq,
                          sectionHeaderHeight: eh,
                          sectionMarginBottom: eg,
                          sectionFooterHeight: ey,
                          stickyHeaders: !0,
                          ref: o,
                      })
                    : B
                      ? (0, s.jsxs)(tf.B, {
                            className: tB.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [Z(), (0, s.jsx)(tg.A, { message: eT, className: tB.XE })],
                        })
                      : (0, s.jsx)(tg.A, { message: eT, className: tB.BZ }),
                et || tu.Fr
                    ? null
                    : (0, s.jsx)(tx.d, {
                          showUpsell: ea,
                          text:
                              ((t = (0, eX.Dd)(tV.PremiumTypes.TIER_2)),
                              eu.intl.format(eu.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      g({ type: eN.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, tC.qD)()), (0, eX.LE)(n, tV.pe.TIER_2) ?? eu.intl.string(eu.t.BmJkbd)),
                          buttonAnalyticsObject: { section: eC.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, s.jsx)(tO.l, {
                              size: "sm",
                              className: tB.ij,
                              location: N.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    t2 = q().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: s, setShowUpsell: l } = e;
            l(
                (0, tp.s)({ listRef: t, searchQuery: s, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var t3 = n(178898),
    t5 = n(148361);
let t4 = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_EMOJI_CONTAINER_PADDING_HORIZONTAL),
    t8 = (0, B.xI)(E.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_LEFT);
function t6(e) {
    return e.stopPropagation();
}
var t9 =
    (((i = {})[(i.NONE = 0)] = "NONE"),
    (i[(i.TABS_EXPRESSION_PICKER = 1)] = "TABS_EXPRESSION_PICKER"),
    (i[(i.NO_TABS_EXPRESSION_PICKER = 2)] = "NO_TABS_EXPRESSION_PICKER"),
    i);
function t7(e, t) {
    P.Om.setInspectedExpressionPosition(e, t, D.t.GRID_NAVIGATOR_EVENT);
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
                emojiSize: E = e_.as.MEDIUM,
                hasTabWrapper: B = !1,
                onSelectEmoji: $,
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
                showAddEmojiButton: eE,
                ref: eI,
                isViewingEmojiPacks: ef,
                onViewEmojiPacksChange: eg,
            } = e,
            { onFocus: eh, onKeyDown: eA, autoFocus: ep = !0, accessory: ej } = es,
            ey = (0, d.bG)([J.A], () => (null != o ? J.A.getDefaultChannel(o) : null), [o]),
            [ex, eS] = l.useState(null),
            eO = l.useRef(""),
            eb = (0, M.RQ)((e) => e.searchQuery),
            ev = l.useRef(null),
            eT = l.useRef(null),
            eR = l.useRef(null),
            eL = (0, O.H)("emoji_picker") && !em && (0, Y.z)(i);
        l.useEffect(() => {
            eL && (0, b.Fp)();
        }, [eL]);
        let [eP, eM] = l.useState(!1),
            eD = eL && (ef ?? eP),
            ew = eg ?? eM,
            ek = l.useCallback(() => ew(!0), [ew]),
            [eU, eG] = (0, j.kn)(!eL || er || eD ? ns : ni),
            eF = eU === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eJ = l.useCallback(
                (e) => {
                    (e === eo.i.USER_DISMISS && eR.current?.focus(), eG(e));
                },
                [eG],
            ),
            eH = l.useCallback((e) => {
                (eR.current?.focus(), (0, b.M5)(e));
            }, []),
            eB = (0, T.A)(eL);
        null == r && null != ey && (r = ey);
        let eW = r?.getGuildId() ?? o ?? null,
            [ez, eX] = l.useState(!1),
            eZ = l.useRef(null),
            eY = K.default.getCurrentUser(),
            e$ = (0, H.ki)(eY),
            eq = ez && e$;
        l.useImperativeHandle(eI, () => ({ onPickerOpen: tE }));
        let { location: eQ } = (0, h.p)(),
            { page: e0, section: e1, object: e2, openPopoutType: e3, popoutLocation: e5 } = ei,
            e4 = l.useMemo(() => ({ ...eQ, section: e1 ?? eC.JJy.EMOJI_PICKER_POPOUT }), [eQ, e1]),
            { analyticsLocations: e7 } = (0, C.Ay)(N.A.EMOJI_PICKER),
            { diversitySurrogate: te } = (0, d.cf)([x.Ay], () => ({ diversitySurrogate: x.Ay.diversitySurrogate })),
            tt = (0, W.sL)(eb, r, i, em),
            tn = null == tt ? 0 : tt.locked.length + tt.unlocked.length,
            ti = F.iM.useSetting(),
            ts = l.useMemo(() => new Set(ti), [ti]),
            tl = l.useCallback((e) => {
                F.iM.updateSetting(Array.from(e));
            }, []),
            tr = (0, w.oV)({
                gridWrapperRef: ev,
                containerWidth: q,
                showingEmptyState: eD,
                listPaddingLeft: t8,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: ta,
                sectionDescriptors: to,
                emojiGrid: tu,
                columnCounts: td,
            } = (0, eN.wu)({
                gridWidth: tr,
                fallbackGuildId: eW,
                channel: r,
                pickerIntention: i,
                emojiSearchResults: tt,
                collapsedSections: ts,
                emojiPaddingHorizontal: t4,
                emojiSpriteSize: E,
                pinnedPacks: eB,
                showOnlyUnicode: em,
            }),
            { newlyAddedEmojis: tm } = (0, X.A)(eW, i);
        (0, z.y)({ intention: i, isBurstReaction: ez, analyticsObject: e2 });
        let tE = l.useCallback(() => {
                let e = tm.length > 0 ? tm[0].id : null;
                ((0, L.uV)(eW, e), (0, z.A)({ intention: i, isBurstReaction: ez, analyticsObject: e2 }));
            }, [tm, eW, i, ez, e2]),
            tI = l.useCallback(() => {
                (c(),
                    Q?.(),
                    (0, G.A)({
                        subscriptionTier: tV.pe.TIER_2,
                        analyticsLocations: [...e7, N.A.EMOJI_PACKS],
                        analyticsObject: { ...e4, object: eC.ZSU.EMOJI },
                    }));
            }, [e4, e7, c, Q]),
            tf = (0, eN.Mq)({
                pickerIntention: i,
                selectedChannel: r,
                fallbackGuildId: eW,
                closePopout: c,
                onSelectEmoji: $,
                setUpsellConfigs: (e) => {
                    e?.type === eN.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === S.i.PACK ? tI() : eS(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eb
                        ? (0, W.Wf)({
                              emoji: e.emoji,
                              location: { ...e4, object: eC.ZSU.EMOJI },
                              searchQuery: eb,
                              isLocked: null != t,
                              intention: i,
                              messageId: ea,
                          })
                        : (0, W._7)({
                              emoji: e.emoji,
                              location: { ...e4, object: e2 ?? eC.ZSU.EMOJI, ...(null != e0 && { page: e0 }) },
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
                    (0, W.C5)({ emoji: e.emoji, location: { ...e4, object: eC.ZSU.EMOJI } });
                },
            }),
            tg = l.useCallback(() => {
                (c(), Q?.());
            }, [c, Q]),
            {
                getItemProps: th,
                getRowProps: tA,
                gridContainerProps: tp,
                handleGridContainerKeyDown: tN,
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
                    E = (0, d.bG)([x.Ay], () => x.Ay.getDisambiguatedEmojiContext(c), [c]),
                    I = l.useCallback(
                        (e, i) => {
                            if (e.type === eN.bm.EMOJI) {
                                if (e.emoji.type === S.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (E.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, f.Sw)(e.emoji)
                                        : ((0, W.C5)({ emoji: e.emoji, location: { ...t, object: eC.ZSU.EMOJI } }),
                                          (0, f.V4)(e.emoji)));
                                let l = {
                                    page: null != c ? eC.liQ.GUILD_CHANNEL : eC.liQ.DM_CHANNEL,
                                    section: eC.JJy.EMOJI_PICKER_POPOUT,
                                    object: eC.ZSU.EMOJI,
                                };
                                (m &&
                                    (l = {
                                        page: null != c ? eC.liQ.GUILD_CHANNEL : eC.liQ.DM_CHANNEL,
                                        section: eC.JJy.EMOJI_PICKER_POPOUT,
                                        object: eC.ZSU.EMOJI,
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
                        [s, r, c, n, E, t, m],
                    ),
                    {
                        gridDispatch: g,
                        getItemProps: h,
                        getRowProps: A,
                        gridContainerProps: p,
                        handleGridContainerKeyDown: N,
                        isUsingKeyboardNavigation: _,
                    } = (0, w.Ff)({
                        columnCounts: i,
                        gridNavigatorId: e_.lq,
                        itemGrid: a,
                        itemList: o,
                        onGridNavigatorItemSelect: I,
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
                                    i !== D.t.GRID_NAVIGATOR_EVENT && g({ type: u.n.SET_FOCUSED_POSITION, x: t, y: n });
                                },
                            ),
                        [g],
                    ),
                    {
                        getItemProps: h,
                        getRowProps: A,
                        gridContainerProps: p,
                        handleGridContainerKeyDown: N,
                        isUsingKeyboardNavigation: _,
                    }
                );
            })({
                pickerIntention: i,
                analyticsLocation: e4,
                columnCounts: td,
                onSelectEmoji: $,
                onSelectPackEmoji: tf,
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
                ep && eR.current?.focus();
            }, [q, te, eR, ep]),
            (t = l.useRef(eD)),
            l.useEffect(() => {
                (ep && t.current && !eD && eR.current?.focus(), (t.current = eD));
            }, [ep, eD, eR]),
            l.useEffect(() => {
                ee || (0, M.Ri)("");
            }, [ee]),
            l.useEffect(
                () => (
                    V.default.track(eC.HAw.OPEN_POPOUT, {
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
            (0, A.Ay)(() => ((0, W.V$)({ intention: i, location: e4 }), (eO.current = eb), P.Om.resetStoreState)),
            l.useEffect(() => () => (0, U.sF)(U._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = P.Om.getState().inspectedExpressionPosition;
                tu[t]?.[e] == null && 0 !== e && P.Om.setInspectedExpressionPosition(0, 0);
            }, [tu]),
            l.useEffect(() => {
                if (("" === eO.current && "" !== eb && (0, W.EG)(e4, i), "" !== eb && eO.current !== eb)) {
                    let e = P.Om.getAnalyticsId();
                    0 === tn
                        ? ne({ location: e4, searchQuery: eb, intention: i, loadId: e })
                        : nt({
                              totalResults: tn,
                              numEmojiLocked: tt?.locked.length ?? 0,
                              location: e4,
                              searchQuery: eb,
                              intention: i,
                              loadId: e,
                          });
                }
                eO.current = eb;
            }, [eb, e4, tn, tt, i]));
        let tC = el ?? (B ? "div" : I.l),
            tj = null != tr;
        function ty(e, t) {
            tf(e, { ...t, isBurst: eq });
        }
        ex?.type === eN.a2.PREMIUM
            ? (n = (0, s.jsx)(t5.default, {
                  onUpsellClicked: tg,
                  emojiDescriptor: ex.emojiDescriptor,
                  pickerIntention: i,
                  analyticsLocation: e4,
                  onClose: () => eS(null),
                  channel: r,
              }))
            : ex?.type === eN.a2.ROLE_SUBSCRIPTION &&
              (n = (0, s.jsx)(k.A, { onClose: () => eS(null), guildId: ex.guildId, emojiId: ex.emojiId }));
        let tx = (0, p.A)((e, t, n) => {
                ty(
                    {
                        type: eN.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: E,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: e_.s.PACK,
                        subCategory: e_.tm.NONE,
                    },
                    n,
                );
            }),
            tS = (0, s.jsx)(e9, {
                channel: r,
                pickerIntention: i,
                emojiListRef: eT,
                onKeyDown: (e) => {
                    (tN?.(e), eA?.(e));
                },
                searchBarRef: eR,
                onFocus: eh,
                autoFocus: ep,
                accessory: ej,
                headerClassName: en,
                diversitySurrogate: te,
                isBurstReaction: ez,
                onBurstReactionToggle: function () {
                    (eX(!ez), eR.current?.focus());
                },
                burstToggleRef: eZ,
                renderHeader: ec,
                showAddEmojiButton: eE,
                closePopout: c,
            }),
            tO = [];
        x.Ay.hasFavoriteEmojis(eW) || tO.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tb = (0, s.jsxs)(l.Fragment, {
                children: [
                    B ? tS : null,
                    (0, s.jsxs)("div", {
                        className: e6.uK,
                        ref: ev,
                        children: [
                            (0, s.jsxs)("div", {
                                children: [
                                    (0, s.jsx)(t3.A, { channel: r, closePopout: c }),
                                    (0, s.jsx)(y.Ay, {
                                        contentTypes: tO,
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
                                      ...tp,
                                      children: tj
                                          ? (0, s.jsx)(t1, {
                                                collapsedSections: ts,
                                                diversitySurrogate: te,
                                                emojiGrid: tu,
                                                emojiListRef: eT,
                                                emojiSize: E,
                                                getEmojiItemProps: th,
                                                getEmojiRowProps: tA,
                                                gridWidth: tr,
                                                isUsingKeyboardNavigation: t_,
                                                onEmojiSelect: ty,
                                                onRemovePack: eH,
                                                onViewEmojiPacks: eL ? ek : void 0,
                                                showEmojiPacksDiscovery: eF,
                                                onDismissEmojiPacksDiscovery: eJ,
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
                    i === e8.EmojiIntention.REACTION
                        ? (0, s.jsx)(Z.A, { targetElementRef: eZ, shouldShow: ez && !e$, onDismiss: () => eX(!1) })
                        : null,
                ],
            }),
            tv = (0, s.jsx)(g.A, {
                ...e4,
                children: (0, s.jsxs)(tC, {
                    id: e_.Do,
                    "aria-labelledby": B && !eD ? e_.k1 : void 0,
                    role: B && !eD ? "tabpanel" : void 0,
                    className: a()(e6.iE, { [e6.r6]: B, [e6.cB]: eq }),
                    children: [
                        B || eD ? null : tS,
                        (0, s.jsx)("div", {
                            className: a()(e6.Fb, et, { [e6.eW]: eD && !B }),
                            onScroll: t6,
                            children: eD ? (0, s.jsx)(v.A, { onBack: () => ew?.(!1), onSelectEmoji: tx }) : tb,
                        }),
                        er || eD
                            ? null
                            : (0, s.jsx)(eK, {
                                  className: a()(e6.jv, ed),
                                  emojiListRef: eT,
                                  sectionDescriptors: to,
                                  intention: i,
                                  channel: r,
                                  fallbackGuildId: eW,
                                  showOnlyUnicode: em,
                                  pinnedPacks: eB,
                                  onViewEmojiPacks: eL ? ek : void 0,
                                  showEmojiPacksDiscovery: eF,
                                  onDismissEmojiPacksDiscovery: eG,
                              }),
                    ],
                }),
            });
        return (0, s.jsx)(C.f5, { value: e7, children: tv });
    });
