var r = E(620632),
    _ = E(73153),
    n = E(46653),
    i = E(951178),
    a = E(316601),
    c = E(652215);
E.d(
    e,
    {},
    {
        y: async function () {
            if ("loading" === a.A.getFetchState()) return;
            let t = n.default.getId();
            _.h.dispatch({ type: "CONJURE_SERVER_PROFILE_WIDGETS_FETCH_START" });
            try {
                let { body: e } = await r.Bo.get({
                    url: c.Rsh.CONJURE_PROJECTS,
                    query: { supported_surfaces: i.q7.PROFILE_WIDGET, installed: !0 },
                    rejectWithError: !0,
                });
                if (n.default.getId() !== t) return;
                _.h.dispatch({ type: "CONJURE_SERVER_PROFILE_WIDGETS_FETCH_SUCCESS", projects: e });
            } catch {
                if (n.default.getId() !== t) return;
                _.h.dispatch({ type: "CONJURE_SERVER_PROFILE_WIDGETS_FETCH_FAIL" });
            }
        },
    },
);
