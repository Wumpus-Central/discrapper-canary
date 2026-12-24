var r = n(73153),
    l = n(975189),
    s = n(782068);
let i = new Map();
n.d(
    t,
    {},
    {
        C$: function (e, t) {
            let n,
                i = s.A.getDownstreamUpdates(e)?.enabled;
            return ((n = (0, l.b4)(e, "downstream updates", (e) => e.sendDownstreamUpdates(t))) &&
                r.h.dispatch({ type: "CONJURE_DOWNSTREAM_UPDATES_REQUEST", projectId: e, enabled: t }),
            n)
                ? new Promise((n) => {
                      function l(e) {
                          (clearTimeout(o), s.A.removeChangeListener(a), n(e));
                      }
                      function a() {
                          let n = s.A.getDownstreamUpdates(e);
                          n?.pending !== !0 && l(null != n && null == n.error && n.enabled === t);
                      }
                      let o = setTimeout(() => {
                          (null != i &&
                              r.h.dispatch({ type: "CONJURE_DOWNSTREAM_UPDATES_UNANSWERED", projectId: e, enabled: i }),
                              l(!1));
                      }, 15e3);
                      (s.A.addChangeListener(a), a());
                  })
                : Promise.resolve(!1);
        },
        PO: function (e) {
            if (!(0, l.b4)(e, "copy sync check", (e) => e.sendCheckCopySync())) return !1;
            r.h.dispatch({ type: "CONJURE_COPY_SYNC_CHECK_REQUEST", projectId: e });
            let t = i.get(e);
            null != t && clearTimeout(t);
            let n = setTimeout(() => {
                (i.delete(e),
                    s.A.isCheckingSync(e) &&
                        r.h.dispatch({ type: "CONJURE_COPY_SYNC_CHECK_UNANSWERED", projectId: e }));
            }, 9e4);
            return (i.set(e, n), !0);
        },
        jn: {
            copy_state(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({ type: "CONJURE_COPY_STATE_SET", projectId: n, event: e });
            },
            copy_sync(e, t) {
                let { projectId: n } = t,
                    l = i.get(n);
                (null != l && (clearTimeout(l), i.delete(n)),
                    r.h.dispatch({ type: "CONJURE_COPY_SYNC_SET", projectId: n, event: e }));
            },
            downstream_updates(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({ type: "CONJURE_DOWNSTREAM_UPDATES_SET", projectId: n, event: e });
            },
        },
    },
);
