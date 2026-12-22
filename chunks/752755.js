var i,
    s = n(855986),
    o = n(73153),
    l =
        (((i = {})[(i.NOT_FETCHED = 0)] = "NOT_FETCHED"),
        (i[(i.FETCHING = 1)] = "FETCHING"),
        (i[(i.FETCHED = 2)] = "FETCHED"),
        (i[(i.FAILED = 3)] = "FAILED"),
        i);
let r = {},
    u = {};
class a extends s.Ay.Store {
    static displayName = "MediaPostEmbedStore";
    getMediaPostEmbed(e) {
        if (null != e) return r[e];
    }
    getEmbedFetchState(e) {
        return u[e] ?? 0;
    }
    getMediaPostEmbeds() {
        return r;
    }
}
let c = new a(o.h, {
    CONNECTION_OPEN: function () {
        ((r = {}), (u = {}));
    },
    MEDIA_POST_EMBED_FETCH: function (e) {
        let { threadId: t } = e;
        u[t] = 1;
    },
    MEDIA_POST_EMBED_FETCH_SUCCESS: function (e) {
        let { threadId: t, mediaPostEmbed: n } = e;
        ((r = { ...r, [t]: n }), (u[t] = 2));
    },
    MEDIA_POST_EMBED_FETCH_FAILURE: function (e) {
        let { threadId: t } = e;
        u[t] = 3;
    },
    LOGOUT: function (e) {
        e.isSwitchingAccount || ((r = {}), (u = {}));
    },
});
n.d(t, {}, { A: c, e: l });
