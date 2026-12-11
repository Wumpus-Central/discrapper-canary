var n = e(620632),
    a = e(73153),
    r = e(627784),
    o = e(327891),
    l = e(951217),
    d = e(652215);
(e(993304),
    e(157686),
    e.d(
        i,
        {},
        {
            BB: async function (t) {
                try {
                    let {
                        body: { game_organizations: i, application_config: e },
                    } = await n.Bo.get({ url: d.Rsh.LINKABLE_GAME_ORGANIZATIONS(t), rejectWithError: !0 });
                    return (
                        a.h.dispatch({
                            type: "LINKABLE_GAME_ORGANIZATIONS_FETCH_SUCCESS",
                            applicationId: t,
                            applicationConfig: e,
                        }),
                        i.map(l.b)
                    );
                } catch (t) {
                    throw new r.LG(t);
                }
            },
            Gt: async function (t) {
                if (null != t) {
                    a.h.dispatch({ type: "GAME_ORGANIZATION_FETCH_START", guildId: t });
                    try {
                        let {
                                body: { game_organization: i, application: e, application_config: r, game: A },
                            } = await n.Bo.get({ url: d.Rsh.GAME_ORGANIZATION(t), rejectWithError: !0 }),
                            u = (0, l.p)(i),
                            _ = o.Ay.createFromServer(e);
                        a.h.dispatch({
                            type: "GAME_ORGANIZATION_FETCH_SUCCESS",
                            gameOrganization: u,
                            application: _,
                            applicationConfig: r,
                            game: A,
                        });
                    } catch (e) {
                        let i = new r.LG(e);
                        throw (a.h.dispatch({ type: "GAME_ORGANIZATION_FETCH_FAILURE", guildId: t, error: i }), e);
                    }
                }
            },
            s3: async function (t) {
                let i,
                    { guildId: e, gameOrganizationId: o, applicationId: A, channelLinkChoices: u } = t;
                try {
                    ({ body: i } = await n.Bo.put({
                        url: d.Rsh.GAME_ORGANIZATIONS,
                        body: { guild_id: e, game_organization_id: o, application_id: A, channel_link_options: u },
                        rejectWithError: !0,
                    }));
                } catch (t) {
                    throw new r.LG(t);
                }
                try {
                    a.h.dispatch({
                        type: "GAME_ORGANIZATION_LINK_SUCCESS",
                        gameOrganization: (0, l.p)(i.game_organization),
                        applicationConfig: i.application_config,
                        game: i.game,
                    });
                } catch {}
            },
            tV: async function (t) {
                let { gameOrganizationId: i, applicationId: e } = t;
                try {
                    await n.Bo.del({
                        url: d.Rsh.GAME_ORGANIZATION_LINK(i),
                        query: { application_id: e },
                        rejectWithError: !0,
                    });
                } catch (t) {
                    throw new r.LG(t);
                }
            },
        },
    ));
