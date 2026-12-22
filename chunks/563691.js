r.d(t, {
    Wp: () => A,
    e_: () => v,
    jL: () => g,
    z9: () => h,
    cq: () => m,
    tT: () => p,
    Jr: () => f,
    dk: () => M,
    hU: () => y,
    hE: () => U,
    KH: () => T,
    pj: () => C,
    QK: () => G,
    Ce: () => b,
    as: () => V,
    Kz: () => I,
});
var i = r(390544),
    n = r(620632),
    E = r(73153),
    a = r(773669),
    o = r(287809),
    _ = r(129230),
    d = r(371794),
    s = r(814201),
    u = r(300643),
    c = r(24641);
function l(e) {
    return { id: e.id, name: e.name, countryCode: e.country_code, pingUrl: e.ping_url, enabled: e.enabled };
}
var S = r(628049),
    R = r(652215);
function h(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    if (t)
        return void setTimeout(() => {
            E.h.dispatch({
                type: "GAME_SERVER_FETCH_CATALOG_SUCCESS",
                guildId: e,
                catalog: u.q.reduce((e, t) => ((e[t.id] = t), e), {}),
            });
        }, 5e3);
    let r = o.default.getCurrentUser()?.isStaff() ?? !1;
    return (0, d.aP)({
        url: R.Rsh.STOREFRONT_COLLECTION_WITH_PRODUCTS(S.q4),
        query: {
            locale: a.default.locale,
            guild_id: e,
            include_unpublished_products: r,
            include_unpublished_collection: r,
        },
        oldFormErrors: !0,
        rejectWithError: (0, n.fT)(),
        retries: 2,
    }).then((t) => {
        let r = t.body.products.reduce((e, t) => {
            let r,
                i,
                n =
                    ((i =
                        (r = t.skus
                            .map((e) => {
                                let t = e.tenant_metadata.plan_features.map((e) => ({
                                    title: e.title,
                                    description: e.description,
                                }));
                                return {
                                    id: e.id,
                                    name: e.name,
                                    cost: e.tenant_metadata.boost_price,
                                    specifications: t,
                                };
                            })
                            .sort((e, t) => t.cost - e.cost)).length > 0
                            ? Math.min(...r.map((e) => e.cost))
                            : 0),
                    {
                        id: t.id,
                        name: t.name,
                        gameId: t.tenant_metadata?.guild_monetization?.game_server?.game_application_id ?? "",
                        provider: t.tenant_metadata?.guild_monetization?.game_server?.provider,
                        plans: r,
                        baseCost: i,
                        disabled: t.tenant_metadata?.guild_monetization?.game_server?.disabled,
                        early_access: t.tenant_metadata?.guild_monetization?.game_server?.early_access,
                        can_market: t.tenant_metadata?.guild_monetization?.game_server?.can_market,
                    });
            return ((e[n.id] = n), e);
        }, {});
        E.h.dispatch({ type: "GAME_SERVER_FETCH_CATALOG_SUCCESS", guildId: e, catalog: r });
    });
}
function m(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        r = arguments.length > 2 ? arguments[2] : void 0;
    return t
        ? (setTimeout(() => {
              E.h.dispatch({
                  type: "GAME_SERVER_FETCH_INSTANCES_SUCCESS",
                  guildId: e,
                  instances: u.L.reduce((e, t) => ((e[t.id] = t), e), {}),
              });
          }, 5e3),
          Promise.resolve())
        : n.Bo.get({ url: R.Rsh.GAME_SERVERS(e), rejectWithError: !0, retries: 2, signal: r }).then((t) => {
              if (null != t.body) {
                  let r = t.body.reduce((e, t) => ((e[t.id] = (0, c.A)(t)), e), {});
                  E.h.dispatch({ type: "GAME_SERVER_FETCH_INSTANCES_SUCCESS", guildId: e, instances: r });
              }
          });
}
function p(e, t) {
    return (0, d.aP)({
        url: R.Rsh.STOREFRONT_PRODUCT_BY_SKU_ID(t),
        query: { locale: a.default.locale },
        rejectWithError: !0,
        retries: 3,
    }).then((r) => {
        if (null != r.body) {
            let i = r.body.tenant_metadata?.guild_monetization?.game_server?.instructions.pc ?? [];
            E.h.dispatch({
                type: "GAME_SERVER_FETCH_GAME_INSTRUCTIONS_SUCCESS",
                guildId: e,
                skuId: t,
                instructions: i,
            });
        }
    });
}
function A(e, t) {
    e &&
        _.default.track(R.HAw.GAME_SERVER_HOSTING_THIRD_PARTY_CONSENT_ACCEPTED, {
            user_id: o.default.getCurrentUser()?.id,
            provider: t,
        });
}
function T() {
    E.h.dispatch({ type: "GAME_SERVER_REGION_PING_STATE_RESET" });
}
function G(e, t) {
    E.h.dispatch({ type: "GAME_SERVER_REGION_PING_STATE_UPDATE", pingUrl: e, state: t });
}
function g(e, t, r, i) {
    return n.Bo.post({
        url: R.Rsh.GUILD_POWERUP_TOGGLE(e, t),
        body: { game_server_name: r, game_server_region: i },
        rejectWithError: !0,
        oldFormErrors: !0,
    });
}
function C(e, t, r, i) {
    return n.Bo.patch({
        url: R.Rsh.GUILD_POWERUP_UPDATE(e, t),
        body: { game_server_name: i, sku_id: r },
        rejectWithError: !0,
        oldFormErrors: !0,
    });
}
function v(e, t, r) {
    return n.Bo.del({
        url: R.Rsh.GUILD_POWERUP_TOGGLE(e, t),
        query: { entitlement_id: r },
        rejectWithError: !0,
        oldFormErrors: !0,
    });
}
function f(e) {
    return n.Bo.get({ url: R.Rsh.GAME_SERVER_REGIONS(e), rejectWithError: !0, oldFormErrors: !0, retries: 3 }).then(
        (e) => {
            E.h.dispatch({
                type: "GAME_SERVER_FETCH_REGIONS_SUCCESS",
                regions: e.body.map(l).sort((e, t) => e.name.localeCompare(t.name)),
            });
        },
    );
}
function M() {
    return n.Bo.get({ url: R.Rsh.GAME_SERVER_MY_REGIONS, rejectWithError: !0, oldFormErrors: !0, retries: 3 }).then(
        (e) => {
            E.h.dispatch({
                type: "GAME_SERVER_FETCH_REGIONS_SUCCESS",
                regions: e.body.regions.map(l).sort((e, t) => e.name.localeCompare(t.name)),
                creationDisabled: !0 === e.body.creation_disabled,
            });
        },
    );
}
function y() {
    return n.Bo.get({ url: R.Rsh.GAME_SERVERS_ME, rejectWithError: !0, oldFormErrors: !0, retries: 3 }).then((e) => {
        let t = e.body;
        E.h.dispatch({
            type: "GAME_SERVER_FETCH_MY_SERVERS_SUCCESS",
            gameServers: t.game_servers ?? [],
            maxServers: t.max_game_servers,
        });
    });
}
function U(e) {
    let t = s.A.getGameServers().find((t) => t.subscription_id === e);
    null != t &&
        E.h.dispatch({ type: "GAME_SERVER_UPDATE", guildId: void 0, gameServer: { ...t, status: i.M.STARTING } });
}
function b(e, t) {
    let r = s.A.getGameServers().find((t) => t.subscription_id === e);
    return null == r
        ? Promise.resolve()
        : (E.h.dispatch({ type: "GAME_SERVER_UPDATE", guildId: void 0, gameServer: { ...r, name: t } }),
          n.Bo.patch({ url: R.Rsh.GAME_SERVER_ME(r.id), body: { name: t }, rejectWithError: !0 })
              .then(() => {
                  y().catch(() => {});
              })
              .catch((e) => {
                  throw (y().catch(() => {}), e);
              }));
}
function I(e) {
    let t = s.A.getGameServers().find((t) => t.id === e);
    return (
        null != t &&
            E.h.dispatch({ type: "GAME_SERVER_UPDATE", guildId: void 0, gameServer: { ...t, status: i.M.STARTING } }),
        n.Bo.post({ url: R.Rsh.GAME_SERVER_ME_WAKE(e), rejectWithError: !0 })
            .then((e) => {
                let t = e.body;
                E.h.dispatch({
                    type: "GAME_SERVER_UPDATE",
                    guildId: void 0,
                    gameServer: t.status === i.M.SLEEPING ? { ...t, status: i.M.STARTING } : t,
                });
            })
            .catch((e) => {
                throw (y().catch(() => {}), e);
            })
    );
}
function V(e, t) {
    return n.Bo.post({ url: R.Rsh.GAME_SERVER_WAKE(e, t), rejectWithError: !0 }).then((t) => {
        E.h.dispatch({ type: "GAME_SERVER_UPDATE_INSTANCE_SUCCESS", guildId: e, instance: (0, c.A)(t.body) });
    });
}
