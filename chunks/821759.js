var r = n(73153),
    l = n(975189),
    i = n(782068);
n.d(
    t,
    {},
    {
        C$: function (e, t) {
            let n,
                s = i.A.getDownstreamUpdates(e)?.enabled;
            return ((n = (0, l.b4)(e, "downstream updates", (e) => e.sendDownstreamUpdates(t))) &&
                r.h.dispatch({ type: "CONJURE_DOWNSTREAM_UPDATES_REQUEST", projectId: e, enabled: t }),
            n)
                ? new Promise((n) => {
                      function l(e) {
                          (clearTimeout(o), i.A.removeChangeListener(a), n(e));
                      }
                      function a() {
                          let n = i.A.getDownstreamUpdates(e);
                          n?.pending !== !0 && l(null != n && null == n.error && n.enabled === t);
                      }
                      let o = setTimeout(() => {
                          (null != s &&
                              r.h.dispatch({ type: "CONJURE_DOWNSTREAM_UPDATES_UNANSWERED", projectId: e, enabled: s }),
                              l(!1));
                      }, 15e3);
                      (i.A.addChangeListener(a), a());
                  })
                : Promise.resolve(!1);
        },
        jn: {
            copy_state(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({ type: "CONJURE_COPY_STATE_SET", projectId: n, event: e });
            },
            copy_sync(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({ type: "CONJURE_COPY_SYNC_SET", projectId: n, event: e });
            },
            downstream_updates(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({ type: "CONJURE_DOWNSTREAM_UPDATES_SET", projectId: n, event: e });
            },
        },
    },
);
