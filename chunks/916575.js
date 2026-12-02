n.d(t, { default: () => rh });
var l,
    i,
    a,
    r = n(477900),
    s = n(582128),
    o = n.t(s, 2),
    c = n(503698),
    u = n.n(c),
    d = n(535185),
    m = n(855986),
    h = n(521489),
    g = n(192308),
    x = n(964486),
    f = n(793574),
    p = n(688810),
    j = n(660298),
    v = n(587895),
    I = n(590703),
    b = n(396696),
    N = n(583846),
    E = n(454908),
    y = n(570962),
    A = n(38145),
    C = n(773669),
    k = n(409626),
    S = (((l = {}).OVERVIEW = "overview"), (l.COMMUNITIES = "communities"), (l.COMMERCE = "commerce"), l),
    L = n(422069),
    R = n(205184),
    T = n(957807);
let M = { [S.OVERVIEW]: k.Ws.Overview, [S.COMMUNITIES]: k.Ws.Communities, [S.COMMERCE]: k.Ws.GameShop };
var O = n(49491),
    w = n(429913),
    P = n(832163),
    D = n(820847),
    V = n(802494),
    G = n(287809);
let _ = s.createContext(void 0);
function W() {
    let e = s.useContext(_);
    if (void 0 === e) throw Error("useGameProfileContext must be used within a GameProfileProvider");
    return e;
}
var F = n(109112),
    U = n(761508),
    Y = n(834730),
    B = n(858899),
    z = n(265872),
    H = n(165862),
    X = n(477782),
    K = n(821609),
    $ = n(663341),
    J = n(866665),
    q = n(408278),
    Q = n(173936),
    Z = n(365199),
    ee = n(789645),
    et = n(442433),
    en = n(50268),
    el = n(676924),
    ei = n(957565),
    ea = n(859574),
    er = n(695366),
    es = n(792996);
(n(321073), n(270544));
var eo = n(540185),
    ec = n(926268),
    eu = n(53788),
    ed = n(831453),
    em = n(785866),
    eh = n(555704),
    eg = n(741534),
    ex = n(633075),
    ef = n(289173),
    ep = n(851767),
    ej = n(958805),
    ev = n(735321),
    eI = n(116281),
    eb = n(46653),
    eN = n(403362);
async function eE(e) {
    let t = (0, ev.BF)(),
        n = e(t);
    n !== t && (await ej.A.savePendingWidgets(n.filter((e) => !e.isDiscardable())));
}
function ey() {
    (0, B.P0)({ text: es.intl.formatToPlainString(es.t.PnKwcR, { maxWidgets: 10 }), variant: "critical" });
}
function eA(e) {
    var t;
    let l,
        i,
        { className: a, activeTab: c } = e,
        { game: u, closeModal: d, trackAction: h } = W(),
        x = s.useRef(null),
        p = s.useRef(null),
        j = (0, en.A)({ id: u.id, label: es.intl.string(es.t.SHQGPj) }),
        v =
            ((t = u.id),
            (l = o.useContext(_)?.trackAction),
            (i = s.useCallback(() => {
                null != t &&
                    (l?.(k.Ws.Feedback),
                    (0, g.mM)(async () => {
                        let { default: e } = await Promise.all([
                            n.e(250440),
                            n.e(568035),
                            n.e(733771),
                            n.e(946039),
                            n.e(55266),
                            n.e(627495),
                        ]).then(n.bind(n, 651930));
                        return (n) => (0, r.jsx)(e, { ...n, detected: { gameId: t } });
                    }));
            }, [t, l])),
            null == t
                ? null
                : (0, r.jsx)(X.Dr, {
                      id: "game-profile-something-wrong",
                      label: es.intl.string(es.t.qP2cXd),
                      action: i,
                      color: "danger",
                      leadingAccessory: { type: "icon", icon: er.CircleErrorIcon },
                  })),
        I = (function (e) {
            let t = e?.id,
                n = e?.name ?? "",
                l = (0, m.bG)([eb.default], () => eb.default.getId()),
                i = s.useMemo(
                    () => [
                        {
                            type: eo.x.FAVORITE_GAMES,
                            addLabel: es.intl.string(es.t.fgmitg),
                            removeLabel: es.intl.string(es.t.TSGNQY),
                            menuId: "game-profile-add-favorite-game",
                            icon: ec.HeartIcon,
                        },
                        {
                            type: eo.x.PLAYED_GAMES,
                            addLabel: es.intl.string(es.t["0xIVLR"]),
                            removeLabel: es.intl.string(es.t.iN9ShA),
                            menuId: "game-profile-add-games-i-like",
                            icon: eu.ThumbsUpIcon,
                        },
                        {
                            type: eo.x.CURRENT_GAMES,
                            addLabel: es.intl.string(es.t.G0c4En),
                            removeLabel: es.intl.string(es.t.h00srf),
                            menuId: "game-profile-add-games-in-rotation",
                            icon: ed.RotateIcon,
                        },
                        {
                            type: eo.x.WANT_TO_PLAY_GAMES,
                            addLabel: es.intl.string(es.t.UuBS4K),
                            removeLabel: es.intl.string(es.t.MB8XLq),
                            menuId: "game-profile-add-want-to-play",
                            icon: em.JoystickIcon,
                        },
                    ],
                    [],
                ),
                a = (0, m.yK)([ep.A], () => (null == l ? [] : (ep.A.getUserProfile(l)?.widgets ?? [])), [l]),
                o = (0, eI.A)(),
                c = s.useMemo(() => {
                    if (null == e) return null;
                    let t = new Set([...o, ...a].filter((e) => e instanceof ex.R).map((e) => e.applicationId));
                    return [e.id, e.getOfficialApplicationId()].filter(eN.Vq).find((e) => t.has(e)) ?? null;
                }, [o, a, e]),
                u = s.useCallback(
                    async (e, n) => {
                        let l;
                        if (
                            (await eE((i) => {
                                let a = i.filter(ef.fu).find((t) => t.type === e) ?? null;
                                if (n) {
                                    if (a?.games.some((e) => e.gameId === t) || (null != a && (0, ev.uA)(a))) return i;
                                    if (null == a && (0, ev.eH)(i)) return (ey(), i);
                                    let n = { gameId: t },
                                        r = null != a ? [n, ...(a.games ?? [])] : [n];
                                    l = new ef.Yy({ ...(a ?? { type: e }), games: r });
                                } else {
                                    if (null == a) return i;
                                    let e = a.games.filter((e) => e.gameId !== t);
                                    l = new ef.Yy({ ...a, games: e });
                                }
                                var r = l;
                                let s = i.findIndex((e) => e.getUniqueKey() === r.getUniqueKey());
                                if (-1 === s) return [r, ...i];
                                let o = [...i];
                                return ((o[s] = r), o);
                            }),
                            null == l)
                        )
                            return;
                        let i = l;
                        (0, eg.un)({
                            action: n ? "GAME_ADDED" : "GAME_REMOVED",
                            gameId: t,
                            ...i.getProfileEditAnalyticsOptions(),
                        });
                    },
                    [t],
                ),
                d = s.useCallback(
                    async (e) => {
                        let t;
                        if (
                            null == c ||
                            (await eE((n) =>
                                e
                                    ? n.some((e) => e instanceof ex.R && e.applicationId === c)
                                        ? n
                                        : (0, ev.eH)(n)
                                          ? (ey(), n)
                                          : [(t = new ex.R({ applicationId: c })), ...n]
                                    : ((t = n.find((e) => e instanceof ex.R && e.applicationId === c) ?? null),
                                      n.filter((e) => !(e instanceof ex.R && e.applicationId === c))),
                            ),
                            null == t)
                        )
                            return;
                        let n = t;
                        (0, eg.un)({
                            action: e ? "WIDGET_ADDED" : "WIDGET_REMOVED",
                            ...n.getProfileEditAnalyticsOptions(),
                        });
                    },
                    [c],
                );
            if (null == l) return null;
            let h = null != e && (0, ev.XX)(e),
                g = (0, ev.eH)(a),
                x = [];
            if (null != c) {
                let e = a.some((e) => e instanceof ex.R && e.applicationId === c),
                    t = !e && g;
                x.push(
                    (0, r.jsx)(
                        X.Dr,
                        {
                            id: "game-profile-app-widget",
                            label: e
                                ? es.intl.formatToPlainString(es.t.Ktb1n8, { name: n })
                                : es.intl.formatToPlainString(es.t.Xp6iZt, { name: n }),
                            subtext: t ? es.intl.formatToPlainString(es.t.PnKwcR, { maxWidgets: 10 }) : void 0,
                            action: () => d(!e),
                            leadingAccessory: { type: "icon", icon: eh.AnalyticsIcon },
                            disabled: t,
                        },
                        e ? "remove-app-widget" : "add-app-widget",
                    ),
                );
            }
            if (h)
                for (let e of i) {
                    let n = a.filter(ef.fu).find((t) => t.type === e.type) ?? null,
                        l = null != n && n.games.some((e) => e.gameId === t),
                        i = !l && null != n && (0, ev.uA)(n),
                        s = !l && null == n && g,
                        o = i || s;
                    x.push(
                        (0, r.jsx)(
                            X.Dr,
                            {
                                id: e.menuId,
                                label: l ? e.removeLabel : e.addLabel,
                                subtext: s
                                    ? es.intl.formatToPlainString(es.t.PnKwcR, { maxWidgets: 10 })
                                    : i
                                      ? es.intl.string(es.t["86OoiH"])
                                      : void 0,
                                subtextLineClamp: s ? void 0 : 1,
                                action: () => u(e.type, !l),
                                leadingAccessory: { type: "icon", icon: e.icon },
                                disabled: o,
                            },
                            e.type,
                        ),
                    );
                }
            return 0 === x.length ? null : x;
        })(u),
        b = s.useCallback(() => d(!1), [d]),
        N = s.useCallback(() => {
            h(k.Ws.CopyLink);
            let e = (0, ea.A)(u.id);
            (0, ei.C)(e, () => {
                (0, B.P0)({ text: es.intl.string(es.t["+5kSoW"]), variant: "success" });
            });
        }, [u.id, h]);
    return (0, r.jsxs)("div", {
        className: a,
        children: [
            c === S.COMMERCE &&
                (0, r.jsx)(el.A, {
                    location: f.A.GAME_PROFILE,
                    onNavigate: d,
                    variant: "overlay-secondary",
                    themeOverride: "dark",
                }),
            null != I &&
                c !== S.COMMERCE &&
                (0, r.jsx)(z.Y, {
                    targetElementRef: p,
                    align: "top",
                    position: "right",
                    disablePointerEvents: !1,
                    renderPopout: (e) => {
                        let { closePopout: t } = e;
                        return (0, r.jsx)(H.W, {
                            navId: "game-profile-add-to-profile",
                            onClose: () => {
                                ((0, et.Z_)(), t());
                            },
                            "aria-label": es.intl.string(es.t.sidPSo),
                            onSelect: () => {},
                            children: (0, r.jsx)(X.rX, { children: I }),
                        });
                    },
                    children: (e) =>
                        (0, r.jsx)("div", {
                            ...e,
                            ref: p,
                            children: (0, r.jsx)(K.$, {
                                icon: $.PlusLargeIcon,
                                variant: "overlay-secondary",
                                size: "sm",
                                text: es.intl.string(es.t.sidPSo),
                            }),
                        }),
                }),
            c !== S.COMMERCE &&
                (0, r.jsx)(J.m, {
                    text: es.intl.string(es.t.WqhZss),
                    children: (0, r.jsx)(q.K, {
                        icon: Q.LinkIcon,
                        variant: "overlay-secondary",
                        size: "sm",
                        "aria-label": es.intl.string(es.t.WqhZss),
                        onClick: N,
                    }),
                }),
            (null != j || null != v) &&
                c !== S.COMMERCE &&
                (0, r.jsx)(z.Y, {
                    targetElementRef: x,
                    align: "top",
                    position: "right",
                    disablePointerEvents: !1,
                    renderPopout: (e) => {
                        let { closePopout: t } = e;
                        return (0, r.jsx)(H.W, {
                            navId: "game-profile-context",
                            onClose: () => {
                                ((0, et.Z_)(), t());
                            },
                            "aria-label": es.intl.string(es.t.PNeFgW),
                            onSelect: () => {},
                            children: (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)(X.rX, { children: v }), (0, r.jsx)(X.rX, { children: j })],
                            }),
                        });
                    },
                    children: (e) =>
                        (0, r.jsx)(J.m, {
                            text: es.intl.string(es.t["UKOtz+"]),
                            children: (0, r.jsx)("div", {
                                ...e,
                                ref: x,
                                children: (0, r.jsx)(q.K, {
                                    icon: Z.MoreHorizontalIcon,
                                    variant: "overlay-secondary",
                                    size: "sm",
                                    "aria-label": es.intl.string(es.t["UKOtz+"]),
                                }),
                            }),
                        }),
                }),
            (0, r.jsx)(q.K, {
                icon: ee.XSmallIcon,
                variant: "overlay-secondary",
                size: "sm",
                onClick: b,
                "aria-label": es.intl.string(es.t.cpT0Cq),
            }),
        ],
    });
}
var eC = n(945810);
let ek = { enabled: !1 },
    eS = (0, eC.mj)({
        name: "2026-09-game-profiles-v3-communities-tab",
        kind: "user",
        defaultConfig: ek,
        variations: { 0: ek, 1: { enabled: !0 } },
    });
function eL(e) {
    let { className: t, navigation: n } = e,
        { selectedTab: l, selectTab: i } = n;
    if (
        !(function (e) {
            let { location: t } = e;
            return eS.useConfig({ location: t }).enabled;
        })({ location: "GameProfileCommunitiesTabBar" })
    )
        return null;
    let a = es.intl.string(es.t["3xFZEo"]);
    return (0, r.jsx)(U.V.Item, {
        id: S.COMMUNITIES,
        look: "brand",
        disableItemStyles: !0,
        selectedItem: l,
        onClick: () => i(S.COMMUNITIES),
        className: t,
        "aria-label": a,
        children: (0, r.jsx)(Y.E, { variant: "body-md/medium", color: "none", children: a }),
    });
}
function eR(e) {
    let { className: t, navigation: n } = e,
        { game: l } = W();
    return (l.communityGuildIds?.length ?? 0) < 3 ? null : (0, r.jsx)(eL, { className: t, navigation: n });
}
var eT = n(646514),
    eM = n(331322),
    eO = n(278416),
    ew = n(478016),
    eP = n(900797),
    eD = n(847374),
    eV = n(421773),
    eG = n(225647),
    e_ = n(421108);
let eW = "body-md/medium",
    eF = [];
function eU(e) {
    let { label: t, chevron: n, socialLayerStorefront: l } = e,
        i = (function (e) {
            let { hasCommerceTab: t, storefront: n } = e,
                l = Object.values(n?.promotions ?? {}).find((e) => {
                    let { flavor: t, endsAt: n } = e;
                    return "nitro" === t && (null == n || null != (0, e_.ZH)(n));
                }),
                i = (0, e_.tm)(l?.endsAt);
            return t && null != l && !i;
        })(l);
    return (0, r.jsxs)(eM.B, {
        as: "span",
        direction: "horizontal",
        align: "center",
        gap: 8,
        fullWidth: !1,
        children: [
            i &&
                (0, r.jsx)(eO.TagIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: eT.A.colors.ICON_FEEDBACK_POSITIVE,
                    "aria-hidden": "true",
                }),
            (0, r.jsxs)(eM.B, {
                as: "span",
                direction: "horizontal",
                align: "center",
                gap: 4,
                fullWidth: !1,
                children: [t, n],
            }),
        ],
    });
}
function eY(e) {
    let { className: t, label: n, navigation: l, socialLayerStorefront: i } = e,
        { selectedTab: a, selectTab: o } = l,
        { storefront: c, selectedStorefrontPageIndex: u, selectStorefrontPage: d } = i,
        m = c?.pages ?? eF,
        h = s.useRef(null),
        { isHovered: g, setIsHovered: x, onMouseEnter: f, onMouseLeave: p, cancelTimers: j } = (0, eV.A)(100, 100),
        v = es.intl.string(es.t["J3/JCl"]),
        I = s.useCallback(
            (e) => {
                (j(), x(e));
            },
            [j, x],
        );
    return (0, r.jsx)(z.Y, {
        targetElementRef: h,
        shouldShow: g,
        position: "bottom",
        align: "left",
        useMouseEnter: !0,
        onRequestOpen: () => I(!0),
        onRequestClose: () => I(!1),
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, r.jsx)("div", {
                onMouseEnter: f,
                onMouseLeave: p,
                children: (0, r.jsx)(H.W, {
                    navId: "game-profile-commerce-pages",
                    "aria-label": v,
                    onClose: t,
                    onSelect: void 0,
                    children: (0, r.jsx)(X.rX, {
                        children: m.map((e, t) => {
                            var n;
                            let l,
                                i = a === S.COMMERCE && t === u,
                                s =
                                    ((n = e.title),
                                    null != (l = (0, eG.A)(n?.trim())) && l.length > 0
                                        ? l
                                        : es.intl.formatToPlainString(es.t.IGMs8S, { pageNumber: t + 1 }));
                            return (0, r.jsx)(
                                X.Dr,
                                {
                                    id: `commerce-page-${t}`,
                                    label: s,
                                    color: i ? "brand" : "default",
                                    trailingIndicator: i ? { type: "icon", icon: ew.CheckmarkSmallIcon } : void 0,
                                    action: () => d(t),
                                },
                                t,
                            );
                        }),
                    }),
                }),
            });
        },
        children: (e, l) => {
            let { isShown: s } = l,
                c = s ? eP.ChevronSmallUpIcon : eD.ChevronSmallDownIcon;
            return (0, r.jsx)(U.V.Item, {
                ...e,
                id: S.COMMERCE,
                look: "brand",
                disableItemStyles: !0,
                selectedItem: a === S.COMMERCE ? S.COMMERCE : void 0,
                onClick: (t) => {
                    (o(S.COMMERCE), e.onClick(t));
                },
                onMouseLeave: p,
                clickableRef: (e) => {
                    h.current = e?.ref ?? null;
                },
                className: t,
                "aria-label": v,
                "aria-haspopup": "menu",
                children: (0, r.jsx)(Y.E, {
                    variant: eW,
                    color: "none",
                    children: (0, r.jsx)(eU, {
                        label: n,
                        chevron: (0, r.jsx)(c, { size: "xs", color: "currentColor" }),
                        socialLayerStorefront: i,
                    }),
                }),
            });
        },
    });
}
function eB(e) {
    let { className: t, navigation: n, socialLayerStorefront: l } = e,
        { selectedTab: i, selectTab: a } = n,
        { hasCommerceTab: s, storefront: o } = l;
    if (!s) return null;
    let c = es.intl.string(es.t.apFNLU);
    return (o?.pages.length ?? 0) > 1
        ? (0, r.jsx)(eY, { className: t, label: c, navigation: n, socialLayerStorefront: l })
        : (0, r.jsx)(U.V.Item, {
              id: S.COMMERCE,
              look: "brand",
              disableItemStyles: !0,
              selectedItem: i,
              onClick: () => a(S.COMMERCE),
              className: t,
              "aria-label": c,
              children: (0, r.jsx)(Y.E, {
                  variant: eW,
                  color: "none",
                  children: (0, r.jsx)(eU, { label: c, socialLayerStorefront: l }),
              }),
          });
}
var ez = n(510954);
function eH(e) {
    let { navigation: t, socialLayerStorefront: n } = e,
        { game: l } = W(),
        { selectedTab: i, selectTab: a } = t,
        o = l.getIconURL(64),
        [c, u] = s.useState(null),
        d = s.useCallback(() => u(o), [o]),
        m = es.intl.string(es.t.qHmbyh);
    return (0, r.jsx)("div", {
        className: ez.wx,
        children: (0, r.jsxs)("div", {
            className: ez.ap,
            children: [
                (0, r.jsx)("div", {
                    className: ez.wE,
                    children:
                        null != o && o !== c
                            ? (0, r.jsx)("img", { src: o, alt: "", className: ez.FC, draggable: !1, onError: d })
                            : (0, r.jsx)(F.UnknownGameIcon, { size: "md" }),
                }),
                (0, r.jsxs)(U.V, {
                    type: "top",
                    look: "brand",
                    selectedItem: i,
                    onItemSelect: a,
                    className: ez.vR,
                    children: [
                        (0, r.jsx)(U.V.Item, {
                            id: S.OVERVIEW,
                            disableItemStyles: !0,
                            className: ez.Mf,
                            "aria-label": m,
                            children: (0, r.jsx)(Y.E, { variant: "body-md/medium", color: "none", children: m }),
                        }),
                        (0, r.jsx)(eR, { className: ez.Mf, navigation: t }),
                        (0, r.jsx)(eB, { className: ez.Mf, navigation: t, socialLayerStorefront: n }),
                    ],
                }),
                (0, r.jsx)(eA, { className: ez.HK, activeTab: i }),
            ],
        }),
    });
}
var eX = n(435558),
    eK = n.n(eX),
    e$ = n(516521),
    eJ = n(448741),
    eq = n(71393),
    eQ = n(309010),
    eZ = n(449054),
    e0 = n(60465),
    e1 = n(311043),
    e2 = n(620632),
    e4 = n(73153);
let e8 = {};
class e6 extends m.Ay.Store {
    static displayName = "DiscoverableGuildsStore";
    initialize() {
        this.waitFor(eb.default);
    }
    getGuild(e) {
        return e8[e]?.guild ?? null;
    }
    getGuilds(e) {
        return e.map((e) => e8[e]?.guild).filter(eN.Vq);
    }
    isFetching(e) {
        return e.some((e) => e8[e]?.fetchState === "fetching");
    }
    getStaleGuildIds(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        return e.filter((e) => {
            let n = e8[e];
            return (
                null == n ||
                "failed" === n.fetchState ||
                ("fetching" !== n.fetchState && (null == n.fetchedAt || t - n.fetchedAt >= 36e5))
            );
        });
    }
}
let e3 = new e6(e4.h, {
    DISCOVERABLE_GUILDS_FETCH_START: function (e) {
        let { guildIds: t } = e;
        for (let e of t)
            e8[e] = { guild: e8[e]?.guild ?? null, fetchState: "fetching", fetchedAt: e8[e]?.fetchedAt ?? null };
    },
    DISCOVERABLE_GUILDS_FETCH_SUCCESS: function (e) {
        let { guildIds: t, guilds: n } = e,
            l = Date.now(),
            i = new Map(n.map((e) => [e.id, (0, eZ.jE)(e)]));
        for (let e of t) e8[e] = { guild: i.get(e) ?? null, fetchState: "succeeded", fetchedAt: l };
    },
    DISCOVERABLE_GUILDS_FETCH_FAILURE: function (e) {
        let { guildIds: t } = e;
        for (let e of t)
            e8[e] = { guild: e8[e]?.guild ?? null, fetchState: "failed", fetchedAt: e8[e]?.fetchedAt ?? null };
    },
});
var e9 = n(652215);
let e5 = new Map();
var e7 = n(927813);
let te = [];
function tt(e) {
    return e1.A.getGame(e)?.communityGuildIds ?? te;
}
let tn = (0, m.UT)(e3, {
    getQueryId: (e) => (tt(e).length > 0 ? `game-community-guilds/${e}` : null),
    get: (e) => e3.getGuilds(tt(e)),
    load: async (e) => {
        let t = tt(e);
        t.length > 0 &&
            (await (async function (e) {
                let t = e3.getStaleGuildIds(e),
                    n = new Set();
                for (let t of e) {
                    let e = e5.get(t);
                    null != e && n.add(e);
                }
                if (t.length > 0) {
                    let e = (async function (e) {
                        e4.h.dispatch({ type: "DISCOVERABLE_GUILDS_FETCH_START", guildIds: e });
                        try {
                            let t = await e2.Bo.get({
                                    url: e9.Rsh.GUILD_DISCOVERY,
                                    query: { guild_ids: e },
                                    oldFormErrors: !0,
                                    rejectWithError: !0,
                                }),
                                n = t.body?.guilds ?? [];
                            e4.h.dispatch({ type: "DISCOVERABLE_GUILDS_FETCH_SUCCESS", guildIds: e, guilds: n });
                        } catch (t) {
                            throw (e4.h.dispatch({ type: "DISCOVERABLE_GUILDS_FETCH_FAILURE", guildIds: e }), t);
                        }
                    })(t).finally(() => {
                        for (let n of t) e5.get(n) === e && e5.delete(n);
                    });
                    for (let n of t) e5.set(n, e);
                    n.add(e);
                }
                await Promise.all(n);
            })(t));
    },
    staleAfter: e7.A.Seconds.HOUR,
    failureStaleAfter: e7.A.Seconds.MINUTE,
});
var tl = n(196765);
let ti = new Set(),
    ta = (0, tl.v)((e) => ({
        gameId: null,
        excludedLocales: ti,
        toggleLocale: (t, n) => {
            e((e) => {
                let l = new Set(e.gameId === t ? e.excludedLocales : ti);
                return (l.has(n) ? l.delete(n) : l.add(n), { gameId: t, excludedLocales: l });
            });
        },
    }));
function tr(e) {
    return ta((t) => (t.gameId === e ? t.excludedLocales : ti));
}
var ts = n(534514),
    to = n(714991),
    tc = n(486020),
    tu = n(240248);
function td(e) {
    let { guildName: t, isMember: n, onClick: l, size: i, fullWidth: a } = e;
    return (0, r.jsx)(K.$, {
        variant: "secondary",
        size: i,
        fullWidth: a,
        text: n ? es.intl.string(es.t.cEnaWx) : es.intl.string(es.t.XpeFYr),
        "aria-label": n
            ? es.intl.formatToPlainString(es.t.lQqwQi, { guildName: t })
            : es.intl.formatToPlainString(es.t["8rL1QB"], { guildName: t }),
        onClick: l,
    });
}
var tm = n(799699),
    th = n(827085);
function tg(e) {
    let { className: t } = e;
    return (0, r.jsx)(tm.Ay, { className: u()(th.qV, t) });
}
function tx(e) {
    let { presenceCount: t, memberCount: n } = e;
    return null == t && null == n
        ? null
        : (0, r.jsxs)("div", {
              className: th.kL,
              children: [
                  null != t &&
                      (0, r.jsxs)("div", {
                          className: th.U9,
                          children: [
                              (0, r.jsx)("i", { className: th._o }),
                              (0, r.jsx)(Y.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: es.intl.format(es.t["LC+S+m"], { membersOnline: t }),
                              }),
                          ],
                      }),
                  null != n &&
                      (0, r.jsxs)("div", {
                          className: th.U9,
                          children: [
                              (0, r.jsx)("i", { className: th.jk }),
                              (0, r.jsx)(Y.E, {
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  children: es.intl.format(es.t.zRl6XR, { count: n }),
                              }),
                          ],
                      }),
              ],
          });
}
var tf = n(213098);
function tp() {
    return (0, r.jsxs)(tm.qT, {
        className: tf.uW,
        animationDelayMs: 300,
        children: [
            (0, r.jsx)(tm.Ay, { className: tf.dU, width: "30%" }),
            (0, r.jsx)(tm.qT, {
                className: tf.nV,
                children: (0, r.jsxs)("div", {
                    className: tf.hQ,
                    children: [(0, r.jsx)(tj, {}), (0, r.jsx)(tm.pv, {})],
                }),
            }),
        ],
    });
}
function tj() {
    return (0, r.jsxs)("div", {
        className: tf.To,
        children: [
            (0, r.jsx)(tm.Ay, { className: tf.QV }),
            (0, r.jsxs)("div", {
                className: tf.Yv,
                children: [
                    (0, r.jsx)(tm.Ay, { className: tf.Ag }),
                    (0, r.jsx)(tm.Ay, { className: tf.zl }),
                    (0, r.jsx)(tg, { className: tf.P2 }),
                ],
            }),
        ],
    });
}
function tv(e) {
    let { guild: t } = e,
        n = tc.Ay.getGuildIconURL({ id: t.id, icon: t.icon, size: 48 }),
        [l, i] = s.useState(void 0),
        a = null != n && l !== n,
        o = s.useCallback(() => {
            i(n);
        }, [n]);
    return (0, r.jsxs)("div", {
        className: tf._C,
        children: [
            a && (0, r.jsx)(tm.Ay, { className: tf.EQ }),
            (0, r.jsx)("img", {
                className: tf.$f,
                src: n,
                alt: es.intl.formatToPlainString(es.t.xm6W9D, { guildName: t.name }),
                draggable: !1,
                onLoad: o,
                onError: o,
            }),
        ],
    });
}
function tI(e) {
    let { guild: t, presenceCount: n, memberCount: l } = e;
    return (0, r.jsxs)("div", {
        className: tf.To,
        children: [
            (0, r.jsx)(tv, { guild: t }),
            (0, r.jsxs)("div", {
                className: tf.yj,
                children: [
                    (0, r.jsxs)("div", {
                        className: tf.YS,
                        children: [
                            (0, r.jsx)(to.A, { guild: t, size: 16 }),
                            (0, r.jsx)(ts.D, {
                                className: tf.J5,
                                variant: "heading-sm/semibold",
                                color: "text-default",
                                children: t.name,
                            }),
                        ],
                    }),
                    !(0, tu.uJ)(t.description) &&
                        (0, r.jsx)(Y.E, {
                            className: tf.h_,
                            variant: "body-sm/medium",
                            color: "text-muted",
                            children: t.description,
                        }),
                    (0, r.jsx)(tx, { presenceCount: n, memberCount: l }),
                ],
            }),
        ],
    });
}
function tb(e) {
    let { guild: t, presenceCount: n, memberCount: l, button: i, className: a } = e;
    return (0, r.jsx)("div", {
        className: u()(tf.kL, a),
        children: (0, r.jsxs)("div", {
            className: tf.hQ,
            children: [(0, r.jsx)(tI, { guild: t, presenceCount: n, memberCount: l }), i],
        }),
    });
}
function tN() {
    let {
            invite: e,
            hasDiscordWebsite: t,
            isCommunityInviteResolving: n,
            isMember: l,
            closeModal: i,
            trackAction: a,
        } = W(),
        o = s.useCallback(() => {
            null != e &&
                (a(k.Ws.JoinServer),
                i(),
                e4.h.dispatch({ type: "INVITE_MODAL_OPEN", invite: e, code: e.code, context: e9.BRT.APP }));
        }, [e, a, i]);
    return null == e || null == e.guild
        ? t && n
            ? (0, r.jsx)(tp, {})
            : null
        : (0, r.jsxs)("div", {
              className: tf.uW,
              children: [
                  (0, r.jsx)(ts.D, {
                      className: tf.Gf,
                      variant: "body-md/medium",
                      color: "text-subtle",
                      children: es.intl.string(es.t["U2N+ci"]),
                  }),
                  (0, r.jsx)(tb, {
                      guild: e.guild,
                      presenceCount: e.approximate_presence_count,
                      memberCount: e.approximate_member_count,
                      button: (0, r.jsx)(td, { guildName: e.guild.name, isMember: l, onClick: o, fullWidth: !0 }),
                  }),
              ],
          });
}
var tE = n(320448),
    ty = n(152594);
function tA(e) {
    let { children: t, skeletonTitleWidth: n, showViewAllSkeleton: l } = e;
    return (0, r.jsxs)("div", {
        className: ty.kL,
        "aria-busy": !0,
        children: [
            (0, r.jsxs)("div", {
                className: ty.wR,
                children: [(0, r.jsx)(tm.Ay, { className: ty.Iz, width: n }), l && (0, r.jsx)(tm.pv, { size: "sm" })],
            }),
            t,
        ],
    });
}
function tC(e) {
    let { children: t, title: n, onClickViewAll: l, trailing: i } = e;
    return (0, r.jsxs)("div", {
        className: ty.kL,
        children: [
            (0, r.jsxs)("div", {
                className: ty.wR,
                children: [
                    (0, r.jsx)(ts.D, { variant: "heading-lg/medium", children: n }),
                    null != l &&
                        (0, r.jsx)(K.$, {
                            size: "sm",
                            icon: tE.ChevronSmallRightIcon,
                            iconPosition: "end",
                            variant: "secondary",
                            onClick: l,
                            text: es.intl.string(es.t.budhsM),
                        }),
                    i,
                ],
            }),
            t,
        ],
    });
}
var tk = (((i = {}).LIST = "list"), (i.GRID = "grid"), i);
let tS = (0, tl.v)((e) => ({
    layout: "grid",
    setLayout: (t) => {
        e({ layout: t });
    },
}));
var tL = n(876798),
    tR = n(481901),
    tT = n(916099),
    tM = n(461353);
function tO() {
    let { layout: e, setLayout: t } = tS(),
        n = es.intl.string(es.t.VGRZh7),
        l = es.intl.string(es.t["NJFr+g"]);
    return (0, r.jsxs)("div", {
        className: tM.k,
        role: "group",
        "aria-label": es.intl.string(es.t.mFMDSq),
        children: [
            (0, r.jsx)(J.m, {
                text: n,
                asContainer: !0,
                children: (0, r.jsx)(tL.k, {
                    icon: tR.GridSquareIcon,
                    pressed: e === tk.GRID,
                    size: "sm",
                    "aria-label": n,
                    onClick: () => t(tk.GRID),
                }),
            }),
            (0, r.jsx)(J.m, {
                text: l,
                asContainer: !0,
                children: (0, r.jsx)(tL.k, {
                    icon: tT.ListBulletsIcon,
                    pressed: e === tk.LIST,
                    size: "sm",
                    "aria-label": l,
                    onClick: () => t(tk.LIST),
                }),
            }),
        ],
    });
}
var tw = n(37646),
    tP = n(846183);
function tD(e) {
    var t;
    let n,
        l,
        i,
        { locales: a, onClose: o } = e,
        { game: c } = W(),
        { options: u, toggleLocale: d } =
            ((t = c.id),
            (n = tr(t)),
            (l = ta((e) => e.toggleLocale)),
            (i = s.useMemo(() => {
                let e;
                return (
                    (e = (0, es.getAvailableLocales)()),
                    a
                        .map((t) => {
                            if ("en-US" === t) return { locale: t, label: es.intl.string(es.t.LQLMGP) };
                            let n = e.find((e) => {
                                let { value: n } = e;
                                return n === t;
                            });
                            return { locale: t, label: null != n ? es.intl.string(n.localizedName) : t };
                        })
                        .sort((e, t) => e.label.localeCompare(t.label))
                );
            }, [a])),
            {
                options: s.useMemo(() => {
                    let e = a.filter((e) => !n.has(e)).length;
                    return i.map((t) => {
                        let { locale: l, label: i } = t,
                            a = !n.has(l);
                        return { locale: l, label: i, checked: a, disabled: a && 1 === e };
                    });
                }, [i, a, n]),
                toggleLocale: s.useCallback((e) => l(t, e), [l, t]),
            });
    return (0, r.jsx)(H.W, {
        "data-menu-migrated": !0,
        navId: "game-profile-communities-locale-filter",
        "aria-label": es.intl.string(es.t.OlOHDH),
        onClose: o,
        onSelect: void 0,
        children: u.map((e) => {
            let { locale: t, label: n, checked: l, disabled: i } = e;
            return (0, r.jsx)(X.sL, { id: t, label: n, checked: l, disabled: i, action: () => d(t) }, t);
        }),
    });
}
function tV(e) {
    let { locales: t } = e,
        n = s.useRef(null),
        l = es.intl.string(es.t.OlOHDH);
    return (0, r.jsx)("div", {
        className: tP.k,
        children: (0, r.jsx)(z.Y, {
            targetElementRef: n,
            position: "bottom",
            align: "right",
            renderPopout: (e) => {
                let { closePopout: n } = e;
                return (0, r.jsx)(tD, { locales: t, onClose: n });
            },
            children: (e) =>
                (0, r.jsx)(J.m, {
                    text: l,
                    asContainer: !0,
                    children: (0, r.jsx)(q.K, {
                        buttonRef: n,
                        icon: tw.LanguageIcon,
                        variant: "icon-only",
                        size: "sm",
                        "aria-label": l,
                        ...e,
                    }),
                }),
        }),
    });
}
var tG = n(939249),
    t_ = n(762841);
function tW(e) {
    let { className: t, ariaLabel: n, onClick: l, children: i } = e;
    return (0, r.jsx)(tG.D, { className: u()(t_.v, t), onClick: l, "aria-label": n, children: i });
}
var tF = n(759020);
function tU(e) {
    let { guild: t, presenceCount: n, memberCount: l, ariaLabel: i, onClick: a } = e;
    return (0, r.jsxs)(tW, {
        className: tF.kL,
        onClick: a,
        ariaLabel: i,
        children: [
            (0, r.jsxs)("div", {
                className: tF.OA,
                children: [
                    (0, r.jsx)(tv, { guild: t }),
                    (0, r.jsxs)("div", {
                        className: tF.FS,
                        children: [
                            (0, r.jsxs)("div", {
                                className: tF.YS,
                                children: [
                                    (0, r.jsx)(to.A, { guild: t, size: 16 }),
                                    (0, r.jsx)(ts.D, {
                                        className: tF.J5,
                                        variant: "heading-sm/semibold",
                                        color: "text-default",
                                        children: t.name,
                                    }),
                                ],
                            }),
                            !(0, tu.uJ)(t.description) &&
                                (0, r.jsx)(Y.E, {
                                    className: tF.h_,
                                    variant: "body-sm/medium",
                                    color: "text-muted",
                                    lineClamp: 2,
                                    children: t.description,
                                }),
                        ],
                    }),
                ],
            }),
            (0, r.jsx)("div", { className: tF.Rn, children: (0, r.jsx)(tx, { presenceCount: n, memberCount: l }) }),
        ],
    });
}
var tY = n(620387);
function tB(e) {
    let { animationDelayMs: t } = e;
    return (0, r.jsx)(tm.qT, { className: tY.s7, animationDelayMs: t, children: (0, r.jsx)(tj, {}) });
}
function tz(e) {
    let { animationDelayMs: t } = e;
    return (0, r.jsxs)(tm.qT, {
        className: tY.fv,
        animationDelayMs: t,
        children: [
            (0, r.jsx)(tm.Ay, { className: tY.VR }),
            (0, r.jsxs)("div", {
                className: tY.hG,
                children: [
                    (0, r.jsx)(tm.Ay, { className: tY.t_ }),
                    (0, r.jsx)(tm.Ay, { className: tY.Aj }),
                    (0, r.jsx)(tm.Ay, { className: tY.ax }),
                ],
            }),
            (0, r.jsx)(tm.Ay, { className: tY.Ah }),
        ],
    });
}
function tH(e) {
    let { guild: t, presenceCount: n, memberCount: l, ariaLabel: i, onClick: a } = e;
    return (0, r.jsx)(tW, {
        className: tY.Nr,
        onClick: a,
        ariaLabel: i,
        children: (0, r.jsx)(tI, { guild: t, presenceCount: n, memberCount: l }),
    });
}
function tX(e) {
    let { guild: t, layout: n } = e,
        { game: l, closeModal: i, trackAction: a, viewId: o } = W(),
        c = (0, m.bG)([eq.A], () => eq.A.getGuild(t.id)?.joinedAt != null, [t.id]),
        u = s.useCallback(async () => {
            (a(k.Ws.CommunityClicked, { communityGuildId: t.id }), i());
            try {
                await eZ.Z2(t.id, {}, { joinSource: e9.Q4z.GAME_PROFILE_COMMUNITIES, loadId: o }, [
                    f.A.GAME_PROFILE_COMMUNITIES,
                ]);
            } catch (e) {
                (0, eJ._)(e);
                return;
            }
            let e = eQ.Ay.getCurrentlySelectedChannelId(t.id);
            null != e &&
                e0.default.setGameProfilePendingReturn({
                    gameId: l.id,
                    channelId: e,
                    tab: S.COMMUNITIES,
                    source: k.GameProfileSources.CommunityPreviewReturn,
                });
        }, [t.id, a, i, o, l.id]),
        d = n === tk.LIST ? tU : tH;
    return (0, r.jsx)(d, {
        guild: t,
        presenceCount: t.presenceCount,
        memberCount: t.memberCount,
        ariaLabel: c
            ? es.intl.formatToPlainString(es.t.AEfs1D, { guildName: t.name })
            : es.intl.formatToPlainString(es.t.TUZ50q, { guildName: t.name }),
        onClick: u,
    });
}
function tK() {
    var e;
    let t,
        n,
        { game: l } = W(),
        { data: i, isLoading: a } = tn(l.id),
        o = tS((e) => e.layout),
        {
            locales: c,
            filteredGuilds: u,
            showLocaleFilter: d,
        } = ((e = l.id),
        (t = tr(e)),
        {
            locales: (n = s.useMemo(() => eK().uniq((i ?? []).map((e) => e.preferredLocale).filter(eN.Vq)), [i])),
            filteredGuilds: s.useMemo(
                () => (i ?? []).filter((e) => null == e.preferredLocale || !t.has(e.preferredLocale)),
                [i, t],
            ),
            showLocaleFilter: n.length >= 2,
        }),
        m = o === tk.LIST,
        h = m ? tz : tB,
        g = a && (null == i || 0 === i.length);
    return (0, r.jsxs)(e$.Ch, {
        className: tY.XG,
        children: [
            (0, r.jsx)("div", { className: tY.xY, "aria-hidden": !0 }),
            (0, r.jsx)("div", {
                className: tY.uW,
                children: (0, r.jsx)(tC, {
                    title: es.intl.string(es.t.r6bvTh),
                    trailing: (0, r.jsxs)("div", {
                        className: tY.AA,
                        children: [d && (0, r.jsx)(tV, { locales: c }), (0, r.jsx)(tO, {})],
                    }),
                    children: (0, r.jsx)("div", {
                        className: m ? tY.p_ : tY.Vg,
                        children: g
                            ? eK()
                                  .range(8)
                                  .map((e) => (0, r.jsx)(h, { animationDelayMs: 150 * e }, e))
                            : u.map((e) => (0, r.jsx)(tX, { guild: e, layout: o }, e.id)),
                    }),
                }),
            }),
        ],
    });
}
var t$ = n(707554),
    tJ = n(369606),
    tq = n(775602),
    tQ = n(21161),
    tZ = n(400492),
    t0 = n(541830),
    t1 = n(459746);
let t2 = "1552821538409939044";
var t4 = n(175213);
let t8 = n(892799);
function t6(e) {
    let { ref: t } = e,
        { game: n } = W(),
        l = (function (e) {
            let [t] = s.useState(() => Math.random());
            return s.useMemo(() => {
                let n = e.getBannerURL(1400);
                if (null != n) return n;
                let l = e.screenshotUrls?.length ?? 0;
                return 0 === l ? null : e.getScreenshotURL(Math.floor(t * l), 1400);
            }, [1400, e, t]);
        })(n);
    return (0, tu.uJ)(l)
        ? null
        : (0, r.jsxs)("div", {
              ref: t,
              children: [
                  (0, r.jsx)("div", { className: t4.y1, style: { backgroundImage: `url("${l}")` } }),
                  (0, r.jsx)("div", { className: t4.N4 }),
              ],
          });
}
function t3() {
    let { game: e } = W(),
        t = (e.genres ?? []).map(t0.du).join(", ");
    return (0, tu.uJ)(t) ? null : (0, r.jsx)(Y.E, { variant: "body-md/normal", color: "text-muted", children: t });
}
function t9(e) {
    let { rank: t } = e;
    return (0, r.jsxs)("div", {
        className: t4.Qc,
        children: [
            (0, r.jsx)(tJ.TrophyIcon, { size: "xxs", color: "currentColor", "aria-hidden": "true" }),
            (0, r.jsx)(Y.E, {
                variant: "body-xs/semibold",
                color: "none",
                children: es.intl.formatToPlainString(es.t.ehZXlZ, { rank: t }),
            }),
        ],
    });
}
function t5() {
    return (0, r.jsx)(t7, { className: t4._M, imageClassName: t4.xe });
}
function t7(e) {
    let { className: t, imageClassName: n } = e,
        { game: l } = W(),
        i = (0, r.jsx)(t1.Ay, { game: l, className: n, size: t1.wu.LARGE });
    return l.id !== t2
        ? (0, r.jsx)("div", { className: t, children: i })
        : (0, r.jsx)(ne, { className: t, children: i });
}
function ne(e) {
    let { children: t, className: n } = e,
        { createMultipleConfettiAt: l } = s.useContext(tQ.x),
        i = (0, m.bG)([tq.Ay], () => tq.Ay.useReducedMotion),
        a = s.useRef({ count: 0, lastTime: 0 });
    return (0, r.jsx)(tG.D, {
        className: u()(n, t4.b3),
        "aria-label": es.intl.string(es.t.M2b74O),
        onClick: function (e) {
            let t = Date.now(),
                n = a.current,
                r = t - n.lastTime > 1e4 ? 1 : n.count + 1;
            if (((a.current = { count: r, lastTime: t }), 3 === r)) {
                if (((a.current = { count: 0, lastTime: 0 }), !i)) {
                    let t = e.currentTarget.getBoundingClientRect();
                    l(t.left + t.width / 2, t.top + t.height / 2);
                }
                (0, tZ.Ak)("discodo");
            }
        },
        children: t,
    });
}
let nt = function () {
    let { game: e, isTwoColumn: t } = W(),
        n = e.name;
    return (0, r.jsxs)("div", {
        className: t4.ap,
        children: [
            t && (0, r.jsx)(t7, { className: t4.Tf, imageClassName: t4.w$ }),
            (0, r.jsxs)("div", {
                className: t4.lu,
                children: [
                    null != e.l30Rank && (0, r.jsx)(t9, { rank: e.l30Rank }),
                    (0, r.jsxs)("div", {
                        className: t4.$,
                        children: [
                            (0, r.jsx)(ts.D, { variant: "heading-xxl/semibold", children: n }),
                            e.id === t2 &&
                                (0, r.jsx)("img", {
                                    src: t8,
                                    className: t4.IU,
                                    alt: "",
                                    "aria-hidden": "true",
                                    draggable: !1,
                                }),
                        ],
                    }),
                    (0, r.jsx)(t3, {}),
                ],
            }),
        ],
    });
};
var nn = n(638495),
    nl = n(871123),
    ni = n(439303),
    na = n(44724),
    nr = n(317560),
    ns = n(869099),
    no = n(151869),
    nc = n(761812);
function nu(e) {
    return e;
}
function nd(e) {
    let { children: t } = e;
    return (0, r.jsx)("div", { className: nc.B, children: t });
}
function nm(e) {
    let { skuIds: t, analyticsLocations: n, onCardClick: l } = e,
        i = s.useMemo(() => {
            if (null != l)
                return (e, t) => {
                    let { skuId: n, applicationId: i } = t;
                    (e.preventDefault(), l(n, i));
                };
        }, [l]);
    return null == t || 0 === t.length
        ? null
        : (0, r.jsx)(no.A, {
              gap: "md",
              "aria-label": `${es.intl.string(es.t["kocF+6"])}`,
              items: t,
              getItemKey: nu,
              disableFocusRingScope: !0,
              renderItem: (e, t, l) =>
                  (0, r.jsx)(nd, {
                      children: (0, r.jsx)(ns.Ay, {
                          positionInSection: l,
                          skuId: e,
                          variant: ns.s6.SMALL,
                          analyticsLocations: n,
                          onClick: i,
                          listItemProps: t,
                      }),
                  }),
          });
}
var nh = n(326369),
    ng = n(936785),
    nx = n(403581),
    nf = n(812095),
    np = n(647474),
    nj = n(162536);
function nv(e) {
    let { promotion: t, className: n } = e,
        l = t.endsAt;
    if ((0, e_.tm)(l)) return null;
    let i = "nitro" === t.flavor,
        a = i ? nx.NitroWheelIcon : t.Icon;
    return (0, r.jsx)(np.A, {
        className: u()(nj.vK, n),
        color: i ? "nitro-pink" : void 0,
        children: (0, r.jsxs)("div", {
            className: nj.Qs,
            children: [
                null != a && (0, r.jsx)(a, { size: "xs", color: "currentColor", className: nj.Kk }),
                (0, r.jsx)(Y.E, { variant: "body-sm/normal", color: "currentColor", children: (0, nf.U)(t.text) }),
            ],
        }),
    });
}
var nI = n(521058);
function nb() {
    let { storefrontPromotion: e } = W();
    if (null == e || "nitro" !== e.flavor) return null;
    let { id: t, endsAt: n, flavor: l, pdp: i, rewardRequirements: a, storefront: s } = e;
    if (null == s || (0, tu.uJ)(s.headerText)) return null;
    let o = {
        id: t,
        Icon: (0, ng.LZ)(i?.icon ?? null),
        text: s.headerText,
        tooltip: null,
        endsAt: (0, ng.RD)(n),
        flavor: l,
        rewardRequirements: a,
    };
    return (0, r.jsx)(nv, { className: nI.v, promotion: o });
}
let nN = [0, 1, 2, 3],
    nE = { placement: ni.Ye.GAME_PROFILE };
function ny() {
    return (0, r.jsx)(tA, {
        showViewAllSkeleton: !0,
        skeletonTitleWidth: 172,
        children: (0, r.jsx)(nh.A, { children: nN.map((e) => (0, r.jsx)(nd, { children: (0, r.jsx)(ns.yf, {}) }, e)) }),
    });
}
function nA(e) {
    let { selectTab: t } = e,
        n = (0, nn.k)(),
        {
            trackAction: l,
            socialLayerStorefrontRecommendationsData: i,
            socialLayerStorefrontRecommendationsLoading: a,
            hasCommerceTab: o,
            closeModal: c,
        } = W(),
        { analyticsLocations: u } = (0, p.Ay)([f.A.GAME_PROFILE]),
        d = s.useCallback(() => {
            if (i?.application != null) {
                if (o) return void t(S.COMMERCE);
                (l(k.Ws.GameShop), c(), (0, na.default)({ applicationId: i.application.id }));
            }
        }, [i, l, o, t, c]),
        m = s.useCallback(
            (e, t) => {
                let a = i?.guildId;
                null != a &&
                    (l(k.Ws.GameShopItem),
                    (0, nr.R)({
                        skuId: e,
                        applicationId: t,
                        isStorefront: !1,
                        analyticsLocations: u,
                        contextKey: n,
                        onClose: () => {
                            let { pathname: e, search: n } = location;
                            (0, nl.rG)(e, n, t, a) && c();
                        },
                    }));
            },
            [l, c, u, i, n],
        );
    if (a) return (0, r.jsx)(ny, {});
    if (null == i) return null;
    let { skuIds: h } = i;
    return (0, r.jsxs)(tC, {
        title: es.intl.string(es.t.WDdlUb),
        onClickViewAll: d,
        children: [
            (0, r.jsx)(nb, {}),
            (0, r.jsx)(ni.E9, {
                newValue: nE,
                children: (0, r.jsx)(nm, { skuIds: h, analyticsLocations: u, onCardClick: m }),
            }),
        ],
    });
}
var nC = n(621466),
    nk = n(710793),
    nS = n(346055),
    nL = n(460905),
    nR = n(5377),
    nT = n(890060),
    nM = n(880405),
    nO = n(284009),
    nw = n.n(nO),
    nP = n(574332),
    nD = n(976860);
async function nV(e) {
    let { invite: t, guildId: n, channelId: l, messageId: i, analyticsLocationStack: a } = e;
    nw()(a.length > 0, "analyticsLocationStack must have at least one location");
    let r = a[a.length - 1],
        s = null;
    if ((null != t && ((n = t.guild?.id), (s = new Set(t.guild?.features))), null == n)) return;
    let o = eq.A.getGuild(n);
    if (o?.joinedAt == null)
        if (null == s || s.has(e9.GuildFeatures.PREVIEW_ENABLED))
            return void (await (0, eZ.Z2)(
                n,
                {},
                { shouldNavigate: !0, channelId: l, messageId: i, joinSource: e9.Q4z.GAME_PROFILE_ANNOUNCEMENTS },
                a,
            ));
        else
            null != t &&
                (await nP.Ay.acceptInvite({ inviteKey: t.code, context: { location: r }, skipOnboarding: !0 }));
    (0, nD.pX)(e9.BVt.CHANNEL(n, l, i), { sourceLocationStack: a });
}
var nG = n(46054),
    n_ = n(997141),
    nW = n(146849),
    nF = n(647660),
    nU = n(78377);
function nY(e) {
    let { content: t, guildId: n, channelId: l } = e,
        { enabled: i } = (0, nW.I2)({ location: "GameProfileAnnouncements" }),
        a = (0, n_.j)({ excluded: n_.Z }),
        o = (0, nF.N)(t, { enabled: i, syntax: a }),
        c = s.useMemo(() => ({ guildId: n, channelId: l, formatInline: !0 }), [n, l]);
    return i
        ? (0, r.jsx)(s.Suspense, {
              children: (0, r.jsx)(nU.O.Provider, {
                  value: c,
                  children: (0, r.jsx)(nF.A, { content: t, parsed: o, allowJumboEmoji: !1 }),
              }),
          })
        : nG.A.parse(t, !0, { allowHeading: !0, allowList: !0, allowLinks: !0, channelId: l });
}
var nB = n(806244),
    nz = n(165648);
function nH(e) {
    return e.id;
}
function nX() {
    return (0, r.jsxs)(tm.qT, {
        className: nB.s7,
        children: [
            (0, r.jsx)(tm.Ay, { className: nB.XN }),
            (0, r.jsxs)("div", {
                className: nB.UF,
                children: [(0, r.jsx)(tm.Ay, { className: nB.iX }), (0, r.jsx)(tm.Ay, { className: nB.jt })],
            }),
        ],
    });
}
function nK(e) {
    let { message: t, src: n, aspectRatio: l } = e,
        [i, a] = s.useState(!1),
        o = s.useCallback(() => a(!0), []);
    return null == t.media
        ? null
        : (0, r.jsx)(nk.y, {
              readyState: i ? e9.Rv1.READY : e9.Rv1.LOADING,
              aspectRatio: l,
              placeholder: t.media.placeholder,
              placeholderVersion: t.media.placeholderVersion,
              placeholderStyle: { width: "100%", height: "100%", objectFit: "cover" },
              children: (0, r.jsx)("img", {
                  src: n,
                  className: nB.Lw,
                  alt: "",
                  loading: "lazy",
                  decoding: "async",
                  draggable: !1,
                  onLoad: o,
              }),
          });
}
function n$(e) {
    let { message: t, guildId: n, channelId: l, onCardClick: i, listItemProps: a } = e,
        o = s.useCallback(
            (e) => {
                if (
                    !(
                        (0, nC.vq)(e.target, HTMLAnchorElement) ||
                        ((0, nC.vq)(e.target, HTMLSpanElement) && (0, nC.vq)(e.target.parentElement, HTMLAnchorElement))
                    )
                )
                    return i(t.id);
            },
            [i, t.id],
        ),
        c = t.media?.width != null && t.media?.height != null ? t.media.width / t.media.height : 16 / 9,
        d = t.media?.proxyUrl ?? t.media?.url,
        m = null != d ? (0, nT.x2)(d, c, 364) : void 0,
        { embedSource: h } = t;
    return null == h
        ? null
        : (0, r.jsx)(tG.D, {
              ...a,
              className: nB.Nr,
              onClick: o,
              children: (0, r.jsxs)(nS.M, {
                  className: nB.zI,
                  children: [
                      null != h.url &&
                          (0, r.jsx)(Y.E, {
                              variant: "body-xs/medium",
                              color: "text-link",
                              className: nB.Ow,
                              children: h.url,
                          }),
                      (0, r.jsxs)("div", {
                          className: nB._d,
                          style: null != h.color ? { borderInlineStartColor: h.color } : void 0,
                          children: [
                              null != h.authorName &&
                                  (0, r.jsxs)("div", {
                                      className: nB.Tu,
                                      children: [
                                          null != h.authorIconUrl &&
                                              (0, r.jsx)("img", {
                                                  src: h.authorIconUrl,
                                                  className: nB.SG,
                                                  alt: "",
                                                  draggable: !1,
                                              }),
                                          (0, r.jsx)(Y.E, {
                                              variant: "body-xs/semibold",
                                              color: "text-strong",
                                              children: h.authorName,
                                          }),
                                      ],
                                  }),
                              null != t.media &&
                                  null != m &&
                                  (0, r.jsx)("div", {
                                      className: nB.ax,
                                      children: (0, r.jsx)(nK, { message: t, src: m, aspectRatio: c }),
                                  }),
                              null != t.title &&
                                  (0, r.jsx)(ts.D, {
                                      variant: "heading-sm/semibold",
                                      color: "text-strong",
                                      className: nB.DD,
                                      children: (0, r.jsx)(nY, { content: t.title, guildId: n, channelId: l }),
                                  }),
                              t.body.length > 0 &&
                                  (0, r.jsxs)("div", {
                                      className: u()(nB.h_, nz.PT),
                                      children: [
                                          (0, r.jsx)(Y.E, {
                                              variant: "body-sm/medium",
                                              color: "none",
                                              tag: "div",
                                              children: (0, r.jsx)(nY, { content: t.body, guildId: n, channelId: l }),
                                          }),
                                          (0, r.jsx)("div", { className: nB.fm }),
                                      ],
                                  }),
                              (0, r.jsxs)("div", {
                                  className: nB.ov,
                                  children: [
                                      null != h.providerIconUrl &&
                                          (0, r.jsx)("img", {
                                              src: h.providerIconUrl,
                                              className: nB.Cd,
                                              alt: "",
                                              draggable: !1,
                                          }),
                                      (0, r.jsxs)(Y.E, {
                                          variant: "body-xs/medium",
                                          color: "text-muted",
                                          children: [
                                              null != h.providerName ? `${h.providerName} \xb7 ` : "",
                                              (0, nR.i$)(new Date(t.timestamp), "LL"),
                                          ],
                                      }),
                                      t.reactionCount > 0 &&
                                          (0, r.jsxs)("div", {
                                              className: nB.a5,
                                              children: [
                                                  (0, r.jsx)(nL.ReactionIcon, { size: "xs", color: "currentColor" }),
                                                  (0, r.jsx)(Y.E, {
                                                      variant: "body-xs/medium",
                                                      color: "text-muted",
                                                      children: new Intl.NumberFormat(es.intl.currentLocale).format(
                                                          t.reactionCount,
                                                      ),
                                                  }),
                                              ],
                                          }),
                                  ],
                              }),
                          ],
                      }),
                  ],
              }),
          });
}
let nJ = s.memo(function (e) {
    let { message: t, guildId: n, channelId: l } = e;
    return (0, r.jsxs)(nS.M, {
        className: nB.zI,
        children: [
            null != t.title &&
                (0, r.jsx)(ts.D, {
                    variant: "heading-sm/semibold",
                    color: "text-strong",
                    className: nB.DD,
                    children: (0, r.jsx)(nY, { content: t.title, guildId: n, channelId: l }),
                }),
            t.body.length > 0 &&
                (0, r.jsxs)("div", {
                    className: u()(nB.h_, nz.PT),
                    children: [
                        (0, r.jsx)(Y.E, {
                            variant: "body-sm/medium",
                            color: "none",
                            tag: "div",
                            children: (0, r.jsx)(nY, { content: t.body, guildId: n, channelId: l }),
                        }),
                        (0, r.jsx)("div", { className: nB.fm }),
                    ],
                }),
            null != t.attachmentFilenames &&
                t.attachmentFilenames.length > 0 &&
                (0, r.jsx)(Y.E, {
                    variant: "body-sm/medium",
                    color: "text-default",
                    lineClamp: 3,
                    children: t.attachmentFilenames.join(", "),
                }),
            (0, r.jsxs)("div", {
                className: nB.ov,
                children: [
                    (0, r.jsx)(Y.E, {
                        variant: "body-xs/medium",
                        color: "text-muted",
                        children: (0, nR.i$)(new Date(t.timestamp), "LL"),
                    }),
                    t.reactionCount > 0 &&
                        (0, r.jsxs)("div", {
                            className: nB.a5,
                            children: [
                                (0, r.jsx)(nL.ReactionIcon, { size: "xs", color: "currentColor" }),
                                (0, r.jsx)(Y.E, {
                                    variant: "body-xs/medium",
                                    color: "text-muted",
                                    children: new Intl.NumberFormat(es.intl.currentLocale).format(t.reactionCount),
                                }),
                            ],
                        }),
                ],
            }),
        ],
    });
});
function nq(e) {
    let { message: t, guildId: n, channelId: l, onCardClick: i, listItemProps: a } = e,
        o = s.useCallback(
            (e) => {
                if (
                    !(
                        (0, nC.vq)(e.target, HTMLAnchorElement) ||
                        ((0, nC.vq)(e.target, HTMLSpanElement) && (0, nC.vq)(e.target.parentElement, HTMLAnchorElement))
                    )
                )
                    return i(t.id);
            },
            [i, t.id],
        ),
        c = t.media?.width != null && t.media?.height != null ? t.media.width / t.media.height : 16 / 9,
        u = t.media?.proxyUrl ?? t.media?.url,
        d = null != u ? (0, nT.x2)(u, c, 364) : void 0;
    return (0, r.jsxs)(tG.D, {
        ...a,
        className: nB.Nr,
        onClick: o,
        children: [
            null != t.media &&
                null != d &&
                (0, r.jsx)("div", {
                    className: nB.Vl,
                    children: (0, r.jsx)(nK, { message: t, src: d, aspectRatio: c }),
                }),
            (0, r.jsx)(nJ, { message: t, guildId: n, channelId: l }),
        ],
    });
}
function nQ(e) {
    let { message: t, onCardClick: n, listItemProps: l } = e,
        { poll: i } = t,
        a = s.useCallback(() => n(t.id), [n, t.id]);
    if (null == i) return null;
    let o = i.answers.slice(0, 3),
        c = i.answers.length - o.length;
    return (0, r.jsx)(tG.D, {
        ...l,
        className: nB.Nr,
        onClick: a,
        children: (0, r.jsxs)(nS.M, {
            className: nB.zI,
            children: [
                (0, r.jsx)(ts.D, {
                    variant: "heading-sm/semibold",
                    color: "text-strong",
                    className: nB.MH,
                    children: i.question.text,
                }),
                (0, r.jsxs)("div", {
                    className: nB.xd,
                    children: [
                        o.map((e) =>
                            (0, r.jsx)(
                                "div",
                                {
                                    className: nB.Nf,
                                    children: (0, r.jsx)(Y.E, {
                                        variant: "body-sm/medium",
                                        color: "text-default",
                                        className: nB.TT,
                                        children: e.poll_media.text ?? "",
                                    }),
                                },
                                e.answer_id,
                            ),
                        ),
                        c > 0 &&
                            (0, r.jsx)(Y.E, {
                                variant: "body-xs/medium",
                                color: "text-muted",
                                className: nB.PF,
                                children: es.intl.format(es.t["mv/nIa"], { count: c }),
                            }),
                    ],
                }),
                (0, r.jsx)("div", {
                    className: nB.ov,
                    children: (0, r.jsx)(Y.E, {
                        variant: "body-xs/medium",
                        color: "text-muted",
                        children: es.intl.format(es.t.t0FTsH, {
                            createdAt: new Date(t.timestamp),
                            expiryLabel: (0, nT.jL)(i),
                        }),
                    }),
                }),
            ],
        }),
    });
}
function nZ(e) {
    return null != e.message.poll
        ? (0, r.jsx)(nQ, { ...e })
        : null != e.message.embedSource
          ? (0, r.jsx)(n$, { ...e })
          : (0, r.jsx)(nq, { ...e });
}
let n0 = s.memo(function (e) {
    let { getScrollOffset: t } = e,
        { analyticsLocations: n } = (0, p.Ay)(),
        { game: l, invite: i, hasDiscordWebsite: a, closeModal: o, trackAction: c } = W(),
        u = l.id,
        {
            messages: d,
            guildId: h,
            channelId: g,
            loading: x,
            hasFetched: f,
        } = (function (e) {
            let {
                data: t,
                hasFetched: n,
                isFetching: l,
            } = (0, m.cf)([L.A], () => ({
                data: null != e ? L.A.getAnnouncements(e) : void 0,
                hasFetched: null != e && L.A.hasAnnouncementsBeenFetched(e),
                isFetching: null != e && L.A.isAnnouncementsFetching(e),
            }));
            return (
                (0, s.useEffect)(() => {
                    null == e || n || L.A.isAnnouncementsFetching(e) || (0, nM.Rf)(e, { limit: 8 });
                }, [e, n, 8]),
                { messages: t?.messages ?? [], channelId: t?.channelId, guildId: t?.guildId, loading: l, hasFetched: n }
            );
        })(u),
        j = s.useCallback(() => {
            let e = i?.guild?.id ?? h;
            null != e &&
                null != g &&
                (c(k.Ws.Announcements),
                e0.default.setGameProfilePendingReturn({ gameId: u, channelId: g, initialScrollOffset: t() }),
                o(),
                nV({ invite: i, guildId: e, channelId: g, analyticsLocationStack: n }));
        }, [c, o, t, i, h, g, n, u]),
        v = s.useCallback(
            (e) => {
                let l = i?.guild?.id ?? h;
                null != l &&
                    null != g &&
                    (c(k.Ws.AnnouncementsItem),
                    e0.default.setGameProfilePendingReturn({ gameId: u, channelId: g, initialScrollOffset: t() }),
                    o(),
                    nV({ invite: i, guildId: l, channelId: g, messageId: e, analyticsLocationStack: n }));
            },
            [c, o, t, i, h, g, n, u],
        ),
        I = null != g && d.length > 0;
    return (!f || x) && a
        ? (0, r.jsx)(tA, {
              showViewAllSkeleton: !0,
              skeletonTitleWidth: 246,
              children: (0, r.jsx)(nh.A, {
                  gap: 16,
                  children: eK()
                      .range(3)
                      .map((e) => (0, r.jsx)(nX, {}, e)),
              }),
          })
        : I
          ? (0, r.jsx)(tC, {
                title: es.intl.string(es.t.B0BV3Y),
                onClickViewAll: j,
                children: (0, r.jsx)(no.A, {
                    gap: 16,
                    items: d,
                    getItemKey: nH,
                    itemClassName: nB.hu,
                    renderItem: (e, t) =>
                        (0, r.jsx)(
                            nZ,
                            { message: e, guildId: h, channelId: g, onCardClick: v, listItemProps: t },
                            e.id,
                        ),
                }),
            })
          : null;
});
var n1 = n(155718),
    n2 = n(505779);
(n(323874), n(14289), n(35956));
var n4 = n(989441);
let n8 = {
        appStore: {
            websiteCategories: [n2.V1.IPHONE, n2.V1.IPAD],
            websiteHostnames: n2.FU,
            distributor: n4.D.APPLE_APP_STORE,
            buildUrl: (e) => `https://${n2.FU["0"]}/app/id${e}`,
        },
        googlePlay: {
            websiteCategories: [n2.V1.ANDROID],
            websiteHostnames: n2.SX,
            distributor: n4.D.GOOGLE_PLAY,
            buildUrl: (e) => `https://${n2.SX["0"]}/store/apps/details?id=${encodeURIComponent(e)}`,
        },
    },
    n6 = new Set(
        Object.values(n8).flatMap((e) => {
            let { websiteCategories: t } = e;
            return t;
        }),
    );
function n3(e, t) {
    let n;
    return (
        (function (e, t) {
            for (let n of t.websiteCategories) {
                let l = e.websites.find((e) => {
                    let { category: l, url: i } = e;
                    if (l !== n) return !1;
                    try {
                        let e = new URL(i);
                        return (
                            ("http:" === e.protocol || "https:" === e.protocol) &&
                            t.websiteHostnames.includes(e.hostname)
                        );
                    } catch {
                        return !1;
                    }
                });
                if (null != l) return l;
            }
            return null;
        })(e, t) ??
        (null != (n = e.thirdPartySkus.find((e) => e.distributor === t.distributor)?.id)
            ? { category: t.websiteCategories[0], url: t.buildUrl(n) }
            : null)
    );
}
var n9 = n(808380);
let n5 = [n9.Y.DESKTOP, "mobile", n9.Y.XBOX, n9.Y.PLAYSTATION, n9.Y.NINTENDO, n9.Y.ROBLOX];
var n7 = n(28863),
    le = n(975807),
    lt = n(194362);
function ln() {
    let { game: e, trackAction: t } = W(),
        n = s.useCallback(async () => {
            t(k.Ws.ClaimGame);
            let e = await (0, lt.a)(e9.dSh.DEVELOPER_PORTAL_APPLICATIONS_GAME_IDENTITY);
            (0, le.A)(e);
        }, [t]),
        l = s.useCallback((e) => (0, r.jsx)(n7.Anchor, { onClick: n, children: e }), [n]);
    return e.linkedApplications?.some((e) => e.type === n1.Mh.OFFICIAL)
        ? null
        : (0, r.jsx)(Y.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              children: es.intl.format(es.t.KAjfKl, { claimLink: l }),
          });
}
var ll = n(998445),
    li = n(274997),
    la = n(80500),
    lr = n(319745),
    ls = n(488225),
    lo = n(967492),
    lc = n(72265),
    lu = n(454346),
    ld = n(119523),
    lm = n(423438),
    lh = n(610509),
    lg = n(575888),
    lx = n(924895),
    lf = n(37948),
    lp = n(471177);
let lj = { size: "xs", colorClass: lp.w };
function lv(e) {
    let { website: t } = e,
        { trackAction: n } = W(),
        l = (0, lf.A)(),
        {
            action: i,
            icon: a,
            title: o,
        } = (function (e, t) {
            switch (e.category) {
                case n2.V1.OFFICIAL:
                    return {
                        icon: (0, r.jsx)(ll.GlobeEarthIcon, { ...t }),
                        action: k.Ws.WebsiteLink,
                        title: es.intl.string(es.t.fOUKvg),
                    };
                case n2.V1.TWITTER:
                    return {
                        icon: (0, r.jsx)(li.XNeutralIcon, { ...t }),
                        action: k.Ws.XLink,
                        title: es.intl.string(es.t.INic4y),
                    };
                case n2.V1.YOUTUBE:
                    return {
                        action: k.Ws.YouTubeLink,
                        icon: (0, r.jsx)(la.YoutubeNeutralIcon, { ...t }),
                        title: es.intl.string(es.t.lNmxbE),
                    };
                case n2.V1.FACEBOOK:
                    return {
                        icon: (0, r.jsx)(lr.FacebookNeutralIcon, { ...t }),
                        action: k.Ws.FacebookLink,
                        title: es.intl.string(es.t.FjyREK),
                    };
                case n2.V1.INSTAGRAM:
                    return {
                        icon: (0, r.jsx)(ls.InstagramNeutralIcon, { ...t }),
                        action: k.Ws.InstagramLink,
                        title: es.intl.string(es.t["cgR+IK"]),
                    };
                case n2.V1.BLUESKY:
                    return {
                        icon: (0, r.jsx)(lo.BlueskyNeutralIcon, { ...t }),
                        action: k.Ws.BlueskyLink,
                        title: es.intl.string(es.t["D/PHq5"]),
                    };
                case n2.V1.REDDIT:
                    return {
                        icon: (0, r.jsx)(lc.RedditNeutralIcon, { ...t }),
                        action: k.Ws.RedditLink,
                        title: es.intl.string(es.t["Hgb+fc"]),
                    };
                case n2.V1.TWITCH:
                    return {
                        icon: (0, r.jsx)(lu.TwitchNeutralIcon, { ...t }),
                        action: k.Ws.TwitchLink,
                        title: es.intl.string(es.t["7xtz4G"]),
                    };
                case n2.V1.ITCH:
                    return {
                        icon: (0, r.jsx)(ld.ItchNeutralIcon, { ...t }),
                        action: k.Ws.ItchLink,
                        title: es.intl.string(es.t.nOrtg9),
                    };
                case n2.V1.WIKIA:
                    return {
                        icon: (0, r.jsx)(lm.FandomNeutralIcon, { ...t }),
                        action: k.Ws.FandomLink,
                        title: es.intl.string(es.t.xDtQAQ),
                    };
                case n2.V1.IPHONE:
                case n2.V1.IPAD:
                    return {
                        icon: (0, r.jsx)(lh.AppleNeutralIcon, { ...t }),
                        action: k.Ws.AppStoreLink,
                        title: es.intl.string(es.t.LVy7Ug),
                    };
                case n2.V1.ANDROID:
                    return {
                        icon: (0, r.jsx)(lg.GooglePlayNeutralIcon, { ...t }),
                        action: k.Ws.GooglePlayStoreLink,
                        title: es.intl.string(es.t.V6rllO),
                    };
                case n2.V1.ROBLOX:
                    return {
                        icon: (0, r.jsx)(lx.RobloxNeutralIcon, { ...t }),
                        action: k.Ws.RobloxStoreLink,
                        title: es.intl.string(es.t["pJ+P+h"]),
                    };
                default:
                    throw Error("Unknown website category");
            }
        })(t, lj),
        c = s.useCallback(() => {
            (n(i), l(t.url));
        }, [i, l, n, t.url]);
    return (0, r.jsx)(J.m, {
        text: o,
        children: (0, r.jsx)(tG.D, { onClick: c, className: lp.y, title: o, children: a }),
    });
}
var lI = n(31300),
    lb = n(646270),
    lN = n(802516),
    lE = n(22363),
    ly = n(418524);
let lA = {
    [n9.Y.DESKTOP]: lI.ScreenIcon,
    mobile: lb.MobilePhoneIcon,
    [n9.Y.XBOX]: lN.XboxNeutralIcon,
    [n9.Y.PLAYSTATION]: lE.PlaystationNeutralIcon,
    [n9.Y.NINTENDO]: ly.NintendoSwitchNeutralIcon,
    [n9.Y.ROBLOX]: lx.RobloxNeutralIcon,
};
function lC(e) {
    let { platform: t } = e,
        n = (function (e) {
            switch (e) {
                case n9.Y.DESKTOP:
                    return es.intl.string(es.t.KT6uCJ);
                case "mobile":
                    return es.intl.string(es.t["0DvssQ"]);
                case n9.Y.XBOX:
                    return es.intl.string(es.t.DDWUJp);
                case n9.Y.PLAYSTATION:
                    return es.intl.string(es.t.fzMz2s);
                case n9.Y.NINTENDO:
                    return es.intl.string(es.t.AMW8je);
                case n9.Y.ROBLOX:
                    return es.intl.string(es.t.MPURhG);
            }
        })(t),
        l = lA[t];
    return (0, r.jsx)(
        J.m,
        {
            text: n,
            ariaHidden: !0,
            children: (0, r.jsx)("span", { role: "img", "aria-label": n, children: (0, r.jsx)(l, { size: "xs" }) }),
        },
        t,
    );
}
var lk = n(424994),
    lS = n(623828);
function lL() {
    return (0, r.jsx)(Y.E, { variant: "body-sm/normal", color: "text-subtle", children: es.intl.string(es.t.GruYxV) });
}
let lR = function () {
    let { game: e } = W(),
        t = s.useMemo(() => e.genres.map(t0.du).join(", "), [e]),
        n = e.getCompanyByRole(n1.wk.PUBLISHER),
        l = e.getCompanyByRole(n1.wk.DEVELOPER),
        i = n.map((e) => e.name).join(", "),
        a = l.map((e) => e.name).join(", "),
        o = e.firstReleaseDate,
        c = s.useMemo(() => {
            let t = new Set(e.platforms);
            (t.has(n9.Y.MACOS) || t.has(n9.Y.LINUX)) && t.add(n9.Y.DESKTOP);
            let n = t.has(n9.Y.IOS) || t.has(n9.Y.ANDROID);
            return n5.filter((e) => ("mobile" === e ? n : t.has(e)));
        }, [e.platforms]),
        u = s.useMemo(() => {
            let t = e.websites.filter((e) => {
                    let { category: t } = e;
                    return n2.pF.includes(t) && !n6.has(t);
                }),
                n = Object.values(n8)
                    .map((t) => n3(e, t))
                    .filter(eN.Vq);
            return t.sort((e, t) => n2.pF.indexOf(e.category) - n2.pF.indexOf(t.category)).concat(n);
        }, [e]),
        d = !(0, tu.uJ)(t),
        m = !(0, tu.uJ)(i),
        h = !(0, tu.uJ)(a),
        g = !(0, tu.uJ)(o),
        x = c.length > 0,
        f = u.length > 0 && !u.every((e) => (0, tu.uJ)(e.url));
    return (0, r.jsxs)("div", {
        className: lS.uW,
        children: [
            (0, r.jsx)("div", {
                className: lS.Gf,
                children: (0, r.jsx)(ts.D, {
                    variant: "body-md/medium",
                    color: "text-subtle",
                    children: es.intl.string(es.t["7OjmmH"]),
                }),
            }),
            (0, r.jsxs)("div", {
                className: lS.kL,
                children: [
                    (0, r.jsxs)("div", {
                        className: lS.J1,
                        children: [
                            (0, r.jsx)(Y.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children:
                                    1 !== e.genres.length ? es.intl.string(es.t.pDgwYB) : es.intl.string(es.t.mjFKqn),
                            }),
                            d
                                ? (0, r.jsx)(Y.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      className: lS.Gu,
                                      children: t,
                                  })
                                : (0, r.jsx)(lL, {}),
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: lS.J1,
                        children: [
                            (0, r.jsx)(Y.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: 1 !== n.length ? es.intl.string(es.t.Hc7Enk) : es.intl.string(es.t["4Byy/G"]),
                            }),
                            m
                                ? (0, r.jsx)(Y.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      className: lS.Gu,
                                      children: i,
                                  })
                                : (0, r.jsx)(lL, {}),
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: lS.J1,
                        children: [
                            (0, r.jsx)(Y.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: 1 !== l.length ? es.intl.string(es.t.KATEJB) : es.intl.string(es.t.na3PT0),
                            }),
                            h
                                ? (0, r.jsx)(Y.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      className: lS.Gu,
                                      children: a,
                                  })
                                : (0, r.jsx)(lL, {}),
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: lS.J1,
                        children: [
                            (0, r.jsx)(Y.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: es.intl.string(es.t.H3mPDT),
                            }),
                            g
                                ? (0, r.jsx)(Y.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      className: lS.Gu,
                                      children: nR.i$(new Date(o), "LL"),
                                  })
                                : (0, r.jsx)(lL, {}),
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: lS.J1,
                        children: [
                            (0, r.jsx)(Y.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: c.length > 1 ? es.intl.string(es.t.PNqxNe) : es.intl.string(es.t["UxAag+"]),
                            }),
                            x
                                ? (0, r.jsx)("div", {
                                      className: lS.Gu,
                                      children: c.map((e) => (0, r.jsx)(lC, { platform: e }, e)),
                                  })
                                : (0, r.jsx)(lL, {}),
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: lS.J1,
                        children: [
                            (0, r.jsx)(Y.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: es.intl.string(es.t["Oj3o1/"]),
                            }),
                            f
                                ? (0, r.jsx)("div", {
                                      className: lS.Gu,
                                      children: u.map((e) => (0, r.jsx)(lv, { website: e }, e.url)),
                                  })
                                : (0, r.jsx)(lL, {}),
                        ],
                    }),
                    (0, r.jsxs)("div", {
                        className: lS.J1,
                        children: [
                            (0, r.jsx)(Y.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                children: es.intl.string(es.t["BwQ+9e"]),
                            }),
                            (0, r.jsx)(Y.E, {
                                variant: "body-sm/normal",
                                color: "text-subtle",
                                className: lS.Gu,
                                children: es.intl.format(es.t.XPFZVl, { igdbLink: lk.s8 }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, r.jsx)("div", { className: lS.OQ, children: (0, r.jsx)(ln, {}) }),
        ],
    });
};
var lT = n(141628),
    lM = n(289363),
    lO = n(793919);
function lw() {
    return (0, r.jsxs)("div", {
        "aria-hidden": !0,
        className: lO.uW,
        children: [
            (0, r.jsx)(tm.Ay, { className: lO.dU, width: "30%" }),
            (0, r.jsxs)(tm.qT, {
                className: lO.nV,
                children: [
                    (0, r.jsx)("div", { className: lO.sB, children: (0, r.jsx)(lM.default, { isLoading: !0 }) }),
                    (0, r.jsxs)("div", {
                        className: lO.hQ,
                        children: [
                            (0, r.jsxs)("div", {
                                className: lO.Yv,
                                children: [(0, r.jsx)(tm.Ay, { width: "55%" }), (0, r.jsx)(tm.Ay, { width: "85%" })],
                            }),
                            (0, r.jsx)(tm.pv, {}),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function lP(e) {
    let { analyticsLocations: t } = e,
        {
            trackAction: n,
            fetchedAuthorization: l,
            hasAlreadyLinked: i,
            canStartAuthorization: a,
            startAuthorization: o,
            connectionApp: c,
            hasOfficialApplication: u,
            officialApplicationFetchFailed: d,
        } = W(),
        h = (0, m.bG)([G.default], () => G.default.getCurrentUser()),
        g = s.useCallback(() => {
            (n(k.Ws.LinkAccount), o({ analyticsLocations: t }));
        }, [n, o, t]);
    return !u || d || null == h
        ? null
        : null == c || (a && !l)
          ? (0, r.jsx)(lw, {})
          : !a || i
            ? null
            : (0, r.jsxs)("div", {
                  className: lO.uW,
                  children: [
                      (0, r.jsx)(ts.D, {
                          className: lO.Gf,
                          variant: "body-md/medium",
                          color: "text-subtle",
                          children: es.intl.string(es.t["VDAhr+"]),
                      }),
                      (0, r.jsxs)("div", {
                          className: lO.kL,
                          children: [
                              (0, r.jsx)("div", {
                                  className: lO.sB,
                                  children: (0, r.jsx)(lM.default, { application: c }),
                              }),
                              (0, r.jsxs)("div", {
                                  className: lO.hQ,
                                  children: [
                                      (0, r.jsxs)("div", {
                                          className: lO.FS,
                                          children: [
                                              (0, r.jsx)(ts.D, {
                                                  variant: "heading-sm/semibold",
                                                  color: "text-default",
                                                  children: es.intl.formatToPlainString(es.t.hUbQT2, {
                                                      gameName: c.name,
                                                  }),
                                              }),
                                              (0, r.jsx)(Y.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-muted",
                                                  children: es.intl.string(es.t["JKqu+4"]),
                                              }),
                                          ],
                                      }),
                                      (0, r.jsx)(K.$, {
                                          variant: "secondary",
                                          icon: lT.ExperimentalGameControllerLinkIcon,
                                          text: es.intl.string(es.t.jynBQ5),
                                          onClick: g,
                                          fullWidth: !0,
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  ],
              });
}
var lD = n(80687),
    lV = n(248643),
    lG = n(256905),
    l_ = n(383055),
    lW = n(191096),
    lF = n(90721),
    lU = n(371794),
    lY = n(534573),
    lB = n(635377);
let lz = new (n.n(lB)())({ max: 100 });
function lH() {
    let e = new Map();
    return (lz.forEach((t, n) => e.set(n, t)), e);
}
var lX = n(342857);
function lK(e, t) {
    return (0, lY.Ec)(e, { size: t, keepAspectRatio: !0, format: tc.QB ? "webp" : null });
}
let l$ = s.memo(function (e) {
    let { url: t, size: n, alt: l, className: i, ...a } = e,
        { dimensions: o, recordDimensions: c } = (function () {
            let [e, t] = s.useState(lH);
            return {
                dimensions: e,
                recordDimensions: s.useCallback(
                    (e, n) => {
                        let l = (function (e, t) {
                            if (
                                !Number.isFinite(e.width) ||
                                !Number.isFinite(e.height) ||
                                e.width <= 0 ||
                                e.height <= 0
                            )
                                return;
                            if (null == t) return e;
                            let n = t / Math.max(e.width, e.height);
                            return {
                                width: Math.max(1, Math.round(e.width * n)),
                                height: Math.max(1, Math.round(e.height * n)),
                            };
                        })(n, void 0);
                        if (null == l) return;
                        let i = lz.get(e) ?? l;
                        (lz.set(e, i),
                            t((t) => {
                                let n = t.get(e);
                                return n?.width === i.width && n.height === i.height ? t : new Map(t).set(e, i);
                            }));
                    },
                    [void 0],
                ),
            };
        })(),
        d = o.get(t),
        m = null != d && d.height > d.width,
        h = s.useCallback(
            (e) => {
                null != e &&
                    0 !== e.naturalWidth &&
                    0 !== e.naturalHeight &&
                    c(t, { width: e.naturalWidth, height: e.naturalHeight });
            },
            [t, c],
        ),
        g = s.useCallback((e) => h(e.currentTarget), [h]);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            m && (0, r.jsx)("img", { ...a, src: lK(t, 106), className: lX.cL, alt: "", draggable: !1 }),
            (0, r.jsx)("img", {
                ...a,
                ref: h,
                src: lK(t, n),
                className: u()(i, lX.Sl, m && lX.F1),
                "data-portrait": m || void 0,
                alt: l,
                onLoad: g,
            }),
        ],
    });
});
var lJ = n(140128);
function lq(e) {
    let { item: t, index: n } = e;
    return `${n}-${t.url}`;
}
let lQ = s.memo(function (e) {
        let { item: t, index: n, isSelected: l, isPlaying: i, onSelect: a, gameName: o, listItemProps: c } = e,
            d = s.useCallback(() => a(n), [a, n]),
            m = c?.tabIndex;
        return (0, r.jsx)(tG.D, {
            ...c,
            className: u()(lJ.JS, l && lJ.Y4),
            onClick: d,
            children: (0, r.jsxs)("div", {
                className: lJ.ub,
                children: [
                    (0, r.jsx)("div", {
                        className: lJ.kV,
                        children: (0, r.jsx)(l$, {
                            url: "VIDEO" === t.type ? (t.poster ?? t.url) : t.url,
                            size: 106,
                            className: lJ.xn,
                            alt: es.intl.formatToPlainString(es.t.COYYrn, { game: o }),
                            loading: "lazy",
                            decoding: "async",
                            draggable: !1,
                        }),
                    }),
                    "VIDEO" === t.type &&
                        (0, r.jsx)("div", {
                            className: lJ.UZ,
                            children: (0, r.jsx)(lD.D, { playing: l && i, size: "sm", tabIndex: m }),
                        }),
                ],
            }),
        });
    }),
    lZ = s.memo(function (e) {
        let {
                item: t,
                reducedMotion: n,
                autoPlay: l,
                videoRef: i,
                mediaPlayerRef: a,
                onPlay: o,
                onPause: c,
                onFullscreenChange: u,
            } = e,
            d = s.useRef(null);
        return (
            (0, lF.A)({ videoRef: i, canvasRef: d, enabled: !n }),
            (0, r.jsxs)(r.Fragment, {
                children: [
                    !n && (0, r.jsx)("canvas", { ref: d, className: lJ.HW, "aria-hidden": "true" }),
                    (0, r.jsx)("div", {
                        className: lJ.tN,
                        children: (0, r.jsx)(lV.A, {
                            src: t.url,
                            poster: t.poster ?? "",
                            width: t.width ?? 1920,
                            height: t.height ?? 1080,
                            naturalWidth: t.width ?? 1920,
                            naturalHeight: t.height ?? 1080,
                            maxWidth: 1 / 0,
                            maxHeight: 1 / 0,
                            autoPlay: l,
                            autoMute: !0,
                            useFullWidth: !0,
                            responsive: !0,
                            renderLinkComponent: l_.bU,
                            onPlay: o,
                            onPause: c,
                            onFullscreenChange: u,
                            mediaPlayerClassName: lJ.T9,
                            videoRef: i,
                            mediaPlayerRef: a,
                        }),
                    }),
                ],
            })
        );
    });
function l0() {
    let { game: e, trackAction: t } = W(),
        [n, l] = s.useState(0),
        [i, a] = s.useState(null),
        [o, c] = s.useState(e.screenshotUrls),
        d = s.useRef(null),
        h = s.useRef(null),
        g = (0, m.bG)([tq.Ay], () => tq.Ay.useReducedMotion),
        { obscured: x } = (0, lW.I3)();
    o !== e.screenshotUrls && (c(e.screenshotUrls), l(0));
    let f = s.useMemo(() => {
            let t = (e.trailers ?? []).map((e) => {
                    let t = (0, lU.YE)(e.application_id, e.id, e.width, "mp4");
                    return {
                        url: t,
                        proxyUrl: t,
                        poster: (0, lU.YE)(e.application_id, e.id, e.width, "webp"),
                        type: "VIDEO",
                        width: e.width,
                        height: e.height,
                    };
                }),
                n = (e.screenshotUrls ?? []).map((e) => ({ url: e, type: "IMAGE" }));
            return [...t, ...n];
        }, [e.trailers, e.screenshotUrls]),
        p = s.useMemo(() => f.map((e, t) => ({ item: e, index: t })), [f]),
        j = f.length > 0 ? Math.min(n, f.length - 1) : 0,
        v = f[j],
        I = v?.type === "VIDEO",
        b = s.useCallback(
            (e) => {
                let t = f[j],
                    n = f[e];
                (t?.type === "IMAGE" && n?.type === "IMAGE" && t.url !== n.url ? a(t.url) : a(null), l(e));
            },
            [f, j],
        ),
        [N, E] = s.useState(!1),
        y = s.useRef(null),
        A = s.useCallback(() => {
            t(I ? k.Ws.ClickTrailer : k.Ws.ClickImage);
            let e = d.current,
                n = y.current,
                i = null != e && !e.paused,
                a = e?.muted ?? !0,
                r = e?.currentTime ?? 0;
            n?.setPlay(!1);
            let s = f.map((e, t) => {
                if ("VIDEO" === e.type) {
                    let n = t === j;
                    return { ...e, autoPlay: !!n && i, autoMute: !n || a, initialTimeSec: n ? r : void 0, videoRef: h };
                }
                return e;
            });
            (0, lG.R)({
                items: s,
                startingIndex: j,
                shouldHideMediaOptions: !0,
                location: "GameProfileMedia",
                onIndexChange: l,
                onClose: () => {
                    let e = h.current,
                        t = y.current,
                        n = null != e ? !e.paused : i;
                    (e?.pause(),
                        null != t && null != e
                            ? (t.setTime(e.currentTime, !1), n && t.setPlay(!0), t.setMuted(e.muted))
                            : n && t?.setPlay(!0),
                        E(n));
                },
            });
        }, [t, f, j, I]),
        C = s.useCallback(() => E(!0), []),
        S = s.useCallback(() => E(!1), []),
        L = s.useCallback(() => a(null), []),
        R = s.useCallback(
            (e) => {
                e && A();
            },
            [A],
        );
    return 0 === f.length
        ? null
        : (0, r.jsxs)("div", {
              className: lJ.kL,
              children: [
                  I
                      ? (0, r.jsx)("div", {
                            className: lJ.ND,
                            children: (0, r.jsx)(
                                lZ,
                                {
                                    item: v,
                                    reducedMotion: g,
                                    autoPlay: !g && !x,
                                    videoRef: d,
                                    mediaPlayerRef: y,
                                    onPlay: C,
                                    onPause: S,
                                    onFullscreenChange: R,
                                },
                                `${j}-${v.url}`,
                            ),
                        })
                      : (0, r.jsxs)("div", {
                            className: lJ.wp,
                            children: [
                                null != i &&
                                    !g &&
                                    (0, r.jsx)(
                                        "div",
                                        {
                                            className: lJ.Jy,
                                            onAnimationEnd: L,
                                            children: (0, r.jsx)(l$, { url: i, size: 900, className: lJ.c8, alt: "" }),
                                        },
                                        i,
                                    ),
                                (0, r.jsx)("div", { className: lJ.QN }),
                                (0, r.jsx)(tG.D, {
                                    className: lJ.gv,
                                    onClick: A,
                                    children: (0, r.jsx)("div", {
                                        className: lJ.cs,
                                        children: (0, r.jsx)(
                                            l$,
                                            {
                                                url: v.url,
                                                size: 900,
                                                className: u()(lJ.c8, lJ.Jf),
                                                alt: es.intl.formatToPlainString(es.t.COYYrn, { game: e.name }),
                                            },
                                            v.url,
                                        ),
                                    }),
                                }),
                            ],
                        }),
                  (0, r.jsx)(no.A, {
                      gap: "xs",
                      iconButtonSize: "sm",
                      items: p,
                      getItemKey: lq,
                      renderItem: (t, n) => {
                          let { item: l, index: i } = t;
                          return (0, r.jsx)(
                              lQ,
                              {
                                  item: l,
                                  index: i,
                                  isPlaying: N,
                                  isSelected: i === j,
                                  onSelect: b,
                                  gameName: e.name,
                                  listItemProps: n,
                              },
                              `${i}-${l.url}`,
                          );
                      },
                  }),
              ],
          });
}
var l1 = n(49381),
    l2 = n(223273);
function l4(e, t, n) {
    if (null == e || null == t || t < 10) return l2.vI.NO_USER_REVIEWS;
    if (e >= 80)
        return t < 50 * !n
            ? l2.vI.POSITIVE
            : t < (n ? 100 : 500) || e < 95
              ? l2.vI.VERY_POSITIVE
              : l2.vI.OVERWHELMINGLY_POSITIVE;
    if (e >= 70) return l2.vI.MOSTLY_POSITIVE;
    if (e >= 40) return l2.vI.MIXED;
    if (e >= 20) return l2.vI.MOSTLY_NEGATIVE;
    else if (t < 50 * !n) return l2.vI.NEGATIVE;
    else if (t < (n ? 100 : 500)) return l2.vI.VERY_NEGATIVE;
    return l2.vI.OVERWHELMINGLY_NEGATIVE;
}
var l8 = n(792216);
let l6 = {
    appStore: { getTitle: () => es.intl.string(es.t.LVy7Ug), action: k.Ws.AppStoreReviews },
    googlePlay: { getTitle: () => es.intl.string(es.t.V6rllO), action: k.Ws.GooglePlayReviews },
};
function l3(e) {
    switch (e) {
        case l2.vI.NO_USER_REVIEWS:
            return "text-subtle";
        case l2.vI.OVERWHELMINGLY_POSITIVE:
        case l2.vI.VERY_POSITIVE:
        case l2.vI.POSITIVE:
        case l2.vI.MOSTLY_POSITIVE:
            return "steam-review-text-positive";
        case l2.vI.MIXED:
            return "steam-review-text-mixed";
        case l2.vI.MOSTLY_NEGATIVE:
        case l2.vI.NEGATIVE:
        case l2.vI.VERY_NEGATIVE:
        case l2.vI.OVERWHELMINGLY_NEGATIVE:
            return "steam-review-text-negative";
        default:
            return "text-subtle";
    }
}
var l9 =
        (((a = {})[(a.MIGHTY = 1)] = "MIGHTY"),
        (a[(a.STRONG = 2)] = "STRONG"),
        (a[(a.FAIR = 3)] = "FAIR"),
        (a[(a.WEAK = 4)] = "WEAK"),
        a),
    l5 = n(778591);
function l7(e) {
    let { rating: t, strokeColor: n } = e,
        l = 2 * Math.PI * 16,
        i = Math.min(Math.max(t, 0), 100) / 100,
        a = i * l;
    return (0, r.jsx)("svg", {
        width: 30,
        height: 30,
        viewBox: "0 0 36 36",
        style: { transform: `rotate(${((1 - i) * 360) / 2}deg)` },
        children: (0, r.jsx)("circle", {
            r: 16,
            cx: 18,
            cy: 18,
            fill: "none",
            stroke: n,
            strokeWidth: 2 / (30 / 36),
            strokeDasharray: `${a} ${l - a}`,
        }),
    });
}
var ie = n(315189);
let it = { appStore: lh.AppleNeutralIcon, googlePlay: lg.GooglePlayNeutralIcon };
function il(e) {
    let { review: t } = e,
        { trackAction: n } = W(),
        l = (0, lf.A)(),
        i = it[t.key],
        { action: a, url: o } = t,
        c = s.useCallback(() => {
            (n(a), l(o));
        }, [a, l, n, o]);
    return (0, r.jsx)(tG.D, {
        onClick: c,
        className: ie.nf,
        role: "link",
        "aria-label": t.accessibilityLabel,
        children: (0, r.jsxs)("div", {
            className: ie.tF,
            children: [
                (0, r.jsxs)("div", {
                    className: ie.hU,
                    children: [
                        (0, r.jsx)(i, { size: "sm", color: eT.A.colors.ICON_STRONG.css }),
                        (0, r.jsx)(ts.D, { variant: "heading-xs/medium", color: "text-strong", children: t.title }),
                    ],
                }),
                (0, r.jsxs)("div", {
                    className: ie.nK,
                    children: [
                        (0, r.jsx)(Y.E, {
                            variant: "body-xs/medium",
                            color: "text-strong",
                            className: ie.yX,
                            children: t.ratingText,
                        }),
                        (0, r.jsx)(Y.E, {
                            variant: "body-xs/medium",
                            color: "text-subtle",
                            children: t.ratingCountText,
                        }),
                    ],
                }),
            ],
        }),
    });
}
function ii(e) {
    let { url: t, title: n, rating: l, ratingCount: i, tooltipVariant: a = "all" } = e,
        { trackAction: o } = W(),
        c = (0, lf.A)(),
        u = l4(l, i, "recent" === a),
        d = l3(u),
        m = s.useCallback(() => {
            (o(k.Ws.SteamReviews), c(t));
        }, [c, o, t]);
    return (0, r.jsx)(tG.D, {
        onClick: m,
        className: ie.nf,
        role: "link",
        "aria-label": es.intl.string(es.t.YNC5Di),
        children: (0, r.jsxs)("div", {
            className: ie.tF,
            children: [
                (0, r.jsxs)("div", {
                    className: ie.hU,
                    children: [
                        (0, r.jsx)(l1.SteamNeutralIcon, { size: "sm", color: eT.A.colors.ICON_STRONG.css }),
                        (0, r.jsx)(ts.D, { variant: "heading-xs/medium", color: "text-strong", children: n }),
                    ],
                }),
                (0, r.jsx)(
                    J.m,
                    {
                        text:
                            u === l2.vI.NO_USER_REVIEWS
                                ? es.intl.string(es.t.CLMt8J)
                                : es.intl
                                      .format(
                                          "recent" === a
                                              ? es.t.TzvC0k
                                              : "localized" === a
                                                ? es.t.EOfrwm
                                                : es.t["lzANJ/"],
                                          { rating: l, rating_count: i?.toLocaleString() },
                                      )
                                      .toString(),
                        children: (0, r.jsxs)("div", {
                            className: ie.nK,
                            children: [
                                (0, r.jsx)(Y.E, {
                                    variant: "body-xs/medium",
                                    color: d,
                                    className: ie.yX,
                                    children: (function (e) {
                                        switch (e) {
                                            case l2.vI.NO_USER_REVIEWS:
                                                return es.intl.string(es.t.CLMt8J);
                                            case l2.vI.OVERWHELMINGLY_POSITIVE:
                                                return es.intl.string(es.t["75sx1S"]);
                                            case l2.vI.VERY_POSITIVE:
                                                return es.intl.string(es.t["EkOVg+"]);
                                            case l2.vI.POSITIVE:
                                                return es.intl.string(es.t.ZUkFtr);
                                            case l2.vI.MOSTLY_POSITIVE:
                                                return es.intl.string(es.t.M7Z09a);
                                            case l2.vI.MIXED:
                                                return es.intl.string(es.t.c8yuHR);
                                            case l2.vI.MOSTLY_NEGATIVE:
                                                return es.intl.string(es.t.H0MSjG);
                                            case l2.vI.NEGATIVE:
                                                return es.intl.string(es.t.vpLrgz);
                                            case l2.vI.VERY_NEGATIVE:
                                                return es.intl.string(es.t["5spYuX"]);
                                            case l2.vI.OVERWHELMINGLY_NEGATIVE:
                                                return es.intl.string(es.t.A8uk5J);
                                            default:
                                                return null;
                                        }
                                    })(u),
                                }),
                                null != i &&
                                    u !== l2.vI.NO_USER_REVIEWS &&
                                    (0, r.jsx)(Y.E, {
                                        variant: "body-xs/medium",
                                        color: "text-subtle",
                                        children: es.intl
                                            .format(es.t.sgIoin, { rating_count: i.toLocaleString() })
                                            .toString(),
                                    }),
                            ],
                        }),
                    },
                    `open-steam-page-${a}`,
                ),
            ],
        }),
    });
}
function ia(e) {
    let { url: t } = e,
        { game: n, trackAction: l } = W(),
        { reviews: i } = n,
        a = i?.opencritic ?? { topCriticRating: void 0, topCriticRatingCount: void 0, tier: void 0 },
        o = a.tier,
        c = a.topCriticRating ?? -1,
        u = a.topCriticRatingCount ?? -1,
        d = (c <= 0 || u <= 0) && null == o,
        m = (0, lf.A)(),
        h = s.useCallback(() => {
            (l(k.Ws.OpenCriticReviews), m(t));
        }, [m, l, t]);
    return (0, r.jsx)(tG.D, {
        onClick: h,
        className: ie.nf,
        role: "link",
        "aria-label": es.intl.string(es.t.aLNBAw),
        children: (0, r.jsxs)("div", {
            className: ie.Ur,
            children: [
                (0, r.jsx)(ts.D, {
                    variant: "heading-xs/medium",
                    color: "text-strong",
                    children: es.intl.string(es.t["UxvER+"]),
                }),
                (0, r.jsxs)("div", {
                    className: ie.WA,
                    children: [
                        null != o ? (0, r.jsx)(ir, { tier: o }) : null,
                        null != o && c > 0 && u > 0 ? (0, r.jsx)(is, { rating: c, tier: o }) : null,
                        d
                            ? (0, r.jsx)(Y.E, {
                                  variant: "body-xs/medium",
                                  color: l3(l2.vI.NO_USER_REVIEWS),
                                  children: es.intl.string(es.t["0xYzpO"]),
                              })
                            : null,
                    ],
                }),
            ],
        }),
    });
}
function ir(e) {
    let { tier: t } = e,
        n = (function (e) {
            switch (e) {
                case l9.MIGHTY:
                    return es.intl.string(es.t.aZej2g);
                case l9.STRONG:
                    return es.intl.string(es.t.MLxnSg);
                case l9.FAIR:
                    return es.intl.string(es.t["3f19KA"]);
                case l9.WEAK:
                    return es.intl.string(es.t.jtVgSh);
            }
        })(t),
        l = (function (e) {
            switch (e) {
                case l9.MIGHTY:
                    return "https://cdn.discordapp.com/assets/content/35c42952234dc88292af091e1f0a5eb2189dbe0e40253245f51637c4ff587173.png";
                case l9.STRONG:
                    return "https://cdn.discordapp.com/assets/content/8d450a540daa7b1a93e760d85891273058b41ed329141c86dae484c23817e0bb.png";
                case l9.FAIR:
                    return "https://cdn.discordapp.com/assets/content/9008eb4e7484a2c84cc11e8dff3831398fedd2de795ebf7c70436fd747bab475.png";
                case l9.WEAK:
                    return "https://cdn.discordapp.com/assets/content/1538fd1d5a67d65aebc33a9b47ab87cafbd83433f31f064f8deba3f89104ac8f.png";
            }
        })(t);
    return (0, r.jsx)(
        J.m,
        {
            text: n,
            children: (0, r.jsx)("div", {
                className: ie.TE,
                children: (0, r.jsx)("img", { src: l, alt: n, width: 32, height: 32, draggable: !1 }),
            }),
        },
        "open-critic-tier",
    );
}
function is(e) {
    let { rating: t, tier: n } = e,
        { foregroundColor: l, backgroundColor: i } = (function (e) {
            let t = "";
            switch (e) {
                case l9.MIGHTY:
                    t = "#fc430a";
                    break;
                case l9.STRONG:
                    t = "#9e00b4";
                    break;
                case l9.FAIR:
                    t = "#4aa1ce";
                    break;
                case l9.WEAK:
                    t = "#80b06a";
            }
            return { foregroundColor: t, backgroundColor: "#2e2e2e" };
        })(n);
    return (0, r.jsx)(
        J.m,
        {
            text: es.intl.string(es.t.Ub4YR1),
            children: (0, r.jsxs)("div", {
                className: ie.TE,
                style: { backgroundColor: i },
                children: [
                    (0, r.jsx)(l7, { rating: t, strokeColor: l }),
                    (0, r.jsx)(Y.E, {
                        variant: "body-xs/semibold",
                        color: "text-overlay-light",
                        className: ie.ti,
                        children: Math.floor(t),
                    }),
                ],
            }),
        },
        "open-critic-rating",
    );
}
let io = function () {
    let { game: e } = W(),
        t = (0, l5.I)(e.id),
        n = e.opencriticUrl,
        {
            steamReview: l,
            showSteamReview: i,
            showRecentSteamReview: a,
            showLocalizedReview: o,
            primarySteamRating: c,
            primarySteamRatingCount: u,
            primarySteamTitleKey: d,
            mobileStoreReviews: m,
        } = s.useMemo(() => {
            let n = e.reviews?.steam,
                l = e.steamReleaseStatus !== l8.Y.RETIRED_ABANDONED && null != t,
                i = l4(n?.recentRating, n?.recentRatingCount, !0),
                a = l && i !== l2.vI.NO_USER_REVIEWS,
                r =
                    null != n &&
                    null != n.localizedRating &&
                    null != n.localizedRatingCount &&
                    null != n.ratingCount &&
                    n.localizedRatingCount >= 200 &&
                    n.ratingCount >= 2e3;
            return {
                steamReview: n,
                showSteamReview: l,
                showRecentSteamReview: a,
                showLocalizedReview: r,
                primarySteamRating: r ? n?.localizedRating : n?.rating,
                primarySteamRatingCount: r ? n?.localizedRatingCount : n?.ratingCount,
                primarySteamTitleKey: r ? es.t["aWb+V4"] : es.t["8e4LiB"],
                mobileStoreReviews: Object.entries(l6).flatMap((t) => {
                    var n;
                    let l,
                        i,
                        [a, r] = t,
                        s = e.reviews?.[a],
                        o = s?.rating,
                        c = s?.ratingCount;
                    if (null == o || null == c) return [];
                    let u = n3(e, n8[a]);
                    return null != u
                        ? [
                              ((n = u.url),
                              (l = r.getTitle()),
                              (i = new Intl.NumberFormat(es.intl.currentLocale, {
                                  minimumFractionDigits: 1,
                                  maximumFractionDigits: 1,
                              }).format(o)),
                              {
                                  key: a,
                                  url: n,
                                  title: l,
                                  ratingText: es.intl.format(es.t["zdL4/T"], { rating: i }).toString(),
                                  ratingCountText: es.intl.format(es.t.u1m2hs, { rating_count: c }).toString(),
                                  accessibilityLabel: es.intl
                                      .format(es.t["63jSRx"], { store: l, rating: i, rating_count: c })
                                      .toString(),
                                  action: r.action,
                              }),
                          ]
                        : [];
                }),
            };
        }, [e, t]),
        h =
            (e.steamReleaseStatus !== l8.Y.RETIRED_ABANDONED || m.length > 0) &&
            e.reviews?.opencritic != null &&
            null != e.opencriticUrl;
    return i || h || 0 !== m.length
        ? (0, r.jsxs)("div", {
              className: ie.uW,
              children: [
                  (0, r.jsx)("div", {
                      className: ie.Gf,
                      children: (0, r.jsx)(ts.D, {
                          variant: "body-md/medium",
                          color: "text-subtle",
                          children: es.intl.string(es.t.GaAQXP),
                      }),
                  }),
                  (0, r.jsxs)("div", {
                      className: ie.kL,
                      children: [
                          a && null != t
                              ? (0, r.jsx)("div", {
                                    className: ie.WH,
                                    children: (0, r.jsx)(ii, {
                                        url: t,
                                        title: es.intl.string(es.t.MQGNsN),
                                        rating: l?.recentRating,
                                        ratingCount: l?.recentRatingCount,
                                        tooltipVariant: "recent",
                                    }),
                                })
                              : null,
                          i && null != t
                              ? (0, r.jsx)("div", {
                                    className: ie.WH,
                                    children: (0, r.jsx)(ii, {
                                        url: t,
                                        title: es.intl.string(d),
                                        rating: c,
                                        ratingCount: u,
                                        tooltipVariant: o ? "localized" : "all",
                                    }),
                                })
                              : null,
                          m.map((e) =>
                              (0, r.jsx)("div", { className: ie.WH, children: (0, r.jsx)(il, { review: e }) }, e.key),
                          ),
                          h && null != n
                              ? (0, r.jsx)("div", { className: ie.WH, children: (0, r.jsx)(ia, { url: n }) })
                              : null,
                      ],
                  }),
              ],
          })
        : null;
};
var ic = n(969935),
    iu = n(722258),
    id = n(987421),
    im = n(561769),
    ih = n(484469),
    ig = n(682301);
let ix = [];
var ip = n(758836),
    ij = n(399872);
let iv = [0, 1, 2, 3, 4];
function iI(e) {
    return e.skuId;
}
function ib(e) {
    let { product: t, aspectRatio: n, listItemProps: l } = e,
        { skuId: i } = t,
        { flattenProductVariants: a, prioritizedCurrency: o, standalonePreview: c } = s.useContext(im.v3),
        { trackAction: u } = W(),
        d = s.useRef(null),
        m = s.useCallback(
            (e) => {
                (u(k.Ws.DiscordCollectiblesShopItem),
                    (d.current = e.currentTarget),
                    (0, iu.B)({
                        skuId: i,
                        analyticsLocations: [f.A.GAME_PROFILE],
                        analyticsSource: f.A.GAME_PROFILE,
                        returnRef: d,
                    }));
            },
            [u, i],
        ),
        h = s.useMemo(
            () => ({
                flattenProductVariants: a ?? !0,
                prioritizedCurrency: o,
                standalonePreview: c,
                productOverride: t,
            }),
            [a, o, c, t],
        );
    return (0, r.jsx)(im.v3.Provider, {
        value: h,
        children: (0, r.jsx)(id.A, {
            skuId: i,
            aspectRatio: n,
            cardClassName: ij.N,
            onClickCard: m,
            hideWishlistButton: !0,
            hidePrice: !0,
            hidePrimaryCTA: !0,
            hideSecondaryCTA: !0,
            listItemProps: l,
        }),
    });
}
function iN() {
    return (0, r.jsx)(ih.A, {});
}
function iE() {
    let { game: e, closeModal: t, trackAction: n } = W(),
        { products: l, isLoading: i } = (function (e) {
            let {
                    skuIds: t,
                    hasFetched: n,
                    isFetching: l,
                } = (function (e) {
                    let {
                        hasFetched: t,
                        isFetching: n,
                        skuIds: l,
                    } = (0, m.cf)([L.A], () => ({
                        hasFetched: null != e && L.A.hasShopCollectionBeenFetched(e),
                        isFetching: null != e && L.A.isShopCollectionFetching(e),
                        skuIds: null != e ? L.A.getShopCollectionSkuIds(e) : void 0,
                    }));
                    return (
                        (0, s.useEffect)(() => {
                            null == e || t || L.A.isShopCollectionFetching(e) || (0, nM.hd)(e);
                        }, [e, t]),
                        { skuIds: l ?? ix, hasFetched: t, isFetching: n }
                    );
                })(e),
                i = (0, ig.hv)(t, { flattenVariants: !0 }),
                a = (0, s.useMemo)(() => t.map((e) => i[e]?.product).filter((e) => null != e), [t, i]),
                r = t.some((e) => i[e]?.state === "loading");
            return { products: a, isLoading: null != e && (!n || l || (t.length > 0 && r)) };
        })(e.shopCollectionIds?.[0]),
        a = s.useCallback(() => {
            (n(k.Ws.DiscordCollectiblesShop),
                t(),
                (0, ic.Cz)({
                    analyticsLocations: [f.A.GAME_PROFILE],
                    analyticsSource: f.A.GAME_PROFILE,
                    tab: ip.G2.CATALOG,
                }));
        }, [n, t]);
    return i
        ? (0, r.jsx)(tA, {
              showViewAllSkeleton: !0,
              skeletonTitleWidth: 118,
              children: (0, r.jsx)(nh.A, { children: iv.map((e) => (0, r.jsx)(iN, {}, e)) }),
          })
        : 0 === l.length
          ? null
          : (0, r.jsx)(tC, {
                title: es.intl.string(es.t["5DYPT8"]),
                onClickViewAll: a,
                children: (0, r.jsx)(no.A, {
                    gap: "md",
                    items: l,
                    getItemKey: iI,
                    renderItem: (e, t) => (0, r.jsx)(ib, { product: e, listItemProps: t }, e.skuId),
                }),
            });
}
var iy = n(459778),
    iA = n(58637),
    iC = n(987070);
let ik = { "--custom-similar-games-per-page": 8, "--custom-cover-min-width": "60px" };
function iS(e) {
    return e.id;
}
function iL(e) {
    let { game: t, listItemProps: n } = e,
        { navigateToGame: l, trackAction: i } = W(),
        { shouldOpenGameProfile: a, gameId: o } = (0, iy.Ay)({
            gameId: t.id,
            source: k.GameProfileSources.SimilarGames,
        }),
        c = s.useCallback(() => {
            (i(k.Ws.ClickSimilarGame, { similarGameId: t.id }),
                a && null != o && l(o, k.GameProfileSources.SimilarGames));
        }, [t.id, o, i, a, l]);
    return (0, r.jsx)(J.m, {
        text: t.name,
        ariaHidden: !0,
        children: (0, r.jsx)(tG.D, {
            ...n,
            className: iC.Nr,
            onClick: c,
            "aria-label": es.intl.formatToPlainString(es.t["8QLQB+"], { gameName: t.name }),
            children: (0, r.jsx)(t1.Ay, {
                game: t,
                className: iC.xe,
                size: t1.wu.SMALL,
                imageSize: 256,
                loadingPlaceholder: (0, r.jsx)(t1.gr, { className: iC.uz }),
            }),
        }),
    });
}
function iR() {
    let { game: e } = W(),
        t = e.id,
        { isFetching: n, similarGames: l } = (0, iA.A)(t);
    return n
        ? (0, r.jsx)(tA, {
              showViewAllSkeleton: !1,
              skeletonTitleWidth: 124,
              children: (0, r.jsx)("div", {
                  className: iC.XG,
                  style: ik,
                  children: (0, r.jsx)(nh.A, {
                      children: eK()
                          .range(0, 8)
                          .map((e) => (0, r.jsx)(t1.gr, { className: iC.aZ }, e)),
                  }),
              }),
          })
        : 0 === l.length
          ? null
          : (0, r.jsx)(tC, {
                title: es.intl.string(es.t["6rLyQB"]),
                children: (0, r.jsx)("div", {
                    className: iC.XG,
                    style: ik,
                    children: (0, r.jsx)(no.A, {
                        gap: "md",
                        items: l,
                        getItemKey: iS,
                        itemClassName: iC.cW,
                        renderItem: (e, t) => (0, r.jsx)(iL, { game: e, listItemProps: t }, e.id),
                    }),
                }),
            });
}
n(667532);
var iT = n(853022);
let iM = new Set(["1402418703554842694", "356877880938070016"]),
    iO = [n2.V1.EPICGAMES, n2.V1.STEAM, n2.V1.ROBLOX, n2.V1.BATTLENET, n2.V1.RIOT, n2.V1.MINECRAFT];
function iw(e) {
    return (0, r.jsx)(K.$, { ...e, variant: "secondary", fullWidth: !0, role: "link" });
}
var iP = n(349361),
    iD = n(422688),
    iV = n(505200),
    iG = n(695250);
let i_ = function (e) {
    switch (e.category) {
        case n2.V1.STEAM:
            return {
                icon: l1.SteamNeutralIcon,
                text: es.intl.string(es.t.FsANs4),
                ariaLabel: es.intl.string(es.t["P+ePTG"]),
                action: k.Ws.SteamStoreLink,
                url: e.url,
            };
        case n2.V1.EPICGAMES:
            return {
                icon: iP.EpicGamesNeutralIcon,
                text: es.intl.string(es.t.ZbBMHa),
                ariaLabel: es.intl.string(es.t.BwX0UW),
                action: k.Ws.EpicStoreLink,
                url: e.url,
            };
        case n2.V1.ROBLOX:
            return {
                icon: lx.RobloxNeutralIcon,
                text: es.intl.string(es.t["pJ+P+h"]),
                ariaLabel: es.intl.string(es.t.tYxpdf),
                action: k.Ws.RobloxStoreLink,
                url: e.url,
            };
        case n2.V1.BATTLENET:
            return {
                icon: iD.BattlenetNeutralIcon,
                text: es.intl.string(es.t["A7grp+"]),
                ariaLabel: es.intl.string(es.t.x9at20),
                action: k.Ws.BattlenetStoreLink,
                url: e.url,
            };
        case n2.V1.RIOT:
            return {
                icon: iV.RiotGamesNeutralIcon,
                text: es.intl.string(es.t.h6MapL),
                ariaLabel: es.intl.string(es.t["528nvc"]),
                action: k.Ws.RiotStoreLink,
                url: e.url,
            };
        case n2.V1.MINECRAFT:
            return {
                icon: iG.MinecraftNeutralIcon,
                text: es.intl.string(es.t["HZbmO+"]),
                ariaLabel: es.intl.string(es.t.WWTqYn),
                action: k.Ws.MinecraftStoreLink,
                url: e.url,
            };
        case "XBOX_GAME_PASS":
            return {
                icon: lN.XboxNeutralIcon,
                text: es.intl.string(es.t["QpN/Iz"]),
                ariaLabel: es.intl.string(es.t["8JZmmF"]),
                action: k.Ws.XboxGamePassStoreLink,
                url: e.url,
            };
    }
    return null;
};
var iW = n(242216);
function iF(e) {
    let t,
        n,
        l,
        i,
        a,
        r =
            ((t = (0, l5.I)(e?.id)),
            (n = (function (e) {
                if (null == e) return null;
                let t = e.thirdPartySkus.find((e) => e.distributor === e9.d3x.XBOX_GAME_PASS && !(0, tu.uJ)(e.id));
                return t?.id == null ? null : (0, iT.jA)(t.id);
            })(e)),
            (l = e?.id),
            (i = e?.websites),
            (a = e?.steamReleaseStatus),
            s.useMemo(() => {
                if ((null == i && null == n) || null == l) return [];
                let e =
                    i?.filter(
                        (e) =>
                            (e.category !== n2.V1.EPICGAMES || !!iM.has(l)) &&
                            (e.category !== n2.V1.STEAM || a !== l8.Y.RETIRED_ABANDONED) &&
                            iO.includes(e.category),
                    ) ?? [];
                null == t ||
                    a === l8.Y.RETIRED_ABANDONED ||
                    e.some((e) => e.category === n2.V1.STEAM) ||
                    e.push({ category: n2.V1.STEAM, url: t });
                let r = e.sort((e, t) => (e.category === n2.V1.STEAM ? -1 : +(t.category === n2.V1.STEAM)));
                return (null != n && r.unshift({ category: "XBOX_GAME_PASS", url: n }), r);
            }, [t, i, l, a, n]));
    return { storeWebsites: r, showsStoreLinks: r.length > 0 && null != e };
}
function iU(e) {
    let { data: t } = e,
        { trackAction: n } = W(),
        l = (0, lf.A)();
    return (0, r.jsx)(iw, {
        icon: t.icon,
        text: t.text,
        "aria-label": t.ariaLabel,
        onClick: () => {
            (n(t.action), l(t.url));
        },
    });
}
let iY = function () {
    let { game: e, trackAction: t } = W(),
        { showsStoreLinks: l, storeWebsites: i } = iF(e),
        a = s.useMemo(() => i.map(i_).filter((e) => null != e), [i]);
    if (!l) return null;
    if (1 === a.length) {
        let [e] = a;
        return (0, r.jsx)(iU, { data: e });
    }
    if (2 === a.length)
        return (0, r.jsxs)("div", {
            className: iW.G,
            children: [(0, r.jsx)(iU, { data: a[0] }), (0, r.jsx)(iU, { data: a[1] })],
        });
    let o = (0, r.jsx)(iw, {
        text: es.intl.string(es.t["/hMurx"]),
        "aria-label": es.intl.string(es.t.nK60cc),
        onClick: () =>
            (function (e) {
                let { game: t, websiteButtons: l, trackAction: i } = e;
                (0, g.mM)(async () => {
                    let { default: e } = await n.e(307898).then(n.bind(n, 679361));
                    return (n) => (0, r.jsx)(e, { game: t, websiteButtons: l, trackAction: i, ...n });
                });
            })({ game: e, websiteButtons: a, trackAction: t }),
    });
    return i.some((e) => "XBOX_GAME_PASS" === e.category)
        ? (0, r.jsxs)("div", { className: iW.G, children: [(0, r.jsx)(iU, { data: a[0] }), o] })
        : o;
};
var iB = n(123292),
    iz = n(30772),
    iH = n(478676),
    iX = n.n(iH),
    iK = n(780788),
    i$ = n(694403),
    iJ = n(417964),
    iq = n(998218);
function iQ(e, t, n) {
    let l = e[e.length - 1];
    null != l &&
    l.bold === n.bold &&
    l.italic === n.italic &&
    l.underline === n.underline &&
    l.heading === n.heading &&
    l.link === n.link
        ? (l.text += t)
        : e.push({ ...n, text: t });
}
let iZ = /[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/,
    i0 = RegExp(iZ.source, "g"),
    i1 = /[\n\r\u001c-\u001e\u0085\u2029]/,
    i2 = RegExp(`(${i1.source})`),
    i4 = RegExp(`${/[\u0000-\u001f\u007f]/.source}|${i1.source}`),
    i8 = /[\p{M}\p{Default_Ignorable_Code_Point}]/gu,
    i6 = new Set(["subject", "body"]),
    i3 = /https?:\/\//i,
    i9 = /\b(https?)(?::[/\\]+|[/\\]{2,})/gi,
    i5 = String.raw`https?:\/\/[^\s<]+[^<.,:;"'\]\s]`,
    i7 = RegExp(`^(${i5})`, "i"),
    ae = RegExp(i5, "gi"),
    at = /(?:^|[^a-z0-9.!#$%&'*+\/=?^_`{|}~-])([a-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-z0-9.-]+\.[a-z]{2,})/gi,
    an = new Map(
        Object.entries({
            b: { style: "bold" },
            strong: { style: "bold" },
            i: { style: "italic" },
            em: { style: "italic" },
            u: { style: "underline" },
            h1: { heading: "h1", breaks: 2 },
            h2: { heading: "h2", breaks: 2 },
            h3: { heading: "h3", breaks: 2 },
            h4: { heading: "h4", breaks: 2 },
            p: { breaks: 2 },
            blockquote: { breaks: 2 },
            hr: { breaks: 2 },
            div: { breaks: 1 },
            br: { lineBreak: !0 },
            ul: { breaks: 1, list: "unordered" },
            ol: { breaks: 1, list: "ordered" },
            li: { breaks: 1, item: !0 },
            a: { link: !0 },
            span: {},
            small: {},
            sup: {},
            script: { hidden: !0 },
            style: { hidden: !0 },
        }),
    ),
    al = { bold: !1, italic: !1, underline: !1 },
    ai = /[\uD800-\uDBFF]/,
    aa = /^[a-z][a-z0-9:-]*$/,
    ar = /^<[a-z][a-z0-9:-]*\s*(?:\/+\s*)?>$/i,
    as = /^<[a-z][a-z0-9:-]*(?:\s+[a-z0-9:+-]+)*(?:\s*\/+\s*[a-z0-9:+-]+(?:\s+[a-z0-9:+-]+)*)+\s*>$/i,
    ao = /^<\/{2,}[\s/a-z0-9:+-]*>$/i,
    ac = new Set([
        "area",
        "base",
        "basefont",
        "br",
        "col",
        "command",
        "embed",
        "frame",
        "hr",
        "img",
        "input",
        "isindex",
        "keygen",
        "link",
        "meta",
        "param",
        "source",
        "track",
        "wbr",
    ]),
    au = new Set([
        "abbr",
        "address",
        "article",
        "aside",
        "audio",
        "bdi",
        "bdo",
        "body",
        "button",
        "canvas",
        "caption",
        "cite",
        "code",
        "colgroup",
        "data",
        "datalist",
        "dd",
        "del",
        "details",
        "dfn",
        "dialog",
        "dl",
        "dt",
        "fieldset",
        "figcaption",
        "figure",
        "footer",
        "form",
        "h5",
        "h6",
        "head",
        "header",
        "hgroup",
        "html",
        "iframe",
        "ins",
        "kbd",
        "label",
        "legend",
        "main",
        "map",
        "mark",
        "math",
        "menu",
        "meter",
        "nav",
        "noscript",
        "object",
        "optgroup",
        "option",
        "output",
        "picture",
        "pre",
        "progress",
        "q",
        "rp",
        "rt",
        "ruby",
        "s",
        "samp",
        "search",
        "section",
        "select",
        "slot",
        "sub",
        "summary",
        "svg",
        "table",
        "tbody",
        "td",
        "template",
        "textarea",
        "tfoot",
        "th",
        "thead",
        "time",
        "title",
        "tr",
        "var",
        "video",
    ]);
function ad(e, t) {
    let n;
    try {
        n = new URL(e);
    } catch {
        return;
    }
    return "http:" === n.protocol || "https:" === n.protocol
        ? n
        : t || "mailto:" !== n.protocol
          ? void 0
          : Array.from(n.searchParams.keys()).every((e) => i6.has(e.toLowerCase()))
            ? n
            : void 0;
}
function am(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return null != e ? ad(e, t)?.href : void 0;
}
function ah(e) {
    return (0, iJ.El)(e.replace(i8, "").normalize("NFKC"));
}
function ag(e) {
    return ah((0, iJ.Fd)(e));
}
function ax(e) {
    return e.replace(i9, "$1://");
}
function af(e, t) {
    if (
        0 === e.trim().length ||
        (0, iK.Ay)(e).some((n) => {
            let { url: l } = n;
            return (
                am(l, !0) !== t &&
                (!!(!l.startsWith("http://") || e.includes(l)) || am(`https://${l.slice(7)}`, !0) !== t)
            );
        })
    )
        return !0;
    let n = ax(e),
        l = Array.from(n.matchAll(ae), (e) => {
            let [t] = e;
            return t;
        });
    if ((ax(ah(n.normalize("NFKD"))).match(ae) ?? []).length > l.length || l.some((e) => am(e, !0) !== t)) return !0;
    let i = Array.from(e.replace(ae, " ").matchAll(at), (e) => {
        let [, t] = e;
        return t;
    });
    if (0 === i.length) return !1;
    if (!t.startsWith("mailto:")) return !0;
    let a = iq.A.safeDecodeURIComponent(new URL(t).pathname)?.toLowerCase();
    return null == a || i.some((e) => e.toLowerCase() !== a);
}
function ap(e) {
    let t = 0;
    for (let n = e.length - 1; n >= 0 && ")" === e[n]; n--) {
        let n = e.indexOf("(", t);
        if (-1 === n) return e.slice(0, -1);
        t = n + 1;
    }
    return e;
}
function aj(e) {
    return am(iX().unescapeUrl(e[2]));
}
let av = {
        text: iX().defaultRules.text,
        link: {
            ...i$.Ay,
            match(e, t, n) {
                let l = i$.Ay.match(e, t, n);
                return null == l || i1.test(l[0]) ? null : null != aj(l) ? l : null;
            },
            parse(e, t, n) {
                let l = aj(e);
                return null == l || af(ag(e[1]), l) ? { type: "text", content: e[0] } : i$.Ay.parse(e, t, n);
            },
        },
        url: {
            order: iX().defaultRules.url.order,
            requiredFirstCharacters: ["h", "H"],
            match(e) {
                let t = i7.exec(e);
                return (null != t && (t[0] = t[1] = ap(t[1])), t);
            },
            parse(e) {
                let t = e[1],
                    n = t.search(i4),
                    l = -1 === n ? t : t.slice(0, n),
                    i = ad(l, !0);
                if (null == i) return { type: "text", content: t };
                let a = (0, i$.W1)(l)?.displayTarget;
                if (null == a) return { type: "text", content: t };
                let r = new URL(a).host,
                    s = {
                        type: "url",
                        content: [
                            {
                                type: "text",
                                content:
                                    "" === i.username && "" === i.password && l.toLowerCase().includes(`//${r}`)
                                        ? l
                                        : a,
                            },
                        ],
                        target: i.href,
                    },
                    o = t.slice(l.length);
                return "" === o ? s : [s, { type: "text", content: o }];
            },
        },
    },
    aI = iX().parserFor(av);
function ab(e) {
    let { link: t, ...n } = e;
    return n;
}
function aN(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        { marked: n, rawURLsOnly: l } = (function (e) {
            let t = [...e],
                n = new Set();
            for (let l = 0; l < e.length;) {
                let i = e[l];
                if (null == i.link || "" === i.link) {
                    l++;
                    continue;
                }
                let a = l + 1;
                for (; a < e.length && e[a].link === i.link;) a++;
                let r = "";
                for (let t = l; t < a; t++) r += e[t].text;
                let s = ag(r).trim(),
                    o = 0 === s.length ? "" : af(s, i.link) ? void 0 : i.link;
                if (o !== i.link)
                    for (let i = l; i < a; i++) {
                        let l = ab(e[i]);
                        ((t[i] = null != o ? { ...l, link: o } : l), null == o && n.add(i));
                    }
                l = a;
            }
            return { marked: t, rawURLsOnly: n };
        })(
            (function (e, t) {
                if (!e.some((e) => iZ.test(e.text))) return e;
                let n = 0,
                    l = e.map((e) =>
                        e.text.split(i2).map((e) => {
                            let t = { text: e, paragraph: n };
                            return (i1.test(e) && n++, t);
                        }),
                    ),
                    i = new Set();
                return (
                    l.forEach((n, l) => {
                        for (let { text: r, paragraph: s } of n) {
                            var a;
                            let n = r.replace(i0, "");
                            "" !== n &&
                                ((a = e[l]), null != a.link ? "" !== a.link : t && (i3.test(n) || n.includes("]("))) &&
                                i.add(s);
                        }
                    }),
                    e.map((e, t) => ({
                        ...e,
                        text: l[t]
                            .map((e) => {
                                let { text: t, paragraph: n } = e;
                                return i.has(n) ? t.replace(i0, "") : t;
                            })
                            .join(""),
                    }))
                );
            })(e, t),
        ),
        i = [];
    for (let e = 0; e < n.length; e++) {
        let a = n[e];
        "" === a.link
            ? i.push(ab(a))
            : null == a.link && t
              ? (function (e, t, n) {
                    let l = t.text.includes("["),
                        i = n && t.text.includes("](");
                    (!i || l) && (i || i3.test(t.text))
                        ? (function e(t, n, l) {
                              if (Array.isArray(n)) for (let i of n) e(t, i, l);
                              else
                                  "text" === n.type && "string" == typeof n.content
                                      ? t.push({ ...l, text: n.content })
                                      : ("link" === n.type || "url" === n.type) &&
                                        e(t, n.content, { ...l, link: n.target, rawURL: "url" === n.type });
                          })(e, aI(t.text, { inline: !0, allowLinks: n }), t)
                        : e.push(t);
                })(i, a, !l.has(e))
              : i.push(a);
    }
    let a = [];
    for (let { rawURL: e, ...t } of (function (e) {
        if (!e.some((e) => null != e.link)) return e;
        let t = (function (e) {
                let t = e.map((e) => e.text.split(i4).map(ag).join(" "));
                for (let n = 0; n < e.length;) {
                    let l = e[n];
                    if (null == l.link || !0 === l.rawURL) {
                        n++;
                        continue;
                    }
                    let i = n + 1;
                    for (; i < e.length && !0 !== e[i].rawURL && e[i].link === l.link;) i++;
                    (Array.from(t.slice(n, i).join("").matchAll(ae)).some((e) => {
                        let [t] = e;
                        return am(ap(t), !0) === l.link;
                    }) && (t[i - 1] += " "),
                        (n = i));
                }
                return t;
            })(e),
            n = 0,
            l = t.map((e) => (n += e.length)),
            i = [...e],
            a = 0;
        for (let e of t.join("").matchAll(ae)) {
            let t = ap(e[0]);
            for (; l[a] <= e.index;) a++;
            let n = e.index + t.length,
                r = a;
            for (; l[r] < n;) r++;
            if (a === r) continue;
            let s = am(t, !0);
            for (let e = a; e <= r; e++) (null == s || i[e].link !== s) && (i[e] = ab(i[e]));
        }
        return i;
    })(i))
        iQ(a, t.text, t);
    return a;
}
function aE(e, t) {
    let n = e.charCodeAt(t);
    return 32 === n || 10 === n || 9 === n || 13 === n || 12 === n;
}
function ay(e, t) {
    let n = e.charCodeAt(t);
    return 32 === n || 9 === n || 12 === n;
}
function aA(e) {
    let t = 0;
    for (; t < e.length && aE(e, t);) t++;
    return t;
}
function aC(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        n = e.length;
    for (; n > t && aE(e, n - 1);) n--;
    return n;
}
function ak(e, t) {
    let n = "",
        l = 0,
        i = t,
        a = -1;
    for (let t = e.indexOf("\n"); -1 !== t; t = e.indexOf("\n", t + 1)) {
        let r = a + 1,
            s = !0;
        for (let n = r; n < t; n++)
            if (!ay(e, n)) {
                s = !1;
                break;
            }
        (i > 0 && s ? ((n += e.slice(l, r)), i < 2 && (n += "\n"), (l = t + 1), i++) : (i = 1), (a = t));
    }
    return 0 === l ? e : n + e.slice(l);
}
function aS(e) {
    for (; e.length > 0;) {
        let t = e[e.length - 1],
            n = t.text.length;
        for (; n > 0 && ay(t.text, n - 1);) n--;
        if (n === t.text.length) break;
        if (0 === n) e.pop();
        else {
            t.text = t.text.slice(0, n);
            break;
        }
    }
}
function aL(e) {
    return e.includes("\r") ? e.replace(/\r\n?/g, "\n") : e;
}
function aR(e) {
    let t = ak(aL(e), 0),
        n = aA(t),
        l = aC(t, n);
    return l > n ? [{ text: t.slice(n, l), ...al }] : [];
}
function aT(e, t) {
    let n = Math.max(0, Math.floor(t)),
        l = ai.test(e.charAt(n - 1)) ? n - 1 : n;
    return aL(e.slice(0, l));
}
function aM(e) {
    return e.links[e.links.length - 1];
}
function aO(e) {
    return null != e ? { ...al, link: e } : al;
}
function aw(e) {
    let t = aM(e);
    return {
        bold: e.styles.bold > 0 || null != e.heading,
        italic: e.styles.italic > 0,
        underline: e.styles.underline > 0,
        ...(null != e.heading ? { heading: e.heading } : {}),
        ...(null != t ? { link: t } : {}),
    };
}
function aP(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : al,
        l = t.indexOf("\n");
    if (e.trailingNewlines > 0 && -1 !== l) {
        let n = !0;
        for (let e = 0; e < l; e++)
            if (!ay(t, e)) {
                n = !1;
                break;
            }
        n && aS(e.runs);
    }
    let i = e.trailingNewlines,
        a = ak(t, e.trailingNewlines);
    if ((0 === e.runs.length && (a = a.slice(aA(a))), 0 === a.length)) return;
    iQ(e.runs, a, n);
    let r = (function (e) {
        let t = 0;
        for (let n = e.length - 1; n >= 0; n--)
            if (10 === e.charCodeAt(n)) t++;
            else if (!ay(e, n)) break;
        return t;
    })(a);
    e.trailingNewlines = aA(a) === a.length ? Math.min(2, i + r) : r;
}
function aD(e) {
    if (0 === e.pendingBreaks) for (let t of e.held) aP(e, t.text, t);
    else
        e.runs.length > 0 &&
            (e.trailingNewlines > 0 && aS(e.runs),
            aP(e, "\n".repeat(Math.max(0, e.pendingBreaks - e.trailingNewlines)), aO(e.spacingLink)));
    ((e.held = []), (e.pendingBreaks = 0));
}
function aV(e, t) {
    let n = e.atBoundary ? aA(t) : 0,
        l = aC(t, n),
        i = aw(e);
    (l > n && (aD(e), aP(e, t.slice(n, l), i), (e.spacingLink = i.link), (e.atBoundary = e.afterMarker = !1)),
        l < t.length && e.held.push({ ...i, text: t.slice(l) }));
}
function aG(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    null != t &&
        ((n && e.afterMarker) || (e.pendingBreaks = Math.max(e.pendingBreaks, e.itemDepth > 0 ? 1 : t)),
        (e.atBoundary = !0),
        n || (e.afterMarker = !1));
}
function a_(e, t) {
    let n,
        l = {
            markup: e,
            keepInvalidAnchors: t?.keepInvalidAnchors === !0,
            runs: [],
            styles: { bold: 0, italic: 0, underline: 0 },
            links: [],
            lists: [],
            itemDepth: 0,
            hiddenDepth: 0,
            ending: !1,
            held: [],
            pendingBreaks: 0,
            atBoundary: !0,
            afterMarker: !1,
            trailingNewlines: 0,
        },
        i = (function (e) {
            let t;
            class n extends iz.i {
                onclosetag(n, l) {
                    let i = this.startIndex,
                        a = e.markup.slice(n, l).toLowerCase();
                    ((t = void 0), super.onclosetag(n, l));
                    let r = a.replace(/\/+$/, "");
                    if (e.hiddenDepth > 0 || t === a || an.has(r) || ac.has(r) || au.has(r)) return;
                    let s = e.markup.indexOf(">", l);
                    -1 !== s && aV(e, e.markup.slice(i, s + 1));
                }
            }
            let l = new n(
                {
                    onopentagname() {
                        e.unfinishedTag = l.startIndex;
                    },
                    onopentag: (t, n) =>
                        (function (e, t, n, l) {
                            var i, a;
                            let r;
                            e.unfinishedTag = void 0;
                            let s = an.get(t);
                            if (e.hiddenDepth > 0 || s?.hidden === !0) return void e.hiddenDepth++;
                            if (null == s) {
                                let n,
                                    r,
                                    s = e.markup.slice(l.startIndex, l.endIndex + 1);
                                (!aa.test(t) ||
                                    ((ar.test(s) || as.test(s)) &&
                                        !ac.has(t) &&
                                        !au.has(t) &&
                                        ((i = l.endIndex),
                                        (e.closingTags ??= e.markup.includes("</")
                                            ? ((a = e.markup),
                                              (n = new Map()),
                                              (r = new iz.i(
                                                  {
                                                      onclosetag(e) {
                                                          let t = r.startIndex;
                                                          a.slice(t, t + e.length + 2).toLowerCase() === `</${e}` &&
                                                              n.set(e, t);
                                                      },
                                                  },
                                                  { decodeEntities: !0, recognizeSelfClosing: !0 },
                                              )).end(a),
                                              n)
                                            : new Map()),
                                        !((e.closingTags.get(t) ?? -1) > i)))) &&
                                    aV(e, s);
                                return;
                            }
                            (aG(e, s.breaks, !0),
                                null != s.style && e.styles[s.style]++,
                                !0 === s.link &&
                                    (e.links.push(am(n.href) ?? (e.keepInvalidAnchors ? "" : void 0)),
                                    (e.spacingLink = void 0)),
                                null != s.heading && (e.heading = s.heading),
                                null != s.list && e.lists.push({ ordered: "ordered" === s.list, index: 0 }),
                                !0 === s.lineBreak &&
                                    (aD(e),
                                    aP(e, "\n", null != e.heading ? aw(e) : aO(aM(e))),
                                    (e.atBoundary = !0),
                                    (e.afterMarker = !1)),
                                !0 === s.item &&
                                    (aD(e),
                                    (r = e.lists[e.lists.length - 1]),
                                    aP(e, r?.ordered === !0 ? `${++r.index}. ` : "\u2022 "),
                                    e.itemDepth++,
                                    (e.afterMarker = !0)));
                        })(e, t, n, l),
                    onclosetag(n, l) {
                        (l || (t = n),
                            (function (e, t) {
                                if (e.ending) return;
                                if (e.hiddenDepth > 0) return e.hiddenDepth--;
                                let n = an.get(t);
                                null != n &&
                                    (aG(e, n.breaks),
                                    null != n.style && e.styles[n.style]--,
                                    !0 === n.link && (e.links.pop(), (e.spacingLink = void 0)),
                                    null != n.heading && (e.heading = void 0),
                                    null != n.list && e.lists.pop(),
                                    !0 === n.item && e.itemDepth--);
                            })(e, n));
                    },
                    oncomment() {
                        let t = e.markup.slice(l.startIndex, l.endIndex + 1);
                        0 === e.hiddenDepth && ao.test(t) && aV(e, t);
                    },
                    ontext(t) {
                        0 === e.hiddenDepth && aV(e, t);
                    },
                },
                { decodeEntities: !0, recognizeSelfClosing: !0 },
            );
            return l;
        })(l);
    (i.write(e),
        (l.ending = !0),
        i.end(),
        "" === (n = l.markup.slice(l.unfinishedTag ?? i.startIndex)) ||
            /^<\/?br\/?$/i.test(n) ||
            new iz.i({ ontext: (e) => aV(l, e) }, { decodeEntities: !0 }).end(n.replace(/</g, "&lt;")));
    for (var a = l.runs; a.length > 0;) {
        let e = a[a.length - 1];
        if (((e.text = e.text.slice(0, aC(e.text))), e.text.length > 0)) break;
        a.pop();
    }
    return a;
}
var aW = n(9578);
let aF = { h1: "heading-lg/semibold", h2: "heading-sm/semibold", h3: "heading-xs/semibold", h4: "heading-xs/semibold" },
    aU = { h1: 2, h2: 3, h3: 4, h4: 5 };
var aY = n(407355);
function aB(e) {
    let { italic: t, underline: n } = e;
    return u()({ [aY.T]: t, [aY.V]: n });
}
function az(e) {
    let { run: t, textVariant: n, boldTextVariant: l } = e;
    if (null != t.heading) return (0, r.jsx)(aH, { run: t });
    let { text: i, bold: a, italic: s, underline: o } = t;
    return a || s || o
        ? (0, r.jsx)(Y.E, {
              tag: a ? "strong" : "span",
              variant: a ? l : n,
              color: "none",
              className: aB(t),
              children: s ? (0, r.jsx)("em", { children: i }) : i,
          })
        : i;
}
function aH(e) {
    let { run: t } = e,
        { text: n, italic: l, underline: i } = t;
    if (!l && !i) return n;
    let a = aB(t);
    return l && i
        ? (0, r.jsx)("u", { className: a, children: (0, r.jsx)("em", { children: n }) })
        : l
          ? (0, r.jsx)("em", { className: a, children: n })
          : (0, r.jsx)("u", { className: a, children: n });
}
function aX(e) {
    let { segment: t, textVariant: n, boldTextVariant: l, onLinkPress: i } = e,
        a = t.runs.map((e, t) => (0, r.jsx)(az, { run: e, textVariant: n, boldTextVariant: l }, t)),
        { link: s } = t;
    return null == s
        ? a
        : (0, r.jsx)(aW.A, {
              href: s,
              title: t.runs.map((e) => e.text).join(""),
              onClick: () => (i?.(s), !1),
              children: a,
          });
}
function aK(e) {
    let { group: t, ...n } = e,
        { heading: l, segments: i } = t,
        a = i.map((e, t) =>
            (0, r.jsx)(
                aX,
                {
                    segment: e,
                    textVariant: n.textVariant,
                    boldTextVariant: n.boldTextVariant,
                    onLinkPress: n.onLinkPress,
                },
                t,
            ),
        );
    return null == l
        ? a
        : (0, r.jsx)(t$.F, {
              forceLevel: n.headingLevels[l],
              children: (0, r.jsx)(ts.D, { variant: n.headingVariants[l], color: n.headingColor, children: a }),
          });
}
function a$(e) {
    let {
            runs: t,
            textVariant: n = "body-md/normal",
            boldTextVariant: l = "body-md/semibold",
            headingVariants: i = aF,
            headingColor: a = "text-strong",
            headingLevels: o = aU,
            onLinkPress: c,
        } = e,
        u = s.useMemo(
            () =>
                (function (e) {
                    let t = [];
                    for (let n of e) {
                        let e = t[t.length - 1];
                        (null == e || e.heading !== n.heading) &&
                            ((e = { heading: n.heading, segments: [] }), t.push(e));
                        let l = e.segments[e.segments.length - 1];
                        null != l && l.link === n.link ? l.runs.push(n) : e.segments.push({ link: n.link, runs: [n] });
                    }
                    return t;
                })(t),
            [t],
        ),
        d = {
            textVariant: n,
            boldTextVariant: l,
            headingVariants: i,
            headingColor: a,
            headingLevels: o,
            onLinkPress: c,
        };
    return u.map((e, t) => (0, r.jsx)(aK, { group: e, ...d }, t));
}
var aJ = n(672572),
    aq = n(94936);
function aQ() {
    let e = s.useRef(null),
        { game: t, isTwoColumn: n, trackAction: l } = W(),
        i = s.useMemo(
            () =>
                null != t.description
                    ? (function (e) {
                          let { maxLength: t = 1e4, parseTextLinks: n = !1 } =
                                  arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                              l = e.includes("<") || e.includes("&");
                          if (!n) return l ? aN(a_(aT(e, t)), !1) : aR(e);
                          let i = aT(e, t);
                          return aN(l ? a_(i, { keepInvalidAnchors: !0 }) : aR(i));
                      })(t.description, { parseTextLinks: !0 })
                    : [],
            [t.description],
        ),
        a = n ? 8 : 5,
        {
            isExpanded: o,
            showToggle: c,
            handleToggleExpanded: d,
            handleDescriptionFocus: m,
        } = (function (e, t, n) {
            let { trackAction: l } = W(),
                {
                    isCollapsed: i,
                    isExpanded: a,
                    showToggle: r,
                    setHasOverflow: o,
                    setExpanded: c,
                    toggleExpanded: u,
                } = (function (e) {
                    let [t, n] = s.useState("full"),
                        l = s.useCallback((e) => {
                            n((t) => ("expanded" === t ? t : e ? "collapsed" : "full"));
                        }, []),
                        i = s.useCallback(
                            (l) => {
                                let i = l ? "expanded" : "collapsed";
                                "full" !== t && t !== i && (e(l ? k.Ws.ShowMore : k.Ws.ShowLess), n(i));
                            },
                            [e, t],
                        ),
                        a = s.useCallback(() => i("expanded" !== t), [i, t]);
                    return {
                        isCollapsed: "collapsed" === t,
                        isExpanded: "expanded" === t,
                        showToggle: "full" !== t,
                        setHasOverflow: l,
                        setExpanded: i,
                        toggleExpanded: a,
                    };
                })(l),
                d = s.useRef(!1),
                m = s.useRef(null);
            (s.useEffect(() => {
                let t = e.current;
                if (null == t) return;
                let n = new ResizeObserver(() => {
                    o(t.scrollHeight - t.clientHeight > 1);
                });
                return (n.observe(t), () => n.disconnect());
            }, [e, t, n, o]),
                s.useLayoutEffect(() => {
                    let t = e.current;
                    null != t &&
                        (a && null != m.current
                            ? ((t.scrollTop = 0),
                              m.current.scrollIntoView({ block: "nearest", behavior: "instant" }),
                              (m.current = null))
                            : i &&
                              ((t.scrollTop = 0),
                              d.current &&
                                  ((d.current = !1), t.scrollIntoView({ block: "start", behavior: "instant" }))));
                }, [e, i, a]));
            let h = s.useCallback(() => {
                (a && (d.current = !0), u());
            }, [a, u]);
            return {
                isExpanded: a,
                showToggle: r,
                handleToggleExpanded: h,
                handleDescriptionFocus: s.useCallback(
                    (t) => {
                        let n = e.current,
                            l = t.target;
                        if (!i || null == n || !(0, nC.vq)(l, HTMLAnchorElement) || !l.matches(":focus-visible"))
                            return;
                        let a = n.getBoundingClientRect(),
                            r = l.getBoundingClientRect();
                        (n.scrollTop > 1 || r.top < a.top - 1 || r.bottom > a.bottom + 1) && ((m.current = l), c(!0));
                    },
                    [i, c, e],
                ),
            };
        })(e, t.description, a),
        h = s.useCallback(() => {
            l(k.Ws.ClickDescriptionLink);
        }, [l]);
    if (0 === i.length) return null;
    let g = o ? es.intl.string(es.t["6MwJo/"]) : es.intl.string(es.t.lBeKY2);
    return (0, r.jsxs)("div", {
        className: u()(aJ.fi, aq.k),
        onFocusCapture: m,
        children: [
            (0, r.jsx)(Y.E, {
                ref: e,
                className: aq.Q,
                lineClamp: o ? void 0 : a,
                variant: "body-md/medium",
                children: (0, r.jsx)(a$, { runs: i, textVariant: "body-md/medium", onLinkPress: h }),
            }),
            c && (0, r.jsx)(iB.Q, { onClick: d, text: g, "aria-expanded": o }),
        ],
    });
}
var aZ = n(40478),
    a0 = n(764948);
let a1 = s.memo(function (e) {
    let { analyticsLocations: t, selectTab: n, getScrollOffset: l } = e;
    return (0, r.jsxs)("div", {
        className: a0.V,
        children: [
            (0, r.jsx)(l0, {}),
            (0, r.jsxs)("div", {
                className: aZ.h,
                children: [
                    (0, r.jsx)(t5, {}),
                    (0, r.jsxs)("div", { className: aZ.X, children: [(0, r.jsx)(iY, {}), (0, r.jsx)(aQ, {})] }),
                ],
            }),
            (0, r.jsx)(lP, { analyticsLocations: t }),
            (0, r.jsx)(tN, {}),
            (0, r.jsx)(n0, { getScrollOffset: l }),
            (0, r.jsx)(nA, { selectTab: n }),
            (0, r.jsx)(iE, {}),
            (0, r.jsx)(iR, {}),
            (0, r.jsx)(io, {}),
            (0, r.jsx)(lR, {}),
        ],
    });
});
var a2 = n(164135);
let a4 = s.memo(function (e) {
    let { selectTab: t, getScrollOffset: n } = e;
    return (0, r.jsxs)("div", {
        className: a2.V,
        children: [
            (0, r.jsxs)("div", { className: a2.B, children: [(0, r.jsx)(l0, {}), (0, r.jsx)(aQ, {})] }),
            (0, r.jsx)(n0, { getScrollOffset: n }),
            (0, r.jsx)(nA, { selectTab: t }),
            (0, r.jsx)(iE, {}),
            (0, r.jsx)(iR, {}),
        ],
    });
});
var a8 = n(881698),
    a6 = n(928550),
    a3 = n(613412),
    a9 = n(414499),
    a5 = n(359549),
    a7 = n(139286),
    re = n(873516);
function rt(e) {
    let { onCloudPlayClick: t, analyticsLocations: n } = e,
        { closeModal: l, trackAction: i } = W();
    (0, a7.A)({
        name: a3.ImpressionNames.CLOUD_PLAY_CTA,
        type: a3.ImpressionTypes.VIEW,
        properties: { location_stack: n },
    });
    let a = s.useCallback(() => {
        (i(k.Ws.CloudPlay), l(), t());
    }, [l, t, i]);
    return (0, r.jsx)(J.m, {
        text: es.intl.string(es.t.JVwWva),
        position: "top",
        children: (0, r.jsx)(K.$, {
            icon: a9.CloudIcon,
            text: es.intl.string(es.t["jaYS/h"]),
            variant: "overlay-secondary",
            onClick: a,
            fullWidth: !0,
        }),
    });
}
function rn(e) {
    let { cloudPlayAppId: t, analyticsLocations: n } = e,
        { game: l } = W(),
        i = (0, a5.rC)({ applicationId: t, sourceApplicationId: l.id, analyticsLocations: n });
    return null == i
        ? null
        : (0, r.jsx)("div", {
              className: re.k,
              children: (0, r.jsx)(rt, { onCloudPlayClick: i, analyticsLocations: n }),
          });
}
var rl = n(768626);
function ri(e) {
    let { analyticsLocations: t } = e,
        { game: n } = W(),
        l = (0, a8.A)(n.linkedApplications)?.id,
        [i] = (0, a6.L_)(n.getOfficialApplicationId()),
        [a] = (0, a6.L_)(n.id),
        { showsStoreLinks: s } = iF(n);
    return (0, r.jsxs)("div", {
        className: u()(rl.pz, aJ.fi, s ? rl.FJ : rl.dg),
        children: [
            null == l || i || a ? null : (0, r.jsx)(rn, { cloudPlayAppId: l, analyticsLocations: t }),
            (0, r.jsxs)("div", {
                className: a0.V,
                children: [
                    (0, r.jsx)(iY, {}),
                    (0, r.jsx)(lP, { analyticsLocations: t }),
                    (0, r.jsx)(tN, {}),
                    (0, r.jsx)(io, {}),
                    (0, r.jsx)(lR, {}),
                ],
            }),
        ],
    });
}
var ra = n(105865);
function rr(e) {
    let { isTwoColumn: t, selectTab: n, selectionVersion: l, initialScrollOffset: i, analyticsLocations: a } = e,
        o = s.useRef(null),
        c = s.useRef(null),
        u = s.useRef(l);
    (s.useLayoutEffect(() => {
        0 === l && null != i && i > 0 && c.current?.getScrollerNode()?.scrollTo({ top: i, behavior: "instant" });
    }, [i, l]),
        s.useLayoutEffect(() => {
            l !== u.current &&
                (c.current?.getScrollerNode()?.scrollTo({ top: 0, behavior: "instant" }), (u.current = l));
        }, [l]));
    let d = s.useCallback(() => c.current?.getScrollerNode()?.scrollTop ?? 0, []),
        m = s.useCallback((e) => {
            if (null != o.current) {
                let t = Math.max(0, 1 - e.currentTarget.scrollTop / 150);
                o.current.style.opacity = String(t);
            }
        }, []);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(t6, { ref: o }),
            (0, r.jsxs)(e$.Ch, {
                ref: c,
                className: ra.XG,
                onScroll: m,
                children: [
                    (0, r.jsx)("div", { className: ra.xY, "aria-hidden": !0 }),
                    (0, r.jsx)(nt, {}),
                    (0, r.jsx)(t$.F, {
                        children: t
                            ? (0, r.jsxs)("div", {
                                  className: ra.jC,
                                  children: [
                                      (0, r.jsx)(a4, { selectTab: n, getScrollOffset: d }),
                                      (0, r.jsx)(ri, { analyticsLocations: a }),
                                  ],
                              })
                            : (0, r.jsx)("div", {
                                  className: ra.b9,
                                  children: (0, r.jsx)(a1, { analyticsLocations: a, selectTab: n, getScrollOffset: d }),
                              }),
                    }),
                ],
            }),
        ],
    });
}
var rs = n(953331),
    ro = n(787188);
function rc(e) {
    let { applicationId: t, selectedPageIndex: n } = e;
    return (0, r.jsx)(rs.SocialLayerStorefrontInnerWrapper, {
        applicationId: t,
        pageIndex: n,
        analyticsLocation: f.A.GAME_PROFILE_GAME_SHOP,
        analyticsPlacement: ni.Ye.GAME_PROFILE_GAME_SHOP,
        className: ro.kL,
        scrollerClassName: ro.XG,
        promotionBannerClassName: ro.Rv,
    });
}
var ru = n(733391),
    rd = n(171616);
function rm(e) {
    let {
            gameId: t,
            source: n,
            sourceUserId: l,
            transitionState: i,
            onClose: a,
            initialScrollOffset: o,
            initialTab: c,
            navigateToGame: W,
        } = e,
        [F, U] = s.useState(!0),
        [Y, B] = s.useState(null),
        { clientThemesClassName: z } = (0, I.Ay)(),
        H = (0, m.bG)([C.default], () => C.default.locale),
        X = s.useMemo(() => (0, k.u9)(), []),
        { analyticsLocations: K } = (0, p.Ay)(f.A.GAME_PROFILE),
        $ = (0, R.s)(t),
        { data: J } = (0, E.I)(t),
        q = J?.getOfficialApplicationId(),
        Q = (0, T.rG)(J),
        Z = null != q,
        ee = (0, m.bG)([v.A], () => null != q && v.A.didFetchingApplicationFail(q), [q]),
        et = J?.name ?? "",
        en = (0, O.A)(J),
        el = s.useRef(null);
    s.useEffect(() => {
        el.current = Y;
    }, [Y]);
    let {
            hasAlreadyLinked: ei,
            canStartAuthorization: ea,
            fetched: er,
            startAuthorization: es,
            connectionApp: eo,
        } = (0, j.RD)(J),
        { invite: ec, isMember: eu, isResolving: ed } = (0, T.Ay)(J, B),
        { socialLayerStorefrontRecommendationsData: em, socialLayerStorefrontRecommendationsLoading: eh } = (function (
            e,
        ) {
            let t = G.default.getCurrentUser()?.id,
                n = s.useMemo(() => (null != t ? [t] : []), [t]),
                { storefrontApplicationId: l, isStorefrontConfigLoaded: i } = (0, m.cf)(
                    [P.A],
                    () => ({
                        storefrontApplicationId: null != e ? P.A.getApplicationIdFromDetectableId(e) : void 0,
                        isStorefrontConfigLoaded: "success" === P.A.getConfigFetchState().state,
                    }),
                    [e],
                ),
                a = (0, w.h)(l),
                r = (0, m.bG)([v.A], () => null != l && v.A.didFetchingApplicationFail(l), [l]),
                o = s.useMemo(() => (null != l ? [l] : []), [l]),
                { recommendations: c, status: u } = (0, V.XQ)({
                    applicationIds: o,
                    userIds: n,
                    numItems: 6,
                    source: D.B.USER_PROFILE,
                }),
                d = s.useMemo(
                    () =>
                        null == a || null == a.guildId || "success" !== u || 0 === c.length
                            ? null
                            : { application: a, skuIds: c.map((e) => e.id), guildId: a.guildId },
                    [a, u, c],
                ),
                h = "loading" === u,
                g = "success" === u && c.length > 0 && null == a && !r;
            return {
                socialLayerStorefrontRecommendationsData: d,
                socialLayerStorefrontRecommendationsLoading: i && null != l && (h || g),
            };
        })(t),
        eg = s.useCallback(
            function (e) {
                let { similarGameId: l, communityGuildId: i } =
                        arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    a = (0, k.VO)(el.current);
                (0, k.Tn)({
                    gameName: et,
                    gameId: t,
                    action: e,
                    similarGameId: l,
                    viewId: X,
                    guildId: i ?? a.guildId,
                    isVerified: null == i && a.isVerified,
                    source: n,
                });
            },
            [et, t, X, n],
        );
    ((0, x.Ay)(() => {
        ((0, k.rw)({ source: n, viewId: X, gameId: t, gameName: et, authorId: l, profileType: k.HV.FullProfile }),
            (0, b.He)());
    }),
        (0, x.Ay)(() => () => {
            let { isVerified: e, guildId: n } = (0, k.VO)(el.current),
                l = Date.now(),
                i = $.map((e) => {
                    let t = (0, N.JM)(e) ? (0, N.W6)(e, l) : (0, N.aJ)(e, H);
                    return JSON.stringify({ item_id: e.id, trait: e.traits, time_played: t });
                });
            (0, k.V_)({
                viewId: X,
                gameId: t,
                gameName: et,
                playedFriendIds: $.map((e) => e.author_id),
                playedFriendsData: i,
                similarGames: L.A.getSimilarGames(t) ?? [],
                guildId: n,
                isVerified: e,
            });
        }));
    let ex = s.useCallback((e) => {
            U(e.contentRect.width >= 800);
        }, []),
        ef = (0, d.w)(ex, [], { fireOnMount: !0 }),
        ep = s.useCallback(
            function () {
                let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
                e ? ((0, g.s7)(), (0, A.M)()) : a();
            },
            [a],
        ),
        ej = s.useCallback(() => ep(!1), [ep]),
        { navigation: ev, selectionVersion: eI } = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : S.OVERVIEW,
                [n, l] = s.useState(t),
                [i, a] = s.useState(0),
                r = s.useCallback((e) => {
                    (l(e), a((e) => e + 1));
                }, []),
                o = s.useCallback(
                    (t) => {
                        if (t !== n) {
                            let n = M[t];
                            null != n && e(n);
                        }
                        r(t);
                    },
                    [n, r, e],
                );
            return { navigation: s.useMemo(() => ({ selectedTab: n, selectTab: o }), [n, o]), selectionVersion: i };
        })(eg, c),
        { selectedTab: eb } = ev,
        eN = (function (e) {
            let { game: t, navigation: n } = e,
                { selectedTab: l, selectTab: i } = n,
                a = t?.id,
                r = t?.getOfficialApplicationId();
            s.useEffect(() => {
                (0, ru.Xw)();
            }, []);
            let o = (0, m.bG)(
                    [P.A],
                    () =>
                        (null != a ? P.A.getApplicationIdFromDetectableId(a) : void 0) ??
                        (null != r && P.A.hasStorefrontForApplicationId(r) ? r : null),
                    [a, r],
                ),
                c = null != o,
                { storefront: u } = (0, rd.A)({ applicationId: c ? o : null }),
                [d, h] = s.useState({ storefrontId: u?.id, index: 0 }),
                [g, x] = s.useState(l);
            l !== g && (x(l), l !== S.COMMERCE && h({ storefrontId: u?.id, index: 0 }));
            let f = d.storefrontId === u?.id && d.index < (u?.pages.length ?? 0) ? d.index : 0,
                p = s.useCallback(
                    (e) => {
                        !c ||
                            e < 0 ||
                            e >= (u?.pages.length ?? 0) ||
                            (h({ storefrontId: u?.id, index: e }), i(S.COMMERCE));
                    },
                    [c, i, u],
                );
            return {
                hasCommerceTab: c,
                storefrontApplicationId: o,
                storefront: u,
                selectedStorefrontPageIndex: f,
                selectStorefrontPage: p,
            };
        })({ game: J, navigation: ev }),
        { hasCommerceTab: eE, storefrontApplicationId: ey, storefront: eA, selectedStorefrontPageIndex: eC } = eN,
        ek = Object.values(eA?.promotions ?? {})[0] ?? null,
        eS = s.useMemo(() => {
            if (null != J)
                return {
                    game: J,
                    isTwoColumn: F,
                    canStartAuthorization: ea,
                    hasAlreadyLinked: ei,
                    fetchedAuthorization: er,
                    startAuthorization: es,
                    connectionApp: eo,
                    invite: ec,
                    hasDiscordWebsite: Q,
                    hasOfficialApplication: Z,
                    officialApplicationFetchFailed: ee,
                    isCommunityInviteResolving: ed,
                    isMember: eu,
                    socialLayerStorefrontRecommendationsData: em,
                    socialLayerStorefrontRecommendationsLoading: eh,
                    hasCommerceTab: eE,
                    storefrontPromotion: ek,
                    closeModal: ep,
                    navigateToGame: W,
                    trackAction: eg,
                    viewId: X,
                };
        }, [J, F, ea, ei, er, es, eo, ec, Q, Z, ee, ed, eu, em, eh, eE, ek, ep, W, eg, X]);
    return null == J
        ? null
        : (0, r.jsx)(p.f5, {
              value: K,
              children: (0, r.jsx)(h.N, {
                  transitionState: i,
                  onClose: a,
                  children: (0, r.jsx)(_.Provider, {
                      value: eS,
                      children: (0, r.jsx)("div", {
                          className: u()(z, aJ.kL),
                          ref: ef,
                          children: (0, r.jsxs)(y.A, {
                              obscured: en,
                              onClose: ej,
                              children: [
                                  (0, r.jsx)("div", {
                                      className: u()(aJ.sx, { [aJ.Tk]: eb !== S.COMMERCE }),
                                      children: (0, r.jsx)(eH, { navigation: ev, socialLayerStorefront: eN }),
                                  }),
                                  eb === S.OVERVIEW &&
                                      (0, r.jsx)(rr, {
                                          selectTab: ev.selectTab,
                                          selectionVersion: eI,
                                          initialScrollOffset: o,
                                          isTwoColumn: F,
                                          analyticsLocations: K,
                                      }),
                                  eb === S.COMMUNITIES && (0, r.jsx)(tK, {}),
                                  eb === S.COMMERCE && (0, r.jsx)(rc, { applicationId: ey, selectedPageIndex: eC }),
                              ],
                          }),
                      }),
                  }),
              }),
          });
}
let rh = function (e) {
    let { gameId: t, source: n, sourceUserId: l, initialScrollOffset: i, initialTab: a, ...o } = e,
        [c, u] = s.useState({ gameId: t, source: n, sourceUserId: l, initialScrollOffset: i, initialTab: a }),
        d = c.gameId,
        m = s.useCallback(
            (e, t) => {
                e !== d && ((0, T.UT)(e), u({ gameId: e, source: t }));
            },
            [d],
        );
    return (0, r.jsx)(
        rm,
        {
            gameId: c.gameId,
            source: c.source,
            sourceUserId: c.sourceUserId,
            initialScrollOffset: c.initialScrollOffset,
            initialTab: c.initialTab,
            navigateToGame: m,
            ...o,
        },
        c.gameId,
    );
};
