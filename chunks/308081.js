var r = n(73153),
    l = n(975189);
n.d(
    t,
    {},
    {
        T: function (e) {
            (0, l.KY)(e)?.sendRefreshBrowserSessions();
        },
        m: {
            browser_sessions(e, t) {
                let { projectId: n } = t;
                r.h.dispatch({ type: "CONJURE_BROWSER_SESSIONS_SET", projectId: n, sessions: e.sessions });
            },
        },
    },
);
