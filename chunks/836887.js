l.d(i, { A: () => p });
var n = l(477900);
l(582128);
var t = l(477782),
    a = l(928658),
    d = l(855986),
    r = l(813533),
    u = l(71393),
    o = l(495867),
    c = l(309010);
let s = (0, l(945810).mj)({
    name: "2026-12-call-live-reporting-v1",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var g = l(146587);
function p(e, i) {
    let l, p;
    return ((l = (0, d.bG)([u.A], () => u.A.getGuild(e?.guild_id), [e])),
    (p = (0, r.A)(l)),
    !(function (e) {
        let i = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            { enabled: l } = s.useConfig({ location: e }, { autoTrackExposure: i });
        return i && l;
    })(
        i,
        (0, d.bG)(
            [c.Ay, o.A],
            () =>
                null != e &&
                e.isGuildVoice() &&
                null != e.guild_id &&
                c.Ay.getVoiceChannelId() === e.id &&
                o.A.isConnected(),
            [e],
        ) && !p,
    ) || null == e)
        ? null
        : (0, n.jsx)(t.Dr, {
              id: "report-call",
              label: g.intl.string(g.t.A4O3eO),
              action: () => (0, a.Ww)(e, i),
              color: "danger",
          });
}
