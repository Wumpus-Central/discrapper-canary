t.d(n, { de: () => A, D5: () => b, $l: () => O, lG: () => _ });
var i = t(206885),
    a = t(100663),
    r = t(780964),
    u = t(766075),
    d = t(46653),
    l = t(951465),
    o = t(51906),
    c = t(308528),
    s = t(382483),
    p = t(173912),
    I = t(727419),
    f = t(976860),
    h = t(345942),
    g = t(610197),
    v = t(652215),
    y = t(518477);
function A() {
    return i.O;
}
function _(e) {
    (0, a.openUserProfileModal)({
        userId: d.default.getId(),
        guildId: e,
        tabSection: y.RP.WIDGETS,
        appContext: v.BRT.APP,
    });
}
function b(e, n) {
    if (
        !(function (e, n) {
            switch (e.type) {
                case "app_channel":
                case "voice_channel":
                    return ((0, f.pX)(v.BVt.CHANNEL(e.guildId, e.channelId)), !0);
                case "server":
                    return ((0, h.u)(e.guildId), !0);
                case "bot_dm":
                    return (c.A.openPrivateChannel({ recipientIds: e.botUserId }), !0);
                case "activity":
                    return ((0, o.yO)((0, p.A)({ applicationId: e.applicationId, channel: null }).launched), !0);
                case "automod":
                    return (I.A.open(e.guildId, v.BEX.GUILD_AUTOMOD), !0);
                case "profile_widget":
                    var t, i;
                    return (
                        n?.transitionToGuildFirst === !0 && null != e.guildId && (0, h.u)(e.guildId),
                        (t = e.guildId),
                        (i = e.applicationId),
                        null != t ? (0, g.y)() : null != i && (0, o.yO)((0, s.un)(i, { force: !0 })),
                        !1
                    );
                case "overlay":
                    return !1;
            }
        })(e, n)
    ) {
        if ("profile_widget" === e.type) return void _(e.guildId);
        "overlay" === e.type && i.O && (0, u.openUserSettings)(r.X.OVERLAY_PANEL);
    }
}
function O(e) {
    (0, l.A)(e);
}
