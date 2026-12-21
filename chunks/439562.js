(l.r(i), l.d(i, { default: () => eV }));
var s = l(477900),
    n = l(582128),
    r = l(534798),
    d = l(855986),
    o = l(717421),
    t = l(477782),
    a = l(305866),
    u = l(140735),
    c = l(707554),
    p = l(80682),
    A = l(793574),
    x = l(688810),
    f = l(971217),
    h = l(577390),
    j = l(287727),
    I = l(31956),
    P = l(744808),
    m = l(915089),
    y = l(713517),
    O = l(645507),
    g = l(267102),
    v = l(397562),
    C = l(71393),
    N = l(562153),
    T = l(183555),
    E = l(741534),
    k = l(527212),
    U = l(679492),
    _ = l(100663),
    b = l(718019),
    R = l(915614),
    F = l(439053),
    S = l(312381),
    L = l(946356),
    w = l(587168),
    G = l(193738),
    M = l(713608),
    V = l(474196),
    z = l(985925),
    B = l(727419),
    D = l(474397),
    W = l(378570),
    H = l(46653),
    Y = l(309010),
    q = l(993401),
    K = l(652215),
    X = l(746080),
    $ = l(486974),
    J = l(146587);
function Q(e) {
    let { user: i, guildId: l, channelId: n, onClose: r, appContext: o } = e,
        { newestAnalyticsLocation: t } = (0, x.Ay)(),
        a = (0, g.aL)(),
        u = (0, d.bG)([H.default], () => H.default.getId() === i?.id),
        c = (0, z.q)(l ?? null),
        p = (0, d.bG)([Y.Ay], () => n ?? Y.Ay.getChannelId(l, !0), [n, l]);
    return null == l || !c || u
        ? null
        : (0, s.jsx)(q.br, {
              action: "PRESS_MOD_VIEW",
              icon: M.ModerationIcon,
              tooltipText: J.intl.string(J.t.kj3tz2),
              onClick: () => {
                  (B.A.close(),
                      null != p && (0, W.iN)(p),
                      (0, D.A)(o),
                      a.dispatch(K.jej.POPOUT_CLOSE),
                      (0, V.z)(l, i.id, p ?? X.VV.MEMBER_SAFETY, { modViewPanel: $.g.INFO, sourceLocation: t }),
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
    ed = l(834730),
    eo = l(142617),
    et = l(719718),
    ea = l(103254),
    eu = l(276375),
    ec = l(879184);
function ep(e) {
    let { onClose: i } = e,
        l = (0, eo.FX)("CheckpointUserProfilePopoutCard"),
        n = (0, d.bG)([et.A], () => et.A.isFetching);
    return l
        ? (0, s.jsx)(es.D, {
              className: ec.Nr,
              onClick: async function () {
                  (await (0, ea.D)("user_profile_popout"), i?.());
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
                              (0, s.jsx)(ed.E, {
                                  variant: "body-sm/medium",
                                  color: "text-strong",
                                  children: J.intl.string(eu.default["8hclXY"]),
                              }),
                              (0, s.jsx)(ed.E, {
                                  variant: "body-xs/medium",
                                  color: "text-muted",
                                  children: J.intl.string(eu.default.BFc4lY),
                              }),
                          ],
                      }),
                  ],
              }),
          })
        : null;
}
var eA = l(922590),
    ex = l(433380),
    ef = l(994500),
    eh = l(351906),
    ej = l(927578),
    eI = l(522411),
    eP = l(24444),
    em = l(559506),
    ey = l(477534),
    eO = l(791556),
    eg = l(501193),
    ev = l(383448),
    eC = l(900179),
    eN = l(646986),
    eT = l(494213),
    eE = l(465829),
    ek = l(243166),
    eU = l(442228),
    e_ = l(192867),
    eb = l(403369),
    eR = l(828150),
    eF = l(996988),
    eS = l(47453);
function eL(e) {
    let {
            user: i,
            currentUser: l,
            displayProfile: n,
            guild: r,
            isHoveringOrFocusing: o,
            onOpenProfile: t,
            channelId: a,
            onClose: u,
        } = e,
        c = N.Ay.useName(r?.id, a, i),
        { relationshipType: p, originApplicationId: A } = (0, d.cf)([ef.A], () => ({
            relationshipType: ef.A.getRelationshipType(i.id),
            originApplicationId: ef.A.getOriginApplicationId(i.id),
        })),
        x = (0, eA.fi)(i.id),
        f = (0, d.bG)([eh.A], () => eh.A.hidePersonalInformation),
        h = i.id === l.id,
        j = n?.widgets != null && n.widgets.length > 0,
        I = (0, ej.TW)(l);
    return (0, s.jsxs)(ei.Ip, {
        fade: !0,
        className: eS.rf,
        children: [
            (0, s.jsx)(em.A, { userId: i.id }),
            (0, s.jsx)(eE.Ay, {
                user: i,
                guildId: r?.id,
                displayName: c,
                onClickName: t,
                displayNameTrailing: f ? null : (0, s.jsx)(ek.A, { userId: i.id, isVisible: o, onOpenProfile: t }),
                pronouns: n?.pronouns,
                onClose: u,
                usernameIcon: i.hasAvatarForGuild(r?.id) && (0, s.jsx)(e_.A, { user: i, nickname: c }),
                trailing: (0, s.jsx)(eI.A, { displayProfile: n, themeType: eF.d.POPOUT, onClose: u }),
            }),
            p === K.eA$.PENDING_INCOMING &&
                (0, s.jsx)(L.A.Overlay, {
                    children: (0, s.jsx)(ey.A, { user: i, guildId: r?.id, channelId: a, applicationId: A }),
                }),
            x.map((e) =>
                (0, s.jsx)(
                    L.A.Overlay,
                    {
                        children: (0, s.jsx)(ey.A, {
                            user: i,
                            isGameRelationship: !0,
                            applicationId: e.applicationId,
                            channelId: a,
                        }),
                    },
                    e.applicationId,
                ),
            ),
            (0, s.jsx)(ev.A, { user: i }),
            !h && (0, s.jsx)(eO.A, { user: i, onOpenProfile: (e) => t?.({ tabSection: e }) }),
            n?.private && (0, s.jsx)(L.A.Overlay, { children: (0, s.jsx)(eg.A, { username: c }) }),
            h && (0, s.jsx)(eP.A, { isPremiumUser: I, onInteraction: u }),
            i.isProvisional
                ? (0, s.jsx)(L.A.Overlay, {
                      className: eS.Nr,
                      children: (0, s.jsx)(eC.A, {
                          heading: J.intl.string(J.t.Iyka0U),
                          headingIcon: el.CircleErrorIcon,
                          headingColor: "text-strong",
                          children: (0, s.jsx)(ex.T, { userId: i.id }),
                      }),
                  })
                : (0, s.jsx)(eU.A, { userId: i.id, userBio: n?.bio, hidePersonalInformation: f, onClose: u }),
            (0, s.jsx)(eR.A, { user: i, onOpenProfile: t }),
            j && (0, s.jsx)(eT.A, { user: i, widgets: n?.widgets, onOpenUserProfileModal: t }),
            (0, s.jsx)(eN.A, { user: i, currentUser: l, guildId: r?.id, onOpenUserProfileModal: t, onClose: u }),
            h && (0, s.jsx)(ep, { onClose: u }),
            null != r && (0, s.jsx)(eb.A, { userId: i.id, guild: r }),
        ],
    });
}
var ew = l(74525),
    eG = l(518477),
    eM = l(207634);
function eV(e) {
    let {
            user: i,
            currentUser: l,
            guildId: M,
            channelId: V,
            messageId: z,
            roleId: B,
            openedAt: D,
            closePopout: W,
            setPopoutRef: H,
            disableUserProfileLink: Y = __OVERLAY__,
            newAnalyticsLocations: q = [],
            appContext: X,
            disableAutoFocus: $ = !1,
            onClickContainer: ei,
        } = e,
        { analyticsLocations: el } = (0, x.Ay)([...q, A.A.USER_PROFILE_POPOUT]),
        es = (0, g.aL)(),
        en = (0, T.pb)({ layout: "POPOUT", userId: i.id, guildId: M, channelId: V, messageId: z, roleId: B }),
        er = (0, d.bG)([C.A], () => (null != M ? C.A.getGuild(M) : null)),
        ed = n.useMemo(() => (null != M ? { [M]: [i.id] } : {}), [M, i.id]);
    (0, p.Eq)(ed, "UserProfilePopout");
    let eo = n.useRef(null),
        et = (0, k.Ay)(i.id, M);
    (0, v.A)(el, et, eG.R7.POPOUT);
    let { isHoveringOrFocusing: ea, isHovering: eu } = (0, y.A)(eo),
        ec = (0, U.fC)(),
        ep = (0, j.A)(et?.profileFrame?.skuId),
        eA = (0, h.A)(et?.profileFrame?.skuId);
    (0, I.A)({ skuId: et?.profileFrame?.skuId, openedAt: D, context: en, analyticsLocations: el });
    let ex = (0, o.z)({ opacity: +(null != ec.interactionType), config: { duration: 150 } });
    n.useEffect(() => {
        H?.(eo?.current);
    }, [eo, H, ep?.skuId]);
    let ef = n.useRef(null),
        eh = i.id === l.id,
        ej = n.useMemo(() => (0, O.A)(), []);
    function eI(e) {
        (W?.(),
            es.dispatch(K.jej.POPOUT_CLOSE),
            (0, _.openUserProfileModal)({
                sourceAnalyticsLocations: el,
                hideRestrictedProfile: !0,
                customStatusPrompt: ej,
                ...en,
                ...e,
                appContext: X,
            }));
    }
    let eP = $ ? "div" : a.l,
        em = (0, m.GV)(),
        ey = N.Ay.useName(er?.id, V, i);
    return (0, s.jsx)(x.f5, {
        value: el,
        children: (0, s.jsx)(T.of, {
            value: en,
            openedAt: D,
            fetchStartedAt: et?.fetchStartedAt,
            fetchEndedAt: et?.fetchEndedAt,
            isLoaded: et?.isLoaded,
            children: (0, s.jsx)(U.Hl, {
                value: ec,
                children: (0, s.jsxs)(eP, {
                    ref: eo,
                    "aria-labelledby": em,
                    onClick: ei,
                    children: [
                        (0, s.jsx)(u.A, {
                            children: (0, s.jsx)(c.H, { id: em, children: J.intl.format(J.t.KRe1Fk, { name: ey }) }),
                        }),
                        (0, s.jsx)(c.F, {
                            children: (0, s.jsxs)(L.A, {
                                user: i,
                                displayProfile: et,
                                themeType: eF.d.POPOUT,
                                className: eS.BK,
                                isPrivate: et?.private === !0,
                                children: [
                                    et?.private === !0 && (0, s.jsx)(S.A, {}),
                                    null != ec.interactionType &&
                                        (0, s.jsx)(r.animated.div, { style: ex, className: eS.tB }),
                                    (0, s.jsxs)(w.A, {
                                        children: [
                                            (0, s.jsx)(Q, {
                                                shouldShowTooltip: null === ec.interactionType,
                                                user: i,
                                                guildId: M,
                                                channelId: V,
                                                onClose: W,
                                                appContext: X,
                                            }),
                                            (0, s.jsx)(G.A, { user: i }),
                                            (0, s.jsx)(Z.yo, {
                                                user: i,
                                                guildId: M,
                                                viewProfileItem: eh
                                                    ? void 0
                                                    : Y
                                                      ? null
                                                      : (0, s.jsx)(t.Dr, {
                                                            id: "view-profile",
                                                            label: J.intl.string(J.t["+Xp3hq"]),
                                                            action: () => {
                                                                (eI(),
                                                                    (0, E.Wn)({
                                                                        action: "PRESS_VIEW_PROFILE",
                                                                        analyticsLocations: el,
                                                                        ...en,
                                                                    }));
                                                            },
                                                        }),
                                                appContext: X,
                                            }),
                                        ],
                                    }),
                                    (0, s.jsxs)("div", {
                                        className: eS.wx,
                                        children: [
                                            (0, s.jsx)(R.A, {
                                                user: i,
                                                displayProfile: et,
                                                guildId: M,
                                                themeType: eF.d.POPOUT,
                                            }),
                                            (0, s.jsx)(F.A, { className: eS.oR }),
                                            (0, s.jsx)(b.A, {
                                                user: i,
                                                displayProfile: et,
                                                guildId: M,
                                                channelId: V,
                                                avatarSize: eM.T[eF.d.POPOUT].avatarSize,
                                                onOpenProfile: Y ? void 0 : eI,
                                            }),
                                            (0, s.jsx)(ee.A, {
                                                ref: ef,
                                                user: i,
                                                guildId: M,
                                                channelId: V,
                                                themeType: eF.d.POPOUT,
                                                onCloseProfile: W,
                                                prompt: ej,
                                            }),
                                        ],
                                    }),
                                    (0, s.jsx)(eL, {
                                        user: i,
                                        currentUser: l,
                                        displayProfile: et,
                                        guild: er,
                                        isHoveringOrFocusing: null == ec.interactionType && ea,
                                        onOpenProfile: Y ? void 0 : eI,
                                        channelId: V,
                                        onClose: W,
                                    }),
                                    (0, s.jsx)(ew.A, {
                                        user: i,
                                        guildId: M,
                                        channelId: V,
                                        onClose: W,
                                        appContext: X,
                                        disableAutoFocus: $,
                                    }),
                                    et?.profileEffect != null &&
                                        (0, s.jsx)(f.A, { skuId: et?.profileEffect?.skuId, isHovering: eu }),
                                    null != ep && (0, s.jsx)(P.A, { frame: ep, fadeIn: eA }),
                                ],
                            }),
                        }),
                    ],
                }),
            }),
        }),
    });
}
