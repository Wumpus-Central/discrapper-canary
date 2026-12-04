var i = n(620632),
    r = n(451988),
    a = n(73153),
    s = n(733110),
    l = n(652215);
let o = new r.OC(d, {
    predicate: (e) => s.A.getFetchStateForApplication(e) !== s.FetchState.FETCHING,
    onQueued: (e) =>
        a.h.dispatch({ type: "USER_AUTHORIZED_APPS_REQUEST", request: { type: "partial", applicationIds: e } }),
    onCancelled: (e) => a.h.dispatch({ type: "USER_AUTHORIZED_APPS_REQUEST_CANCELLED", applicationIds: e }),
});
async function d(e) {
    let t;
    try {
        t = await i.Bo.get({
            url: l.Rsh.OAUTH2_TOKENS,
            oldFormErrors: !0,
            rejectWithError: !0,
            query: { application_ids: e },
        });
    } catch {
        return a.h.dispatch({
            type: "USER_AUTHORIZED_APPS_REQUEST_FAILED",
            request: null == e ? { type: "full" } : { type: "partial", applicationIds: e },
        });
    }
    return a.h.dispatch({
        type: "USER_AUTHORIZED_APPS_UPDATE",
        isFullFetch: null == e,
        tokens: (function (e, t) {
            let n = Object.fromEntries(t?.map((e) => [e, null]) ?? []);
            for (let t of e) n[t.application.id] = t;
            return n;
        })(t.body, e),
    });
}
n.d(
    t,
    {},
    {
        A: {
            fetch(e) {
                if (s.A.getFetchState() !== s.FetchState.FETCHING)
                    if (null != e)
                        o.queue(e).catch((e) => {
                            if (!(e instanceof r.bY)) throw e;
                        });
                    else
                        (o.reset(),
                            a.h.dispatch({ type: "USER_AUTHORIZED_APPS_REQUEST", request: { type: "full" } }),
                            d());
            },
            delete(e) {
                let t = s.A.getNewestTokens().find((t) => {
                    let { id: n } = t;
                    return n === e;
                });
                return i.Bo.del({ url: l.Rsh.OAUTH2_TOKEN(e), oldFormErrors: !0, rejectWithError: !0 }).then(() => {
                    null != t && a.h.dispatch({ type: "OAUTH2_TOKEN_DELETE", id: e, applicationId: t.application.id });
                });
            },
        },
    },
);
