n.d(t, { EG: () => c, HB: () => d, BC: () => u });
var i = n(855986),
    r = n(652896),
    a = n(734057),
    s = n(71393),
    l = n(495867);
(n(323874), n(14289), n(35956));
var o = n(652215);
function d(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : l.A.getRTCConnection();
    if (null == e || e.isGuildStageVoice()) return !1;
    if (t?.features.has("AV_INFRA_REARCH")) return !0;
    if (n?.state !== o.S7L.RTC_CONNECTED || n.channelId !== e.id) return !1;
    var i = n.endpoint;
    if (null == i) return !1;
    try {
        let e = new URL(i);
        return "enam" === e.hostname.split(".")[0];
    } catch {
        return !1;
    }
}
function c(e) {
    let { guildId: t, channelId: n } = (0, r.Iy)(e),
        i = null == t ? void 0 : s.A.getGuild(t);
    return d(a.A.getChannel(n), i);
}
function u(e) {
    let { guildId: t, channelId: n } = (0, r.Iy)(e);
    return (0, i.bG)(
        [a.A, s.A, l.A],
        () => d(a.A.getChannel(n), null == t ? void 0 : s.A.getGuild(t), l.A.getRTCConnection()),
        [n, t],
    );
}
