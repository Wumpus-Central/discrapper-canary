e.d(i, { A: () => v });
var n = e(765178),
    a = e(235876),
    r = e(613412),
    o = e(933681),
    d = e(308528),
    s = e(966608),
    c = e(181658),
    l = e(499785),
    u = e(652215),
    g = e(381941);
let _ = {
    async createInvite(t, i, e, n) {
        let { source: a, linkedGuildId: d } = n;
        try {
            let { body: n } = await l.A.post({
                url: u.Rsh.GAME_ORGANIZATION_INVITES(t, i),
                body: { target_user_id: e },
                rejectWithError: !0,
                trackedActionData: {
                    event: r.NetworkActionNames.GAME_ORGANIZATION_INVITE_CREATE,
                    properties: (n) =>
                        (0, o.e0)({
                            invite_code: n.ok ? n.body.code : void 0,
                            target_user_id: e,
                            source: a,
                            max_uses: n.ok ? n.body.max_uses : void 0,
                            expires_at: n.ok ? n.body.expires_at : void 0,
                            application_id: t,
                            game_organization_id: i,
                            linked_guild_id: d,
                        }),
                },
            });
            return n.code;
        } catch (t) {
            throw new c.A(t);
        }
    },
    async sendInvite(t, i) {
        let e = await d.default.getOrEnsurePrivateChannel(t);
        await s.A.sendMessage(
            e,
            {
                content: `${location.protocol}${window.GLOBAL_ENV.WEBAPP_ENDPOINT}/game-organizations/invite/${i}`,
                tts: !1,
                invalidEmojis: [],
                validNonShortcutEmojis: [],
            },
            !1,
            { location: g.Hx.GAME_ORGANIZATION_INVITE },
        );
    },
};
var E = e(172799),
    I = e(146587);
let N = new Map();
async function v(t, i, e, r, o) {
    ((0, a.Q)(t, e.id, E.iu.SENDING), n.O.announce(I.intl.string(I.t.kC3ZRG)));
    try {
        let r = `${t}:${e.id}`,
            d = N.get(r);
        (null == d && ((d = await _.createInvite(i.applicationId, i.gameOrganizationId, e.id, o)), N.set(r, d)),
            await _.sendInvite(e.id, d),
            N.delete(r),
            (0, a.Q)(t, e.id, E.iu.SENT),
            n.O.announce(I.intl.string(I.t.PuLLzP)));
    } catch {
        ((0, a.Q)(t, e.id, E.iu.ERROR), n.O.announce(I.intl.string(I.t.fEptJP)), r());
    }
}
