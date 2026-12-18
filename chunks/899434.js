t.d(n, { de: () => j, y$: () => w, D5: () => C, $l: () => D });
var i = t(206885),
    r = t(100663),
    a = t(780964),
    d = t(766075),
    u = t(46653),
    o = t(951465),
    l = t(827813),
    c = t(137801),
    s = t(51906),
    p = t(308528),
    I = t(382483),
    g = t(173912),
    f = t(727419),
    h = t(976860),
    y = t(345942),
    A = t(633075),
    v = t(61881),
    _ = t(735321),
    P = t(383134),
    b = t(610197),
    m = t(652215),
    O = t(518477);
function j() {
    return i.O;
}
function w() {
    return !0;
}
function C(e, n) {
    if (
        !(function (e, n) {
            switch (e.type) {
                case "app_channel":
                case "voice_channel":
                    return ((0, h.pX)(m.BVt.CHANNEL(e.guildId, e.channelId)), !0);
                case "server":
                    return ((0, y.u)(e.guildId), !0);
                case "bot_dm":
                    return (p.A.openPrivateChannel({ recipientIds: e.botUserId }), !0);
                case "activity":
                    return ((0, s.yO)((0, g.A)({ applicationId: e.applicationId, channel: null }).launched), !0);
                case "automod":
                    return (f.A.open(e.guildId, m.BEX.GUILD_AUTOMOD), !0);
                case "profile_widget":
                    return (
                        n?.transitionToGuildFirst === !0 && null != e.guildId && (0, y.u)(e.guildId),
                        !(function (e, n) {
                            if (null != e) return (0, b.y)();
                            null != n &&
                                ((v.A.hasPendingChanges() ? (v.A.getPendingWidgets() ?? []) : (0, _.BF)()).some((e) =>
                                    (0, A.E)(e, n),
                                ) || (0, P.D)(n, !0),
                                (0, s.yO)((0, I.un)(n, { force: !0 })));
                        })(e.guildId, e.applicationId),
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
                tabSection: O.RP.WIDGETS,
                appContext: m.BRT.APP,
            }));
        }
        if ("overlay" === e.type && i.O) return void (0, d.openUserSettings)(a.WebUserSettings.OVERLAY_PANEL);
        "rail_pin" === e.type &&
            (l.A.isPinned(e.projectId) ? (0, c.gD)(e.projectId) : (0, c.x9)(e.projectId, e.projectName));
    }
}
function D(e) {
    (0, o.A)(e);
}
