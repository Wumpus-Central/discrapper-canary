n(938796);
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(544743),
    o = n(95701),
    d = n(46653);
let u = {},
    c = new l.Ay(),
    _ = new Set();
function E(e) {
    u = r()(u)
        .reject((t) => t.guildId === e)
        .keyBy("threadId")
        .value();
}
function f(e) {
    e.threads?.forEach(A);
}
function A(e) {
    o.A_.has(e.type) &&
        null != e.member &&
        ((u[e.id] = {
            threadId: e.id,
            guildId: e.guild_id,
            flags: e.member.flags,
            muted: e.member.muted,
            muteConfig: e.member.muteConfig,
            joinTimestamp: new Date(e.member.joinTimestamp),
        }),
        h(e.id));
}
function h(e) {
    let t = u[e];
    (c.clearTimer(e),
        !0 === t.muted
            ? ((_ = new Set(_)).add(e),
              c.setTimer(e, t.muteConfig, () => {
                  ((u[e].muted = !1), (_ = new Set(_)).delete(e), g.emitChange());
              }) && ((u[e].muted = !1), (_ = new Set(_)).delete(e)))
            : (_ = new Set(_)).delete(e));
}
function I(e) {
    let { guildId: t, members: n } = e;
    null != t &&
        null != n &&
        n.forEach((e) => {
            ((u[e.id] = {
                threadId: e.id,
                guildId: t,
                flags: e.flags,
                muted: e.muted,
                muteConfig: e.muteConfig,
                joinTimestamp: new Date(e.joinTimestamp),
            }),
                h(e.id));
        });
}
function p(e) {
    let { guildId: t, data: n } = e;
    null != t &&
        n.forEach((e) => {
            let { members: n } = e;
            n.forEach((e) => {
                ((u[e.id] = {
                    threadId: e.id,
                    guildId: t,
                    flags: e.flags,
                    muted: e.muted,
                    muteConfig: e.muteConfig,
                    joinTimestamp: new Date(e.joinTimestamp),
                }),
                    h(e.id));
            });
        });
}
class m extends a.Ay.Store {
    initialize() {
        this.waitFor(d.default);
    }
    static displayName = "JoinedThreadsStore";
    hasJoined(e) {
        return e in u;
    }
    joinTimestamp(e) {
        return u[e]?.joinTimestamp;
    }
    flags(e) {
        return u[e]?.flags;
    }
    getInitialOverlayState() {
        return Object.values(u);
    }
    getMuteConfig(e) {
        return u[e]?.muteConfig;
    }
    getMutedThreads() {
        return _;
    }
    isMuted(e) {
        return _.has(e);
    }
}
let g = new m(s.h, {
    CONNECTION_OPEN: function (e) {
        (c.reset(),
            (_ = new Set()),
            (u = {}),
            e.guilds.forEach((e) => {
                f(e);
            }));
    },
    OVERLAY_INITIALIZE: function (e) {
        let { joinedThreads: t } = e;
        u = r()(t)
            .map((e) => ({ ...e, joinTimestamp: new Date(e.joinTimestamp) }))
            .keyBy("threadId")
            .value();
    },
    GUILD_CREATE: function (e) {
        let { guild: t } = e;
        (E(t.id), f(t));
    },
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        E(t.id);
    },
    THREAD_CREATE: function (e) {
        let { channel: t } = e;
        A(t);
    },
    THREAD_LIST_SYNC: I,
    SEARCH_MESSAGES_SUCCESS: p,
    MOD_VIEW_SEARCH_MESSAGES_SUCCESS: p,
    LOAD_THREADS_SUCCESS: I,
    LOAD_ARCHIVED_THREADS_SUCCESS: I,
    THREAD_DELETE: function (e) {
        let { channel: t } = e;
        if (!(t.id in u)) return !1;
        ((u = { ...u }), delete u[t.id]);
    },
    THREAD_MEMBER_UPDATE: function (e) {
        if (d.default.getId() !== e.userId) return !1;
        ((u[e.id] = {
            threadId: e.id,
            guildId: e.guildId,
            flags: e.flags,
            muted: e.muted,
            muteConfig: e.muteConfig,
            joinTimestamp: new Date(e.joinTimestamp),
        }),
            h(e.id));
    },
    THREAD_MEMBER_LOCAL_UPDATE: function (e) {
        let { id: t, userId: n, guildId: i, isJoining: r } = e;
        if (d.default.getId() !== n || null === i) return !1;
        r
            ? (u[t] = {
                  threadId: t,
                  guildId: i,
                  flags: 0,
                  muted: !0,
                  muteConfig: { end_time: void 0 },
                  joinTimestamp: new Date(),
              })
            : delete u[t];
    },
    THREAD_MEMBERS_UPDATE: function (e) {
        let t = !1;
        return (
            e.removedMemberIds?.includes(d.default.getId()) && e.id in u && ((u = { ...u }), delete u[e.id], (t = !0)),
            e.addedMembers?.forEach((n) => {
                n.userId === d.default.getId() &&
                    (((u = { ...u })[e.id] = {
                        threadId: e.id,
                        guildId: e.guildId,
                        flags: n.flags,
                        muted: n.muted,
                        muteConfig: n.muteConfig,
                        joinTimestamp: new Date(n.joinTimestamp),
                    }),
                    h(e.id),
                    (t = !0));
            }),
            t
        );
    },
});
n.d(t, {}, { A: g });
