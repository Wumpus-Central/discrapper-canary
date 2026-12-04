var i = n(435558),
    r = n(626584),
    a = n(54546);
let s = ["post", "carousel", "server_row", "game_card"],
    l = /[\s:\x00-\x1f\x7f]/u,
    o = new r.A("WaterwheelsCardParser");
function d(e) {
    return (0, i.isPlainObject)(e);
}
function c(e, t) {
    if (0 === t.length || l.test(t)) return !1;
    let n = `${t}:`,
        i = e.slice(n.length);
    return e.startsWith(n) && i.length > 0 && !l.test(i);
}
function u(e) {
    if (!d(e.value)) return !1;
    switch (e.type) {
        case a.Y.JOIN_GUILD:
        case a.Y.OPEN_GUILD:
            return "string" == typeof e.value.guild_id;
        case a.Y.OPEN_GAME:
            return "string" == typeof e.value.game_id;
        case a.Y.OPEN_CONNECTION:
            return "string" == typeof e.value.provider;
        case a.Y.OPEN_URI:
            return "string" == typeof e.value.url;
        case a.Y.OPEN_NUDGE:
            return "enable_notifications" === e.value.nudge;
        default:
            return !1;
    }
}
function _(e) {
    let { guild_id: t, icon_url: n, banner_url: i, online: r, members: a, description: s, partnered: l, ...o } = e;
    return {
        ...o,
        guildId: t,
        iconUrl: n,
        bannerUrl: "string" == typeof i ? i : null,
        description: "string" == typeof s ? s : null,
        partnered: !0 === l,
        online: Number(r),
        members: Number(a),
    };
}
function E(e) {
    let { game_id: t, cover_url: n, server: i, description: r, hero_url: a, l30_rank: s, ...l } = e;
    return {
        ...l,
        gameId: t,
        description: "string" == typeof r && "" !== r.trim() ? r : null,
        heroUrl: "string" == typeof a ? a : null,
        l30Rank: "number" == typeof s && Number.isSafeInteger(s) && s > 0 ? s : null,
        coverUrl: n,
        server: null == i ? null : _(i),
    };
}
function A(e) {
    return (o.warn(`Rejected Waterwheels card: ${e}`), { ok: !1, reason: e });
}
n.d(
    t,
    {},
    {
        FM: ["server", "game", "connection"],
        br: function (e) {
            try {
                if (
                    !d(e) ||
                    "string" != typeof e.id ||
                    "string" != typeof e.type ||
                    !c(e.id, e.type) ||
                    !d(e.layout) ||
                    !Array.isArray(e.actions)
                )
                    return A("invalid_card");
                if (!s.includes(e.layout.type)) return A("unknown_layout");
                if (!e.actions.every((e) => d(e) && Object.values(a.Y).includes(e.type))) return A("unknown_action");
                if (void 0 !== e.client_eligibility && "notifications_permission" !== e.client_eligibility)
                    return A("unknown_eligibility");
                if (!e.actions.every(u)) return A("invalid_card");
                return {
                    ok: !0,
                    card: {
                        id: e.id,
                        type: e.type,
                        layout: (function (e) {
                            switch (e.type) {
                                case "server_row":
                                    return _(e);
                                case "post": {
                                    let { image_url: t, action_label: n, game_id: i, ...r } = e;
                                    return {
                                        ...r,
                                        imageUrl: t,
                                        actionLabel: n,
                                        gameId: "string" == typeof i ? i : null,
                                    };
                                }
                                case "game_card": {
                                    let t = e.attribution;
                                    return {
                                        type: "game_card",
                                        card: E(e.card),
                                        reason: e.reason,
                                        attribution:
                                            d(t) && "similar" === t.kind && "string" == typeof t.game_id
                                                ? { kind: "similar", gameId: t.game_id }
                                                : void 0,
                                    };
                                }
                                case "carousel": {
                                    let { header: t, items: n, ...i } = e;
                                    return {
                                        ...i,
                                        header: { title: t.title, subtitle: t.subtitle, iconUrl: t.icon_url },
                                        items: n.map(E),
                                    };
                                }
                            }
                        })(e.layout),
                        actions: e.actions,
                        clientEligibility: e.client_eligibility ?? null,
                    },
                };
            } catch {
                return A("invalid_card");
            }
        },
        lH: c,
        oF: function (e) {
            return (
                ("server" === e.type && "server_row" === e.layout.type) ||
                ("game" === e.type && "game_card" === e.layout.type) ||
                ("connection" === e.type && "post" === e.layout.type)
            );
        },
    },
);
