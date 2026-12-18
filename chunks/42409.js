let n;
r.d(t, { BV: () => Z, wB: () => V, Yy: () => Q });
var a = r(477900),
    i = r(582128),
    o = r(855986),
    l = r(858899),
    s = r(834730),
    c = r(123292),
    d = r(866665),
    u = r(408278),
    p = r(663417),
    _ = r(287809),
    h = r(385703),
    m = r(151754),
    g = r.n(m),
    f = r(73153),
    v = r(47167),
    x = r(734057),
    y = r(994500),
    b = r(952604),
    k = r(857529),
    C = r(610708),
    A = r(396055),
    I = r(607525),
    w = r(485389),
    j = r(269082),
    S = r(355112),
    M = r(366984),
    R = r(665043),
    L = r(468164),
    P = r(158390),
    q = r(620632),
    D = r(661191),
    E = r(652215);
function T(e, t) {
    return new Promise((r) => {
        if (t.aborted) return r();
        let n = setTimeout(a, e);
        function a() {
            (clearTimeout(n), t.removeEventListener("abort", a), r());
        }
        t.addEventListener("abort", a, { once: !0 });
    });
}
let B = new Map();
function F(e) {
    return `${_.default.getCurrentUser()?.id}:${e}`;
}
let G = !1;
function N(e, t) {
    f.h.dispatch({ type: "CAP_THREAD_RESCAN_UPDATE", threadId: e, progress: t });
}
let O = {
        prs: ["PR", "PRs"],
        tasks: ["task", "tasks"],
        scheduledRuns: ["scheduled run", "scheduled runs"],
        pages: ["page", "pages"],
        artifacts: ["artifact", "artifacts"],
        links: ["link", "links"],
        previews: ["preview", "previews"],
        builds: ["build override", "build overrides"],
        experiments: ["experiment", "experiments"],
    },
    U = new Map();
function z() {
    let e = U.size > 0;
    return (U.clear(), (n = _.default.getCurrentUser()?.id), e);
}
class W extends o.Ay.Store {
    static displayName = "CapThreadRescanStore";
    initialize() {
        (this.waitFor(_.default),
            (n = _.default.getCurrentUser()?.id),
            this.syncWith(
                [_.default],
                (0, C.N_)("CapThreadRescanStore", () => _.default.getCurrentUser()?.id !== n && z()),
            ));
    }
    getProgress(e) {
        return U.get(e);
    }
}
let K = new W(
    f.h,
    (0, C.Lb)("CapThreadRescanStore", {
        CAP_THREAD_RESCAN_UPDATE: (e) => {
            let { threadId: t, progress: r } = e;
            if ((U.delete(t), U.set(t, r), U.size > 250)) {
                let e = [...U].find((e) => {
                    let [, t] = e;
                    return "queued" !== t.status && "running" !== t.status;
                });
                null != e && U.delete(e[0]);
            }
        },
        CAP_THREAD_REMOVE: (e) => {
            let { threadId: t } = e;
            return U.delete(t);
        },
        CAP_THREAD_DETAILS_CLEAR: (e) => {
            let { threadId: t } = e;
            return U.delete(t);
        },
        CONNECTION_OPEN: z,
        LOGOUT: z,
    }),
);
var J = r(894319);
let H = new Map();
function V(e) {
    let t = _.default.getCurrentUser()?.id,
        r = `${t}:${e}`,
        n = H.get(r);
    if (null != n) return n;
    let a = (async () => {
        try {
            var n;
            let r,
                a,
                i = await (function (e) {
                    let t,
                        r = F(e),
                        n = B.get(r);
                    if (null != n) return n.promise;
                    let a = _.default.getCurrentUser()?.id;
                    if (!(0, w.L)() || null == a)
                        return Promise.resolve({ status: "cancelled", messages: 0, waiting: !1, counts: {} });
                    let i = new Promise((e) => {
                        t = e;
                    });
                    return (
                        B.set(r, { threadId: e, userId: a, controller: new AbortController(), promise: i, resolve: t }),
                        N(e, { status: "queued", messages: 0, waiting: !1, counts: {} }),
                        !(async function () {
                            if (!G) {
                                G = !0;
                                try {
                                    for (let [e, t] of B) {
                                        let r = t.controller.signal.aborted
                                            ? { status: "cancelled", messages: 0, waiting: !1, counts: {} }
                                            : await (async function (e) {
                                                  let { threadId: t, controller: r } = e;
                                                  function n() {
                                                      return (0, w.L)() && _.default.getCurrentUser()?.id === e.userId;
                                                  }
                                                  let a = x.A.getChannel(t),
                                                      i = { status: "running", messages: 0, waiting: !1, counts: {} };
                                                  if (!n() || null == a || !(0, k.r)(a))
                                                      return { ...i, status: "cancelled" };
                                                  let o = h.A.getThreadDetails(t),
                                                      l = new Set(),
                                                      s = (0, C.N_)("Cap rescan account", () => {
                                                          n() || r.abort();
                                                      });
                                                  (_.default.addChangeListener(s), N(t, i));
                                                  try {
                                                      let a = await (async function (e) {
                                                          let { threadId: t, signal: r, onPage: n, onProgress: a } = e,
                                                              i = "0",
                                                              o = 0,
                                                              l = 0,
                                                              s = new P.A(1e3, 3e4);
                                                          try {
                                                              for (; !r.aborted;) {
                                                                  let e;
                                                                  try {
                                                                      ((e = (
                                                                          await q.Bo.get({
                                                                              url: E.Rsh.MESSAGES(t),
                                                                              query: { after: i, limit: 100 },
                                                                              signal: r,
                                                                              retries: 0,
                                                                              failImmediatelyWhenRateLimited: !0,
                                                                              rejectWithError: !0,
                                                                          })
                                                                      ).body),
                                                                          s.succeed());
                                                                  } catch (t) {
                                                                      if (r.aborted) break;
                                                                      if (t?.status !== 429) throw t;
                                                                      let e = (function (e, t) {
                                                                          let r =
                                                                                  e.headers?.["retry-after"] ??
                                                                                  e.headers?.["Retry-After"],
                                                                              n = 0;
                                                                          if (null != r) {
                                                                              let e = Number(r);
                                                                              n = Number.isFinite(e)
                                                                                  ? 1e3 * e
                                                                                  : Date.parse(r) - Date.now();
                                                                          }
                                                                          let a = Math.max(
                                                                              (0, q.Cp)(e.headers, e.body),
                                                                              Number.isFinite(n) ? n : 0,
                                                                          );
                                                                          return t.fail(void 0, a);
                                                                      })(t, s);
                                                                      if (s.fails > 3 || l + e > 12e4)
                                                                          throw Error(
                                                                              "Re-scan was rate limited. Please try again later.",
                                                                          );
                                                                      ((l += e), a(o, !0), await T(e, r));
                                                                      continue;
                                                                  }
                                                                  if (r.aborted) break;
                                                                  let c = (function (e, t, r) {
                                                                      return e
                                                                          .filter((e) => D.default.compare(e.id, t) > 0)
                                                                          .sort((e, t) => D.default.compare(e.id, t.id))
                                                                          .filter(
                                                                              (e, t, r) =>
                                                                                  0 === t || e.id !== r[t - 1].id,
                                                                          )
                                                                          .slice(0, r);
                                                                  })(e, i, 1e4 - o);
                                                                  if (e.length > 0 && 0 === c.length)
                                                                      throw Error(
                                                                          "Conversation history did not advance.",
                                                                      );
                                                                  if (
                                                                      (c.length > 0 && n(c),
                                                                      (o += c.length),
                                                                      a(o, !1),
                                                                      o >= 1e4)
                                                                  )
                                                                      return { status: "limited", messages: o };
                                                                  if (e.length < 100)
                                                                      return { status: "complete", messages: o };
                                                                  ((i = c[c.length - 1].id), await T(350, r));
                                                              }
                                                              return { status: "cancelled", messages: o };
                                                          } finally {
                                                              s.cancel();
                                                          }
                                                      })({
                                                          threadId: t,
                                                          signal: r.signal,
                                                          onPage: (t) => {
                                                              n() &&
                                                                  !r.signal.aborted &&
                                                                  (function (e, t, r) {
                                                                      let { threadId: n } = t;
                                                                      (0, M.u)(n, e);
                                                                      let a = e.map((e) =>
                                                                              (0, S.Ip)(e, {
                                                                                  threadId: n,
                                                                                  resolveDiscordLink: (e) => {
                                                                                      let t = x.A.getChannel(e);
                                                                                      return {
                                                                                          channelName:
                                                                                              null == t
                                                                                                  ? void 0
                                                                                                  : (0, v.m1)(
                                                                                                        t,
                                                                                                        _.default,
                                                                                                        y.A,
                                                                                                    ),
                                                                                          authorName: void 0,
                                                                                      };
                                                                                  },
                                                                              }),
                                                                          ),
                                                                          i = a.flatMap((e) => e.links ?? []),
                                                                          o = a.flatMap((e) => e.artifactGroups ?? []),
                                                                          l = a.flatMap(
                                                                              (e) => e.buildOverrideMessages ?? [],
                                                                          );
                                                                      for (let { link: e } of (a.flatMap(
                                                                          (e) => e.scheduledRunMessages ?? [],
                                                                      ).length > 0 && r.add("scheduledRuns"),
                                                                      l.some((e) => {
                                                                          let { pushes: t, overrides: r } = e;
                                                                          return t.length > 0 || r.length > 0;
                                                                      }) && r.add("builds"),
                                                                      i))
                                                                          r.add((0, j.So)(e));
                                                                      for (let { group: e } of o)
                                                                          for (let t of e.artifacts)
                                                                              r.add(`artifact:${e.messageId}:${t.id}`);
                                                                      let s = (0, b.l3)()?.botUserId;
                                                                      null != s &&
                                                                          (0, A.E4)(
                                                                              n,
                                                                              e.map((e) =>
                                                                                  (0, I.f)(e, {
                                                                                      threadId: n,
                                                                                      currentUserId: t.userId,
                                                                                      capUserId: s,
                                                                                      previous: h.A.getDerivedMessage(
                                                                                          n,
                                                                                          e.id,
                                                                                      ),
                                                                                      starter: String(e.id) === n,
                                                                                  }),
                                                                              ),
                                                                          );
                                                                  })(t, e, l);
                                                          },
                                                          onProgress: (e, r) => {
                                                              ((i = { ...i, messages: e, waiting: r }), n() && N(t, i));
                                                          },
                                                      });
                                                      i = { ...i, ...a, waiting: !1 };
                                                  } catch {
                                                      i = {
                                                          ...i,
                                                          status: r.signal.aborted ? "cancelled" : "failed",
                                                          waiting: !1,
                                                      };
                                                  } finally {
                                                      _.default.removeChangeListener(s);
                                                  }
                                                  return (
                                                      (i = {
                                                          ...i,
                                                          counts: n()
                                                              ? (function (e, t, r) {
                                                                    let n = {},
                                                                        a = new Map(
                                                                            e?.links.map((e) => [(0, j.So)(e), e]),
                                                                        );
                                                                    for (let e of t?.links ?? []) {
                                                                        let i = (0, j.So)(e);
                                                                        if (
                                                                            (!r.has(i) &&
                                                                                !(
                                                                                    "scheduled_run" === e.kind &&
                                                                                    r.has("scheduledRuns")
                                                                                )) ||
                                                                            "build_override" === e.kind ||
                                                                            "branch" === e.kind ||
                                                                            t?.dismissedUrls?.[(0, j.SB)(e)] != null ||
                                                                            ("pull_request" === e.kind &&
                                                                                (null == e.pullRequest ||
                                                                                    !(0, L.ci)(e.pullRequest, t))) ||
                                                                            g()(a.get(i), e)
                                                                        )
                                                                            continue;
                                                                        let o = (function (e) {
                                                                            switch (e) {
                                                                                case "pull_request":
                                                                                    return "prs";
                                                                                case "scheduled_run":
                                                                                    return "scheduledRuns";
                                                                                case "task":
                                                                                    return "tasks";
                                                                                case "page":
                                                                                    return "pages";
                                                                                case "preview":
                                                                                    return "previews";
                                                                                case "experiment":
                                                                                    return "experiments";
                                                                                default:
                                                                                    return "links";
                                                                            }
                                                                        })(e.kind);
                                                                        n[o] = (n[o] ?? 0) + 1;
                                                                    }
                                                                    let i = new Map(
                                                                        e?.artifactGroups.flatMap((e) =>
                                                                            e.artifacts.map((t) => [
                                                                                `artifact:${e.messageId}:${t.id}`,
                                                                                t,
                                                                            ]),
                                                                        ),
                                                                    );
                                                                    for (let e of t?.artifactGroups ?? [])
                                                                        for (let t of e.artifacts) {
                                                                            let a = `artifact:${e.messageId}:${t.id}`;
                                                                            r.has(a) &&
                                                                                !g()(i.get(a), t) &&
                                                                                (n.artifacts = (n.artifacts ?? 0) + 1);
                                                                        }
                                                                    if (r.has("builds")) {
                                                                        let r = new Map(
                                                                            e?.buildOverrides?.map((e) => [
                                                                                e.branch,
                                                                                e,
                                                                            ]),
                                                                        );
                                                                        for (let e of t?.buildOverrides ?? [])
                                                                            g()(r.get(e.branch), e) ||
                                                                                t?.dismissedUrls?.[(0, R.Jr)(e.url)] !=
                                                                                    null ||
                                                                                (n.builds = (n.builds ?? 0) + 1);
                                                                    }
                                                                    return n;
                                                                })(o, h.A.getThreadDetails(t), l)
                                                              : {},
                                                      }),
                                                      n() && N(t, i),
                                                      i
                                                  );
                                              })(t);
                                        (B.delete(e), t.resolve(r));
                                    }
                                } finally {
                                    G = !1;
                                }
                            }
                        })(),
                        i
                    );
                })(e);
            return (
                _.default.getCurrentUser()?.id === t &&
                    (0, l.P0)({
                        text:
                            "complete" === i.status
                                ? `Scanned ${i.messages.toLocaleString()} messages`
                                : ((r = Object.keys(O).flatMap((e) => {
                                      let t = i.counts[e] ?? 0;
                                      if (0 === t) return [];
                                      let [r, n] = O[e];
                                      return [`${t} ${1 === t ? r : n}`];
                                  })),
                                  (a = 0 === r.length ? "no new or updated items" : r.join(", ")),
                                  "cancelled" === i.status
                                      ? `Re-scan cancelled: found ${a}. Items already scanned were kept.`
                                      : "failed" === i.status
                                        ? `Re-scan stopped: found ${a}. Try again to finish scanning.`
                                        : "limited" === i.status
                                          ? `Re-scan found ${a}. Reached the 10,000-message limit; later history may remain.`
                                          : `Re-scan complete: found ${a}.`),
                        variant:
                            ((n = i.status), "failed" === n ? "critical" : "complete" === n ? "success" : "default"),
                    }),
                i
            );
        } catch {
            _.default.getCurrentUser()?.id === t &&
                (0, l.P0)({ text: "Re-scan failed. Try again.", variant: "critical" });
        } finally {
            H.delete(r);
        }
    })();
    return (H.set(r, a), a);
}
let X = new Set();
function Q(e) {
    let t = (0, o.bG)([h.A], () => null != h.A.getThreadDetails(e), [e]);
    i.useEffect(() => {
        let r = `${_.default.getCurrentUser()?.id}:${e}`;
        t ||
            X.has(r) ||
            (X.add(r),
            X.size > 200 && X.delete(X.values().next().value),
            (0, l.P0)({
                text: "Earlier messages may contain more conversation details. Re-scan to find them.",
                __dangerouslyRenderContent: () =>
                    (0, a.jsxs)("div", {
                        className: J.x,
                        children: [
                            (0, a.jsx)(s.E, {
                                variant: "body-sm/normal",
                                children: "Find details from earlier messages.",
                            }),
                            (0, a.jsx)(c.Q, { text: "Re-scan", onClick: () => V(e) }),
                        ],
                    }),
            }));
    }, [e, t]);
}
function Z(e) {
    let { threadId: t } = e,
        r = (0, o.bG)([K], () => K.getProgress(t), [t]),
        n = r?.status === "running" || r?.status === "queued",
        i = (function (e) {
            if (e?.status !== "running" && e?.status !== "queued") return "Re-scan conversation";
            let t = "queued" === e.status ? "Re-scan queued" : "Scanning\u2026",
                r = `${t} ${e.messages.toLocaleString()} messages`;
            return e.waiting ? `${r} \xb7 Waiting before retrying after a rate limit` : r;
        })(r);
    return (0, a.jsxs)("div", {
        className: J.A4,
        children: [
            (0, a.jsx)(d.m, {
                text: i,
                children: (0, a.jsx)(u.K, {
                    icon: p.RefreshIcon,
                    size: "sm",
                    variant: "icon-only",
                    "aria-label": i,
                    loading: n,
                    loadingStartedLabel: "Re-scanning conversation",
                    loadingFinishedLabel: "Re-scan finished",
                    onClick: () => V(t),
                }),
            }),
            n &&
                (0, a.jsx)(c.Q, {
                    text: "Cancel",
                    textVariant: "body-xs/medium",
                    onClick: () => {
                        let e;
                        null != (e = B.get(F(t))) &&
                            (e.controller.abort(), N(t, { status: "cancelled", messages: 0, waiting: !1, counts: {} }));
                    },
                }),
            (0, a.jsx)("div", {
                className: J.Dd,
                children:
                    n &&
                    (0, a.jsx)(s.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        role: "status",
                        children: `${r.messages.toLocaleString()} messages`,
                    }),
            }),
        ],
    });
}
