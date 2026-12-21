t.d(n, { A: () => a });
var l = t(858899),
    i = t(944444),
    r = t(146587);
function a(e) {
    let { text: n, ok: t } = (function (e) {
        switch (e) {
            case "dispatched":
                return { text: r.intl.string(i.default["um/5Kc"]), ok: !0 };
            case "rate_limited":
                return { text: r.intl.string(i.default.T1n7hc), ok: !1 };
            case "unauthorized":
                return { text: r.intl.string(i.default["30UxZU"]), ok: !1 };
            case "no_widget_config":
                return { text: r.intl.string(i.default["1UFWet"]), ok: !1 };
            case "undeliverable":
                return { text: r.intl.string(i.default.ypKX9A), ok: !1 };
            default:
                return { text: r.intl.string(i.default.BLKD4B), ok: !1 };
        }
    })(e);
    (0, l.P0)({ text: n, variant: t ? "success" : "critical" });
}
