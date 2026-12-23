i.d(e, { A: () => w });
var a = i(765178),
    r = i(235876),
    n = i(129230),
    o = i(404598),
    s = i(933681),
    d = i(308528),
    c = i(966608),
    u = i(181658),
    l = i(101440),
    _ = i(499785);
class E extends Error {
    step;
    statusCode;
    errorCode;
    constructor(t, e) {
        super(`Failed to send game organization invite at step ${t}`);
        let { status: i, body: a } = e ?? {};
        ((this.step = t),
            (this.statusCode = "number" == typeof i ? i : void 0),
            (this.errorCode = "number" == typeof a?.code ? a.code : void 0),
            (this.cause = e));
    }
}
var I = i(673383),
    g = i(652215),
    p = i(381941);
let N = {
    async createInvite(t, e, i, a) {
        let { source: r, linkedGuildId: n } = a;
        try {
            let { body: a } = await _.A.post({
                url: g.Rsh.GAME_ORGANIZATION_INVITES(t, e),
                body: { target_user_id: i },
                rejectWithError: !0,
                trackedActionData: {
                    event: o.NetworkActionNames.GAME_ORGANIZATION_INVITE_CREATE,
                    properties: (a) =>
                        (0, s.e0)({
                            invite_code: a.ok ? a.body.code : void 0,
                            target_user_id: i,
                            source: r,
                            max_uses: a.ok ? a.body.max_uses : void 0,
                            expires_at: a.ok ? a.body.expires_at : void 0,
                            application_id: t,
                            game_organization_id: e,
                            linked_guild_id: n,
                            character_mode: (0, l.A)(t),
                        }),
                },
            });
            return a.code;
        } catch (t) {
            throw new u.A(t);
        }
    },
    async sendInvite(t, e) {
        let i;
        try {
            i = await d.default.getOrEnsurePrivateChannel(t);
        } catch (t) {
            throw new E(I.aJ.DM_CHANNEL, t);
        }
        try {
            await c.A.sendMessage(
                i,
                {
                    content: `${location.protocol}${window.GLOBAL_ENV.WEBAPP_ENDPOINT}/game-organizations/invite/${e}`,
                    tts: !1,
                    invalidEmojis: [],
                    validNonShortcutEmojis: [],
                },
                !1,
                { location: p.Hx.GAME_ORGANIZATION_INVITE },
            );
        } catch (t) {
            throw new E(I.aJ.MESSAGE, t);
        }
    },
};
var A = i(172799),
    v = i(146587);
let h = new Map();
async function w(t, e, i, o, s) {
    ((0, r.Q)(t, i.id, A.iu.SENDING), a.O.announce(v.intl.string(v.t.kC3ZRG)));
    try {
        let o = `${t}:${i.id}`,
            d = h.get(o),
            c = null != d;
        null == d && ((d = await N.createInvite(e.applicationId, e.gameOrganizationId, i.id, s)), h.set(o, d));
        let u = {
            invite_code: d,
            target_user_id: i.id,
            source: s.source,
            application_id: e.applicationId,
            game_organization_id: e.gameOrganizationId,
            linked_guild_id: s.linkedGuildId,
            is_retry: c,
        };
        try {
            await N.sendInvite(i.id, d);
        } catch (t) {
            throw (
                n.default.track(g.HAw.GAME_ORGANIZATION_INVITE_SEND, {
                    ...u,
                    success: !1,
                    ...(t instanceof E
                        ? { failure_step: t.step, status_code: t.statusCode, error_code: t.errorCode }
                        : {}),
                }),
                t
            );
        }
        (n.default.track(g.HAw.GAME_ORGANIZATION_INVITE_SEND, { ...u, success: !0 }),
            h.delete(o),
            (0, r.Q)(t, i.id, A.iu.SENT),
            a.O.announce(v.intl.string(v.t.PuLLzP)));
    } catch {
        ((0, r.Q)(t, i.id, A.iu.ERROR), a.O.announce(v.intl.string(v.t.fEptJP)), o());
    }
}
