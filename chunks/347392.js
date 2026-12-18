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
    I = t(861304),
    A = t(248284),
    C = t(737667);
t(321073);
var T = t(503698),
    U = t.n(T),
    S = t(70283),
    O = t(536001),
    B = t(805251),
    w = t(683071),
    R = t(707554),
    D = t(95362),
    M = t(404778),
    k = t(136969),
    G = t(775602),
    L = t(640708),
    $ = t(780964),
    P = t(766075),
    F = t(515718),
    V = t(240248),
    z = t(49253),
    Y = t(146587);
let H = [Y.t["6zFA/T"], Y.t.wzZHKl, Y.t["+ED/nf"]];
function K() {
    let e = Math.floor(Math.random() * H.length);
    return Y.intl.string(H[e]);
}
var Z = t(153488),
    J = t(652215),
    q = t(837381),
    W = t(116903),
    Q = t(741918),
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
        [S.$.STAFF]: {
            ctaLabel: () => Y.intl.string(Y.t.q7A8hP),
            ctaAction: () => (0, el.A)("https://discord.com/careers"),
        },
        [S.$.PREMIUM_TENURE]: {
            ctaLabel: (e) => {
                let { owned: a, isViewerOnUpgradeableNitro: t } = e;
                return !0 === t ? Y.intl.string(Y.t.uKFeS1) : a ? Y.intl.string(Y.t.xGjjkd) : Y.intl.string(Y.t.BTxm69);
            },
            ctaAction: () => (0, eo.pX)(J.BVt.NITRO_HOME),
        },
        [S.$.GUILD_BOOSTER]: {
            ctaLabel: (e) => {
                let { owned: a } = e;
                return a ? Y.intl.string(Y.t.VMvz3m) : Y.intl.string(Y.t.xFVZeU);
            },
            ctaAction: () => (0, P.openUserSettings)($.WebUserSettings.PREMIUM_GUILD_SUBSCRIPTIONS_PANEL),
        },
        [S.$.ORB_PROFILE]: {
            ctaLabel: () => Y.intl.string(Y.t.fG3RIg),
            ctaAction: () => (0, eo.pX)(J.BVt.COLLECTIBLES_SHOP_WITH_TAB(ec.G2.ORBS)),
        },
        [S.$.QUEST_COMPLETED]: {
            ctaLabel: () => Y.intl.string(Y.t.swICIT),
            ctaAction: () => (0, ed.m)({ fromContent: et.u.QUEST_BADGE }),
        },
        [S.$.ORB_VOID]: {
            ctaLabel: () => Y.intl.string(Y.t.IKc5D7),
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
        [S.$.GIFTING]: {
            ctaLabel: () => Y.intl.string(Y.t["nUA/JW"]),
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
        d = (0, q.rm)(s),
        o = a.owned ? a.current_tier : a.next_tier,
        c =
            null != o
                ? a.tiers.find((e) => {
                      let { key: a } = e;
                      return a === o;
                  })
                : void 0,
        u = a.badge_id === S.$.PREMIUM_TENURE ? (c?.name ?? c?.key) : c?.name,
        g = null != u ? `${a.name}, ${u}` : a.name,
        m = r ? `${g}, ${Y.intl.string(Y.t.y2b7CA)}` : g,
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
        d = (0, W.Ay)({
            id: t,
            isEnabled: !0,
            orientation: Q.Gl.HORIZONTAL,
            scrollToStart: () => Promise.resolve(),
            scrollToEnd: () => Promise.resolve(),
        });
    return (0, l.jsxs)("div", {
        className: ex.zE,
        children: [
            "heading" === a.type &&
                (0, l.jsx)(u.D, { id: a.id, variant: "heading-xs/medium", color: "text-default", children: a.text }),
            (0, l.jsx)(q.hD, {
                navigator: d,
                children: (0, l.jsx)(q.PR, {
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
        I = n.useMemo(() => new Set(x ? j.filter((e) => !0 === e.has_updates).map((e) => e.badge_id) : []), [x, j]),
        A = (0, N.e)({ location: "BadgeDirectoryPanel", hasUnread: I.size > 0 }),
        T = n.useMemo(() => (A ? new Set([...p, ...I]) : p), [A, p, I]),
        U = (function (e, a) {
            let t = (0, s.bG)([_.default], () => (null != e ? _.default.getUser(e) : void 0), [e]);
            if (null != t && a)
                return (0, ea.ku)({ id: t.id, avatar: t.avatar, discriminator: t.discriminator }, !1, 48);
        })(r, d),
        S = null != o ? ((a = Array.from(o)).length > 19 ? `${a.slice(0, 19).join("")}...` : o) : null,
        O = null != o && S !== o,
        B =
            null != S && O && null != U
                ? (0, l.jsxs)("span", {
                      className: ex._p,
                      children: [(0, l.jsx)(ee.eu, { src: U, size: eb._3.SIZE_24, "aria-hidden": !0 }), S],
                  })
                : S,
        w = d && null != B ? Y.intl.format(Y.t.EIcwoe, { username: B }) : Y.intl.string(Y.t.UqnlQF),
        M = d && null != o ? Y.intl.string(Y.t["75s2Rq"]) : Y.intl.string(Y.t["62xU4E"]),
        k = d && null != o ? Y.intl.formatToPlainString(Y.t.BCjSZy, { username: o }) : Y.intl.string(Y.t.UqnlQF);
    return (0, l.jsx)("div", {
        className: ex.ws,
        children: (0, l.jsxs)(R.F, {
            component: (0, l.jsxs)("div", {
                className: ex.NG,
                children: [
                    (0, l.jsxs)("div", {
                        className: ex.kc,
                        children: [
                            !O && null != U && (0, l.jsx)(ee.eu, { src: U, size: eb._3.SIZE_24, "aria-hidden": !0 }),
                            (0, l.jsx)(u.D, { variant: "heading-lg/semibold", color: "text-strong", children: w }),
                        ],
                    }),
                    (0, l.jsx)(g.E, { variant: "body-sm/medium", color: "text-subtle", children: M }),
                ],
            }),
            children: [
                (0, l.jsxs)(D.Ip, {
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
                                    text: Y.intl.string(Y.t["0YzU//"]),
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
                              text: Y.intl.string(Y.t.msyp90),
                          })
                        : (0, l.jsx)(m.$, {
                              variant: "secondary",
                              size: "sm",
                              fullWidth: !0,
                              onClick: b,
                              text: Y.intl.string(Y.t["6CLLyH"]),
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
        { progress: s, threshold: r, currentArtUrl: d, nextArtUrl: o, helperText: c } = (0, z.dy)(a, t),
        u = null != c ? { "aria-labelledby": i } : { "aria-label": Y.intl.string(Y.t.Uwhb1l) };
    return (0, l.jsxs)("div", {
        className: ej.NE,
        children: [
            (0, l.jsx)(g.E, {
                variant: "body-sm/medium",
                color: "text-default",
                children: Y.intl.string(Y.t["2m/g2c"]),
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
function eI(e) {
    return e === S.$.GAME_VARIETY || e === S.$.STREAMING || e === S.$.GAME_TIME;
}
function eA(e) {
    let a = (function (e) {
        if (e.badge_id !== S.$.ORB_VOID) return;
        let a = e.stats?.find((e) => e.unit === eN.m.BURNT_ORBS)?.value;
        if (null != a) return Y.intl.formatToPlainString(Y.t.IMO6EL, { count: a });
    })(e);
    if (null != a) return a;
    if (e.badge_id === S.$.PREMIUM_TENURE || e.badge_id === S.$.GUILD_BOOSTER)
        return (function (e) {
            if ((e.badge_id !== S.$.PREMIUM_TENURE && e.badge_id !== S.$.GUILD_BOOSTER) || null == e.obtained_at)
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
                ? Y.intl.formatToPlainString(Y.t.X3Qd8c, { years: s, months: r })
                : s > 0
                  ? Y.intl.formatToPlainString(Y.t.PClsrw, { years: s })
                  : r > 0
                    ? Y.intl.formatToPlainString(Y.t.kridzK, { months: r })
                    : Y.intl.string(Y.t["0GsO43"]);
        })(e);
    if (eI(e.badge_id)) {
        let a = (function (e) {
            if (!eI(e.badge_id)) return;
            let a = e.badge_id === S.$.GAME_VARIETY ? eN.m.GAMES : eN.m.HOURS;
            return e.stats?.find((e) => e.unit === a)?.value;
        })(e);
        if (null == a) return;
        return e.badge_id === S.$.GAME_VARIETY
            ? Y.intl.formatToPlainString(Y.t["r/EUap"], { count: a })
            : Y.intl.formatToPlainString(Y.t.xCjYxK, { hours: a });
    }
    return (0, V.uJ)(e.info_label) ? void 0 : e.info_label;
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
                              "aria-label": `${Y.intl.string(Y.t.LuZzxn)}: ${Y.intl.string(Y.t.msyp90)}`,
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
    let m = eA(t),
        b = eA(a);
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
                      username: Y.intl.string(Y.t.LuZzxn),
                      onClick: r,
                  }),
                  (0, l.jsx)(eC, {
                      badge: a,
                      tier: o,
                      label: b,
                      avatarUrl: g?.getAvatarURL(void 0, 32, !1),
                      username: i ?? g?.username ?? Y.intl.string(Y.t.KD6OJJ),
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
    eO = t(873571),
    eB = t(194261),
    ew = t(140735),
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
                        (0, l.jsx)(M.c, {}),
                        (0, l.jsx)("div", {
                            className: eR.u4,
                            children: (0, l.jsx)(g.E, {
                                id: r,
                                variant: "body-sm/medium",
                                children: Y.intl.formatToPlainString(Y.t.KyTwIh, { username: i }),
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
                                                        (0, l.jsx)(eB.LockIcon, {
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
                                (0, l.jsx)(ew.A, { children: Y.intl.string(n ? Y.t.sTFApF : Y.t.uHtDcT) }),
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
    return (0, l.jsx)(L.A, { height: 3, width: 3, "aria-hidden": "true", className: e$.zN });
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
            onCloseProfilePopout: r,
            isViewingOtherUser: d,
            targetUsername: c,
            displayedUserId: b,
            viewerOwnsBadge: x,
            isSocialComparisonEnabled: h,
            onViewOwnBadge: v,
            onViewOwnCatalog: f,
            isUnread: y = !1,
            unlock: j,
            showNewTag: p = !1,
        } = e,
        N = j ?? a,
        A = j ?? t,
        C = (0, E.DW)(N),
        T = (0, s.bG)([G.Ay], () => G.Ay.useReducedMotion),
        [L, H] = n.useState(null),
        q = null != j && L?.unlock === j,
        W = q && L?.isMotionSkipped === !0,
        Q = n.useCallback((e) => H(null != j ? { unlock: j, isMotionSkipped: e } : null), [j]),
        X = !T && (null != j ? !q : y),
        ee = !T && q,
        ea = n.useMemo(
            () =>
                null != j
                    ? (0, eS.$)({ isLevelUp: null != (0, E.YU)(j, j.previous_acked_tier), isMotionSkipped: W })
                    : void 0,
            [W, j],
        );
    n.useEffect(() => {
        if (!y) return;
        let { previousTier: e, currentTier: a } = (0, eO.VR)(N, N.previous_acked_tier);
        async function t(e) {
            if (null != e)
                try {
                    await (0, F.S4)(e);
                } catch {}
        }
        (t((0, eO.AO)(N, e, !0)), t((0, eO.AO)(N, a, !1)));
    }, [N, y]);
    let { animatedUrl: et, imageUrl: el } = (0, z.NC)(N, C, T),
        en = C?.rarity ?? N.rarity,
        es =
            (function (e) {
                if (null == e) return null;
                switch (e) {
                    case O.x.COMMON:
                        return {
                            type: { text: Y.intl.string(Y.t.L0K5ci) },
                            variant: "rarity-common",
                            icon: eM.ExperimentalCommonIcon,
                        };
                    case O.x.RARE:
                        return {
                            type: { text: Y.intl.string(Y.t["sTx/5z"]) },
                            variant: "rarity-rare",
                            icon: ek.ExperimentalRareIcon,
                        };
                    case O.x.EPIC:
                        return {
                            type: { text: Y.intl.string(Y.t.RD8RiN) },
                            variant: "rarity-epic",
                            icon: eG.ExperimentalEpicIcon,
                        };
                    case O.x.MYTHIC:
                        return {
                            type: { text: Y.intl.string(Y.t.vqc1ol) },
                            variant: "rarity-mythic",
                            icon: eL.ExperimentalMythicIcon,
                        };
                    default:
                        return null;
                }
            })(en) ?? void 0,
        er = (function (e) {
            if (e !== S.$.ORB_VOID || ei.T.getConfig({ location: "badge_directory_enter_void_cta" }).enabled)
                return eg[e];
        })(N.badge_id),
        { isNitro: ed, eyebrow: eo, displayName: ec } = (0, z.iC)(N, C),
        eu = (0, z.f)(N),
        eb = (N.tiers?.length ?? 0) > 0,
        ex = (function (e) {
            let [a, t] = n.useState(K),
                [l, i] = n.useState(e);
            return (e !== l && (i(e), t(K())), a);
        })(N.badge_id),
        e_ = (0, z.HA)(N, ex),
        ev = (0, V.uJ)(N.info_label) ? void 0 : N.info_label,
        ef = N.owned && en !== O.x.COMMON && null != es,
        ey = [];
    (null != ev &&
        ey.push({
            key: "info",
            node: (0, l.jsx)(g.E, {
                tag: "span",
                variant: "body-xs/medium",
                color: "text-subtle",
                className: e$.$L,
                children: ev,
            }),
        }),
        ey.push({
            key: "status",
            node: (0, l.jsx)(g.E, {
                tag: "span",
                variant: "body-xs/medium",
                color: "text-subtle",
                className: e$.$L,
                children: e_,
            }),
        }),
        ef && ey.push({ key: "rarity", node: (0, l.jsx)(B.E, { ...es }) }));
    let ej = _.default.getCurrentUser()?.premiumType,
        eN = (0, z.Rt)(N, ej),
        eE = (0, z.JV)({ badge: N, viewerBadge: A, isViewerOnUpgradeableNitro: eN }),
        eI = n.useCallback(() => {
            null != er &&
                ((0, I.default)({
                    actionName: "primary_badge_action_clicked",
                    badge: N,
                    displayedUserId: b,
                    isSociallyNavigated: d,
                    source: "directory",
                    surface: "badge_details",
                }),
                N.badge_id === S.$.ORB_VOID && r?.(),
                i(),
                k.A.popAll(),
                er.ctaAction());
        }, [N, b, d, er, i, r]),
        eC = (0, z.eJ)({ badge: N, isViewingOtherUser: d, viewerOwnsBadge: x })
            ? (0, l.jsx)(w.w, { type: "info", message: Y.intl.format(Y.t.vFekBs, { onViewBadges: f }), role: "none" })
            : null,
        eT = (function (e) {
            let { badge: a, isViewingOtherUser: t } = e,
                l = (0, s.bG)([Z.A], () => Z.A.hasConsented(J.YAq.PERSONALIZATION));
            return (0, E.Jn)(a.badge_id) && !t && !l;
        })({ badge: N, isViewingOtherUser: d }),
        eB =
            d &&
            N.owned &&
            null != N.current_tier &&
            A?.owned === !0 &&
            null != A.current_tier &&
            eb &&
            null != (0, E.YU)(A, A.current_tier) &&
            null != (0, E.YU)(N, N.current_tier),
        ew = h && eB && null != A && null != eA(N) && null != eA(A),
        eR = ew && !ed,
        eP = (function (e) {
            let { badge: a, viewerBadge: t, isViewingOtherUser: l } = e,
                n = (0, s.bG)([Z.A], () => Z.A.hasConsented(J.YAq.PERSONALIZATION)),
                i = t ?? a,
                r = null != (0, E.YU)(i, i.next_tier),
                d = (0, E.Jn)(a.badge_id) && !n;
            return !l && i.owned && r && !d;
        })({ badge: N, viewerBadge: A, isViewingOtherUser: d }),
        eV = !(0, V.uJ)(eE),
        ez = eP || eV || eb,
        eY = d ? N : (A ?? N),
        eH = er?.ctaButtonProps?.fullWidth === !0;
    return (0, l.jsx)(R.F, {
        forceLevel: 2,
        children: (0, l.jsxs)("div", {
            id: em,
            role: "tabpanel",
            "aria-labelledby": eh(N.badge_id),
            className: U()(e$.SV, ew && e$.lo),
            style: ea,
            children: [
                (0, l.jsx)("div", { className: e$.Gw, children: (0, l.jsx)(o.J, { onClick: i, size: "sm" }) }),
                (0, l.jsxs)(D.d_, {
                    className: U()(e$.C9, X && e$.uT, ee && e$.CY),
                    children: [
                        (0, l.jsx)("div", {
                            className: U()(e$.Rm, eR && e$._c),
                            children: p
                                ? (0, l.jsx)(B.E, { type: "new", variant: "primary" })
                                : ew
                                  ? (0, l.jsx)(B.E, { type: "beta" })
                                  : null,
                        }),
                        null != j
                            ? (0, l.jsx)(
                                  eS.A,
                                  {
                                      badge: j,
                                      previousTierKey: j.previous_acked_tier,
                                      canStart: !0,
                                      surface: "badge_details",
                                      onStart: Q,
                                  },
                                  `${j.badge_id}:${j.current_tier}`,
                              )
                            : null != el &&
                              (0, l.jsx)("img", {
                                  className: U()(e$.y2, null != et && ed && e$.Zl, eR && e$.tE),
                                  src: el,
                                  alt: "",
                                  "aria-hidden": !0,
                                  crossOrigin: y && null == et ? "anonymous" : void 0,
                                  draggable: !1,
                              }),
                        (0, l.jsxs)("div", {
                            className: U()(e$.OU, eR && e$.bO),
                            children: [
                                (0, l.jsxs)("div", {
                                    className: e$.cQ,
                                    children: [
                                        (null != j || y) &&
                                            !T &&
                                            (0, l.jsx)(u.D, {
                                                variant: "heading-lg/semibold",
                                                color: "text-strong",
                                                className: U()(e$.BI, q && e$.Dp),
                                                "aria-hidden": !0,
                                                children: (0, E.kD)(N, N.previous_acked_tier),
                                            }),
                                        (0, l.jsxs)("div", {
                                            className: e$.nj,
                                            children: [
                                                (0, l.jsxs)(u.D, {
                                                    variant: ed ? "nitro-sm" : "display-sm",
                                                    color: "text-strong",
                                                    className: U()(e$._r, ed && e$.ve),
                                                    children: [
                                                        null != eo &&
                                                            (0, l.jsx)(g.E, {
                                                                tag: "span",
                                                                variant: "body-sm/medium",
                                                                color: "text-subtle",
                                                                className: e$.$g,
                                                                children: eo,
                                                            }),
                                                        (0, l.jsx)("span", { className: e$.do, children: ec }),
                                                    ],
                                                }),
                                                (0, l.jsx)(eF, { segments: ey }),
                                            ],
                                        }),
                                    ],
                                }),
                                (0, l.jsxs)("div", {
                                    className: e$.oA,
                                    children: [
                                        eB &&
                                            null != A &&
                                            (0, l.jsx)(eU, {
                                                badge: N,
                                                viewerBadge: A,
                                                displayedUserId: b,
                                                targetUsername: c,
                                                onViewOwnBadge: v,
                                            }),
                                        eT &&
                                            (0, l.jsx)(w.w, {
                                                type: "info",
                                                message: Y.intl.format(Y.t.Zh44ni, {
                                                    onGoToSettings: () =>
                                                        (0, P.openUserSettings)(
                                                            $.WebUserSettings.DATA_USAGE_PERSONALIZATION_SETTING,
                                                        ),
                                                }),
                                                role: "none",
                                            }),
                                        ez &&
                                            (0, l.jsxs)("div", {
                                                className: e$.d9,
                                                children: [
                                                    eP &&
                                                        (0, l.jsxs)(l.Fragment, {
                                                            children: [
                                                                (0, l.jsx)(ep, { badge: N, viewerBadge: A }),
                                                                (0, l.jsx)(M.c, {}),
                                                            ],
                                                        }),
                                                    eV &&
                                                        (0, l.jsxs)("div", {
                                                            className: U()(e$.E4, (!eb || eH) && e$.H),
                                                            children: [
                                                                (0, l.jsxs)("div", {
                                                                    className: e$.jv,
                                                                    children: [
                                                                        eu &&
                                                                            (0, l.jsx)(g.E, {
                                                                                variant: "body-xs/medium",
                                                                                color: "text-subtle",
                                                                                className: e$.c$,
                                                                                children: Y.intl.string(Y.t["/Gmn3f"]),
                                                                            }),
                                                                        (0, l.jsx)(g.E, {
                                                                            variant: "body-sm/medium",
                                                                            color: "text-default",
                                                                            className: e$.ij,
                                                                            children: eE,
                                                                        }),
                                                                    ],
                                                                }),
                                                                null != er &&
                                                                    (0, l.jsx)(m.$, {
                                                                        variant: (0, z.Vg)({
                                                                            isNitro: ed,
                                                                            isViewerOnUpgradeableNitro: eN,
                                                                            viewerOwnsBadge: x,
                                                                        }),
                                                                        size: "sm",
                                                                        onClick: eI,
                                                                        text: er.ctaLabel({
                                                                            owned: x,
                                                                            isViewerOnUpgradeableNitro: eN,
                                                                        }),
                                                                        ...er.ctaButtonProps,
                                                                    }),
                                                            ],
                                                        }),
                                                    eb &&
                                                        (0, l.jsx)("div", {
                                                            className: e$.cJ,
                                                            children: (0, l.jsx)(eD, {
                                                                badge: eY,
                                                                isViewingOtherUser: d,
                                                                targetUsername: c,
                                                                isViewerOnUpgradeableNitro: eN,
                                                            }),
                                                        }),
                                                    null != eC && (0, l.jsx)("div", { className: e$.Z6, children: eC }),
                                                ],
                                            }),
                                        !ez && eC,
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
            onCloseProfilePopout: O,
            onCloseAnalyticsContextChange: B,
        } = e,
        w = (0, s.bG)([_.default], () => _.default.getCurrentUser()?.id),
        R = null == T || T === w,
        D = !R && null != T && !0 !== S,
        M = D ? T : w,
        k = null != M ? `viewed_user:${D ? "other" : "self"}` : void 0,
        [G, L] = n.useState(j ?? null),
        $ = (0, s.yK)([y.Ay], () => (null != M ? y.Ay.getBadges(M) : []), [M]),
        P = (0, s.bG)([y.Ay], () => null != M && y.Ay.hasCatalogFor(M), [M]),
        F = (0, s.bG)([y.Ay], () => y.Ay.hasCatalogFetchErrorFor(M), [M]),
        V = (0, s.bG)([y.Ay], () => null != M && !y.Ay.isCatalogStaleFor(M), [M]),
        z = !D && $.some((e) => e.owned && !0 === e.has_updates),
        H = (0, N.e)({ location: "BadgeDirectoryModal", hasUnread: z }),
        K = p({ location: "BadgeDirectoryModal", autoTrackExposure: !1 });
    (n.useEffect(() => {
        null != M && (!y.Ay.hasCatalogFor(M) || y.Ay.isCatalogStaleFor(M)) && (0, v.RS)(M, { isAutomatic: !0 });
        let e = D ? w : T;
        !R && null != e && (!y.Ay.hasCatalogFor(e) || y.Ay.isCatalogStaleFor(e)) && (0, v.RS)(e, { isAutomatic: !0 });
    }, [M, R, D, w, T]),
        n.useEffect(() => {
            null != k && b.A.increment({ name: i.K.BADGE_DIRECTORY_MODAL_OPEN, tags: [k] });
        }, [k]));
    let Z = n.useMemo(() => {
            let { earnable: e, owned: a } = (0, E.in)($);
            if (D) return a[0]?.badge_id ?? null;
            let t = H ? a.find((e) => !0 === e.has_updates) : void 0;
            return t?.badge_id ?? a[0]?.badge_id ?? e[0]?.badge_id ?? null;
        }, [$, H, D]),
        J = null != G && null != M ? y.Ay.getBadgeById(G, M) : void 0,
        q = null != Z && null != M ? y.Ay.getBadgeById(Z, M) : void 0,
        W = J ?? q;
    n.useLayoutEffect(() => {
        B({ badge: W, displayedUserId: M, isSociallyNavigated: D });
    }, [M, D, B, W]);
    let Q = !P && !F,
        X = !P && F,
        ee = !D;
    n.useEffect(() => {
        X && null != k && b.A.increment({ name: i.K.BADGE_DIRECTORY_ERROR_STATE_VIEWED, tags: [k] });
    }, [X, k]);
    let ea = (0, s.bG)([y.Ay], () => (null != w && null != W ? y.Ay.getBadgeById(W.badge_id, w) : void 0), [W, w]),
        et = ea?.owned ?? !1,
        el = n.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                (0, ez.openBadgeDirectoryModal)({ ...e, onCloseProfilePopout: O, stackingBehavior: "replace" }).then(
                    () => {
                        t();
                    },
                );
            },
            [t, O],
        ),
        en = n.useCallback(() => {
            null != w &&
                null != T &&
                ((0, I.default)({
                    actionName: "view_your_badges_pressed",
                    badge: W,
                    displayedUserId: M,
                    isSociallyNavigated: D,
                }),
                el({ targetUserId: T, targetUsername: U, viewingCurrentUserBadges: !0 }));
        }, [w, M, D, W, el, T, U]),
        ei = n.useCallback(() => {
            null != T &&
                null != W &&
                ((0, I.default)({
                    actionName: "view_your_badges_pressed",
                    badge: W,
                    displayedUserId: M,
                    isSociallyNavigated: D,
                }),
                el({ initialBadgeId: W.badge_id, targetUserId: T, targetUsername: U, viewingCurrentUserBadges: !0 }));
        }, [M, D, W, el, T, U]),
        es = n.useCallback(() => {
            null != M && (0, v.RS)(M, { isRetry: !0 });
        }, [M]),
        er = n.useCallback(() => {
            t();
        }, [t]),
        ed = n.useCallback(() => {
            null != w &&
                ((0, I.default)({
                    actionName: "customize_your_badges_pressed",
                    badge: W,
                    displayedUserId: M,
                    isSociallyNavigated: D,
                }),
                er(),
                A.A.setState({ isOpen: !0 }),
                (0, h.kN)(w) || (0, x.openUserProfileModal)({ userId: w }));
        }, [w, M, er, D, W]),
        eo = W?.badge_id;
    (0, C.G5)({ badgeId: eo, enabled: ee });
    let ec = H && !D && W?.has_updates === !0,
        eu = (0, s.bG)([f.A], () => ee && null != eo && (0, C.Ce)(eo) && !f.A.getSeenBadgeIndicators().has(eo), [
            eo,
            ee,
        ]),
        [eg, em] = n.useState(null);
    eg?.badgeId !== eo && em({ badgeId: eo, hadNewIndicator: eu });
    let eb = null != eg && eg.badgeId === eo && eg.hadNewIndicator,
        eh = (0, N.e)({ location: "BadgeDirectoryModal", hasUnread: eb }) && eb,
        e_ = a === d.ip.ENTERED && (V || F),
        [ev, ey] = n.useState(null);
    return (
        null != ev && ev.badge_id !== eo ? ey(null) : null == ev && ec && e_ && null != W && ey({ ...W }),
        n.useEffect(() => {
            null != ev && (L(ev.badge_id), (0, v.zd)(ev.badge_id));
        }, [ev]),
        n.useEffect(() => {
            null != W &&
                (0, I.default)({
                    actionName: "badge_detail_viewed",
                    badge: W,
                    displayedUserId: M,
                    isSociallyNavigated: D,
                    hasUnreadIndicator: ec,
                });
        }, [eo, M, D]),
        (0, l.jsx)(r.EO, {
            "data-migration-pending": !0,
            parentComponent: "BadgeDirectoryModal",
            "aria-label": Y.intl.string(Y.t.PEjP4L),
            transitionState: a,
            size: r.rI.DYNAMIC,
            hideShadow: !0,
            className: ex.CR,
            children: (0, l.jsxs)(r.$m, {
                "data-migration-pending": !0,
                scrollbarType: "none",
                className: ex.jE,
                children: [
                    (Q || X || null == W) &&
                        (0, l.jsx)("div", { className: ex.b, children: (0, l.jsx)(o.J, { onClick: er, size: "sm" }) }),
                    Q
                        ? (0, l.jsx)("div", { className: ex.Lq, children: (0, l.jsx)(c.y, {}) })
                        : X
                          ? (0, l.jsxs)("div", {
                                className: ex.IU,
                                children: [
                                    (0, l.jsx)(u.D, {
                                        variant: "heading-lg/semibold",
                                        color: "text-strong",
                                        children: Y.intl.string(Y.t.iufib1),
                                    }),
                                    (0, l.jsx)(g.E, {
                                        variant: "body-sm/medium",
                                        color: "text-subtle",
                                        className: ex.TQ,
                                        children: Y.intl.string(Y.t.eAn6z2),
                                    }),
                                    (0, l.jsx)(m.$, {
                                        variant: "primary",
                                        size: "sm",
                                        onClick: es,
                                        text: Y.intl.string(Y.t["7NqTJn"]),
                                    }),
                                ],
                            })
                          : (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)(ef, {
                                        selectedBadgeId: W?.badge_id ?? null,
                                        onSelectBadge: L,
                                        displayedUserId: M,
                                        isViewingOtherUser: D,
                                        targetUsername: U,
                                        onViewOwnCatalog: en,
                                        onCustomizeBadges: ed,
                                        showBadgeIndicators: ee,
                                    }),
                                    null != W &&
                                        (0, l.jsx)(eV, {
                                            badge: W,
                                            viewerBadge: ea,
                                            onClose: er,
                                            onCloseProfilePopout: O,
                                            isViewingOtherUser: D,
                                            targetUsername: U,
                                            displayedUserId: M,
                                            viewerOwnsBadge: et,
                                            isSocialComparisonEnabled: K,
                                            onViewOwnBadge: ei,
                                            onViewOwnCatalog: en,
                                            isUnread: ec,
                                            unlock: ev,
                                            showNewTag: eh,
                                        }),
                                ],
                            }),
                ],
            }),
        })
    );
}
