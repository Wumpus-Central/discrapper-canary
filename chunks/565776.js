n.d(t, { A: () => L });
var i = n(435558),
    r = n.n(i),
    l = n(855986),
    a = n(73153),
    s = n(619019),
    o = n(287809),
    u = n(38910),
    d = n(652215);
let c = {},
    S = 0,
    E = !1,
    _ = !1,
    h = !1,
    C = !1,
    f = null,
    I = [],
    p = {},
    A = null,
    T = p;
function g() {
    I = Object.values(c).filter((e) => e.reasons.some((e) => e.platform_type === d.fg2.STEAM));
}
function N(e) {
    let t = null != e.contact_names && e.contact_names.length >= 2 ? e.contact_names.slice(0, 2) : [];
    return {
        key: e.suggested_user.id,
        name: r().first(e.reasons)?.name,
        user: new s.A(e.suggested_user),
        mutualFriendsCount: e.mutual_friends_count,
        contactNames: t,
        reasons: e.reasons,
    };
}
function m() {
    ((f = null), (c = {}), (I = []), (A = null), (T = p), (S = 0), (E = !1), (_ = !1), (h = !1), (C = !1));
}
class O extends l.Ay.Store {
    static displayName = "FriendSuggestionStore";
    initialize() {
        this.waitFor(o.default);
    }
    getSteamSuggestions() {
        return I;
    }
    getSteamMatches(e) {
        return e === A ? T : p;
    }
    hasLoaded() {
        return h;
    }
    hasFetchError() {
        return C;
    }
    isFetching() {
        return E;
    }
    getSuggestionCount() {
        return S;
    }
    getSuggestions() {
        return Object.entries(c).map((e) => {
            let [t, n] = e;
            return n;
        });
    }
    getSuggestion(e) {
        return c[e];
    }
}
let L = new O(a.h, {
    CONNECTION_OPEN: function (e) {
        (m(),
            (h = 0 === (S = e.friendSuggestionCount)),
            S > 0
                ? ((_ = !0), !E && _ && ((E = !0), (_ = !1), u.A.fetch()))
                : (function () {
                      arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  })());
    },
    LOGOUT: m,
    STEAM_FRIEND_MATCHES_SUCCESS: function (e) {
        if (o.default.getCurrentUser()?.id !== e.userId) return !1;
        ((A = e.accountId), (T = Object.fromEntries(e.matches.map((e) => [e.suggested_user_id, e]))));
    },
    LOAD_FRIEND_SUGGESTIONS: function (e) {
        ((f = e.requestId), (E = !0), (C = !1));
    },
    FRIEND_SUGGESTION_CREATE: function (e) {
        let t = N(e.suggestion);
        (null == c[t.key] && S++, (c = { ...c, [t.key]: t }), g());
    },
    FRIEND_SUGGESTION_DELETE: function (e) {
        ((S = Math.max(0, --S)), delete c[e.suggestedUserId], g());
    },
    LOAD_FRIEND_SUGGESTIONS_SUCCESS: function (e) {
        var t;
        if (null != e.requestId) {
            if (e.requestId !== f) return !1;
            f = null;
        }
        ((E = !1),
            (h = !0),
            (C = !1),
            (t = e.suggestions),
            (c = r()
                .chain(t)
                .map((e) => N(e))
                .keyBy((e) => e.key)
                .value()),
            g(),
            (S = r().keys(c).length));
    },
    LOAD_FRIEND_SUGGESTIONS_FAILURE: function (e) {
        if (null != e.requestId) {
            if (e.requestId !== f) return !1;
            f = null;
        }
        ((E = !1), (C = !0));
    },
});
