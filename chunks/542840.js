e.d(n, { Z: () => r });
var u = e(499466);
let i = (0, e(945810).mj)({
    name: "2026-09-automod-application-rules",
    kind: "guild",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
function r(t) {
    let { enabled: n } = i.useConfig({ guildId: t, location: "automod_settings" }),
        e = (0, u.m0)({ guildId: t, location: "automod_settings" });
    return n || e;
}
