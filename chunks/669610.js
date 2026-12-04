var n = i(620632),
    l = i(73153),
    r = i(627784),
    a = i(327891),
    d = i(951217),
    o = i(652215);
async function u(e) {
    if (null != e) {
        l.h.dispatch({ type: "GAME_ORGANIZATION_FETCH_START", guildId: e });
        try {
            let {
                    body: { game_organization: t, application: i, application_config: r },
                } = await n.Bo.get({ url: o.Rsh.GAME_ORGANIZATION(e), rejectWithError: !0 }),
                u = (0, d.p)(t),
                A = a.Ay.createFromServer(i);
            l.h.dispatch({
                type: "GAME_ORGANIZATION_FETCH_SUCCESS",
                gameOrganization: u,
                application: A,
                displayNoun: r?.display_noun ?? null,
            });
        } catch (i) {
            let t = new r.LG(i);
            throw (l.h.dispatch({ type: "GAME_ORGANIZATION_FETCH_FAILURE", guildId: e, error: t }), i);
        }
    }
}
i.d(
    t,
    {},
    {
        BB: async function (e) {
            try {
                let {
                    body: { game_organizations: t },
                } = await n.Bo.get({ url: o.Rsh.LINKABLE_GAME_ORGANIZATIONS(e), rejectWithError: !0 });
                return t.map(d.b);
            } catch (e) {
                throw new r.LG(e);
            }
        },
        Gt: u,
        s3: async function (e) {
            let { guildId: t, gameOrganizationId: i, applicationId: l, channelLinkChoices: a } = e;
            try {
                await n.Bo.put({
                    url: o.Rsh.GAME_ORGANIZATIONS,
                    body: { guild_id: t, game_organization_id: i, application_id: l, channel_link_options: a },
                    rejectWithError: !0,
                });
            } catch (e) {
                throw new r.LG(e);
            }
            try {
                await u(t);
            } catch {}
        },
    },
);
