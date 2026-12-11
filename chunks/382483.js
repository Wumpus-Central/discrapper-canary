var i = n(158390),
    r = n(51906),
    a = n(620632),
    s = n(73153),
    l = n(927813),
    o = n(856383),
    d = n(385113),
    c = n(652215);
let u = new r.Zy(),
    _ = new i.A(l.A.Millis.SECOND, l.A.Millis.MINUTE, !0);
async function E() {
    s.h.dispatch({ type: "APPLICATION_WIDGET_CONFIG_FEATURED_FETCH_START" });
    try {
        let e = await a.Bo.get({ url: c.Rsh.WIDGET_CONFIGS_FEATURED, rejectWithError: !0 });
        (s.h.dispatch({
            type: "APPLICATION_WIDGET_CONFIG_FEATURED_FETCH_SUCCESS",
            applications: e.body.applications,
            configs: e.body.configs,
        }),
            _.succeed());
    } catch (e) {
        throw (
            s.h.dispatch({ type: "APPLICATION_WIDGET_CONFIG_FEATURED_FETCH_FAILURE" }),
            _.pending ||
                _.fail(() => {
                    u.one(void 0, E).catch(() => {});
                }),
            o.A.captureException(e),
            e
        );
    }
}
async function A() {
    s.h.dispatch({ type: "APPLICATION_WIDGET_CONFIG_DEVELOPER_FETCH_START" });
    try {
        let e = await a.Bo.get({ url: c.Rsh.WIDGET_CONFIGS_DEVELOPER, rejectWithError: !0 });
        s.h.dispatch({
            type: "APPLICATION_WIDGET_CONFIG_DEVELOPER_FETCH_SUCCESS",
            applications: e.body.applications,
            configs: e.body.configs,
        });
    } catch (e) {
        throw (s.h.dispatch({ type: "APPLICATION_WIDGET_CONFIG_DEVELOPER_FETCH_FAILURE" }), o.A.captureException(e), e);
    }
}
s.h.subscribe("LOGOUT", () => _.succeed());
let f = new r.Zy(),
    h = new r.Zy();
n.d(
    t,
    {},
    {
        Wq: function () {
            let { force: e = !1 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (e) _.succeed();
            else if (d.A.getFeaturedFetchState() === d.e.SUCCESS || _.pending) return Promise.resolve();
            return u.one(void 0, E, { force: e });
        },
        i$: function () {
            let { force: e = !1 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return e || d.A.getDeveloperFetchState() !== d.e.SUCCESS
                ? f.one(void 0, A, { force: e })
                : Promise.resolve();
        },
        un: function (e) {
            let { force: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                n = d.A.getFetchState(e);
            return t || n !== d.e.SUCCESS
                ? h.one(
                      e,
                      () =>
                          (async function (e) {
                              s.h.dispatch({ type: "APPLICATION_WIDGET_CONFIG_FETCH_START", applicationId: e });
                              try {
                                  let t = (
                                      await a.Bo.get({ url: c.Rsh.APPLICATION_WIDGET_CONFIGS(e), rejectWithError: !0 })
                                  ).body;
                                  s.h.dispatch({
                                      type: "APPLICATION_WIDGET_CONFIG_FETCH_SUCCESS",
                                      applicationId: e,
                                      applications: (function (e) {
                                          let t = new Map();
                                          for (let n of e)
                                              null != n.application && t.set(n.application.id, n.application);
                                          return Array.from(t.values());
                                      })(t),
                                      configs: t,
                                  });
                              } catch (t) {
                                  throw (
                                      s.h.dispatch({
                                          type: "APPLICATION_WIDGET_CONFIG_FETCH_FAILURE",
                                          applicationId: e,
                                      }),
                                      o.A.captureException(t),
                                      t
                                  );
                              }
                          })(e),
                      { force: t },
                  )
                : Promise.resolve();
        },
    },
);
