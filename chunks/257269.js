var i = n(526218);
n(51906);
var r = n(620632),
    a = n(73153),
    s = n(254160);
n(281581);
var l = n(652215);
async function o(e, t, n) {
    if (null == e || null == t) return null;
    let a = (0, i.t)(t);
    if (null == a) return null;
    let s = null != n ? { signal: n.signal, failImmediatelyWhenRateLimited: !0 } : {};
    switch (a.type) {
        case i.G.MANAGED: {
            let { body: t } = await r.Bo.get({
                url: l.Rsh.APPLICATION_MANAGED_ACTIVITY_LINK(e, a.decodedLinkId),
                ...s,
                rejectWithError: !1,
            });
            return t;
        }
        case i.G.QUICK: {
            let { body: t } = await r.Bo.get({
                url: l.Rsh.APPLICATION_QUICK_ACTIVITY_LINK(e, a.decodedLinkId),
                ...s,
                rejectWithError: !1,
            });
            return t;
        }
        default:
            return (a.type, null);
    }
}
let d = /^\d{1,20}$/,
    c = new Map(),
    u = 0,
    _ = new AbortController();
(a.h.subscribe("LOGOUT", () => {
    (u++, _.abort(), (_ = new AbortController()), c.clear());
}),
    n.d(
        t,
        {},
        {
            Py: function (e, t) {
                if (null == e || null == t) return Promise.reject(Error("appId or linkId null"));
                let n = (0, i.t)(t);
                if (null == n || !d.test(n.decodedLinkId)) return Promise.reject(Error("Invalid activity link"));
                let r = `${e}:${n.type}:${n.decodedLinkId}`,
                    l = c.get(r);
                if (null != l) return l;
                if (c.size >= 100) return Promise.reject(Error("Automatic activity link lookup limit reached"));
                let E = u,
                    { signal: A } = _,
                    f = (0, s.fZ)(async () => {
                        let n = await o(e, t, { signal: A });
                        if (E === u) {
                            if (null == n) throw Error("Activity link unavailable");
                            a.h.dispatch({ type: "CUSTOM_ACTIVITY_LINK_FETCH_SUCCESS", applicationId: e, link: n });
                        }
                    }, A);
                return (c.set(r, f), f);
            },
            d9: async function (e, t, n) {
                let i = n ?? void 0;
                if (null == t || null != i) return { customId: i };
                try {
                    let n = await o(e, t);
                    if (null == n) return { customId: void 0 };
                    return { customId: n.custom_id };
                } catch {
                    return { customId: void 0 };
                }
            },
            pv: function () {
                return u;
            },
        },
    ));
