l(321073);
var n = l(951178),
    u = l(258576),
    r = l(146587);
function a(t) {
    if (null == t) return [];
    let e = [
        {
            key: "bots",
            text: r.intl.formatToPlainString(t.canRemoveBot ? u.default["cU/7df"] : u.default.PDLHwR, {
                server: t.guildName,
            }),
        },
    ];
    if (t.channelNames.length > 0) {
        let l = new Intl.ListFormat(r.intl.currentLocale, { type: "conjunction" }).format(
            t.channelNames.map((t) => `#${t}`),
        );
        e.push({ key: "channels", text: r.intl.formatToPlainString(u.default.DbZ8af, { channels: l }) });
    }
    return e;
}
l.d(
    e,
    {},
    {
        by: function (t, e, l) {
            let n = [
                { key: "server", text: r.intl.formatToPlainString(u.default.YFZDXO, { server: l }) },
                ...a(e),
                { key: "settings", text: r.intl.string(u.default.F058cu) },
            ];
            return (
                (t.collaborator_role_ids?.length ?? 0) > 0 &&
                    n.push({ key: "collaboration", text: r.intl.string(u.default.SDpkkt) }),
                n
            );
        },
        dv: function (t, e) {
            let l = [
                    { key: "bots", text: r.intl.string(u.default.eSpjGV) },
                    { key: "location", text: r.intl.formatToPlainString(u.default.c3xGbr, { server: e }) },
                    { key: "test_app", text: r.intl.string(u.default["+5f47F"]) },
                ],
                a = [...(t?.supported_surfaces ?? []), ...(t?.preview_supported_surfaces ?? [])];
            return (
                a.includes(n.q7.PROFILE_WIDGET) &&
                    l.push({ key: "profile_widget", text: r.intl.string(u.default.u6ckHo) }),
                a.includes(n.q7.OVERLAY) && l.push({ key: "overlay", text: r.intl.string(u.default.UZHlmt) }),
                a.includes(n.q7.AUTOMOD) && l.push({ key: "automod", text: r.intl.string(u.default.IPtiUf) }),
                l.push({ key: "collaboration", text: r.intl.string(u.default["s3/5nF"]) }),
                l
            );
        },
        wJ: function (t, e) {
            let l = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                i = [...a(e)];
            return (
                l && i.push({ key: "test_app", text: r.intl.string(u.default.jKXaUH) }),
                t.supported_surfaces?.includes(n.q7.PROFILE_WIDGET) === !0 &&
                    i.push({ key: "profile_widget", text: r.intl.string(u.default.HHZxrL) }),
                t.supported_surfaces?.includes(n.q7.OVERLAY) === !0 &&
                    i.push({ key: "overlay", text: r.intl.string(u.default.rVTFDs) }),
                (0, n.pL)(t) && i.push({ key: "collaboration", text: r.intl.string(u.default["+a1lOS"]) }),
                i.push({ key: "only_you", text: r.intl.string(u.default.TrTx1Z) }),
                i.push({ key: "location", text: r.intl.string(u.default["GC/COK"]) }),
                i
            );
        },
    },
);
