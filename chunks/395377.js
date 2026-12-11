(l.r(i), l.d(i, { default: () => eD }));
var s = l(477900),
    n = l(582128),
    r = l(156150),
    o = l(855986),
    t = l(717421),
    a = l(477782),
    d = l(305866),
    u = l(140735),
    c = l(707554),
    p = l(80682),
    x = l(793574),
    f = l(688810),
    A = l(971217),
    I = l(577390),
    j = l(287727),
    h = l(31956),
    P = l(744808),
    m = l(915089),
    O = l(713517),
    g = l(645507),
    y = l(267102),
    N = l(397562),
    v = l(71393),
    C = l(562153),
    T = l(183555),
    E = l(741534),
    S = l(527212),
    _ = l(679492),
    k = l(100663),
    U = l(718019),
    b = l(915614),
    R = l(439053),
    F = l(312381),
    L = l(946356),
    w = l(587168),
    G = l(193738),
    M = l(713608),
    W = l(474196),
    V = l(985925),
    H = l(727419),
    z = l(474397),
    D = l(378570),
    B = l(46653),
    K = l(309010),
    q = l(993401),
    Y = l(652215),
    J = l(746080),
    X = l(486974),
    $ = l(146587);
function Q(e) {
    let { user: i, guildId: l, channelId: n, onClose: r, appContext: t } = e,
        { newestAnalyticsLocation: a } = (0, f.Ay)(),
        d = (0, y.aL)(),
        u = (0, o.bG)([B.default], () => B.default.getId() === i?.id),
        c = (0, V.q)(l ?? null),
        p = (0, o.bG)([K.Ay], () => n ?? K.Ay.getChannelId(l, !0), [n, l]);
    return null == l || !c || u
        ? null
        : (0, s.jsx)(q.br, {
              action: "PRESS_MOD_VIEW",
              icon: M.ModerationIcon,
              tooltipText: $.intl.string($.t.kj3tz2),
              onClick: () => {
                  (H.A.close(),
                      null != p && (0, D.iN)(p),
                      (0, z.A)(t),
                      d.dispatch(Y.jej.POPOUT_CLOSE),
                      (0, W.z)(l, i.id, p ?? J.VV.MEMBER_SAFETY, { modViewPanel: X.g.INFO, sourceLocation: a }),
                      r?.());
              },
          });
}
var Z = l(706482),
    ee = l(804329),
    ei = l(95362),
    el = l(695366),
    es = l(939249),
    en = l(289873),
    er = l(366056),
    eo = l(834730),
    et = l(142617),
    ea = l(719718),
    ed = l(103254),
    eu = l(547507),
    ec = l(879184);
function ep(e) {
    let { onClose: i } = e,
        l = (0, et.FX)("CheckpointUserProfilePopoutCard"),
        n = (0, o.bG)([ea.A], () => ea.A.isFetching);
    return l
        ? (0, s.jsx)(es.D, {
              className: ec.Nr,
              onClick: async function () {
                  (await (0, ed.D)("user_profile_popout"), i?.());
              },
              children: (0, s.jsxs)(L.A.Overlay, {
                  className: ec.vW,
                  children: [
                      (0, s.jsx)("div", {
                          className: ec.Kk,
                          children: n
                              ? (0, s.jsx)(en.y, {
                                    type: en.t.SPINNING_CIRCLE_SIMPLE,
                                    className: ec.u1,
                                    itemClassName: ec.$N,
                                })
                              : (0, s.jsx)(er.ExperimentalCheckpointIcon, { size: "xs", color: "currentColor" }),
                      }),
                      (0, s.jsxs)("div", {
                          children: [
                              (0, s.jsx)(eo.E, {
                                  variant: "body-sm/medium",
                                  color: "text-strong",
                                  children: $.intl.string(eu.default["8hclXY"]),
                              }),
                              (0, s.jsx)(eo.E, {
                                  variant: "body-xs/medium",
                                  color: "text-muted",
                                  children: $.intl.string(eu.default.BFc4lY),
                              }),
                          ],
                      }),
                  ],
              }),
          })
        : null;
}
var ex = l(922590),
    ef = l(433380),
    eA = l(994500),
    eI = l(351906),
    ej = l(927578),
    eh = l(522411),
    eP = l(24444),
    em = l(559506),
    eO = l(477534),
    eg = l(791556),
    ey = l(501193),
    eN = l(383448),
    ev = l(900179),
    eC = l(646986),
    eT = l(494213),
    eE = l(465829),
    eS = l(243166),
    e_ = l(442228),
    ek = l(192867),
    eU = l(403369),
    eb = l(329921),
    eR = l(695904),
    eF = l(573238),
    eL = l(518477),
    ew = l(482007);
function eG(e) {
    let { user: i, onOpenProfile: l } = e,
        { trackUserProfileAction: r } = (0, T.NJ)(),
        { hasNewWishlistItems: o, newWishlistItemCount: t, shouldLogExposure: a } = (0, eF.A)(i),
        d = null != l,
        u = d && o,
        c = n.useRef(!1);
    n.useEffect(() => {
        u && !c.current && ((c.current = !0), r({ action: "VIEW_NEW_CONTENT_NOTICE" }));
    }, [u, r]);
    let p = n.useCallback(() => {
        (r({ action: "PRESS_NEW_CONTENT_WISHLIST", section: eL.RP.WISHLIST }), l?.({ tabSection: eL.RP.WISHLIST }));
    }, [r, l]);
    return d
        ? (0, s.jsxs)(s.Fragment, {
              children: [
                  a && (0, s.jsx)(eR.kM, { location: "UserProfilePopout" }),
                  u &&
                      (0, s.jsx)(es.D, {
                          onClick: p,
                          "aria-label": $.intl.formatToPlainString($.t.wKJfIg, { count: t }),
                          className: ew.S4,
                          children: (0, s.jsxs)(L.A.Overlay, {
                              className: ew.Uq,
                              children: [
                                  (0, s.jsx)(eb.N, { className: ew.Pf }),
                                  (0, s.jsx)(eo.E, {
                                      variant: "body-xs/medium",
                                      children: $.intl.format($.t.wKJfIg, { count: t }),
                                  }),
                              ],
                          }),
                      }),
              ],
          })
        : null;
}
var eM = l(996988),
    eW = l(47453);
function eV(e) {
    let {
            user: i,
            currentUser: l,
            displayProfile: n,
            guild: r,
            isHoveringOrFocusing: t,
            onOpenProfile: a,
            channelId: d,
            onClose: u,
        } = e,
        c = C.Ay.useName(r?.id, d, i),
        { relationshipType: p, originApplicationId: x } = (0, o.cf)([eA.A], () => ({
            relationshipType: eA.A.getRelationshipType(i.id),
            originApplicationId: eA.A.getOriginApplicationId(i.id),
        })),
        f = (0, ex.fi)(i.id),
        A = (0, o.bG)([eI.A], () => eI.A.hidePersonalInformation),
        I = i.id === l.id,
        j = n?.widgets != null && n.widgets.length > 0,
        h = (0, ej.TW)(l);
    return (0, s.jsxs)(ei.Ip, {
        fade: !0,
        className: eW.rf,
        children: [
            (0, s.jsx)(em.A, { userId: i.id }),
            (0, s.jsx)(eE.Ay, {
                user: i,
                guildId: r?.id,
                displayName: c,
                onClickName: a,
                displayNameTrailing: A ? null : (0, s.jsx)(eS.A, { userId: i.id, isVisible: t, onOpenProfile: a }),
                pronouns: n?.pronouns,
                onClose: u,
                usernameIcon: i.hasAvatarForGuild(r?.id) && (0, s.jsx)(ek.A, { user: i, nickname: c }),
                trailing: (0, s.jsx)(eh.A, { displayProfile: n, themeType: eM.d.POPOUT, onClose: u }),
            }),
            p === Y.eA$.PENDING_INCOMING &&
                (0, s.jsx)(L.A.Overlay, {
                    children: (0, s.jsx)(eO.A, { user: i, guildId: r?.id, channelId: d, applicationId: x }),
                }),
            f.map((e) =>
                (0, s.jsx)(
                    L.A.Overlay,
                    {
                        children: (0, s.jsx)(eO.A, {
                            user: i,
                            isGameRelationship: !0,
                            applicationId: e.applicationId,
                            channelId: d,
                        }),
                    },
                    e.applicationId,
                ),
            ),
            (0, s.jsx)(eN.A, { user: i }),
            !I && (0, s.jsx)(eg.A, { user: i, onOpenProfile: (e) => a?.({ tabSection: e }) }),
            n?.private && (0, s.jsx)(L.A.Overlay, { children: (0, s.jsx)(ey.A, { username: c }) }),
            I && (0, s.jsx)(eP.A, { isPremiumUser: h, onInteraction: u }),
            i.isProvisional
                ? (0, s.jsx)(L.A.Overlay, {
                      className: eW.Nr,
                      children: (0, s.jsx)(ev.A, {
                          heading: $.intl.string($.t.Iyka0U),
                          headingIcon: el.CircleErrorIcon,
                          headingColor: "text-strong",
                          children: (0, s.jsx)(ef.T, { userId: i.id }),
                      }),
                  })
                : (0, s.jsx)(e_.A, { userId: i.id, userBio: n?.bio, hidePersonalInformation: A, onClose: u }),
            (0, s.jsx)(eG, { user: i, onOpenProfile: a }),
            j && (0, s.jsx)(eT.A, { user: i, widgets: n?.widgets, onOpenUserProfileModal: a }),
            (0, s.jsx)(eC.A, { user: i, currentUser: l, guildId: r?.id, onOpenUserProfileModal: a, onClose: u }),
            I && (0, s.jsx)(ep, { onClose: u }),
            null != r && (0, s.jsx)(eU.A, { userId: i.id, guild: r }),
        ],
    });
}
var eH = l(74525),
    ez = l(207634);
function eD(e) {
    let {
            user: i,
            currentUser: l,
            guildId: M,
            channelId: W,
            messageId: V,
            roleId: H,
            openedAt: z,
            closePopout: D,
            setPopoutRef: B,
            disableUserProfileLink: K = __OVERLAY__,
            newAnalyticsLocations: q = [],
            appContext: J,
            disableAutoFocus: X = !1,
            onClickContainer: ei,
        } = e,
        { analyticsLocations: el } = (0, f.Ay)([...q, x.A.USER_PROFILE_POPOUT]),
        es = (0, y.aL)(),
        en = (0, T.pb)({ layout: "POPOUT", userId: i.id, guildId: M, channelId: W, messageId: V, roleId: H }),
        er = (0, o.bG)([v.A], () => (null != M ? v.A.getGuild(M) : null)),
        eo = n.useMemo(() => (null != M ? { [M]: [i.id] } : {}), [M, i.id]);
    (0, p.Eq)(eo, "UserProfilePopout");
    let et = n.useRef(null),
        ea = (0, S.Ay)(i.id, M);
    (0, N.A)(el, ea, eL.R7.POPOUT);
    let { isHoveringOrFocusing: ed, isHovering: eu } = (0, O.A)(et),
        ec = (0, _.fC)(),
        ep = (0, j.A)(ea?.profileFrame?.skuId),
        ex = (0, I.A)(ea?.profileFrame?.skuId);
    (0, h.A)({ skuId: ea?.profileFrame?.skuId, openedAt: z, context: en, analyticsLocations: el });
    let ef = (0, t.z)({ opacity: +(null != ec.interactionType), config: { duration: 150 } });
    n.useEffect(() => {
        B?.(et?.current);
    }, [et, B, ep?.skuId]);
    let eA = n.useRef(null),
        eI = i.id === l.id,
        ej = n.useMemo(() => (0, g.A)(), []);
    function eh(e) {
        (D?.(),
            es.dispatch(Y.jej.POPOUT_CLOSE),
            (0, k.openUserProfileModal)({
                sourceAnalyticsLocations: el,
                hideRestrictedProfile: !0,
                customStatusPrompt: ej,
                ...en,
                ...e,
                appContext: J,
            }));
    }
    let eP = X ? "div" : d.l,
        em = (0, m.GV)(),
        eO = C.Ay.useName(er?.id, W, i);
    return (0, s.jsx)(f.f5, {
        value: el,
        children: (0, s.jsx)(T.of, {
            value: en,
            openedAt: z,
            fetchStartedAt: ea?.fetchStartedAt,
            fetchEndedAt: ea?.fetchEndedAt,
            isLoaded: ea?.isLoaded,
            children: (0, s.jsx)(_.Hl, {
                value: ec,
                children: (0, s.jsxs)(eP, {
                    ref: et,
                    "aria-labelledby": em,
                    onClick: ei,
                    children: [
                        (0, s.jsx)(u.A, {
                            children: (0, s.jsx)(c.H, { id: em, children: $.intl.format($.t.KRe1Fk, { name: eO }) }),
                        }),
                        (0, s.jsx)(c.F, {
                            children: (0, s.jsxs)(L.A, {
                                user: i,
                                displayProfile: ea,
                                themeType: eM.d.POPOUT,
                                className: eW.BK,
                                isPrivate: ea?.private === !0,
                                children: [
                                    ea?.private === !0 && (0, s.jsx)(F.A, {}),
                                    null != ec.interactionType &&
                                        (0, s.jsx)(r.animated.div, { style: ef, className: eW.tB }),
                                    (0, s.jsxs)(w.A, {
                                        children: [
                                            (0, s.jsx)(Q, {
                                                shouldShowTooltip: null === ec.interactionType,
                                                user: i,
                                                guildId: M,
                                                channelId: W,
                                                onClose: D,
                                                appContext: J,
                                            }),
                                            (0, s.jsx)(G.A, { user: i }),
                                            (0, s.jsx)(Z.yo, {
                                                user: i,
                                                guildId: M,
                                                viewProfileItem: eI
                                                    ? void 0
                                                    : K
                                                      ? null
                                                      : (0, s.jsx)(a.Dr, {
                                                            id: "view-profile",
                                                            label: $.intl.string($.t["+Xp3hq"]),
                                                            action: () => {
                                                                (eh(),
                                                                    (0, E.Wn)({
                                                                        action: "PRESS_VIEW_PROFILE",
                                                                        analyticsLocations: el,
                                                                        ...en,
                                                                    }));
                                                            },
                                                        }),
                                                appContext: J,
                                            }),
                                        ],
                                    }),
                                    (0, s.jsxs)("div", {
                                        className: eW.wx,
                                        children: [
                                            (0, s.jsx)(b.A, {
                                                user: i,
                                                displayProfile: ea,
                                                guildId: M,
                                                themeType: eM.d.POPOUT,
                                            }),
                                            (0, s.jsx)(R.A, { className: eW.oR }),
                                            (0, s.jsx)(U.A, {
                                                user: i,
                                                displayProfile: ea,
                                                guildId: M,
                                                channelId: W,
                                                avatarSize: ez.T[eM.d.POPOUT].avatarSize,
                                                onOpenProfile: K ? void 0 : eh,
                                            }),
                                            (0, s.jsx)(ee.A, {
                                                ref: eA,
                                                user: i,
                                                guildId: M,
                                                channelId: W,
                                                themeType: eM.d.POPOUT,
                                                onCloseProfile: D,
                                                prompt: ej,
                                            }),
                                        ],
                                    }),
                                    (0, s.jsx)(eV, {
                                        user: i,
                                        currentUser: l,
                                        displayProfile: ea,
                                        guild: er,
                                        isHoveringOrFocusing: null == ec.interactionType && ed,
                                        onOpenProfile: K ? void 0 : eh,
                                        channelId: W,
                                        onClose: D,
                                    }),
                                    (0, s.jsx)(eH.A, {
                                        user: i,
                                        guildId: M,
                                        channelId: W,
                                        onClose: D,
                                        appContext: J,
                                        disableAutoFocus: X,
                                    }),
                                    ea?.profileEffect != null &&
                                        (0, s.jsx)(A.A, { skuId: ea?.profileEffect?.skuId, isHovering: eu }),
                                    null != ep && (0, s.jsx)(P.A, { frame: ep, fadeIn: ex }),
                                ],
                            }),
                        }),
                    ],
                }),
            }),
        }),
    });
}
