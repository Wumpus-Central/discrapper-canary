n.d(t, { A: () => a });
var i = n(858899),
    l = n(313866),
    r = n(792996);
function a(e) {
    let { text: t, ok: n } = (function (e) {
        switch (e) {
            case "dispatched":
                return { text: r.intl.string(l.default["um/5Kc"]), ok: !0 };
            case "rate_limited":
                return { text: r.intl.string(l.default.T1n7hc), ok: !1 };
            case "unauthorized":
                return { text: r.intl.string(l.default["30UxZU"]), ok: !1 };
            case "no_widget_config":
                return { text: r.intl.string(l.default["1UFWet"]), ok: !1 };
            case "undeliverable":
                return { text: r.intl.string(l.default.ypKX9A), ok: !1 };
            default:
                return { text: r.intl.string(l.default.BLKD4B), ok: !1 };
        }
    })(e);
    (0, i.P0)({ text: t, variant: n ? "success" : "critical" });
}
