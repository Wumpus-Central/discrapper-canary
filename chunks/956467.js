var r = s(954687),
    a = s(409037),
    i = s(768570),
    n = s(652215);
class l extends a.c {
    createRequestPayload(e) {
        let { searchQuery: t, searchTabs: s, getLimit: r, pagination: a, trackExactTotalHits: n } = e,
            { include_nsfw: l, channel_id: c, search_session_id: u, search_query_id: d, ...h } = t,
            o = {
                include_nsfw: l,
                channel_ids: c,
                tabs: {},
                track_exact_total_hits: n,
                search_session_id: u,
                search_query_id: d,
            };
        return (
            s.forEach((e) => {
                let t = r(e),
                    s = i.B7[e],
                    n = null != s ? i.su[s] : {};
                o.tabs[e] = { ...i.us, ...n, ...h, ...a, limit: t };
            }),
            o
        );
    }
    createWithPayload(e) {
        let { searchContext: t, searchQuery: s, searchTabs: a, getLimit: i, pagination: l, trackExactTotalHits: c } = e,
            u = this.createRequestPayload({
                searchQuery: s,
                searchTabs: a,
                getLimit: i,
                pagination: l,
                trackExactTotalHits: c,
            });
        switch (t.type) {
            case n.I4_.GUILD:
            case n.I4_.GUILD_CHANNEL:
            case n.I4_.THREAD:
                return new r.DX(t.guildId, t.type, s, u);
            case n.I4_.CHANNEL:
                return new r.DX(t.channelId, t.type, s, u);
            case n.I4_.DMS:
                return new r.DX(t.type, t.type, s, u);
            default:
                throw Error(`[SearchFetchManager] Unsupported search context type: ${t.type}`);
        }
    }
    create(e) {
        let {
            id: t,
            searchContext: s,
            searchQuery: r,
            searchTabs: a,
            getLimit: i,
            pagination: n,
            trackExactTotalHits: l,
        } = e;
        this.cancel(t);
        let c = this.createWithPayload({
            searchContext: s,
            searchQuery: r,
            searchTabs: a,
            getLimit: i,
            pagination: n,
            trackExactTotalHits: l,
        });
        return (this.set(t, c), c);
    }
}
let c = new l();
s.d(t, {}, { A: c });
