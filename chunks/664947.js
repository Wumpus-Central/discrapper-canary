var i = n(613412),
    r = n(620632),
    a = n(933681),
    s = n(73153),
    l = n(181658),
    o = n(993304),
    d = n(499785),
    c = n(85506),
    u = n(580583),
    _ = n(673383),
    E = n(652215);
n(157686);
let A = {
    async resolveGameOrganizationInvite(e) {
        if (s.h.isDispatching()) return (await Promise.resolve(), A.resolveGameOrganizationInvite(e));
        s.h.dispatch({ type: "GAME_ORGANIZATION_INVITE_RESOLVE", code: e });
        try {
            let { body: t } = await r.Bo.get({ url: E.Rsh.GAME_ORGANIZATION_INVITE(e), rejectWithError: !0 });
            s.h.dispatch({ type: "GAME_ORGANIZATION_INVITE_RESOLVE_SUCCESS", code: e, invite: t });
        } catch (n) {
            let t = new l.A(n);
            throw (
                s.h.dispatch({
                    type: "GAME_ORGANIZATION_INVITE_RESOLVE_FAILURE",
                    code: e,
                    error: { code: t.code, message: t.message, status: t.status },
                }),
                n
            );
        }
    },
    async fetchInvitableGameOrganizations(e) {
        let { body: t } = await r.Bo.get({
            url: E.Rsh.GAME_ORGANIZATIONS_INVITABLE,
            query: { guild_ids: e },
            rejectWithError: !0,
        });
        s.h.dispatch({ type: "INVITABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS", guildIds: e, gameOrganizations: t });
    },
    async fetchCharacterEligibility(e) {
        let { body: t } = await r.Bo.get({ url: E.Rsh.GAME_ORGANIZATION_INVITE_CHARACTERS(e), rejectWithError: !0 });
        s.h.dispatch({
            type: "GAME_ORGANIZATION_CHARACTER_ELIGIBILITY_FETCH_SUCCESS",
            code: e,
            characters: t.characters,
        });
    },
    async acceptGameOrganizationInvite(e, t) {
        try {
            let { body: n } = await d.A.post({
                url: E.Rsh.GAME_ORGANIZATION_INVITE_JOIN(e),
                body: { character_id: t },
                rejectWithError: !0,
                trackedActionData: {
                    event: i.NetworkActionNames.GAME_ORGANIZATION_INVITE_ACCEPT,
                    properties: (t) => {
                        let n, i, r, s, l;
                        return (
                            (n = u.A.getInvite(e)),
                            (i = n?.state === _.Zb.RESOLVED ? n : null),
                            (r = t.ok ? t.body : null),
                            (s = r?.game_organization_join_failure_reason),
                            (l = r?.guild_join_status),
                            (0, a.e0)({
                                invite_code: e,
                                inviter_id: i?.inviterId,
                                character_mode:
                                    null != i ? _.Wy[o.A.getConfig(i.application.id).characterMode] : void 0,
                                eligible_characters: c.A.getCharacters(e)?.filter((e) => e.eligible).length,
                                join_status: null != r ? _.Ti[r.game_organization_join_status] : void 0,
                                join_failure_reason: null != s ? _.z1[s] : void 0,
                                guild_join_status: null != l ? _.gc[l] : void 0,
                                application_id: i?.application.id,
                                game_organization_id: i?.organization.id,
                                linked_guild_id: i?.guildId,
                            })
                        );
                    },
                },
            });
            return (
                n.game_organization_join_status === _.Ti.JOINED &&
                    s.h.dispatch({ type: "GAME_ORGANIZATION_INVITE_ACCEPT_SUCCESS", code: e }),
                n
            );
        } catch (e) {
            throw new l.A(e);
        }
    },
};
n.d(t, {}, { A: A });
