let i;
var r = n(620632),
    a = n(125233),
    s = n(46653),
    l = n(353835),
    o = n(380610);
let d = "/__development/build_overrides";
((i = async (e) => {
    try {
        await l.A.flushCookies();
    } catch (e) {}
}),
    n.d(
        t,
        {},
        {
            SB: function (e) {
                return r.Bo.post({
                    url: (0, o.i_)("/__development/create_build_override_link"),
                    body: e,
                    headers: { Authorization: s.default.getToken() ?? "" },
                    oldFormErrors: !0,
                    rejectWithError: !1,
                }).then(
                    (e) => ({ url: e.body.url, error: !1 }),
                    (e) =>
                        400 === e.status
                            ? { url: !1, error: e.body }
                            : { url: !1, error: (0, a.A)(e) ?? `Error making API request (${e.status})` },
                );
            },
            Zk: async function (e) {
                try {
                    let t = await r.Bo.put({
                        url: (0, o.i_)(d),
                        body: { overrides: e, version: o.hl },
                        headers: { Authorization: s.default.getToken() ?? "" },
                        oldFormErrors: !0,
                        rejectWithError: !1,
                    });
                    return (await i(t), t);
                } catch (e) {
                    return e;
                }
            },
            iD: async function () {
                let e = await r.Bo.del({ url: (0, o.i_)(d), oldFormErrors: !0, rejectWithError: !1 });
                return (await i(e), e);
            },
            oA: async function (e) {
                try {
                    let t = await r.Bo.put({
                        url: (0, o.i_)("/__development/link"),
                        body: { payload: e, token: s.default.getToken(), version: o.hl },
                        oldFormErrors: !0,
                        rejectWithError: !1,
                    });
                    return (await i(t), t);
                } catch (e) {
                    return e;
                }
            },
        },
    ));
