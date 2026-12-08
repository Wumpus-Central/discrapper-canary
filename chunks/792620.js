var i = n(435558),
    r = n(412703),
    a = n(927813),
    s = n(403362),
    l = n(122760),
    o = n(710969);
function d(e, t) {
    if (null == e) return;
    let n = new Set();
    for (let i of t) {
        let t = e.config.taskConfigV2.tasks[i];
        if (null != t && "applications" in t && Array.isArray(t.applications))
            for (let e of t.applications) n.add(e.id);
    }
    return n.size > 0 ? Array.from(n) : void 0;
}
function c(e) {
    let { quest: t } = e;
    return null != t.config.taskConfigV2.tasks[r.n.PLAY_ON_DESKTOP];
}
function u(e) {
    return null != e.config.taskConfigV2.tasks[r.n.ACHIEVEMENT_IN_PLATFORM];
}
function _(e) {
    return null != e.config.taskConfigV2.tasks[r.n.PLAY_ACTIVITY];
}
function E(e) {
    return null != e && c({ quest: e });
}
function A(e) {
    return (t) => e.some((e) => null != t.config.taskConfigV2.tasks[e]);
}
function f(e) {
    return Array.from(r.o.IN_GAME).some((t) => null != e.config.taskConfigV2.tasks[t]);
}
let h = A([r.n.PLAY_ON_XBOX, r.n.PLAY_ON_PLAYSTATION]),
    I = A([r.n.WATCH_VIDEO]),
    p = A([r.n.WATCH_VIDEO_ON_MOBILE]),
    m = A([r.n.WATCH_VIDEO, r.n.WATCH_VIDEO_ON_MOBILE]),
    g = A([
        r.n.PLAY_ON_DESKTOP,
        r.n.STREAM_ON_DESKTOP,
        r.n.PLAY_ON_PLAYSTATION,
        r.n.PLAY_ON_XBOX,
        r.n.ACHIEVEMENT_IN_GAME,
    ]),
    T = A([r.n.ACHIEVEMENT_IN_ACTIVITY, r.n.PLAY_ACTIVITY]);
function S(e) {
    return h(e);
}
function N(e, t) {
    let n = e?.progress[t]?.heartbeat?.expiresAt;
    if (null == n) return !1;
    let i = new Date(n).valueOf();
    return !isNaN(i) && i > Date.now();
}
function C(e) {
    return null != e.userStatus && (N(e.userStatus, r.n.PLAY_ON_XBOX) || N(e.userStatus, r.n.PLAY_ON_PLAYSTATION));
}
function O(e) {
    return e?.type === r.n.PLAY_ON_DESKTOP;
}
function R(e, t) {
    return e > 0 ? (0, i.floor)(Math.min(t / e, 1), 4) : 0;
}
function L(e) {
    let { quest: t, taskType: n, includeTaskTypes: s = r.o.ALL } = e,
        d = t.config.taskConfigV2,
        c = n ?? Object.values(d.tasks).filter((e) => s.has(e.type))[0]?.type,
        u = d.tasks[c] ?? d.tasks[r.n.STREAM_ON_DESKTOP];
    if (null == u)
        return (
            (0, o.RF)(Error(`Quest ${t.id} has no task matching the include filters`), {
                tags: { source: "_getTaskDetailsForType" },
                extra: { questId: t.id, taskType: n, includeTaskTypes: Array.from(s ?? []) },
            }),
            null
        );
    let _ = u.target,
        E = (function (e, t) {
            let n = t.target;
            if (e.userStatus?.completedAt != null) return n;
            let r = Math.min(
                0.99 * n,
                (function (e, t) {
                    let n = e.userStatus?.progress?.[t.type],
                        r = n?.value ?? e.userStatus?.streamProgressSeconds ?? 0;
                    if (m(e)) {
                        let n = l.A.getOptimisticProgress(e.id, t.type);
                        return null == n || n < r ? r : n;
                    }
                    return (
                        r +
                        (function (e, t) {
                            let n = e.userStatus?.progress?.[t.type]?.heartbeat?.lastBeatAt;
                            if (null == n || !(C(e) || l.A.isProgressingOnDesktop(e.id))) return 0;
                            let r = Date.now() - new Date(n).valueOf();
                            return (0, i.floor)(r / a.A.Millis.SECOND, 2);
                        })(e, t)
                    );
                })(e, t),
            );
            return Math.max((0, i.floor)(r, 2), 0);
        })(t, u),
        A = Object.values(d.tasks).find(O),
        f = A?.applications?.map((e) => e.id);
    return {
        progressSeconds: E,
        targetSeconds: _,
        targetMinutes: Math.ceil(_ / a.A.Seconds.MINUTE),
        percentComplete: R(_, E),
        taskType: c,
        applications: f,
    };
}
function y(e) {
    let t = e.taskConfigV2.tasks[r.n.WATCH_VIDEO],
        n = e.taskConfigV2.tasks[r.n.WATCH_VIDEO_ON_MOBILE];
    return null != t && null != n ? t : (n ?? t ?? null);
}
function b(e) {
    return { minutes: Math.max(0, Math.floor(e / 60)), seconds: Math.max(0, Math.floor(e % 60)) };
}
function D(e, t) {
    return `${String(e).padStart(2, "0")}:${String(t).padStart(2, "0")}`;
}
n.d(
    t,
    {},
    {
        Cr: f,
        F9: function (e) {
            let t = d(e, [r.n.PLAY_ON_XBOX, r.n.PLAY_ON_PLAYSTATION]);
            return t?.[0];
        },
        GL: g,
        Hi: u,
        I6: function (e) {
            return null != e.config.taskConfigV2.tasks[r.n.ACHIEVEMENT_IN_GAME];
        },
        IO: I,
        JC: function (e) {
            let t,
                n,
                i,
                a =
                    ((n = (t = e.config.taskConfigV2.tasks)[r.n.ACHIEVEMENT_IN_ACTIVITY]),
                    (i = t[r.n.ACHIEVEMENT_IN_GAME]),
                    n ?? i ?? null);
            if (null == a) return null;
            let s = e.userStatus?.progress?.[a.type]?.value ?? 0,
                l = R(a.target, s);
            return {
                title: a.messages.taskTitle,
                description: a.messages.taskDescription,
                target: a.target,
                progress: s,
                percentComplete: l,
            };
        },
        K$: function (e) {
            return p(e) && !I(e);
        },
        Ki: T,
        Ov: function (e) {
            return null != e.config.taskConfigV2.tasks[r.n.ACHIEVEMENT_IN_ACTIVITY];
        },
        TP: function (e) {
            let t = d(e, [r.n.PLAY_ACTIVITY, r.n.ACHIEVEMENT_IN_ACTIVITY]);
            return t?.[0];
        },
        X3: function (e) {
            let { progressSeconds: t, targetSeconds: n } = e;
            return {
                progressSeconds: t,
                targetSeconds: n,
                targetMinutes: Math.ceil(n / a.A.Seconds.MINUTE),
                percentComplete: R(n, t),
                taskType: r.n.WATCH_VIDEO_ON_MOBILE,
            };
        },
        Xi: y,
        YL: C,
        Yh: function (e, t) {
            var n, i;
            let a =
                ((n = e),
                (i = t),
                u(n)
                    ? L({ quest: n, taskType: r.n.ACHIEVEMENT_IN_PLATFORM })
                    : f(n)
                      ? {
                            progressSeconds: 0,
                            targetSeconds: 1,
                            targetMinutes: 1,
                            percentComplete: 0,
                            taskType: r.n.STREAM_ON_DESKTOP,
                        }
                      : h(n)
                        ? (function (e) {
                              let { quest: t, includeTaskTypes: n = r.o.ALL } = e;
                              for (let e of Object.values(t.userStatus?.progress ?? {})
                                  .sort((e, t) => {
                                      let n = e?.heartbeat?.lastBeatAt,
                                          i = t?.heartbeat?.lastBeatAt;
                                      return null != n && null != i
                                          ? new Date(n).valueOf() > new Date(i).valueOf()
                                              ? -1
                                              : 1
                                          : null == n && null == i && e?.updatedAt != null && t?.updatedAt != null
                                            ? new Date(e.updatedAt).valueOf() > new Date(t.updatedAt).valueOf()
                                                ? -1
                                                : 1
                                            : null != n && null == i
                                              ? -1
                                              : 1;
                                  })
                                  .filter(s.Vq)) {
                                  var i;
                                  let a = ((i = e.eventName), r.o.ALL.has(i) ? i : null);
                                  if (null == a || !n?.has(a)) continue;
                                  let s = L({ quest: t, taskType: a, includeTaskTypes: n });
                                  if (null != s) return s;
                              }
                              return L({ quest: t, includeTaskTypes: n });
                          })({ quest: n, includeTaskTypes: i ?? (C(n) ? r.o.CONSOLE : r.o.ALL) })
                        : m(n)
                          ? L({ quest: n, taskType: y(n.config)?.type })
                          : E(n)
                            ? L({ quest: n, taskType: r.n.PLAY_ON_DESKTOP })
                            : _(n)
                              ? L({ quest: n, taskType: r.n.PLAY_ACTIVITY })
                              : L({ quest: n, taskType: r.n.STREAM_ON_DESKTOP }));
            if (null != a) return a;
            let l = L({ quest: e });
            return null != l
                ? l
                : {
                      progressSeconds: 0,
                      targetSeconds: 1,
                      targetMinutes: 1,
                      percentComplete: 0,
                      taskType: r.n.STREAM_ON_DESKTOP,
                  };
        },
        _3: function (e) {
            if (null == e) return;
            let t = Object.keys(e.config.taskConfigV2.tasks);
            return d(e, t);
        },
        a2: function (e) {
            let t = d(e, [r.n.STREAM_ON_DESKTOP]);
            return t?.[0];
        },
        fE: function (e) {
            let { quest: t } = e;
            return null != t.config.taskConfigV2.tasks[r.n.STREAM_ON_DESKTOP];
        },
        g5: S,
        hL: function (e) {
            return new Set(Object.keys(e.config.taskConfigV2.tasks));
        },
        lG: function (e) {
            return b(e.targetSeconds - e.progressSeconds);
        },
        no: function (e) {
            return !S(e) && c({ quest: e });
        },
        pU: function (e) {
            return d(e, [r.n.PLAY_ON_DESKTOP]);
        },
        t: c,
        uD: h,
        vS: function (e) {
            let t = d(e, [r.n.PLAY_ACTIVITY]);
            return t?.[0];
        },
        vl: _,
        vv: m,
        xZ: E,
        xc: function (e) {
            let t = d(e, [r.n.ACHIEVEMENT_IN_GAME]);
            return t?.[0];
        },
        xm: function (e) {
            var t = e.targetSeconds - e.progressSeconds;
            !1;
            let n = b(t);
            return D(n.minutes, n.seconds);
        },
    },
);
