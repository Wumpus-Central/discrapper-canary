n.d(t, { A: () => o });
var i = n(855986),
    s = n(73153);
let a = 12 * n(927813).A.Millis.HOUR,
    r = new Map(),
    h = !1,
    c = Object.freeze({ channelAffinities: [], lastFetched: 0 }),
    A = { ...c };
function l() {
    r = new Map(A.channelAffinities.map((e) => [e.channelId, e]));
}
class f extends i.Ay.PersistedStore {
    static displayName = "ChannelAffinitiesV2Store";
    static persistKey = "ChannelAffinitiesStoreV2";
    initialize(e) {
        null != e && ((A.channelAffinities = e.channelAffinities), (A.lastFetched = e.lastFetched), l());
    }
    shouldFetch() {
        if (!h) return Date.now() - A.lastFetched > a;
    }
    isFetching() {
        return h;
    }
    getChannelAffinities() {
        return A.channelAffinities;
    }
    getChannelAffinitiesMap() {
        return r;
    }
    getChannelAffinity(e) {
        return r.get(e);
    }
    compare(e, t) {
        return (r.get(t)?.score ?? 0) - (r.get(e)?.score ?? 0);
    }
    getState() {
        return A;
    }
}
let o = new f(s.h, {
    LOAD_CHANNEL_AFFINITIES_V2: function () {
        h = !0;
    },
    LOAD_CHANNEL_AFFINITIES_V2_SUCCESS: function (e) {
        let { affineChannels: t } = e;
        ((A.lastFetched = Date.now()), (h = !1), (A.channelAffinities = t), l());
    },
    LOAD_CHANNEL_AFFINITIES_V2_FAILURE: function () {
        h = !1;
    },
    LOGOUT: function () {
        ((A = { ...c }), (r = new Map()), (h = !1));
    },
});
