var i,
    r,
    a = n(731738),
    s = n(913379),
    l = n(129230),
    o = n(652215),
    d =
        (((i = {}).REGISTERED = "registered"),
        (i.NO_FRAMEWORK = "no_framework"),
        (i.NO_METADATA = "no_metadata"),
        (i.NOT_SKAN_ENABLED = "not_skan_enabled"),
        (i.SIGN_FAILED = "sign_failed"),
        (i.NO_TOKEN = "no_token"),
        i),
    c = (((r = {}).ATTRIBUTED = "attributed"), (r.NO_IMPRESSION = "no_impression"), (r.NOT_READY = "not_ready"), r);
function u(e) {
    return `framework:${e ?? "none"}`;
}
n.d(
    t,
    {},
    {
        $8: function (e, t, n) {
            (s.A.increment({ name: a.K.IOS_ATTRIBUTION_IMPRESSION, tags: [`result:${e}`, u(t)] }),
                l.default.track(o.HAw.IOS_ATTRIBUTION_VIEW_RESOLVED, {
                    impression_id: n,
                    attribution_framework: t ?? "none",
                    attribution_result: e,
                }));
        },
        s5: c,
        vI: d,
        y9: function (e, t, n) {
            (s.A.increment({ name: a.K.IOS_ATTRIBUTION_CLICK, tags: [`result:${e}`, u(t)] }),
                l.default.track(o.HAw.IOS_ATTRIBUTION_CLICK_RESOLVED, {
                    impression_id: n,
                    attribution_framework: t ?? "none",
                    attribution_result: e,
                }));
        },
    },
);
