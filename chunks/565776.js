n.d(t, { A: () => g });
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
    f = !1,
    C = null,
    I = [];
function p() {
    I = Object.values(c).filter((e) => e.reasons.some((e) => e.platform_type === d.fg2.STEAM));
}
function T(e) {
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
function A() {
    ((C = null), (c = {}), (I = []), (S = 0), (E = !1), (_ = !1), (h = !1), (f = !1));
}
class N extends l.Ay.Store {
    static displayName = "FriendSuggestionStore";
    initialize() {
        this.waitFor(o.default);
    }
    getSteamSuggestions() {
        return I;
    }
    hasLoaded() {
        return h;
    }
    hasFetchError() {
        return f;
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
let g = new N(a.h, {
    CONNECTION_OPEN: function (e) {
        (A(),
            (h = 0 === (S = e.friendSuggestionCount)),
            S > 0
                ? ((_ = !0), !E && _ && ((E = !0), (_ = !1), u.A.fetch()))
                : (function () {
                      arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  })());
    },
    LOGOUT: A,
    LOAD_FRIEND_SUGGESTIONS: function (e) {
        ((C = e.requestId), (E = !0), (f = !1));
    },
    FRIEND_SUGGESTION_CREATE: function (e) {
        let t = T(e.suggestion);
        (null == c[t.key] && S++, (c = { ...c, [t.key]: t }), p());
    },
    FRIEND_SUGGESTION_DELETE: function (e) {
        ((S = Math.max(0, --S)), delete c[e.suggestedUserId], p());
    },
    LOAD_FRIEND_SUGGESTIONS_SUCCESS: function (e) {
        var t;
        if (null != e.requestId) {
            if (e.requestId !== C) return !1;
            C = null;
        }
        ((E = !1),
            (h = !0),
            (f = !1),
            (t = e.suggestions),
            (c = r()
                .chain(t)
                .map((e) => T(e))
                .keyBy((e) => e.key)
                .value()),
            p(),
            (S = r().keys(c).length));
    },
    LOAD_FRIEND_SUGGESTIONS_FAILURE: function (e) {
        if (null != e.requestId) {
            if (e.requestId !== C) return !1;
            C = null;
        }
        ((E = !1), (f = !0));
    },
});
