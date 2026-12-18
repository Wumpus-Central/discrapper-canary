var i = n(620632),
    r = n(73153),
    l = n(287809),
    a = n(652215);
let s = 0;
n.d(
    t,
    {},
    {
        A: {
            cacheSteamMatches: (e, t, n) =>
                r.h.dispatch({ type: "STEAM_FRIEND_MATCHES_SUCCESS", userId: e, accountId: t, matches: n }),
            async fetch() {
                let e = ++s,
                    t = l.default.getCurrentUser()?.id;
                await r.h.dispatch({ type: "LOAD_FRIEND_SUGGESTIONS", requestId: e });
                try {
                    let n = await i.Bo.get({ url: a.Rsh.FRIEND_SUGGESTIONS, rejectWithError: !0 });
                    if (e !== s || l.default.getCurrentUser()?.id !== t) return;
                    await r.h.dispatch({ type: "LOAD_FRIEND_SUGGESTIONS_SUCCESS", suggestions: n.body, requestId: e });
                } catch (n) {
                    if (e !== s || l.default.getCurrentUser()?.id !== t) return;
                    await r.h.dispatch({ type: "LOAD_FRIEND_SUGGESTIONS_FAILURE", requestId: e });
                }
            },
            ignore(e) {
                i.Bo.del({ url: a.Rsh.FRIEND_SUGGESTION(e), rejectWithError: !0 });
            },
        },
    },
);
