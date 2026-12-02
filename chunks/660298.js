(i.d(e, { RD: () => E }), i(321073));
var n = i(582128),
    o = i(868714),
    l = i(855986),
    a = i(975807),
    r = i(149468),
    c = i(223769),
    s = i(889558),
    u = i(878118),
    p = i(281020),
    d = i(975460),
    _ = i(704824);
let A = Symbol();
var h = i(942370),
    b = i(652215);
let T = "AUTHORIZE_REQUEST",
    C = [h._M.RPC, h._M.WEB];
function E(t) {
    let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        { debug: i = !1 } = e,
        E = (0, d.g)(t),
        w = (0, l.bG)([u.A], () => u.A.getGloballyDisabledAuthorizationFlows()),
        y = n.useMemo(
            () => ({
                ...e,
                allowedFlows:
                    null != e.allowedFlows ? e.allowedFlows.filter((t) => !w.has(t)) : C.filter((t) => !w.has(t)),
            }),
            [e, w],
        ),
        R = (function (t, e) {
            var i, l, u;
            let d,
                _,
                E,
                w,
                y =
                    ((i = n.useMemo(() => (null != t ? [t] : []), [t])),
                    (d = (0, o.A)(e?.allowedFlows ?? C)),
                    (l = S),
                    (u = n.useCallback(
                        () =>
                            i.map((t) => ({
                                application: t,
                                isSubscribedToAuthorizeRequest: c.A.isSubscribed(t.id, T),
                            })),
                        [i],
                    )),
                    (_ = n.useRef(A)),
                    (E = n.useRef(u)),
                    (w = n.useSyncExternalStore(
                        n.useCallback(
                            (t) =>
                                l(() => {
                                    ((_.current = A), t());
                                }),
                            [l],
                        ),
                        n.useCallback(
                            () => (
                                E.current !== u && ((E.current = u), (_.current = A)),
                                _.current === A && (_.current = u()),
                                _.current
                            ),
                            [u],
                        ),
                    )),
                    n.useMemo(
                        () =>
                            w.map((t) => {
                                let e = [];
                                if (
                                    (d.includes(h._M.RPC) &&
                                        t.isSubscribedToAuthorizeRequest &&
                                        e.push({
                                            type: h._M.RPC,
                                            initiate(e) {
                                                (c.A.dispatchToSubscriptions(
                                                    T,
                                                    (e) => e.socket.application.id === t.application.id,
                                                    {},
                                                ),
                                                    e.onConfirm?.(),
                                                    r.Ay.trackWithMetadata(
                                                        b.HAw.ON_PLATFORM_ACCOUNT_LINK_FLOW_STARTED,
                                                        {
                                                            location_stack: e.analyticsLocations,
                                                            application_id: t.application.id,
                                                            flow_type: h._M.RPC,
                                                        },
                                                    ),
                                                    (0, p.gk)(t.application.id, {
                                                        onSuccess: e.onSuccess,
                                                        onError: e.onError,
                                                    }));
                                            },
                                        }),
                                    d.includes(h._M.WEB) && null != t.application.connectionEntrypointUrl)
                                ) {
                                    let i = t.application.connectionEntrypointUrl;
                                    e.push({
                                        type: h._M.WEB,
                                        initiate(e) {
                                            ((0, s.h)({
                                                href: i,
                                                onConfirm: () => {
                                                    ((0, a.A)(i),
                                                        e?.onConfirm?.(),
                                                        (0, p.gk)(t.application.id, {
                                                            onSuccess: e.onSuccess,
                                                            onError: e.onError,
                                                        }));
                                                },
                                            }),
                                                r.Ay.trackWithMetadata(b.HAw.ON_PLATFORM_ACCOUNT_LINK_FLOW_STARTED, {
                                                    location_stack: e.analyticsLocations,
                                                    application_id: t.application.id,
                                                    flow_type: h._M.WEB,
                                                }));
                                        },
                                    });
                                }
                                return { context: t, availableFlows: e, preferredFlow: e.length > 0 ? e[0] : null };
                            }),
                        [w, d],
                    ));
            return y.length > 0 ? y[0] : null;
        })(E, y),
        f = R?.preferredFlow,
        k = null != f,
        { token: F, fetched: L } = (0, _.U)(E?.parentId ?? E?.id, { disableFetch: y.disableFetch });
    return {
        fetched: L,
        hasAlreadyLinked: L && null != F,
        canStartAuthorization: k,
        startAuthorization: n.useCallback((t) => (null == f ? null : (f.initiate(t), f.type)), [f]),
        connectionApp: E,
        chosenFlow: f?.type ?? null,
        token: F,
        debug: i
            ? {
                  isSubscribedToAuthorizeRequest: R?.context?.isSubscribedToAuthorizeRequest ?? !1,
                  oauth2Token: F,
                  hasConnectionEntrypointUrl: E?.connectionEntrypointUrl != null,
                  validFlows: R?.availableFlows?.map((t) => t.type) ?? [],
              }
            : void 0,
    };
}
function S(t) {
    return c.A.listenIsSubscribed(t);
}
