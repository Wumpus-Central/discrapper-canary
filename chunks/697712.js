var r = u(951178);
let n = new Set([r.q7.APP_CHANNEL, r.q7.VOICE_CHANNEL, r.q7.ACTIVITY]);
function p(s) {
    return null != s && s.some((s) => n.has(s));
}
u.d(
    e,
    {},
    {
        _: function (s, e) {
            return (
                !(null == s || "user" !== s.install_scope || (0, r.Um)(s)) &&
                (null != e ? e : p(s.supported_surfaces) || p(s.preview_supported_surfaces))
            );
        },
    },
);
