var i = n(620632),
    r = n(73153),
    a = n(436845),
    s = n(856383);
let l = new Map();
function o(e) {
    return `${e}/.discord/csp.json`;
}
n.d(
    t,
    {},
    {
        Fb: o,
        h2: function (e) {
            return l.has(e);
        },
        yr: function (e) {
            let t = l.get(e);
            return (
                null == t &&
                    ((t = (async function (e) {
                        try {
                            let { body: t } = await i.Bo.get({
                                url: (0, a.s)(o(e)),
                                rejectWithError: !0,
                                timeout: 5e3,
                            });
                            r.h.dispatch({ type: "EMBEDDED_APP_CSP_FETCH_SUCCESS", routerOrigin: e, policy: t });
                        } catch (e) {
                            throw (s.A.captureException(e), e);
                        } finally {
                            l.delete(e);
                        }
                    })(e)),
                    l.set(e, t)),
                t
            );
        },
    },
);
