t.d(n, { de: () => j, y$: () => C, tn: () => U, D5: () => D, $l: () => E });
var i = t(206885),
    r = t(100663),
    a = t(780964),
    d = t(766075),
    u = t(46653),
    l = t(951465),
    o = t(827813),
    c = t(137801),
    s = t(616334),
    p = t(51906),
    I = t(308528),
    f = t(382483),
    g = t(173912),
    h = t(727419),
    v = t(976860),
    y = t(345942),
    A = t(633075),
    P = t(61881),
    _ = t(735321),
    b = t(383134),
    m = t(610197),
    w = t(652215),
    O = t(518477);
function j() {
    return i.O;
}
function C() {
    return !0;
}
function D(e, n) {
    if (
        !(function (e, n) {
            switch (e.type) {
                case "app_channel":
                case "voice_channel":
                    return ((0, v.pX)(w.BVt.CHANNEL(e.guildId, e.channelId)), !0);
                case "server":
                    return ((0, y.u)(e.guildId), !0);
                case "bot_dm":
                    return (I.default.openPrivateChannel({ recipientIds: e.botUserId }), !0);
                case "activity":
                    return ((0, p.yO)((0, g.A)({ applicationId: e.applicationId, channel: null }).launched), !0);
                case "automod":
                    return (h.A.open(e.guildId, w.BEX.GUILD_AUTOMOD), !0);
                case "profile_widget":
                    return (
                        n?.transitionToGuildFirst === !0 && null != e.guildId && (0, y.u)(e.guildId),
                        !(function (e, n) {
                            if (null != e) return (0, m.y)();
                            null != n &&
                                ((P.A.hasPendingChanges() ? (P.A.getPendingWidgets() ?? []) : (0, _.BF)()).some((e) =>
                                    (0, A.E)(e, n),
                                ) || (0, b.D)(n, !0),
                                (0, p.yO)((0, f.un)(n, { force: !0 })));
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
                appContext: w.BRT.APP,
            }));
        }
        if ("overlay" === e.type && i.O) return void (0, d.openUserSettings)(a.WebUserSettings.OVERLAY_PANEL);
        "rail_pin" === e.type &&
            (o.A.isPinned(e.projectId) ? (0, c.gD)(e.projectId) : (0, c.x9)(e.projectId, e.projectName));
    }
}
function E(e) {
    (0, l.A)(e);
}
function U(e, n) {
    (0, s.A)(e, { guildId: n, initialTab: "app", isPreview: !0 });
}
