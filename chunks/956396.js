n.d(t, { A: () => m });
var i = n(855986),
    r = n(73153),
    a = n(598476),
    s = n(490035);
n(321073);
var l = n(770335);
function o(e) {
    let t = [],
        n = {},
        i = {};
    for (let r of e) if (null == n[r.id]) for (let e of (t.push(r), (n[r.id] = r), r.emojis)) i[e.id] = r.id;
    return { packs: t, packsById: n, packIdByEmojiId: i };
}
let d = { packs: [], packsById: {}, packIdByEmojiId: {}, fetchState: "NOT_FETCHED" },
    u = d,
    c = [],
    _ = !1,
    E = c,
    f = new Set();
function A() {
    return s.G.getConfig({ location: "emoji_pack_store" }, { autoTrackExposure: !1 }).enabled;
}
function h() {
    let e = _ ? u.packs.flatMap((e) => (e.available ? e.emojis.filter((e) => e.available) : [])) : c;
    f = new Set((E = e.length > 0 ? e : c).map((e) => e.id));
}
function I() {
    let e = A();
    return e !== _ && ((_ = e), h(), !0);
}
class p extends i.Ay.PersistedStore {
    static displayName = "EmojiPackStore";
    static persistKey = "EmojiPackStore";
    initialize(e) {
        ((u = { ...o(Array.isArray(e?.packs) ? e.packs : []), fetchState: "NOT_FETCHED" }),
            (_ = A()),
            h(),
            this.syncWith([a.A], I));
    }
    getState() {
        return { packs: u.packs };
    }
    getFetchState() {
        return u.fetchState;
    }
    getPacks() {
        return u.packs;
    }
    getIndexablePackEmojis() {
        return E;
    }
    isPackEmojiUsable(e) {
        return f.has(e.id);
    }
    getPack(e) {
        return u.packsById[e];
    }
    getPackForEmoji(e) {
        let t = u.packIdByEmojiId[e];
        return null != t ? u.packsById[t] : void 0;
    }
    getEmoji(e) {
        return this.getPackForEmoji(e)?.emojis.find((t) => t.id === e);
    }
}
let m = new p(r.h, {
    LOGOUT: function () {
        ((u = d), h());
    },
    EMOJI_PACKS_FETCH_START: function () {
        if ("FETCHING" === u.fetchState) return !1;
        u = { ...u, fetchState: "FETCHING" };
    },
    EMOJI_PACKS_FETCH_SUCCESS: function (e) {
        let { packs: t } = e;
        ((u = {
            ...o(
                t.map((e) => ({
                    id: e.id,
                    name: e.name,
                    description: e.description,
                    available: e.available,
                    representativeEmojiId: e.representative_emoji_id,
                    emojis: e.emojis.map((t) => {
                        var n;
                        return (
                            (n = e.id),
                            {
                                id: t.id,
                                packId: n,
                                name: t.name,
                                animated: t.animated,
                                require_colons: t.require_colons,
                                available: t.available,
                                managed: t.managed,
                                roles: t.roles,
                                type: l.i.PACK,
                            }
                        );
                    }),
                })),
            ),
            fetchState: "FETCHED",
        }),
            h());
    },
    EMOJI_PACKS_FETCH_FAIL: function () {
        u = { ...u, fetchState: "FAILED" };
    },
});
