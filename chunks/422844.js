var a = n(284009),
    s = n.n(a),
    l = n(196765),
    r = n(371444),
    i = n(392421),
    h = n(602137),
    g = n(121894),
    u = n(855986),
    S = n(847490),
    o = n(734057),
    C = n(167093),
    T = n(679804);
let d = new Set(),
    c = { layoutType: r.C.LIST, sortOrder: h.T.CREATION_DATE, tagFilter: d, tagSetting: i.n.MATCH_SOME };
class p {
    set;
    get;
    channelStates = {};
    constructor(t, e) {
        ((this.set = t), (this.get = e));
    }
    setChannelState = (t, e) => {
        let n = this.get(),
            a = this.getChannelState(t),
            s = { ...n.channelStates };
        ((s[t] = { ...a, ...e }), T.A.setLayout(t, s[t].layoutType), (0, g.r)(() => this.set({ channelStates: s })));
    };
    getChannelState = (t) => {
        if (null == t) return c;
        let { channelStates: e } = this.get(),
            n = e[t];
        if (null == n) {
            let e = o.A.getChannel(t);
            (s()(null != e, "[Forum Channel Store] The channel should not be missing."),
                (n = {
                    layoutType: (0, C.A)(e),
                    sortOrder: e.getDefaultSortOrder(),
                    tagFilter: d,
                    tagSetting: e.getDefaultTagSetting(),
                }));
        }
        return n;
    };
    toggleTagFilter = (t, e) => {
        let n = new Set(this.getChannelState(t).tagFilter);
        (n.has(e) ? n.delete(e) : n.add(e), this.setTagFilter(t, n));
    };
    setTagFilter = (t, e) => {
        (this.setChannelState(t, { tagFilter: e }), T.A.setFilterTagIds(e));
    };
    setSortOrder = (t, e) => {
        (this.setChannelState(t, { sortOrder: e }), T.A.setSortOrder(e));
    };
    setLayoutType = (t, e) => {
        this.setChannelState(t, { layoutType: e });
    };
    setTagSetting = (t, e) => {
        (this.setChannelState(t, { tagSetting: e }), T.A.setTagSetting(e));
    };
}
let A = (0, l.v)((t, e) => new p(t, e));
n.d(
    e,
    {},
    {
        R: function (t) {
            let e = A(),
                n = (0, S.A)(),
                a = (0, u.bG)([o.A], () => o.A.getChannel(t));
            if (null == a) return c;
            let s = e.getChannelState(t);
            return a.isGameInvitesChannel() && !n ? { ...s, layoutType: r.C.GRID } : s;
        },
        p: function () {
            return A;
        },
    },
);
