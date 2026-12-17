n.d(t, { V: () => ei, A: () => el });
var i,
    l = n(477900),
    a = n(582128),
    r = n(503698),
    o = n.n(r),
    s = n(570138),
    c = n(379834),
    d = n(738678),
    u = n(855986),
    m = n(646270),
    p = n(27989),
    g = n(610509),
    A = n(22363),
    I = n(802516),
    h = n(31300),
    f = n(834730),
    y = n(687966),
    x = n(825860),
    v = n(308368),
    E = n(273626),
    C = n(729937),
    T = n(572211),
    N = n(354287),
    S = n(693879),
    j = n(583846),
    b = n(366430),
    _ = n(205184),
    R = n(928550),
    k = n(689168),
    O = n(403362),
    L = n(456060),
    P = n(723702),
    M = n(628289),
    U = n(206589),
    D = n(125017);
n(938796);
var G = n(665260),
    B = n(574381),
    V = n(134861),
    w = n(528767),
    J = n(182892),
    Y = n(652215),
    z = n(55730),
    H = n(287613),
    W = n(659051),
    F = n(702631),
    q = n(146587),
    $ = n(946255);
n(321073);
var X =
    (((i = {}).DESKTOP = "desktop"),
    (i.MOBILE = "mobile"),
    (i.ANDROID = "android"),
    (i.IOS = "ios"),
    (i.PLAYSTATION = "playstation"),
    (i.XBOX = "xbox"),
    (i.VR = "vr"),
    i);
(s.y.DESKTOP,
    s.y.ANDROID,
    s.y.IOS,
    s.y.XBOX,
    s.y.PLAYSTATION_4,
    s.y.PLAYSTATION_5,
    s.y.SAMSUNG,
    s.y.EMBEDDED,
    s.y.META_QUEST);
let Z = [];
function K(e) {
    let { width: t, height: n, color: i } = e;
    return (0, l.jsxs)("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: t,
        height: n,
        viewBox: "0 0 15 9",
        fill: "none",
        children: [
            (0, l.jsx)("path", {
                fill: i,
                d: "M14.41 7.85a6.97 6.97 0 0 0-1.983-3.898 7.003 7.003 0 0 0-1.234-.98l.008-.013.421-.727.412-.71.295-.51a.64.64 0 0 0-1.105-.643l-.296.51-.411.71-.422.728-.046.08-.063-.025a6.969 6.969 0 0 0-2.562-.457 6.972 6.972 0 0 0-2.47.477l-.042-.075-.421-.727-.412-.71-.296-.51a.638.638 0 1 0-1.105.642l.295.51.412.71.421.728.003.006a7.027 7.027 0 0 0-2.52 2.718 6.972 6.972 0 0 0-.748 2.473h13.908a7.015 7.015 0 0 0-.04-.307Z",
            }),
            (0, l.jsx)("path", {
                fill: "#202124",
                d: "M11.113 6.232c.278-.185.319-.614.09-.958-.228-.344-.639-.472-.917-.286-.278.185-.319.614-.09.957.228.344.639.472.917.287Zm-6.306-.286c.228-.343.188-.772-.09-.957-.279-.186-.69-.057-.918.286-.228.344-.188.773.09.958.279.185.69.057.918-.287Z",
            }),
        ],
    });
}
var Q = n(878831),
    ee = n(768349),
    et = n(657167);
function en(e) {
    let { presenceActivity: t, remoteJoinPlatform: n, isGameLaunchable: i } = e,
        r = (function (e) {
            let { platforms: t, currentPlatform: n, isGameLaunchable: i } = e;
            return a.useMemo(
                () =>
                    (function (e) {
                        let { platforms: t, currentPlatform: n, isGameLaunchable: i } = e,
                            l = new Set(t),
                            a = [];
                        return null == t || 0 === t.length || (null != n && l.has(n) && i)
                            ? Z
                            : (l.has(s.y.ANDROID) && l.has(s.y.IOS)
                                  ? a.push("mobile")
                                  : l.has(s.y.ANDROID)
                                    ? a.push("android")
                                    : l.has(s.y.IOS) && a.push("ios"),
                              (l.has(s.y.PLAYSTATION_4) || l.has(s.y.PLAYSTATION_5)) && a.push("playstation"),
                              l.has(s.y.XBOX) && a.push("xbox"),
                              l.has(s.y.DESKTOP) && a.push("desktop"),
                              l.has(s.y.META_QUEST) && a.push("vr"),
                              a);
                    })({ platforms: t, currentPlatform: n, isGameLaunchable: i }),
                [n, t, i],
            );
        })({ platforms: t?.supported_platforms, currentPlatform: s.y.DESKTOP, isGameLaunchable: i }),
        o = a.useMemo(
            () =>
                r
                    .map((e) => {
                        switch (e) {
                            case X.MOBILE:
                                return (0, l.jsx)(m.MobilePhoneIcon, { size: "xxs", color: "currentColor" }, e);
                            case X.ANDROID:
                                return (0, l.jsx)(K, { width: p.E.xxs, height: p.E.xxs, color: "currentColor" }, e);
                            case X.IOS:
                                return (0, l.jsx)(g.AppleNeutralIcon, { size: "xxs", color: "currentColor" }, e);
                            case X.PLAYSTATION:
                                return (0, l.jsx)(A.PlaystationNeutralIcon, { size: "xxs", color: "currentColor" }, e);
                            case X.XBOX:
                                return (0, l.jsx)(I.XboxNeutralIcon, { size: "xxs", color: "currentColor" }, e);
                            case X.VR:
                                return (0, l.jsx)(d.VrHeadsetIcon, { size: "xxs", color: "currentColor" }, e);
                            case X.DESKTOP:
                                return (0, l.jsx)(h.ScreenIcon, { size: "xxs", color: "currentColor" }, e);
                            default:
                                return null;
                        }
                    })
                    .filter(O.Vq),
            [r],
        );
    if (!(null != n || o.length > 0)) return null;
    let c =
        null != n
            ? (function (e) {
                  switch (e) {
                      case s.y.DESKTOP:
                          return q.intl.string(q.t.aqN8U9);
                      case s.y.IOS:
                          return q.intl.string(q.t.CyQ5ia);
                      case s.y.ANDROID:
                          return q.intl.string(q.t.fMs6uW);
                      case s.y.XBOX:
                          return q.intl.string(q.t.o0hjdt);
                      case s.y.PLAYSTATION_4:
                      case s.y.PLAYSTATION_5:
                          return q.intl.string(q.t["R/1GpG"]);
                      default:
                          return;
                  }
              })(n)
            : q.intl.string(q.t["4dGUP0"]);
    return (0, l.jsxs)("div", {
        className: et.qr,
        children: [
            (0, l.jsx)("div", {
                className: et.E6,
                children: o.map((e, t) => (0, l.jsx)("div", { className: et.F2, children: e }, t)),
            }),
            (0, l.jsx)(f.E, { variant: "body-sm/medium", color: "currentColor", className: et.kB, children: c }),
        ],
    });
}
function ei(e) {
    let { activity: t, className: n } = e,
        i = t?.timestamps?.start ?? t?.created_at;
    return null == i
        ? null
        : (0, l.jsxs)("div", {
              className: o()(et.Ym, n),
              children: [
                  (0, l.jsx)(y.GameControllerIcon, { size: "xxs", color: "currentColor" }),
                  (0, l.jsx)(S.z, {
                      entry: { start: i, end: t?.timestamps?.end },
                      textColor: "currentColor",
                      textTabularNumbers: !1,
                  }),
              ],
          });
}
function el(e) {
    let {
            message: t,
            application: n,
            applicationName: i,
            channel: r,
            header: o,
            currentUserId: d,
            isEmbeddedApplication: m,
            tryWithGdnAction: p,
            staticBannerSrc: g,
            onClickContent: A,
            iconSrc: I,
            onView: h,
            presenceActivity: y,
            currentUserPresenceActivity: S,
            hideParty: O,
            hideBanner: X = !1,
            partyStatusElement: Z,
            analyticsLocations: K,
            canPromptAuth: el,
            startAuthorization: ea,
        } = e,
        er = (0, M.v)(t),
        eo = (0, _.s)(n.id),
        es = a.useMemo(
            () =>
                eo.some((e) => (0, j.CZ)(e) === c.m.GLOBAL)
                    ? (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)(x.FireIcon, { size: "xxs", color: "currentColor" }),
                              q.intl.string(q.t.TsWCdW),
                          ],
                      })
                    : null,
            [eo],
        ),
        ec = a.useMemo(
            () =>
                (0, l.jsxs)(f.E, {
                    variant: "body-xs/normal",
                    className: et.dS,
                    color: "none",
                    lineClamp: 2,
                    children: [er ? (0, L.YC)(t, i, r, d, !1) : (0, l.jsx)(ei, { activity: y }), er ? null : es],
                }),
            [er, t, i, r, d, y, es],
        ),
        ed = a.useMemo(() => {
            let e = y?.details;
            return null == e || "" === e
                ? null
                : (0, l.jsx)(f.E, { variant: "body-xs/normal", color: "none", lineClamp: 1, children: e });
        }, [y?.details]),
        eu = a.useMemo(
            () => (0, l.jsxs)("div", { className: et.pq, children: [ed, ec, O || er ? null : Z] }),
            [ec, O, er, Z, ed],
        ),
        em = !!(0, R.au)(n.id),
        ep = (0, b.VS)(n),
        { canJoin: eg, remoteJoinPlatform: eA } = (function (e) {
            let {
                presenceActivity: t,
                currentUserPresenceActivity: n,
                currentUserId: i,
                message: l,
                application: a,
                isEmbeddedApplication: r,
                isFrameApplication: o,
                isGameLaunchable: c,
            } = e;
            if (l.author.id === i || !(0, W.A)(t, l, a.id)) return { canJoin: !1, remoteJoinPlatform: null };
            let d = (0, D._)(t);
            if (!(0, H.A)(d) || (0, F.U)(d) || (0, U.w)(n, t) || (0, M.v)(l))
                return { canJoin: !1, remoteJoinPlatform: null };
            if (r && o) return { canJoin: !0, remoteJoinPlatform: null };
            if (l.activity?.type === Y.xL.JOIN && null != t) {
                let e = (function (e) {
                    if (null == e) return null;
                    let t = e.application_id;
                    if (null == t || !(0, G.Lt)(e.flags ?? 0, Y.jUm.SUPPORTS_REMOTE_ACTIVITY_ACTION_JOIN)) return null;
                    let n = w.A.getRemoteApplicationActivity(t);
                    return null == n ||
                        (0, J.e)(n) ||
                        (null != n.application_id &&
                            (V.A.isConnected(n.application_id) ||
                                (function (e) {
                                    let { platform: t } = e;
                                    return (0, B.m0)() ? t === s.y.ANDROID : !!(0, B.un)() && t === s.y.IOS;
                                })(n)))
                        ? null
                        : (0, G.Lt)(n.flags ?? 0, Y.jUm.SUPPORTS_REMOTE_ACTIVITY_ACTION_JOIN)
                          ? (n.platform ?? null)
                          : null;
                })(t);
                if (null != e) return { canJoin: !0, remoteJoinPlatform: e };
                if ((0, z.A)(t, Y.jUm.SUPPORTS_JOIN_URL)) return { canJoin: !0, remoteJoinPlatform: null };
            }
            return (0, P.Ls)() && c
                ? { canJoin: !0, remoteJoinPlatform: null }
                : { canJoin: !1, remoteJoinPlatform: null };
        })({
            presenceActivity: y,
            currentUserPresenceActivity: S,
            currentUserId: d,
            message: t,
            application: n,
            isEmbeddedApplication: m,
            isFrameApplication: ep,
            isGameLaunchable: em,
        }),
        eI = !(
            null == y ||
            !(0, W.A)(y, t, n.id) ||
            !(0, z.A)(y, Y.jUm.SYNC) ||
            !P.isPlatformEmbedded ||
            (0, U.w)(S, y)
        ),
        eh = (function (e, t, n, i) {
            if (
                t.author.id === i ||
                !(0, W.A)(e, t, n.id) ||
                t.activity?.type !== Y.xL.JOIN_REQUEST ||
                !(0, z.A)(e, Y.jUm.JOIN)
            )
                return !1;
            let l = (0, D._)(e);
            return !(!(0, H.A)(l) || (0, F.U)(l));
        })(y, t, n, d),
        ef = (0, U.w)(S, y),
        ey = null != y && (0, z.A)(y, Y.jUm.SUPPORTS_REMOTE_ACTIVITY_ACTION_JOIN),
        ex = (0, u.bG)(
            [k.A],
            () => null != y && null != y.application_id && k.A.getState(y.application_id, Y.xL.JOIN) === Y.eAD.LOADING,
        ),
        ev = a.useMemo(() => {
            let e = null;
            return (
                eg
                    ? (e = {
                          label: q.intl.string(q.t.VJlc0S),
                          trackingArea: N.kY.JOIN,
                          submitting: ex,
                          onClick: () => {
                              (E.A.join({
                                  userId: t.author.id,
                                  sessionId: y.session_id,
                                  applicationId: y.application_id,
                                  channelId: r.id,
                                  messageId: t.id,
                                  source: Y.ThZ.MESSAGE_EMBED,
                                  analyticsLocations: K,
                                  embedded: (0, z.A)(y, Y.jUm.EMBEDDED),
                                  remotePartyId: null != eA ? y.party?.id : void 0,
                              }),
                                  (0, $.A)({
                                      type: Y.UqL.JOIN,
                                      source: Y.ThZ.MESSAGE_EMBED,
                                      userId: t.author.id,
                                      guildId: r.guild_id,
                                      channelId: r.id,
                                      applicationId: y.application_id,
                                      partyId: y.party?.id,
                                      messageId: t.id,
                                      analyticsLocations: K,
                                      remoteJoinPlatform: eA,
                                  }));
                          },
                      })
                    : ey && el
                      ? (e = {
                            label: q.intl.string(q.t.lw71Nf),
                            trackingArea: N.kY.CONNECT_ACCOUNT,
                            onClick: () => {
                                ea({ analyticsLocations: K });
                            },
                        })
                      : eI
                        ? (e = {
                              label: q.intl.string(q.t.VJlc0S),
                              trackingArea: N.kY.SYNC,
                              onClick: () => {
                                  null != y && C.OH(y, t.author.id);
                              },
                          })
                        : eh
                          ? (e = {
                                label: q.intl.string(q.t["hC/Zey"]),
                                trackingArea: N.kY.INVITE,
                                onClick: () => {
                                    null != y &&
                                        v.A.sendActivityInvite({
                                            type: Y.xL.JOIN,
                                            channelId: r.id,
                                            activity: y,
                                            location: Y.ThZ.MESSAGE_EMBED,
                                        });
                                },
                                disabled: t.author.id === d,
                                disabledReason: t.author.id === d ? q.intl.string(q.t.IBl8ID) : void 0,
                            })
                          : ef
                            ? (e = {
                                  label: q.intl.string(q.t.KC26NR),
                                  trackingArea: N.kY.PLAY,
                                  onClick: () => {},
                                  disabled: !0,
                              })
                            : null != p && (e = p),
                null != e ? [e] : []
            );
        }, [eg, eI, eh, ef, p, t.author.id, t.id, y, r.id, r.guild_id, K, eA, d, ex, ea, el, ey]),
        eE = ev.some((e) => e.trackingArea === N.kY.CLOUD_PLAY);
    (0, Q.A)(eE, K);
    let eC = a.useMemo(
        () => (ef ? null : (0, l.jsx)(en, { presenceActivity: y, remoteJoinPlatform: eA, isGameLaunchable: em })),
        [ef, y, eA, em],
    );
    return (0, l.jsx)(T.h, {
        header: o,
        title: i,
        staticBannerSrc: g,
        hideBanner: X,
        onClickBanner: A,
        bannerAspectRatio: T.u.ACTIVITY,
        iconSrc: I ?? void 0,
        info: eu,
        actions: ev,
        primaryActionFirst: !0,
        onClickContent: A,
        trackingConfig: {
            id: n.id,
            linkType: ee.J.RICH_PRESENCE_INVITE,
            onView: h,
            referrerId: t.author.id,
            guildId: r.guild_id,
            channelId: t.channel_id,
            messageId: t.id,
            appEmbedState: ee.f.ACTIVE,
        },
        footer: eC,
    });
}
