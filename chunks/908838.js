i.d(e, { A: () => h });
var a = i(765178),
    n = i(235876),
    r = i(129230),
    o = i(404598),
    s = i(933681),
    d = i(308528),
    c = i(966608),
    u = i(181658),
    l = i(499785);
class _ extends Error {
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
var E = i(673383),
    I = i(652215),
    g = i(381941);
let p = {
    async createInvite(t, e, i, a) {
        let { source: n, linkedGuildId: r } = a;
        try {
            let { body: a } = await l.A.post({
                url: I.Rsh.GAME_ORGANIZATION_INVITES(t, e),
                body: { target_user_id: i },
                rejectWithError: !0,
                trackedActionData: {
                    event: o.NetworkActionNames.GAME_ORGANIZATION_INVITE_CREATE,
                    properties: (a) =>
                        (0, s.e0)({
                            invite_code: a.ok ? a.body.code : void 0,
                            target_user_id: i,
                            source: n,
                            max_uses: a.ok ? a.body.max_uses : void 0,
                            expires_at: a.ok ? a.body.expires_at : void 0,
                            application_id: t,
                            game_organization_id: e,
                            linked_guild_id: r,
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
            throw new _(E.aJ.DM_CHANNEL, t);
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
                { location: g.Hx.GAME_ORGANIZATION_INVITE },
            );
        } catch (t) {
            throw new _(E.aJ.MESSAGE, t);
        }
    },
};
var N = i(172799),
    A = i(146587);
let v = new Map();
async function h(t, e, i, o, s) {
    ((0, n.Q)(t, i.id, N.iu.SENDING), a.O.announce(A.intl.string(A.t.kC3ZRG)));
    try {
        let o = `${t}:${i.id}`,
            d = v.get(o),
            c = null != d;
        null == d && ((d = await p.createInvite(e.applicationId, e.gameOrganizationId, i.id, s)), v.set(o, d));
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
            await p.sendInvite(i.id, d);
        } catch (t) {
            throw (
                r.default.track(I.HAw.GAME_ORGANIZATION_INVITE_SEND, {
                    ...u,
                    success: !1,
                    ...(t instanceof _
                        ? { failure_step: t.step, status_code: t.statusCode, error_code: t.errorCode }
                        : {}),
                }),
                t
            );
        }
        (r.default.track(I.HAw.GAME_ORGANIZATION_INVITE_SEND, { ...u, success: !0 }),
            v.delete(o),
            (0, n.Q)(t, i.id, N.iu.SENT),
            a.O.announce(A.intl.string(A.t.PuLLzP)));
    } catch {
        ((0, n.Q)(t, i.id, N.iu.ERROR), a.O.announce(A.intl.string(A.t.fEptJP)), o());
    }
}
