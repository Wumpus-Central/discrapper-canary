e.d(n, { A: () => t9 });
var i = e(477900),
    l = e(582128),
    a = e(503698),
    r = e.n(a),
    s = e(350835),
    o = e(696292),
    c = e(983851),
    u = e(646514),
    d = e(939249),
    A = e(541806),
    x = e(765379),
    _ = e(672979),
    p = e(960076),
    f = e(793574),
    C = e(688810),
    E = e(47167),
    T = e(325158),
    m = e(662010),
    I = e(623671),
    g = e(365185),
    N = e(915089),
    S = e(932413),
    j = e(345942),
    O = e(82149),
    P = e(92240),
    y = e(257367),
    h = e(770689),
    v = e(53257),
    R = e(100663),
    b = e(939496),
    U = e(964195),
    L = e(855986),
    D = e(55730),
    M = e(682261),
    V = e(874546),
    Y = e(141639),
    G = e(61330),
    W = e(73963),
    k = e(359549);
e(270544);
var w = e(540185),
    z = e(858899),
    B = e(454908),
    F = e(289173),
    H = e(735321),
    X = e(527212),
    J = e(993401),
    Q = e(46653),
    K = e(518477),
    $ = e(146587);
function q(t) {
    let { application: n, onAction: e, onClose: a } = t,
        r = (0, L.bG)([Q.default], () => Q.default.getId()),
        s = (0, X.Ay)(r, null),
        o = n.getCanonicalGameId(),
        { data: c } = (0, B.I)(o),
        u = l.useMemo(
            () =>
                !(
                    null == c ||
                    null == o ||
                    s?.widgets?.some(
                        (t) =>
                            t instanceof F.Yy && t.type === w.x.CURRENT_GAMES && t.games?.some((t) => t.gameId === o),
                    )
                ) && (0, H.XX)(c),
            [o, s?.widgets, c],
        ),
        d = l.useCallback(
            (t) => {
                null == o ||
                    ((t.stopPropagation(),
                    e?.({ action: "PRESS_ADD_TO_CURRENT_GAMES_WIDGET" }),
                    !(0, H.ew)({ widgetType: w.x.CURRENT_GAMES, game: { gameId: o }, ignoreMaxGames: !0 }) &&
                        (0, H.NL)(w.x.CURRENT_GAMES))
                        ? (0, z.P0)({
                              text: $.intl.formatToPlainString($.t.PnKwcR, { maxWidgets: 10 }),
                              variant: "critical",
                          })
                        : ((0, R.openUserProfileModal)({
                              userId: r,
                              tabSection: K.RP.WIDGETS,
                              scrollTarget: w.x.CURRENT_GAMES,
                          }),
                          a?.()));
            },
            [o, r, e, a],
        );
    return u ? (0, i.jsx)(J.FD, { text: $.intl.string($.t.BjYzmC), onClick: d, fullWidth: !0 }) : null;
}
var Z = e(607781),
    tt = e(660298),
    tn = e(308335),
    te = e(790381),
    ti = e(266080),
    tl = e(729937),
    ta = e(421682),
    tr = e(998218),
    ts = e(996988),
    to = e(260155);
async function tc(t) {
    let { activity: n, user: e, index: i } = t;
    try {
        let t = await (0, tl.yb)(n, e.id);
        if (t.button_urls.length <= i) return;
        let l = t.button_urls[i];
        if ("string" != typeof l) return;
        let a = tr.A.safeParseWithQuery(l);
        if (a?.protocol == null || a?.hostname == null) return;
        (0, ta.h)({ href: tr.A.format(a), trusted: !1 });
    } catch (t) {}
}
function tu(t) {
    let { user: n, activity: e, onAction: l } = t,
        { themeType: a } = (0, b.E)();
    if (e?.buttons == null || e.buttons.length < 1) return null;
    let r = (0, A.A)(e);
    return a === ts.d.MODAL_V2
        ? (0, i.jsx)("div", {
              className: to.fO,
              children: e.buttons.map((t, a) =>
                  (0, i.jsx)(
                      J.FD,
                      {
                          text: r ? $.intl.string($.t.I6JG46) : t,
                          onClick: (t) => {
                              (t.stopPropagation(),
                                  l?.({ action: r ? "PRESS_WATCH_ON_CRUNCHYROLL_BUTTON" : "PRESS_CUSTOM_BUTTON" }),
                                  tc({ user: n, activity: e, index: a }));
                          },
                      },
                      a,
                  ),
              ),
          })
        : (0, i.jsx)("div", {
              className: to.fO,
              children: e.buttons.map((t, a) =>
                  (0, i.jsx)(
                      J.FD,
                      {
                          text: r ? $.intl.string($.t.I6JG46) : t,
                          fullWidth: !0,
                          onClick: (t) => {
                              (t.stopPropagation(),
                                  l?.({ action: r ? "PRESS_WATCH_ON_CRUNCHYROLL_BUTTON" : "PRESS_CUSTOM_BUTTON" }),
                                  tc({ user: n, activity: e, index: a }));
                          },
                      },
                      a,
                  ),
              ),
          });
}
var td = e(323384),
    tA = e(866665),
    tx = e(808666),
    t_ = e(687966),
    tp = e(273626),
    tf = e(429913),
    tC = e(966563),
    tE = e(366430),
    tT = e(928550),
    tm = e(513772),
    tI = e(695311);
function tg(t) {
    let { user: n, activity: e, onAction: l, onClose: a } = t,
        { themeType: r } = (0, b.E)(),
        s = (0, tI.A)({ applicationId: e?.application_id, onClose: a }),
        o = (0, tm.l)({ activity: e ?? void 0, embeddedActivity: void 0, user: n, onClose: a }),
        c = (0, tT.dB)(e?.application_id),
        u = (0, tf.h)(e?.application_id);
    if (null == o && null != e && (0, x.A)(e))
        return (0, i.jsx)(J.FD, {
            icon: td.AppsIcon,
            text: $.intl.string($.t.RscU7I),
            fullWidth: r !== ts.d.MODAL_V2,
            onClick: (t) => {
                (t.stopPropagation(),
                    null != u && (0, tE.U4)(u)
                        ? (l?.({ action: "PRESS_PLAY_BUTTON" }),
                          a?.(),
                          (0, tC.A)({ application: u, userId: n.id, activity: e }))
                        : null != c
                          ? tp.A.launchGame({ applicationId: c })
                          : (l?.({ action: "PRESS_PLAY_BUTTON" }), s()));
            },
        });
    if (null == o) return null;
    let { isJoining: d, handleJoinRequest: A, buttonCTA: _, tooltip: p, isEnabled: f, isEmbedded: C } = o,
        E = r !== ts.d.MODAL_V2;
    return (0, i.jsx)("div", {
        className: E ? to.Ij : void 0,
        children: (0, i.jsx)(tA.m, {
            text: p,
            asContainer: !f,
            children: (0, i.jsx)(J.FD, {
                icon: C ? tx.DoorEnterIcon : t_.GameControllerIcon,
                text: _,
                disabled: !f,
                loading: d,
                fullWidth: E,
                onClick: (t) => {
                    (t.stopPropagation(), l?.({ action: C ? "PRESS_JOIN_BUTTON" : "PRESS_ASK_TO_JOIN_BUTTON" }), A());
                },
            }),
        }),
    });
}
var tN = e(141628);
function tS(t) {
    let { startAuthorization: n, onAction: e } = t,
        { newestAnalyticsLocation: l } = (0, C.Ay)(),
        { themeType: a } = (0, b.E)(),
        r = a === ts.d.MODAL_V2;
    return (0, i.jsx)(J.FD, {
        icon: () => (0, i.jsx)(tN.ExperimentalGameControllerLinkIcon, {}),
        text: $.intl.string($.t.sbdnpw),
        fullWidth: !r,
        onClick: (t) => {
            (t.stopPropagation(), e?.({ action: "PRESS_CONNECT_ACCOUNT_BUTTON" }), n({ analyticsLocations: [l] }));
        },
    });
}
var tj = e(626584),
    tO = e(652215);
function tP(t) {
    let { user: n, activity: e, onAction: l } = t,
        { themeType: a } = (0, b.E)(),
        r = a === ts.d.MODAL_V2;
    return (0, D.A)(e, tO.jUm.INSTANCE)
        ? (0, i.jsx)(J.FD, {
              text: $.intl.string($.t.vwl1PK),
              fullWidth: !r,
              onClick: (t) => {
                  (t.stopPropagation(),
                      l?.({ action: "PRESS_NOTIFY_BUTTON" }),
                      new tj.A("UserActivityActions").log("notify", n.id, e));
              },
          })
        : null;
}
var ty = e(573648),
    th = e(522978),
    tv = e(417869);
function tR(t) {
    let { platformType: n, icon: e, onAction: l } = t,
        { newestAnalyticsLocation: a } = (0, C.Ay)(),
        { themeType: r } = (0, b.E)(),
        s = r === ts.d.MODAL_V2;
    return (0, L.bG)([tv.A], () => null != tv.A.getAccount(null, n))
        ? null
        : (0, i.jsx)(J.FD, {
              icon: e,
              text: $.intl.formatToPlainString($.t.XWSHTb, { platform: ty.A.get(n).name }),
              fullWidth: !s,
              onClick: (t) => {
                  t.stopPropagation();
                  let e = n === tO.fg2.XBOX;
                  (l?.({ action: e ? "PRESS_CONNECT_XBOX_BUTTON" : "PRESS_CONNECT_PLAYSTATION_BUTTON" }),
                      (0, th.A)({ platformType: n, location: a }));
              },
          });
}
var tb = e(890615),
    tU = e(378570),
    tL = e(129095),
    tD = e(734057),
    tM = e(576705),
    tV = e(977997);
function tY(t) {
    let { activity: n, onAction: e, onClose: l } = t,
        { themeType: a } = (0, b.E)(),
        r = a === ts.d.MODAL_V2,
        { channelId: s, guildId: o } = (0, O.UW)(n) ?? {},
        c = (0, L.bG)([tV.A], () => null != s && tV.A.isInChannel(s), [s]),
        u = (0, L.bG)(
            [tD.A, tM.A],
            () => {
                let t = tD.A.getBasicChannel(s);
                return null != t && (0, tb.A)(t, tM.A);
            },
            [s],
        );
    return (0, O.Cy)(n) && u && null != o && null != s
        ? (0, i.jsx)(J.FD, {
              text: $.intl.string($.t.ZYO5OK),
              fullWidth: !r,
              disabled: c,
              onClick: function (t) {
                  null != o &&
                      null != s &&
                      (t.stopPropagation(),
                      e?.({ action: "PRESS_STAGE_CHANNEL_LISTEN_BUTTON" }),
                      tL.CH(o, s),
                      (0, tU.iN)(s),
                      l?.());
              },
          })
        : null;
}
var tG = e(908289);
function tW(t) {
    let { activity: n, onAction: e } = t,
        { themeType: l } = (0, b.E)(),
        a = l === ts.d.MODAL_V2,
        r = (0, tG.A)(n);
    return (0, p.A)(n) && null != r
        ? (0, i.jsx)(J.FD, {
              text: $.intl.string($.t.I6JG46),
              fullWidth: !a,
              onClick: (t) => (t.stopPropagation(), e?.({ action: "PRESS_WATCH_BUTTON" }), window.open(r)),
          })
        : null;
}
var tk = e(985629);
function tw(t) {
    let { user: n, activity: e, onAction: l, onClose: a, application: r, containerClassName: o } = t,
        { themeType: c } = (0, b.E)(),
        u = (0, L.bG)([Q.default], () => Q.default.getId() === n.id),
        d = (0, k.JC)(r),
        A = (0, tn.o)(e?.application_id ?? r?.id) || (0, D.A)(e, tO.jUm.SUPPORTS_JOIN_URL),
        { analyticsLocations: _ } = (0, C.Ay)(f.A.USER_PROFILE_ACTIVITY_BUTTONS),
        E = (0, W.A)(e?.application_id),
        { fetched: T, canStartAuthorization: m, hasAlreadyLinked: I, startAuthorization: g } = (0, tt.RD)(r),
        N = c === ts.d.MODAL_V2,
        S = c === ts.d.POPOUT,
        j = N ? to.g6 : to.Zu,
        P =
            E.length > 0
                ? (0, i.jsx)(Z.A, {
                      distributorCTAConfigs: E,
                      applicationId: e?.application_id ?? "",
                      analyticsLocations: _,
                      buttonVariant: "secondary",
                      fullWidth: !N,
                      stopPropagation: !0,
                      onAction: l,
                      onClose: a,
                  })
                : null,
        y = (function () {
            if (u)
                return S && e?.type === s.$.PLAYING && null != r
                    ? (0, i.jsx)(q, { application: r, onAction: l, onClose: a })
                    : null;
            if (e?.buttons != null && e?.buttons.length >= 1)
                return null != P
                    ? (0, i.jsxs)("div", {
                          className: j,
                          children: [(0, i.jsx)(tu, { user: n, activity: e, onAction: l }), P],
                      })
                    : (0, i.jsx)(tu, { user: n, activity: e, onAction: l });
            if (!A && d && null != r && !N) {
                let t = (0, i.jsx)(tk.A, { application: r, onAction: l, onClose: a, analyticsLocations: _ });
                return null != P ? (0, i.jsxs)("div", { className: j, children: [t, P] }) : t;
            }
            if ((0, x.A)(e) || ((0, V.Ay)(e) && A)) {
                let t = (0, i.jsx)(tg, { user: n, activity: e, onAction: l, onClose: a });
                return null != P ? (0, i.jsxs)("div", { className: j, children: [t, P] }) : t;
            }
            if (T && m && !I) {
                let t = (0, i.jsx)(tS, { startAuthorization: g, onAction: l });
                return null != P ? (0, i.jsxs)("div", { className: j, children: [t, P] }) : t;
            }
            if (null != P) return P;
            if (!(0, M.A)(e)) {
                if ((0, G.A)(e))
                    return (0, i.jsx)(tR, { platformType: tO.fg2.XBOX, icon: () => (0, i.jsx)(ti.A, {}), onAction: l });
                if ((0, Y.A)(e))
                    return (0, i.jsx)(tR, {
                        platformType: tO.fg2.PLAYSTATION,
                        icon: () => (0, i.jsx)(te.A, {}),
                        onAction: l,
                    });
            }
            return (0, p.A)(e)
                ? (0, i.jsx)(tW, { activity: e, onAction: l })
                : (0, V.Ay)(e)
                  ? (0, i.jsx)(tg, { user: n, activity: e, onAction: l, onClose: a })
                  : (0, D.A)(e, tO.jUm.INSTANCE)
                    ? (0, i.jsx)(tP, { user: n, activity: e, onAction: l })
                    : (0, O.Cy)(e)
                      ? (0, i.jsx)(tY, { activity: e, onAction: l, onClose: a })
                      : null;
        })();
    return null == y ? null : (0, i.jsx)("div", { className: o, children: y });
}
var tz = e(282197),
    tB = e(624951),
    tF = e(584904),
    tH = e(351638),
    tX = e(531648),
    tJ = e(910607),
    tQ = e(753713),
    tK = e(285909),
    t$ = e(409626),
    tq = e(692969),
    tZ = e(534465),
    t0 = e(487887);
function t9(t) {
    let {
            user: n,
            currentUser: e,
            activity: l,
            application: a,
            voiceGuild: L,
            voiceChannel: D,
            className: M,
            onClose: V,
            appContext: Y,
        } = t,
        G = (0, N.GV)(),
        W = (0, N.GV)(),
        { analyticsLocations: k } = (0, C.Ay)(f.A.USER_PROFILE_LIVE_ACTIVITY_CARD),
        { themeType: w } = (0, b.E)(),
        z = (0, g.A)({ activity: l, user: n }),
        B = (0, P.A)({ display: "live", user: n, activity: l, entry: z, analyticsLocations: k }),
        F = (0, y.A)({ userId: n.id, onAction: B }),
        H = (0, E.Ay)(D),
        X = (0, h.A)(l),
        J = null != X.text && "" !== X.text,
        { largeImage: Q, smallImage: q } = (0, T.XN)(l, a, "user_profile_activity_card"),
        Z = (function (t) {
            let { location: n, user: e, currentUser: i, activity: l, application: a, entry: r, onClose: s } = t,
                o = (0, tq.A)({
                    location: n,
                    source: t$.GameProfileSources.UserProfile,
                    trackEntryPointImpression: !0,
                    ...(0, tZ.UE)({ user: e, activity: l, entry: r }),
                }),
                c = (0, tI.A)({ applicationId: a?.id, onClose: s }),
                u = (0, x.A)(l);
            return u && null != a
                ? c
                : !u && (0, _.A)(l)
                  ? o
                  : (0, A.A)(l) && e.id !== i.id
                    ? () => tc({ activity: l, user: e, index: 0 })
                    : void 0;
        })({
            location: "UserProfileActivityCard",
            user: n,
            currentUser: e,
            activity: l,
            application: a,
            entry: z,
            onClose: V,
        });
    function tt() {
        return (0, p.A)(l) && null != D
            ? (0, i.jsxs)("div", {
                  className: to.FH,
                  children: [
                      (0, i.jsx)(c.VoiceNormalIcon, { size: "xxs", color: u.A.colors.TEXT_DEFAULT, className: to.Ow }),
                      (0, i.jsx)(tX.Q, { variant: "heading-xs/semibold", text: H, id: G }),
                  ],
              })
            : (0, _.A)(l) || (0, O.Cy)(l)
              ? (0, i.jsx)(tX.Q, { variant: "heading-xs/semibold", text: l.name, id: G })
              : null != l.details
                ? (0, i.jsx)(m.O, {
                      href: l.details_url,
                      children: (0, i.jsx)(tX.Q, { variant: "heading-xs/semibold", text: l.details, id: G }),
                  })
                : (0, i.jsx)(tX.Q, { variant: "heading-xs/semibold", text: l.name, id: G });
    }
    function tn() {
        return l.type === s.$.HANG_STATUS
            ? null
            : (0, p.A)(l) && null != L
              ? (0, i.jsx)(tX.A, {
                    variant: "body-xs/normal",
                    text: $.intl.formatToPlainString($.t["hq/Qze"], { guildName: L.name }),
                    onClick: () => {
                        ((0, j.u)(L.id), B({ action: "OPEN_VOICE_GUILD" }), V?.());
                    },
                })
              : (0, _.A)(l)
                ? (0, i.jsx)(m.O, {
                      href: l.details_url,
                      children: (0, i.jsx)(tX.A, { variant: "body-xs/normal", text: l.details }),
                  })
                : (0, O.Cy)(l)
                  ? (0, i.jsx)(tX.A, { variant: "body-xs/normal", text: l?.assets?.small_text })
                  : (0, i.jsx)(m.O, {
                        href: l.state_url,
                        children: (0, i.jsx)(tX.A, { variant: "body-xs/normal", text: l.state }),
                    });
    }
    function te() {
        if (l.type === s.$.WATCHING) return null;
        if ((0, _.A)(l))
            return l.party?.size == null && l.application_id === t0.I4
                ? (0, i.jsxs)("div", {
                      className: to.CI,
                      children: [
                          (0, i.jsx)(m.O, {
                              href: l.state_url,
                              children: (0, i.jsx)(tX.A, { variant: "body-xs/normal", text: l.state }),
                          }),
                          (0, i.jsx)(tX.A, {
                              variant: "body-xs/normal",
                              text: $.intl.formatToPlainString($.t["u//9By"], {
                                  count: "0",
                                  max: a?.getMaxParticipants() ?? 0,
                              }),
                          }),
                      ],
                  })
                : (0, x.A)(l) && l.party?.size != null && l.party?.size.length >= 2
                  ? (0, i.jsxs)("div", {
                        className: to.CI,
                        children: [
                            (0, i.jsx)(m.O, {
                                href: l.state_url,
                                children: (0, i.jsx)(tX.A, { variant: "body-xs/normal", text: l.state }),
                            }),
                            (0, i.jsx)(tX.A, {
                                variant: "body-xs/normal",
                                text:
                                    0 === l.party.size[1]
                                        ? $.intl.formatToPlainString($.t.IM4J4e, { count: l.party.size[0] })
                                        : $.intl.formatToPlainString($.t["u//9By"], {
                                              count: l.party.size[0],
                                              max: l.party.size[1],
                                          }),
                            }),
                        ],
                    })
                  : null == l.party
                    ? (0, i.jsx)(m.O, {
                          href: l.state_url,
                          children: (0, i.jsx)(tX.A, { variant: "body-xs/normal", text: l.state }),
                      })
                    : null;
        if ((0, O.Cy)(l) && l.party?.size != null && l.party?.size.length >= 2) {
            let t = $.intl.formatToPlainString($.t["JC/3xw"], {
                numSpeakers: l.party?.size[0],
                numListeners: l.party?.size[1] - l.party?.size[0],
            });
            return (0, i.jsx)(tX.A, { variant: "body-xs/normal", text: t });
        }
        return l.assets?.large_text != null
            ? (0, i.jsx)(m.O, {
                  href: l.assets?.large_url,
                  children: (0, i.jsx)(tX.A, { text: l.assets?.large_text, variant: "body-xs/normal" }),
              })
            : null;
    }
    function ti() {
        return (0, i.jsx)(tw, {
            containerClassName: to.o1,
            activity: l,
            user: n,
            onAction: B,
            onClose: V,
            application: a,
        });
    }
    return (0, i.jsx)(C.f5, {
        value: k,
        children: (0, i.jsxs)(tF.A, {
            ref: F,
            className: r()(to.Nr, M),
            onAction: B,
            onClose: V,
            "aria-labelledby": J ? `${W} ${G}` : G,
            children: [
                (0, i.jsx)(tH.A, {
                    textId: W,
                    ...X,
                    contextMenu: (0, i.jsx)(tK.A, {
                        display: "live",
                        user: n,
                        activity: l,
                        entry: z,
                        onClose: V,
                        appContext: Y,
                    }),
                }),
                (0, i.jsx)(S.A, {
                    applicationId: a?.id,
                    questContent: o.u.USER_PROFILE_ACTIVITY,
                    children: (t) => {
                        let e, a;
                        return (0, i.jsxs)("div", {
                            className: to.rf,
                            ref: t,
                            children: [
                                (0, i.jsxs)("div", {
                                    className: to.Qs,
                                    children: [
                                        !n.bot &&
                                            ((e = (0, A.A)(l) ? "crunchyroll" : "default"),
                                            (a = w === ts.d.MODAL_V2 ? I.w.SIZE_100 : I.w.SIZE_60),
                                            null == Z
                                                ? (0, i.jsx)(I.d, {
                                                      image: Q,
                                                      smallImage: q,
                                                      size: a,
                                                      aspectRatio: e,
                                                      className: to.Sl,
                                                  })
                                                : (0, i.jsx)(I.d, {
                                                      image: Q,
                                                      smallImage: q,
                                                      size: a,
                                                      className: to.mM,
                                                      aspectRatio: e,
                                                      onClick: (t) => {
                                                          (B({ action: "PRESS_IMAGE" }), Z(t));
                                                      },
                                                  })),
                                        (0, i.jsxs)("div", {
                                            className: to.zH,
                                            children: [
                                                null == Z
                                                    ? (0, i.jsxs)("div", { children: [tt(), tn(), te()] })
                                                    : (0, i.jsxs)(d.D, {
                                                          className: to.sd,
                                                          onClick: (t) => {
                                                              (B({ action: "PRESS_TEXT" }), Z(t));
                                                          },
                                                          children: [tt(), tn(), te()],
                                                      }),
                                                !n.bot && (0, i.jsx)(tz.A, { user: n, activity: l, className: to.jp }),
                                                (function () {
                                                    if (!(0, v.A)(l)) return null;
                                                    let { start: t, end: n } = l.timestamps;
                                                    return (0, i.jsx)(tQ.A, { start: t, end: n });
                                                })(),
                                                w === ts.d.MODAL_V2 && ti(),
                                            ],
                                        }),
                                    ],
                                }),
                                null == L || null == D
                                    ? null
                                    : (0, i.jsx)(tJ.A, { user: n, guild: L, channel: D, onAction: B, onClose: V }),
                            ],
                        });
                    },
                }),
                w !== ts.d.MODAL_V2 &&
                    (0, i.jsxs)(i.Fragment, {
                        children: [
                            ti(),
                            (0, i.jsx)(U.A, {
                                className: to.AB,
                                userId: n.id,
                                activityApplication: a,
                                onClickViewMore: (t) => {
                                    (t.stopPropagation(),
                                        B({ action: "PRESS_APPLICATION_WIDGET_PREVIEW_VIEW_MORE" }),
                                        V?.(),
                                        (0, R.openUserProfileModal)({ userId: n.id, tabSection: K.RP.WIDGETS }));
                                },
                            }),
                        ],
                    }),
                (0, i.jsx)(tB.A, { applicationId: a?.id, onAction: B, onClose: V, activity: l }),
            ],
        }),
    });
}
