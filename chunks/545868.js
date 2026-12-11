var i = n(635377),
    r = n.n(i),
    a = n(620632),
    s = n(73153),
    l = n(778858),
    o = n(642133),
    d = n(652215);
let c = new (r())({ maxAge: 1e4 });
n.d(
    t,
    {},
    {
        L: async function (e) {
            o.A.shouldFetch(e) &&
                (await (async function (e) {
                    try {
                        s.h.dispatch({ type: "GUILD_ROLE_MEMBER_COUNT_FETCH_START", guildId: e });
                        let t = (await a.Bo.get({ url: d.Rsh.GUILD_ROLE_MEMBER_COUNTS(e), rejectWithError: !0 })).body;
                        s.h.dispatch({ type: "GUILD_ROLE_MEMBER_COUNT_FETCH_SUCCESS", guildId: e, roleMemberCount: t });
                    } catch (t) {
                        s.h.dispatch({ type: "GUILD_ROLE_MEMBER_COUNT_FETCH_FAILURE", guildId: e });
                    }
                })(e));
        },
        a: function (e, t) {
            let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                i = `${e}-${t}`;
            if (!n || null == c.get(i))
                return (
                    c.set(i, !0),
                    a.Bo.get({ url: d.Rsh.GUILD_ROLE_MEMBER_IDS(e, t), rejectWithError: (0, a.fT)() }).then(
                        (t) => (l.A.requestMembersById(e, t.body, !1), t.body.length),
                    )
                );
            return Promise.resolve(null);
        },
    },
);
