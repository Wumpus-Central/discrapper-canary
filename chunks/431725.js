n.d(t, { Ay: () => u, Ne: () => E, j0: () => c, Bs: () => _ });
var i = n(855986),
    r = n(181079),
    a = n(5180);
let s = (0, n(945810).mj)({
    kind: "user",
    name: "2026-10-open-in-favorites-guild",
    defaultConfig: { openInFavoritesGuild: !1 },
    variations: { 1: { openInFavoritesGuild: !0 } },
});
var l = n(648787),
    o = n(967198),
    d = n(652215);
function u(e) {
    let t = (0, i.bG)([o.A], () => o.A.getGuildId());
    return null != t ? t : e.getGuildId();
}
function c(e) {
    let t = (0, l.Qp)(o.A.getGuildId());
    return null != t && t.channels.containsChannel(e) ? t.identity.id : e.getGuildId();
}
function _(e, t) {
    let n = o.A.getGuildId();
    return (
        !(0, a.ai)(n) &&
        e.getGuildId() !== n &&
        !!r.A.favoriteGuildEnabled &&
        !!r.A.isChannelOrParentFavorited(e) &&
        s.getConfig({ location: t }).openInFavoritesGuild
    );
}
function E(e, t) {
    return _(e, t) ? d.YYv : c(e);
}
