var r = n(355028),
    s = n(951178);
let t = new Set([s.q7.APP_CHANNEL, s.q7.VOICE_CHANNEL, s.q7.ACTIVITY]),
    c = new Set([s.q7.BOT, s.q7.APPLICATION_COMMANDS]);
function o(e, u) {
    return null != e && e.some((e) => u.has(e));
}
function i(e, u) {
    return null != e && (o(e.supported_surfaces, u) || o(e.preview_supported_surfaces, u));
}
function p(e) {
    return i(e, t);
}
function l(e) {
    return i(e, c);
}
n.d(
    u,
    {},
    {
        C6: function (e, u) {
            let n = (0, r.FO)(e, u).find((e) => "frame" === e.mode || "bot" === e.mode);
            return n?.mode === "bot" ? "bot" : "frame";
        },
        IY: p,
        Xn: function (e) {
            return (
                null != e &&
                (e.supported_surfaces?.includes(s.q7.OVERLAY) === !0 ||
                    e.preview_supported_surfaces?.includes(s.q7.OVERLAY) === !0)
            );
        },
        _I: function (e, u) {
            return !(null == e || "user" !== e.install_scope || (0, s.Um)(e)) && (null != u ? u : p(e) || l(e));
        },
        i7: function (e) {
            return (
                null != e &&
                (e.supported_surfaces?.includes(s.q7.PROFILE_WIDGET) === !0 ||
                    e.preview_supported_surfaces?.includes(s.q7.PROFILE_WIDGET) === !0)
            );
        },
        yr: l,
    },
);
