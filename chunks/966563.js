var i = n(991690),
    r = n(73153),
    a = n(308368),
    s = n(308528),
    l = n(729937),
    o = n(181658),
    d = n(872142),
    u = n(90804),
    c = n(85982),
    _ = n(587895),
    E = n(106370),
    f = n(843002),
    A = n(734057),
    h = n(977997),
    I = n(292702),
    p = n(173912),
    m = n(617297),
    g = n(366430),
    T = n(165610),
    S = n(652215),
    N = n(917550),
    C = n(146587);
n.d(
    t,
    {},
    {
        A: async function (e) {
            let {
                    application: t,
                    userId: n,
                    activity: O,
                    sessionId: R,
                    channelId: y,
                    messageId: L,
                    intent: b = N.W.PLAY,
                } = e,
                D = t.id;
            null != R && r.h.dispatch({ type: "ACTIVITY_JOIN_LOADING", applicationId: D });
            let v = O ?? (null != R ? { application_id: D, session_id: R } : null),
                P =
                    null != v
                        ? await (async function (e, t) {
                              try {
                                  let n = await (0, l.yb)(e, t);
                                  return "string" == typeof n?.channel_id ? n.channel_id : void 0;
                              } catch {
                                  return;
                              }
                          })(v, n)
                        : void 0,
                M = (0, g.It)(_.A.getApplication(D)),
                U = !M.has(i.U.MAIN) && M.has(i.U.APP_CHANNEL),
                w = null != P ? await (0, m.A)(D, { preferredChannelId: P, fallback: U }) : null,
                G =
                    null == w
                        ? await (async function (e, t, n) {
                              let i = h.A.getVoiceStateForSession(t, n) ?? h.A.getVoiceStateForUser(t),
                                  r = i?.channelId;
                              if (null == r) return null;
                              let a = A.A.getChannel(r) ?? (await s.default.openChannel(r));
                              return a?.type === S.rbe.GUILD_VOICE && a.application_id === e ? a.id : null;
                          })(D, n, v?.session_id ?? R)
                        : null;
            function x() {
                return (r.h.dispatch({ type: "ACTIVITY_JOIN_FAILED", applicationId: D }), !1);
            }
            if (null == w && null == G && !M.has(i.U.MAIN)) {
                if (!U) return ((0, c.A)(C.intl.string(C.t["7XR9+7"])), x());
                null == P && (w = await (0, m.A)(D));
            }
            if (null != G) {
                if (!(await (0, u.A)({ channelId: G }))) return x();
                (0, E.A)(G);
            }
            let k = null;
            if (null != R)
                try {
                    ({ secret: k } = await a.A.getJoinSecret(n, R, D, null != L ? y : (G ?? w?.channelId ?? y), L));
                } catch (t) {
                    let e = await (0, d.f)(new o.A(t), D);
                    return (
                        (0, c.A)(e.errorCode === S.t02.UNKNOWN_SESSION ? C.intl.string(C.t["7XR9+7"]) : e.message), x()
                    );
                }
            let { frameId: F, launched: B } =
                null != G
                    ? { frameId: (0, T.VA)(D, (0, f.e)(G)), launched: Promise.resolve() }
                    : (0, p.A)({
                          applicationId: D,
                          channel: w,
                          invite: null != y && null != L ? { channelId: y, messageId: L } : void 0,
                      });
            if (null == k) return !0;
            r.h.dispatch({ type: "ACTIVITY_JOIN_NAVIGATION_COMPLETE", applicationId: D });
            try {
                (await B, await I.A.waitFrameSubscribed(F, S.ZE4.ACTIVITY_JOIN));
            } catch {
                return x();
            }
            return (
                r.h.dispatch({
                    type: "ACTIVITY_JOIN",
                    applicationId: D,
                    parentApplicationId: null,
                    frameId: F,
                    secret: k,
                    intent: b,
                    embedded: !0,
                }),
                !0
            );
        },
    },
);
