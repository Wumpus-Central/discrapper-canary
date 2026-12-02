(n.d(t, { A: () => t6 }), n(321073));
var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    o = n(649852),
    a = n.n(o),
    c = n(788413),
    u = n(855986),
    d = n(554146),
    m = n(305866),
    E = n(554375),
    f = n(820284),
    I = n(212245),
    g = n(964486),
    h = n(765548),
    A = n(793574),
    p = n(149468),
    N = n(688810),
    _ = n(263775),
    C = n(379848),
    j = n(822123),
    y = n(141862),
    x = n(316884),
    S = n(370968),
    O = n(200589),
    b = n(624751),
    v = n(484333),
    T = n(178898),
    R = n(148361),
    L = n(121681),
    P = n(770335),
    M = n(490035),
    D = n(156880),
    w = n(429573),
    k = n(807300),
    U = n(598770),
    G = n(451731),
    F = n(850992),
    J = n(151271),
    K = n(60587),
    V = n(887695),
    H = n(564068),
    B = n(450510),
    W = n(778705),
    z = n(964404),
    X = n(253932),
    Z = n(808728),
    Y = n(287809),
    $ = n(129230),
    q = n(474090),
    Q = n(126136),
    ee = n(435558),
    et = n.n(ee),
    en = n(837381),
    ei = n(460905),
    es = n(565645),
    el = n(775602),
    er = n(535622),
    eo = n(318845),
    ea = n(531685),
    ec = n(400041),
    eu = n(950979),
    ed = n(866665),
    em = n(939249),
    eE = n(403581),
    ef = n(329921),
    eI = n(49999),
    eg = n(792996),
    eh = n(997758),
    eA = n(468785),
    ep = n(352412);
function eN(e) {
    let { onClick: t, listItemId: n, showDiscoveryDot: l, onDismissDiscovery: o } = e,
        a = eg.intl.string(eh.default["3D0GLv"]),
        c = (0, en.rm)(n);
    return (0, i.jsxs)(s.Fragment, {
        children: [
            (0, i.jsx)(ed.m, {
                ariaHidden: !0,
                position: "right",
                text: a,
                children: (0, i.jsxs)("div", {
                    className: ep.HE,
                    children: [
                        (0, i.jsx)(em.D, {
                            ...c,
                            "aria-label": l ? `${a}, ${eg.intl.string(eg.t.y2b7CA)}` : a,
                            className: r()(eA.Vs, eA._V),
                            onClick: function () {
                                (l && o(eI.i.TAKE_ACTION), t());
                            },
                            children: (0, i.jsx)(eE.NitroWheelIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: "currentColor",
                                className: eA.Yl,
                            }),
                        }),
                        l ? (0, i.jsx)(ef.N, { className: ep.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, i.jsx)("hr", { className: eA.me }),
        ],
    });
}
var e_ = n(652215),
    eC = n(732139),
    ej = n(698279);
let ey = "expression-guild-",
    { itemIdForIndex: ex } = (0, eo.J)(ey),
    eS = `${ey}view-emoji-packs`;
function eO(e) {
    let {
            activeIndex: t,
            categoryIndex: n,
            analyticsContext: l,
            categories: r,
            category: o,
            handleCategorySelect: a,
            isWindowFocused: c,
            useReducedMotion: u,
        } = e,
        d = (0, en.rm)(ex(n)),
        m = t === n,
        E = !u && c,
        f = o.type === eC.s.GUILD ? o.guild : null,
        I = o.type === eC.s.PACK ? o.pack : null,
        g = o.type === eC.s.GUILD || o.type === eC.s.PACK ? null : o.id,
        h = r[n + 1],
        A = r[n - 1],
        p = null != I && null != A && A.type !== eC.s.PACK,
        N = null != I && h?.type !== eC.s.PACK,
        _ = null != h && null != f && h.type !== eC.s.GUILD;
    return (0, i.jsxs)(s.Fragment, {
        children: [
            p ? (0, i.jsx)(eu.iQ, {}) : null,
            (0, i.jsxs)(eu.tC, {
                label: (function (e) {
                    switch (e.type) {
                        case eC.s.GUILD:
                            return e.guild.name;
                        case eC.s.PACK:
                            return e.pack.name;
                        case eC.s.UNICODE:
                            return (0, j.Nu)(e.id);
                        default:
                            return e.name;
                    }
                })(o),
                isSelected: m,
                isGlyph: null != g,
                listItemProps: d,
                onClick: () => {
                    (null != f &&
                        $.default.track(e_.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                            location: l?.location,
                            tab: ej.kx.EMOJI,
                            guild_id: f.id,
                        }),
                        a(n));
                },
                children: [
                    null != f
                        ? (0, i.jsx)(ec.A, {
                              guild: f,
                              isSelected: m,
                              shouldAnimate: E,
                              isLocked: o.type === eC.s.GUILD && o.isNitroLocked,
                          })
                        : null,
                    null != I
                        ? (0, i.jsx)(es.A, {
                              alt: "",
                              animated: !u,
                              shouldAnimate: E,
                              className: ep.ty,
                              emojiId: I.representativeEmojiId,
                          })
                        : null,
                    null != g
                        ? (0, i.jsx)(er.A, {
                              categoryId: g,
                              className: eu.FB.categoryIcon,
                              height: 20,
                              width: 20,
                              size: "custom",
                          })
                        : null,
                ],
            }),
            _ || N ? (0, i.jsx)(eu.iQ, {}) : null,
        ],
    });
}
let eb = (e) => {
    let {
            className: t,
            emojiListRef: n,
            sectionDescriptors: l,
            intention: o,
            channel: a,
            fallbackGuildId: c,
            pinnedPacks: d,
            showOnlyUnicode: m = !1,
            onViewEmojiPacks: E,
            showEmojiPacksDiscovery: f,
            onDismissEmojiPacksDiscovery: g,
        } = e,
        h = F.Om.useStore((e) => e.activeCategoryIndex),
        A = (0, v.cr)({ sectionDescriptors: l, emojiListRef: n }),
        p = (0, I.p)(),
        N = (0, j.ss)(o, a, { guildId: a?.guild_id ?? c }),
        _ = s.useMemo(() => (0, O.t)(m ? (0, j.CQ)() : N, d), [N, d, m]),
        C = s.useRef(null),
        y = (0, u.bG)([ea.A], () => ea.A.isFocused()),
        x = (0, u.bG)([el.Ay], () => el.Ay.useReducedMotion, []),
        S = s.useMemo(
            () =>
                et().memoize(
                    (e, t) => {
                        let n = _[t];
                        if (null != n)
                            return (0, i.jsx)(
                                eO,
                                {
                                    activeIndex: h,
                                    analyticsContext: p,
                                    categories: _,
                                    category: n,
                                    categoryIndex: t,
                                    handleCategorySelect: A,
                                    isWindowFocused: y,
                                    useReducedMotion: x,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [h, p, _, A, y, x],
        ),
        b = 77 * (null != E),
        T = s.useMemo(() => {
            if (null != E)
                return function () {
                    return (0, i.jsx)(
                        eN,
                        { listItemId: eS, onClick: E, showDiscoveryDot: f, onDismissDiscovery: g },
                        "view-emoji-packs",
                    );
                };
        }, [E, f, g]),
        R = s.useCallback(
            (e, t) => {
                let n = _[t],
                    i = _[t - 1],
                    s = _[t + 1];
                return n.type === eC.s.PACK
                    ? 52 + 25 * (Number(null != i && i.type !== eC.s.PACK) + Number(s?.type !== eC.s.PACK))
                    : n.type === eC.s.GUILD && null != s && s.type !== eC.s.GUILD
                      ? 77
                      : 52;
            },
            [_],
        ),
        {
            nonUnicodeCategoryCount: L,
            firstUnicodeCategoryOffsetTop: P,
            rowCountBySection: M,
        } = s.useMemo(() => {
            let e = 0,
                t = 0,
                n = 0,
                i = 0;
            _.forEach((s) => {
                s.type === eC.s.GUILD || s.type === eC.s.PACK
                    ? ((t += 1), (n += 1))
                    : s.type === eC.s.UNICODE
                      ? (i += 1)
                      : ((e += 1), (t += 1));
            });
            let s = _.some((e) => e.type === eC.s.PACK) ? (_[0]?.type === eC.s.PACK ? 1 : 2) : 0,
                l = b + 52 * t + 25 + 25 * s;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: l, rowCountBySection: [e, n, i] };
        }, [_, b]),
        D = s.useCallback(() => C.current?.getSectionDescriptors()[2]?.offset.top ?? P, [P]),
        w = s.useCallback(
            (e) => {
                let t = _[e],
                    n = _[e + 1];
                return t?.type === eC.s.GUILD && null != n && n.type !== eC.s.GUILD;
            },
            [_],
        ),
        {
            railClassName: k,
            isShowingShortcut: U,
            updateScrollState: G,
            getScrollOffsetForIndex: J,
        } = (0, eu.gc)({
            categoryListRef: C,
            categoryCount: _.length,
            hasShortcut: L >= 7,
            getShortcutTop: D,
            hasSeparatorAt: w,
        }),
        K = s.useCallback(
            (e) => {
                (e(L), C.current?.scrollTo(D()));
            },
            [D, L],
        ),
        V = s.useMemo(
            () =>
                function (e, t) {
                    return (0, i.jsx)(s.Fragment, { children: t }, e);
                },
            [],
        );
    return (0, i.jsx)(eo.A, {
        categoryListRef: C,
        expressionsListRef: n,
        className: r()(t, k),
        store: F.Om,
        categories: _,
        listPadding: eu.yq,
        onScroll: G,
        renderCategoryListItem: S,
        renderSection: V,
        rowCount: _.length,
        categoryHeight: R,
        getScrollOffsetForIndex: J,
        rowCountBySection: M,
        navId: "emoji-picker-categories",
        itemIdPrefix: ey,
        renderListHeader: T,
        listHeaderHeight: b,
        children: (e) =>
            U
                ? (0, i.jsx)(eu.V$, { icon: ei.ReactionIcon, label: eg.intl.string(eg.t.dT0ctw), onClick: () => K(e) })
                : null,
    });
};
var ev = n(534514),
    eT = n(834730),
    eR = n(672594),
    eL = n(802455),
    eP = n(982626),
    eM = n(683063),
    eD = n(876798),
    ew = n(343032);
function ek(e) {
    let { checked: t, hasNitro: n, onClick: l, buttonRef: r } = e,
        o = n ? [d.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP] : [],
        [a, c] = (0, _.kn)(o),
        [u, m] = s.useState(!1),
        E = s.useRef(void 0);
    (s.useEffect(() => () => clearTimeout(E.current), []),
        s.useEffect(() => {
            a === d.M.SUPER_REACTION_TOGGLE_EDUCATION_DESKTOP &&
                (c(eI.i.DISMISS), (E.current = setTimeout(() => m(!0), 200)));
        }, [a, c]));
    let f = u ? eg.intl.string(eg.t["Osi/uy"]) : t && n ? eg.intl.string(eg.t["5cRA/b"]) : eg.intl.string(eg.t.buV4av);
    return (0, i.jsx)(eM.u, {
        position: "top",
        title: u ? eg.intl.string(eg.t.ORK94p) : void 0,
        body: f,
        asset: (0, i.jsx)(eE.NitroWheelIcon, { size: "md", color: "currentColor" }),
        assetSize: 20,
        forceOpen: u,
        ariaHidden: !0,
        children: (0, i.jsx)("div", {
            ref: r,
            children: (0, i.jsx)(eD.k, {
                icon: ew.SuperReactionIcon,
                pressed: t,
                variant: "icon-only",
                size: "sm",
                "aria-label": eg.intl.string(eg.t.buV4av),
                onClick: () => {
                    (l(), m(!1));
                },
            }),
        }),
    });
}
var eU = n(307731),
    eG = n(876468);
function eF(e) {
    return `${e}-title`;
}
function eJ(e) {
    return `${e}-subtitle`;
}
let eK = function (e) {
    let {
        channel: t,
        headerLead: n,
        headerLeadId: s,
        pickerIntention: l,
        emojiListRef: r,
        onKeyDown: o,
        searchBarRef: a,
        isBurstReaction: c,
        hasNitro: u,
        onBurstReactionToggle: d,
        burstToggleRef: m,
        showAddEmojiButton: E = !0,
        showOptionsButton: f = !0,
        showSortOptions: I,
        closePopout: g,
    } = e;
    return (0, i.jsxs)("div", {
        className: eG.wx,
        children: [
            null != n
                ? (0, i.jsxs)("div", {
                      className: eG.ev,
                      children: [
                          (0, i.jsx)(ev.D, { id: eF(s), variant: "body-md/semibold", lineClamp: 1, children: n.title }),
                          (0, i.jsx)(eT.E, {
                              id: eJ(s),
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              lineClamp: 1,
                              children: n.subtitle,
                          }),
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: eG.U1,
                children: [
                    (0, i.jsx)(eR.A, {
                        emojiListRef: r,
                        gridNavigatorId: eC.lq,
                        onKeyDown: o,
                        ref: a,
                        autoFocus: !0,
                        defaultSearchPlaceholder: (0, j.wT)(l, c),
                    }),
                    l === eU.EmojiIntention.REACTION
                        ? (0, i.jsx)(ek, { checked: c, hasNitro: u, onClick: d, buttonRef: m })
                        : null,
                    f ? (0, i.jsx)(eP.A, { showSortOptions: I }) : null,
                    l !== eU.EmojiIntention.NO_CUSTOM_EMOJI && E
                        ? (0, i.jsx)(eL.A, { channel: t, closePopout: g })
                        : null,
                ],
            }),
        ],
    });
};
var eV = n(462887),
    eH = n(956396),
    eB = n(413599),
    eW = n(71393),
    ez = n(486020),
    eX = n(690521),
    eZ = n(974504),
    eY = n(85883);
function e$(e) {
    return e.id ?? e.optionallyDiverseSequence ?? e.surrogates;
}
var eq = n(658231);
function eQ(e) {
    return null != e && "animated" in e;
}
let e0 = s.memo(function (e) {
    var t;
    let l,
        r,
        o,
        { className: a, emojiGrid: c, guildId: d, pickerIntention: m, channel: E } = e,
        f = F.Om.useStore((e) => e.inspectedExpressionPosition),
        I = s.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = f;
            return c[e]?.[t];
        }, [c, f]);
    switch (I?.type) {
        case v.bm.EMOJI:
            o = I?.emoji;
            break;
        case v.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            o = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: I?.guildId, allNamesString: I?.name };
            break;
        default:
            o = null;
    }
    let g = (0, u.bG)([eW.A], () => (null !== o && o.type === P.i.GUILD ? eW.A.getGuild(o.guildId) : null), [o]),
        h = (0, u.bG)([eH.A], () => (null !== o && o.type === P.i.PACK ? eH.A.getPack(o.packId) : null), [o]),
        A = (0, u.bG)([ea.A], () => ea.A.isFocused()),
        p = (0, u.bG)([el.Ay], () => el.Ay.useReducedMotion, []),
        N = X.Sf.useSetting(),
        _ = (0, j.O7)(d, eQ(o) ? o : null),
        C = (0, u.bG)([L.Ay], () => L.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: y } = (0, x.A)(d, m),
        S = I?.type === v.bm.EMOJI ? I.subCategory : eC.tm.NONE;
    s.useEffect(() => {
        let e = Date.now();
        return () => {
            Date.now() - e >= 250 &&
                eQ(o) &&
                S !== eC.tm.NONE &&
                (S === eC.tm.NEWLY_ADDED_EMOJI && null !== o && o.type === P.i.GUILD && (0, G.mz)(o.guildId, y[0].id),
                null != f.source &&
                    (0, j.yB)({
                        emoji: o,
                        subCategory: S,
                        position: I.columnIndex + 1,
                        newlyAddedHighlight: S === eC.tm.NEWLY_ADDED_EMOJI && U.A.isNewerThanLastSeen(d, o.id),
                    }));
        };
    });
    let O =
        ((l = null != (t = I?.type === v.bm.EMOJI ? I.emoji : null) ? e$(t) : null),
        (r = s.useCallback(
            () => (null == t ? Promise.resolve([]) : (0, eX.D_)({ id: t.id, name: null != t.id ? t.name : e$(t) })),
            [t],
        )),
        (0, eY.A)(l, r));
    if (null == o || null == f.source) return null;
    let b = (function (e, t) {
            let { allowAnimatedEmoji: s, sectionsExpandedFromThreeRows: l, theme: r } = t;
            if (eQ(e)) {
                let t = null != e.id ? ez.Ay.getEmojiURL({ id: e.id, animated: s && e.animated, size: 40 }) : e.url;
                return "" === t
                    ? (0, i.jsx)(eT.E, {
                          variant: "body-md/normal",
                          className: eq.J_,
                          children: "surrogates" in e ? e.surrogates : null,
                      })
                    : (0, i.jsx)("img", { alt: (0, eX.N)(e) ?? "", src: t, className: eq.Zg });
            }
            if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
            {
                let t = n(619508),
                    s = n(404828),
                    o = n(600003),
                    a = n(318121);
                return l.has(e.guildId)
                    ? (0, i.jsx)("img", { className: eq.Kk, src: (0, eV.M)(r) ? o : a, alt: "" })
                    : (0, i.jsx)("img", { className: eq.Kk, src: (0, eV.M)(r) ? t : s, alt: "" });
            }
        })(o, { allowAnimatedEmoji: N, sectionsExpandedFromThreeRows: C, theme: eB.A.theme }),
        T = null != g ? (0, i.jsx)(ec.A, { guild: g, size: 32, shouldAnimate: !p && A }) : null,
        R =
            "EXPAND_OR_COLLAPSE_EMOJI" === o.type
                ? eg.intl.string(C.has(o.guildId) ? eg.t["/K2RDH"] : eg.t.NZI2Zk)
                : (0, eX.N)(o),
        M = (function (e) {
            let { inspectedEmoji: t, guild: n, pack: s } = e,
                l = eQ(t);
            return null != n && l
                ? eg.intl.format(eg.t.KFW2aY, { guildName: n.name })
                : null != s && l
                  ? eg.intl.format(eh.default.VEfeux, {
                        packName: (0, i.jsxs)(i.Fragment, {
                            children: [
                                (0, i.jsx)(eE.NitroWheelIcon, {
                                    size: "custom",
                                    width: 10,
                                    height: 10,
                                    color: "currentColor",
                                    className: eq.C5,
                                    "aria-label": eg.intl.string(eh.default.leUgZw),
                                }),
                                " ",
                                s.name,
                            ],
                        }),
                    })
                  : null;
        })({ inspectedEmoji: o, channel: E, guildId: d, intention: m, guild: g, pack: h });
    return (0, i.jsx)(eZ.A, {
        className: a,
        graphicPrimary: b,
        graphicSecondary: T,
        titlePrimary: R,
        titleSecondary: M,
        isFavorite: _,
        isLocked: I?.type === v.bm.EMOJI && I.isDisabled,
        glowColors: O,
        emojiSubCategory: S,
    });
});
var e1 = n(607399),
    e2 = n(393001),
    e3 = n(123292),
    e5 = n(194261),
    e4 = n(646514),
    e8 = n(765178),
    e6 = n(331322),
    e9 = n(537652),
    e7 = n(962125),
    te = n(856459),
    tt = n(240864),
    tn = n(526292),
    ti = n(89366),
    ts = n(694080),
    tl = n(82498),
    tr = n(202639),
    to = n(414872),
    ta = n(521440),
    tc = n(448645),
    tu = n(240248),
    td = n(546117),
    tm = n(415078);
function tE(e) {
    let { emojis: t, totalCount: n } = e,
        s = t.flatMap((e) => {
            let t =
                null != e.id ? ez.Ay.getEmojiURL({ id: e.id, animated: !1, size: 48 }) : "" !== e.url ? e.url : void 0;
            return null == t ? [] : [(0, i.jsx)("img", { src: t, alt: "" }, e.id ?? e.uniqueName ?? e.name)];
        });
    return (0, i.jsx)(tm.A, { items: s, totalCount: n, framed: !0 });
}
var tf = n(559106),
    tI = n(304072),
    tg = n(736653),
    th = n(189551),
    tA = n(594061),
    tp = n(771104),
    tN = n(612324),
    t_ = n(442433),
    tC = n(379350),
    tj = n(7584),
    ty = n(147421),
    tx = n(723702),
    tS = n(126600),
    tO = n(840508);
let tb = "EXPRESSION_PICKER_FAVORITE_EMOJI";
var tv = n(522174),
    tT = n(814750),
    tR = n(310774);
function tL(e) {
    let {
            emoji: t,
            isFavorite: n,
            isLargeSize: s,
            isMediumSize: l,
            isInspected: o,
            isDisabled: a,
            showPulse: c,
            isReorderable: d = !1,
            isDragging: m = !1,
            isDropTarget: E = !1,
            columnIndex: f,
            rowIndex: I,
            size: g,
            surrogateCodePoint: h,
            allowAnimatedEmoji: A,
            inNitroLockedSection: p,
            ref: N,
            ..._
        } = e,
        C = (0, u.bG)([eW.A], () => (t.type === P.i.GUILD ? eW.A.getGuild(t.guildId) : void 0), [t]),
        j = (0, eX.N)(t);
    C?.name != null && (j = eg.intl.formatToPlainString(eg.t["nXv4/B"], { names: j, guildName: C.name }));
    let y = n ? eg.intl.formatToPlainString(eg.t["9FI9Z0"], { names: j }) : j,
        x = a ? `${y}, ${eg.intl.string(tv.default.q1D42l)}` : y,
        S = a && !p;
    return (0, i.jsx)(tf.vN, {
        children: (0, i.jsxs)("button", {
            ..._,
            className: r()(tR._X, {
                [tR.lG]: s,
                [tR.Lh]: l,
                [tR.Bx]: o,
                [tR.XC]: m,
                [tR.AC]: E,
                [tT.O]: S,
                [tR.TV]: c,
            }),
            "data-dnd-name": d ? j : void 0,
            "data-type": K.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: N,
            children: [
                (0, i.jsx)(tC.A, {
                    "aria-label": x,
                    columnIndex: f,
                    rowIndex: I,
                    emoji: t,
                    size: g,
                    surrogateCodePoint: h,
                    allowAnimatedEmoji: A,
                    isLocked: !1,
                }),
                S
                    ? (0, i.jsx)("span", {
                          className: tT.N,
                          children: (0, i.jsx)(e5.LockIcon, {
                              size: "custom",
                              color: "currentColor",
                              width: 10,
                              height: 10,
                          }),
                      })
                    : null,
            ],
        }),
    });
}
function tP(e) {
    let { ref: t, ...n } = e,
        {
            isDragging: l,
            isDropTarget: r,
            connect: o,
        } = (function (e) {
            let t = (0, E.oF)(e),
                [{ isDragging: n }, i] = (0, tS.i)(
                    () => ({
                        type: tb,
                        item: () => ({ emoji: e, favoriteKey: t }),
                        isDragging: (e) => e.getItem()?.favoriteKey === t,
                        collect: (e) => ({ isDragging: e.isDragging() }),
                    }),
                    [e, t],
                ),
                [{ isDropTarget: l }, r] = (0, tO.H)(
                    () => ({
                        accept: tb,
                        canDrop: (e) => e.favoriteKey !== t,
                        drop: (t) => {
                            (0, E.Sx)(t.emoji, e);
                        },
                        collect: (e) => ({ isDropTarget: e.isOver() && e.canDrop() }),
                    }),
                    [e, t],
                );
            return { isDragging: n, isDropTarget: l, connect: s.useCallback((e) => i(r(e)), [i, r]) };
        })(n.emoji),
        a = (0, tN.A)(o, t ?? null);
    return (0, i.jsx)(tL, { ...n, ref: a, isReorderable: !0, isDragging: l, isDropTarget: r });
}
function tM(e) {
    let {
            descriptor: t,
            emojiItemKey: l,
            isInspected: r,
            rowIndex: o,
            channelGuildId: a,
            onInspect: c,
            onSelect: d,
            isScrolling: m,
            isUsingKeyboardNavigation: E,
            showEmojiFavoriteTooltip: f,
            surrogateCodePoint: I,
            getEmojiItemProps: g,
            isMediumSize: h,
            isLargeSize: A,
            pulseItemKey: p,
            allowAnimatedEmoji: N,
            setPulseItemKey: _,
            messageId: C,
            isBurstReaction: j,
            rowPosition: y,
            inNitroLockedSection: x,
            canReorderFavorites: S,
        } = e,
        [O, b] = s.useState(""),
        v = (0, u.bG)([el.Ay], () => el.Ay.useReducedMotion),
        T = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(a), [a]),
        R = s.useRef(null),
        { emoji: M, size: D, isDisabled: w, columnIndex: k, category: U } = t,
        G = S && U === eC.s.FAVORITES && !w;
    function F() {
        m.current || E.current || c(t);
    }
    let { ref: J, tabIndex: K, onFocus: V, ...H } = g(k, o) ?? {},
        W =
            O !== `${k}:${o}`
                ? (0, i.jsx)(G ? tP : tL, {
                      ref: J,
                      emoji: M,
                      isFavorite: T.isFavoriteEmojiWithoutFetchingLatest(M),
                      isLargeSize: A,
                      isMediumSize: h,
                      isInspected: r,
                      isDisabled: w,
                      showPulse: p === l,
                      allowAnimatedEmoji: N,
                      onFocus: V ?? F,
                      onMouseMove: F,
                      onClick: (e) => {
                          if (
                              null != R.current &&
                              null != y &&
                              null != C &&
                              !e.shiftKey &&
                              null != M.name &&
                              j &&
                              !v &&
                              N
                          ) {
                              let e = null == M.id ? tj.Ay.convertNameToSurrogate(M.name) : M.name,
                                  t = R.current.getBoundingClientRect();
                              ((t.x = y.x + (k + 1) * D), b(`${k}:${o}`), (0, ty.h)(C, e, M.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || E.current)) return;
                              let n = e.altKey;
                              (n &&
                                  !L.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(M) &&
                                  _(l),
                                  (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP),
                                  d(t, { isFinalSelection: !e.shiftKey, toggleFavorite: n }));
                          })(e);
                      },
                      onContextMenu: function (e) {
                          (0, t_.L3)(e, async () => {
                              let { default: e } = await Promise.all([
                                  n.e(73500),
                                  n.e(496715),
                                  n.e(904774),
                                  n.e(446132),
                              ]).then(n.bind(n, 233503));
                              return (t) => (0, i.jsx)(e, { ...t, showFavoriteOnly: M.type === P.i.PACK });
                          });
                      },
                      tabIndex: K,
                      columnIndex: k,
                      rowIndex: o,
                      size: D,
                      surrogateCodePoint: I,
                      inNitroLockedSection: x,
                  })
                : null;
    return (0, s.createElement)(
        "li",
        { ...H, key: l, ref: R },
        f
            ? (0, i.jsx)(ed.m, {
                  text: eg.intl.formatToPlainString(eg.t.glqNsf, { key: (0, tx.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: W,
              })
            : W,
    );
}
let tD = (e) => {
    let {
            emojiDescriptors: t,
            emojiSize: l,
            onSelect: o,
            onInspect: a,
            surrogateCodePoint: c,
            getEmojiItemProps: u,
            getEmojiRowProps: d,
            isScrolling: m,
            isUsingKeyboardNavigation: E,
            rowIndex: f,
            allowAnimatedEmoji: I,
            showEmojiFavoriteTooltip: g,
            channelGuildId: h,
            category: A,
            messageId: p,
            isBurstReaction: N,
            inNitroLockedSection: _,
            canReorderFavorites: C,
            handleScrollUpOnSectionCollapse: j,
        } = e,
        y = n(619508),
        x = n(404828),
        S = n(600003),
        O = n(318121),
        b = n(443336),
        T = n(258901),
        R = n(135974),
        L = n(8013),
        M = (0, tg.Ay)(),
        D = F.Om.getState(),
        [w, k] = s.useState(D.inspectedExpressionPosition),
        [G, J] = (0, tI.A)(null, 300),
        K = s.useRef(null);
    (s.useEffect(
        () =>
            F.Om.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => k(e),
            ),
        [],
    ),
        s.useEffect(() => {
            tA.bW.loadIfNecessary();
        }, []));
    let V = l === eC.as.LARGE,
        H = l === eC.as.MEDIUM;
    function B(e, t) {
        return null != w.source && w.rowIndex === e && w.columnIndex === t;
    }
    function W(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case v.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: n, columnIndex: l } = e,
                    c = B(n, l),
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, eV.M)(M)
                                ? T
                                : L
                            : (0, eV.M)(M)
                              ? y
                              : x
                        : c
                          ? (0, eV.M)(M)
                              ? b
                              : R
                          : (0, eV.M)(M)
                            ? S
                            : O,
                    I = eg.intl.string(e.sectionCollapsedToThreeRows ? eg.t.NZI2Zk : eg.t["/K2RDH"]);
                return (function () {
                    let {
                            onMouseEnter: n,
                            onMouseLeave: l,
                            handleSelect: o,
                            icon: c,
                            ariaLabel: d,
                            shouldShowRoundHighlight: I,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { visibleRowIndex: g, columnIndex: h } = e,
                        { ref: A, tabIndex: p, onFocus: N, ..._ } = u(h, f) ?? {},
                        C = B(g, h);
                    function j() {
                        m.current || E.current || a(e);
                    }
                    return (0, s.createElement)(
                        "li",
                        { ..._, key: t },
                        (0, i.jsx)(tf.vN, {
                            children: (0, i.jsx)("button", {
                                "aria-label": d,
                                ref: A,
                                className: r()(tR._X, { [tR.lG]: V, [tR.Lh]: H, [tR.Bx]: C && !I, [tR.TV]: G === t }),
                                onFocus: N ?? j,
                                onMouseOver: j,
                                onMouseEnter: n,
                                onMouseLeave: l,
                                onClick: o,
                                tabIndex: p,
                                children: c,
                            }),
                        }),
                    );
                })({
                    handleSelect: function (t) {
                        e.type !== v.bm.EXPAND_OR_COLLAPSE_EMOJIS ||
                            (t.stopPropagation(),
                            m.current ||
                                E.current ||
                                (o(e, { isFinalSelection: !0, toggleFavorite: !1 }),
                                (0, th.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || j(),
                                $.default.track(e_.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, i.jsx)("img", { className: tR.Kk, src: d, alt: "" }),
                    ariaLabel: I,
                    shouldShowRoundHighlight: !0,
                });
            }
            case v.bm.EMOJI: {
                let { columnIndex: n, visibleRowIndex: s } = e,
                    l = B(s, n);
                return (0, i.jsx)(
                    tM,
                    {
                        rowIndex: f,
                        descriptor: e,
                        emojiItemKey: t,
                        isInspected: l,
                        isScrolling: m,
                        isUsingKeyboardNavigation: E,
                        surrogateCodePoint: c,
                        allowAnimatedEmoji: I,
                        onSelect: o,
                        onInspect: a,
                        channelGuildId: h,
                        getEmojiItemProps: u,
                        isMediumSize: H,
                        isLargeSize: V,
                        pulseItemKey: G,
                        setPulseItemKey: J,
                        showEmojiFavoriteTooltip: g,
                        messageId: p,
                        isBurstReaction: N,
                        rowPosition: K?.current?.getBoundingClientRect(),
                        inNitroLockedSection: _,
                        canReorderFavorites: C,
                    },
                    t,
                );
            }
        }
    }
    function z(e) {
        return (0, i.jsx)("ul", {
            ...d(f),
            className: r()(tR.ND, { [tR.HO]: V, [tR.X$]: H }),
            ref: K,
            children: e.map(W),
        });
    }
    if (A !== eC.s.TOP_GUILD_EMOJI) return z(t);
    let X = t.filter(
            (e) =>
                e.subCategory === eC.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === P.i.GUILD &&
                    !U.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        Z = t.filter(
            (e) =>
                e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === P.i.GUILD &&
                U.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
        );
    return 0 === Z.length
        ? z(t)
        : (0, i.jsxs)("div", {
              className: tR.Ng,
              children: [
                  (0, i.jsx)("div", { className: r()(tR.V6, { [tR.$3]: 0 === X.length }), children: z(X) }),
                  (0, i.jsxs)("div", {
                      className: tR.bc,
                      children: [
                          (0, i.jsx)("div", {
                              className: r()(tR.eE, { [tR.eM]: 1 === Z.length, [tR.Wk]: X.length > 0 }),
                              children: z(Z),
                          }),
                          (0, i.jsxs)("div", {
                              className: r()(tR.lD, { [tR.EI]: V, [tR.qU]: H, [tR.Wk]: X.length > 0 }),
                              children: [
                                  (0, i.jsx)(tp.A, { foreground: tR.rI }),
                                  (0, i.jsx)(eT.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-overlay-light",
                                      children: eg.intl.string(eg.t.y2b7CA),
                                  }),
                              ],
                          }),
                      ],
                  }),
              ],
          });
};
var tw = n(627167),
    tk = n(682901),
    tU = n(650583),
    tG = n(524177),
    tF = n(703305),
    tJ = n(315584);
let tK = 0;
function tV() {
    0 !== tK && (window.cancelAnimationFrame(tK), (tK = 0));
}
let tH = te.D + (0, tu.xI)(e4.A.space.PX_10),
    tB = tH + 8,
    tW = s.memo(function (e) {
        let t,
            n,
            {
                diversitySurrogate: l,
                emojiGrid: o,
                emojiListRef: a,
                emojiSize: c,
                onEmojiSelect: d,
                onRemovePack: m,
                onViewEmojiPacks: E,
                showEmojiPacksDiscovery: f,
                onDismissEmojiPacksDiscovery: g,
                setUpsellConfigs: h,
                sectionDescriptors: p,
                rowCountBySection: _,
                collapsedSections: C,
                setCollapsedSections: y,
                getEmojiItemProps: x,
                getEmojiRowProps: S,
                rowCount: O,
                isUsingKeyboardNavigation: b,
                channelGuildId: T,
                messageId: R,
                isBurstReaction: L,
                canReorderFavorites: P,
            } = e,
            D = (0, M.H)("emoji_picker_list"),
            w = (0, J.RQ)((e) => e.searchQuery),
            k = "" !== w,
            U = f && null != E,
            G = 0;
        U && (G = k ? tB : tH);
        let H = s.useCallback(
                (e) => {
                    (a.current?.scrollTo(0), g(e));
                },
                [a, g],
            ),
            W = s.useCallback(
                () =>
                    U && null != E
                        ? (0, i.jsx)(
                              "div",
                              {
                                  className: r()(tJ.cn, { [tJ.tY]: k }),
                                  onKeyDown: (e) => {
                                      e.key !== tU.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, i.jsx)(te.A, { onViewEmojiPacks: E, onDismiss: H }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [U, k, E, H],
            ),
            z = s.useRef(!1),
            Z = F.Om.useStore((e) => e.activeCategoryIndex),
            Q = X.Sf.useSetting(),
            ee = (0, u.bG)([Y.default], () => Y.default.getCurrentUser()),
            en = (0, q.ki)(ee),
            { location: ei } = (0, I.p)(),
            { analyticsLocations: es } = (0, N.Ay)(),
            [el, eo] = s.useState(!1),
            {
                listPadding: ea,
                renderRow: eu,
                renderSection: ed,
                renderSectionHeader: em,
                renderSectionFooter: ef,
                sectionHeaderHeight: eI,
                sectionFooterHeight: eA,
            } = (function (e) {
                let {
                        collapsedSections: t,
                        diversitySurrogate: n,
                        emojiGrid: l,
                        emojiSize: o,
                        onEmojiSelect: a,
                        onRemovePack: c,
                        searchQuery: d,
                        sectionDescriptors: m,
                        setCollapsedSections: E,
                        getEmojiItemProps: f,
                        getEmojiRowProps: g,
                        isScrolling: h,
                        isUsingKeyboardNavigation: A,
                        allowAnimatedEmoji: p,
                        channelGuildId: N,
                        messageId: _,
                        isBurstReaction: C,
                        canReorderFavorites: y,
                        emojiListRef: x,
                        hasListHeader: S,
                    } = e,
                    O = (0, I.p)(),
                    b = s.useMemo(() => ("" !== n ? e2.A.convert.toCodePoint(n) : ""), [n]),
                    T = s.useCallback(
                        (e) => {
                            let t = m[e],
                                n = m[e + 1];
                            return e >= m.length - 1 ? t.isNitroLocked : t.isNitroLocked && !n.isNitroLocked;
                        },
                        [m],
                    ),
                    R = s.useCallback(
                        (e) => {
                            if (e >= m.length - 1) return !1;
                            let t = m[e],
                                n = m[e + 1];
                            return !t.isNitroLocked && n.isNitroLocked;
                        },
                        [m],
                    ),
                    L = s.useCallback(
                        function (e) {
                            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                i = new Set(t),
                                s = t.has(e);
                            (s ? i.delete(e) : i.add(e),
                                null != n &&
                                    $.default.track(e_.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                        location: O.location,
                                        tab: ej.kx.EMOJI,
                                        collapsed: !s,
                                        guild_id: n.id,
                                    }),
                                E(i));
                        },
                        [O, t, E],
                    ),
                    P = s.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: n } = e,
                            i = e.type === v.bm.EMOJI ? (0, eX.N)(e.emoji) : e.name;
                        (tV(),
                            (tK = window.requestAnimationFrame(() => {
                                (F.Om.setInspectedExpressionPosition(t, n, K.t.MOUSE_EVENT),
                                    F.Om.setSearchPlaceholder(i),
                                    (tK = 0));
                            })));
                    }, []),
                    M = (0, u.bG)([B.HP], () => B.HP.hasHotspot(B._2.FAVORITE_EMOJI_TOOLTIP), []),
                    D = s.useMemo(
                        () =>
                            et().memoize((e, t) => {
                                let n = l[e],
                                    s = m[t.sectionIndex];
                                return (0, i.jsx)(
                                    tD,
                                    {
                                        emojiDescriptors: n,
                                        emojiSize: o,
                                        surrogateCodePoint: b,
                                        onInspect: P,
                                        onSelect: a,
                                        getEmojiItemProps: f,
                                        getEmojiRowProps: g,
                                        isScrolling: h,
                                        isUsingKeyboardNavigation: A,
                                        rowIndex: e,
                                        allowAnimatedEmoji: p,
                                        showEmojiFavoriteTooltip: M,
                                        channelGuildId: N,
                                        category: s.sectionId,
                                        messageId: _,
                                        isBurstReaction: C,
                                        inNitroLockedSection: s.isNitroLocked,
                                        canReorderFavorites: y,
                                        handleScrollUpOnSectionCollapse: function () {
                                            x.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [l, m, o, b, P, a, f, g, h, A, p, M, N, _, C, y, x],
                    );
                s.useEffect(() => () => D.cache?.clear?.(), [D]);
                let w = s.useMemo(
                        () =>
                            et().memoize((e) => {
                                let n = m[e];
                                if (null == n) return;
                                let { guild: s, pack: l, categoryId: o, type: a, sectionId: u } = n;
                                if (a === eC.s.SEARCH_RESULTS) return;
                                let d = (function (e) {
                                        let { type: t, guild: n, categoryId: s } = e;
                                        return t === eC.s.PACK
                                            ? (0, i.jsx)(eE.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === eC.s.GUILD
                                              ? null == n
                                                  ? null
                                                  : (0, i.jsx)(ec.A, {
                                                        guild: n,
                                                        size: 16,
                                                        shouldAnimate: !1,
                                                        className: tG.I4,
                                                    })
                                              : null == s
                                                ? null
                                                : (0, i.jsx)(er.A, {
                                                      categoryId: s,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(n),
                                    E = l?.name ?? s?.name;
                                null != o && (E = (0, j.Nu)(o, s?.name));
                                let f = t.has(u),
                                    I =
                                        f && null != n.previewEmojis
                                            ? (0, i.jsx)(tE, { emojis: n.previewEmojis, totalCount: n.count })
                                            : null,
                                    g =
                                        a === eC.s.PACK
                                            ? (0, i.jsx)(e3.Q, {
                                                  text: eg.intl.string(eh.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${eg.intl.string(eh.default["2zxYCx"])} ${l.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== tU.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(l.id),
                                              })
                                            : void 0;
                                return (0, i.jsx)(
                                    td.A,
                                    {
                                        className: r()(tG.ln, tF.bV),
                                        icon: d,
                                        isCollapsed: f,
                                        collapsedPreview: I,
                                        onClick: () => L(u, s),
                                        trailing: g,
                                        children: E,
                                    },
                                    u,
                                );
                            }),
                        [m, t, L, c],
                    ),
                    k = (0, tn.k0)(),
                    U = s.useCallback(
                        (e, n) => {
                            let s = m[e],
                                l = R(e),
                                o = T(e),
                                a = 0 === e ? s.isNitroLocked : R(e - 1),
                                c = s.type === eC.s.PACK && 0 === s.count;
                            return (0, i.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    className: r()(tJ.Wy, tG.uW, {
                                        [tJ.YD]: e === m.length - 1,
                                        [tJ.jl]: t.has(s.sectionId) || c,
                                        [tF.ES]: s.isNitroLocked,
                                        [tF.yW]: a,
                                        [tF.Mk]: o,
                                        [tJ.T5]: l || o,
                                    }),
                                    children: n,
                                },
                                e,
                            );
                        },
                        [t, m, R, T],
                    ),
                    G = s.useCallback(
                        (e) =>
                            R(e)
                                ? k
                                    ? (0, i.jsx)(to.a, {})
                                    : (0, i.jsx)(
                                          "div",
                                          {
                                              className: tF.X7,
                                              children: (0, i.jsx)("div", {
                                                  className: tF.GG,
                                                  children: (0, i.jsx)(e5.LockIcon, {
                                                      size: "xs",
                                                      color: "currentColor",
                                                  }),
                                              }),
                                          },
                                          "nitro-start-divider",
                                      )
                                : T(e)
                                  ? (0, i.jsx)("div", { className: tF.pQ }, "nitro-end-divider")
                                  : null,
                        [R, T, k],
                    ),
                    J = s.useCallback((e) => (R(e) ? 41 : 33 * !!T(e)), [R, T]);
                return {
                    listPadding: s.useMemo(() => ["" === d || S ? 0 : 8, 0, 72, 0], [d, S]),
                    renderRow: D,
                    renderSection: U,
                    renderSectionHeader: w,
                    renderSectionFooter: G,
                    sectionHeaderHeight: s.useCallback((e) => 40 * (m[e].type !== eC.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: J,
                };
            })({
                collapsedSections: C,
                diversitySurrogate: l,
                emojiGrid: o,
                emojiSize: c,
                onEmojiSelect: d,
                onRemovePack: m,
                searchQuery: w,
                sectionDescriptors: p,
                setCollapsedSections: y,
                getEmojiItemProps: x,
                getEmojiRowProps: S,
                isScrolling: z,
                isUsingKeyboardNavigation: b,
                allowAnimatedEmoji: Q,
                channelGuildId: T,
                messageId: R,
                isBurstReaction: L,
                canReorderFavorites: P,
                emojiListRef: a,
                hasListHeader: U,
            }),
            ep = (0, V.Fk)({
                activeCategoryIndex: Z,
                isScrolling: z,
                listRef: a,
                onActiveCategoryIndexChange: function (e) {
                    "" === w && F.Om.setActiveCategoryIndex(e);
                },
                scrollOffset: +!!D,
                searchQuery: w,
                disableForSearch: !1,
            });
        (0, V.FV)({ searchQuery: w, activeCategoryIndex: Z, listRef: a });
        let eN = s.useCallback(
                (e) => {
                    (ep(e),
                        tz({
                            emojiListRef: a,
                            sectionDescriptors: p,
                            scrollTop: e,
                            searchQuery: w,
                            setShowUpsell: eo,
                        }));
                },
                [ep, a, p, w, eo],
            ),
            ey = p.length > 0;
        (s.useEffect(() => {
            el &&
                ($.default.track(e_.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tk.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: ei,
                    location_stack: es,
                }),
                (0, ts.sq)(e_.U7l.PREMIUM_UPSELL_VIEWED, es, () => (0, tl.uq)(tk.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [ei, es, el]),
            s.useEffect(() => {
                "" !== w && eo(!1);
            }, [w]));
        let ex = s.useRef(null);
        s.useEffect(
            () => (
                clearTimeout(ex.current),
                (ex.current = setTimeout(() => {
                    (ey
                        ? e8.O.announce(eg.intl.string(eg.t.uZ4F2O), "polite")
                        : e8.O.announce(eg.intl.string(eg.t.IxxiKF), "assertive"),
                        (ex.current = null));
                }, 200)),
                () => {
                    clearTimeout(ex.current);
                }
            ),
            [ey, w],
        );
        let eS = (0, i.jsx)(eT.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: eg.intl.string(eg.t.IxxiKF),
        });
        return (0, i.jsxs)("div", {
            className: tJ.AD,
            children: [
                ey
                    ? (0, i.jsx)(e7.A, {
                          role: "none presentation",
                          className: tJ.p_,
                          listPadding: ea,
                          renderListHeader: U ? W : void 0,
                          listHeaderHeight: U ? G : void 0,
                          onScroll: eN,
                          renderRow: eu,
                          renderSection: ed,
                          renderSectionHeader: em,
                          renderSectionFooter: ef,
                          rowCount: O,
                          rowCountBySection: _,
                          rowHeight: c + 8 + 2,
                          sectionHeaderHeight: eI,
                          sectionFooterHeight: eA,
                          stickyHeaders: !0,
                          ref: a,
                      })
                    : U
                      ? (0, i.jsxs)(e6.B, {
                            className: tJ.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [W(), (0, i.jsx)(e9.A, { message: eS, className: tJ.XE })],
                        })
                      : (0, i.jsx)(e9.A, { message: eS, className: tJ.BZ }),
                en || e1.Fr
                    ? null
                    : (0, i.jsx)(tr.d, {
                          className: tF.Kv,
                          showUpsell: el,
                          text:
                              ((t = (0, tc.Dd)(tk.PremiumTypes.TIER_2)),
                              eg.intl.format(eg.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      h({ type: v.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((n = (0, ti.qD)()), (0, tc.LE)(n, tk.pe.TIER_2) ?? eg.intl.string(eg.t.BmJkbd)),
                          buttonAnalyticsObject: { section: e_.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, i.jsx)(ta.l, {
                              size: "sm",
                              className: tJ.ij,
                              location: A.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    tz = et().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: n, scrollTop: i, searchQuery: s, setShowUpsell: l } = e;
            l(
                (0, tt.s)({ listRef: t, searchQuery: s, nitroLockedSectionStates: n, scrollTop: i })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var tX = n(580055);
let tZ = eC.as.MEDIUM,
    tY = {},
    t$ = new Set([eC.s.GUILD, eC.s.PACK, eC.s.UNICODE, eC.s.FAVORITES, eC.s.RECENT]);
function tq(e) {
    return e.stopPropagation();
}
function tQ() {
    (tV(), (0, Q.Uf)(F.Om));
}
function t0(e) {
    (0, Q.J2)(e) && tQ();
}
function t1(e, t) {
    F.Om.setInspectedExpressionPosition(e, t, K.t.GRID_NAVIGATOR_EVENT);
}
let t2 = a()(j.bo, 200),
    t3 = a()(j.Wi, 200),
    t5 = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    t4 = [d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    t8 = [],
    t6 = s.memo(function (e) {
        let t,
            n,
            {
                pickerIntention: l,
                channel: o,
                closePopout: a,
                hasTabWrapper: Q = !1,
                onSelectEmoji: ee,
                containerWidth: et,
                guildId: en,
                onNavigateAway: ei,
                persistSearch: es,
                analyticsOverride: el = t5,
                messageId: er,
                showAddEmojiButton: eo,
                showOptionsButton: ea,
                showOnlyUnicode: ec = !1,
                headerLead: eu,
                ref: ed,
                isViewingEmojiPacks: em,
                onViewEmojiPacksChange: eE,
            } = e,
            [ef, eg] = s.useState(null),
            eh = s.useRef(""),
            eA = (0, J.RQ)((e) => e.searchQuery),
            ep = s.useRef(null),
            eN = s.useRef(null),
            ej = s.useRef(null),
            ey = (0, M.H)("emoji_picker") && !ec && (0, O.z)(l);
        s.useEffect(() => {
            ey && (0, D.Fp)();
        }, [ey]);
        let [ex, eS] = s.useState(!1),
            eO = ey && (em ?? ex),
            ev = eE ?? eS,
            eT = s.useCallback(() => ev(!0), [ev]),
            [eR, eL] = (0, _.kn)(ey && !eO ? t4 : t8),
            eP = eR === d.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eM = s.useCallback(
                (e) => {
                    (e === eI.i.USER_DISMISS && ej.current?.focus(), eL(e));
                },
                [eL],
            ),
            eD = s.useCallback((e) => {
                (ej.current?.focus(), (0, D.M5)(e));
            }, []),
            ew = (0, k.A)(ey),
            ek = (0, u.bG)([Z.A], () => (null == o && null != en ? Z.A.getDefaultChannel(en) : null), [o, en]),
            eV = o ?? ek,
            eH = eV?.getGuildId() ?? en ?? null,
            [eB, eW] = s.useState(!1),
            ez = s.useRef(null),
            eX = Y.default.getCurrentUser(),
            eZ = (0, q.ki)(eX),
            eY = eB && eZ,
            { location: e$ } = (0, I.p)(),
            { page: eq, section: eQ, object: e1, openPopoutType: e2, popoutLocation: e3 } = el,
            e5 = s.useMemo(() => ({ ...e$, section: eQ ?? e_.JJy.EMOJI_PICKER_POPOUT }), [e$, eQ]),
            { analyticsLocations: e4 } = (0, N.Ay)(A.A.EMOJI_PICKER),
            e8 = (0, tX.M)(l, eH, ec),
            e6 = (0, u.bG)([z.Ay], () => z.Ay.emojiPickerSortOrder),
            e9 = e8 ? e6 : tw.N.DEFAULT,
            e7 = e9 === tw.N.FREQUENT || e9 === tw.N.RECENT,
            te = (0, u.bG)([L.Ay], () =>
                e7
                    ? l === eU.EmojiIntention.REACTION
                        ? L.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : L.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : tY,
            ),
            tt = s.useCallback((e, t) => (t$.has(t.type) ? (0, tX.A)(e, e9, te) : e), [e9, te]),
            { diversitySurrogate: tn } = (0, u.cf)([L.Ay], () => ({ diversitySurrogate: L.Ay.diversitySurrogate })),
            ti = (0, j.sL)(eA, eV, l, ec),
            ts = null == ti ? 0 : ti.locked.length + ti.unlocked.length,
            tl = X.iM.useSetting(),
            tr = s.useMemo(() => new Set(tl), [tl]),
            to = s.useCallback((e) => {
                X.iM.updateSetting(Array.from(e));
            }, []),
            ta = (0, V.oV)({
                gridWrapperRef: ep,
                containerWidth: et,
                showingEmptyState: eO,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: tc,
                sectionDescriptors: tu,
                emojiGrid: td,
                columnCounts: tm,
            } = (0, v.wu)({
                gridWidth: ta,
                fallbackGuildId: eH,
                channel: eV,
                pickerIntention: l,
                emojiSearchResults: ti,
                collapsedSections: tr,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: tZ,
                pinnedPacks: ew,
                showOnlyUnicode: ec,
                sortSectionEmojis: e9 === tw.N.DEFAULT ? void 0 : tt,
            }),
            { newlyAddedEmojis: tE } = (0, x.A)(eH, l);
        (0, y.y)({ intention: l, isBurstReaction: eB, analyticsObject: e1 });
        let tf = s.useCallback(() => {
            let e = tE.length > 0 ? tE[0].id : null;
            ((0, G.uV)(eH, e), (0, y.A)({ intention: l, isBurstReaction: eB, analyticsObject: e1 }));
        }, [tE, eH, l, eB, e1]);
        s.useImperativeHandle(ed, () => ({ onPickerOpen: tf }), [tf]);
        let tI = s.useCallback(() => {
                (a(),
                    ei?.(),
                    (0, W.A)({
                        subscriptionTier: tk.pe.TIER_2,
                        analyticsLocations: [...e4, A.A.EMOJI_PACKS],
                        analyticsObject: { ...e5, object: e_.ZSU.EMOJI },
                    }));
            }, [e5, e4, a, ei]),
            tg = (0, v.Mq)({
                pickerIntention: l,
                selectedChannel: eV,
                fallbackGuildId: eH,
                closePopout: a,
                onSelectEmoji: ee,
                setUpsellConfigs: (e) => {
                    e?.type === v.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === P.i.PACK ? tI() : eg(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== eA
                        ? (0, j.Wf)({
                              emoji: e.emoji,
                              location: { ...e5, object: e_.ZSU.EMOJI },
                              searchQuery: eA,
                              isLocked: null != t,
                              intention: l,
                              messageId: er,
                          })
                        : (0, j._7)({
                              emoji: e.emoji,
                              location: { ...e5, object: e1 ?? e_.ZSU.EMOJI, ...(null != eq && { page: eq }) },
                              pickerIntention: l,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === eC.tm.NEWLY_ADDED_EMOJI && U.A.isNewerThanLastSeen(eH, e.emoji.id),
                              isBurstReaction: eB,
                              messageId: er,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, j.C5)({ emoji: e.emoji, location: { ...e5, object: e_.ZSU.EMOJI } });
                },
            }),
            th = s.useCallback(() => {
                (a(), ei?.());
            }, [a, ei]),
            {
                getItemProps: tA,
                getRowProps: tp,
                gridContainerProps: tN,
                handleGridContainerKeyDown: t_,
                isUsingKeyboardNavigation: tC,
            } = (function (e) {
                let {
                        analyticsLocation: t,
                        pickerIntention: n,
                        columnCounts: i,
                        onSelectEmoji: l,
                        onSelectPackEmoji: r,
                        emojiGrid: o,
                        emojiList: a,
                        channelGuildId: d,
                        isBurstReaction: m,
                    } = e,
                    f = (0, u.bG)([L.Ay], () => L.Ay.getDisambiguatedEmojiContext(d), [d]),
                    I = s.useCallback(
                        (e, i) => {
                            if (e.type === v.bm.EMOJI) {
                                if (e.emoji.type === P.i.PACK)
                                    return void r(e, {
                                        isFinalSelection: !i.shiftKey,
                                        toggleFavorite: i.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && i.altKey)
                                    return void (f.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, E.Sw)(e.emoji)
                                        : ((0, j.C5)({ emoji: e.emoji, location: { ...t, object: e_.ZSU.EMOJI } }),
                                          (0, E.V4)(e.emoji)));
                                let s = {
                                    page: null != d ? e_.liQ.GUILD_CHANNEL : e_.liQ.DM_CHANNEL,
                                    section: e_.JJy.EMOJI_PICKER_POPOUT,
                                    object: e_.ZSU.EMOJI,
                                };
                                (m &&
                                    (s = {
                                        page: null != d ? e_.liQ.GUILD_CHANNEL : e_.liQ.DM_CHANNEL,
                                        section: e_.JJy.EMOJI_PICKER_POPOUT,
                                        object: e_.ZSU.EMOJI,
                                    }),
                                    (0, j._7)({
                                        emoji: e.emoji,
                                        location: s,
                                        pickerIntention: n,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === eC.tm.NEWLY_ADDED_EMOJI &&
                                            U.A.isNewerThanLastSeen(d, e.emoji.id),
                                    }),
                                    l({ emoji: e.emoji, willClose: !i.shiftKey, isBurst: m }));
                            }
                        },
                        [l, r, d, n, f, t, m],
                    ),
                    {
                        gridDispatch: g,
                        getItemProps: h,
                        getRowProps: A,
                        gridContainerProps: p,
                        handleGridContainerKeyDown: N,
                        isUsingKeyboardNavigation: _,
                    } = (0, V.Ff)({
                        columnCounts: i,
                        gridNavigatorId: eC.lq,
                        itemGrid: o,
                        itemList: a,
                        onGridNavigatorItemSelect: I,
                        onGridNavigatorPositionChange: t1,
                    });
                return (
                    s.useEffect(
                        () =>
                            F.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: n, source: i } = e;
                                    i !== K.t.GRID_NAVIGATOR_EVENT && g({ type: c.n.SET_FOCUSED_POSITION, x: t, y: n });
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
                pickerIntention: l,
                analyticsLocation: e5,
                columnCounts: tm,
                onSelectEmoji: ee,
                onSelectPackEmoji: tg,
                emojiGrid: td,
                emojiList: eN,
                channelGuildId: eH,
                isBurstReaction: eY,
            });
        (((e, t) => {
            let [n, i] = s.useState(null);
            (s.useEffect(() => {
                null != n && (t.current?.scrollToSectionTop(n), i(null));
            }, [t, n]),
                s.useEffect(() => {
                    i(F.Om.getState().activeCategoryIndex);
                }, [e]));
        })(et, eN),
            s.useLayoutEffect(() => {
                ej.current?.focus();
            }, [et, ej]),
            (t = s.useRef(eO)),
            s.useEffect(() => {
                (t.current && !eO && ej.current?.focus(), (t.current = eO));
            }, [eO, ej]),
            s.useEffect(() => {
                es || (0, J.Ri)("");
            }, [es]),
            s.useEffect(
                () => (
                    $.default.track(e_.HAw.OPEN_POPOUT, {
                        type: e2 ?? "Emoji Picker",
                        guild_id: eH,
                        location: e3,
                        ...(0, p.dI)(eV),
                    }),
                    () => {
                        (t2.cancel(), t3.cancel());
                    }
                ),
                [e2, eH, e3, eV],
            ),
            (0, g.Ay)(() => ((0, j.V$)({ intention: l, location: e5 }), (eh.current = eA), F.Om.resetStoreState)),
            s.useEffect(() => () => (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP), []),
            s.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = F.Om.getState().inspectedExpressionPosition;
                td[t]?.[e] == null && 0 !== e && F.Om.setInspectedExpressionPosition(0, 0);
            }, [td]),
            s.useEffect(() => {
                if (("" === eh.current && "" !== eA && (0, j.EG)(e5, l), "" !== eA && eh.current !== eA)) {
                    let e = F.Om.getAnalyticsId();
                    0 === ts
                        ? t2({ location: e5, searchQuery: eA, intention: l, loadId: e })
                        : t3({
                              totalResults: ts,
                              numEmojiLocked: ti?.locked.length ?? 0,
                              location: e5,
                              searchQuery: eA,
                              intention: l,
                              loadId: e,
                          });
                }
                eh.current = eA;
            }, [eA, e5, ts, ti, l]));
        let tj = Q ? "div" : m.l,
            ty = s.useId(),
            tx = null != eu && !Q;
        function tS(e, t) {
            tg(e, { ...t, isBurst: eY });
        }
        ef?.type === v.a2.PREMIUM
            ? (n = (0, i.jsx)(R.default, {
                  onUpsellClicked: th,
                  emojiDescriptor: ef.emojiDescriptor,
                  pickerIntention: l,
                  analyticsLocation: e5,
                  onClose: () => eg(null),
                  channel: eV,
              }))
            : ef?.type === v.a2.ROLE_SUBSCRIPTION &&
              (n = (0, i.jsx)(H.A, { onClose: () => eg(null), guildId: ef.guildId, emojiId: ef.emojiId }));
        let tO = (0, h.A)((e, t, n) => {
                tS(
                    {
                        type: v.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: tZ,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eC.s.PACK,
                        subCategory: eC.tm.NONE,
                    },
                    n,
                );
            }),
            tb = (0, i.jsx)(eK, {
                channel: eV,
                headerLead: eu,
                headerLeadId: ty,
                pickerIntention: l,
                emojiListRef: eN,
                onKeyDown: (e) => t_?.(e),
                searchBarRef: ej,
                isBurstReaction: eB,
                hasNitro: eZ,
                onBurstReactionToggle: function () {
                    (eW(!eB), ej.current?.focus());
                },
                burstToggleRef: ez,
                showAddEmojiButton: eo,
                showOptionsButton: ea,
                showSortOptions: e8,
                closePopout: a,
            }),
            tv = [];
        L.Ay.hasFavoriteEmojis(eH) || tv.push(d.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tT = (0, i.jsxs)(s.Fragment, {
                children: [
                    Q ? tb : null,
                    (0, i.jsxs)("div", {
                        className: eG.uK,
                        ref: ep,
                        children: [
                            (0, i.jsxs)("div", {
                                children: [
                                    (0, i.jsx)(T.A, { channel: eV, closePopout: a }),
                                    (0, i.jsx)(C.Ay, {
                                        contentTypes: tv,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: n } = e;
                                            if (t === d.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, i.jsx)(b.A, { markAsDismissed: () => n(eI.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, i.jsx)("div", {
                                className: eG.Iy,
                                id: eC.lq,
                                ...tN,
                                children:
                                    null != ta
                                        ? (0, i.jsx)(tW, {
                                              collapsedSections: tr,
                                              diversitySurrogate: tn,
                                              emojiGrid: td,
                                              emojiListRef: eN,
                                              emojiSize: tZ,
                                              getEmojiItemProps: tA,
                                              getEmojiRowProps: tp,
                                              gridWidth: ta,
                                              isUsingKeyboardNavigation: tC,
                                              onEmojiSelect: tS,
                                              onRemovePack: eD,
                                              onViewEmojiPacks: ey ? eT : void 0,
                                              showEmojiPacksDiscovery: eP,
                                              onDismissEmojiPacksDiscovery: eM,
                                              setUpsellConfigs: eg,
                                              rowCount: td.length,
                                              rowCountBySection: tc,
                                              sectionDescriptors: tu,
                                              setCollapsedSections: to,
                                              channelGuildId: eH,
                                              messageId: er,
                                              isBurstReaction: eY,
                                              canReorderFavorites: e9 === tw.N.DEFAULT,
                                          })
                                        : null,
                            }),
                        ],
                    }),
                    (0, i.jsx)(e0, { emojiGrid: td, className: eG.qV, guildId: eH, pickerIntention: l, channel: eV }),
                    n,
                    l === eU.EmojiIntention.REACTION
                        ? (0, i.jsx)(S.A, { targetElementRef: ez, shouldShow: eB && !eZ, onDismiss: () => eW(!1) })
                        : null,
                ],
            }),
            tR = (0, i.jsx)(f.A, {
                ...e5,
                children: (0, i.jsxs)(tj, {
                    id: eC.Do,
                    "aria-labelledby": Q && !eO ? eC.k1 : tx ? eF(ty) : void 0,
                    "aria-describedby": tx ? eJ(ty) : void 0,
                    role: Q && !eO ? "tabpanel" : void 0,
                    className: r()(eG.iE, { [eG.r6]: Q, [eG.T2]: null != eu, [eG.cB]: eY }),
                    children: [
                        Q || eO ? null : tb,
                        (0, i.jsx)("div", {
                            className: r()(eG.Fb, { [eG.eW]: eO && !Q }),
                            onScroll: tq,
                            onMouseLeave: tQ,
                            onMouseMove: t0,
                            children: eO ? (0, i.jsx)(w.A, { onBack: () => ev?.(!1), onSelectEmoji: tO }) : tT,
                        }),
                        eO
                            ? null
                            : (0, i.jsx)(eb, {
                                  className: eG.jv,
                                  emojiListRef: eN,
                                  sectionDescriptors: tu,
                                  intention: l,
                                  channel: eV,
                                  fallbackGuildId: eH,
                                  pinnedPacks: ew,
                                  showOnlyUnicode: ec,
                                  onViewEmojiPacks: ey ? eT : void 0,
                                  showEmojiPacksDiscovery: eP,
                                  onDismissEmojiPacksDiscovery: eL,
                              }),
                    ],
                }),
            });
        return (0, i.jsx)(N.f5, { value: e4, children: tR });
    });
