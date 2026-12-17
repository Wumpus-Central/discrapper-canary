t.d(a, { default: () => eY });
var l = t(477900),
    n = t(582128),
    i = t(731738),
    s = t(855986),
    r = t(935462),
    d = t(231723),
    o = t(815021),
    c = t(289873),
    u = t(534514),
    g = t(834730),
    m = t(43990),
    b = t(913379),
    x = t(100663),
    h = t(403777),
    _ = t(287809),
    v = t(682618),
    f = t(257339),
    y = t(982240);
let j = (0, t(945810).mj)({
    name: "2026-11-badge-social-comparison",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function p(e) {
    let { location: a, autoTrackExposure: t } = e;
    return j.useConfig({ location: a }, { autoTrackExposure: t }).enabled;
}
var N = t(620143),
    E = t(988341),
    A = t(861304),
    I = t(248284),
    C = t(737667);
t(321073);
var T = t(503698),
    U = t.n(T),
    S = t(536001),
    w = t(805251),
    O = t(683071),
    B = t(707554),
    R = t(95362),
    D = t(404778),
    M = t(136969),
    k = t(775602),
    G = t(640708),
    L = t(780964),
    $ = t(766075),
    P = t(515718),
    F = t(240248),
    V = t(49253),
    z = t(146587);
let Y = [z.t["6zFA/T"], z.t.wzZHKl, z.t["+ED/nf"]];
function H() {
    let e = Math.floor(Math.random() * Y.length);
    return z.intl.string(Y[e]);
}
var K = t(153488),
    Z = t(652215),
    J = t(837381),
    q = t(116903),
    W = t(741918),
    Q = t(70283),
    X = t(939249),
    ee = t(97808),
    ea = t(486020),
    et = t(696292),
    el = t(975807),
    en = t(793574),
    ei = t(224689),
    es = t(198399),
    er = t(990820),
    ed = t(216934),
    eo = t(976860),
    ec = t(758836),
    eu = t(682901);
let eg = {
        [Q.$.STAFF]: {
            ctaLabel: () => z.intl.string(z.t.q7A8hP),
            ctaAction: () => (0, el.A)("https://discord.com/careers"),
        },
        [Q.$.PREMIUM_TENURE]: {
            ctaLabel: (e) => {
                let { owned: a, isViewerOnUpgradeableNitro: t } = e;
                return !0 === t ? z.intl.string(z.t.uKFeS1) : a ? z.intl.string(z.t.xGjjkd) : z.intl.string(z.t.BTxm69);
            },
            ctaAction: () => (0, eo.pX)(Z.BVt.NITRO_HOME),
        },
        [Q.$.GUILD_BOOSTER]: {
            ctaLabel: (e) => {
                let { owned: a } = e;
                return a ? z.intl.string(z.t.VMvz3m) : z.intl.string(z.t.xFVZeU);
            },
            ctaAction: () => (0, $.openUserSettings)(L.WebUserSettings.PREMIUM_GUILD_SUBSCRIPTIONS_PANEL),
        },
        [Q.$.ORB_PROFILE]: {
            ctaLabel: () => z.intl.string(z.t.fG3RIg),
            ctaAction: () => (0, eo.pX)(Z.BVt.COLLECTIBLES_SHOP_WITH_TAB(ec.G2.ORBS)),
        },
        [Q.$.QUEST_COMPLETED]: {
            ctaLabel: () => z.intl.string(z.t.swICIT),
            ctaAction: () => (0, ed.m)({ fromContent: et.u.QUEST_BADGE }),
        },
        [Q.$.ORB_VOID]: {
            ctaLabel: () => z.intl.string(z.t.IKc5D7),
            ctaAction: () => {
                (0, es.i)({
                    entrypoint: "profile_badge",
                    analyticsLocation: {
                        pageType: en.A.ORB_VOID_PROFILE_BADGE,
                        sectionType: en.A.ORB_VOID,
                        ctaObject: en.A.ORB_VOID_PROFILE_BADGE,
                    },
                });
            },
            ctaButtonProps: { variant: "expressive", size: "md", fullWidth: !0 },
        },
        [Q.$.GIFTING]: {
            ctaLabel: () => z.intl.string(z.t["nUA/JW"]),
            ctaAction: () => (0, er.A)({ giftingOrigin: eu.vQ.BADGE_DIRECTORY }),
        },
    },
    em = "badge-details";
var eb = t(778712),
    ex = t(177861);
function eh(e) {
    return `badge-tab-${e}`;
}
function e_(e) {
    let { badge: a, isSelected: t, onSelect: i, itemId: s, showBadgeIndicator: r } = e,
        d = (0, J.rm)(s),
        o = a.owned ? a.current_tier : a.next_tier,
        c =
            null != o
                ? a.tiers.find((e) => {
                      let { key: a } = e;
                      return a === o;
                  })
                : void 0,
        u = a.badge_id === Q.$.PREMIUM_TENURE ? (c?.name ?? c?.key) : c?.name,
        g = null != u ? `${a.name}, ${u}` : a.name,
        m = r ? `${g}, ${z.intl.string(z.t.y2b7CA)}` : g,
        b = n.useRef(null);
    return (0, l.jsxs)(X.D, {
        ...d,
        innerRef: b,
        role: "tab",
        id: eh(a.badge_id),
        "aria-label": m,
        "aria-selected": t,
        "aria-controls": t ? em : void 0,
        className: U()(ex.oL, t && ex.xO),
        onFocus: d.onFocus,
        onClick: () => {
            (b.current?.focus(), i());
        },
        children: [
            r && (0, l.jsx)("span", { "aria-hidden": !0, className: ex.Dn }),
            null != a.simple_icon_url &&
                (0, l.jsx)("img", {
                    src: a.simple_icon_url,
                    alt: "",
                    "aria-hidden": !0,
                    draggable: !1,
                    className: ex.pW,
                }),
        ],
    });
}
function ev(e) {
    let { label: a, navId: t, badges: n, selectedBadgeId: i, onSelectBadge: s, badgeIndicatorIds: r } = e,
        d = (0, q.Ay)({
            id: t,
            isEnabled: !0,
            orientation: W.Gl.HORIZONTAL,
            scrollToStart: () => Promise.resolve(),
            scrollToEnd: () => Promise.resolve(),
        });
    return (0, l.jsxs)("div", {
        className: ex.zE,
        children: [
            "heading" === a.type &&
                (0, l.jsx)(u.D, { id: a.id, variant: "heading-xs/medium", color: "text-default", children: a.text }),
            (0, l.jsx)(J.hD, {
                navigator: d,
                children: (0, l.jsx)(J.PR, {
                    children: (e) =>
                        (0, l.jsx)("div", {
                            ...e,
                            ref: e.ref,
                            role: "tablist",
                            "aria-labelledby": "heading" === a.type ? a.id : void 0,
                            "aria-label": "aria" === a.type ? a.text : void 0,
                            className: ex.yq,
                            children: n.map((e, a) => {
                                let t = e.badge_id === i;
                                return (0, l.jsx)(
                                    e_,
                                    {
                                        itemId: `item-${a}`,
                                        badge: e,
                                        isSelected: t,
                                        onSelect: () => s(e.badge_id),
                                        showBadgeIndicator: !t && r.has(e.badge_id),
                                    },
                                    e.badge_id,
                                );
                            }),
                        }),
                }),
            }),
        ],
    });
}
function ef(e) {
    let a,
        {
            selectedBadgeId: t,
            onSelectBadge: i,
            displayedUserId: r,
            isViewingOtherUser: d,
            targetUsername: o,
            onViewOwnCatalog: c,
            onCustomizeBadges: b,
            showBadgeIndicators: x,
        } = e,
        h = (0, s.yK)([y.Ay], () => (null != r ? y.Ay.getBadges(r) : []), [r]),
        { earnable: v, owned: f } = n.useMemo(() => (0, E.in)(h), [h]),
        j = n.useMemo(() => [...f, ...v], [f, v]),
        { badgeIndicatorIds: p } = (0, C.Vv)({ badges: j, enabled: x }),
        A = n.useMemo(() => new Set(x ? j.filter((e) => !0 === e.has_updates).map((e) => e.badge_id) : []), [x, j]),
        I = (0, N.e)({ location: "BadgeDirectoryPanel", hasUnread: A.size > 0 }),
        T = n.useMemo(() => (I ? new Set([...p, ...A]) : p), [I, p, A]),
        U = (function (e, a) {
            let t = (0, s.bG)([_.default], () => (null != e ? _.default.getUser(e) : void 0), [e]);
            if (null != t && a)
                return (0, ea.ku)({ id: t.id, avatar: t.avatar, discriminator: t.discriminator }, !1, 48);
        })(r, d),
        S = null != o ? ((a = Array.from(o)).length > 19 ? `${a.slice(0, 19).join("")}...` : o) : null,
        w = null != o && S !== o,
        O =
            null != S && w && null != U
                ? (0, l.jsxs)("span", {
                      className: ex._p,
                      children: [(0, l.jsx)(ee.eu, { src: U, size: eb._3.SIZE_24, "aria-hidden": !0 }), S],
                  })
                : S,
        D = d && null != O ? z.intl.format(z.t.EIcwoe, { username: O }) : z.intl.string(z.t.UqnlQF),
        M = d && null != o ? z.intl.string(z.t["75s2Rq"]) : z.intl.string(z.t["62xU4E"]),
        k = d && null != o ? z.intl.formatToPlainString(z.t.BCjSZy, { username: o }) : z.intl.string(z.t.UqnlQF);
    return (0, l.jsx)("div", {
        className: ex.ws,
        children: (0, l.jsxs)(B.F, {
            component: (0, l.jsxs)("div", {
                className: ex.NG,
                children: [
                    (0, l.jsxs)("div", {
                        className: ex.kc,
                        children: [
                            !w && null != U && (0, l.jsx)(ee.eu, { src: U, size: eb._3.SIZE_24, "aria-hidden": !0 }),
                            (0, l.jsx)(u.D, { variant: "heading-lg/semibold", color: "text-strong", children: D }),
                        ],
                    }),
                    (0, l.jsx)(g.E, { variant: "body-sm/medium", color: "text-subtle", children: M }),
                ],
            }),
            children: [
                (0, l.jsxs)(R.Ip, {
                    className: ex.hG,
                    children: [
                        f.length > 0 &&
                            (0, l.jsx)(ev, {
                                label: { type: "aria", text: k },
                                navId: "badge-directory-owned",
                                badges: f,
                                selectedBadgeId: t,
                                onSelectBadge: i,
                                badgeIndicatorIds: T,
                            }),
                        !d &&
                            v.length > 0 &&
                            (0, l.jsx)(ev, {
                                label: {
                                    type: "heading",
                                    id: "badge-directory-section-earnable",
                                    text: z.intl.string(z.t["0YzU//"]),
                                },
                                navId: "badge-directory-earnable",
                                badges: v,
                                selectedBadgeId: t,
                                onSelectBadge: i,
                                badgeIndicatorIds: T,
                            }),
                    ],
                }),
                (0, l.jsx)("div", {
                    className: ex.HO,
                    children: d
                        ? (0, l.jsx)(m.$, {
                              variant: "secondary",
                              size: "sm",
                              fullWidth: !0,
                              onClick: c,
                              text: z.intl.string(z.t.msyp90),
                          })
                        : (0, l.jsx)(m.$, {
                              variant: "secondary",
                              size: "sm",
                              fullWidth: !0,
                              onClick: b,
                              text: z.intl.string(z.t["6CLLyH"]),
                          }),
                }),
            ],
        }),
    });
}
var ey = t(911608),
    ej = t(10583);
function ep(e) {
    let { badge: a, viewerBadge: t } = e,
        i = n.useId(),
        { progress: s, threshold: r, currentArtUrl: d, nextArtUrl: o, helperText: c } = (0, V.dy)(a, t),
        u = null != c ? { "aria-labelledby": i } : { "aria-label": z.intl.string(z.t.Uwhb1l) };
    return (0, l.jsxs)("div", {
        className: ej.NE,
        children: [
            (0, l.jsx)(g.E, {
                variant: "body-sm/medium",
                color: "text-default",
                children: z.intl.string(z.t["2m/g2c"]),
            }),
            (0, l.jsxs)("div", {
                className: ej.ES,
                children: [
                    null != d &&
                        (0, l.jsx)("img", { className: ej.Tw, src: d, alt: "", "aria-hidden": !0, draggable: !1 }),
                    (0, l.jsxs)("div", {
                        className: ej.Bd,
                        children: [
                            null != c && (0, l.jsx)(g.E, { id: i, variant: "body-sm/medium", children: c }),
                            null != r
                                ? (0, l.jsx)(ey.z, {
                                      value: s?.current ?? 0,
                                      minValue: s?.floor ?? 0,
                                      maxValue: r,
                                      size: "md",
                                      className: ej.hr,
                                      ...u,
                                  })
                                : null != s &&
                                  (0, l.jsx)(ey.z, { isIndeterminate: !0, size: "md", className: ej.hr, ...u }),
                        ],
                    }),
                    null != o &&
                        (0, l.jsx)("img", { className: ej.Tw, src: o, alt: "", "aria-hidden": !0, draggable: !1 }),
                ],
            }),
        ],
    });
}
var eN = t(824114),
    eE = t(725859);
function eA(e) {
    return e === Q.$.GAME_VARIETY || e === Q.$.STREAMING || e === Q.$.GAME_TIME;
}
function eI(e) {
    if (e.badge_id === Q.$.PREMIUM_TENURE || e.badge_id === Q.$.GUILD_BOOSTER)
        return (function (e) {
            if ((e.badge_id !== Q.$.PREMIUM_TENURE && e.badge_id !== Q.$.GUILD_BOOSTER) || null == e.obtained_at)
                return;
            let a = new Date(e.obtained_at);
            if (Number.isNaN(a.getTime())) return;
            let t = new Date(),
                l = (t.getUTCFullYear() - a.getUTCFullYear()) * 12 + t.getUTCMonth() - a.getUTCMonth(),
                n = new Date(a);
            (n.setUTCDate(1), n.setUTCMonth(a.getUTCMonth() + l));
            let i = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth() + 1, 0)).getUTCDate();
            if ((n.setUTCDate(Math.min(a.getUTCDate(), i)), t < n && l--, l < 0)) return;
            let s = Math.floor(l / 12),
                r = l % 12;
            return s > 0 && r > 0
                ? z.intl.formatToPlainString(z.t.X3Qd8c, { years: s, months: r })
                : s > 0
                  ? z.intl.formatToPlainString(z.t.PClsrw, { years: s })
                  : r > 0
                    ? z.intl.formatToPlainString(z.t.kridzK, { months: r })
                    : z.intl.string(z.t["0GsO43"]);
        })(e);
    if (eA(e.badge_id)) {
        let a = (function (e) {
            if (!eA(e.badge_id)) return;
            let a = e.badge_id === Q.$.GAME_VARIETY ? eN.m.GAMES : eN.m.HOURS;
            return e.stats?.find((e) => e.unit === a)?.value;
        })(e);
        if (null == a) return;
        return e.badge_id === Q.$.GAME_VARIETY
            ? z.intl.formatToPlainString(z.t["r/EUap"], { count: a })
            : z.intl.formatToPlainString(z.t.xCjYxK, { hours: a });
    }
    return (0, F.uJ)(e.info_label) ? void 0 : e.info_label;
}
function eC(e) {
    let { badge: a, tier: t, label: n, avatarUrl: i, username: s, onClick: r } = e,
        d =
            t.simple_icon_url ??
            t.simple_icon_raster_url ??
            t.complex_icon_static_url ??
            a.simple_icon_url ??
            a.complex_icon_static_url,
        o = (0, l.jsxs)(l.Fragment, {
            children: [
                null != i && (0, l.jsx)("img", { className: eE.my, src: i, alt: "", "aria-hidden": !0 }),
                (0, l.jsx)(g.E, {
                    tag: "span",
                    variant: "body-xs/medium",
                    color: "text-subtle",
                    lineClamp: 1,
                    className: eE.Xh,
                    children: s,
                }),
            ],
        });
    return (0, l.jsxs)("div", {
        className: eE.Nr,
        children: [
            null != d && (0, l.jsx)("img", { className: eE.Kk, src: d, alt: "", "aria-hidden": !0, draggable: !1 }),
            (0, l.jsxs)("div", {
                className: eE.Pf,
                children: [
                    (0, l.jsx)(g.E, {
                        variant: "body-xs/semibold",
                        color: "text-default",
                        className: eE.TH,
                        lineClamp: 2,
                        children: n,
                    }),
                    null != r
                        ? (0, l.jsx)("button", {
                              type: "button",
                              className: eE.kQ,
                              "aria-label": `${z.intl.string(z.t.LuZzxn)}: ${z.intl.string(z.t.msyp90)}`,
                              onClick: r,
                              children: o,
                          })
                        : (0, l.jsx)("div", { className: eE.kQ, children: o }),
                ],
            }),
        ],
    });
}
function eT(e) {
    let {
            badge: a,
            viewerBadge: t,
            displayedUserId: n,
            targetUsername: i,
            onViewOwnBadge: r,
            viewerTier: d,
            displayedTier: o,
        } = e,
        c = p({ location: "BadgeSocialComparison" }),
        u = (0, s.bG)([_.default], () => _.default.getCurrentUser()),
        g = (0, s.bG)([_.default], () => (null != n ? _.default.getUser(n) : void 0), [n]);
    if (!c) return null;
    let m = eI(t),
        b = eI(a);
    return null == m || null == b
        ? null
        : (0, l.jsxs)("div", {
              className: eE.V,
              children: [
                  (0, l.jsx)(eC, {
                      badge: t,
                      tier: d,
                      label: m,
                      avatarUrl: u?.getAvatarURL(void 0, 32, !1),
                      username: z.intl.string(z.t.LuZzxn),
                      onClick: r,
                  }),
                  (0, l.jsx)(eC, {
                      badge: a,
                      tier: o,
                      label: b,
                      avatarUrl: g?.getAvatarURL(void 0, 32, !1),
                      username: i ?? g?.username ?? z.intl.string(z.t.KD6OJJ),
                  }),
              ],
          });
}
function eU(e) {
    let { badge: a, viewerBadge: t } = e,
        n = (0, E.YU)(t, t.current_tier),
        i = (0, E.YU)(a, a.current_tier);
    return null == n || null == i ? null : (0, l.jsx)(eT, { ...e, viewerTier: n, displayedTier: i });
}
var eS = t(647729),
    ew = t(873571),
    eO = t(194261),
    eB = t(140735),
    eR = t(836825);
function eD(e) {
    let { badge: a, isViewingOtherUser: t, targetUsername: i, isViewerOnUpgradeableNitro: s = !1 } = e,
        r = n.useId(),
        d = t && null != i;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            d &&
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(D.c, {}),
                        (0, l.jsx)("div", {
                            className: eR.u4,
                            children: (0, l.jsx)(g.E, {
                                id: r,
                                variant: "body-sm/medium",
                                children: z.intl.formatToPlainString(z.t.KyTwIh, { username: i }),
                            }),
                        }),
                    ],
                }),
            (0, l.jsx)("div", {
                className: eR.SV,
                role: "list",
                "aria-label": d ? void 0 : a.name,
                "aria-labelledby": d ? r : void 0,
                children: a.tiers.map((e) => {
                    let n = e.owned,
                        i = !n && a.owned,
                        r = e.simple_icon_url ?? e.complex_icon_static_url,
                        d = e.name,
                        o = (0, E.Vs)({ tier: e, isUnlocked: n, isViewingOtherUser: t, isViewerOnUpgradeableNitro: s });
                    return (0, l.jsxs)(
                        "div",
                        {
                            role: "listitem",
                            className: U()(eR.zh, i && eR.ZF),
                            children: [
                                null != r &&
                                    (0, l.jsx)("img", {
                                        className: eR.Hw,
                                        src: r,
                                        alt: "",
                                        "aria-hidden": !0,
                                        draggable: !1,
                                    }),
                                (0, l.jsxs)("div", {
                                    className: eR.hI,
                                    children: [
                                        null != d &&
                                            (0, l.jsx)(g.E, {
                                                variant: "body-xs/semibold",
                                                color: n ? "text-default" : "text-muted",
                                                className: eR.nU,
                                                children: d,
                                            }),
                                        "" !== o &&
                                            (0, l.jsxs)(g.E, {
                                                variant: "body-xs/normal",
                                                color: n ? "text-subtle" : "text-muted",
                                                className: eR.nU,
                                                children: [
                                                    !n &&
                                                        (0, l.jsx)(eO.LockIcon, {
                                                            size: "xxs",
                                                            color: "currentColor",
                                                            className: eR.Ks,
                                                            "aria-hidden": !0,
                                                        }),
                                                    o,
                                                ],
                                            }),
                                    ],
                                }),
                                (0, l.jsx)(eB.A, { children: z.intl.string(n ? z.t.sTFApF : z.t.uHtDcT) }),
                            ],
                        },
                        e.key,
                    );
                }),
            }),
        ],
    });
}
var eM = t(260981),
    ek = t(540418),
    eG = t(907085),
    eL = t(179820),
    e$ = t(954080);
function eP() {
    return (0, l.jsx)(G.A, { height: 3, width: 3, "aria-hidden": "true", className: e$.zN });
}
function eF(e) {
    let { segments: a } = e;
    return 0 === a.length
        ? null
        : (0, l.jsx)("div", {
              className: e$.U3,
              children: a.map((e, a) => {
                  let { key: t, node: n } = e;
                  return (0, l.jsxs)("span", { className: e$.Hq, children: [a > 0 && (0, l.jsx)(eP, {}), n] }, t);
              }),
          });
}
function eV(e) {
    let {
            badge: a,
            viewerBadge: t,
            onClose: i,
            isViewingOtherUser: r,
            targetUsername: d,
            displayedUserId: c,
            viewerOwnsBadge: b,
            isSocialComparisonEnabled: x,
            onViewOwnBadge: h,
            onViewOwnCatalog: v,
            isUnread: f = !1,
            unlock: y,
            showNewTag: j = !1,
        } = e,
        p = y ?? a,
        N = y ?? t,
        I = (0, E.DW)(p),
        C = (0, s.bG)([k.Ay], () => k.Ay.useReducedMotion),
        [T, G] = n.useState(null),
        Y = null != y && T?.unlock === y,
        J = Y && T?.isMotionSkipped === !0,
        q = n.useCallback((e) => G(null != y ? { unlock: y, isMotionSkipped: e } : null), [y]),
        W = !C && (null != y ? !Y : f),
        X = !C && Y,
        ee = n.useMemo(
            () =>
                null != y
                    ? (0, eS.$)({ isLevelUp: null != (0, E.YU)(y, y.previous_acked_tier), isMotionSkipped: J })
                    : void 0,
            [J, y],
        );
    n.useEffect(() => {
        if (!f) return;
        let { previousTier: e, currentTier: a } = (0, ew.VR)(p, p.previous_acked_tier);
        async function t(e) {
            if (null != e)
                try {
                    await (0, P.S4)(e);
                } catch {}
        }
        (t((0, ew.AO)(p, e, !0)), t((0, ew.AO)(p, a, !1)));
    }, [p, f]);
    let { animatedUrl: ea, imageUrl: et } = (0, V.NC)(p, I, C),
        el = I?.rarity ?? p.rarity,
        en =
            (function (e) {
                if (null == e) return null;
                switch (e) {
                    case S.x.COMMON:
                        return {
                            type: { text: z.intl.string(z.t.L0K5ci) },
                            variant: "rarity-common",
                            icon: eM.ExperimentalCommonIcon,
                        };
                    case S.x.RARE:
                        return {
                            type: { text: z.intl.string(z.t["sTx/5z"]) },
                            variant: "rarity-rare",
                            icon: ek.ExperimentalRareIcon,
                        };
                    case S.x.EPIC:
                        return {
                            type: { text: z.intl.string(z.t.RD8RiN) },
                            variant: "rarity-epic",
                            icon: eG.ExperimentalEpicIcon,
                        };
                    case S.x.MYTHIC:
                        return {
                            type: { text: z.intl.string(z.t.vqc1ol) },
                            variant: "rarity-mythic",
                            icon: eL.ExperimentalMythicIcon,
                        };
                    default:
                        return null;
                }
            })(el) ?? void 0,
        es = (function (e) {
            if (e !== Q.$.ORB_VOID || ei.T.getConfig({ location: "badge_directory_enter_void_cta" }).enabled)
                return eg[e];
        })(p.badge_id),
        { isNitro: er, eyebrow: ed, displayName: eo } = (0, V.iC)(p, I),
        ec = (0, V.f)(p),
        eu = (p.tiers?.length ?? 0) > 0,
        eb = (function (e) {
            let [a, t] = n.useState(H),
                [l, i] = n.useState(e);
            return (e !== l && (i(e), t(H())), a);
        })(p.badge_id),
        ex = (0, V.HA)(p, eb),
        e_ = (0, F.uJ)(p.info_label) ? void 0 : p.info_label,
        ev = p.owned && el !== S.x.COMMON && null != en,
        ef = [];
    (null != e_ &&
        ef.push({
            key: "info",
            node: (0, l.jsx)(g.E, {
                tag: "span",
                variant: "body-xs/medium",
                color: "text-subtle",
                className: e$.$L,
                children: e_,
            }),
        }),
        ef.push({
            key: "status",
            node: (0, l.jsx)(g.E, {
                tag: "span",
                variant: "body-xs/medium",
                color: "text-subtle",
                className: e$.$L,
                children: ex,
            }),
        }),
        ev && ef.push({ key: "rarity", node: (0, l.jsx)(w.E, { ...en }) }));
    let ey = _.default.getCurrentUser()?.premiumType,
        ej = (0, V.Rt)(p, ey),
        eN = (0, V.JV)({ badge: p, viewerBadge: N, isViewerOnUpgradeableNitro: ej }),
        eE = n.useCallback(() => {
            null != es &&
                ((0, A.default)({
                    actionName: "primary_badge_action_clicked",
                    badge: p,
                    displayedUserId: c,
                    isSociallyNavigated: r,
                    source: "directory",
                    surface: "badge_details",
                }),
                i(),
                M.A.popAll(),
                es.ctaAction());
        }, [p, c, r, es, i]),
        eA = (0, V.eJ)({ badge: p, isViewingOtherUser: r, viewerOwnsBadge: b })
            ? (0, l.jsx)(O.w, { type: "info", message: z.intl.format(z.t.vFekBs, { onViewBadges: v }), role: "none" })
            : null,
        eC = (function (e) {
            let { badge: a, isViewingOtherUser: t } = e,
                l = (0, s.bG)([K.A], () => K.A.hasConsented(Z.YAq.PERSONALIZATION));
            return (0, E.Jn)(a.badge_id) && !t && !l;
        })({ badge: p, isViewingOtherUser: r }),
        eT =
            r &&
            p.owned &&
            null != p.current_tier &&
            N?.owned === !0 &&
            null != N.current_tier &&
            eu &&
            null != (0, E.YU)(N, N.current_tier) &&
            null != (0, E.YU)(p, p.current_tier),
        eO = x && eT && null != N && null != eI(p) && null != eI(N),
        eB = eO && !er,
        eR = (function (e) {
            let { badge: a, viewerBadge: t, isViewingOtherUser: l } = e,
                n = (0, s.bG)([K.A], () => K.A.hasConsented(Z.YAq.PERSONALIZATION)),
                i = t ?? a,
                r = null != (0, E.YU)(i, i.next_tier),
                d = (0, E.Jn)(a.badge_id) && !n;
            return !l && i.owned && r && !d;
        })({ badge: p, viewerBadge: N, isViewingOtherUser: r }),
        eP = !(0, F.uJ)(eN),
        eV = eR || eP || eu,
        ez = r ? p : (N ?? p),
        eY = es?.ctaButtonProps?.fullWidth === !0;
    return (0, l.jsx)(B.F, {
        forceLevel: 2,
        children: (0, l.jsxs)("div", {
            id: em,
            role: "tabpanel",
            "aria-labelledby": eh(p.badge_id),
            className: U()(e$.SV, eO && e$.lo),
            style: ee,
            children: [
                (0, l.jsx)("div", { className: e$.Gw, children: (0, l.jsx)(o.J, { onClick: i, size: "sm" }) }),
                (0, l.jsxs)(R.d_, {
                    className: U()(e$.C9, W && e$.uT, X && e$.CY),
                    children: [
                        (0, l.jsx)("div", {
                            className: U()(e$.Rm, eB && e$._c),
                            children: j
                                ? (0, l.jsx)(w.E, { type: "new", variant: "primary" })
                                : eO
                                  ? (0, l.jsx)(w.E, { type: "beta" })
                                  : null,
                        }),
                        null != y
                            ? (0, l.jsx)(
                                  eS.A,
                                  {
                                      badge: y,
                                      previousTierKey: y.previous_acked_tier,
                                      canStart: !0,
                                      surface: "badge_details",
                                      onStart: q,
                                  },
                                  `${y.badge_id}:${y.current_tier}`,
                              )
                            : null != et &&
                              (0, l.jsx)("img", {
                                  className: U()(e$.y2, null != ea && er && e$.Zl, eB && e$.tE),
                                  src: et,
                                  alt: "",
                                  "aria-hidden": !0,
                                  crossOrigin: f && null == ea ? "anonymous" : void 0,
                                  draggable: !1,
                              }),
                        (0, l.jsxs)("div", {
                            className: U()(e$.OU, eB && e$.bO),
                            children: [
                                (0, l.jsxs)("div", {
                                    className: e$.cQ,
                                    children: [
                                        (null != y || f) &&
                                            !C &&
                                            (0, l.jsx)(u.D, {
                                                variant: "heading-lg/semibold",
                                                color: "text-strong",
                                                className: U()(e$.BI, Y && e$.Dp),
                                                "aria-hidden": !0,
                                                children: (0, E.kD)(p, p.previous_acked_tier),
                                            }),
                                        (0, l.jsxs)("div", {
                                            className: e$.nj,
                                            children: [
                                                (0, l.jsxs)(u.D, {
                                                    variant: er ? "nitro-sm" : "display-sm",
                                                    color: "text-strong",
                                                    className: U()(e$._r, er && e$.ve),
                                                    children: [
                                                        null != ed &&
                                                            (0, l.jsx)(g.E, {
                                                                tag: "span",
                                                                variant: "body-sm/medium",
                                                                color: "text-subtle",
                                                                className: e$.$g,
                                                                children: ed,
                                                            }),
                                                        (0, l.jsx)("span", { className: e$.do, children: eo }),
                                                    ],
                                                }),
                                                (0, l.jsx)(eF, { segments: ef }),
                                            ],
                                        }),
                                    ],
                                }),
                                (0, l.jsxs)("div", {
                                    className: e$.oA,
                                    children: [
                                        eT &&
                                            null != N &&
                                            (0, l.jsx)(eU, {
                                                badge: p,
                                                viewerBadge: N,
                                                displayedUserId: c,
                                                targetUsername: d,
                                                onViewOwnBadge: h,
                                            }),
                                        eC &&
                                            (0, l.jsx)(O.w, {
                                                type: "info",
                                                message: z.intl.format(z.t.Zh44ni, {
                                                    onGoToSettings: () =>
                                                        (0, $.openUserSettings)(
                                                            L.WebUserSettings.DATA_USAGE_PERSONALIZATION_SETTING,
                                                        ),
                                                }),
                                                role: "none",
                                            }),
                                        eV &&
                                            (0, l.jsxs)("div", {
                                                className: e$.d9,
                                                children: [
                                                    eR &&
                                                        (0, l.jsxs)(l.Fragment, {
                                                            children: [
                                                                (0, l.jsx)(ep, { badge: p, viewerBadge: N }),
                                                                (0, l.jsx)(D.c, {}),
                                                            ],
                                                        }),
                                                    eP &&
                                                        (0, l.jsxs)("div", {
                                                            className: U()(e$.E4, (!eu || eY) && e$.H),
                                                            children: [
                                                                (0, l.jsxs)("div", {
                                                                    className: e$.jv,
                                                                    children: [
                                                                        ec &&
                                                                            (0, l.jsx)(g.E, {
                                                                                variant: "body-xs/medium",
                                                                                color: "text-subtle",
                                                                                className: e$.c$,
                                                                                children: z.intl.string(z.t["/Gmn3f"]),
                                                                            }),
                                                                        (0, l.jsx)(g.E, {
                                                                            variant: "body-sm/medium",
                                                                            color: "text-default",
                                                                            className: e$.ij,
                                                                            children: eN,
                                                                        }),
                                                                    ],
                                                                }),
                                                                null != es &&
                                                                    (0, l.jsx)(m.$, {
                                                                        variant: (0, V.Vg)({
                                                                            isNitro: er,
                                                                            isViewerOnUpgradeableNitro: ej,
                                                                            viewerOwnsBadge: b,
                                                                        }),
                                                                        size: "sm",
                                                                        onClick: eE,
                                                                        text: es.ctaLabel({
                                                                            owned: b,
                                                                            isViewerOnUpgradeableNitro: ej,
                                                                        }),
                                                                        ...es.ctaButtonProps,
                                                                    }),
                                                            ],
                                                        }),
                                                    eu &&
                                                        (0, l.jsx)("div", {
                                                            className: e$.cJ,
                                                            children: (0, l.jsx)(eD, {
                                                                badge: ez,
                                                                isViewingOtherUser: r,
                                                                targetUsername: d,
                                                                isViewerOnUpgradeableNitro: ej,
                                                            }),
                                                        }),
                                                    null != eA && (0, l.jsx)("div", { className: e$.Z6, children: eA }),
                                                ],
                                            }),
                                        !eV && eA,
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
var ez = t(470739);
function eY(e) {
    let {
            transitionState: a,
            onClose: t,
            initialBadgeId: j,
            targetUserId: T,
            targetUsername: U,
            viewingCurrentUserBadges: S,
            onCloseAnalyticsContextChange: w,
        } = e,
        O = (0, s.bG)([_.default], () => _.default.getCurrentUser()?.id),
        B = null == T || T === O,
        R = !B && null != T && !0 !== S,
        D = R ? T : O,
        M = null != D ? `viewed_user:${R ? "other" : "self"}` : void 0,
        [k, G] = n.useState(j ?? null),
        L = (0, s.yK)([y.Ay], () => (null != D ? y.Ay.getBadges(D) : []), [D]),
        $ = (0, s.bG)([y.Ay], () => null != D && y.Ay.hasCatalogFor(D), [D]),
        P = (0, s.bG)([y.Ay], () => y.Ay.hasCatalogFetchErrorFor(D), [D]),
        F = (0, s.bG)([y.Ay], () => null != D && !y.Ay.isCatalogStaleFor(D), [D]),
        V = !R && L.some((e) => e.owned && !0 === e.has_updates),
        Y = (0, N.e)({ location: "BadgeDirectoryModal", hasUnread: V }),
        H = p({ location: "BadgeDirectoryModal", autoTrackExposure: !1 });
    (n.useEffect(() => {
        null != D && (!y.Ay.hasCatalogFor(D) || y.Ay.isCatalogStaleFor(D)) && (0, v.RS)(D, { isAutomatic: !0 });
        let e = R ? O : T;
        !B && null != e && (!y.Ay.hasCatalogFor(e) || y.Ay.isCatalogStaleFor(e)) && (0, v.RS)(e, { isAutomatic: !0 });
    }, [D, B, R, O, T]),
        n.useEffect(() => {
            null != M && b.A.increment({ name: i.K.BADGE_DIRECTORY_MODAL_OPEN, tags: [M] });
        }, [M]));
    let K = n.useMemo(() => {
            let { earnable: e, owned: a } = (0, E.in)(L);
            if (R) return a[0]?.badge_id ?? null;
            let t = Y ? a.find((e) => !0 === e.has_updates) : void 0;
            return t?.badge_id ?? a[0]?.badge_id ?? e[0]?.badge_id ?? null;
        }, [L, Y, R]),
        Z = null != k && null != D ? y.Ay.getBadgeById(k, D) : void 0,
        J = null != K && null != D ? y.Ay.getBadgeById(K, D) : void 0,
        q = Z ?? J;
    n.useLayoutEffect(() => {
        w({ badge: q, displayedUserId: D, isSociallyNavigated: R });
    }, [D, R, w, q]);
    let W = !$ && !P,
        Q = !$ && P,
        X = !R;
    n.useEffect(() => {
        Q && null != M && b.A.increment({ name: i.K.BADGE_DIRECTORY_ERROR_STATE_VIEWED, tags: [M] });
    }, [Q, M]);
    let ee = (0, s.bG)([y.Ay], () => (null != O && null != q ? y.Ay.getBadgeById(q.badge_id, O) : void 0), [q, O]),
        ea = ee?.owned ?? !1,
        et = n.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                (0, ez.openBadgeDirectoryModal)({ ...e, stackingBehavior: "replace" }).then(() => {
                    t();
                });
            },
            [t],
        ),
        el = n.useCallback(() => {
            null != O &&
                null != T &&
                ((0, A.default)({
                    actionName: "view_your_badges_pressed",
                    badge: q,
                    displayedUserId: D,
                    isSociallyNavigated: R,
                }),
                et({ targetUserId: T, targetUsername: U, viewingCurrentUserBadges: !0 }));
        }, [O, D, R, q, et, T, U]),
        en = n.useCallback(() => {
            null != T &&
                null != q &&
                ((0, A.default)({
                    actionName: "view_your_badges_pressed",
                    badge: q,
                    displayedUserId: D,
                    isSociallyNavigated: R,
                }),
                et({ initialBadgeId: q.badge_id, targetUserId: T, targetUsername: U, viewingCurrentUserBadges: !0 }));
        }, [D, R, q, et, T, U]),
        ei = n.useCallback(() => {
            null != D && (0, v.RS)(D, { isRetry: !0 });
        }, [D]),
        es = n.useCallback(() => {
            t();
        }, [t]),
        er = n.useCallback(() => {
            null != O &&
                ((0, A.default)({
                    actionName: "customize_your_badges_pressed",
                    badge: q,
                    displayedUserId: D,
                    isSociallyNavigated: R,
                }),
                es(),
                I.A.setState({ isOpen: !0 }),
                (0, h.kN)(O) || (0, x.openUserProfileModal)({ userId: O }));
        }, [O, D, es, R, q]),
        ed = q?.badge_id;
    (0, C.G5)({ badgeId: ed, enabled: X });
    let eo = Y && !R && q?.has_updates === !0,
        ec = (0, s.bG)([f.A], () => X && null != ed && (0, C.Ce)(ed) && !f.A.getSeenBadgeIndicators().has(ed), [ed, X]),
        [eu, eg] = n.useState(null);
    eu?.badgeId !== ed && eg({ badgeId: ed, hadNewIndicator: ec });
    let em = null != eu && eu.badgeId === ed && eu.hadNewIndicator,
        eb = (0, N.e)({ location: "BadgeDirectoryModal", hasUnread: em }) && em,
        eh = a === d.ip.ENTERED && (F || P),
        [e_, ev] = n.useState(null);
    return (
        null != e_ && e_.badge_id !== ed ? ev(null) : null == e_ && eo && eh && null != q && ev({ ...q }),
        n.useEffect(() => {
            null != e_ && (G(e_.badge_id), (0, v.zd)(e_.badge_id));
        }, [e_]),
        n.useEffect(() => {
            null != q &&
                (0, A.default)({
                    actionName: "badge_detail_viewed",
                    badge: q,
                    displayedUserId: D,
                    isSociallyNavigated: R,
                    hasUnreadIndicator: eo,
                });
        }, [ed, D, R]),
        (0, l.jsx)(r.EO, {
            "data-migration-pending": !0,
            parentComponent: "BadgeDirectoryModal",
            "aria-label": z.intl.string(z.t.PEjP4L),
            transitionState: a,
            size: r.rI.DYNAMIC,
            hideShadow: !0,
            className: ex.CR,
            children: (0, l.jsxs)(r.$m, {
                "data-migration-pending": !0,
                scrollbarType: "none",
                className: ex.jE,
                children: [
                    (W || Q || null == q) &&
                        (0, l.jsx)("div", { className: ex.b, children: (0, l.jsx)(o.J, { onClick: es, size: "sm" }) }),
                    W
                        ? (0, l.jsx)("div", { className: ex.Lq, children: (0, l.jsx)(c.y, {}) })
                        : Q
                          ? (0, l.jsxs)("div", {
                                className: ex.IU,
                                children: [
                                    (0, l.jsx)(u.D, {
                                        variant: "heading-lg/semibold",
                                        color: "text-strong",
                                        children: z.intl.string(z.t.iufib1),
                                    }),
                                    (0, l.jsx)(g.E, {
                                        variant: "body-sm/medium",
                                        color: "text-subtle",
                                        className: ex.TQ,
                                        children: z.intl.string(z.t.eAn6z2),
                                    }),
                                    (0, l.jsx)(m.$, {
                                        variant: "primary",
                                        size: "sm",
                                        onClick: ei,
                                        text: z.intl.string(z.t["7NqTJn"]),
                                    }),
                                ],
                            })
                          : (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)(ef, {
                                        selectedBadgeId: q?.badge_id ?? null,
                                        onSelectBadge: G,
                                        displayedUserId: D,
                                        isViewingOtherUser: R,
                                        targetUsername: U,
                                        onViewOwnCatalog: el,
                                        onCustomizeBadges: er,
                                        showBadgeIndicators: X,
                                    }),
                                    null != q &&
                                        (0, l.jsx)(eV, {
                                            badge: q,
                                            viewerBadge: ee,
                                            onClose: es,
                                            isViewingOtherUser: R,
                                            targetUsername: U,
                                            displayedUserId: D,
                                            viewerOwnsBadge: ea,
                                            isSocialComparisonEnabled: H,
                                            onViewOwnBadge: en,
                                            onViewOwnCatalog: el,
                                            isUnread: eo,
                                            unlock: e_,
                                            showNewTag: eb,
                                        }),
                                ],
                            }),
                ],
            }),
        })
    );
}
