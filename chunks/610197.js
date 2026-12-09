var r = E(620632),
    _ = E(73153),
    a = E(46653),
    d = E(951178),
    s = E(316601),
    R = E(652215);
E.d(
    e,
    {},
    {
        y: async function () {
            if ("loading" === s.A.getFetchState()) return;
            let t = a.default.getId();
            _.h.dispatch({ type: "CONJURE_SERVER_PROFILE_WIDGETS_FETCH_START" });
            try {
                let { body: e } = await r.Bo.get({
                    url: R.Rsh.CONJURE_PROJECTS,
                    query: { supported_surfaces: d.q7.PROFILE_WIDGET, installed: !0 },
                    rejectWithError: !0,
                });
                if (a.default.getId() !== t) return;
                _.h.dispatch({ type: "CONJURE_SERVER_PROFILE_WIDGETS_FETCH_SUCCESS", projects: e });
            } catch {
                if (a.default.getId() !== t) return;
                _.h.dispatch({ type: "CONJURE_SERVER_PROFILE_WIDGETS_FETCH_FAIL" });
            }
        },
    },
);
