n(142703);
var i = n(232922),
    r = n(620632),
    a = n(451988),
    s = n(73153),
    l = n(927813),
    o = n(292702),
    d = n(723702),
    u = n(210528),
    c = n(272984),
    _ = n(652215);
function E(e, t, n, i) {
    let r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
    return e((i = { ...i, headers: { authorization: `Bearer ${n}` } }))
        .then((e) => (202 === e.status ? Promise.reject(e) : e))
        .catch((n) => {
            let s = !0 !== i.onlyRetryOnAuthorizationErrors && 202 === n.status;
            return (401 === n.status || s) && r > 0
                ? (202 === n.status ? (0, a.BK)(5e3) : Promise.resolve())
                      .then(() => A(t))
                      .then((n) => {
                          let {
                              body: { access_token: a },
                          } = n;
                          return E(e, t, a, i, r - 1);
                      })
                      .then((e) => new Promise((t) => setImmediate(() => t(e))))
                : Promise.reject(n);
        });
}
let f = { get: E.bind(null, r.Bo.get), put: E.bind(null, r.Bo.put) };
async function A(e) {
    let t = await (0, i.A)(
            async () => {
                try {
                    return await r.Bo.get({
                        url: _.Rsh.CONNECTION_ACCESS_TOKEN(_.fg2.SPOTIFY, e),
                        oldFormErrors: !0,
                        rejectWithError: !1,
                    });
                } catch (t) {
                    throw (
                        t.body?.code === _.t02.CONNECTION_REVOKED &&
                            s.h.dispatch({ type: "SPOTIFY_ACCOUNT_ACCESS_TOKEN_REVOKE", accountId: e }),
                        t
                    );
                }
            },
            {
                maxAttempts: 1 / 0,
                isRetryable: (e) => e.body?.code !== _.t02.CONNECTION_REVOKED && 429 === e.status,
                delayMs: () => 0,
                retryAfterMs: (e) => {
                    let t;
                    return isNaN((t = Number(e.headers["retry-after"]) * l.A.Millis.SECOND)) || 0 === t ? 5e3 : t;
                },
            },
        ),
        { access_token: n } = t.body;
    return (s.h.dispatch({ type: "SPOTIFY_ACCOUNT_ACCESS_TOKEN", accountId: e, accessToken: n }), t);
}
n.d(
    t,
    {},
    {
        E$: function (e, t) {
            return f
                .get(e, t, { url: c.RQ.PROFILE })
                .then(
                    (t) => (
                        s.h.dispatch({
                            type: "SPOTIFY_PROFILE_UPDATE",
                            accountId: e,
                            isPremium: "premium" === t.body.product,
                        }),
                        t
                    ),
                );
        },
        VR: function (e, t) {
            s.h.dispatch({ type: "SPOTIFY_SET_ACTIVE_DEVICE", accountId: e, deviceId: t });
        },
        ZH: function (e, t, n, i) {
            let r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {},
                a = c.RQ.PLAYER_OPEN(i, n, !1),
                { deviceId: l, position: o, contextUri: d, repeat: u } = r;
            return f
                .put(e, t, {
                    url: c.RQ.PLAYER_PLAY,
                    query: { device_id: l },
                    body: {
                        context_uri: null != d ? d : void 0,
                        uris: null == d ? [a] : void 0,
                        offset: null != d ? { uri: a } : void 0,
                        position_ms: null != o ? o : 0,
                    },
                })
                .then((n) =>
                    null == u
                        ? n
                        : f.put(e, t, {
                              url: c.RQ.PLAYER_REPEAT,
                              query: { device_id: l, state: u ? "context" : "off" },
                          }),
                )
                .then((e) => (s.h.dispatch({ type: "SPOTIFY_PLAYER_PLAY", id: n, position: null != o ? o : 0 }), e));
        },
        f0: function () {
            !u.A.isProtocolRegistered() &&
                (0, d.xl)() &&
                o.A.isProtocolRegistered(c.gY).then((e) => {
                    s.h.dispatch({ type: "SPOTIFY_SET_PROTOCOL_REGISTERED", isRegistered: e });
                });
        },
        iD: A,
        oG: function (e, t) {
            return f
                .get(e, t, { url: c.RQ.PLAYER_DEVICES })
                .then(
                    (t) => (
                        t.body && s.h.dispatch({ type: "SPOTIFY_SET_DEVICES", accountId: e, devices: t.body.devices }),
                        t
                    ),
                );
        },
        tB: f,
        tO: function (e, t, n) {
            let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2;
            return (0, i.A)(() => f.put(e, t, { url: c.RQ.NOTIFICATIONS_PLAYER, query: { connection_id: n } }), {
                maxAttempts: Math.max(r, 0) + 1,
                delayMs: () => 5e3,
            });
        },
        v7: function (e, t) {
            return f
                .put(e, t, { url: c.RQ.PLAYER_PAUSE })
                .then((e) => (s.h.dispatch({ type: "SPOTIFY_PLAYER_PAUSE" }), e));
        },
    },
);
