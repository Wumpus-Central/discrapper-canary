t.d(n, { A: () => eL });
var l = t(477900),
    a = t(582128),
    r = t(435558),
    i = t(855986),
    s = t(982240),
    o = t(988341),
    d = t(234e3),
    u = t(555149),
    c = t(287809),
    m = t(262),
    g = t(503698),
    f = t.n(g),
    h = t(612324),
    x = t(70283),
    p = t(834730),
    A = t(559106),
    b = t(307301),
    v = t(192308),
    y = t(28863),
    j = t(140735),
    N = t(866665),
    I = t(22231),
    C = t(954040),
    _ = t(697794),
    E = t(438457),
    S = t(144779),
    R = t(793574),
    O = t(688810),
    P = t(682618),
    B = t(731309),
    D = t(620143),
    T = t(861304),
    U = t(248284),
    w = t(675816),
    k = t(425763),
    G = t(952270),
    M = t(365199),
    $ = t(315710),
    L = t(534514),
    H = t(43990),
    F = t(442433),
    V = t(450232),
    z = t(183555),
    Y = t(451395),
    K = t(327791),
    W = t(315629),
    X = t(403581),
    Z = t(87719),
    q = t(146587),
    Q = t(207711);
function J(e) {
    let { onClose: n } = e;
    return (0, l.jsxs)(W.h, {
        color: "nitro-pink",
        className: Q.U,
        children: [
            (0, l.jsx)(p.E, {
                variant: "body-xs/medium",
                color: "text-default",
                className: Q.t,
                children: q.intl.string(q.t.cKIIzk),
            }),
            (0, l.jsx)(H.$, {
                variant: "expressive",
                size: "sm",
                icon: X.NitroWheelIcon,
                text: q.intl.string(q.t.pj0XBN),
                onClick: function () {
                    (n(), (0, Z.e)());
                },
            }),
        ],
    });
}
var ee = t(470739),
    en = t(355085),
    et = t(494881);
let el = "PROFILE_BADGES",
    ea = "BADGE";
function er(e) {
    let { reorderableIndex: n, onMoveBadge: t, ...r } = e,
        { badge: i, index: s } = r,
        o = (0, k.VU)(),
        d = a.useRef(null),
        u = a.useCallback((e) => (t(e.id, i.badge_id), !0), [t, i.badge_id]);
    return (0, l.jsxs)(Y.mG, {
        index: n,
        itemId: String(i.badge_id),
        itemPreviewProps: { badge: i },
        listType: el,
        itemType: ea,
        "aria-label": q.intl.formatToPlainString(q.t.n5kHOr, { position: s + 1, badgeName: i.name }),
        onDrop: u,
        onEnd: function () {
            o && requestAnimationFrame(() => d.current?.focus());
        },
        className: et.oE,
        draggingClassName: et.Id,
        dropBeforeClassName: et.A,
        dropAfterClassName: et.Ze,
        children: [
            (0, l.jsx)(ei, { ...r }),
            (0, l.jsx)(Y.jV, {
                buttonRef: d,
                className: et.BU,
                "aria-label": q.intl.formatToPlainString(q.t["9xRVLy"], { badgeName: i.name, position: s + 1 }),
            }),
        ],
    });
}
function ei(e) {
    let { badge: n, index: r, onClose: i, onAction: s, controlRef: o } = e,
        [d, u] = a.useState(!1);
    function c(e) {
        (u(!0),
            (0, F.L3)(
                e,
                async () => {
                    let { default: e } = await Promise.all([t.e(434691), t.e(918024), t.e(787847)]).then(
                        t.bind(t, 842810),
                    );
                    return (t) => (0, l.jsx)(e, { ...t, badge: n, onClosePopout: i, onAction: s });
                },
                { onClose: () => u(!1) },
            ));
    }
    let m = n.hidden ?? !1,
        g = !0 === n.has_updates,
        h = (0, D.e)({ location: "BadgeCustomizationPopout", hasUnread: g }) && g,
        x = q.intl.formatToPlainString(m ? q.t["3Uwmdt"] : q.t.Ci7gvp, { badgeName: n.name, position: r + 1 });
    return (0, l.jsxs)("div", {
        className: f()(et.fw, d && et.HV),
        onContextMenu: c,
        children: [
            (0, l.jsx)("div", {
                className: et.yk,
                children:
                    null != n.simple_icon_url &&
                    (0, l.jsx)("img", {
                        src: n.simple_icon_url,
                        alt: "",
                        "aria-hidden": !0,
                        draggable: !1,
                        className: f()(et.pC, m && et.jx),
                    }),
            }),
            h && (0, l.jsx)("div", { className: et.Zm, "aria-hidden": !0 }),
            m &&
                (0, l.jsx)("div", {
                    className: et.Gf,
                    "aria-hidden": !0,
                    children: (0, l.jsx)(G.EyeSlashIcon, { size: "refresh_sm", color: "currentColor" }),
                }),
            (0, l.jsx)(A.vN, {
                children: (0, l.jsx)("button", {
                    ref: o,
                    type: "button",
                    className: et.lv,
                    "aria-haspopup": "menu",
                    "aria-expanded": d,
                    "aria-label": h ? `${x}, ${q.intl.string(q.t.y2b7CA)}` : x,
                    onClick: c,
                    children: (0, l.jsx)(M.MoreHorizontalIcon, { size: "xs", color: "currentColor" }),
                }),
            }),
        ],
    });
}
function es() {
    let e = (0, k.VU)(),
        { badge: n, sourceClientOffset: t } = (0, w.V)((e) => {
            let n = e.getItem();
            return {
                badge: n?.itemType === ea ? n.itemPreviewProps?.badge : void 0,
                sourceClientOffset: e.getSourceClientOffset(),
            };
        });
    if (null == n || null == t) return null;
    let a = t.y - 32 * !!e;
    return (0, l.jsx)("div", {
        className: et.dk,
        style: { transform: `translate3d(${t.x}px, ${a}px, 0)` },
        children: (0, l.jsx)("div", {
            className: et.yk,
            children:
                null != n.simple_icon_url &&
                (0, l.jsx)("img", {
                    src: n.simple_icon_url,
                    alt: "",
                    "aria-hidden": !0,
                    draggable: !1,
                    className: et.pC,
                }),
        }),
    });
}
function eo(e) {
    let { onClose: n, hasUnreadIndicator: t, returnFocusRef: r, skipReturnFocusRef: o } = e,
        u = a.useRef(null),
        m = a.useId();
    (a.useLayoutEffect(() => {
        u.current?.focus();
    }, []),
        (0, $.tj)(u, { returnRef: r }));
    let { analyticsLocations: g } = (0, O.Ay)(R.A.BADGE_CUSTOMIZATION_POPOUT),
        { trackUserProfileAction: h } = (0, z.NJ)();
    a.useEffect(() => {
        h({ action: "VIEW_BADGE_CUSTOMIZATION", analyticsLocations: g, hasUnreadIndicator: t });
    }, []);
    let { fixedBadges: x, reorderableBadges: A, hiddenBadges: b } = (0, en.A)(),
        v = (0, K.A)(),
        y = (0, k.VU)(),
        j =
            (0, w.V)((e) => {
                let n = e.getItem();
                return e.isDragging() && n?.itemType === ea;
            }) && !y,
        N = a.useMemo(() => A.map((e) => e.badge_id), [A]),
        I = a.useRef(new Map());
    function C(e) {
        return (n) => {
            null == n ? I.current.delete(e) : I.current.set(e, n);
        };
    }
    function _(e) {
        requestAnimationFrame(() => I.current.get(e)?.focus());
    }
    let E = x.length + A.length + b.length,
        S = (0, i.bG)([s.Ay, c.default], () => {
            let e = c.default.getCurrentUser()?.id;
            return null != e && s.Ay.hasCatalogFor(e);
        });
    function P(e, n) {
        let t = N.findIndex((n) => String(n) === e);
        t < 0 || n < 0 || t === n || (0, d.hB)((0, d.i1)(N, t, n));
    }
    function B(e, n) {
        P(e, N.indexOf(n));
    }
    let D = (0, Y.w9)({ listType: el, itemType: ea, onFallbackDrop: (e) => P(e.id, N.length - 1) }),
        U = (0, Y.w9)({ listType: el, itemType: ea });
    a.useLayoutEffect(() => {
        if (j)
            return (
                U(document.body),
                () => {
                    U(null);
                }
            );
    }, [U, j]);
    let G = E > 0,
        M = S && !G,
        F = !v && !M,
        W = v ? q.t.VHaYM7 : q.t["7Qs/YX"];
    function X() {
        (null != o && (o.current = !0), n());
    }
    return (0, l.jsxs)("div", {
        ref: u,
        className: f()(et.SW, M && et.B2),
        role: "dialog",
        tabIndex: -1,
        "aria-labelledby": m,
        children: [
            (0, l.jsxs)("div", {
                className: f()(et.Qs, F && et.bY),
                children: [
                    (0, l.jsxs)("div", {
                        className: et.wx,
                        children: [
                            (0, l.jsxs)("div", {
                                className: et.$,
                                children: [
                                    v && (0, l.jsx)(V.A, { size: "xs", className: et.oU }),
                                    (0, l.jsx)(L.D, {
                                        id: m,
                                        variant: "heading-sm/semibold",
                                        color: "text-strong",
                                        children: q.intl.string(q.t.PXIyjF),
                                    }),
                                ],
                            }),
                            !M &&
                                (0, l.jsx)(p.E, {
                                    variant: "body-xs/normal",
                                    color: "text-subtle",
                                    children: q.intl.string(W),
                                }),
                        ],
                    }),
                    F && (0, l.jsx)(J, { onClose: n }),
                    M &&
                        (0, l.jsx)(p.E, {
                            className: et.p$,
                            variant: "body-xs/normal",
                            color: "text-subtle",
                            children: q.intl.string(q.t.VT02mI),
                        }),
                    G &&
                        (0, l.jsxs)("div", {
                            className: f()(et.yq, j && et.T0),
                            role: "group",
                            "aria-label": q.intl.string(q.t.VWV0y5),
                            children: [
                                v &&
                                    (0, l.jsx)("div", {
                                        ref: (e) => {
                                            D(e);
                                        },
                                        className: et.u$,
                                        "aria-hidden": !0,
                                    }),
                                x.map((e, n) =>
                                    (0, l.jsx)(
                                        ei,
                                        { badge: e, index: n, onClose: X, onAction: _, controlRef: C(e.badge_id) },
                                        e.badge_id,
                                    ),
                                ),
                                A.map((e, n) =>
                                    v
                                        ? (0, l.jsx)(
                                              er,
                                              {
                                                  badge: e,
                                                  index: x.length + n,
                                                  onClose: X,
                                                  onAction: _,
                                                  controlRef: C(e.badge_id),
                                                  reorderableIndex: n,
                                                  onMoveBadge: B,
                                              },
                                              e.badge_id,
                                          )
                                        : (0, l.jsx)(
                                              ei,
                                              {
                                                  badge: e,
                                                  index: x.length + n,
                                                  onClose: X,
                                                  onAction: _,
                                                  controlRef: C(e.badge_id),
                                              },
                                              e.badge_id,
                                          ),
                                ),
                                b.map((e, n) =>
                                    (0, l.jsx)(
                                        ei,
                                        {
                                            badge: e,
                                            index: x.length + A.length + n,
                                            onClose: X,
                                            onAction: _,
                                            controlRef: C(e.badge_id),
                                        },
                                        e.badge_id,
                                    ),
                                ),
                            ],
                        }),
                ],
            }),
            (0, l.jsx)(es, {}),
            (0, l.jsx)(H.$, {
                variant: "secondary",
                size: "sm",
                fullWidth: !0,
                text: q.intl.string(q.t.fN2how),
                onClick: function () {
                    (h({ action: "PRESS_VIEW_BADGES", analyticsLocations: g }),
                        (0, T.default)({
                            actionName: "badge_directory_opened",
                            displayedUserId: c.default.getCurrentUser()?.id,
                            isSociallyNavigated: !1,
                            hasUnreadIndicator: t,
                            source: "customize_popout",
                        }),
                        X(),
                        (0, ee.openBadgeDirectoryModal)({ viewingCurrentUserBadges: !0 }));
                },
            }),
        ],
    });
}
var ed = t(824114),
    eu = t(775602),
    ec = t(328464),
    em = t(851767),
    eg = t(351906);
let ef = { [ed.m.BURNT_ORBS]: q.t.ZzNZM2 };
var eh = t(647729);
function ex(e) {
    return `${e.badge_id}:${e.current_tier}`;
}
function ep(e) {
    return null == e || !s.Ay.isCatalogStaleFor(e) || s.Ay.hasCatalogFetchErrorFor(e);
}
function eA(e) {
    let n,
        t,
        r,
        { children: d, legacyBadgeId: u, userId: m, fallbackTitle: g, fallbackIconSrc: f, shouldShow: h } = e,
        p = (0, B.w0)(u),
        A = (0, i.bG)([s.Ay], () => (null != p && null != m ? s.Ay.getBadgeById(p, m) : void 0), [p, m]),
        b = (0, i.bG)([eu.Ay], () => eu.Ay.useReducedMotion),
        v = (0, i.bG)([c.default], () => c.default.getCurrentUser()?.id),
        y = null != m && m === v && A?.has_updates === !0,
        j = (0, D.e)({ location: "BadgeMiniTooltip", hasUnread: y }),
        [N, I] = a.useState(null),
        [C, _] = a.useState(0),
        [E, S] = a.useState(null),
        [R, O] = a.useState(null),
        T = a.useCallback(() => {
            null != N && (S(ex(N)), (0, P.zd)(N.badge_id));
        }, [N]),
        [U, w] = a.useState(!1),
        k = (0, i.bG)([s.Ay], () => U && ep(m), [U, m]),
        G = j && y && null != A && ex(A) !== E,
        M = a.useCallback(
            (e) => {
                let n = e && G;
                (I(n ? A : null), O(null), n && _((e) => e + 1));
            },
            [A, G],
        ),
        $ = a.useCallback(() => {
            let e = !1 !== h,
                n = ep(m);
            (M(e && n), w(e && !n), null != m && s.Ay.isCatalogStaleFor(m) && (0, P.RS)(m));
        }, [h, M, m]);
    k && (w(!1), M(!0));
    let L = N ?? A,
        H = L?.badge_id === x.$.PREMIUM_TENURE,
        F = p === x.$.LEGACY_USERNAME,
        V = p === x.$.ORB_VOID,
        z = null != L ? (0, o.YU)(L, L.current_tier)?.name : void 0,
        Y = V ? L?.stats?.find((e) => e.unit === ed.m.BURNT_ORBS) : void 0,
        K =
            null != Y
                ? (function (e) {
                      let n = ef[e.unit];
                      if (null != n)
                          return {
                              value: q.intl.formatToPlainString(q.t.SXPtrb, { count: e.value }),
                              label: q.intl.formatToPlainString(n, { count: e.value }),
                          };
                  })(Y)
                : void 0,
        W = H ? q.intl.string(q.t.Ipxkog) : (L?.name ?? g);
    H
        ? (r = t = null != z ? `${W} ${z}` : W)
        : V && null != K
          ? ((n = W), (t = K.value), (r = null != z ? `${W} ${z}` : W))
          : null != z
            ? ((n = W), (t = z), (r = `${W} ${z}`))
            : ((t = W), (r = W));
    let X = b ? void 0 : L?.complex_icon_animated_url,
        Z = X ?? L?.complex_icon_static_url ?? L?.simple_icon_url ?? f,
        Q = null != X && Z === X;
    if (F) return (0, l.jsx)(eb, { userId: m, title: t, badgeImage: Z, shouldShow: h, children: d });
    let J = N?.previous_acked_tier,
        ee =
            null != N
                ? {
                      id: C,
                      graphic: (0, l.jsx)(eh.A, {
                          badge: N,
                          previousTierKey: J,
                          canStart: !0,
                          surface: "badge_tooltip",
                          size: "small",
                          startDelay: 0,
                          onStart: O,
                          onEnd: T,
                      }),
                      label: (0, o.kD)(N, J),
                      timingStyle: (0, eh.$)({
                          isLevelUp: null != (0, o.YU)(N, J),
                          startDelay: 0,
                          isMotionSkipped: !0 === R,
                      }),
                      isStarted: null != R,
                  }
                : void 0,
        en = (0, s.H5)(L),
        et =
            K?.label ??
            L?.info_label ??
            (null != en ? q.intl.formatToPlainString(q.t["0aEh2a"], { date: new Date(en) }) : void 0);
    return (0, l.jsx)(ec.A, {
        title: t,
        eyebrow: n,
        body: et,
        screenReaderBody: null != K ? (L?.info_label ?? `${K.value} ${K.label}`) : void 0,
        badgeImage: Z,
        badgeName: r,
        variant: H ? "nitro" : "default",
        isAnimated: Q,
        unlock: ee,
        isUnlockPending: U && G,
        shouldShow: h,
        onShow: $,
        children: d,
    });
}
function eb(e) {
    let { children: n, userId: t, title: a, badgeImage: r, shouldShow: s } = e,
        o = (0, i.bG)(
            [em.A, eg.A],
            () =>
                eg.A.hidePersonalInformation
                    ? q.intl.string(q.t.Br1ls3)
                    : null != t
                      ? (em.A.getUserProfile(t)?.legacyUsername ?? void 0)
                      : void 0,
            [t],
        );
    return (0, l.jsx)(ec.A, { title: a, body: o, badgeImage: r, badgeName: a, shouldShow: s, children: n });
}
var ev = t(969935),
    ey = t(30084),
    ej = t(506988),
    eN = t(976860),
    eI = t(780964),
    eC = t(766075),
    e_ = t(305003),
    eE = t(129230),
    eS = t(474090),
    eR = t(439174),
    eO = t(741534),
    eP = t(874402),
    eB = t(518477),
    eD = t(652215),
    eT = t(758836),
    eU = t(682901),
    ew = t(854232),
    ek = t(816645);
function eG(e) {
    let n,
        {
            badges: t,
            overflowCount: r,
            className: o,
            badgeClassName: d,
            displayProfile: u,
            onClose: g,
            onCloseProfilePopout: w,
            shouldGlowTenureBadge: k,
            popoutAnchorRef: G,
            containerRef: M,
            isTargetUserBot: $,
            shouldHideUnreadDot: L = !1,
        } = e,
        H = (0, U.A)((e) => e.isOpen),
        F = a.useRef(null),
        V = (0, h.A)(F, M),
        Y = a.useRef(null),
        K = a.useRef(!1),
        { analyticsLocations: W } = (0, O.Ay)(R.A.BADGE),
        { context: X, trackUserProfileAction: Z } = (0, z.NJ)(),
        Q = c.default.getCurrentUser(),
        J = u?.userId === Q?.id,
        en = (0, eS.CC)(Q?.premiumType, eU.PremiumTypes.TIER_2);
    a.useEffect(() => {
        u?.userId == null || s.Ay.hasCatalogFor(u.userId) || (0, P.RS)(u.userId);
    }, [u?.userId]);
    let et = u?.userId,
        el = J && null != G,
        ea = el && 0 === t.length,
        er = Q?.id,
        ei = J && !L,
        es = (0, i.bG)([s.Ay], () => ei && null != er && s.Ay.getUnreadBadges(er).length > 0, [ei, er]),
        ed = (0, D.e)({ location: "UserProfileBadgeList", hasUnread: es }) && es,
        eu = a.useRef(!1);
    a.useEffect(() => {
        ed && !eu.current && ((eu.current = !0), Z({ action: "VIEW_BADGES_UNREAD_INDICATOR" }));
    }, [ed, Z]);
    let ec = (0, i.bG)(
        [s.Ay],
        () => null != er && (!s.Ay.hasCatalogFor(er) || s.Ay.getBadges(er).some((e) => e.owned)),
        [er],
    );
    function em(e) {
        (0, T.default)({
            actionName: "badge_directory_opened",
            badge: e,
            displayedUserId: et,
            isSociallyNavigated: !J,
            hasUnreadIndicator: ed,
            source: "profile_badge_row",
        });
    }
    let eg = el && H;
    function ef(e) {
        if ((U.A.setState({ isOpen: e }), !e)) {
            if (K.current) {
                K.current = !1;
                return;
            }
            requestAnimationFrame(() => Y.current?.focus());
        }
    }
    let eh = el && !ea && 0 === r,
        ex = null;
    r > 0 &&
        ((ex = (0, l.jsx)(p.E, {
            tag: "span",
            variant: "body-sm/normal",
            color: "text-default",
            className: ek.AX,
            "aria-hidden": !0,
            children: q.intl.format(q.t.n7CiSK, { count: r }),
        })),
        (n = q.intl.formatToPlainString(q.t.eIHfGZ, { overflow_count: r })));
    let ep = (0, l.jsxs)("div", {
        ref: V,
        className: f()(ek.kL, !0 !== $ && ek.Yq, el && ek.Tx, eh && ek.gK, ed && ek.TW, o),
        ...(ea
            ? null
            : {
                  "aria-label": ed
                      ? `${q.intl.string(q.t.VWV0y5)}, ${q.intl.string(q.t.y2b7CA)}`
                      : q.intl.string(q.t.VWV0y5),
                  role: "group",
              }),
        ...(el && !ea ? { onClick: () => ef(!eg) } : null),
        children: [
            ed && (0, l.jsx)("span", { className: ek.Zm, "aria-hidden": !0 }),
            ea &&
                (0, l.jsx)(A.vN, {
                    children: (0, l.jsxs)("button", {
                        ref: Y,
                        type: "button",
                        className: ek.p$,
                        "aria-label": ed ? `${q.intl.string(q.t.l6w3Vj)}, ${q.intl.string(q.t.y2b7CA)}` : void 0,
                        "aria-haspopup": "dialog",
                        "aria-expanded": eg,
                        onClick: (e) => {
                            (e.stopPropagation(), ef(!eg));
                        },
                        children: [
                            (0, l.jsx)(b.PlusSmallIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
                            (0, l.jsx)(p.E, {
                                tag: "span",
                                variant: "body-sm/normal",
                                color: "text-default",
                                children: q.intl.string(q.t.l6w3Vj),
                            }),
                        ],
                    }),
                }),
            t.map((e, n) => {
                let t = e.id === e_.A.ORB_PROFILE_BADGE,
                    a = (0, eR.e0)(e.id),
                    r = null != a || e.id === ew.K,
                    i = (0, l.jsx)("img", {
                        alt: " ",
                        "aria-hidden": !0,
                        src: e.iconSrc ?? (0, eB.L7)(e.icon),
                        className: f()(ek.qS, d),
                    }),
                    o = {
                        onClick: (l) => {
                            if (
                                (Z({ action: "PRESS_BADGE" }),
                                (0, eO.vP)({
                                    badgeId: (0, B.w0)(e.id),
                                    badgeAction: "PRESS_BADGE",
                                    position: n,
                                    analyticsLocations: W,
                                    ...X,
                                }),
                                el)
                            )
                                return void l.preventDefault();
                            let a = u?.userId != null ? c.default.getUser(u.userId) : null;
                            if (a?.bot !== !0) {
                                l.preventDefault();
                                let n = (0, B.w0)(e.id);
                                (em(null != n ? s.Ay.getBadgeById(n, u?.userId) : void 0),
                                    (0, ee.openBadgeDirectoryModal)({
                                        initialBadgeId: n,
                                        targetUserId: u?.userId,
                                        targetUsername: a?.globalName ?? a?.username,
                                        onCloseProfilePopout: w,
                                    }));
                                return;
                            }
                            if ((0, B.w0)(e.id) === x.$.GIFTING) {
                                (l.preventDefault(),
                                    g?.(),
                                    (0, eC.openUserSettings)(eI.WebUserSettings.GIFT_PANEL, { analyticsLocations: W }));
                                return;
                            }
                            if (t) {
                                ((0, ev.Cz)({
                                    tab: eT.G2.ORBS,
                                    analyticsLocations: W,
                                    analyticsSource: R.A.VIRTUAL_CURRENCY_ORB_PROFILE_BADGE,
                                }),
                                    g?.(),
                                    (0, v.s7)());
                                return;
                            }
                            if (r) {
                                if (
                                    (l.preventDefault(),
                                    eE.default.track(eD.HAw.TIERED_TENURE_BADGE_CLICKED, {
                                        badge: e.id,
                                        premium_type: en,
                                        viewed_user_id: u?.userId,
                                    }),
                                    en)
                                ) {
                                    (J
                                        ? ((0, eN.pX)(eD.BVt.NITRO_HOME), (0, v.s7)())
                                        : (0, ey.D)({ analyticsLocations: W, displayProfile: u }),
                                        g?.());
                                    return;
                                }
                                if (J) {
                                    let n = null != e.link ? (0, _.default)(e.link, { analyticsLocations: W }) : null;
                                    if (null == n) return;
                                    return (g?.(), (0, v.s7)(), n(l));
                                }
                                return ((0, ey.D)({ analyticsLocations: W, displayProfile: u }), void g?.());
                            }
                            let i = null != e.link ? (0, _.default)(e.link, { analyticsLocations: W }) : null;
                            if (null != i) return (g?.(), (0, v.s7)(), i(l));
                        },
                        onMouseEnter: () => {
                            (e.id === m.h &&
                                (0, E.r)({
                                    type: S.F.VIEW_INTERNAL_SURFACE_IMPRESSION,
                                    surfaceId: ej.uF.QUEST_BADGE,
                                    isTargeted: !1,
                                }),
                                Z({ action: "HOVER_BADGE" }),
                                (0, eO.vP)({
                                    badgeId: (0, B.w0)(e.id),
                                    badgeAction: "HOVER_BADGE",
                                    position: n,
                                    analyticsLocations: W,
                                    ...X,
                                }));
                        },
                        href: e.link,
                        "aria-label": e.description,
                        ...(el ? { "aria-haspopup": "dialog", "aria-expanded": eg } : null),
                        style: { filter: k && null != a ? `drop-shadow(0 0 5px ${a.glowColor})` : void 0 },
                    };
                return (0, l.jsx)(
                    eA,
                    {
                        shouldShow: !eg,
                        legacyBadgeId: e.id,
                        userId: u?.userId,
                        fallbackTitle: e.description,
                        fallbackIconSrc: e.iconSrc ?? e.simple_icon_url ?? (0, eB.L7)(e.icon),
                        children: (0, l.jsx)(y.Anchor, { ...o, children: i }),
                    },
                    `${e.id}-${n}`,
                );
            }),
            r > 0 &&
                (el
                    ? (0, l.jsxs)("span", { className: ek.$O, children: [(0, l.jsx)(j.A, { children: n }), ex] })
                    : (0, l.jsx)(A.vN, {
                          children: (0, l.jsx)("button", {
                              type: "button",
                              className: f()(ek.$O, ek.lv),
                              "aria-label": n,
                              onClick: function () {
                                  em();
                                  let e = null != et ? c.default.getUser(et) : null;
                                  (0, ee.openBadgeDirectoryModal)({
                                      targetUserId: et,
                                      targetUsername: e?.globalName ?? e?.username,
                                      onCloseProfilePopout: w,
                                  });
                              },
                              children: ex,
                          }),
                      })),
            el &&
                !ea &&
                (0, l.jsx)(N.m, {
                    text: q.intl.string(q.t.PXIyjF),
                    asContainer: !0,
                    ariaHidden: !0,
                    anchorRef: Y,
                    children: (0, l.jsx)(A.vN, {
                        children: (0, l.jsx)("button", {
                            ref: Y,
                            type: "button",
                            className: f()(ek.r9, r > 0 ? ek.v_ : ek.Y5),
                            "aria-label": q.intl.string(q.t.PXIyjF),
                            "aria-haspopup": "dialog",
                            "aria-expanded": eg,
                            onClick: (e) => {
                                (e.stopPropagation(), ef(!eg));
                            },
                            children: (0, l.jsx)(I.PencilIcon, {
                                size: "xs",
                                color: "currentColor",
                                className: ek.IZ,
                                "aria-hidden": !0,
                            }),
                        }),
                    }),
                }),
        ],
    });
    return el
        ? (0, l.jsx)(C.Y, {
              targetElementRef: ea && !ec ? F : G,
              position: "bottom",
              align: "left",
              spacing: 4,
              positionKey: `${t.length}`,
              scrollBehavior: "close",
              shouldShow: eg,
              onRequestClose: (e) => {
                  let n = e?.target;
                  F.current?.contains(n) === !0 || (n?.closest(`[${eP.m}]`) == null && ef(!1));
              },
              renderPopout: (e) => {
                  let { closePopout: n } = e;
                  return (0, l.jsx)(eo, {
                      onClose: n,
                      hasUnreadIndicator: ed,
                      returnFocusRef: Y,
                      skipReturnFocusRef: K,
                  });
              },
              children: () => ep,
          })
        : ep;
}
var eM = t(996988);
let e$ = { [eM.d.POPOUT]: 12, [eM.d.SIDEBAR]: 12, [eM.d.VIDEO_TILE_BACKGROUND]: 12, [eM.d.EMBED]: 12 };
function eL(e) {
    let n,
        {
            displayProfile: t,
            themeType: o,
            pendingLegacyUsernameDisabled: g,
            pendingBadges: f,
            showPendingBadgeEdits: h = !1,
            onClose: x,
            shouldGlowTenureBadge: p,
            shouldHideUnreadDot: A,
            popoutAnchorRef: b,
            containerRef: v,
        } = e,
        y = t?.userId,
        j = (0, i.bG)([c.default], () => null != y && c.default.getUser(y)?.bot === !0, [y]),
        N = (0, m.A)(t, g),
        { pendingBadgeDisplayOrder: I, pendingBadgeHiddenBadges: C } = (0, u.A)(),
        _ = (0, i.yK)([s.Ay], () => (h && null != y && s.Ay.hasCatalogFor(y) ? s.Ay.getBadges(y) : []), [h, y]),
        E = a.useMemo(() => {
            let e = N;
            if (null != f) {
                let n = new Set(N.map((e) => e.id));
                e = [...N, ...f.filter((e) => !n.has(e.id))];
            }
            return h ? (0, d.Rr)(e, _, { pendingBadgeDisplayOrder: I, pendingBadgeHiddenBadges: C }) : e;
        }, [N, f, h, _, I, C]);
    if (0 === E.length && !h) return null;
    let S = j ? 0 : Math.max(E.length - 6, 0);
    return (
        (n = j ? (o === eM.d.MODAL_V2 ? [E] : (0, r.chunk)(E, e$[o])) : [E.slice(0, 6)]),
        (0, l.jsx)(l.Fragment, {
            children: n.map((e, n) =>
                (0, l.jsx)(
                    eG,
                    {
                        badges: e,
                        overflowCount: S,
                        displayProfile: t,
                        onClose: x,
                        onCloseProfilePopout: o === eM.d.POPOUT ? x : void 0,
                        shouldGlowTenureBadge: p,
                        shouldHideUnreadDot: A,
                        isTargetUserBot: j,
                        popoutAnchorRef: b,
                        containerRef: 0 === n ? v : void 0,
                    },
                    n,
                ),
            ),
        })
    );
}
