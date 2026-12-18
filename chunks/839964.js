(n.r(t), n.d(t, { default: () => n1 }));
var l = n(477900),
    i = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(333007),
    o = n(821609),
    c = n(559106),
    u = n(604681);
n(183994);
var d = n(761929),
    x = n(793574),
    h = n(688810),
    f = n(713517),
    m = n(386467),
    g = n(97469),
    p = n(203982),
    j = n(925166),
    I = n(115504),
    C = n(73153);
function b() {
    C.h.dispatch({ type: "FRIENDS_LIST_TEAR_DOWN" });
}
let v = i.createContext({ collapsed: !1, hovered: !1 });
var A = n(605117),
    N = n(855986),
    E = n(331322),
    R = n(866665),
    S = n(939249),
    y = n(862328),
    k = n(812993),
    D = n(834730),
    P = n(881636),
    w = n(646514),
    T = n(778712),
    _ = n(97808),
    G = n(143133),
    M = n(954376),
    L = n(454932),
    F = n(287809),
    O = n(902902);
function U() {
    return (0, N.cf)([O.A], () => ({ incoming: O.A.getIncomingRequests(), outgoing: O.A.getOutgoingRequests() }));
}
var B = n(408278),
    z = n(625903),
    H = n(780964),
    V = n(766075),
    W = n(265872),
    Z = n(559647),
    $ = n(428678),
    q = n(858899),
    X = n(890856),
    K = n(789645),
    Y = n(933832),
    Q = n(39623),
    J = n(123292),
    ee = n(216964),
    et = n(769015),
    en = n(640708),
    el = n(22212),
    ei = n(409978),
    es = n(390848),
    er = n(342296),
    ea = n(427262),
    eo = n(305866),
    ec = n(707554),
    eu = n(516521),
    ed = n(520016);
function ex(e) {
    let { title: t, accessory: n, returnRef: i, "aria-label": s, children: r } = e;
    return (0, l.jsx)(eo.l, {
        returnRef: i,
        "aria-label": s,
        children: (0, l.jsx)("div", {
            className: ed.kL,
            children: (0, l.jsx)(ec.F, {
                component: (0, l.jsxs)("div", {
                    className: ed.wx,
                    children: [(0, l.jsx)("div", { className: ed.gn, children: t }), n],
                }),
                children: (0, l.jsx)(eu.Ch, { className: ed.rf, disableFocusRingScope: !0, children: r }),
            }),
        }),
    });
}
var eh = n(652215),
    ef = n(536259),
    em = n(146587),
    eg = n(788868);
let ep = "Friends Sidebar Add Friend Popout";
function ej() {
    let { incoming: e } = U();
    return (
        (0, ei.y)(e),
        (0, l.jsx)(E.B, {
            gap: 4,
            padding: { top: 8, bottom: 8, left: 8 },
            fullWidth: !1,
            children: e.map((e) => (0, l.jsx)(eN, { request: e }, e.key)),
        })
    );
}
function eI() {
    let { outgoing: e } = U();
    return ((0, ei.y)(e), 0 === e.length)
        ? null
        : (0, l.jsx)(E.B, {
              padding: { top: 8, bottom: 8, left: 8 },
              className: eg.uW,
              children: (0, l.jsx)(eC, { outgoing: e }),
          });
}
function eC(e) {
    let { outgoing: t } = e,
        n = i.useRef(null),
        [s, a] = i.useState(!1);
    return (0, l.jsx)(W.Y, {
        targetElementRef: n,
        shouldShow: s,
        onRequestClose: () => a(!1),
        position: "right",
        align: "top",
        renderPopout: () => (0, l.jsx)(eb, { outgoing: t, returnRef: n }),
        children: () =>
            (0, l.jsxs)(S.D, {
                innerRef: n,
                className: r()(eg.nM, eg.b8, eg.d, { [eg.$F]: s }),
                "aria-expanded": s,
                onClick: () => a(!s),
                children: [
                    (0, l.jsx)("div", {
                        className: eg.iE,
                        children: (0, l.jsx)(Z.SendMessageIcon, { size: "sm", color: w.A.colors.ICON_DEFAULT }),
                    }),
                    (0, l.jsxs)("div", {
                        className: eg.Qq,
                        children: [
                            (0, l.jsx)(D.E, {
                                variant: "body-md/medium",
                                color: "text-default",
                                lineClamp: 1,
                                children: em.intl.string(ef.default.JHcSBI),
                            }),
                            (0, l.jsx)(D.E, {
                                variant: "body-xs/medium",
                                color: "text-muted",
                                lineClamp: 1,
                                children: em.intl.format(ef.default.PY1iDb, { count: t.length }),
                            }),
                        ],
                    }),
                    (0, l.jsx)("div", {
                        className: eg.ai,
                        children: (0, l.jsx)(P.ChevronLargeRightIcon, { size: "sm", color: w.A.colors.ICON_MUTED }),
                    }),
                ],
            }),
    });
}
function eb(e) {
    let { outgoing: t, returnRef: n } = e;
    return (0, l.jsx)(ex, {
        returnRef: n,
        "aria-label": em.intl.string(ef.default.JHcSBI),
        title: (0, l.jsx)(D.E, {
            variant: "body-md/medium",
            color: "text-default",
            children: em.intl.string(ef.default.JHcSBI),
        }),
        children: (0, l.jsx)(E.B, {
            gap: 4,
            padding: { top: 8, bottom: 8, left: 8 },
            fullWidth: !1,
            children: t.map((e) => (0, l.jsx)(ev, { request: e }, e.key)),
        }),
    });
}
function ev(e) {
    let { request: t } = e,
        n = (0, N.bG)([F.default], () => F.default.getUser(t.userId));
    return null == n ? null : (0, l.jsx)(eA, { request: t, user: n });
}
function eA(e) {
    let { request: t, user: n } = e,
        s = i.useRef(null),
        { isHoveringOrFocusing: r } = (0, f.A)(s),
        a = (0, L.o)({ user: n, applicationId: t.applicationId, isGameRelationship: t.isGameRelationship }),
        { cancelFriendRequest: o } = (0, es.I)({
            userId: t.userId,
            applicationId: t.applicationId,
            isGameRelationship: t.isGameRelationship,
            location: ep,
        });
    return (0, l.jsxs)(E.B, {
        ref: s,
        direction: "horizontal",
        align: "center",
        gap: 8,
        padding: 8,
        className: eg.nM,
        children: [
            (0, l.jsx)(eS, { user: n, pendingFriendRequestInfo: a, animate: r }),
            (0, l.jsx)(R.m, {
                text: em.intl.string(em.t.eaq81S),
                children: (0, l.jsx)(B.K, {
                    icon: $.DenyIcon,
                    size: "sm",
                    variant: "icon-only",
                    "aria-label": eR(eh.eA$.PENDING_OUTGOING, a, em.intl.string(em.t.eaq81S)),
                    onClick: o,
                }),
            }),
        ],
    });
}
function eN(e) {
    let { request: t } = e,
        n = (0, N.bG)([F.default], () => F.default.getUser(t.userId));
    return null == n ? null : (0, l.jsx)(eE, { request: t, user: n });
}
function eE(e) {
    let { request: t, user: n } = e,
        s = i.useRef(null),
        { isHoveringOrFocusing: a } = (0, f.A)(s),
        [o, c] = i.useState(!1),
        u = (0, L.o)({ user: n, applicationId: t.applicationId, isGameRelationship: t.isGameRelationship }),
        { acceptFriendRequest: d, cancelFriendRequest: x } = (0, es.I)({
            userId: t.userId,
            applicationId: t.applicationId,
            isGameRelationship: t.isGameRelationship,
            location: ep,
            onSuccess: () =>
                (0, q.P0)({
                    text: em.intl.formatToPlainString(em.t.cRwkp7, { name: ea.Ay.getName(n) }),
                    variant: "success",
                }),
            onFinally: () => c(!1),
        });
    function h(e) {
        (e.stopPropagation(), c(!0), d());
    }
    function m(e) {
        (e.stopPropagation(), x());
    }
    return (0, l.jsx)(er.A, {
        targetElementRef: s,
        user: n,
        position: "right",
        align: "top",
        children: (e, t) => {
            let { isShown: i } = t;
            return (0, l.jsx)(X.s, {
                ref: s,
                onClick: e.onClick,
                onKeyDown: e.onKeyDown,
                onMouseDown: e.onMouseDown,
                "aria-expanded": e["aria-expanded"],
                "aria-label": em.intl.formatToPlainString(em.t.M8NKGR, { name: u.displayName }),
                className: r()(eg.nM, eg.b8, eg.ZJ, { [eg.$F]: i }),
                children: (0, l.jsxs)(E.B, {
                    direction: "horizontal",
                    align: null != u.note ? "start" : "center",
                    gap: 8,
                    padding: 8,
                    fullWidth: !1,
                    children: [
                        (0, l.jsx)(eS, {
                            user: n,
                            pendingFriendRequestInfo: u,
                            animate: a,
                            children: null != u.note && (0, l.jsx)(ek, { note: u.note }),
                        }),
                        (0, l.jsxs)(E.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 4,
                            fullWidth: !1,
                            children: [
                                (0, l.jsx)(R.m, {
                                    text: em.intl.string(em.t.xuio0C),
                                    children: (0, l.jsx)(B.K, {
                                        icon: K.XSmallIcon,
                                        size: "sm",
                                        variant: "icon-only",
                                        "aria-label": eR(eh.eA$.PENDING_INCOMING, u, em.intl.string(em.t.xuio0C)),
                                        onClick: m,
                                    }),
                                }),
                                (0, l.jsx)(R.m, {
                                    text: em.intl.string(em.t.Zcibdf),
                                    children: (0, l.jsx)(B.K, {
                                        icon: Y.CheckmarkLargeIcon,
                                        size: "sm",
                                        variant: "icon-only",
                                        "aria-label": eR(eh.eA$.PENDING_INCOMING, u, em.intl.string(em.t.Zcibdf)),
                                        loading: o,
                                        onClick: h,
                                    }),
                                }),
                            ],
                        }),
                    ],
                }),
            });
        },
    });
}
function eR(e, t, n) {
    let { displayName: l, applicationName: i } = t,
        s = { action: n, name: l, application: i ?? "" };
    if (e === eh.eA$.PENDING_INCOMING) {
        let e = null != i ? em.t.kSmk1F : em.t["+YIVE1"];
        return em.intl.formatToPlainString(e, s);
    }
    let r = null != i ? em.t.BfqcNh : em.t.vrDIev;
    return em.intl.formatToPlainString(r, s);
}
function eS(e) {
    let { user: t, pendingFriendRequestInfo: n, animate: i, children: s } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(_.eu, {
                src: t.getAvatarURL(void 0, (0, T.FT)(T._3.SIZE_32), i),
                size: T._3.SIZE_32,
                "aria-hidden": !0,
            }),
            (0, l.jsxs)("div", {
                className: eg.Qq,
                children: [
                    (0, l.jsx)(D.E, {
                        variant: "body-md/medium",
                        color: "text-default",
                        lineClamp: 1,
                        children: n.displayName,
                    }),
                    (0, l.jsx)(ey, { pendingFriendRequestInfo: n }),
                    s,
                ],
            }),
        ],
    });
}
function ey(e) {
    let { pendingFriendRequestInfo: t } = e,
        { subLabel: n, application: i } = t;
    return null == n && null == i
        ? null
        : (0, l.jsxs)(E.B, {
              direction: "horizontal",
              align: "center",
              gap: 4,
              children: [
                  null != n &&
                      (0, l.jsx)(D.E, { variant: "body-xs/medium", color: "text-muted", lineClamp: 1, children: n }),
                  null != i &&
                      (0, l.jsxs)(l.Fragment, {
                          children: [
                              null != n && (0, l.jsx)(en.A, { height: 2, width: 2 }),
                              (0, l.jsx)(et.A, { game: i, size: et.M.XXSMALL }),
                              (0, l.jsx)(D.E, {
                                  variant: "body-xs/medium",
                                  color: "text-muted",
                                  lineClamp: 1,
                                  children: i.name,
                              }),
                          ],
                      }),
              ],
          });
}
function ek(e) {
    let { note: t } = e,
        [n, s] = i.useState(!1);
    return n
        ? (0, l.jsxs)(D.E, {
              variant: "body-xs/normal",
              color: "text-subtle",
              tag: "p",
              className: eg.N4,
              children: [
                  (0, l.jsx)(ee.QuoteIcon, { size: "xxs", color: w.A.colors.ICON_SUBTLE, className: eg.TG }),
                  t,
                  " ",
                  (0, l.jsx)(J.Q, {
                      text: em.intl.string(ef.default.QX4H2E),
                      textVariant: "body-xs/medium",
                      onClick: function (e) {
                          (e.stopPropagation(), s(!1));
                      },
                  }),
              ],
          })
        : (0, l.jsxs)(E.B, {
              direction: "horizontal",
              align: "center",
              gap: 4,
              children: [
                  (0, l.jsx)(Q.EyeIcon, { size: "xxs", color: w.A.colors.TEXT_BRAND }),
                  (0, l.jsx)(J.Q, {
                      text: em.intl.string(ef.default.xZupEi),
                      textVariant: "body-xs/medium",
                      onClick: function (e) {
                          (e.stopPropagation(), s(!0), (0, el.Yq)({ analyticsLocation: ep, noteLength: t.length }));
                      },
                  }),
              ],
          });
}
function eD(e) {
    let { renderPopout: t, position: n, onClose: s, spacing: r, children: a } = e,
        o = i.useRef(null),
        [c, u] = i.useState(!1),
        d = i.useCallback(() => {
            (u(!1), s?.());
        }, [s]);
    return (
        i.useEffect(
            () => (
                p._.subscribe(eh.jej.FRIENDS_SIDEBAR_RESIZED, d),
                () => {
                    p._.unsubscribe(eh.jej.FRIENDS_SIDEBAR_RESIZED, d);
                }
            ),
            [d],
        ),
        (0, l.jsx)(W.Y, {
            targetElementRef: o,
            shouldShow: c,
            onRequestClose: d,
            position: n,
            spacing: r,
            ignoreModalClicks: !0,
            renderPopout: t,
            children: () => a({ buttonRef: o, onClick: () => u(!c), showPopout: c }),
        })
    );
}
function eP() {
    return (0, l.jsx)(ex, {
        title: (0, l.jsx)(D.E, {
            variant: "body-md/medium",
            color: "text-default",
            children: em.intl.string(em.t.fyA115),
        }),
        accessory: (0, l.jsx)(R.m, {
            text: em.intl.string(ef.default["2vock0"]),
            position: "bottom",
            align: "right",
            caretConfig: { align: "end" },
            children: (0, l.jsx)(B.K, {
                icon: z.SettingsIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": em.intl.string(ef.default["2vock0"]),
                onClick: () => (0, V.openUserSettings)(H.WebUserSettings.FRIEND_REQUESTS_CATEGORY),
            }),
        }),
        children: (0, l.jsx)(ej, {}),
    });
}
function ew(e) {
    return (0, l.jsx)(eD, { ...e, renderPopout: () => (0, l.jsx)(eP, {}) });
}
var eT = n(549462),
    e_ = n(669850);
function eG() {
    let { incoming: e } = U(),
        { collapsed: t } = i.useContext(v),
        n = i.useMemo(
            () =>
                Array.from(
                    new Set(
                        e.map((e) => {
                            let { userId: t } = e;
                            return t;
                        }),
                    ),
                )
                    .slice(0, 2)
                    .reverse(),
            [e],
        ),
        s = e[0],
        r = s?.userId,
        a = (0, N.bG)([F.default], () => F.default.getUser(r), [r]);
    return null == s || null == a
        ? null
        : (0, l.jsx)(E.B, {
              padding: 8,
              className: e_.uW,
              children: (0, l.jsx)(
                  ew,
                  {
                      position: "left",
                      spacing: 16,
                      children: (i) => {
                          let { buttonRef: r, onClick: o } = i;
                          return t
                              ? (0, l.jsx)(eM, {
                                    buttonRef: r,
                                    onClick: o,
                                    incoming: e,
                                    facepileUserIds: n,
                                    latestUser: a,
                                })
                              : (0, l.jsx)(eL, {
                                    buttonRef: r,
                                    onClick: o,
                                    incoming: e,
                                    facepileUserIds: n,
                                    latestRequest: s,
                                    latestUser: a,
                                });
                      },
                  },
                  t ? "collapsed" : "expanded",
              ),
          });
}
function eM(e) {
    let { buttonRef: t, onClick: n, incoming: i, facepileUserIds: s, latestUser: r } = e,
        { isHoveringOrFocusing: a } = (0, f.A)(t);
    return (0, l.jsx)(R.m, {
        text: em.intl.string(em.t.fyA115),
        position: "left",
        targetElementRef: t,
        children: (0, l.jsx)(S.D, {
            innerRef: t,
            className: e_.Wj,
            "aria-label": em.intl.formatToPlainString(em.t.xxFCW8, { count: i.length }),
            onClick: n,
            children: (0, l.jsx)(y.Q, {
                rounded: 1 === s.length,
                lowerBadge: (0, l.jsx)(k.hV, { count: i.length, "aria-hidden": !0 }),
                lowerBadgeSize: { width: (0, k.o6)(i.length) },
                children: (0, l.jsx)("div", {
                    className: e_.UI,
                    children: (0, l.jsx)(eF, { facepileUserIds: s, latestUser: r, animate: a }),
                }),
            }),
        }),
    });
}
function eL(e) {
    let { buttonRef: t, onClick: n, incoming: i, facepileUserIds: s, latestRequest: r, latestUser: a } = e,
        { isHoveringOrFocusing: o } = (0, f.A)(t),
        { displayName: c } = (0, L.o)({
            user: a,
            applicationId: r.applicationId,
            isGameRelationship: r.isGameRelationship,
        });
    return (0, l.jsxs)(S.D, {
        innerRef: t,
        className: e_.nM,
        onClick: n,
        children: [
            (0, l.jsx)(eF, { facepileUserIds: s, latestUser: a, animate: o }),
            (0, l.jsxs)("div", {
                className: e_.Qq,
                children: [
                    (0, l.jsx)(D.E, {
                        variant: "body-md/medium",
                        color: "text-default",
                        lineClamp: 1,
                        children: em.intl.string((0, G.dU)(em.t.fyA115, eT.default.X2aDWW)),
                    }),
                    (0, l.jsx)(D.E, {
                        variant: "body-xs/medium",
                        color: "text-muted",
                        lineClamp: 1,
                        children:
                            i.length > 1
                                ? em.intl.formatToPlainString(ef.default.A5gTu2, { name: c, count: i.length - 1 })
                                : c,
                    }),
                ],
            }),
            (0, l.jsxs)(E.B, {
                direction: "horizontal",
                align: "center",
                gap: 4,
                fullWidth: !1,
                children: [
                    (0, l.jsx)(k.hV, { count: i.length }),
                    (0, l.jsx)("div", {
                        className: e_.ai,
                        children: (0, l.jsx)(P.ChevronLargeRightIcon, { size: "sm", color: w.A.colors.ICON_MUTED }),
                    }),
                ],
            }),
        ],
    });
}
function eF(e) {
    let { facepileUserIds: t, latestUser: n, animate: i } = e;
    return t.length > 1
        ? (0, l.jsx)(M.A, { recipients: t, size: T._3.SIZE_32, "aria-hidden": !0 })
        : (0, l.jsx)(_.eu, {
              src: n.getAvatarURL(void 0, (0, T.FT)(T._3.SIZE_32), i),
              size: T._3.SIZE_32,
              "aria-hidden": !0,
          });
}
var eO = n(837381),
    eU = n(140735),
    eB = n(475825),
    ez = n(602853),
    eH = n(928039),
    eV = n(546359),
    eW = n(736347),
    eZ = n(350835),
    e$ = n(599026),
    eq = n(683063),
    eX = n(808666),
    eK = n(534890),
    eY = n(365199),
    eQ = n(687966),
    eJ = n(432017),
    e0 = n(31300),
    e6 = n(308528),
    e1 = n(442433),
    e3 = n(597798),
    e7 = n(775602),
    e8 = n(566903),
    e4 = n(51183),
    e5 = n(323073),
    e2 = n(597306),
    e9 = n(80558),
    te = n(47167),
    tt = n(713654),
    tn = n(449582),
    tl = n(88686),
    ti = n(118555),
    ts = n(325158),
    tr = n(263577),
    ta = n(471107),
    to = n(609425),
    tc = n(922301),
    tu = n(16371),
    td = n(381849),
    tx = n(129095),
    th = n(854627),
    tf = n(734057),
    tm = n(576705),
    tg = n(290863),
    tp = n(977997),
    tj = n(303911),
    tI = n(604506);
function tC(e) {
    let { row: t, sectionType: s, inVoiceSubgroup: a = !1 } = e,
        o = (0, N.bG)([F.default], () => F.default.getUser(t.userId), [t.userId]),
        { collapsed: u } = i.useContext(v),
        d = tS(t, s, a),
        x = i.useRef(null),
        f = i.useRef(null),
        {
            avatarSrc: m,
            avatarDecorationSrc: g,
            eventHandlers: { onMouseEnter: p, onMouseLeave: j },
        } = (0, th.A)({ userId: t.userId, size: T._3.SIZE_32, animateOnHover: !0 }),
        [I, C] = i.useState(!1),
        [b, A] = i.useState(!1),
        [y, k] = i.useState(!1),
        P = (0, N.bG)([e7.Ay], () => e7.Ay.keyboardModeEnabled),
        w = b && P,
        G = (0, tn.r)({ user: o }),
        M = (0, to.A)({ userId: t.userId }),
        L = (0, eO.rm)(t.userId),
        { analyticsLocations: O } = (0, h.Ay)(),
        U = (0, N.bG)(
            [tf.A, tm.A, tp.A],
            () => {
                if (a || null == t.voiceChannelId) return null;
                let e = tf.A.getChannel(t.voiceChannelId);
                return null == e ||
                    tp.A.isInChannel(e.id) ||
                    ((0, e2.r)() && (0, e5.UK)(e.id)) ||
                    (!e.isPrivate() && !tm.A.can(eh.xBc.CONNECT, e))
                    ? null
                    : e;
            },
            [a, t.voiceChannelId],
        ),
        B = i.useCallback(
            (e) => {
                let i = F.default.getUser(t.userId);
                null != i &&
                    (k(!0),
                    (0, e1.L3)(
                        e,
                        async () => {
                            let { default: e } = await Promise.all([
                                n.e(463317),
                                n.e(893190),
                                n.e(189673),
                                n.e(797558),
                                n.e(576432),
                                n.e(451162),
                                n.e(576665),
                                n.e(624198),
                                n.e(532418),
                            ]).then(n.bind(n, 668569));
                            return (t) => (0, l.jsx)(e, { ...t, user: i, analyticsLocations: O });
                        },
                        { onClose: () => k(!1) },
                    ));
            },
            [t.userId, O],
        );
    return null == o
        ? null
        : (0, l.jsx)(er.A, {
              targetElementRef: x,
              user: o,
              position: "left",
              spacing: 16,
              children: (e, n) => {
                  let { isShown: i } = n,
                      a = I || y || i,
                      o = a || w,
                      h = (0, tj.iX)(t.status),
                      b = (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsxs)("div", {
                                  className: tI.rf,
                                  children: [
                                      (0, l.jsx)(D.E, {
                                          variant: "body-md/medium",
                                          color: "text-default",
                                          lineClamp: 1,
                                          children: (0, l.jsx)(tu.A, {
                                              userName: t.name,
                                              displayNameStyles: M,
                                              effectDisplayType: o ? tc.G.ANIMATED : tc.G.PLAIN,
                                              loop: !0,
                                          }),
                                      }),
                                      (0, l.jsx)(ty, { subtitle: d }),
                                  ],
                              }),
                              (0, l.jsx)(tA, { row: t, sectionType: s }),
                          ],
                      }),
                      v = (0, l.jsx)("div", {
                          className: r()(tI.kL, { [tI.vu]: o }),
                          onMouseOver: () => {
                              I || (C(!0), p());
                          },
                          onMouseLeave: () => {
                              (C(!1), j());
                          },
                          onContextMenu: B,
                          onFocus: () => A(!0),
                          onBlur: (e) => {
                              e.currentTarget.contains(e.relatedTarget) || A(!1);
                          },
                          children: (0, l.jsx)(c.vN, {
                              offset: { right: 4 },
                              children: (0, l.jsxs)(S.D, {
                                  tag: "div",
                                  innerRef: x,
                                  ...e,
                                  ...L,
                                  className: tI.nM,
                                  children: [
                                      (0, l.jsx)(ti.A, {
                                          nameplate: o || !u ? G : null,
                                          hovered: a,
                                          content: f,
                                          placement: tl.u.FRIENDS_LIST,
                                      }),
                                      (0, l.jsxs)(E.B, {
                                          ref: f,
                                          direction: "horizontal",
                                          justify: "center",
                                          align: "center",
                                          className: r()(tI.Qs, h && tI.WK),
                                          children: [
                                              (0, l.jsx)(_.eu, {
                                                  src: m,
                                                  avatarDecoration: g,
                                                  size: T._3.SIZE_32,
                                                  status: h ? null : t.status,
                                                  "aria-hidden": !0,
                                                  className: tI.LY,
                                              }),
                                              u ? (0, l.jsx)(eU.A, { children: b }) : b,
                                          ],
                                      }),
                                      !u &&
                                          (0, l.jsx)(tv, {
                                              userId: t.userId,
                                              voiceChannel: U,
                                              tabIndex: L.tabIndex,
                                              onMoreClick: B,
                                          }),
                                  ],
                              }),
                          }),
                      });
                  return u
                      ? d?.tooltip == null
                          ? (0, l.jsx)(R.m, {
                                text: t.name,
                                position: "left",
                                asContainer: !0,
                                tag: "div",
                                ariaHidden: !0,
                                children: v,
                            })
                          : (0, l.jsx)(eq.u, {
                                title: t.name,
                                body: d.tooltip,
                                position: "left",
                                asContainer: !0,
                                element: "div",
                                ariaHidden: !0,
                                children: v,
                            })
                      : v;
              },
          });
}
function tb(e) {
    e.stopPropagation();
}
function tv(e) {
    let { userId: t, voiceChannel: n, tabIndex: i, onMoreClick: s } = e,
        r = (0, te.Ay)(n),
        a = null != r ? em.intl.formatToPlainString(ef.default.gOIq4P, { channel: r }) : em.intl.string(em.t["96ANUN"]);
    return (0, l.jsxs)("div", {
        className: tI.o1,
        onClick: tb,
        onKeyPress: tb,
        children: [
            null != n &&
                (0, l.jsx)(R.m, {
                    text: a,
                    ariaHidden: !0,
                    children: (0, l.jsx)(B.K, {
                        variant: "active",
                        size: "sm",
                        icon: eX.DoorEnterIcon,
                        "aria-label": a,
                        tabIndex: i,
                        onClick: () => {
                            ((0, el.X9)({ targetUserId: t, tab: I.ZS }), n.isGuildStageVoice())
                                ? (0, tx.av)(n)
                                : e3.default.selectVoiceChannel(n.id);
                        },
                    }),
                }),
            (0, l.jsx)(R.m, {
                text: em.intl.string(em.t.oeb1vg),
                ariaHidden: !0,
                children: (0, l.jsx)(B.K, {
                    variant: "overlay-secondary",
                    size: "sm",
                    icon: eK.ChatIcon,
                    "aria-label": em.intl.string(em.t.oeb1vg),
                    tabIndex: i,
                    onClick: () => {
                        ((0, el.WD)({ targetUserId: t, tab: I.ZS }),
                            e6.default.openPrivateChannel({ recipientIds: t }));
                    },
                }),
            }),
            (0, l.jsx)(R.m, {
                text: em.intl.string(em.t.PdRCRg),
                ariaHidden: !0,
                children: (0, l.jsx)(B.K, {
                    variant: "overlay-secondary",
                    size: "sm",
                    icon: eY.MoreHorizontalIcon,
                    "aria-label": em.intl.string(em.t.PdRCRg),
                    tabIndex: i,
                    onClick: s,
                }),
            }),
        ],
    });
}
function tA(e) {
    let t,
        { row: n, sectionType: i } = e;
    if (null != n.gameAppId) {
        if (i === eW.ik.GAME) return null;
        t = (0, l.jsx)(tN, { gameAppId: n.gameAppId, gameAssetUrl: n.gameAssetUrl });
    } else {
        if (!n.isListening) return null;
        t = (0, l.jsx)(tE, { userId: n.userId });
    }
    return (0, l.jsx)("div", { className: tI.P0, children: t });
}
function tN(e) {
    let { gameAppId: t, gameAssetUrl: n } = e,
        i = (0, e9.O)(null == n ? t : null),
        s = n ?? (0, ts.C4)(i)?.src;
    return (0, l.jsx)(tr.V, { src: s, size: 32 });
}
function tE(e) {
    let { userId: t } = e,
        n = (0, N.bG)(
            [tg.A],
            () =>
                tg.A.getActivities(t).find((e) => {
                    let { type: t } = e;
                    return t === eZ.$.LISTENING;
                }) ?? null,
            [t],
        ),
        { largeImage: i } = (0, ts.D8)(n);
    return (0, l.jsx)(tr.V, { src: i?.src, size: 32, alt: i?.text });
}
function tR(e) {
    let { start: t } = e,
        { now: n } = (0, ta.G)(),
        l = Math.max(0, Math.round((n - t) / 1e3));
    return (0, td.WR)({ seconds: l, getFormatter: td.i });
}
function tS(e, t, n) {
    let i = (0, N.bG)(
            [tg.A],
            () => {
                let t = tg.A.getActivities(e.userId);
                return null != e.gameActivityIndex
                    ? t[e.gameActivityIndex]
                    : e.isListening
                      ? (t.find((e) => {
                            let { type: t } = e;
                            return t === eZ.$.LISTENING;
                        }) ?? t[0])
                      : t[0];
            },
            [e.userId, e.gameActivityIndex, e.isListening],
        ),
        s = i?.type === eZ.$.PLAYING || i?.type === eZ.$.COMPETING ? "text-voice-connected" : "text-muted",
        r = null != e.voiceChannelId && !n,
        a = (0, N.bG)([tf.A], () => (null != e.voiceChannelId ? tf.A.getChannel(e.voiceChannelId) : null), [
            e.voiceChannelId,
        ]),
        o = (0, N.bG)(
            [tp.A],
            () =>
                n && null != e.voiceChannelId
                    ? tp.A.getVoiceStateForChannel(e.voiceChannelId, e.userId)?.connectedAt
                    : null,
            [n, e.voiceChannelId, e.userId],
        ),
        c = (0, tt.gU)(a),
        u =
            null == c
                ? null
                : (0, l.jsx)(c, {
                      size: "xxs",
                      color: "var(--text-voice-connected)",
                      "aria-label": em.intl.string(ef.default["8ALChp"]),
                  });
    if (r) {
        let t = null != e.gameName ? i?.timestamps?.start : null,
            n =
                null != t
                    ? em.intl.format(ef.default.KddZZf, { duration: (0, l.jsx)(tR, { start: t }) })
                    : em.intl.string(ef.default["8ALChp"]);
        return {
            icon: u,
            textColor: "text-voice-connected",
            contentAriaHidden: null == t,
            content: (0, l.jsx)("span", { className: tI.hc, children: n }),
            tooltip: n,
        };
    }
    let d =
        null != o
            ? {
                  icon: null,
                  textColor: "text-voice-connected",
                  contentAriaHidden: !1,
                  content: (0, l.jsx)(tR, { start: 1e3 * o }),
                  tooltip: null,
              }
            : null;
    if (null == i) return d;
    let x = (function (e, t) {
        let n =
            t && (e.status_display_type === e$.A.NAME || null == e.status_display_type)
                ? (e.details ?? e.state)
                : (0, e8.A)(e, !0).text;
        switch (e.type) {
            case eZ.$.PLAYING:
            case eZ.$.COMPETING:
                return { Icon: eQ.GameControllerIcon, text: n };
            case eZ.$.LISTENING:
                return { Icon: eJ.MusicIcon, text: n };
            case eZ.$.WATCHING:
                return { Icon: e0.ScreenIcon, text: n };
            case eZ.$.CUSTOM_STATUS:
                let i = e.emoji;
                return {
                    Icon: null != i ? () => (0, l.jsx)(e4.A, { emoji: i, hideTooltip: !0 }) : void 0,
                    text: e.state ?? (null == i ? null : ""),
                };
            default:
                return null;
        }
    })(i, t === eW.ik.GAME);
    if (null == x || null == x.text) return d;
    let { Icon: h, text: f } = x,
        m = i.timestamps?.start,
        g = (0, l.jsx)("span", { className: tI.hc, children: f }),
        p =
            null != m
                ? em.intl.format(ef.default.Fb6oNP, {
                      text: g,
                      duration: (0, l.jsx)("span", { children: (0, l.jsx)(tR, { start: m }) }),
                  })
                : null;
    return {
        icon: null != h && (0, l.jsx)(h, { size: "xxs", color: "var(--icon-voice-connected)", "aria-hidden": !0 }),
        textColor: s,
        contentAriaHidden: !1,
        content: p ?? g,
        tooltip: p ?? f,
    };
}
function ty(e) {
    let { subtitle: t } = e;
    return null == t
        ? null
        : (0, l.jsxs)(E.B, {
              direction: "horizontal",
              align: "center",
              gap: 4,
              fullWidth: !1,
              children: [
                  null != t.icon && (0, l.jsx)("div", { className: tI.LY, children: t.icon }),
                  (0, l.jsx)(D.E, {
                      variant: "body-xs/medium",
                      color: t.textColor,
                      "aria-hidden": t.contentAriaHidden,
                      className: tI.o4,
                      children: t.content,
                  }),
              ],
          });
}
var tk = n(320448),
    tD = n(847374),
    tP = n(935154),
    tw = n(409626),
    tT = n(692969),
    t_ = n(94416);
let tG = [-1, -1, -1, 0, 0, 2, 2, 1, 3, 1, 3].flatMap((e) => [e, -1]);
function tM() {
    let e = i.useRef(null),
        t = i.useRef(0),
        { hovered: n } = i.useContext(v),
        s = (0, N.bG)([e7.Ay], () => e7.Ay.useReducedMotion),
        r = n && !s;
    return (
        i.useEffect(() => {
            if (!r) {
                ((t.current = 0),
                    e.current?.childNodes.forEach((e) => {
                        e.setAttribute("opacity", "1");
                    }));
                return;
            }
            let n = setInterval(() => {
                if (null == e.current) return;
                t.current = (t.current + 1) % tG.length;
                let n = tG[t.current];
                e.current.childNodes.forEach((e, t) => {
                    e.setAttribute("opacity", t === n ? "0.5" : "1");
                });
            }, 150);
            return () => {
                clearInterval(n);
            };
        }, [r]),
        (0, l.jsxs)("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 14 14",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            className: t_.Y,
            ref: e,
            children: [
                (0, l.jsx)("path", {
                    d: "M8.27614 4.05719C8.52619 3.80714 8.66667 3.468 8.66667 3.11438V1.33333C8.66667 0.596955 8.06971 0 7.33333 0H6C5.26362 0 4.66667 0.596954 4.66667 1.33333V3.11438C4.66667 3.468 4.80714 3.80714 5.05719 4.05719L6.19526 5.19526C6.45561 5.45561 6.87772 5.45561 7.13807 5.19526L8.27614 4.05719Z",
                    fill: "currentColor",
                }),
                (0, l.jsx)("path", {
                    d: "M4.05719 5.05719C3.80714 4.80714 3.468 4.66667 3.11438 4.66667H1.33333C0.596955 4.66667 0 5.26362 0 6V7.33333C0 8.06971 0.596954 8.66667 1.33333 8.66667H3.11438C3.468 8.66667 3.80714 8.52619 4.05719 8.27614L5.19526 7.13807C5.45561 6.87772 5.45561 6.45561 5.19526 6.19526L4.05719 5.05719Z",
                    fill: "currentColor",
                }),
                (0, l.jsx)("path", {
                    d: "M5.05719 9.27614C4.80714 9.52619 4.66667 9.86533 4.66667 10.219V12C4.66667 12.7364 5.26362 13.3333 6 13.3333H7.33333C8.06971 13.3333 8.66667 12.7364 8.66667 12V10.219C8.66667 9.86533 8.52619 9.52619 8.27614 9.27614L7.13807 8.13807C6.87772 7.87772 6.45561 7.87772 6.19526 8.13807L5.05719 9.27614Z",
                    fill: "currentColor",
                }),
                (0, l.jsx)("path", {
                    d: "M10.219 4.66667C9.86533 4.66667 9.52619 4.80714 9.27614 5.05719L8.13807 6.19526C7.87772 6.45561 7.87772 6.87772 8.13807 7.13807L9.27614 8.27614C9.52619 8.52619 9.86533 8.66667 10.219 8.66667H12C12.7364 8.66667 13.3333 8.06971 13.3333 7.33333V6C13.3333 5.26362 12.7364 4.66667 12 4.66667H10.219Z",
                    fill: "currentColor",
                }),
            ],
        })
    );
}
var tL = n(534514),
    tF = n(416852);
let tO = { left: 8, right: 8 };
function tU(e) {
    let { leading: t, labelAccessory: n, trailing: s, label: r, color: a, ref: o } = e,
        { collapsed: c } = i.useContext(v),
        u = c ? eU.A : i.Fragment;
    return (0, l.jsxs)(E.B, {
        ref: o,
        direction: "horizontal",
        justify: c ? "center" : "start",
        align: "center",
        padding: tO,
        fullWidth: !1,
        className: tF.UP,
        children: [
            (0, l.jsx)("div", { className: tF.R4, children: t }),
            (0, l.jsx)(u, {
                children: (0, l.jsx)(tL.D, {
                    variant: "body-sm/medium",
                    color: a ?? "text-muted",
                    lineClamp: 1,
                    children: r,
                }),
            }),
            null != n && !c && (0, l.jsx)("div", { className: tF.nr, children: n }),
            null != s && !c && (0, l.jsx)("div", { className: tF.ZY, children: s }),
        ],
    });
}
var tB = n(845311);
let tz = { top: "sm", bottom: "xxs" };
var tH = n(945584);
function tV(e) {
    switch (e.type) {
        case eW.ik.ACTIVE_NOW:
            return em.intl.string(em.t.TxqPQR);
        case eW.ik.ONLINE:
            return em.intl.string(em.t.WbGtnH);
        case eW.ik.OFFLINE:
            return em.intl.string(em.t.Vv0abJ);
        case eW.ik.GAME:
            return e.label;
        case eW.ik.LETTER:
            return null;
    }
}
function tW(e) {
    let { sectionIndex: t, isCollapsed: n, onToggleCollapsed: s } = e,
        r = i.useRef(null),
        a = i.useRef(null),
        o = (0, N.bG)([eV.A], () => eV.A.getSections()[t]),
        { collapsed: u } = i.useContext(v),
        d = o.key,
        x = i.useCallback(() => s(d), [s, d]),
        h = t > 0 ? tH.Ci : void 0,
        f = tV(o) ?? o.label ?? "";
    if (u)
        return (0, l.jsx)(E.B, {
            padding: tz,
            gap: 0,
            className: h,
            children: (0, l.jsx)(R.m, {
                position: "left",
                text: f,
                ariaHidden: !0,
                asContainer: !0,
                children: (0, l.jsx)(tU, { leading: (0, l.jsx)(t$, { section: o }), label: tV(o) }),
            }),
        });
    let m = em.intl.formatToPlainString(n ? ef.default.QcKHvf : ef.default.jsV9yS, { sectionName: f });
    return (0, l.jsx)(c.vN, {
        focusTarget: r,
        ringTarget: a,
        offset: { right: 4 },
        children: (0, l.jsx)(X.s, {
            "aria-label": m,
            onClick: x,
            buttonRef: r,
            focusProps: { enabled: !1 },
            className: tH.wx,
            children: (0, l.jsx)(E.B, {
                padding: tz,
                gap: 0,
                className: h,
                children: (0, l.jsx)(tU, {
                    ref: a,
                    leading: (0, l.jsx)(t$, { section: o }),
                    label: (0, l.jsx)(tK, { section: o }),
                    labelAccessory: (0, l.jsx)(tZ, { isCollapsed: n }),
                }),
            }),
        }),
    });
}
function tZ(e) {
    let { isCollapsed: t } = e,
        n = t ? tk.ChevronSmallRightIcon : tD.ChevronSmallDownIcon;
    return (0, l.jsx)(n, { size: "xs", color: "var(--icon-muted)", "aria-hidden": !0 });
}
function t$(e) {
    let { section: t } = e;
    switch (t.type) {
        case eW.ik.ACTIVE_NOW:
            return (0, l.jsx)(tM, {});
        case eW.ik.ONLINE:
            return (0, l.jsx)(tB.A, { hasOnlineFriends: !0, color: "var(--icon-muted)" });
        case eW.ik.OFFLINE:
            return (0, l.jsx)(tP.nW, { status: eh.clD.OFFLINE, size: 12 });
        case eW.ik.GAME:
            return (0, l.jsx)(tJ, { assetUrl: t.gameAssetUrl, appId: t.gameAppId });
        case eW.ik.LETTER:
            return (0, l.jsx)(t0, { letter: t.label ?? "#" });
    }
}
let tq = "\xa0\xa0\xb7\xa0\xa0";
function tX(e) {
    let t = 0;
    for (let n of e.rows) t += n.type === eW.VZ.VOICE_GROUP ? n.rows.length : 1;
    return t;
}
function tK(e) {
    let { section: t } = e;
    return t.type === eW.ik.GAME
        ? (0, l.jsxs)(l.Fragment, {
              children: [(0, l.jsx)(tQ, { appId: t.gameAppId, label: t.label }), `${tq}${tX(t)}`],
          })
        : t.type === eW.ik.ACTIVE_NOW || t.type === eW.ik.ONLINE
          ? `${tV(t)}${tq}${tX(t)}`
          : tV(t);
}
function tY(e) {
    return (0, tT.A)({ applicationId: e, source: tw.GameProfileSources.FriendsList, trackEntryPointImpression: !1 });
}
function tQ(e) {
    let { appId: t, label: n } = e,
        i = tY(t);
    return null == i ? n : (0, l.jsx)(S.D, { tag: "span", onClick: i, className: tH.mO, children: n });
}
function tJ(e) {
    let { appId: t, assetUrl: n } = e,
        i = (0, e9.O)(null == n ? t : null),
        s = n ?? (0, ts.C4)(i)?.src,
        r = tY(t),
        a = (0, l.jsx)(tr.V, { src: s, size: 18, "aria-hidden": !0 });
    return null == r
        ? a
        : (0, l.jsx)(S.D, { tag: "span", onClick: r, tabIndex: -1, "aria-hidden": !0, className: tH.Gt, children: a });
}
function t0(e) {
    let { letter: t } = e;
    return (0, l.jsx)(D.E, { variant: "body-sm/semibold", children: t });
}
var t6 = n(214947),
    t1 = n(43990),
    t3 = n(283973),
    t7 = n(173936),
    t8 = n(95477),
    t4 = n(103557),
    t5 = n(287912),
    t2 = n(279208),
    t9 = n(237309),
    ne = n(957565),
    nt = n(499516);
let nn = { sending: !1, success: null, error: null };
function nl(e, t) {
    switch (t.type) {
        case "RESET":
            return nn;
        case "SENDING":
            return { ...nn, sending: !0 };
        case "SUCCESS":
            return { ...nn, sending: !1, success: t.text };
        case "ERROR":
            return { ...nn, sending: !1, error: t.text };
    }
}
function ni() {
    let [e, t] = i.useReducer(nl, nn),
        { sending: n, success: s, error: r } = e,
        [a, o] = i.useState(""),
        [c, u] = i.useState(""),
        [d, x] = i.useState(!1);
    return (0, l.jsxs)(ex, {
        title: (0, l.jsx)(D.E, {
            variant: "body-md/medium",
            color: "text-default",
            children: em.intl.string(ef.default.au4mU4),
        }),
        accessory: (0, l.jsx)(R.m, {
            text: em.intl.string(em.t.t1T3kD),
            position: "bottom",
            align: "right",
            caretConfig: { align: "end" },
            children: (0, l.jsx)(B.K, {
                icon: t7.LinkIcon,
                size: "sm",
                onClick: async function () {
                    x(!0);
                    try {
                        let e = await t5.Ay.createFriendInvite(null, eh.PE1.ADD_FRIENDS_POPOUT);
                        (0, ne.C)(
                            (0, t2.A)(e.code),
                            () => (0, q.P0)({ text: em.intl.string(em.t.tBOSx4), variant: "success" }),
                            () =>
                                (0, q.P0)({
                                    text: em.intl.string((0, G.dU)(em.t.R0RpRX, eT.default.cS8bw3)),
                                    variant: "critical",
                                }),
                        );
                    } catch {
                        (0, q.P0)({
                            text: em.intl.string((0, G.dU)(em.t.R0RpRX, eT.default.cS8bw3)),
                            variant: "critical",
                        });
                    } finally {
                        x(!1);
                    }
                },
                "aria-label": em.intl.string(em.t.t1T3kD),
                variant: "icon-only",
                loading: d,
            }),
        }),
        children: [
            (0, l.jsx)("form", {
                onSubmit: function (e) {
                    (e.preventDefault(),
                        t({ type: "SENDING" }),
                        (0, t9.Ay)({
                            discordTag: a,
                            note: "" !== c ? c : void 0,
                            location: "Add Friend Popout",
                            errorUxConfig: t9.gB.SHOW_ONLY_IF_ACTION_NEEDED,
                        })
                            .then((e) => {
                                (t({ type: "SUCCESS", text: e }), o(""), u(""));
                            })
                            .catch((e) => t({ type: "ERROR", text: e })));
                },
                autoComplete: "off",
                children: (0, l.jsxs)("div", {
                    className: nt.h,
                    children: [
                        (0, l.jsx)(t8.k, {
                            value: a,
                            onChange: (e) => {
                                (o(e), t({ type: "RESET" }));
                            },
                            label: em.intl.string(em.t["5C3rVr"]),
                            fullWidth: !0,
                            required: !0,
                            placeholder: em.intl.string(em.t.jx0GiG),
                            successMessage: s,
                            error: r,
                            disabled: n,
                            autoComplete: "off",
                            "data-form-type": "other",
                            "data-lpignore": !0,
                            "data-1p-ignore": !0,
                        }),
                        (0, l.jsx)(t4.f, {
                            label: em.intl.string(em.t["6dVPSI"]),
                            value: c,
                            onChange: function (e) {
                                (u(e), t({ type: "RESET" }));
                            },
                            helperText: em.intl.string(em.t.UtfQNw),
                            maxLength: t9.XG,
                            showCharacterCount: !0,
                            rows: 3,
                            placeholder: em.intl.string(em.t.bTMtdN),
                            disabled: n,
                        }),
                        (0, l.jsx)(t1.$, {
                            variant: "primary",
                            size: "md",
                            text: em.intl.string(em.t.HWT3wh),
                            fullWidth: !0,
                            disabled: "" === a.trim() || n,
                            type: "submit",
                        }),
                    ],
                }),
            }),
            (0, l.jsx)(eI, {}),
        ],
    });
}
function ns(e) {
    return (0, l.jsx)(eD, { ...e, renderPopout: () => (0, l.jsx)(ni, {}) });
}
var nr = n(961941);
let na = Array.from({ length: 10 }, (e, t) =>
    (0, l.jsxs)(
        "div",
        {
            className: nr._f,
            "aria-hidden": "true",
            children: [(0, l.jsx)("div", { className: nr.RH }), (0, l.jsx)("div", { className: nr.rl })],
        },
        t,
    ),
);
function no() {
    let { collapsed: e } = i.useContext(v);
    return e ? (0, l.jsx)(nu, {}) : (0, l.jsx)(nc, {});
}
function nc() {
    return (0, l.jsxs)("div", {
        className: nr.kL,
        children: [
            (0, l.jsx)("div", { className: nr.Dd, children: na }),
            (0, l.jsx)(E.B, {
                align: "center",
                justify: "center",
                padding: { left: 24, right: 24 },
                className: nr.C,
                children: (0, l.jsxs)(E.B, {
                    align: "center",
                    gap: 16,
                    padding: { bottom: 80 },
                    children: [
                        (0, l.jsx)(t6.FriendsIcon, { size: "lg", color: w.A.colors.ICON_DEFAULT }),
                        (0, l.jsxs)(E.B, {
                            gap: 4,
                            className: nr.Dk,
                            children: [
                                (0, l.jsx)(tL.D, {
                                    variant: "heading-sm/medium",
                                    children: em.intl.string(ef.default["4fvi9I"]),
                                }),
                                (0, l.jsx)(D.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: em.intl.string(ef.default.OZj923),
                                }),
                            ],
                        }),
                        (0, l.jsx)(ns, {
                            position: "bottom",
                            children: (e) => {
                                let { buttonRef: t, onClick: n } = e;
                                return (0, l.jsx)(t1.$, {
                                    buttonRef: t,
                                    fullWidth: !0,
                                    size: "md",
                                    variant: "primary",
                                    icon: t3.UserPlusIcon,
                                    text: em.intl.string(ef.default.au4mU4),
                                    onClick: n,
                                });
                            },
                        }),
                    ],
                }),
            }),
        ],
    });
}
function nu() {
    return (0, l.jsx)("div", {
        className: nr.kL,
        children: (0, l.jsxs)("div", {
            className: r()(nr.Dd, nr.yZ),
            children: [
                (0, l.jsx)("div", {
                    className: nr._f,
                    children: (0, l.jsx)(ns, {
                        position: "left",
                        children: (e) => {
                            let { buttonRef: t, onClick: n } = e;
                            return (0, l.jsx)(R.m, {
                                text: em.intl.string(ef.default.au4mU4),
                                position: "bottom",
                                targetElementRef: t,
                                children: (0, l.jsx)(B.K, {
                                    buttonRef: t,
                                    size: "sm",
                                    variant: "secondary",
                                    icon: t3.UserPlusIcon,
                                    "aria-label": em.intl.string(ef.default.au4mU4),
                                    onClick: n,
                                }),
                            });
                        },
                    }),
                }),
                na,
            ],
        }),
    });
}
var nd = n(983851),
    nx = n(378570),
    nh = n(798350);
function nf(e) {
    let { row: t, sectionType: n } = e,
        i = (0, N.bG)([tf.A], () => tf.A.getChannel(t.channelId), [t.channelId]),
        s = (0, te.Ay)(i) ?? em.intl.string(em.t["/YzI63"]),
        a = (0, tt.gU)(i) ?? nd.VoiceNormalIcon,
        o = (0, N.bG)([tp.A], () => tp.A.isInChannel(t.channelId));
    return (0, l.jsxs)(E.B, {
        gap: 0,
        padding: { top: "md", bottom: "md" },
        className: r()(nh.Os, nh.aW),
        role: "group",
        "aria-label": s,
        children: [
            (0, l.jsx)("b", { className: nh.h_ }),
            (0, l.jsx)(tU, {
                leading: (0, l.jsx)(a, { size: "xs", color: "var(--icon-voice-connected)", "aria-hidden": !0 }),
                trailing: (0, l.jsx)(ng, { channelId: t.channelId, channelName: s, isInChannel: o }),
                label: null != i ? (0, l.jsx)(nm, { channelId: t.channelId, channelName: s }) : s,
                color: "text-default",
            }),
            (0, l.jsx)(E.B, {
                gap: 0,
                padding: { top: 4 },
                children: t.rows.map((e) => (0, l.jsx)(tC, { row: e, sectionType: n, inVoiceSubgroup: !0 }, e.userId)),
            }),
            t.extraMemberCount > 0 && (0, l.jsx)(np, { count: t.extraMemberCount }),
        ],
    });
}
function nm(e) {
    let { channelId: t, channelName: n } = e,
        { collapsed: s } = i.useContext(v);
    return s
        ? n
        : (0, l.jsx)(eO.tG, {
              id: `voice:${t}:name`,
              children: (e) => {
                  let { role: i, ...s } = e;
                  return (0, l.jsx)("span", {
                      role: i,
                      children: (0, l.jsx)(S.D, {
                          tag: "span",
                          className: nh.HA,
                          onClick: () => (0, nx.iN)(t),
                          ...s,
                          children: n,
                      }),
                  });
              },
          });
}
function ng(e) {
    let { channelId: t, channelName: n, isInChannel: i } = e;
    return (0, l.jsx)(eO.tG, {
        id: `voice:${t}:join`,
        children: (e) => {
            let { role: s, ...a } = e;
            return (0, l.jsx)("div", {
                role: s,
                className: r()(nh.PD, i && nh.RK),
                children: (0, l.jsx)(t1.$, {
                    text: em.intl.string(i ? em.t["Hi1/aQ"] : em.t.VJlc0S),
                    variant: i ? "critical-secondary" : "active",
                    size: "sm",
                    "aria-label": i ? void 0 : em.intl.formatToPlainString(ef.default.gOIq4P, { channel: n }),
                    onClick: () => {
                        i ? e3.default.disconnect() : ((0, el.X9)({ tab: I.ZS }), e3.default.selectVoiceChannel(t));
                    },
                    ...a,
                }),
            });
        },
    });
}
function np(e) {
    let { count: t } = e,
        { collapsed: n } = i.useContext(v);
    return (0, l.jsxs)(E.B, {
        direction: "horizontal",
        align: "center",
        justify: n ? "center" : "start",
        fullWidth: !1,
        gap: 4,
        padding: { top: 4, bottom: 4 },
        children: [
            !n && (0, l.jsx)("b", { className: nh.hF }),
            (0, l.jsx)(D.E, {
                variant: "body-xs/medium",
                color: "text-muted",
                children: em.intl.formatToPlainString(n ? ef.default.SWPwHW : ef.default.d90MfZ, { count: t }),
            }),
        ],
    });
}
var nj = n(182927);
function nI() {
    let e,
        t,
        n,
        s,
        r = (0, N.bG)([eV.A], () => eV.A.getSections()),
        { collapsed: a } = i.useContext(v),
        [o, c] = i.useState(() => new Set()),
        u = i.useCallback(
            (e) => {
                if (a) return !1;
                let t = r[e]?.key;
                return null != t && o.has(t);
            },
            [a, r, o],
        ),
        d = i.useCallback((e) => {
            c((t) => {
                let n = new Set(t);
                return (n.delete(e) || n.add(e), n);
            });
        }, []),
        x = i.useMemo(() => r.map((e, t) => (u(t) ? 1 : e.rows.length)), [r, u]),
        h = i.useId(),
        f = i.useRef(null),
        m = (0, eH.A)("friends-list", f),
        {
            rowHeight: g,
            sectionHeaderHeight: p,
            sectionDividerHeight: j,
            subgroupPadding: I,
        } = ((e = (0, ez.r)(w.A.space.SPACE_XXS)),
        (t = (0, ez.r)(w.A.space.SPACE_XS)),
        (n = (0, ez.r)(w.A.space.SPACE_SM)),
        {
            rowHeight: 32 + (t + 1) * 2,
            sectionHeaderHeight: 24 + n + e,
            sectionDividerHeight: (s = (0, ez.r)(w.A.space.SPACE_MD)),
            subgroupPadding: s,
        }),
        C = i.useCallback((e) => (e > 0 ? p + j : p), [p, j]),
        b = i.useCallback(
            (e, t) => {
                if (u(e)) return 0;
                let n = r[e]?.rows[t];
                return null == n
                    ? g
                    : n.type === eW.VZ.VOICE_GROUP && n.rows.length > 1
                      ? 2 * I + 24 + 4 + n.rows.length * g + 24 * (n.extraMemberCount > 0)
                      : g;
            },
            [r, u, g, I],
        ),
        A = i.useCallback(
            (e) => {
                let { section: t, row: n } = e;
                if (u(t)) return null;
                let i = r[t],
                    s = i?.rows[n];
                return null == s || null == i
                    ? null
                    : s.type === eW.VZ.VOICE_GROUP
                      ? (0, l.jsx)(nf, { row: s, sectionType: i.type }, s.key)
                      : (0, l.jsx)(tC, { row: s, sectionType: i.type }, s.userId);
            },
            [r, u],
        ),
        E = i.useCallback(
            (e) => {
                let { section: t } = e;
                return (0, l.jsx)(tW, { sectionIndex: t, isCollapsed: u(t), onToggleCollapsed: d });
            },
            [u, d],
        );
    return 0 === r.length
        ? (0, l.jsx)(no, {})
        : (0, l.jsx)(ec.F, {
              component: (0, l.jsx)(eU.A, {
                  children: (0, l.jsx)(ec.H, { id: h, children: em.intl.string(em.t.TdEu5X) }),
              }),
              children: (0, l.jsx)(eO.hD, {
                  navigator: m,
                  children: (0, l.jsx)(eO.PR, {
                      children: (e) => {
                          let { ref: t, role: n, ...i } = e;
                          return (0, l.jsx)(eB.OZ, {
                              ref: (e) => {
                                  ((f.current = e), (t.current = e?.getScrollerNode() ?? null));
                              },
                              ...i,
                              className: nj.p,
                              "aria-labelledby": h,
                              innerRole: n,
                              sections: x,
                              sectionHeight: C,
                              rowHeight: b,
                              renderSection: E,
                              renderRow: A,
                              fade: !0,
                              paddingBottom: 4,
                              scrollbarGutter: "both-edges",
                              style: { "--custom-friend-row-height": "32px" },
                          });
                      },
                  }),
              }),
          });
}
var nC = n(259730),
    nb = n(450030),
    nv = n(783977),
    nA = n(7689),
    nN = n(683438),
    nE = n(765671),
    nR = n(165862),
    nS = n(477782),
    ny = n(67746);
let nk = [
    [eW.Vj.ACTIVE_NOW, ef.default["/lMTzd"], ef.default.IzzWNM],
    [eW.Vj.GAME, ef.default.aKZ12v, ef.default.lE79Lm],
    [eW.Vj.ALPHABETICAL, ef.default.eVxFX3, null],
];
function nD(e) {
    let { width: t, closePopout: n } = e,
        i = (0, N.bG)([eV.A], () => eV.A.getGroupingMode()),
        s = (0, N.bG)([eV.A], () => eV.A.isVoiceGroupingEnabled()),
        { analyticsLocations: r } = (0, h.Ay)();
    return (0, l.jsx)("div", {
        className: ny.k,
        style: { "--custom-group-config-popout-width": `${t ?? 264}px` },
        children: (0, l.jsxs)(nR.W, {
            navId: "friends-list-group-config",
            "aria-label": em.intl.string(ef.default["i+986w"]),
            onClose: n,
            onSelect: void 0,
            children: [
                (0, l.jsx)(nS.rX, {
                    label: em.intl.string(ef.default.OvTyCX),
                    children: nk.map((e) => {
                        let [t, s, a] = e;
                        return (0, l.jsx)(
                            nS.iD,
                            {
                                id: `friends-list-grouping-mode-${t}`,
                                label: em.intl.string(s),
                                subtext: null != a ? em.intl.string(a) : null,
                                group: "friends-list-grouping-select",
                                checked: i === t,
                                action: () => {
                                    (t !== i &&
                                        (0, I.r_)({
                                            oldGroupingMode: (0, tj.c7)(i),
                                            newGroupingMode: (0, tj.c7)(t),
                                            analyticsLocations: r,
                                        }),
                                        C.h.dispatch({ type: "FRIENDS_LIST_SET_GROUPING_MODE", mode: t }),
                                        n());
                                },
                            },
                            `friends-list-grouping-mode-${t}`,
                        );
                    }),
                }),
                (0, tj.kR)(i) &&
                    (0, l.jsx)(nS.rX, {
                        label: em.intl.string(em.t["8/udY0"]),
                        children: (0, l.jsx)(nS.fP, {
                            id: "friends-list-group-voice-channels",
                            label: em.intl.string(ef.default["/b1eZT"]),
                            subtext: em.intl.string(ef.default["/bZ+Av"]),
                            checked: s,
                            action: () => {
                                var e;
                                ((0, I.Sj)({
                                    oldVoiceGroupingEnabled: s,
                                    newVoiceGroupingEnabled: !s,
                                    analyticsLocations: r,
                                }),
                                    (e = !s),
                                    C.h.dispatch({ type: "FRIENDS_LIST_SET_VOICE_GROUPING_ENABLED", enabled: e }),
                                    n());
                            },
                        }),
                    }),
            ],
        }),
    });
}
n(321073);
var nP = n(565860),
    nw = n(723690),
    nT = n(976860),
    n_ = n(994500),
    nG = n(972910);
function nM(e) {
    let { row: t, username: n } = e,
        i = tS(t, eW.ik.ONLINE, !1);
    return null == i
        ? (0, l.jsx)(D.E, { variant: "body-xs/medium", color: "text-muted", children: n })
        : (0, l.jsx)(ty, { subtitle: i });
}
function nL(e) {
    let { friend: t, appendGap: n, closePopout: s } = e,
        [a, o] = i.useState(!1),
        c = (0, N.bG)([eV.A], () => eV.A.getRow(t.userId), [t.userId]),
        {
            status: u,
            isMobile: d,
            isVR: x,
        } = (0, N.cf)([tg.A], () => ({
            status: tg.A.getStatus(t.userId),
            isMobile: tg.A.isMobileOnline(t.userId),
            isVR: tg.A.isVROnline(t.userId),
        }));
    return (0, l.jsx)(S.D, {
        className: r()(nG.Ke, { [nG.w$]: n }),
        onMouseEnter: () => o(!0),
        onMouseLeave: () => o(!1),
        onClick: function () {
            let e = tf.A.getDMFromUserId(t.user.id);
            (null != e
                ? (0, nT.pX)(eh.BVt.CHANNEL(eh.ME, e))
                : e6.default.openPrivateChannel({ recipientIds: t.user.id }),
                (0, el.WD)({ targetUserId: t.user.id, tab: I.x3 }),
                s?.());
        },
        children: (0, l.jsx)(nw.A, {
            user: t.user,
            status: u,
            isMobile: d,
            isVR: x,
            subText:
                null != c
                    ? (0, l.jsx)(nM, { row: c, username: t.user.username })
                    : (0, l.jsx)(D.E, { variant: "body-xs/medium", color: "text-muted", children: t.user.username }),
            hovered: a,
            showAccountIdentifier: !1,
            className: nG.eF,
        }),
    });
}
function nF(e) {
    let { searchResults: t, closePopout: n } = e,
        i = (0, ez.r)(w.A.space.SPACE_XS),
        s = (0, ez.r)(w.A.space.SPACE_XXS),
        r = 36 + 2 * i,
        a = [t.length];
    return (0, l.jsx)(eB.OZ, {
        renderRow: (e) => {
            let { section: i, row: s } = e,
                r = t[s];
            return (0, l.jsx)(nL, { friend: r, appendGap: s !== t.length - 1, closePopout: n }, r.userId);
        },
        rowHeight: (e, n) => (n === t.length - 1 ? r : r + s),
        sections: a,
        sectionHeight: 18 + s,
        renderSection: (e) => {
            let { section: n } = e;
            return (0, l.jsx)(D.E, {
                className: nG.nw,
                variant: "body-sm/medium",
                children: em.intl.format(em.t.xIWGxu, { count: t.length }),
            });
        },
        className: nG.Xv,
    });
}
function nO() {
    return (0, l.jsx)(D.E, {
        variant: "body-sm/medium",
        className: nG.n1,
        children: em.intl.string(ef.default["0usxBd"]),
    });
}
function nU() {
    return (0, l.jsx)(D.E, {
        variant: "body-sm/medium",
        className: nG.n1,
        children: em.intl.string(ef.default.VH2HXW),
    });
}
function nB(e) {
    let { rawQuery: t, closePopout: n } = e,
        i = (0, nP.HI)(t),
        s = (0, N.bG)(
            [n_.A, F.default],
            () => {
                if ("" === i) return [];
                let e = n_.A.getFriendIDs(),
                    t = [];
                return (
                    e.forEach((e) => {
                        let n = F.default.getUser(e);
                        if (void 0 === n) return;
                        let l = n_.A.getNickname(e),
                            s = [(0, nP.HI)(n.username)];
                        (null != n.globalName && s.push((0, nP.HI)(n.globalName)),
                            null != l && s.push((0, nP.HI)(l)),
                            s.some((e) => e.includes(i)) &&
                                t.push({
                                    userId: e,
                                    user: n,
                                    nickname: l,
                                    sortName:
                                        l?.toLowerCase() ?? n.globalName?.toLowerCase() ?? n.username.toLowerCase(),
                                }));
                    }),
                    t.sort((e, t) => e.sortName.localeCompare(t.sortName)),
                    t
                );
            },
            [i],
        );
    return "" === i
        ? (0, l.jsx)(nO, {})
        : s.length > 0
          ? (0, l.jsx)(nF, { searchResults: s, closePopout: n })
          : (0, l.jsx)(nU, {});
}
function nz(e) {
    let { query: t, width: n, closePopout: i } = e;
    return (0, l.jsx)("div", {
        className: r()(nG.kL, nG.zZ),
        style: { "--custom-search-friends-popout-width": `${n ?? 264}px` },
        children: (0, l.jsx)(nB, { rawQuery: t, closePopout: i }),
    });
}
function nH(e) {
    let { closePopout: t } = e,
        [n, s] = i.useState("");
    return (0, l.jsx)(eo.l, {
        children: (0, l.jsxs)("div", {
            className: nG.kL,
            style: { "--custom-search-friends-popout-width": "264px" },
            children: [
                (0, l.jsx)("div", {
                    className: nG.M6,
                    children: (0, l.jsx)(nN.I, {
                        query: n,
                        onChange: s,
                        onClear: () => s(""),
                        placeholder: em.intl.string(em.t.lLDtTK),
                        "aria-label": em.intl.string(em.t.lLDtTK),
                    }),
                }),
                (0, l.jsx)(nB, { rawQuery: n, closePopout: t }),
            ],
        }),
    });
}
var nV = n(540950);
function nW() {
    let { analyticsLocations: e } = (0, h.Ay)();
    return (0, l.jsx)(n0, {
        icon: nC.PanelOpenIcon,
        label: em.intl.string(ef.default.JZCSRZ),
        onClick: function () {
            ((0, I.RQ)({ open: !1, source: I.TY.SIDEBAR_HEADER_BUTTON, analyticsLocations: e }),
                u.A.setFriendsSidebarCollapsed(!0));
        },
    });
}
function nZ() {
    let [e, t] = i.useState(null);
    i.useEffect(() => {
        function e() {
            t(null);
        }
        return (
            p._.subscribe(eh.jej.FRIENDS_SIDEBAR_RESIZED, e),
            () => {
                p._.unsubscribe(eh.jej.FRIENDS_SIDEBAR_RESIZED, e);
            }
        );
    }, []);
    let { collapsed: n } = i.useContext(v),
        { appBarToggleEnabled: s } = j.A.useConfig({ location: "FriendsListHeader" }),
        [r, a] = i.useState(!1),
        o = i.useRef(void 0),
        c = i.useRef(null),
        u = i.useRef(null),
        d = i.useRef(null),
        x = i.useCallback((e) => {
            let { width: t } = e,
                n = u.current?.getBoundingClientRect().width,
                l = d.current?.getBoundingClientRect().width;
            (null != t && (o.current = t - 16), null != t && null != n && null != l && a(t - (n + l) <= 24));
        }, []);
    (0, nE.i4)(c, x);
    let h = n
        ? (0, l.jsx)(nq, {})
        : "search" === e
          ? (0, l.jsx)(nQ, { isSearching: !0, setActivePopout: t, contentWidthRef: o })
          : (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(n$, {
                        compact: r,
                        contentWidthRef: o,
                        isPopoutOpen: "groupConfig" === e,
                        setActivePopout: t,
                    }),
                    (0, l.jsxs)(E.B, {
                        direction: "horizontal",
                        align: "center",
                        fullWidth: !1,
                        ref: d,
                        children: [
                            (0, l.jsx)(nQ, { isSearching: !1, setActivePopout: t, contentWidthRef: o }),
                            (0, l.jsx)(nJ, { popoutPosition: "bottom" }),
                            s ? null : (0, l.jsx)(nW, {}),
                        ],
                    }),
                ],
            });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(n$, { ghost: !0, ref: u }),
            (0, l.jsx)(E.B, {
                direction: "horizontal",
                fullWidth: !1,
                justify: n ? "center" : "space-between",
                padding: 8,
                className: nV.wx,
                ref: c,
                children: h,
            }),
        ],
    });
}
function n$(e) {
    let { compact: t = !1, ghost: n = !1, contentWidthRef: s, isPopoutOpen: a = !1, setActivePopout: o, ref: c } = e,
        u = i.useRef(null),
        { analyticsLocations: d } = (0, h.Ay)();
    function x() {
        o?.(null);
    }
    let f = t
            ? (0, l.jsx)(t6.FriendsIcon, { size: "xs", color: "var(--icon-default)" })
            : (0, l.jsx)(D.E, {
                  variant: "heading-sm/medium",
                  tag: "span",
                  children: em.intl.string(ef.default["7kJd9e"]),
              }),
        m = (0, l.jsx)(S.D, {
            className: r()(nV.Iw, { [nV.qy]: n }),
            "aria-label": em.intl.string(ef.default["7kJd9e"]),
            "aria-hidden": n,
            "aria-haspopup": n ? void 0 : "menu",
            "aria-expanded": n ? void 0 : a,
            onClick: function () {
                !n &&
                    (o?.(a ? null : "groupConfig"),
                    a || (0, I.BJ)({ button: I.FT.GROUPING_MODE_SELECT, analyticsLocations: d }));
            },
            innerRef: c ?? u,
            children: (0, l.jsxs)(E.B, {
                direction: "horizontal",
                gap: 4,
                align: "center",
                padding: { top: 6, bottom: 6, left: 8, right: 8 },
                className: nV.$E,
                children: [f, (0, l.jsx)(tD.ChevronSmallDownIcon, { color: "var(--text-default)", size: "sm" })],
            }),
        });
    if (n) return m;
    let g = (0, l.jsx)(W.Y, {
        targetElementRef: u,
        shouldShow: a,
        onRequestClose: x,
        position: "bottom",
        align: "left",
        renderPopout: () => (0, l.jsx)(nD, { width: s?.current, closePopout: x }),
        children: () => m,
    });
    return a ? g : (0, l.jsx)(R.m, { text: em.intl.string(ef.default.wvbB3Z), asContainer: !0, children: g });
}
function nq() {
    let e = i.useRef(null),
        [t, n] = i.useState(!1),
        { analyticsLocations: s } = (0, h.Ay)();
    function r(e) {
        (e.preventDefault(), n(!0));
    }
    function a() {
        n(!1);
    }
    function o() {
        ((0, I.RQ)({ open: !0, source: I.TY.SIDEBAR_HEADER_BUTTON, analyticsLocations: s }),
            u.A.setFriendsSidebarCollapsed(!1));
    }
    return (0, l.jsx)(W.Y, {
        targetElementRef: e,
        shouldShow: t,
        onRequestClose: a,
        position: "bottom",
        renderPopout: () => (0, l.jsx)(nX, { onClose: a }),
        children: () =>
            (0, l.jsx)(n0, {
                buttonRef: e,
                icon: nb.PanelClosedIcon,
                label: em.intl.string(ef.default["Dr/+ku"]),
                onContextMenu: r,
                onClick: o,
            }),
    });
}
function nX(e) {
    let { onClose: t } = e;
    return (0, l.jsxs)(E.B, {
        gap: 4,
        padding: 8,
        fullWidth: !1,
        className: nV.QG,
        children: [
            (0, l.jsx)(nK, {}),
            (0, l.jsx)(nY, { onClose: t }),
            (0, l.jsx)(nJ, { popoutPosition: "left", tooltipPosition: "left" }),
        ],
    });
}
function nK() {
    let e = i.useRef(null),
        [t, n] = i.useState(!1),
        { analyticsLocations: s } = (0, h.Ay)();
    function r() {
        n(!1);
    }
    function a() {
        (t || (0, I.BJ)({ button: I.FT.GROUPING_MODE_SELECT, analyticsLocations: s }), n(!t));
    }
    return (0, l.jsx)(W.Y, {
        targetElementRef: e,
        shouldShow: t,
        onRequestClose: r,
        position: "left",
        renderPopout: () => (0, l.jsx)(nD, { closePopout: r }),
        children: () =>
            (0, l.jsx)(n0, {
                buttonRef: e,
                icon: nv.FiltersHorizontalIcon,
                label: em.intl.string(ef.default["i+986w"]),
                tooltipPosition: "left",
                onClick: a,
            }),
    });
}
function nY(e) {
    let { onClose: t } = e,
        n = i.useRef(null),
        [s, r] = i.useState(!1),
        { analyticsLocations: a } = (0, h.Ay)();
    function o() {
        (r(!1), t?.());
    }
    function c() {
        (s || (0, I.BJ)({ button: I.FT.SEARCH, analyticsLocations: a }), r(!s));
    }
    return (0, l.jsx)(W.Y, {
        targetElementRef: n,
        shouldShow: s,
        onRequestClose: o,
        position: "left",
        renderPopout: () => (0, l.jsx)(nH, { closePopout: o }),
        children: () =>
            (0, l.jsx)(n0, {
                buttonRef: n,
                icon: nA.MagnifyingGlassIcon,
                label: em.intl.string(ef.default["60M8Ae"]),
                tooltipPosition: "left",
                onClick: c,
            }),
    });
}
function nQ(e) {
    let { isSearching: t, setActivePopout: n, contentWidthRef: s } = e,
        r = i.useRef(null),
        [a, o] = i.useState(""),
        { analyticsLocations: c } = (0, h.Ay)();
    function u() {
        (n(null), o(""));
    }
    return t
        ? (0, l.jsx)(W.Y, {
              targetElementRef: r,
              shouldShow: !0,
              onRequestClose: u,
              position: "bottom",
              align: "center",
              nudgeAlignIntoViewport: !1,
              renderPopout: () => (0, l.jsx)(nz, { query: a, width: s.current, closePopout: u }),
              children: () =>
                  (0, l.jsx)("div", {
                      ref: r,
                      className: nV.wB,
                      children: (0, l.jsx)(nN.I, {
                          autoFocus: !0,
                          "aria-label": em.intl.string(ef.default["60M8Ae"]),
                          placeholder: em.intl.string(em.t.lLDtTK),
                          query: a,
                          onChange: o,
                          onClear: () => o(""),
                          size: "sm",
                      }),
                  }),
          })
        : (0, l.jsx)(n0, {
              icon: nA.MagnifyingGlassIcon,
              label: em.intl.string(ef.default["60M8Ae"]),
              onClick: function () {
                  (n("search"), (0, I.BJ)({ button: I.FT.SEARCH, analyticsLocations: c }));
              },
          });
}
function nJ(e) {
    let { popoutPosition: t, tooltipPosition: n, onClose: i } = e,
        { analyticsLocations: s } = (0, h.Ay)();
    return (0, l.jsx)(ns, {
        position: t,
        onClose: i,
        children: (e) => {
            let { buttonRef: t, onClick: i, showPopout: r } = e;
            return (0, l.jsx)(n0, {
                buttonRef: t,
                icon: t3.UserPlusIcon,
                label: em.intl.string(ef.default.au4mU4),
                tooltipPosition: n,
                onClick: () => {
                    (r || (0, I.BJ)({ button: I.FT.ADD_FRIEND, analyticsLocations: s }), i());
                },
            });
        },
    });
}
function n0(e) {
    let { icon: t, label: n, onClick: s, onContextMenu: r, tooltipPosition: a, buttonRef: o } = e,
        c = i.useRef(null),
        u = o ?? c;
    return (0, l.jsx)(R.m, {
        text: n,
        position: a,
        targetElementRef: u,
        anchorRef: u,
        children: (0, l.jsx)(S.D, {
            "aria-label": n,
            onClick: s,
            onContextMenu: r,
            innerRef: u,
            className: nV.x6,
            children: (0, l.jsx)(t, { size: "sm", color: "currentColor" }),
        }),
    });
}
var n6 = n(45863);
function n1() {
    let e = i.useRef(null),
        t = i.useRef(null),
        n = i.useRef(!1),
        s = i.useRef(0),
        C = (0, A.c)(),
        { isHoveringOrFocusing: N } = (0, f.A)(e),
        { appBarToggleEnabled: E } = j.A.useConfig({ location: "FriendsSidebar" }),
        { analyticsLocations: R } = (0, h.Ay)(x.A.FRIENDS_SIDEBAR);
    i.useEffect(() => b, []);
    let S = i.useCallback((n) => {
        ((s.current = n),
            null != e.current &&
                ((e.current.style.width = `${n}px`),
                e.current.style.setProperty("--custom-friends-sidebar-width", `${n}px`)),
            t.current?.setAttribute("aria-valuenow", `${n}`));
    }, []);
    i.useLayoutEffect(() => {
        n.current || S(C ? 64 : 280);
    }, [C, S]);
    let y = i.useCallback(
            (e) => {
                S(e);
                let t = e < 200;
                t !== C &&
                    ((0, I.RQ)({ open: !t, source: I.TY.RESIZE_HANDLE, analyticsLocations: R }),
                    (0, a.flushSync)(() => u.A.setFriendsSidebarCollapsed(t)));
            },
            [S, C, R],
        ),
        k = i.useCallback(() => {
            ((n.current = !0), t.current?.classList?.add(n6.cB), p._.dispatch(eh.jej.FRIENDS_SIDEBAR_RESIZED));
        }, []),
        D = i.useCallback((e) => {
            ((n.current = !1), t.current?.setAttribute("aria-valuenow", `${e}`), t.current?.classList?.remove(n6.cB));
        }, []),
        P = i.useCallback((e) => (E ? Math.min(Math.max(e, 280), 320) : e < 200 ? 64 : Math.min(e, 320)), [E]),
        w = (0, d.A)({
            resizableDomNodeRef: e,
            minDimension: E ? 200 : 64,
            maxDimension: 320,
            orientation: d.R.HORIZONTAL_LEFT,
            onElementResizeStart: k,
            onApplyDimension: y,
            onElementResizeEnd: D,
            getClampedValue: P,
        }),
        T = i.useCallback(
            (t) => {
                let l;
                if (null == e.current) return;
                switch (t.key) {
                    case "ArrowLeft":
                        l = Math.max(200, s.current + 10);
                        break;
                    case "ArrowRight":
                        l = s.current - 10;
                        break;
                    case "Home":
                        l = E ? 280 : 64;
                        break;
                    case "End":
                        l = 320;
                        break;
                    default:
                        return;
                }
                t.preventDefault();
                let i = P(l);
                ((n.current = !0), y(i), (n.current = !1));
            },
            [E, P, y],
        ),
        _ = (0, g.NC)(),
        G = i.useMemo(() => ({ collapsed: C, hovered: N }), [C, N]);
    return (0, l.jsx)(m.A.Provider, {
        value: void 0,
        children: (0, l.jsx)(h.f5, {
            value: R,
            children: (0, l.jsx)(o.N, {
                theme: _,
                children: (n) =>
                    (0, l.jsx)(v.Provider, {
                        value: G,
                        children: (0, l.jsxs)("div", {
                            ref: e,
                            className: r()(n6.kL, n),
                            children: [
                                (0, l.jsx)(c.vN, {
                                    children: (0, l.jsx)("div", {
                                        ref: t,
                                        role: "separator",
                                        tabIndex: 0,
                                        "aria-orientation": "vertical",
                                        "aria-label": em.intl.string(ef.default["F3+Xei"]),
                                        "aria-valuemin": E ? 280 : 64,
                                        "aria-valuemax": 320,
                                        className: n6.Di,
                                        onMouseDown: w,
                                        onKeyDown: T,
                                    }),
                                }),
                                (0, l.jsx)(nZ, {}),
                                (0, l.jsxs)("div", {
                                    className: n6.rf,
                                    children: [
                                        (0, l.jsx)(eG, {}),
                                        (0, l.jsx)(c.xp, { containerRef: e, children: (0, l.jsx)(nI, {}) }),
                                    ],
                                }),
                            ],
                        }),
                    }),
            }),
        }),
    });
}
