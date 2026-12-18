var i = n(499979),
    r = n(73153),
    a = n(73825),
    s = n(149468),
    l = n(669815),
    o = n(129230),
    d = n(927813),
    u = n(695825),
    c = n(652215);
async function _(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        i = await u.WV(e, t, n);
    return (r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_UPDATE_GROUP_LISTING", listing: i }), i);
}
n.d(
    t,
    {},
    {
        DO: async function (e, t) {
            let n = await u.ux(e, t);
            r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_UPDATE_SUBSCRIPTIONS_SETTINGS", settings: n });
        },
        H7: async function (e, t, n) {
            (await u.wJ(e, t, n), r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_DELETE_LISTING", listingId: n }));
        },
        J1: async function (e, t, n) {
            let i = await u.D7(e, t, n);
            r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_UPDATE_SUBSCRIPTION_TRIAL", subscriptionTrial: i });
        },
        J4: async function (e, t) {
            let n = await u.aC(e, t);
            return (r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_UPDATE_GROUP_LISTING", listing: n }), n);
        },
        K0: async function (e) {
            let { guildId: t, groupListingId: n, data: i, analyticsContext: a, onBeforeDispatchNewListing: l } = e,
                d = await u.DQ(t, n, i);
            return (
                o.default.track(c.HAw.ROLE_SUBSCRIPTION_LISTING_CREATED, {
                    role_subscription_listing_id: d.id,
                    role_subscription_group_listing_id: n,
                    template_name: a.templateCategory,
                    has_change_from_template: a.hasChangeFromTemplate,
                    ...(0, s.H$)(t),
                }),
                await _(t, n, { includeArchivedListings: !0 }),
                l?.(d),
                r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_UPDATE_LISTING", listing: d }),
                d
            );
        },
        LJ: async function (e) {
            let { signal: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                n = !1;
            for (let a = 0; a < 3; a++)
                try {
                    if (t?.aborted)
                        return void r.h.dispatch({
                            type: "GUILD_ROLE_SUBSCRIPTIONS_FETCH_RESTRICTIONS_ABORTED",
                            guildId: e,
                        });
                    r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_FETCH_RESTRICTIONS", guildId: e });
                    let { restrictions: i } = await u.iG(e, { signal: t });
                    (r.h.dispatch({
                        type: "GUILD_ROLE_SUBSCRIPTIONS_FETCH_RESTRICTIONS_SUCCESS",
                        guildId: e,
                        restrictions: i ?? [],
                    }),
                        (n = !0));
                    break;
                } catch (e) {
                    await (0, i.yy)((a + 1) * d.A.Millis.SECOND);
                }
            n || r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_FETCH_RESTRICTIONS_FAILURE", guildId: e });
        },
        W5: async function (e) {
            let t = await u.b3(e);
            r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_UPDATE_SUBSCRIPTIONS_SETTINGS", settings: t });
        },
        WA: async function (e) {
            let { includeSoftDeleted: t = !0, countryCode: n } =
                arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_FETCH_LISTINGS", guildId: e });
            try {
                let [i, a, s] = await Promise.all([
                        u.z9(e, { includeSoftDeleted: t, countryCode: n }),
                        u.b3(e),
                        u.AE(e),
                        (0, l.hP)(),
                    ]),
                    o = i.flatMap((e) => e.benefit_channels ?? []);
                r.h.dispatch({
                    type: "GUILD_ROLE_SUBSCRIPTIONS_FETCH_LISTINGS_SUCCESS",
                    guildId: e,
                    groupListings: i,
                    benefitChannels: o,
                    settings: a,
                    subscriptionTrials: s,
                });
            } catch (t) {
                r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_FETCH_LISTINGS_FAILURE", guildId: e });
            }
        },
        _R: async function (e) {
            r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_FETCH_LISTING_FOR_PLAN", planId: e });
            let t = await u.Nb(e);
            for (let n of (r.h.dispatch({
                type: "GUILD_ROLE_SUBSCRIPTIONS_FETCH_LISTING_FOR_PLAN_SUCCESS",
                groupListing: t,
            }),
            t.subscription_listings ?? []))
                n.subscription_plans[0].id === e && (await a.ur(n.id, void 0, void 0, !0));
        },
        mK: async function (e, t, n) {
            let i = await u.PC(e, t, n);
            r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_UPDATE_LISTING", listing: i });
        },
        vW: async function (e) {
            let { guildId: t, listingId: n, groupListingId: i, data: a } = e,
                s = await u.qt(t, i, n, a);
            return (
                r.h.dispatch({ type: "GUILD_ROLE_SUBSCRIPTIONS_UPDATE_LISTING", listing: s }),
                await _(t, i, { includeArchivedListings: !0 }),
                s
            );
        },
    },
);
