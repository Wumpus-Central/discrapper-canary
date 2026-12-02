e.d(n, { A: () => t6 });
var l = e(477900),
    i = e(582128),
    a = e(503698),
    r = e.n(a),
    s = e(350835),
    o = e(696292),
    c = e(983851),
    u = e(646514),
    d = e(939249),
    A = e(541806),
    x = e(765379),
    m = e(672979),
    f = e(960076),
    g = e(793574),
    p = e(688810),
    _ = e(47167),
    I = e(325158),
    E = e(662010),
    T = e(623671),
    N = e(365185),
    C = e(915089),
    h = e(932413),
    v = e(345942),
    y = e(82149),
    S = e(92240),
    j = e(257367),
    O = e(770689),
    P = e(53257),
    R = e(100663),
    L = e(939496),
    b = e(964195),
    U = e(855986),
    M = e(55730),
    G = e(682261),
    D = e(874546),
    V = e(141639),
    Y = e(61330),
    w = e(73963),
    k = e(359549);
e(270544);
var W = e(540185),
    z = e(858899),
    B = e(454908),
    H = e(289173),
    $ = e(735321),
    F = e(527212),
    X = e(993401),
    Q = e(46653),
    J = e(518477),
    Z = e(792996);
function q(t) {
    let { application: n, onAction: e, onClose: a } = t,
        r = (0, U.bG)([Q.default], () => Q.default.getId()),
        s = (0, F.Ay)(r, null),
        o = n.getCanonicalGameId(),
        { data: c } = (0, B.I)(o),
        u = i.useMemo(
            () =>
                !(
                    null == c ||
                    null == o ||
                    s?.widgets?.some(
                        (t) =>
                            t instanceof H.Yy && t.type === W.x.CURRENT_GAMES && t.games?.some((t) => t.gameId === o),
                    )
                ) && (0, $.XX)(c),
            [o, s?.widgets, c],
        ),
        d = i.useCallback(
            (t) => {
                null == o ||
                    ((t.stopPropagation(),
                    e?.({ action: "PRESS_ADD_TO_CURRENT_GAMES_WIDGET" }),
                    !(0, $.ew)({ widgetType: W.x.CURRENT_GAMES, game: { gameId: o }, ignoreMaxGames: !0 }) &&
                        (0, $.NL)(W.x.CURRENT_GAMES))
                        ? (0, z.P0)({
                              text: Z.intl.formatToPlainString(Z.t.PnKwcR, { maxWidgets: 10 }),
                              variant: "critical",
                          })
                        : ((0, R.openUserProfileModal)({
                              userId: r,
                              tabSection: J.RP.WIDGETS,
                              scrollTarget: W.x.CURRENT_GAMES,
                          }),
                          a?.()));
            },
            [o, r, e, a],
        );
    return u ? (0, l.jsx)(X.FD, { text: Z.intl.string(Z.t.BjYzmC), onClick: d, fullWidth: !0 }) : null;
}
var K = e(607781),
    tt = e(660298),
    tn = e(308335),
    te = e(790381),
    tl = e(266080),
    ti = e(729937),
    ta = e(889558),
    tr = e(998218),
    ts = e(996988),
    to = e(260155);
async function tc(t) {
    let { activity: n, user: e, index: l } = t;
    try {
        let t = await (0, ti.yb)(n, e.id);
        if (t.button_urls.length <= l) return;
        let i = t.button_urls[l];
        if ("string" != typeof i) return;
        let a = tr.A.safeParseWithQuery(i);
        if (a?.protocol == null || a?.hostname == null) return;
        (0, ta.h)({ href: tr.A.format(a), trusted: !1 });
    } catch (t) {}
}
function tu(t) {
    let { user: n, activity: e, onAction: i } = t,
        { themeType: a } = (0, L.E)();
    if (e?.buttons == null || e.buttons.length < 1) return null;
    let r = (0, A.A)(e);
    return a === ts.d.MODAL_V2
        ? (0, l.jsx)("div", {
              className: to.fO,
              children: e.buttons.map((t, a) =>
                  (0, l.jsx)(
                      X.FD,
                      {
                          text: r ? Z.intl.string(Z.t.I6JG46) : t,
                          onClick: (t) => {
                              (t.stopPropagation(),
                                  i?.({ action: r ? "PRESS_WATCH_ON_CRUNCHYROLL_BUTTON" : "PRESS_CUSTOM_BUTTON" }),
                                  tc({ user: n, activity: e, index: a }));
                          },
                      },
                      a,
                  ),
              ),
          })
        : (0, l.jsx)("div", {
              className: to.fO,
              children: e.buttons.map((t, a) =>
                  (0, l.jsx)(
                      X.FD,
                      {
                          text: r ? Z.intl.string(Z.t.I6JG46) : t,
                          fullWidth: !0,
                          onClick: (t) => {
                              (t.stopPropagation(),
                                  i?.({ action: r ? "PRESS_WATCH_ON_CRUNCHYROLL_BUTTON" : "PRESS_CUSTOM_BUTTON" }),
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
    tm = e(687966),
    tf = e(273626),
    tg = e(429913),
    tp = e(860204),
    t_ = e(366430),
    tI = e(928550),
    tE = e(513772),
    tT = e(695311);
function tN(t) {
    let { user: n, activity: e, onAction: i, onClose: a } = t,
        { themeType: r } = (0, L.E)(),
        s = (0, tT.A)({ applicationId: e?.application_id, onClose: a }),
        o = (0, tE.l)({ activity: e ?? void 0, embeddedActivity: void 0, user: n, onClose: a }),
        c = (0, tI.dB)(e?.application_id),
        u = (0, tg.h)(e?.application_id);
    if (null == o && null != e && (0, x.A)(e))
        return (0, l.jsx)(X.FD, {
            icon: td.AppsIcon,
            text: Z.intl.string(Z.t.RscU7I),
            fullWidth: r !== ts.d.MODAL_V2,
            onClick: (t) => {
                (t.stopPropagation(),
                    null != u && (0, t_.U4)(u)
                        ? (i?.({ action: "PRESS_PLAY_BUTTON" }),
                          a?.(),
                          (0, tp.A)({ application: u, userId: n.id, activity: e }))
                        : null != c
                          ? tf.A.launchGame({ applicationId: c })
                          : (i?.({ action: "PRESS_PLAY_BUTTON" }), s()));
            },
        });
    if (null == o) return null;
    let { isJoining: d, handleJoinRequest: A, buttonCTA: m, tooltip: f, isEnabled: g, isEmbedded: p } = o,
        _ = r !== ts.d.MODAL_V2;
    return (0, l.jsx)("div", {
        className: _ ? to.Ij : void 0,
        children: (0, l.jsx)(tA.m, {
            text: f,
            asContainer: !g,
            children: (0, l.jsx)(X.FD, {
                icon: p ? tx.DoorEnterIcon : tm.GameControllerIcon,
                text: m,
                disabled: !g,
                loading: d,
                fullWidth: _,
                onClick: (t) => {
                    (t.stopPropagation(), i?.({ action: p ? "PRESS_JOIN_BUTTON" : "PRESS_ASK_TO_JOIN_BUTTON" }), A());
                },
            }),
        }),
    });
}
var tC = e(141628);
function th(t) {
    let { startAuthorization: n, onAction: e } = t,
        { newestAnalyticsLocation: i } = (0, p.Ay)(),
        { themeType: a } = (0, L.E)(),
        r = a === ts.d.MODAL_V2;
    return (0, l.jsx)(X.FD, {
        icon: () => (0, l.jsx)(tC.ExperimentalGameControllerLinkIcon, {}),
        text: Z.intl.string(Z.t.sbdnpw),
        fullWidth: !r,
        onClick: (t) => {
            (t.stopPropagation(), e?.({ action: "PRESS_CONNECT_ACCOUNT_BUTTON" }), n({ analyticsLocations: [i] }));
        },
    });
}
var tv = e(626584),
    ty = e(652215);
function tS(t) {
    let { user: n, activity: e, onAction: i } = t,
        { themeType: a } = (0, L.E)(),
        r = a === ts.d.MODAL_V2;
    return (0, M.A)(e, ty.jUm.INSTANCE)
        ? (0, l.jsx)(X.FD, {
              text: Z.intl.string(Z.t.vwl1PK),
              fullWidth: !r,
              onClick: (t) => {
                  (t.stopPropagation(),
                      i?.({ action: "PRESS_NOTIFY_BUTTON" }),
                      new tv.A("UserActivityActions").log("notify", n.id, e));
              },
          })
        : null;
}
var tj = e(573648),
    tO = e(522978),
    tP = e(417869);
function tR(t) {
    let { platformType: n, icon: e, onAction: i } = t,
        { newestAnalyticsLocation: a } = (0, p.Ay)(),
        { themeType: r } = (0, L.E)(),
        s = r === ts.d.MODAL_V2;
    return (0, U.bG)([tP.A], () => null != tP.A.getAccount(null, n))
        ? null
        : (0, l.jsx)(X.FD, {
              icon: e,
              text: Z.intl.formatToPlainString(Z.t.XWSHTb, { platform: tj.A.get(n).name }),
              fullWidth: !s,
              onClick: (t) => {
                  t.stopPropagation();
                  let e = n === ty.fg2.XBOX;
                  (i?.({ action: e ? "PRESS_CONNECT_XBOX_BUTTON" : "PRESS_CONNECT_PLAYSTATION_BUTTON" }),
                      (0, tO.A)({ platformType: n, location: a }));
              },
          });
}
var tL = e(890615),
    tb = e(378570),
    tU = e(129095),
    tM = e(734057),
    tG = e(576705),
    tD = e(977997);
function tV(t) {
    let { activity: n, onAction: e, onClose: i } = t,
        { themeType: a } = (0, L.E)(),
        r = a === ts.d.MODAL_V2,
        { channelId: s, guildId: o } = (0, y.UW)(n) ?? {},
        c = (0, U.bG)([tD.A], () => null != s && tD.A.isInChannel(s), [s]),
        u = (0, U.bG)(
            [tM.A, tG.A],
            () => {
                let t = tM.A.getBasicChannel(s);
                return null != t && (0, tL.A)(t, tG.A);
            },
            [s],
        );
    return (0, y.Cy)(n) && u && null != o && null != s
        ? (0, l.jsx)(X.FD, {
              text: Z.intl.string(Z.t.ZYO5OK),
              fullWidth: !r,
              disabled: c,
              onClick: function (t) {
                  null != o &&
                      null != s &&
                      (t.stopPropagation(),
                      e?.({ action: "PRESS_STAGE_CHANNEL_LISTEN_BUTTON" }),
                      tU.CH(o, s),
                      (0, tb.iN)(s),
                      i?.());
              },
          })
        : null;
}
var tY = e(908289);
function tw(t) {
    let { activity: n, onAction: e } = t,
        { themeType: i } = (0, L.E)(),
        a = i === ts.d.MODAL_V2,
        r = (0, tY.A)(n);
    return (0, f.A)(n) && null != r
        ? (0, l.jsx)(X.FD, {
              text: Z.intl.string(Z.t.I6JG46),
              fullWidth: !a,
              onClick: (t) => (t.stopPropagation(), e?.({ action: "PRESS_WATCH_BUTTON" }), window.open(r)),
          })
        : null;
}
var tk = e(985629);
function tW(t) {
    let { user: n, activity: e, onAction: i, onClose: a, application: r, containerClassName: o } = t,
        { themeType: c } = (0, L.E)(),
        u = (0, U.bG)([Q.default], () => Q.default.getId() === n.id),
        d = (0, k.JC)(r),
        A = (0, tn.o)(e?.application_id ?? r?.id) || (0, M.A)(e, ty.jUm.SUPPORTS_JOIN_URL),
        { analyticsLocations: m } = (0, p.Ay)(g.A.USER_PROFILE_ACTIVITY_BUTTONS),
        _ = (0, w.A)(e?.application_id),
        { fetched: I, canStartAuthorization: E, hasAlreadyLinked: T, startAuthorization: N } = (0, tt.RD)(r),
        C = c === ts.d.MODAL_V2,
        h = c === ts.d.POPOUT,
        v = C ? to.g6 : to.Zu,
        S =
            _.length > 0
                ? (0, l.jsx)(K.A, {
                      distributorCTAConfigs: _,
                      applicationId: e?.application_id ?? "",
                      analyticsLocations: m,
                      buttonVariant: "secondary",
                      fullWidth: !C,
                      stopPropagation: !0,
                      onAction: i,
                      onClose: a,
                  })
                : null,
        j = (function () {
            if (u)
                return h && e?.type === s.$.PLAYING && null != r
                    ? (0, l.jsx)(q, { application: r, onAction: i, onClose: a })
                    : null;
            if (e?.buttons != null && e?.buttons.length >= 1)
                return null != S
                    ? (0, l.jsxs)("div", {
                          className: v,
                          children: [(0, l.jsx)(tu, { user: n, activity: e, onAction: i }), S],
                      })
                    : (0, l.jsx)(tu, { user: n, activity: e, onAction: i });
            if (!A && d && null != r && !C) {
                let t = (0, l.jsx)(tk.A, { application: r, onAction: i, onClose: a, analyticsLocations: m });
                return null != S ? (0, l.jsxs)("div", { className: v, children: [t, S] }) : t;
            }
            if ((0, x.A)(e) || ((0, D.Ay)(e) && A)) {
                let t = (0, l.jsx)(tN, { user: n, activity: e, onAction: i, onClose: a });
                return null != S ? (0, l.jsxs)("div", { className: v, children: [t, S] }) : t;
            }
            if (I && E && !T) {
                let t = (0, l.jsx)(th, { startAuthorization: N, onAction: i });
                return null != S ? (0, l.jsxs)("div", { className: v, children: [t, S] }) : t;
            }
            if (null != S) return S;
            if (!(0, G.A)(e)) {
                if ((0, Y.A)(e))
                    return (0, l.jsx)(tR, { platformType: ty.fg2.XBOX, icon: () => (0, l.jsx)(tl.A, {}), onAction: i });
                if ((0, V.A)(e))
                    return (0, l.jsx)(tR, {
                        platformType: ty.fg2.PLAYSTATION,
                        icon: () => (0, l.jsx)(te.A, {}),
                        onAction: i,
                    });
            }
            return (0, f.A)(e)
                ? (0, l.jsx)(tw, { activity: e, onAction: i })
                : (0, D.Ay)(e)
                  ? (0, l.jsx)(tN, { user: n, activity: e, onAction: i, onClose: a })
                  : (0, M.A)(e, ty.jUm.INSTANCE)
                    ? (0, l.jsx)(tS, { user: n, activity: e, onAction: i })
                    : (0, y.Cy)(e)
                      ? (0, l.jsx)(tV, { activity: e, onAction: i, onClose: a })
                      : null;
        })();
    return null == j ? null : (0, l.jsx)("div", { className: o, children: j });
}
var tz = e(282197),
    tB = e(624951),
    tH = e(584904),
    t$ = e(351638),
    tF = e(531648),
    tX = e(910607),
    tQ = e(753713),
    tJ = e(285909),
    tZ = e(409626),
    tq = e(692969),
    tK = e(534465),
    t0 = e(487887);
function t6(t) {
    let {
            user: n,
            currentUser: e,
            activity: i,
            application: a,
            voiceGuild: U,
            voiceChannel: M,
            className: G,
            onClose: D,
            appContext: V,
        } = t,
        Y = (0, C.GV)(),
        w = (0, C.GV)(),
        { analyticsLocations: k } = (0, p.Ay)(g.A.USER_PROFILE_LIVE_ACTIVITY_CARD),
        { themeType: W } = (0, L.E)(),
        z = (0, N.A)({ activity: i, user: n }),
        B = (0, S.A)({ display: "live", user: n, activity: i, entry: z, analyticsLocations: k }),
        H = (0, j.A)({ userId: n.id, onAction: B }),
        $ = (0, _.Ay)(M),
        F = (0, O.A)(i),
        X = null != F.text && "" !== F.text,
        { largeImage: Q, smallImage: q } = (0, I.XN)(i, a, "user_profile_activity_card"),
        K = (function (t) {
            let { location: n, user: e, currentUser: l, activity: i, application: a, entry: r, onClose: s } = t,
                o = (0, tq.A)({
                    location: n,
                    source: tZ.GameProfileSources.UserProfile,
                    trackEntryPointImpression: !0,
                    ...(0, tK.UE)({ user: e, activity: i, entry: r }),
                }),
                c = (0, tT.A)({ applicationId: a?.id, onClose: s }),
                u = (0, x.A)(i);
            return u && null != a
                ? c
                : !u && (0, m.A)(i)
                  ? o
                  : (0, A.A)(i) && e.id !== l.id
                    ? () => tc({ activity: i, user: e, index: 0 })
                    : void 0;
        })({
            location: "UserProfileActivityCard",
            user: n,
            currentUser: e,
            activity: i,
            application: a,
            entry: z,
            onClose: D,
        });
    function tt() {
        return (0, f.A)(i) && null != M
            ? (0, l.jsxs)("div", {
                  className: to.FH,
                  children: [
                      (0, l.jsx)(c.VoiceNormalIcon, { size: "xxs", color: u.A.colors.TEXT_DEFAULT, className: to.Ow }),
                      (0, l.jsx)(tF.Q, { variant: "heading-xs/semibold", text: $, id: Y }),
                  ],
              })
            : (0, m.A)(i) || (0, y.Cy)(i)
              ? (0, l.jsx)(tF.Q, { variant: "heading-xs/semibold", text: i.name, id: Y })
              : null != i.details
                ? (0, l.jsx)(E.O, {
                      href: i.details_url,
                      children: (0, l.jsx)(tF.Q, { variant: "heading-xs/semibold", text: i.details, id: Y }),
                  })
                : (0, l.jsx)(tF.Q, { variant: "heading-xs/semibold", text: i.name, id: Y });
    }
    function tn() {
        return i.type === s.$.HANG_STATUS
            ? null
            : (0, f.A)(i) && null != U
              ? (0, l.jsx)(tF.A, {
                    variant: "body-xs/normal",
                    text: Z.intl.formatToPlainString(Z.t["hq/Qze"], { guildName: U.name }),
                    onClick: () => {
                        ((0, v.u)(U.id), B({ action: "OPEN_VOICE_GUILD" }), D?.());
                    },
                })
              : (0, m.A)(i)
                ? (0, l.jsx)(E.O, {
                      href: i.details_url,
                      children: (0, l.jsx)(tF.A, { variant: "body-xs/normal", text: i.details }),
                  })
                : (0, y.Cy)(i)
                  ? (0, l.jsx)(tF.A, { variant: "body-xs/normal", text: i?.assets?.small_text })
                  : (0, l.jsx)(E.O, {
                        href: i.state_url,
                        children: (0, l.jsx)(tF.A, { variant: "body-xs/normal", text: i.state }),
                    });
    }
    function te() {
        if (i.type === s.$.WATCHING) return null;
        if ((0, m.A)(i))
            return i.party?.size == null && i.application_id === t0.I4
                ? (0, l.jsxs)("div", {
                      className: to.CI,
                      children: [
                          (0, l.jsx)(E.O, {
                              href: i.state_url,
                              children: (0, l.jsx)(tF.A, { variant: "body-xs/normal", text: i.state }),
                          }),
                          (0, l.jsx)(tF.A, {
                              variant: "body-xs/normal",
                              text: Z.intl.formatToPlainString(Z.t["u//9By"], {
                                  count: "0",
                                  max: a?.getMaxParticipants() ?? 0,
                              }),
                          }),
                      ],
                  })
                : (0, x.A)(i) && i.party?.size != null && i.party?.size.length >= 2
                  ? (0, l.jsxs)("div", {
                        className: to.CI,
                        children: [
                            (0, l.jsx)(E.O, {
                                href: i.state_url,
                                children: (0, l.jsx)(tF.A, { variant: "body-xs/normal", text: i.state }),
                            }),
                            (0, l.jsx)(tF.A, {
                                variant: "body-xs/normal",
                                text:
                                    0 === i.party.size[1]
                                        ? Z.intl.formatToPlainString(Z.t.IM4J4e, { count: i.party.size[0] })
                                        : Z.intl.formatToPlainString(Z.t["u//9By"], {
                                              count: i.party.size[0],
                                              max: i.party.size[1],
                                          }),
                            }),
                        ],
                    })
                  : null == i.party
                    ? (0, l.jsx)(E.O, {
                          href: i.state_url,
                          children: (0, l.jsx)(tF.A, { variant: "body-xs/normal", text: i.state }),
                      })
                    : null;
        if ((0, y.Cy)(i) && i.party?.size != null && i.party?.size.length >= 2) {
            let t = Z.intl.formatToPlainString(Z.t["JC/3xw"], {
                numSpeakers: i.party?.size[0],
                numListeners: i.party?.size[1] - i.party?.size[0],
            });
            return (0, l.jsx)(tF.A, { variant: "body-xs/normal", text: t });
        }
        return i.assets?.large_text != null
            ? (0, l.jsx)(E.O, {
                  href: i.assets?.large_url,
                  children: (0, l.jsx)(tF.A, { text: i.assets?.large_text, variant: "body-xs/normal" }),
              })
            : null;
    }
    function tl() {
        return (0, l.jsx)(tW, {
            containerClassName: to.o1,
            activity: i,
            user: n,
            onAction: B,
            onClose: D,
            application: a,
        });
    }
    return (0, l.jsx)(p.f5, {
        value: k,
        children: (0, l.jsxs)(tH.A, {
            ref: H,
            className: r()(to.Nr, G),
            onAction: B,
            onClose: D,
            "aria-labelledby": X ? `${w} ${Y}` : Y,
            children: [
                (0, l.jsx)(t$.A, {
                    textId: w,
                    ...F,
                    contextMenu: (0, l.jsx)(tJ.A, {
                        display: "live",
                        user: n,
                        activity: i,
                        entry: z,
                        onClose: D,
                        appContext: V,
                    }),
                }),
                (0, l.jsx)(h.A, {
                    applicationId: a?.id,
                    questContent: o.u.USER_PROFILE_ACTIVITY,
                    children: (t) => {
                        let e, a;
                        return (0, l.jsxs)("div", {
                            className: to.rf,
                            ref: t,
                            children: [
                                (0, l.jsxs)("div", {
                                    className: to.Qs,
                                    children: [
                                        !n.bot &&
                                            ((e = (0, A.A)(i) ? "crunchyroll" : "default"),
                                            (a = W === ts.d.MODAL_V2 ? T.w.SIZE_100 : T.w.SIZE_60),
                                            null == K
                                                ? (0, l.jsx)(T.d, {
                                                      image: Q,
                                                      smallImage: q,
                                                      size: a,
                                                      aspectRatio: e,
                                                      className: to.Sl,
                                                  })
                                                : (0, l.jsx)(T.d, {
                                                      image: Q,
                                                      smallImage: q,
                                                      size: a,
                                                      className: to.mM,
                                                      aspectRatio: e,
                                                      onClick: (t) => {
                                                          (B({ action: "PRESS_IMAGE" }), K(t));
                                                      },
                                                  })),
                                        (0, l.jsxs)("div", {
                                            className: to.zH,
                                            children: [
                                                null == K
                                                    ? (0, l.jsxs)("div", { children: [tt(), tn(), te()] })
                                                    : (0, l.jsxs)(d.D, {
                                                          className: to.sd,
                                                          onClick: (t) => {
                                                              (B({ action: "PRESS_TEXT" }), K(t));
                                                          },
                                                          children: [tt(), tn(), te()],
                                                      }),
                                                !n.bot && (0, l.jsx)(tz.A, { user: n, activity: i, className: to.jp }),
                                                (function () {
                                                    if (!(0, P.A)(i)) return null;
                                                    let { start: t, end: n } = i.timestamps;
                                                    return (0, l.jsx)(tQ.A, { start: t, end: n });
                                                })(),
                                                W === ts.d.MODAL_V2 && tl(),
                                            ],
                                        }),
                                    ],
                                }),
                                null == U || null == M
                                    ? null
                                    : (0, l.jsx)(tX.A, { user: n, guild: U, channel: M, onAction: B, onClose: D }),
                            ],
                        });
                    },
                }),
                W !== ts.d.MODAL_V2 &&
                    (0, l.jsxs)(l.Fragment, {
                        children: [
                            tl(),
                            (0, l.jsx)(b.A, {
                                className: to.AB,
                                userId: n.id,
                                activityApplication: a,
                                onClickViewMore: (t) => {
                                    (t.stopPropagation(),
                                        B({ action: "PRESS_APPLICATION_WIDGET_PREVIEW_VIEW_MORE" }),
                                        D?.(),
                                        (0, R.openUserProfileModal)({ userId: n.id, tabSection: J.RP.WIDGETS }));
                                },
                            }),
                        ],
                    }),
                (0, l.jsx)(tB.A, { applicationId: a?.id, onAction: B, onClose: D, activity: i }),
            ],
        }),
    });
}
