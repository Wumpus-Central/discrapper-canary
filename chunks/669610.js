var n = i(620632),
    r = i(73153),
    l = i(627784),
    a = i(327891),
    o = i(951217),
    d = i(652215);
async function u(t) {
    if (null != t) {
        r.h.dispatch({ type: "GAME_ORGANIZATION_FETCH_START", guildId: t });
        try {
            let {
                    body: { game_organization: e, application: i, application_config: l },
                } = await n.Bo.get({ url: d.Rsh.GAME_ORGANIZATION(t), rejectWithError: !0 }),
                u = (0, o.p)(e),
                c = a.Ay.createFromServer(i);
            r.h.dispatch({
                type: "GAME_ORGANIZATION_FETCH_SUCCESS",
                gameOrganization: u,
                application: c,
                displayNoun: l?.display_noun ?? null,
            });
        } catch (i) {
            let e = new l.LG(i);
            throw (r.h.dispatch({ type: "GAME_ORGANIZATION_FETCH_FAILURE", guildId: t, error: e }), i);
        }
    }
}
i.d(
    e,
    {},
    {
        BB: async function (t) {
            try {
                let {
                    body: { game_organizations: e },
                } = await n.Bo.get({ url: d.Rsh.LINKABLE_GAME_ORGANIZATIONS(t), rejectWithError: !0 });
                return e.map(o.b);
            } catch (t) {
                throw new l.LG(t);
            }
        },
        Gt: u,
        s3: async function (t) {
            let { guildId: e, gameOrganizationId: i, applicationId: r, channelLinkChoices: a } = t;
            try {
                await n.Bo.put({
                    url: d.Rsh.GAME_ORGANIZATIONS,
                    body: { guild_id: e, game_organization_id: i, application_id: r, channel_link_options: a },
                    rejectWithError: !0,
                });
            } catch (t) {
                throw new l.LG(t);
            }
            try {
                await u(e);
            } catch {}
        },
        tV: async function (t) {
            let { gameOrganizationId: e, applicationId: i } = t;
            try {
                await n.Bo.del({
                    url: d.Rsh.GAME_ORGANIZATION_LINK(e),
                    query: { application_id: i },
                    rejectWithError: !0,
                });
            } catch (t) {
                throw new l.LG(t);
            }
        },
    },
);
