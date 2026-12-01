(i.d(t, { A: () => t3 }), i(321073));
var n = i(477900),
    l = i(582128),
    s = i(503698),
    o = i.n(s),
    r = i(649852),
    a = i.n(r),
    c = i(788413),
    u = i(621466),
    d = i(855986),
    m = i(554146),
    g = i(305866),
    E = i(554375),
    I = i(820284),
    j = i(212245),
    h = i(964486),
    f = i(765548),
    y = i(793574),
    x = i(149468),
    A = i(688810),
    p = i(263775),
    N = i(379848),
    C = i(822123),
    S = i(141862),
    O = i(316884),
    b = i(370968),
    v = i(200589),
    P = i(624751),
    L = i(484333),
    _ = i(178898),
    R = i(148361),
    k = i(121681),
    D = i(770335),
    M = i(490035),
    w = i(156880),
    T = i(429573),
    U = i(807300),
    F = i(598770),
    G = i(451731),
    K = i(850992),
    J = i(151271),
    H = i(60587),
    V = i(887695),
    z = i(564068),
    B = i(450510),
    W = i(778705),
    Z = i(964404),
    X = i(253932),
    $ = i(808728),
    Q = i(287809),
    Y = i(129230),
    q = i(474090),
    ee = i(435558),
    et = i.n(ee),
    ei = i(837381),
    en = i(866665),
    el = i(939249),
    es = i(408278),
    eo = i(460905),
    er = i(565645),
    ea = i(775602),
    ec = i(713517),
    eu = i(535622),
    ed = i(318845),
    em = i(941971),
    eg = i(531685),
    eE = i(834730),
    eI = i(194261),
    ej = i(260509),
    eh = i(475448);
let ef = function (e) {
    let { className: t, guild: i, isSelected: l = !0, shouldAnimate: s = !0, isLocked: r = !1, size: a = 40 } = e,
        c = (0, ej.Iv)(i, a, s && l);
    return (0, n.jsxs)("div", {
        className: o()(eh.Vs, t),
        children: [
            (0, n.jsx)("div", {
                className: eh.Kk,
                children:
                    null == c
                        ? (0, n.jsx)(eE.E, {
                              variant: "body-xs/medium",
                              color: "text-default",
                              className: eh.Hj,
                              children: (0, ej.Rb)(i),
                          })
                        : (0, n.jsx)("img", { alt: i.name, src: c, className: eh.Sl }),
            }),
            r
                ? (0, n.jsx)("div", {
                      className: eh.NE,
                      children: (0, n.jsx)(eI.LockIcon, {
                          size: "custom",
                          color: "currentColor",
                          width: 10,
                          height: 10,
                          className: eh.hz,
                      }),
                  })
                : null,
        ],
    });
};
var ey = i(403581),
    ex = i(329921),
    eA = i(49999),
    ep = i(792996),
    eN = i(997758),
    eC = i(352412);
function eS(e) {
    let { onClick: t, listItemId: i, showDiscoveryDot: s, onDismissDiscovery: r } = e,
        a = ep.intl.string(eN.default["3D0GLv"]),
        c = (0, ei.rm)(i);
    return (0, n.jsxs)(l.Fragment, {
        children: [
            (0, n.jsx)(en.m, {
                ariaHidden: !0,
                position: "right",
                text: a,
                children: (0, n.jsxs)("div", {
                    className: eC.HE,
                    children: [
                        (0, n.jsx)(el.D, {
                            ...c,
                            "aria-label": s ? `${a}, ${ep.intl.string(ep.t.y2b7CA)}` : a,
                            className: o()(eC.Vs, eC._V),
                            onClick: function () {
                                (s && r(eA.i.TAKE_ACTION), t());
                            },
                            children: (0, n.jsx)(ey.NitroWheelIcon, {
                                size: "custom",
                                width: 20,
                                height: 20,
                                color: "currentColor",
                                className: eC.Yl,
                            }),
                        }),
                        s ? (0, n.jsx)(ex.N, { className: eC.aW, size: "md", cutout: "base-lower" }) : null,
                    ],
                }),
            }),
            (0, n.jsx)("hr", { className: eC.me }),
        ],
    });
}
var eO = i(652215),
    eb = i(732139),
    ev = i(698279);
let eP = "expression-guild-",
    { itemIdForIndex: eL } = (0, ed.J)(eP),
    e_ = `${eP}view-emoji-packs`,
    eR = [0, 16, -12, 16];
function ek(e) {
    switch (e.type) {
        case eb.s.GUILD:
            return e.guild.name;
        case eb.s.PACK:
            return e.pack.name;
        case eb.s.UNICODE:
            return (0, C.Nu)(e.id);
        default:
            return e.name;
    }
}
function eD(e) {
    let {
            activeIndex: t,
            categoryIndex: i,
            analyticsContext: s,
            categories: r,
            category: a,
            handleCategorySelect: c,
            isWindowFocused: u,
            useReducedMotion: d,
        } = e,
        m = l.useRef(null),
        { isHoveringOrFocusing: g } = (0, ec.A)(m),
        E = (0, ei.rm)(eL(i)),
        I = t === i,
        j = !d && u,
        h = a.type === eb.s.GUILD ? a.guild : null,
        f = a.type === eb.s.PACK ? a.pack : null,
        y = a.type === eb.s.GUILD || a.type === eb.s.PACK ? null : a.id,
        x = r[i + 1],
        A = r[i - 1],
        p = null != f && null != A && A.type !== eb.s.PACK,
        N = null != f && x?.type !== eb.s.PACK,
        C = null != x && null != h && x.type !== eb.s.GUILD;
    return (0, n.jsxs)(l.Fragment, {
        children: [
            p ? (0, n.jsx)("hr", { className: eC.me }) : null,
            (0, n.jsx)(en.m, {
                text: ek(a),
                position: "right",
                ariaHidden: !0,
                children: (0, n.jsx)("div", {
                    children: (0, n.jsxs)(el.D, {
                        innerRef: m,
                        ...E,
                        "aria-label": ek(a),
                        className: o()(eC.Vs, { [eC._V]: null != y, [eC.z]: null != y && I }),
                        onClick: () => {
                            (null != h &&
                                Y.default.track(eO.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                                    location: s?.location,
                                    tab: ev.kx.EMOJI,
                                    guild_id: h.id,
                                }),
                                c(i));
                        },
                        children: [
                            (0, n.jsx)("div", {
                                className: eC.G3,
                                children: (0, n.jsx)(em.A, { selected: I, hovered: g }),
                            }),
                            null != h
                                ? (0, n.jsx)(ef, {
                                      guild: h,
                                      isSelected: I,
                                      shouldAnimate: j,
                                      isLocked: a.type === eb.s.GUILD && a.isNitroLocked,
                                  })
                                : null,
                            null != f
                                ? (0, n.jsx)(er.A, {
                                      alt: "",
                                      animated: !d,
                                      shouldAnimate: j,
                                      className: eC.ty,
                                      emojiId: f.representativeEmojiId,
                                  })
                                : null,
                            null != y
                                ? (0, n.jsx)(eu.A, {
                                      categoryId: y,
                                      className: eC.Yl,
                                      height: 20,
                                      width: 20,
                                      size: "custom",
                                  })
                                : null,
                        ],
                    }),
                }),
            }),
            C || N ? (0, n.jsx)("hr", { className: eC.me }) : null,
        ],
    });
}
let eM = (e) => {
    let {
            className: t,
            emojiListRef: i,
            sectionDescriptors: s,
            intention: r,
            channel: a,
            fallbackGuildId: c,
            pinnedPacks: u,
            showOnlyUnicode: m = !1,
            onViewEmojiPacks: g,
            showEmojiPacksDiscovery: E,
            onDismissEmojiPacksDiscovery: I,
        } = e,
        h = K.Om.useStore((e) => e.activeCategoryIndex),
        f = (0, L.cr)({ sectionDescriptors: s, emojiListRef: i }),
        y = (0, j.p)(),
        x = (0, C.ss)(r, a, { guildId: a?.guild_id ?? c }),
        A = l.useMemo(() => (0, v.t)(m ? (0, C.CQ)() : x, u), [x, u, m]),
        p = l.useRef(null),
        [N, S] = l.useState(!1),
        [O, b] = l.useState(!0),
        P = (0, d.bG)([eg.A], () => eg.A.isFocused()),
        _ = (0, d.bG)([ea.Ay], () => ea.Ay.useReducedMotion, []),
        R = l.useMemo(
            () =>
                et().memoize(
                    (e, t) => {
                        let i = A[t];
                        if (null != i)
                            return (0, n.jsx)(
                                eD,
                                {
                                    activeIndex: h,
                                    analyticsContext: y,
                                    categories: A,
                                    category: i,
                                    categoryIndex: t,
                                    handleCategorySelect: f,
                                    isWindowFocused: P,
                                    useReducedMotion: _,
                                },
                                t,
                            );
                    },
                    (e, t) => t,
                ),
            [h, y, A, f, P, _],
        ),
        k = 77 * (null != g),
        D = l.useMemo(() => {
            if (null != g)
                return function () {
                    return (0, n.jsx)(
                        eS,
                        { listItemId: e_, onClick: g, showDiscoveryDot: E, onDismissDiscovery: I },
                        "view-emoji-packs",
                    );
                };
        }, [g, E, I]),
        M = l.useCallback(
            (e, t) => {
                let i = A[t],
                    n = A[t - 1],
                    l = A[t + 1];
                return i.type === eb.s.PACK
                    ? 52 + (Number(null != n && n.type !== eb.s.PACK) + Number(l?.type !== eb.s.PACK)) * 25
                    : i.type === eb.s.GUILD && null != l && l.type !== eb.s.GUILD
                      ? 77
                      : 52;
            },
            [A],
        ),
        {
            nonUnicodeCategoryCount: w,
            firstUnicodeCategoryOffsetTop: T,
            rowCountBySection: U,
        } = l.useMemo(() => {
            let e = 0,
                t = 0,
                i = 0,
                n = 0;
            A.forEach((l) => {
                l.type === eb.s.GUILD || l.type === eb.s.PACK
                    ? ((t += 1), (i += 1))
                    : l.type === eb.s.UNICODE
                      ? (n += 1)
                      : ((e += 1), (t += 1));
            });
            let l = A.some((e) => e.type === eb.s.PACK) ? (A[0]?.type === eb.s.PACK ? 1 : 2) : 0,
                s = k + 52 * t + 25 + 25 * l;
            return { nonUnicodeCategoryCount: t, firstUnicodeCategoryOffsetTop: s, rowCountBySection: [e, i, n] };
        }, [A, k]),
        [F, G] = l.useState(!0),
        J = l.useCallback(() => p.current?.getSectionDescriptors()[2]?.offset.top ?? T, [T]),
        H = l.useCallback(
            (e) => {
                let t = p.current?.getListDimensions();
                if (null == t) return;
                let i = e + t.height;
                (S(e > 0), b(i < t.totalHeight - 1), G(J() > i - 40));
            },
            [J],
        );
    l.useEffect(() => {
        let e = p.current?.getScrollerNode();
        if (null == e) return;
        let t = () => H(e.scrollTop),
            i = new ResizeObserver(t);
        return (i.observe(e), t(), () => i.disconnect());
    }, [A.length, H]);
    let V = w >= 7 && F,
        z = l.useCallback(
            (e) => {
                (e(w), p.current?.scrollTo(J()));
            },
            [J, w],
        ),
        B = l.useCallback(
            (e, t) => {
                let i = A[e];
                if (null == i) return 0;
                if (!t) return 24;
                let n = A[e + 1];
                return 20 + 40 * !!V - 25 * (i.type === eb.s.GUILD && null != n && n.type !== eb.s.GUILD);
            },
            [A, V],
        ),
        W = l.useMemo(
            () =>
                function (e, t) {
                    return (0, n.jsx)(l.Fragment, { children: t }, e);
                },
            [],
        );
    return (0, n.jsx)(ed.A, {
        categoryListRef: p,
        expressionsListRef: i,
        className: o()(t, eC.H$, { [eC.GO]: N, [eC.BN]: O, [eC.z9]: V }),
        store: K.Om,
        categories: A,
        listPadding: eR,
        onScroll: H,
        renderCategoryListItem: R,
        renderSection: W,
        rowCount: A.length,
        categoryHeight: M,
        getScrollOffsetForIndex: B,
        rowCountBySection: U,
        navId: "emoji-picker-categories",
        itemIdPrefix: eP,
        renderListHeader: D,
        listHeaderHeight: k,
        children: (e) =>
            V
                ? (0, n.jsx)("div", {
                      className: eC.a$,
                      children: (0, n.jsx)(es.K, {
                          icon: eo.ReactionIcon,
                          variant: "secondary",
                          size: "md",
                          "aria-label": ep.intl.string(ep.t.dT0ctw),
                          onClick: () => z(e),
                      }),
                  })
                : null,
    });
};
var ew = i(672594),
    eT = i(780042),
    eU = i(802455),
    eF = i(982626),
    eG = i(307731),
    eK = i(876468);
let eJ = function (e) {
    let {
        channel: t,
        pickerIntention: i,
        emojiListRef: l,
        onKeyDown: s,
        searchBarRef: o,
        isBurstReaction: r,
        onBurstReactionToggle: a,
        burstToggleRef: c,
        showAddEmojiButton: u = !0,
        showOptionsButton: d = !0,
        showSortOptions: m,
        closePopout: g,
    } = e;
    return (0, n.jsxs)("div", {
        className: eK.wx,
        children: [
            (0, n.jsx)(ew.A, {
                emojiListRef: l,
                gridNavigatorId: eb.lq,
                onKeyDown: s,
                ref: o,
                autoFocus: !0,
                defaultSearchPlaceholder: (0, C.wT)(i, r),
            }),
            i === eG.EmojiIntention.REACTION ? (0, n.jsx)(eT.A, { checked: r, onClick: a, buttonRef: c }) : null,
            d ? (0, n.jsx)(eF.A, { showSortOptions: m }) : null,
            i !== eG.EmojiIntention.NO_CUSTOM_EMOJI && u ? (0, n.jsx)(eU.A, { channel: t, closePopout: g }) : null,
        ],
    });
};
var eH = i(462887),
    eV = i(956396),
    ez = i(413599),
    eB = i(71393),
    eW = i(486020),
    eZ = i(690521),
    eX = i(27232),
    e$ = i(825860),
    eQ = i(175841),
    eY = i(259672);
function eq(e) {
    let { emojiSubCategory: t } = e,
        i = t === eb.tm.TOP_GUILD_EMOJI;
    return (0, n.jsxs)("div", {
        className: o()(eY.qS, i ? eY.S7 : eY.lD),
        children: [
            i
                ? (0, n.jsx)(e$.FireIcon, { size: "custom", color: "currentColor", className: eY.rF })
                : (0, n.jsx)(eQ.SparklesIcon, { size: "custom", color: "currentColor", className: eY.rF }),
            (0, n.jsx)(eE.E, {
                variant: "body-sm/semibold",
                color: "text-overlay-light",
                children: i ? ep.intl.string(ep.t.TR2B4T) : ep.intl.string(ep.t["1aZ4V6"]),
            }),
        ],
    });
}
let e0 = function (e) {
    let {
        className: t,
        graphicPrimary: i,
        graphicSecondary: l,
        titlePrimary: s,
        titleSecondary: r,
        isFavorite: a = !1,
        emojiSubCategory: c = eb.tm.NONE,
    } = e;
    return (0, n.jsxs)("div", {
        className: o()(eY.qV, t),
        children: [
            (0, n.jsx)("div", { className: eY.FZ, "aria-hidden": !0, children: i }),
            (0, n.jsxs)("div", {
                className: eY.tC,
                children: [
                    (0, n.jsx)(eE.E, {
                        className: eY.jn,
                        variant: "body-md/medium",
                        color: "text-default",
                        children: s,
                    }),
                    null != r &&
                        (0, n.jsx)(eE.E, {
                            className: eY.Fm,
                            variant: "body-xs/medium",
                            color: "text-muted",
                            children: r,
                        }),
                ],
            }),
            a
                ? (0, n.jsx)("div", {
                      className: eY.Gy,
                      children: (0, n.jsx)(eX.StarIcon, {
                          size: "custom",
                          color: "currentColor",
                          "aria-label": ep.intl.formatToPlainString(ep.t["+fdUkf"], { names: s }),
                          width: 20,
                          height: 20,
                      }),
                  })
                : null,
            c === eb.tm.NONE
                ? null != l && (0, n.jsx)("div", { className: eY.vK, "aria-hidden": !0, children: l })
                : (0, n.jsx)(eq, { emojiSubCategory: c }, c),
        ],
    });
};
var e1 = i(658231);
function e2(e) {
    return null != e && "animated" in e;
}
let e4 = l.memo(function (e) {
    let t,
        { className: s, emojiGrid: o, guildId: r, pickerIntention: a, channel: c } = e,
        u = K.Om.useStore((e) => e.inspectedExpressionPosition),
        m = l.useMemo(() => {
            let { rowIndex: e, columnIndex: t } = u;
            return o[e]?.[t];
        }, [o, u]);
    switch (m?.type) {
        case L.bm.EMOJI:
            t = m?.emoji;
            break;
        case L.bm.EXPAND_OR_COLLAPSE_EMOJIS:
            t = { type: "EXPAND_OR_COLLAPSE_EMOJI", guildId: m?.guildId, allNamesString: m?.name };
            break;
        default:
            t = null;
    }
    let g = (0, d.bG)([eB.A], () => (null !== t && t.type === D.i.GUILD ? eB.A.getGuild(t.guildId) : null), [t]),
        E = (0, d.bG)([eV.A], () => (null !== t && t.type === D.i.PACK ? eV.A.getPack(t.packId) : null), [t]),
        I = (0, d.bG)([eg.A], () => eg.A.isFocused()),
        j = (0, d.bG)([ea.Ay], () => ea.Ay.useReducedMotion, []),
        h = X.Sf.useSetting(),
        f = (0, C.O7)(r, e2(t) ? t : null),
        y = (0, d.bG)([k.Ay], () => k.Ay.expandedSectionsByGuildIds),
        { newlyAddedEmojis: x } = (0, O.A)(r, a),
        A = m?.type === L.bm.EMOJI ? m.subCategory : eb.tm.NONE;
    if (
        (l.useEffect(() => {
            let e = Date.now();
            return () => {
                Date.now() - e >= 250 &&
                    e2(t) &&
                    A !== eb.tm.NONE &&
                    (A === eb.tm.NEWLY_ADDED_EMOJI &&
                        null !== t &&
                        t.type === D.i.GUILD &&
                        (0, G.mz)(t.guildId, x[0].id),
                    null != u.source &&
                        (0, C.yB)({
                            emoji: t,
                            subCategory: A,
                            position: m.columnIndex + 1,
                            newlyAddedHighlight: A === eb.tm.NEWLY_ADDED_EMOJI && F.A.isNewerThanLastSeen(r, t.id),
                        }));
            };
        }),
        null == t || null == u.source)
    )
        return null;
    let p = (function (e, t) {
            let { allowAnimatedEmoji: l, sectionsExpandedFromThreeRows: s, theme: o } = t;
            if (e2(e)) {
                let t = null != e.id ? eW.Ay.getEmojiURL({ id: e.id, animated: l && e.animated, size: 40 }) : e.url;
                return "" === t
                    ? (0, n.jsx)(eE.E, {
                          variant: "body-md/normal",
                          className: e1.J_,
                          children: "surrogates" in e ? e.surrogates : null,
                      })
                    : (0, n.jsx)("img", { alt: (0, eZ.N)(e) ?? "", src: t, className: e1.Zg });
            }
            if ("EXPAND_OR_COLLAPSE_EMOJI" !== e.type) return null;
            {
                let t = i(619508),
                    l = i(404828),
                    r = i(600003),
                    a = i(318121);
                return s.has(e.guildId)
                    ? (0, n.jsx)("img", { className: e1.Kk, src: (0, eH.M)(o) ? r : a, alt: "" })
                    : (0, n.jsx)("img", { className: e1.Kk, src: (0, eH.M)(o) ? t : l, alt: "" });
            }
        })(t, { allowAnimatedEmoji: h, sectionsExpandedFromThreeRows: y, theme: ez.A.theme }),
        N = null != g ? (0, n.jsx)(ef, { guild: g, size: 32, shouldAnimate: !j && I }) : null,
        S =
            "EXPAND_OR_COLLAPSE_EMOJI" === t.type
                ? ep.intl.string(y.has(t.guildId) ? ep.t["/K2RDH"] : ep.t.NZI2Zk)
                : (0, eZ.N)(t),
        b = (function (e) {
            let { inspectedEmoji: t, guild: i, pack: l } = e,
                s = e2(t);
            return null != i && s
                ? ep.intl.format(ep.t.KFW2aY, { guildName: i.name })
                : null != l && s
                  ? ep.intl.format(eN.default.VEfeux, {
                        packName: (0, n.jsxs)(n.Fragment, {
                            children: [
                                (0, n.jsx)(ey.NitroWheelIcon, {
                                    size: "custom",
                                    width: 10,
                                    height: 10,
                                    color: "currentColor",
                                    className: e1.C5,
                                    "aria-label": ep.intl.string(eN.default.leUgZw),
                                }),
                                " ",
                                l.name,
                            ],
                        }),
                    })
                  : null;
        })({ inspectedEmoji: t, channel: c, guildId: r, intention: a, guild: g, pack: E });
    return (0, n.jsx)(e0, {
        className: s,
        graphicPrimary: p,
        graphicSecondary: N,
        titlePrimary: S,
        titleSecondary: b,
        isFavorite: f,
        emojiSubCategory: A,
    });
});
var e5 = i(607399),
    e8 = i(393001),
    e6 = i(123292),
    e7 = i(646514),
    e3 = i(765178),
    e9 = i(331322),
    te = i(537652),
    tt = i(962125),
    ti = i(856459),
    tn = i(240864),
    tl = i(526292),
    ts = i(89366),
    to = i(739053),
    tr = i(82498),
    ta = i(202639),
    tc = i(414872),
    tu = i(521440),
    td = i(448645),
    tm = i(240248),
    tg = i(847374),
    tE = i(650583),
    tI = i(628095);
let tj = l.memo(function (e) {
    let {
        children: t,
        collapsedPreview: i,
        trailing: l,
        className: s,
        icon: r,
        isCollapsed: a,
        onClick: c,
        "aria-label": u,
    } = e;
    return (0, n.jsxs)("div", {
        className: o()(tI.iE, s),
        children: [
            (0, n.jsxs)(el.D, {
                onClick: c,
                onKeyDown: (e) => {
                    e.key !== tE.dh.ESCAPE && e.stopPropagation();
                },
                className: o()(tI.wx, { [tI.bG]: null != a }),
                "aria-expanded": null != a ? !a : void 0,
                "aria-label": u,
                children: [
                    null != r && (0, n.jsx)("div", { "aria-hidden": !0, className: tI.nr, children: r }),
                    (0, n.jsx)(eE.E, {
                        tag: "span",
                        variant: "body-sm/semibold",
                        color: "none",
                        lineClamp: 1,
                        className: tI.Gp,
                        children: t,
                    }),
                    null != a
                        ? (0, n.jsx)(tg.ChevronSmallDownIcon, {
                              size: "custom",
                              color: "currentColor",
                              className: o()(tI.Cj, { [tI.Tu]: a }),
                              height: 16,
                              width: 16,
                          })
                        : null,
                    !0 === a ? i : null,
                ],
            }),
            l,
        ],
    });
});
var th = i(259594);
function tf(e) {
    let { items: t, totalCount: i, framed: l, className: s } = e,
        r = t.slice(0, 3);
    return 0 === r.length
        ? null
        : (0, n.jsxs)("div", {
              className: o()(th.t$, { [th.g$]: l }, s),
              "aria-hidden": !0,
              children: [
                  r.map((e, t) =>
                      (0, n.jsx)(
                          "div",
                          { className: o()(th.AS, { [th.ly]: l, [th.FR]: t === r.length - 1 }), children: e },
                          t,
                      ),
                  ),
                  (0, n.jsx)(eE.E, {
                      variant: "body-xs/semibold",
                      color: "none",
                      className: th.ju,
                      children: i.toLocaleString(),
                  }),
              ],
          });
}
function ty(e) {
    let { emojis: t, totalCount: i } = e,
        l = t.flatMap((e) => {
            let t =
                null != e.id ? eW.Ay.getEmojiURL({ id: e.id, animated: !1, size: 48 }) : "" !== e.url ? e.url : void 0;
            return null == t ? [] : [(0, n.jsx)("img", { src: t, alt: "" }, e.id ?? e.uniqueName ?? e.name)];
        });
    return (0, n.jsx)(tf, { items: l, totalCount: i, framed: !0 });
}
var tx = i(559106),
    tA = i(304072),
    tp = i(736653),
    tN = i(189551),
    tC = i(594061),
    tS = i(771104),
    tO = i(612324),
    tb = i(442433),
    tv = i(379350),
    tP = i(7584),
    tL = i(147421),
    t_ = i(723702),
    tR = i(126600),
    tk = i(840508);
let tD = "EXPRESSION_PICKER_FAVORITE_EMOJI";
var tM = i(310774);
function tw(e) {
    let {
            emoji: t,
            isFavorite: i,
            isLargeSize: l,
            isMediumSize: s,
            isInspected: r,
            isDisabled: a,
            showPulse: c,
            isReorderable: u = !1,
            isDragging: m = !1,
            isDropTarget: g = !1,
            columnIndex: E,
            rowIndex: I,
            size: j,
            surrogateCodePoint: h,
            allowAnimatedEmoji: f,
            inNitroLockedSection: y,
            ref: x,
            ...A
        } = e,
        p = (0, d.bG)([eB.A], () => (t.type === D.i.GUILD ? eB.A.getGuild(t.guildId) : void 0), [t]),
        N = (0, eZ.N)(t);
    p?.name != null && (N = ep.intl.formatToPlainString(ep.t["nXv4/B"], { names: N, guildName: p.name }));
    let C = i ? ep.intl.formatToPlainString(ep.t["9FI9Z0"], { names: N }) : N;
    return (0, n.jsx)(tx.vN, {
        children: (0, n.jsx)("button", {
            ...A,
            className: o()(tM._X, { [tM.lG]: l, [tM.Lh]: s, [tM.Bx]: r, [tM.XC]: m, [tM.AC]: g, [tM.TV]: c }),
            "data-dnd-name": u ? N : void 0,
            "data-type": H.g.EMOJI,
            "data-id": t.id,
            "data-name": t.name,
            "data-surrogates": "surrogates" in t ? t.surrogates : null,
            "data-animated": t.animated ? "true" : null,
            ref: x,
            children: (0, n.jsx)(tv.A, {
                "aria-label": C,
                columnIndex: E,
                rowIndex: I,
                emoji: t,
                size: j,
                surrogateCodePoint: h,
                allowAnimatedEmoji: f,
                isLocked: a && !y,
            }),
        }),
    });
}
function tT(e) {
    let { ref: t, ...i } = e,
        {
            isDragging: s,
            isDropTarget: o,
            connect: r,
        } = (function (e) {
            let t = (0, E.oF)(e),
                [{ isDragging: i }, n] = (0, tR.i)(
                    () => ({
                        type: tD,
                        item: () => ({ emoji: e, favoriteKey: t }),
                        isDragging: (e) => e.getItem()?.favoriteKey === t,
                        collect: (e) => ({ isDragging: e.isDragging() }),
                    }),
                    [e, t],
                ),
                [{ isDropTarget: s }, o] = (0, tk.H)(
                    () => ({
                        accept: tD,
                        canDrop: (e) => e.favoriteKey !== t,
                        drop: (t) => {
                            (0, E.Sx)(t.emoji, e);
                        },
                        collect: (e) => ({ isDropTarget: e.isOver() && e.canDrop() }),
                    }),
                    [e, t],
                );
            return { isDragging: i, isDropTarget: s, connect: l.useCallback((e) => n(o(e)), [n, o]) };
        })(i.emoji),
        a = (0, tO.A)(r, t ?? null);
    return (0, n.jsx)(tw, { ...i, ref: a, isReorderable: !0, isDragging: s, isDropTarget: o });
}
function tU(e) {
    let {
            descriptor: t,
            emojiItemKey: s,
            isInspected: o,
            rowIndex: r,
            channelGuildId: a,
            onInspect: c,
            onSelect: u,
            isScrolling: m,
            isUsingKeyboardNavigation: g,
            showEmojiFavoriteTooltip: E,
            surrogateCodePoint: I,
            getEmojiItemProps: j,
            isMediumSize: h,
            isLargeSize: f,
            pulseItemKey: y,
            allowAnimatedEmoji: x,
            setPulseItemKey: A,
            messageId: p,
            isBurstReaction: N,
            rowPosition: C,
            inNitroLockedSection: S,
            canReorderFavorites: O,
        } = e,
        [b, v] = l.useState(""),
        P = (0, d.bG)([ea.Ay], () => ea.Ay.useReducedMotion),
        L = (0, d.bG)([k.Ay], () => k.Ay.getDisambiguatedEmojiContext(a), [a]),
        _ = l.useRef(null),
        { emoji: R, size: M, isDisabled: w, columnIndex: T, category: U } = t,
        F = O && U === eb.s.FAVORITES && !w;
    function G() {
        m.current || g.current || c(t);
    }
    let { ref: K, tabIndex: J, onFocus: H, ...V } = j(T, r) ?? {},
        z =
            b !== `${T}:${r}`
                ? (0, n.jsx)(F ? tT : tw, {
                      ref: K,
                      emoji: R,
                      isFavorite: L.isFavoriteEmojiWithoutFetchingLatest(R),
                      isLargeSize: f,
                      isMediumSize: h,
                      isInspected: o,
                      isDisabled: w,
                      showPulse: y === s,
                      allowAnimatedEmoji: x,
                      onFocus: H ?? G,
                      onMouseMove: G,
                      onClick: (e) => {
                          if (
                              null != _.current &&
                              null != C &&
                              null != p &&
                              !e.shiftKey &&
                              null != R.name &&
                              N &&
                              !P &&
                              x
                          ) {
                              let e = null == R.id ? tP.Ay.convertNameToSurrogate(R.name) : R.name,
                                  t = _.current.getBoundingClientRect();
                              ((t.x = C.x + (T + 1) * M), v(`${T}:${r}`), (0, tL.h)(p, e, R.id, t));
                          }
                          !(function (e) {
                              if ((e.stopPropagation(), m.current || g.current)) return;
                              let i = e.altKey;
                              (i &&
                                  !k.Ay.getDisambiguatedEmojiContext().isFavoriteEmojiWithoutFetchingLatest(R) &&
                                  A(s),
                                  (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP),
                                  u(t, { isFinalSelection: !e.shiftKey, toggleFavorite: i }));
                          })(e);
                      },
                      onContextMenu: function (e) {
                          (0, tb.L3)(e, async () => {
                              let { default: e } = await Promise.all([i.e(496715), i.e(904774), i.e(446132)]).then(
                                  i.bind(i, 233503),
                              );
                              return (t) => (0, n.jsx)(e, { ...t, showFavoriteOnly: R.type === D.i.PACK });
                          });
                      },
                      tabIndex: J,
                      columnIndex: T,
                      rowIndex: r,
                      size: M,
                      surrogateCodePoint: I,
                      inNitroLockedSection: S,
                  })
                : null;
    return (0, l.createElement)(
        "li",
        { ...V, key: s, ref: _ },
        E
            ? (0, n.jsx)(en.m, {
                  text: ep.intl.formatToPlainString(ep.t.glqNsf, { key: (0, t_.cX)() ? "Opt" : "Alt" }),
                  position: "top",
                  delay: 200,
                  children: z,
              })
            : z,
    );
}
let tF = (e) => {
    let {
            emojiDescriptors: t,
            emojiSize: s,
            onSelect: r,
            onInspect: a,
            surrogateCodePoint: c,
            getEmojiItemProps: u,
            getEmojiRowProps: d,
            isScrolling: m,
            isUsingKeyboardNavigation: g,
            rowIndex: E,
            allowAnimatedEmoji: I,
            showEmojiFavoriteTooltip: j,
            channelGuildId: h,
            category: f,
            messageId: y,
            isBurstReaction: x,
            inNitroLockedSection: A,
            canReorderFavorites: p,
            handleScrollUpOnSectionCollapse: N,
        } = e,
        C = i(619508),
        S = i(404828),
        O = i(600003),
        b = i(318121),
        v = i(443336),
        P = i(258901),
        _ = i(135974),
        R = i(8013),
        k = (0, tp.Ay)(),
        M = K.Om.getState(),
        [w, T] = l.useState(M.inspectedExpressionPosition),
        [U, G] = (0, tA.A)(null, 300),
        J = l.useRef(null);
    (l.useEffect(
        () =>
            K.Om.subscribe(
                (e) => e.inspectedExpressionPosition,
                (e) => T(e),
            ),
        [],
    ),
        l.useEffect(() => {
            tC.bW.loadIfNecessary();
        }, []));
    let H = s === eb.as.LARGE,
        V = s === eb.as.MEDIUM;
    function z(e, t) {
        return null != w.source && w.rowIndex === e && w.columnIndex === t;
    }
    function B(e) {
        let t = `${e.rowIndex}c${e.columnIndex}`;
        switch (e.type) {
            case L.bm.EXPAND_OR_COLLAPSE_EMOJIS: {
                let { visibleRowIndex: i, columnIndex: s } = e,
                    c = z(i, s),
                    d = e.sectionCollapsedToThreeRows
                        ? c
                            ? (0, eH.M)(k)
                                ? P
                                : R
                            : (0, eH.M)(k)
                              ? C
                              : S
                        : c
                          ? (0, eH.M)(k)
                              ? v
                              : _
                          : (0, eH.M)(k)
                            ? O
                            : b,
                    I = ep.intl.string(e.sectionCollapsedToThreeRows ? ep.t.NZI2Zk : ep.t["/K2RDH"]);
                return (function () {
                    let {
                            onMouseEnter: i,
                            onMouseLeave: s,
                            handleSelect: r,
                            icon: c,
                            ariaLabel: d,
                            shouldShowRoundHighlight: I,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { visibleRowIndex: j, columnIndex: h } = e,
                        { ref: f, tabIndex: y, onFocus: x, ...A } = u(h, E) ?? {},
                        p = z(j, h);
                    function N() {
                        m.current || g.current || a(e);
                    }
                    return (0, l.createElement)(
                        "li",
                        { ...A, key: t },
                        (0, n.jsx)(tx.vN, {
                            children: (0, n.jsx)("button", {
                                "aria-label": d,
                                ref: f,
                                className: o()(tM._X, { [tM.lG]: H, [tM.Lh]: V, [tM.Bx]: p && !I, [tM.TV]: U === t }),
                                onFocus: x ?? N,
                                onMouseOver: N,
                                onMouseEnter: i,
                                onMouseLeave: s,
                                onClick: r,
                                tabIndex: y,
                                children: c,
                            }),
                        }),
                    );
                })({
                    handleSelect: function (t) {
                        e.type !== L.bm.EXPAND_OR_COLLAPSE_EMOJIS ||
                            (t.stopPropagation(),
                            m.current ||
                                g.current ||
                                (r(e, { isFinalSelection: !0, toggleFavorite: !1 }),
                                (0, tN.G)(e.guildId),
                                e.sectionCollapsedToThreeRows || N(),
                                Y.default.track(eO.HAw.EMOJI_PICKER_THREE_ROW_COLLAPSE_TOGGLED, {
                                    collapsed: e.sectionCollapsedToThreeRows,
                                    guild_id: e.guildId,
                                })));
                    },
                    icon: (0, n.jsx)("img", { className: tM.Kk, src: d, alt: "" }),
                    ariaLabel: I,
                    shouldShowRoundHighlight: !0,
                });
            }
            case L.bm.EMOJI: {
                let { columnIndex: i, visibleRowIndex: l } = e,
                    s = z(l, i);
                return (0, n.jsx)(
                    tU,
                    {
                        rowIndex: E,
                        descriptor: e,
                        emojiItemKey: t,
                        isInspected: s,
                        isScrolling: m,
                        isUsingKeyboardNavigation: g,
                        surrogateCodePoint: c,
                        allowAnimatedEmoji: I,
                        onSelect: r,
                        onInspect: a,
                        channelGuildId: h,
                        getEmojiItemProps: u,
                        isMediumSize: V,
                        isLargeSize: H,
                        pulseItemKey: U,
                        setPulseItemKey: G,
                        showEmojiFavoriteTooltip: j,
                        messageId: y,
                        isBurstReaction: x,
                        rowPosition: J?.current?.getBoundingClientRect(),
                        inNitroLockedSection: A,
                        canReorderFavorites: p,
                    },
                    t,
                );
            }
        }
    }
    function W(e) {
        return (0, n.jsx)("ul", {
            ...d(E),
            className: o()(tM.ND, { [tM.HO]: H, [tM.X$]: V }),
            ref: J,
            children: e.map(B),
        });
    }
    if (f !== eb.s.TOP_GUILD_EMOJI) return W(t);
    let Z = t.filter(
            (e) =>
                e.subCategory === eb.tm.TOP_GUILD_EMOJI ||
                (e.subCategory === eb.tm.NEWLY_ADDED_EMOJI &&
                    e.emoji.type === D.i.GUILD &&
                    !F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id)),
        ),
        X = t.filter(
            (e) =>
                e.subCategory === eb.tm.NEWLY_ADDED_EMOJI &&
                e.emoji.type === D.i.GUILD &&
                F.A.isNewerThanLastSeen(e.emoji.guildId, e.emoji.id),
        );
    return 0 === X.length
        ? W(t)
        : (0, n.jsxs)("div", {
              className: tM.Ng,
              children: [
                  (0, n.jsx)("div", { className: o()(tM.V6, { [tM.$3]: 0 === Z.length }), children: W(Z) }),
                  (0, n.jsxs)("div", {
                      className: tM.bc,
                      children: [
                          (0, n.jsx)("div", {
                              className: o()(tM.eE, { [tM.eM]: 1 === X.length, [tM.Wk]: Z.length > 0 }),
                              children: W(X),
                          }),
                          (0, n.jsxs)("div", {
                              className: o()(tM.lD, { [tM.EI]: H, [tM.qU]: V, [tM.Wk]: Z.length > 0 }),
                              children: [
                                  (0, n.jsx)(tS.A, { foreground: tM.rI }),
                                  (0, n.jsx)(eE.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-overlay-light",
                                      children: ep.intl.string(ep.t.y2b7CA),
                                  }),
                              ],
                          }),
                      ],
                  }),
              ],
          });
};
var tG = i(627167),
    tK = i(682901),
    tJ = i(315584);
let tH = 0;
function tV() {
    0 !== tH && (window.cancelAnimationFrame(tH), (tH = 0));
}
let tz = ti.D + (0, tm.xI)(e7.A.space.PX_10),
    tB = tz + 8,
    tW = l.memo(function (e) {
        let t,
            i,
            {
                diversitySurrogate: s,
                emojiGrid: r,
                emojiListRef: a,
                emojiSize: c,
                onEmojiSelect: u,
                onRemovePack: m,
                onViewEmojiPacks: g,
                showEmojiPacksDiscovery: E,
                onDismissEmojiPacksDiscovery: I,
                setUpsellConfigs: h,
                sectionDescriptors: f,
                rowCountBySection: x,
                collapsedSections: p,
                setCollapsedSections: N,
                getEmojiItemProps: S,
                getEmojiRowProps: O,
                rowCount: b,
                isUsingKeyboardNavigation: v,
                channelGuildId: P,
                messageId: _,
                isBurstReaction: R,
                canReorderFavorites: k,
            } = e,
            D = (0, M.H)("emoji_picker_list"),
            w = (0, J.RQ)((e) => e.searchQuery),
            T = "" !== w,
            U = E && null != g,
            F = 0;
        U && (F = T ? tB : tz);
        let G = l.useCallback(
                (e) => {
                    (a.current?.scrollTo(0), I(e));
                },
                [a, I],
            ),
            z = l.useCallback(
                () =>
                    U && null != g
                        ? (0, n.jsx)(
                              "div",
                              {
                                  className: o()(tJ.cn, { [tJ.tY]: T }),
                                  onKeyDown: (e) => {
                                      e.key !== tE.dh.ESCAPE && e.stopPropagation();
                                  },
                                  children: (0, n.jsx)(ti.A, { onViewEmojiPacks: g, onDismiss: G }),
                              },
                              "discovery-banner",
                          )
                        : null,
                [U, T, g, G],
            ),
            W = l.useRef(!1),
            Z = K.Om.useStore((e) => e.activeCategoryIndex),
            $ = X.Sf.useSetting(),
            ee = (0, d.bG)([Q.default], () => Q.default.getCurrentUser()),
            ei = (0, q.ki)(ee),
            { location: en } = (0, j.p)(),
            { analyticsLocations: el } = (0, A.Ay)(),
            [es, eo] = l.useState(!1),
            {
                listPadding: er,
                renderRow: ea,
                renderSection: ec,
                renderSectionHeader: ed,
                renderSectionFooter: em,
                sectionHeaderHeight: eg,
                sectionFooterHeight: eI,
            } = (function (e) {
                let {
                        collapsedSections: t,
                        diversitySurrogate: i,
                        emojiGrid: s,
                        emojiSize: r,
                        onEmojiSelect: a,
                        onRemovePack: c,
                        searchQuery: u,
                        sectionDescriptors: m,
                        setCollapsedSections: g,
                        getEmojiItemProps: E,
                        getEmojiRowProps: I,
                        isScrolling: h,
                        isUsingKeyboardNavigation: f,
                        allowAnimatedEmoji: y,
                        channelGuildId: x,
                        messageId: A,
                        isBurstReaction: p,
                        canReorderFavorites: N,
                        emojiListRef: S,
                        hasListHeader: O,
                    } = e,
                    b = (0, j.p)(),
                    v = l.useMemo(() => ("" !== i ? e8.A.convert.toCodePoint(i) : ""), [i]),
                    P = l.useCallback(
                        (e) => {
                            let t = m[e],
                                i = m[e + 1];
                            return e >= m.length - 1 ? t.isNitroLocked : t.isNitroLocked && !i.isNitroLocked;
                        },
                        [m],
                    ),
                    _ = l.useCallback(
                        (e) => {
                            if (e >= m.length - 1) return !1;
                            let t = m[e],
                                i = m[e + 1];
                            return !t.isNitroLocked && i.isNitroLocked;
                        },
                        [m],
                    ),
                    R = l.useCallback(
                        function (e) {
                            let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                n = new Set(t),
                                l = t.has(e);
                            (l ? n.delete(e) : n.add(e),
                                null != i &&
                                    Y.default.track(eO.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                                        location: b.location,
                                        tab: ev.kx.EMOJI,
                                        collapsed: !l,
                                        guild_id: i.id,
                                    }),
                                g(n));
                        },
                        [b, t, g],
                    ),
                    k = l.useCallback((e) => {
                        let { columnIndex: t, visibleRowIndex: i } = e,
                            n = e.type === L.bm.EMOJI ? (0, eZ.N)(e.emoji) : e.name;
                        (tV(),
                            (tH = window.requestAnimationFrame(() => {
                                (K.Om.setInspectedExpressionPosition(t, i, H.t.MOUSE_EVENT),
                                    K.Om.setSearchPlaceholder(n),
                                    (tH = 0));
                            })));
                    }, []),
                    D = (0, d.bG)([B.HP], () => B.HP.hasHotspot(B._2.FAVORITE_EMOJI_TOOLTIP), []),
                    M = l.useMemo(
                        () =>
                            et().memoize((e, t) => {
                                let i = s[e],
                                    l = m[t.sectionIndex];
                                return (0, n.jsx)(
                                    tF,
                                    {
                                        emojiDescriptors: i,
                                        emojiSize: r,
                                        surrogateCodePoint: v,
                                        onInspect: k,
                                        onSelect: a,
                                        getEmojiItemProps: E,
                                        getEmojiRowProps: I,
                                        isScrolling: h,
                                        isUsingKeyboardNavigation: f,
                                        rowIndex: e,
                                        allowAnimatedEmoji: y,
                                        showEmojiFavoriteTooltip: D,
                                        channelGuildId: x,
                                        category: l.sectionId,
                                        messageId: A,
                                        isBurstReaction: p,
                                        inNitroLockedSection: l.isNitroLocked,
                                        canReorderFavorites: N,
                                        handleScrollUpOnSectionCollapse: function () {
                                            S.current?.scrollToSectionTop(t.sectionIndex, { animate: !0 });
                                        },
                                    },
                                    e,
                                );
                            }),
                        [s, m, r, v, k, a, E, I, h, f, y, D, x, A, p, N, S],
                    );
                l.useEffect(() => () => M.cache?.clear?.(), [M]);
                let w = l.useMemo(
                        () =>
                            et().memoize((e) => {
                                let i = m[e];
                                if (null == i) return;
                                let { guild: l, pack: s, categoryId: o, type: r, sectionId: a } = i;
                                if (r === eb.s.SEARCH_RESULTS) return;
                                let u = (function (e) {
                                        let { type: t, guild: i, categoryId: l } = e;
                                        return t === eb.s.PACK
                                            ? (0, n.jsx)(ey.NitroWheelIcon, {
                                                  size: "custom",
                                                  color: "currentColor",
                                                  height: 16,
                                                  width: 16,
                                              })
                                            : t === eb.s.GUILD
                                              ? null == i
                                                  ? null
                                                  : (0, n.jsx)(ef, {
                                                        guild: i,
                                                        size: 16,
                                                        shouldAnimate: !1,
                                                        className: tJ.I4,
                                                    })
                                              : null == l
                                                ? null
                                                : (0, n.jsx)(eu.A, {
                                                      categoryId: l,
                                                      height: 16,
                                                      width: 16,
                                                      size: "custom",
                                                  });
                                    })(i),
                                    d = s?.name ?? l?.name;
                                null != o && (d = (0, C.Nu)(o, l?.name));
                                let g = t.has(a),
                                    E =
                                        g && null != i.previewEmojis
                                            ? (0, n.jsx)(ty, { emojis: i.previewEmojis, totalCount: i.count })
                                            : null,
                                    I =
                                        r === eb.s.PACK
                                            ? (0, n.jsx)(e6.Q, {
                                                  text: ep.intl.string(eN.default["2zxYCx"]),
                                                  textVariant: "body-sm/medium",
                                                  variant: "secondary",
                                                  "aria-label": `${ep.intl.string(eN.default["2zxYCx"])} ${s.name}`,
                                                  onKeyDown: (e) => {
                                                      e.key !== tE.dh.ESCAPE && e.stopPropagation();
                                                  },
                                                  onClick: () => c(s.id),
                                              })
                                            : void 0;
                                return (0, n.jsx)(
                                    tj,
                                    {
                                        className: tJ.wx,
                                        icon: u,
                                        isCollapsed: g,
                                        collapsedPreview: E,
                                        onClick: () => R(a, l),
                                        trailing: I,
                                        children: d,
                                    },
                                    a,
                                );
                            }),
                        [m, t, R, c],
                    ),
                    T = (0, tl.k0)(),
                    U = l.useCallback(
                        (e, i) => {
                            let l = m[e],
                                s = _(e),
                                r = P(e),
                                a = l.type === eb.s.PACK && 0 === l.count;
                            return (0, n.jsx)(
                                "div",
                                {
                                    role: "rowgroup",
                                    className: o()(tJ.Wy, {
                                        [tJ.YD]: e === m.length - 1,
                                        [tJ.jl]: t.has(l.sectionId) || a,
                                        [tJ.cW]: l.isNitroLocked,
                                        [tJ.T5]: s || r,
                                    }),
                                    children: i,
                                },
                                e,
                            );
                        },
                        [t, m, _, P],
                    ),
                    F = l.useCallback(
                        (e) =>
                            _(e)
                                ? T
                                    ? (0, n.jsx)(tc.a, {})
                                    : (0, n.jsx)(tc.A, {})
                                : P(e)
                                  ? (0, n.jsx)("div", { className: tJ.pQ })
                                  : null,
                        [_, P, T],
                    ),
                    G = l.useCallback((e) => (_(e) ? 41 : 33 * !!P(e)), [_, P]);
                return {
                    listPadding: l.useMemo(() => ["" === u || O ? 0 : 8, 0, 72, 0], [u, O]),
                    renderRow: M,
                    renderSection: U,
                    renderSectionHeader: w,
                    renderSectionFooter: F,
                    sectionHeaderHeight: l.useCallback((e) => 40 * (m[e].type !== eb.s.SEARCH_RESULTS), [m]),
                    sectionFooterHeight: G,
                };
            })({
                collapsedSections: p,
                diversitySurrogate: s,
                emojiGrid: r,
                emojiSize: c,
                onEmojiSelect: u,
                onRemovePack: m,
                searchQuery: w,
                sectionDescriptors: f,
                setCollapsedSections: N,
                getEmojiItemProps: S,
                getEmojiRowProps: O,
                isScrolling: W,
                isUsingKeyboardNavigation: v,
                allowAnimatedEmoji: $,
                channelGuildId: P,
                messageId: _,
                isBurstReaction: R,
                canReorderFavorites: k,
                emojiListRef: a,
                hasListHeader: U,
            }),
            ej = (0, V.Fk)({
                activeCategoryIndex: Z,
                isScrolling: W,
                listRef: a,
                onActiveCategoryIndexChange: function (e) {
                    "" === w && K.Om.setActiveCategoryIndex(e);
                },
                scrollOffset: +!!D,
                searchQuery: w,
                disableForSearch: !1,
            });
        (0, V.FV)({ searchQuery: w, activeCategoryIndex: Z, listRef: a });
        let eh = l.useCallback(
                (e) => {
                    (ej(e),
                        tZ({
                            emojiListRef: a,
                            sectionDescriptors: f,
                            scrollTop: e,
                            searchQuery: w,
                            setShowUpsell: eo,
                        }));
                },
                [ej, a, f, w, eo],
            ),
            ex = f.length > 0;
        (l.useEffect(() => {
            es &&
                (Y.default.track(eO.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: tK.e.EMOJI_PICKER_FLOATING_UPSELL,
                    location: en,
                    location_stack: el,
                }),
                (0, to.sq)(eO.U7l.PREMIUM_UPSELL_VIEWED, el, () => (0, tr.uq)(tK.e.EMOJI_PICKER_FLOATING_UPSELL)));
        }, [en, el, es]),
            l.useEffect(() => {
                "" !== w && eo(!1);
            }, [w]));
        let eA = l.useRef(null);
        l.useEffect(
            () => (
                clearTimeout(eA.current),
                (eA.current = setTimeout(() => {
                    (ex
                        ? e3.O.announce(ep.intl.string(ep.t.uZ4F2O), "polite")
                        : e3.O.announce(ep.intl.string(ep.t.IxxiKF), "assertive"),
                        (eA.current = null));
                }, 200)),
                () => {
                    clearTimeout(eA.current);
                }
            ),
            [ex, w],
        );
        let eC = (0, n.jsx)(eE.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: ep.intl.string(ep.t.IxxiKF),
        });
        return (0, n.jsxs)("div", {
            className: tJ.AD,
            children: [
                ex
                    ? (0, n.jsx)(tt.A, {
                          role: "none presentation",
                          className: tJ.p_,
                          listPadding: er,
                          renderListHeader: U ? z : void 0,
                          listHeaderHeight: U ? F : void 0,
                          onScroll: eh,
                          renderRow: ea,
                          renderSection: ec,
                          renderSectionHeader: ed,
                          renderSectionFooter: em,
                          rowCount: b,
                          rowCountBySection: x,
                          rowHeight: c + 8 + 2,
                          sectionHeaderHeight: eg,
                          sectionFooterHeight: eI,
                          stickyHeaders: !0,
                          ref: a,
                      })
                    : U
                      ? (0, n.jsxs)(e9.B, {
                            className: tJ.wL,
                            direction: "vertical",
                            gap: 0,
                            children: [z(), (0, n.jsx)(te.A, { message: eC, className: tJ.XE })],
                        })
                      : (0, n.jsx)(te.A, { message: eC, className: tJ.BZ }),
                ei || e5.Fr
                    ? null
                    : (0, n.jsx)(ta.d, {
                          showUpsell: es,
                          text:
                              ((t = (0, td.Dd)(tK.PremiumTypes.TIER_2)),
                              ep.intl.format(ep.t.gMVjeS, {
                                  nitroTierName: t,
                                  onClick: () => {
                                      h({ type: L.a2.PREMIUM, emojiDescriptor: void 0 });
                                  },
                              })),
                          button: ((i = (0, ts.qD)()), (0, td.LE)(i, tK.pe.TIER_2) ?? ep.intl.string(ep.t.BmJkbd)),
                          buttonAnalyticsObject: { section: eO.JJy.EMOJI_PICKER_FLOATING_UPSELL },
                          leadingAction: (0, n.jsx)(tu.l, {
                              size: "sm",
                              className: tJ.ij,
                              location: y.A.PREMIUM_WISHLIST_EMOJI_UPSELL,
                          }),
                      }),
            ],
        });
    }),
    tZ = et().throttle(
        function (e) {
            let { emojiListRef: t, sectionDescriptors: i, scrollTop: n, searchQuery: l, setShowUpsell: s } = e;
            s(
                (0, tn.s)({ listRef: t, searchQuery: l, nitroLockedSectionStates: i, scrollTop: n })
                    .areOnlyNitroLockedSectionsVisible,
            );
        },
        300,
        { leading: !1, trailing: !0 },
    );
var tX = i(580055);
let t$ = eb.as.MEDIUM,
    tQ = {},
    tY = new Set([eb.s.GUILD, eb.s.PACK, eb.s.UNICODE, eb.s.FAVORITES, eb.s.RECENT]);
function tq(e) {
    return e.stopPropagation();
}
function t0() {
    tV();
    let { inspectedExpressionPosition: e } = K.Om.getState();
    null != e.source &&
        (K.Om.setInspectedExpressionPosition(e.columnIndex, e.rowIndex), K.Om.setSearchPlaceholder(null));
}
function t1(e) {
    (0, u.vq)(e.target, Element) && null == e.target.closest('[role="row"]') && t0();
}
function t2(e, t) {
    K.Om.setInspectedExpressionPosition(e, t, H.t.GRID_NAVIGATOR_EVENT);
}
let t4 = a()(C.bo, 200),
    t5 = a()(C.Wi, 200),
    t8 = { section: void 0, openPopoutType: void 0, popoutLocation: void 0 },
    t6 = [m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT],
    t7 = [],
    t3 = l.memo(function (e) {
        let t,
            i,
            {
                pickerIntention: s,
                channel: r,
                closePopout: a,
                hasTabWrapper: u = !1,
                onSelectEmoji: ee,
                containerWidth: et,
                guildId: ei,
                onNavigateAway: en,
                persistSearch: el,
                analyticsOverride: es = t8,
                messageId: eo,
                showAddEmojiButton: er,
                showOptionsButton: ea,
                showOnlyUnicode: ec = !1,
                ref: eu,
                isViewingEmojiPacks: ed,
                onViewEmojiPacksChange: em,
            } = e,
            [eg, eE] = l.useState(null),
            eI = l.useRef(""),
            ej = (0, J.RQ)((e) => e.searchQuery),
            eh = l.useRef(null),
            ef = l.useRef(null),
            ey = l.useRef(null),
            ex = (0, M.H)("emoji_picker") && !ec && (0, v.z)(s);
        l.useEffect(() => {
            ex && (0, w.Fp)();
        }, [ex]);
        let [ep, eN] = l.useState(!1),
            eC = ex && (ed ?? ep),
            eS = em ?? eN,
            ev = l.useCallback(() => eS(!0), [eS]),
            [eP, eL] = (0, p.kn)(ex && !eC ? t6 : t7),
            e_ = eP === m.M.DEFAULT_EMOJIS_PACKS_DISCOVERY_DOT,
            eR = l.useCallback(
                (e) => {
                    (e === eA.i.USER_DISMISS && ey.current?.focus(), eL(e));
                },
                [eL],
            ),
            ek = l.useCallback((e) => {
                (ey.current?.focus(), (0, w.M5)(e));
            }, []),
            eD = (0, U.A)(ex),
            ew = (0, d.bG)([$.A], () => (null == r && null != ei ? $.A.getDefaultChannel(ei) : null), [r, ei]),
            eT = r ?? ew,
            eU = eT?.getGuildId() ?? ei ?? null,
            [eF, eH] = l.useState(!1),
            eV = l.useRef(null),
            ez = Q.default.getCurrentUser(),
            eB = (0, q.ki)(ez),
            eW = eF && eB,
            { location: eZ } = (0, j.p)(),
            { page: eX, section: e$, object: eQ, openPopoutType: eY, popoutLocation: eq } = es,
            e0 = l.useMemo(() => ({ ...eZ, section: e$ ?? eO.JJy.EMOJI_PICKER_POPOUT }), [eZ, e$]),
            { analyticsLocations: e1 } = (0, A.Ay)(y.A.EMOJI_PICKER),
            e2 = (0, tX.M)(s, eU, ec),
            e5 = (0, d.bG)([Z.Ay], () => Z.Ay.emojiPickerSortOrder),
            e8 = e2 ? e5 : tG.N.DEFAULT,
            e6 = e8 === tG.N.FREQUENT || e8 === tG.N.RECENT,
            e7 = (0, d.bG)([k.Ay], () =>
                e6
                    ? s === eG.EmojiIntention.REACTION
                        ? k.Ay.emojiReactionFrecencyWithoutFetchingLatest.usageHistory
                        : k.Ay.emojiFrecencyWithoutFetchingLatest.usageHistory
                    : tQ,
            ),
            e3 = l.useCallback((e, t) => (tY.has(t.type) ? (0, tX.A)(e, e8, e7) : e), [e8, e7]),
            { diversitySurrogate: e9 } = (0, d.cf)([k.Ay], () => ({ diversitySurrogate: k.Ay.diversitySurrogate })),
            te = (0, C.sL)(ej, eT, s, ec),
            tt = null == te ? 0 : te.locked.length + te.unlocked.length,
            ti = X.iM.useSetting(),
            tn = l.useMemo(() => new Set(ti), [ti]),
            tl = l.useCallback((e) => {
                X.iM.updateSetting(Array.from(e));
            }, []),
            ts = (0, V.oV)({
                gridWrapperRef: eh,
                containerWidth: et,
                showingEmptyState: eC,
                listPaddingLeft: 14,
                listScrollbarWidth: 8,
            }),
            {
                rowCountBySection: to,
                sectionDescriptors: tr,
                emojiGrid: ta,
                columnCounts: tc,
            } = (0, L.wu)({
                gridWidth: ts,
                fallbackGuildId: eU,
                channel: eT,
                pickerIntention: s,
                emojiSearchResults: te,
                collapsedSections: tn,
                emojiPaddingHorizontal: 5,
                emojiSpriteSize: t$,
                pinnedPacks: eD,
                showOnlyUnicode: ec,
                sortSectionEmojis: e8 === tG.N.DEFAULT ? void 0 : e3,
            }),
            { newlyAddedEmojis: tu } = (0, O.A)(eU, s);
        (0, S.y)({ intention: s, isBurstReaction: eF, analyticsObject: eQ });
        let td = l.useCallback(() => {
            let e = tu.length > 0 ? tu[0].id : null;
            ((0, G.uV)(eU, e), (0, S.A)({ intention: s, isBurstReaction: eF, analyticsObject: eQ }));
        }, [tu, eU, s, eF, eQ]);
        l.useImperativeHandle(eu, () => ({ onPickerOpen: td }), [td]);
        let tm = l.useCallback(() => {
                (a(),
                    en?.(),
                    (0, W.A)({
                        subscriptionTier: tK.pe.TIER_2,
                        analyticsLocations: [...e1, y.A.EMOJI_PACKS],
                        analyticsObject: { ...e0, object: eO.ZSU.EMOJI },
                    }));
            }, [e0, e1, a, en]),
            tg = (0, L.Mq)({
                pickerIntention: s,
                selectedChannel: eT,
                fallbackGuildId: eU,
                closePopout: a,
                onSelectEmoji: ee,
                setUpsellConfigs: (e) => {
                    e?.type === L.a2.PREMIUM && e.emojiDescriptor?.emoji?.type === D.i.PACK ? tm() : eE(e);
                },
                emojiSelectAnalytics: (e, t) => {
                    "" !== ej
                        ? (0, C.Wf)({
                              emoji: e.emoji,
                              location: { ...e0, object: eO.ZSU.EMOJI },
                              searchQuery: ej,
                              isLocked: null != t,
                              intention: s,
                              messageId: eo,
                          })
                        : (0, C._7)({
                              emoji: e.emoji,
                              location: { ...e0, object: eQ ?? eO.ZSU.EMOJI, ...(null != eX && { page: eX }) },
                              pickerIntention: s,
                              category: e.category,
                              subCategory: e.subCategory,
                              position: e.columnIndex + 1,
                              newlyAddedHighlight:
                                  e.subCategory === eb.tm.NEWLY_ADDED_EMOJI && F.A.isNewerThanLastSeen(eU, e.emoji.id),
                              isBurstReaction: eF,
                              messageId: eo,
                              lockedReason: t,
                              visibleRowIndex: e.visibleRowIndex,
                          });
                },
                trackEmojiFavorited: (e) => {
                    (0, C.C5)({ emoji: e.emoji, location: { ...e0, object: eO.ZSU.EMOJI } });
                },
            }),
            tE = l.useCallback(() => {
                (a(), en?.());
            }, [a, en]),
            {
                getItemProps: tI,
                getRowProps: tj,
                gridContainerProps: th,
                handleGridContainerKeyDown: tf,
                isUsingKeyboardNavigation: ty,
            } = (function (e) {
                let {
                        analyticsLocation: t,
                        pickerIntention: i,
                        columnCounts: n,
                        onSelectEmoji: s,
                        onSelectPackEmoji: o,
                        emojiGrid: r,
                        emojiList: a,
                        channelGuildId: u,
                        isBurstReaction: m,
                    } = e,
                    g = (0, d.bG)([k.Ay], () => k.Ay.getDisambiguatedEmojiContext(u), [u]),
                    I = l.useCallback(
                        (e, n) => {
                            if (e.type === L.bm.EMOJI) {
                                if (e.emoji.type === D.i.PACK)
                                    return void o(e, {
                                        isFinalSelection: !n.shiftKey,
                                        toggleFavorite: n.altKey,
                                        isBurst: m,
                                    });
                                if (null != e.emoji && n.altKey)
                                    return void (g.isFavoriteEmojiWithoutFetchingLatest(e.emoji)
                                        ? (0, E.Sw)(e.emoji)
                                        : ((0, C.C5)({ emoji: e.emoji, location: { ...t, object: eO.ZSU.EMOJI } }),
                                          (0, E.V4)(e.emoji)));
                                let l = {
                                    page: null != u ? eO.liQ.GUILD_CHANNEL : eO.liQ.DM_CHANNEL,
                                    section: eO.JJy.EMOJI_PICKER_POPOUT,
                                    object: eO.ZSU.EMOJI,
                                };
                                (m &&
                                    (l = {
                                        page: null != u ? eO.liQ.GUILD_CHANNEL : eO.liQ.DM_CHANNEL,
                                        section: eO.JJy.EMOJI_PICKER_POPOUT,
                                        object: eO.ZSU.EMOJI,
                                    }),
                                    (0, C._7)({
                                        emoji: e.emoji,
                                        location: l,
                                        pickerIntention: i,
                                        category: e.category,
                                        subCategory: e.subCategory,
                                        newlyAddedHighlight:
                                            e.subCategory === eb.tm.NEWLY_ADDED_EMOJI &&
                                            F.A.isNewerThanLastSeen(u, e.emoji.id),
                                    }),
                                    s({ emoji: e.emoji, willClose: !n.shiftKey, isBurst: m }));
                            }
                        },
                        [s, o, u, i, g, t, m],
                    ),
                    {
                        gridDispatch: j,
                        getItemProps: h,
                        getRowProps: f,
                        gridContainerProps: y,
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: A,
                    } = (0, V.Ff)({
                        columnCounts: n,
                        gridNavigatorId: eb.lq,
                        itemGrid: r,
                        itemList: a,
                        onGridNavigatorItemSelect: I,
                        onGridNavigatorPositionChange: t2,
                    });
                return (
                    l.useEffect(
                        () =>
                            K.Om.subscribe(
                                (e) => e.inspectedExpressionPosition,
                                (e) => {
                                    if (null == e) return;
                                    let { columnIndex: t, rowIndex: i, source: n } = e;
                                    n !== H.t.GRID_NAVIGATOR_EVENT && j({ type: c.n.SET_FOCUSED_POSITION, x: t, y: i });
                                },
                            ),
                        [j],
                    ),
                    {
                        getItemProps: h,
                        getRowProps: f,
                        gridContainerProps: y,
                        handleGridContainerKeyDown: x,
                        isUsingKeyboardNavigation: A,
                    }
                );
            })({
                pickerIntention: s,
                analyticsLocation: e0,
                columnCounts: tc,
                onSelectEmoji: ee,
                onSelectPackEmoji: tg,
                emojiGrid: ta,
                emojiList: ef,
                channelGuildId: eU,
                isBurstReaction: eW,
            });
        (((e, t) => {
            let [i, n] = l.useState(null);
            (l.useEffect(() => {
                null != i && (t.current?.scrollToSectionTop(i), n(null));
            }, [t, i]),
                l.useEffect(() => {
                    n(K.Om.getState().activeCategoryIndex);
                }, [e]));
        })(et, ef),
            l.useLayoutEffect(() => {
                ey.current?.focus();
            }, [et, ey]),
            (t = l.useRef(eC)),
            l.useEffect(() => {
                (t.current && !eC && ey.current?.focus(), (t.current = eC));
            }, [eC, ey]),
            l.useEffect(() => {
                el || (0, J.Ri)("");
            }, [el]),
            l.useEffect(
                () => (
                    Y.default.track(eO.HAw.OPEN_POPOUT, {
                        type: eY ?? "Emoji Picker",
                        guild_id: eU,
                        location: eq,
                        ...(0, x.dI)(eT),
                    }),
                    () => {
                        (t4.cancel(), t5.cancel());
                    }
                ),
                [eY, eU, eq, eT],
            ),
            (0, h.Ay)(() => ((0, C.V$)({ intention: s, location: e0 }), (eI.current = ej), K.Om.resetStoreState)),
            l.useEffect(() => () => (0, B.sF)(B._2.FAVORITE_EMOJI_TOOLTIP), []),
            l.useLayoutEffect(() => {
                let { columnIndex: e, rowIndex: t } = K.Om.getState().inspectedExpressionPosition;
                ta[t]?.[e] == null && 0 !== e && K.Om.setInspectedExpressionPosition(0, 0);
            }, [ta]),
            l.useEffect(() => {
                if (("" === eI.current && "" !== ej && (0, C.EG)(e0, s), "" !== ej && eI.current !== ej)) {
                    let e = K.Om.getAnalyticsId();
                    0 === tt
                        ? t4({ location: e0, searchQuery: ej, intention: s, loadId: e })
                        : t5({
                              totalResults: tt,
                              numEmojiLocked: te?.locked.length ?? 0,
                              location: e0,
                              searchQuery: ej,
                              intention: s,
                              loadId: e,
                          });
                }
                eI.current = ej;
            }, [ej, e0, tt, te, s]));
        let tx = u ? "div" : g.l;
        function tA(e, t) {
            tg(e, { ...t, isBurst: eW });
        }
        eg?.type === L.a2.PREMIUM
            ? (i = (0, n.jsx)(R.default, {
                  onUpsellClicked: tE,
                  emojiDescriptor: eg.emojiDescriptor,
                  pickerIntention: s,
                  analyticsLocation: e0,
                  onClose: () => eE(null),
                  channel: eT,
              }))
            : eg?.type === L.a2.ROLE_SUBSCRIPTION &&
              (i = (0, n.jsx)(z.A, { onClose: () => eE(null), guildId: eg.guildId, emojiId: eg.emojiId }));
        let tp = (0, f.A)((e, t, i) => {
                tA(
                    {
                        type: L.bm.EMOJI,
                        emoji: e,
                        isDisabled: !e.available,
                        size: t$,
                        rowIndex: 0,
                        columnIndex: t,
                        visibleRowIndex: 0,
                        category: eb.s.PACK,
                        subCategory: eb.tm.NONE,
                    },
                    i,
                );
            }),
            tN = (0, n.jsx)(eJ, {
                channel: eT,
                pickerIntention: s,
                emojiListRef: ef,
                onKeyDown: (e) => tf?.(e),
                searchBarRef: ey,
                isBurstReaction: eF,
                onBurstReactionToggle: function () {
                    (eH(!eF), ey.current?.focus());
                },
                burstToggleRef: eV,
                showAddEmojiButton: er,
                showOptionsButton: ea,
                showSortOptions: e2,
                closePopout: a,
            }),
            tC = [];
        k.Ay.hasFavoriteEmojis(eU) || tC.push(m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP);
        let tS = (0, n.jsxs)(l.Fragment, {
                children: [
                    u ? tN : null,
                    (0, n.jsxs)("div", {
                        className: eK.uK,
                        ref: eh,
                        children: [
                            (0, n.jsxs)("div", {
                                children: [
                                    (0, n.jsx)(_.A, { channel: eT, closePopout: a }),
                                    (0, n.jsx)(N.Ay, {
                                        contentTypes: tC,
                                        children: (e) => {
                                            let { visibleContent: t, markAsDismissed: i } = e;
                                            if (t === m.M.EMOJI_PICKER_FAVORITE_EMOJIS_TIP)
                                                return (0, n.jsx)(P.A, { markAsDismissed: () => i(eA.i.UNKNOWN) });
                                        },
                                    }),
                                ],
                            }),
                            (0, n.jsx)("div", {
                                className: eK.Iy,
                                id: eb.lq,
                                ...th,
                                children:
                                    null != ts
                                        ? (0, n.jsx)(tW, {
                                              collapsedSections: tn,
                                              diversitySurrogate: e9,
                                              emojiGrid: ta,
                                              emojiListRef: ef,
                                              emojiSize: t$,
                                              getEmojiItemProps: tI,
                                              getEmojiRowProps: tj,
                                              gridWidth: ts,
                                              isUsingKeyboardNavigation: ty,
                                              onEmojiSelect: tA,
                                              onRemovePack: ek,
                                              onViewEmojiPacks: ex ? ev : void 0,
                                              showEmojiPacksDiscovery: e_,
                                              onDismissEmojiPacksDiscovery: eR,
                                              setUpsellConfigs: eE,
                                              rowCount: ta.length,
                                              rowCountBySection: to,
                                              sectionDescriptors: tr,
                                              setCollapsedSections: tl,
                                              channelGuildId: eU,
                                              messageId: eo,
                                              isBurstReaction: eW,
                                              canReorderFavorites: e8 === tG.N.DEFAULT,
                                          })
                                        : null,
                            }),
                        ],
                    }),
                    (0, n.jsx)(e4, { emojiGrid: ta, className: eK.qV, guildId: eU, pickerIntention: s, channel: eT }),
                    i,
                    s === eG.EmojiIntention.REACTION
                        ? (0, n.jsx)(b.A, { targetElementRef: eV, shouldShow: eF && !eB, onDismiss: () => eH(!1) })
                        : null,
                ],
            }),
            tO = (0, n.jsx)(I.A, {
                ...e0,
                children: (0, n.jsxs)(tx, {
                    id: eb.Do,
                    "aria-labelledby": u && !eC ? eb.k1 : void 0,
                    role: u && !eC ? "tabpanel" : void 0,
                    className: o()(eK.iE, { [eK.r6]: u, [eK.cB]: eW }),
                    children: [
                        u || eC ? null : tN,
                        (0, n.jsx)("div", {
                            className: o()(eK.Fb, { [eK.eW]: eC && !u }),
                            onScroll: tq,
                            onMouseLeave: t0,
                            onMouseMove: t1,
                            children: eC ? (0, n.jsx)(T.A, { onBack: () => eS?.(!1), onSelectEmoji: tp }) : tS,
                        }),
                        eC
                            ? null
                            : (0, n.jsx)(eM, {
                                  className: eK.jv,
                                  emojiListRef: ef,
                                  sectionDescriptors: tr,
                                  intention: s,
                                  channel: eT,
                                  fallbackGuildId: eU,
                                  pinnedPacks: eD,
                                  showOnlyUnicode: ec,
                                  onViewEmojiPacks: ex ? ev : void 0,
                                  showEmojiPacksDiscovery: e_,
                                  onDismissEmojiPacksDiscovery: eL,
                              }),
                    ],
                }),
            });
        return (0, n.jsx)(A.f5, { value: e1, children: tO });
    });
