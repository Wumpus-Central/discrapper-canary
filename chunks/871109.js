u(321073);
var i,
    d = u(855986),
    l = u(713402),
    n = u(73153),
    r = u(927813),
    c = u(661191),
    o =
        (((i = {})[(i.NOT_FETCHED = 0)] = "NOT_FETCHED"),
        (i[(i.FETCHING = 1)] = "FETCHING"),
        (i[(i.FETCHED = 2)] = "FETCHED"),
        i);
let s = {},
    _ = {},
    E = {},
    C = {},
    T = 0,
    D = {},
    a = 10 * r.A.Millis.MINUTE;
function U(t) {
    return `guild:${t}`;
}
function G(t) {
    return `guild:${t}:published`;
}
let F = new l.J(
        (t) => {
            let e = [U(t.guild_id)];
            return (t.published && e.push(G(t.guild_id)), e);
        },
        (t) => {
            let e;
            return ((e = c.default.extractTimestamp(t.id)), t.published ? -e : -e + 1e12);
        },
    ),
    P = [];
function f(t) {
    D[t] = ++T;
}
function h(t) {
    let e = F.get(t);
    (F.delete(t), null != e && f(e.guild_id));
}
class g extends d.Ay.Store {
    static displayName = "GuildProductsStore";
    getGuildProductsForGuildFetchState(t) {
        return s[t] ?? 0;
    }
    hasLoadedGuildProductsForGuild(t) {
        return !0 === C[t];
    }
    getGuildProductsRevision(t) {
        return D[t] ?? 0;
    }
    getGuildProduct(t) {
        return F.get(t);
    }
    getGuildProductsForGuild(t, e) {
        let { publishedOnly: u } = e;
        return null == t ? P : F.values(u ? G(t) : U(t));
    }
    getGuildProductFetchState(t) {
        return _[t] ?? 0;
    }
    isGuildProductsCacheExpired(t) {
        return Date.now() - (E[t] ?? 0) > a;
    }
}
let I = new g(n.h, {
    CONNECTION_OPEN: function () {
        (F.clear(), (s = {}), (_ = {}), (E = {}), (C = {}), (D = {}));
    },
    GUILD_PRODUCTS_FETCH: function (t) {
        let { guildId: e } = t;
        ((s[e] = 1),
            (C[e] = !1),
            [...F.values(U(e))].forEach((t) => {
                F.delete(t.id);
            }),
            f(e));
    },
    GUILD_PRODUCTS_FETCH_SUCCESS: function (t) {
        let { guildId: e, products: u } = t;
        ((s[e] = 2),
            (E[e] = Date.now()),
            (C[e] = !0),
            u.forEach((t) => {
                (F.set(t.id, t), (_[t.id] = 2));
            }),
            f(e));
    },
    GUILD_PRODUCTS_FETCH_FAILURE: function (t) {
        let { guildId: e } = t;
        ((s[e] = 2), (C[e] = !1));
    },
    GUILD_PRODUCT_CREATE: function (t) {
        let { product: e } = t;
        (F.set(e.id, e), f(e.guild_id));
    },
    GUILD_PRODUCT_UPDATE: function (t) {
        let { product: e } = t;
        (F.set(e.id, e), f(e.guild_id));
    },
    GUILD_PRODUCT_DELETE: function (t) {
        let { productId: e } = t;
        h(e);
    },
    GUILD_PRODUCT_FETCH: function (t) {
        let { productId: e } = t;
        _[e] = 1;
    },
    GUILD_PRODUCT_FETCH_SUCCESS: function (t) {
        let { product: e } = t;
        ((_[e.id] = 2), F.set(e.id, e), f(e.guild_id));
    },
    GUILD_PRODUCT_FETCH_FAILURE: function (t) {
        let { productId: e, error: u } = t;
        ((_[e] = 2), 404 === u.status && h(e));
    },
});
u.d(e, {}, { A: I, e: o });
