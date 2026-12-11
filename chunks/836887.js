i.d(n, { A: () => s });
var l = i(477900);
i(582128);
var a = i(477782),
    r = i(897411),
    t = i(855986),
    d = i(495867),
    u = i(309010);
let o = (0, i(945810).mj)({
    name: "2026-12-call-live-reporting-v1",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var c = i(146587);
function s(e, n) {
    return !(function (e) {
        let n = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            { enabled: i } = o.useConfig({ location: e }, { autoTrackExposure: n });
        return n && i;
    })(
        n,
        (0, t.bG)(
            [u.Ay, d.A],
            () =>
                null != e &&
                e.isGuildVoice() &&
                null != e.guild_id &&
                u.Ay.getVoiceChannelId() === e.id &&
                d.A.isConnected(),
            [e],
        ),
    ) || null == e
        ? null
        : (0, l.jsx)(a.Dr, {
              id: "report-call",
              label: c.intl.string(c.t.A4O3eO),
              action: () => (0, r.Ww)(e, n),
              color: "danger",
          });
}
