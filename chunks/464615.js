var i = n(439372),
    r = n(695515),
    a = n(400492),
    s = n(253932),
    l = n(617617),
    o = n(803224),
    d = n(309010),
    u = n(967198),
    c = n(894768),
    _ = n(735769),
    E = n(260498),
    f = n(189714),
    A = n(290798),
    h = n(246338),
    I = n(652215),
    p = n(746080);
class m extends i.A {
    actions = { CONJURE_TURN_SETTLED: T, CONJURE_TURN_NOTIFICATION: S, LOGOUT: N };
}
let g = new m();
function T(e) {
    let { projectId: t, guildId: n, title: i, body: r, nonce: a } = e;
    C(t, n, i, r, a);
}
function S(e) {
    let { projectId: t, body: n, nonce: i } = e,
        r = E.Ay.getProject(t);
    null != r && C(t, r.guild_id ?? r.preview_guild_id ?? null, r.name, n, i);
}
function N() {
    b.clear();
}
function C(e, t, n, i, m) {
    if (null != m) {
        if (m <= (b.get(e) ?? 0)) return;
        b.set(e, m);
    }
    if (
        A.A.areTurnNotificationsDisabled() ||
        c.A.getStatus() === I.clD.DND ||
        s.NO.getSetting() ||
        r.A.isCurrentUserInRestrictedHours() ||
        (0, f.j)(l.A.settings, e)
    )
        return;
    let g = !o.A.isSoundDisabled(R),
        T = u.A.getGuildId();
    if (
        (_.A.getShownProjectId() === e ||
            E.Ay.getGlobalSelectedProjectId() === e ||
            (null != T && E.Ay.getSelectedProjectId(T) === e && d.Ay.getChannelId() === p.VV.CONJURE_PROJECT)) &&
        A.A.isWindowFocused()
    ) {
        g && (0, a.Ak)(O, L);
        return;
    }
    let S = t ?? (0, h.oX)(y);
    A.A.presentTurnNotification({
        projectId: e,
        guildId: S,
        title: n,
        body: i,
        route: null == S ? null : I.BVt.CHANNEL(S, p.VV.CONJURE, e),
        sound: g ? O : void 0,
        volume: L,
    });
}
let O = "bit_message1",
    R = "message1",
    y = "ConjureChatStore",
    L = 0.4,
    b = new Map();
n.d(t, {}, { A: g });
