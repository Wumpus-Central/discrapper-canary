var i = r(855986),
    n = r(73153);
r(628049);
let E = [],
    a = 5;
function o(e, t) {
    return null != e.subscription_id || t?.subscription_id == null ? e : { ...e, subscription_id: t.subscription_id };
}
function _(e) {
    let { guildId: t, gameServer: r } = e;
    null != t ||
        (E = -1 === E.findIndex((e) => e.id === r.id) ? [...E, r] : E.map((e) => (e.id === r.id ? o(r, e) : e)));
}
class d extends i.Ay.Store {
    static displayName = "OwnedGameServersStore";
    getGameServers() {
        return E;
    }
    getMaxServers() {
        return a;
    }
}
let s = new d(n.h, {
    LOGOUT: function () {
        ((E = []), (a = 5));
    },
    GAME_SERVER_FETCH_MY_SERVERS_SUCCESS: function (e) {
        let { gameServers: t, maxServers: r } = e;
        ((E = t.map((e) =>
            o(
                e,
                E.find((t) => t.id === e.id),
            ),
        )),
            (a = r ?? 5));
    },
    GAME_SERVER_CREATE: _,
    GAME_SERVER_UPDATE: _,
    GAME_SERVER_DELETE: function (e) {
        let { guildId: t, gameServerId: r } = e;
        null == t && (E = E.filter((e) => e.id !== r));
    },
});
r.d(t, {}, { A: s });
