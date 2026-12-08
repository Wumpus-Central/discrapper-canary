var i = n(582128),
    s = n(390544),
    a = n(855986),
    l = n(363487),
    r = n(129230),
    o = n(475669),
    u = n(652215);
n.d(
    e,
    {},
    {
        Ai: function (t, e, n, i) {
            r.default.track(u.HAw.GAME_SERVER_JOIN_CLICKED, {
                guild_id: t,
                game_id: e,
                game_name: n,
                game_server_id: i,
            });
        },
        ET: function (t) {
            let { gameApplicationId: e, buttonVariant: n } = t;
            r.default.track(u.HAw.IMPRESSION_GAME_SERVER_ACTIVITY_BUTTON, {
                game_application_id: e ?? null,
                button_variant: n,
            });
        },
        Jh: function (t) {
            let {
                guildId: e,
                productId: n,
                productName: i,
                skuId: s,
                planName: a,
                planCost: l,
                previousPlanCost: o,
                region: c,
                type: d,
            } = t;
            r.default.track(u.HAw.GAME_SERVER_SKU_SELECTED, {
                guild_id: e,
                product_id: n,
                product_name: i,
                sku_id: s,
                plan_name: a,
                plan_cost: l,
                previous_plan_cost: o,
                region: c,
                type: d,
            });
        },
        SX: function (t, e, n) {
            i.useEffect(() => {
                r.default.track(u.HAw.GAME_SERVER_SETTINGS_OPENED, { guild_id: t, game_server_id: e, type: n });
            }, [t, e, n]);
        },
        ed: function (t, e, n) {
            r.default.track(u.HAw.GAME_SERVER_COPY_IP_CLICKED, { guild_id: t, game_server_id: e, location: n });
        },
        f7: function (t, e) {
            r.default.track(u.HAw.GAME_SERVER_VIEW_GAME_PANEL_CLICKED, { guild_id: t, game_server_id: e });
        },
        ft: function (t, e) {
            i.useEffect(() => {
                r.default.track(u.HAw.GAME_SERVER_GAME_SELECT_OPENED, { guild_id: t, type: e });
            }, [t, e]);
        },
        oT: function (t, e, n, i) {
            r.default.track(u.HAw.GAME_SERVER_GAME_CLICKED, {
                guild_id: t,
                product_id: e,
                product_name: n,
                location: i,
            });
        },
        pK: function (t) {
            let { gameApplicationId: e, buttonVariant: n } = t;
            r.default.track(u.HAw.GAME_SERVER_ACTIVITY_BUTTON_CLICKED, {
                game_application_id: e ?? null,
                button_variant: n,
            });
        },
        tR: function (t) {
            let e = (0, l.A)(t),
                n = (0, a.bG)([o.A], () => o.A.getStateForGuild(t)),
                c = i.useRef(!1);
            i.useEffect(() => {
                if (n?.instances == null) return;
                let i = Object.values(n.instances).length,
                    a = Object.values(n.instances).filter((t) => t.status === s.M.ONLINE).length;
                c.current ||
                    ((c.current = !0),
                    r.default.track(u.HAw.IMPRESSION_GAME_SERVERS_TAB_VIEWED, {
                        guild_id: t,
                        is_admin: e,
                        num_game_servers: i,
                        num_game_servers_online: a,
                        num_game_servers_offline: i - a,
                    }));
            }, [t, e, n?.instances]);
        },
        wN: function (t, e, n) {
            i.useEffect(() => {
                r.default.track(u.HAw.OPEN_MODAL, {
                    type: "game_servers_perk_clicked",
                    guild_id: t,
                    location: n,
                    location_stack: e,
                });
            }, [t, e, n]);
        },
    },
);
