l(321073);
var n = l(951178),
    u = l(258576),
    a = l(792996);
function r(t) {
    if (null == t) return [];
    let e = [
        {
            key: "bots",
            text: a.intl.formatToPlainString(t.canRemoveBot ? u.default["cU/7df"] : u.default.PDLHwR, {
                server: t.guildName,
            }),
        },
    ];
    if (t.channelNames.length > 0) {
        let l = new Intl.ListFormat(a.intl.currentLocale, { type: "conjunction" }).format(
            t.channelNames.map((t) => `#${t}`),
        );
        e.push({ key: "channels", text: a.intl.formatToPlainString(u.default.DbZ8af, { channels: l }) });
    }
    return e;
}
l.d(
    e,
    {},
    {
        by: function (t, e, l) {
            let n = [
                { key: "server", text: a.intl.formatToPlainString(u.default.YFZDXO, { server: l }) },
                ...r(e),
                { key: "settings", text: a.intl.string(u.default.F058cu) },
            ];
            return (
                (t.collaborator_role_ids?.length ?? 0) > 0 &&
                    n.push({ key: "collaboration", text: a.intl.string(u.default.SDpkkt) }),
                n
            );
        },
        dv: function (t, e) {
            let l = [
                { key: "bots", text: a.intl.string(u.default.eSpjGV) },
                { key: "location", text: a.intl.formatToPlainString(u.default.c3xGbr, { server: e }) },
            ];
            (t?.preview_application_id != null && (0, n._7)(t)) ||
                t?.preview_app_chosen === !0 ||
                l.push({ key: "test_app", text: a.intl.string(u.default["+5f47F"]) });
            let r = [...(t?.supported_surfaces ?? []), ...(t?.preview_supported_surfaces ?? [])];
            return (
                r.includes(n.q7.PROFILE_WIDGET) &&
                    l.push({ key: "profile_widget", text: a.intl.string(u.default.u6ckHo) }),
                r.includes(n.q7.OVERLAY) && l.push({ key: "overlay", text: a.intl.string(u.default.UZHlmt) }),
                r.includes(n.q7.AUTOMOD) && l.push({ key: "automod", text: a.intl.string(u.default.IPtiUf) }),
                l.push({ key: "collaboration", text: a.intl.string(u.default["s3/5nF"]) }),
                l
            );
        },
        wJ: function (t, e) {
            let l = r(e);
            return (
                (0, n._7)(t) &&
                    !0 !== t.preview_app_chosen &&
                    l.push({ key: "test_app", text: a.intl.string(u.default.jKXaUH) }),
                t.supported_surfaces?.includes(n.q7.PROFILE_WIDGET) === !0 &&
                    l.push({ key: "profile_widget", text: a.intl.string(u.default.HHZxrL) }),
                t.supported_surfaces?.includes(n.q7.OVERLAY) === !0 &&
                    l.push({ key: "overlay", text: a.intl.string(u.default.rVTFDs) }),
                (0, n.pL)(t) && l.push({ key: "collaboration", text: a.intl.string(u.default["+a1lOS"]) }),
                l.push({ key: "only_you", text: a.intl.string(u.default.TrTx1Z) }),
                l.push({ key: "location", text: a.intl.string(u.default["GC/COK"]) }),
                l
            );
        },
    },
);
