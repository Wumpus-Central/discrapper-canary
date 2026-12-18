n.d(t, { A: () => r });
var l = n(858899),
    i = n(476850),
    a = n(146587);
function r(e) {
    let { text: t, ok: n } = (function (e) {
        switch (e) {
            case "dispatched":
                return { text: a.intl.string(i.default["um/5Kc"]), ok: !0 };
            case "rate_limited":
                return { text: a.intl.string(i.default.T1n7hc), ok: !1 };
            case "unauthorized":
                return { text: a.intl.string(i.default["30UxZU"]), ok: !1 };
            case "no_widget_config":
                return { text: a.intl.string(i.default["1UFWet"]), ok: !1 };
            case "undeliverable":
                return { text: a.intl.string(i.default.ypKX9A), ok: !1 };
            default:
                return { text: a.intl.string(i.default.BLKD4B), ok: !1 };
        }
    })(e);
    (0, l.P0)({ text: t, variant: n ? "success" : "critical" });
}
