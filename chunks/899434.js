t.d(n, { de: () => b, y$: () => P, D5: () => O, $l: () => j });
var i = t(206885),
    r = t(100663),
    a = t(780964),
    d = t(766075),
    u = t(46653),
    l = t(951465),
    o = t(827813),
    c = t(137801),
    p = t(51906),
    s = t(308528),
    I = t(382483),
    f = t(173912),
    h = t(727419),
    g = t(976860),
    v = t(345942),
    y = t(610197),
    A = t(652215),
    _ = t(518477);
function b() {
    return i.O;
}
function P() {
    return !0;
}
function O(e, n) {
    if (
        !(function (e, n) {
            switch (e.type) {
                case "app_channel":
                case "voice_channel":
                    return ((0, g.pX)(A.BVt.CHANNEL(e.guildId, e.channelId)), !0);
                case "server":
                    return ((0, v.u)(e.guildId), !0);
                case "bot_dm":
                    return (s.A.openPrivateChannel({ recipientIds: e.botUserId }), !0);
                case "activity":
                    return ((0, p.yO)((0, f.A)({ applicationId: e.applicationId, channel: null }).launched), !0);
                case "automod":
                    return (h.A.open(e.guildId, A.BEX.GUILD_AUTOMOD), !0);
                case "profile_widget":
                    var t, i;
                    return (
                        n?.transitionToGuildFirst === !0 && null != e.guildId && (0, v.u)(e.guildId),
                        (t = e.guildId),
                        (i = e.applicationId),
                        null != t ? (0, y.y)() : null != i && (0, p.yO)((0, I.un)(i, { force: !0 })),
                        !1
                    );
                case "overlay":
                case "rail_pin":
                    return !1;
            }
        })(e, n)
    ) {
        if ("profile_widget" === e.type) {
            var t;
            return void ((t = e.guildId),
            (0, r.openUserProfileModal)({
                userId: u.default.getId(),
                guildId: t,
                tabSection: _.RP.WIDGETS,
                appContext: A.BRT.APP,
            }));
        }
        if ("overlay" === e.type && i.O) return void (0, d.openUserSettings)(a.WebUserSettings.OVERLAY_PANEL);
        "rail_pin" === e.type &&
            (o.A.isPinned(e.projectId) ? (0, c.gD)(e.projectId) : (0, c.x9)(e.projectId, e.projectName));
    }
}
function j(e) {
    (0, l.A)(e);
}
