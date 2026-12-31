var t = n(951178);
let r = ["app", "voice_channel", "profile_widget", "overlay", "automod", "bot", "personal"];
function s(e) {
    return null != e ? "server" : "personal";
}
n.d(
    l,
    {},
    {
        M: s,
        X: function (e, l) {
            let n =
                    e?.supported_surfaces != null && e.supported_surfaces.length > 0
                        ? e.supported_surfaces
                        : (e?.preview_supported_surfaces ?? []),
                a = new Set();
            for (let r of n) {
                let n = (function (e, l, n) {
                    switch (e) {
                        case t.q7.PROFILE_WIDGET:
                            return "profile_widget";
                        case t.q7.APP_CHANNEL:
                        case t.q7.ACTIVITY:
                            return null == l && "user" === n ? "personal" : "app";
                        case t.q7.BOT:
                        case t.q7.APPLICATION_COMMANDS:
                            return "bot";
                        case t.q7.VOICE_CHANNEL:
                            return "voice_channel";
                        case t.q7.OVERLAY:
                            return "overlay";
                        case t.q7.AUTOMOD:
                            return "automod";
                        default:
                            return null;
                    }
                })(r, l, e?.install_scope);
                null != n && a.add(n);
            }
            for (let e of r) if (a.has(e)) return e;
            return s(l);
        },
    },
);
