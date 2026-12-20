a.d(e, { default: () => tu });
var l = a(477900),
    n = a(582128),
    s = a(594247),
    i = a(70254),
    r = a(503698),
    d = a.n(r),
    o = a(314116),
    u = a(404938),
    c = a(331322),
    m = a(534514),
    f = a(834730),
    x = a(43990),
    h = a(289873),
    g = a(866665),
    j = a(237528),
    b = a(858899),
    v = a(95477),
    p = a(441349),
    y = a(192308),
    C = a(123292),
    w = a(265872),
    k = a(165862),
    S = a(477782),
    N = a(408278),
    P = a(365199),
    E = a(761508),
    T = a(855986),
    M = a(260498),
    D = a(951178);
function I(t) {
    return (0, T.bG)([M.Ay], () => {
        let e = M.Ay.getProject(t);
        return null == e || (0, D._7)(e);
    });
}
var B = a(128761),
    z = a(395592),
    H = a(517222),
    L = a(967008);
function $(t) {
    let [e, a] = n.useState(0),
        [l, s] = n.useState(null);
    n.useEffect(() => {
        let e = !1;
        return (
            t().then(
                (a) => {
                    e || s({ load: t, state: { status: "loaded", data: a, nowMs: Date.now() } });
                },
                () => {
                    e || s({ load: t, state: { status: "failed" } });
                },
            ),
            () => {
                e = !0;
            }
        );
    }, [t, e]);
    let i = n.useCallback(() => {
            (s(null), a((t) => t + 1));
        }, []),
        r = n.useCallback(() => a((t) => t + 1), []);
    return { state: null != l && l.load === t ? l.state : { status: "loading" }, retry: i, refresh: r };
}
let O = [];
var R = a(505932);
(a(134528), a(947204));
var A = a(536637),
    V = a.n(A),
    q = a(688954),
    G = a(817784),
    W = a(146587),
    Y = a(131270),
    Q = a(165648);
function X(t) {
    let e,
        a,
        s,
        { projectId: i, id: r, notesCache: d } = t,
        { state: o, retry: u } =
            ((e = `${i}/${r}`),
            (a = $(
                n.useCallback(() => {
                    let t = d.get(e);
                    if (t?.status === "loaded") return Promise.resolve(t.data);
                    if (t?.status === "loading") return t.promise;
                    let a = (async function (t, e) {
                        let a = await (0, q.h)(t, `/agent/publish-history/${encodeURIComponent(e)}/notes`, {
                            method: "POST",
                        });
                        if (!a.ok) throw Error(`publish history notes failed (${a.status})`);
                        return (await a.json()).notes;
                    })(i, r).then(
                        (t) => (d.set(e, { status: "loaded", data: t, nowMs: Date.now() }), t),
                        (t) => {
                            throw (d.delete(e), t);
                        },
                    );
                    return (d.set(e, { status: "loading", promise: a }), a);
                }, [i, r, d, e]),
            )),
            (s = d.get(e)),
            { ...a, state: s?.status === "loaded" ? s : a.state });
    if ("failed" === o.status)
        return (0, l.jsxs)(c.B, {
            gap: 8,
            children: [
                (0, l.jsx)(f.E, {
                    variant: "body-sm/normal",
                    color: "text-muted",
                    children: W.intl.string(G.default.cBIaeW),
                }),
                (0, l.jsx)(x.$, {
                    variant: "secondary",
                    size: "sm",
                    text: W.intl.string(G.default.HOuQ9H),
                    onClick: u,
                }),
            ],
        });
    let m = "loaded" === o.status ? o.data : null;
    return (0, l.jsx)("div", {
        role: "status",
        className: Y.Q2,
        children: (0, l.jsx)(f.E, {
            variant: "body-sm/normal",
            className: Q.PT,
            children:
                "loading" === o.status
                    ? W.intl.string(G.default["LmWLc+"])
                    : null == m
                      ? W.intl.string(G.default.hcrQOo)
                      : "" === m
                        ? W.intl.string(G.default["0bDcBs"])
                        : (0, R.U)(m, !0, { allowList: !0, allowHeading: !0, allowLinks: !1 }),
        }),
    });
}
let F = n.memo(function (t) {
    var e;
    let { projectId: a, entry: s, notesCache: i } = t,
        [r, d] = n.useState(!1),
        o = n.useId(),
        u = ((e = s.publishedAt), W.intl.formatToPlainString(G.default["/spQzC"], { date: V()(e).format("LLL") }));
    return (0, l.jsx)("li", {
        className: Y.f_,
        children: (0, l.jsxs)(c.B, {
            gap: 12,
            children: [
                (0, l.jsx)(f.E, { variant: "body-md/medium", children: u }),
                (0, l.jsx)(x.$, {
                    variant: "secondary",
                    size: "sm",
                    text: W.intl.string(r ? G.default["Qro2x/"] : G.default.ufHcsq),
                    "aria-label": W.intl.formatToPlainString(G.default["M9L+3I"], { title: u }),
                    "aria-expanded": r,
                    "aria-controls": o,
                    onClick: () => d((t) => !t),
                }),
                (0, l.jsx)("div", {
                    id: o,
                    hidden: !r,
                    children: r ? (0, l.jsx)(X, { projectId: a, id: s.id, notesCache: i }) : null,
                }),
            ],
        }),
    });
});
function K(t) {
    let { projectId: e } = t,
        a = (function (t) {
            let e = n.useMemo(() => new Map(), []),
                [a, l] = n.useState([null]),
                s = a.at(-1) ?? null,
                i = $(
                    n.useCallback(
                        () =>
                            (async function (t, e) {
                                let a = await (0, q.h)(t, "/agent/publish-history", {
                                    query: null == e ? void 0 : { before: e },
                                });
                                if (!a.ok) throw Error(`publish history failed (${a.status})`);
                                return await a.json();
                            })(t, s),
                        [t, s],
                    ),
                ),
                r = "loaded" === i.state.status ? i.state.data.nextCursor : null;
            return {
                state: i.state,
                notesCache: e,
                page: a.length,
                hasPrevious: a.length > 1,
                hasNext: null != r,
                previous: () => l((t) => (t.length > 1 ? t.slice(0, -1) : t)),
                next: () => {
                    null != r && l((t) => [...t, r]);
                },
                retry: () => {
                    (l([null]), i.retry());
                },
            };
        })(e),
        { state: s } = a;
    return "loading" === s.status
        ? (0, l.jsx)(f.E, { variant: "body-sm/normal", children: W.intl.string(G.default["d/Wf8N"]) })
        : "failed" === s.status
          ? (0, l.jsxs)(c.B, {
                gap: 12,
                children: [
                    (0, l.jsx)(f.E, { variant: "body-sm/normal", children: W.intl.string(G.default.TzCJWI) }),
                    (0, l.jsx)(x.$, { variant: "secondary", text: W.intl.string(G.default.HOuQ9H), onClick: a.retry }),
                ],
            })
          : 0 === s.data.entries.length
            ? (0, l.jsx)(f.E, {
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children: W.intl.string(G.default["19L92G"]),
              })
            : (0, l.jsxs)(c.B, {
                  gap: 16,
                  children: [
                      (0, l.jsx)(f.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: W.intl.string(G.default.Kzt1rI),
                      }),
                      (0, l.jsx)("ul", {
                          className: Y.jO,
                          children: s.data.entries.map((t) =>
                              (0, l.jsx)(F, { projectId: e, entry: t, notesCache: a.notesCache }, t.id),
                          ),
                      }),
                      (0, l.jsxs)("nav", {
                          className: Y.X$,
                          "aria-label": W.intl.string(G.default.uMdX5T),
                          children: [
                              (0, l.jsx)(x.$, {
                                  variant: "secondary",
                                  size: "sm",
                                  text: W.intl.string(G.default["4un98A"]),
                                  disabled: !a.hasPrevious,
                                  onClick: a.previous,
                              }),
                              (0, l.jsx)(f.E, {
                                  variant: "body-sm/normal",
                                  children: W.intl.formatToPlainString(G.default["54samz"], { page: a.page }),
                              }),
                              (0, l.jsx)(x.$, {
                                  variant: "secondary",
                                  size: "sm",
                                  text: W.intl.string(G.default.HqheLL),
                                  disabled: !a.hasNext,
                                  onClick: a.next,
                              }),
                          ],
                      }),
                  ],
              });
}
var _ = a(155899),
    J = a(796734);
function U(t) {
    let { title: e, body: a, onRetry: n } = t;
    return (0, l.jsx)("div", {
        className: J.wk,
        role: null != n ? "alert" : void 0,
        children: (0, l.jsxs)(c.B, {
            gap: 8,
            align: "center",
            children: [
                (0, l.jsx)(m.D, { variant: "heading-sm/semibold", children: e }),
                (0, l.jsx)(f.E, { variant: "body-sm/normal", color: "text-muted", children: a }),
                null != n
                    ? (0, l.jsx)(x.$, {
                          variant: "secondary",
                          size: "sm",
                          text: W.intl.string(G.default.HOuQ9H),
                          onClick: n,
                      })
                    : null,
            ],
        }),
    });
}
function Z() {
    return (0, l.jsx)("div", { className: J.wk, children: (0, l.jsx)(h.y, {}) });
}
function tt(t) {
    let { items: e, getMs: a, nowMs: n, renderItem: s } = t;
    return (0, l.jsx)(c.B, {
        gap: 16,
        children: (0, B.v9)(e, a, n).map((t) =>
            (0, l.jsxs)(
                "section",
                {
                    "aria-label": t.label ?? void 0,
                    children: [
                        null != t.label
                            ? (0, l.jsx)(f.E, {
                                  variant: "body-xs/semibold",
                                  color: "text-muted",
                                  className: J.$l,
                                  children: t.label,
                              })
                            : null,
                        (0, l.jsx)("ul", { className: J.Ge, children: t.items.map(s) }),
                    ],
                },
                t.key,
            ),
        ),
    });
}
function te(t) {
    let { title: e, lineClamp: a, muted: s } = t,
        i = n.useRef(null),
        [r, d] = n.useState(!1);
    return (
        n.useLayoutEffect(() => {
            let t = i.current;
            if (null == t) return;
            let e = () => {
                d(t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1);
            };
            if ((e(), "u" < typeof ResizeObserver)) return;
            let a = new ResizeObserver(e);
            return (a.observe(t), () => a.disconnect());
        }, [e, a]),
        (0, l.jsx)(g.m, {
            text: r ? e : null,
            ariaHidden: !0,
            children: (0, l.jsx)(f.E, {
                ref: i,
                variant: "body-md/medium",
                color: s ? "text-muted" : "text-default",
                lineClamp: a,
                children: e,
            }),
        })
    );
}
function ta(t) {
    let {
            title: e,
            fullTitle: a,
            titleLineClamp: n,
            compact: s = !1,
            revealTrailingOnHover: i = !1,
            muted: r = !1,
            meta: o,
            trailing: u,
        } = t,
        c =
            null != n
                ? (0, l.jsx)(te, { title: e, lineClamp: n, muted: r })
                : (0, l.jsx)(g.m, {
                      text: null != a && a !== e ? a : null,
                      children: (0, l.jsx)(f.E, {
                          variant: "body-md/medium",
                          color: r ? "text-muted" : "text-default",
                          children: e,
                      }),
                  });
    return (0, l.jsxs)("li", {
        className: d()(J.nM, s && J.Yx),
        children: [
            (0, l.jsxs)("div", { className: J.qg, children: [c, (0, l.jsx)("div", { className: J.en, children: o })] }),
            null != u ? (0, l.jsx)("div", { className: i ? J.gq : J.j2, children: u }) : null,
        ],
    });
}
function tl(t) {
    let { versions: e, previewBackups: a, restoreDisabled: n, showsPublishState: s, onRetry: i, onRestore: r } = t;
    if ("loading" === e.status) return (0, l.jsx)(Z, {});
    if ("failed" === e.status)
        return (0, l.jsx)(U, {
            title: W.intl.string(G.default.Xduqn2),
            body: W.intl.string(G.default.TOFCh3),
            onRetry: i,
        });
    let { entries: d, publishedSha: o } = e.data,
        u = (0, B.FA)(e.data);
    return 0 === d.length
        ? (0, l.jsx)(U, { title: W.intl.string(G.default.MczNnb), body: W.intl.string(G.default["8L/U2T"]) })
        : (0, l.jsx)(tt, {
              items: d,
              getMs: (t) => (0, B.YD)(t.authoredAt),
              nowMs: e.nowMs,
              renderItem: (t) => {
                  let e = (0, B.T4)(t.subject, !0 === t.restored),
                      i = (0, B.YD)(t.authoredAt),
                      d = t.sha === u;
                  return (0, l.jsx)(
                      ta,
                      {
                          title: e.short,
                          fullTitle: e.full,
                          meta: (0, l.jsxs)(l.Fragment, {
                              children: [
                                  null != i
                                      ? (0, l.jsx)(f.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: (0, B.nY)(i),
                                        })
                                      : null,
                                  s && d
                                      ? (0, l.jsx)(j.v, {
                                            text: W.intl.string(G.default.KVnLPd),
                                            variant: "blurpleLight",
                                        })
                                      : null,
                                  s && t.sha === o
                                      ? (0, l.jsx)(j.v, {
                                            text: W.intl.string(G.default.qulPhb),
                                            variant: "greenLight",
                                        })
                                      : null,
                              ],
                          }),
                          trailing:
                              d || !1 === t.restorable
                                  ? null
                                  : (0, l.jsx)(x.$, {
                                        variant: "secondary",
                                        size: "sm",
                                        text: W.intl.string(G.default["1NAPyC"]),
                                        "aria-label": W.intl.formatToPlainString(G.default["2KgEnm"], {
                                            title: e.short,
                                        }),
                                        disabled: n,
                                        onClick: () =>
                                            (0, _.F)({ matchingBackup: (0, B.y0)(t, a), onConfirm: (e) => r(t, e) }),
                                    }),
                      },
                      t.sha,
                  );
              },
          });
}
function tn(t) {
    let { projectId: e, environment: a, targetMs: l, execute: n, onSettled: s } = t,
        i = (0, B.Nc)(a, l);
    (0, o.A)({
        title: i.title,
        subtitle: i.body,
        confirmText: i.confirmText,
        variant: i.critical ? "critical" : "primary",
        onConfirm: async (t) => {
            let a = await (0, L.b)(e, n);
            if (a.ok) {
                ((0, b.P0)({ text: W.intl.string(G.default.yHchfE), variant: "success" }), s());
                return;
            }
            if ("unconfirmed" === a.code) {
                ((0, b.P0)({ text: W.intl.string(G.default.iqN7YA), variant: "critical" }), s());
                return;
            }
            throw (
                "expired" === a.code && s(),
                t(W.intl.string("expired" === a.code ? G.default.a5pfx4 : G.default.uyjFNZ)),
                Error(`data rewind ${a.code}`)
            );
        },
    });
}
function ts(t) {
    let { projectId: e, environment: a, onSaved: s, transitionState: i, onClose: r } = t,
        [d, o] = n.useState(""),
        [c, m] = n.useState(!1),
        [f, x] = n.useState(!1);
    return (0, l.jsx)(u.a, {
        transitionState: i,
        onClose: r,
        title: W.intl.string(G.default.qywOto),
        subtitle: W.intl.formatToPlainString(G.default.sXGNm5, { environment: (0, B.K1)(a) }),
        notice: f ? { message: W.intl.string(G.default.TOxYEF), type: "critical", role: "alert" } : void 0,
        actions: [
            { text: W.intl.string(W.t["ETE/oC"]), variant: "secondary", onClick: r },
            {
                text: W.intl.string(G.default["5/xCdF"]),
                variant: "primary",
                loading: c,
                onClick: function () {
                    (m(!0),
                        x(!1),
                        (0, z.x)(e, () => (0, H._m)(e, a, d))
                            .then((t) => {
                                if (null == t) throw Error("database busy");
                            })
                            .then(
                                () => {
                                    ((0, b.P0)({ text: W.intl.string(G.default.OoHJfv), variant: "success" }),
                                        s(),
                                        r());
                                },
                                () => {
                                    (m(!1), x(!0));
                                },
                            ));
                },
            },
        ],
        children: (0, l.jsx)(v.k, {
            label: W.intl.string(G.default.WKmhsD),
            value: d,
            onChange: o,
            maxLength: 200,
            disabled: c,
        }),
    });
}
function ti(t) {
    return (0, s.tR)((0, s.Bq)(new Date(t), (0, i.Xj)()));
}
function tr(t) {
    let { projectId: e, environment: a, restoreWindow: r, onSettled: d, transitionState: o, onClose: c } = t,
        [m] = n.useState(() => Date.now()),
        [f, x] = n.useState(null),
        h = r.earliestRestoreTimestampMs,
        g = null != f ? f.toDate((0, i.Xj)()).getTime() : null,
        j = null != g && g >= h && g <= m;
    return (0, l.jsx)(u.a, {
        transitionState: o,
        onClose: c,
        title: W.intl.string(G.default.L2iFYN),
        subtitle: W.intl.formatToPlainString(G.default.MbjMdo, { days: 30 }),
        actions: [
            { text: W.intl.string(W.t["ETE/oC"]), variant: "secondary", onClick: c },
            {
                text: W.intl.string(G.default.vzbISt),
                variant: "critical-primary",
                disabled: !j,
                onClick: () => {
                    null != g &&
                        j &&
                        (c(),
                        tn({
                            projectId: e,
                            environment: a,
                            targetMs: g,
                            execute: () => (0, H.dz)(e, a, g),
                            onSettled: d,
                        }));
                },
            },
        ],
        children: (0, l.jsx)(p.l, {
            label: W.intl.string(G.default["8lOVBi"]),
            granularity: "minute",
            value: f,
            onChange: (t) => x(null == t ? null : (0, s.tR)(t)),
            minValue: ti(h),
            maxValue: ti(m),
            errorMessage: null == g || j ? void 0 : W.intl.formatToPlainString(G.default["E+5VOP"], { days: 30 }),
        }),
    });
}
function td(t) {
    let e,
        {
            projectId: a,
            database: s,
            sharedDatabase: i,
            versionTitles: r,
            busy: d,
            onRestoreBackup: o,
            onSettled: u,
        } = t,
        [h, g] = n.useState(!1),
        j = n.useId(),
        { environment: b, backups: v } = s,
        p = (0, B.u4)(b, i),
        w = "loaded" === v.state.status ? v.state.data.window : null,
        k = v.state;
    if ("loading" === k.status) e = (0, l.jsx)(Z, {});
    else if ("failed" === k.status)
        e = (0, l.jsx)(U, {
            title: W.intl.string(G.default.Xduqn2),
            body: W.intl.string(G.default["VGh9H+"]),
            onRetry: v.retry,
        });
    else if (0 === k.data.points.length)
        e = (0, l.jsx)(f.E, {
            variant: "body-sm/normal",
            color: "text-muted",
            children: W.intl.string(G.default.G2DTWl),
        });
    else {
        let { shown: t, collapsible: a } = (0, B.KA)(k.data.points, h);
        e = (0, l.jsxs)(c.B, {
            gap: 8,
            className: J.Ns,
            children: [
                (0, l.jsx)("ul", {
                    className: J.Ge,
                    children: t.map((t) => {
                        let e = (0, B.fd)(t, r, { nowMs: k.nowMs, sharedDatabase: i }),
                            { restoreToMs: a } = e,
                            n =
                                null != e.time
                                    ? W.intl.formatToPlainString(G.default["3+BkxD"], { title: e.title, time: e.time })
                                    : W.intl.formatToPlainString(G.default["hXP0m/"], { title: e.title });
                        return (0, l.jsx)(
                            ta,
                            {
                                title: e.title,
                                titleLineClamp: 2,
                                compact: !0,
                                revealTrailingOnHover: null != a,
                                muted: null == a,
                                meta: (0, l.jsx)(f.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    className: J.jr,
                                    title: e.fullTime ?? void 0,
                                    children: e.detail,
                                }),
                                trailing:
                                    null == a
                                        ? (0, l.jsx)(f.E, {
                                              variant: "body-sm/normal",
                                              color: "text-muted",
                                              children: W.intl.string(G.default.zPhIa9),
                                          })
                                        : (0, l.jsx)(x.$, {
                                              variant: "secondary",
                                              size: "sm",
                                              text: W.intl.string(G.default.K3Q49G),
                                              "aria-label": n,
                                              disabled: d,
                                              onClick: () => o(t, a),
                                          }),
                            },
                            t.id,
                        );
                    }),
                }),
                a
                    ? (0, l.jsx)(c.B, {
                          align: "start",
                          children: (0, l.jsx)(C.Q, {
                              text: h
                                  ? W.intl.string(G.default.GgleNC)
                                  : W.intl.formatToPlainString(G.default["9nHcoi"], { count: k.data.points.length }),
                              onClick: () => g((t) => !t),
                          }),
                      })
                    : null,
            ],
        });
    }
    return (0, l.jsx)("section", {
        "aria-labelledby": j,
        className: J.$H,
        children: (0, l.jsxs)(c.B, {
            gap: 12,
            className: J.Ns,
            children: [
                (0, l.jsxs)(c.B, {
                    direction: "horizontal",
                    justify: "space-between",
                    align: "center",
                    gap: 12,
                    className: J.Ns,
                    children: [
                        (0, l.jsx)(m.D, { variant: "heading-md/semibold", id: j, children: p }),
                        (0, l.jsx)(to, {
                            label: W.intl.formatToPlainString(G.default.tmSDLN, { database: p }),
                            saveDisabled: "failed" === k.status || d,
                            restoreDisabled: null == w || d,
                            onSaveBackup: function () {
                                return (0, y.mM)(() =>
                                    Promise.resolve((t) =>
                                        (0, l.jsx)(ts, { ...t, projectId: a, environment: b, onSaved: u }),
                                    ),
                                );
                            },
                            onRestoreToTime: function () {
                                null != w &&
                                    (0, y.mM)(() =>
                                        Promise.resolve((t) =>
                                            (0, l.jsx)(tr, {
                                                ...t,
                                                projectId: a,
                                                environment: b,
                                                restoreWindow: w,
                                                onSettled: u,
                                            }),
                                        ),
                                    );
                            },
                        }),
                    ],
                }),
                e,
            ],
        }),
    });
}
function to(t) {
    let { label: e, saveDisabled: a, restoreDisabled: s, onSaveBackup: i, onRestoreToTime: r } = t,
        d = n.useRef(null);
    return (0, l.jsx)(w.Y, {
        targetElementRef: d,
        position: "bottom",
        align: "right",
        animation: w.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: n } = t;
            return (0, l.jsxs)(k.W, {
                navId: "conjure-history-database-options",
                "aria-label": e,
                onClose: n,
                onSelect: n,
                children: [
                    (0, l.jsx)(S.Dr, {
                        id: "back-up-now",
                        label: W.intl.string(G.default.uNd2Je),
                        disabled: a,
                        action: i,
                    }),
                    (0, l.jsx)(S.Dr, {
                        id: "restore-to-time",
                        label: W.intl.string(G.default.Xi6pDt),
                        disabled: s,
                        action: r,
                    }),
                ],
            });
        },
        children: (t, a) => {
            let { onClick: n } = t,
                { isShown: s } = a;
            return (0, l.jsx)("div", {
                ref: d,
                children: (0, l.jsx)(g.m, {
                    text: e,
                    ariaHidden: !0,
                    children: (0, l.jsx)(N.K, {
                        icon: P.MoreHorizontalIcon,
                        variant: "secondary",
                        size: "sm",
                        "aria-label": e,
                        "aria-haspopup": "menu",
                        "aria-expanded": s,
                        onClick: n,
                    }),
                }),
            });
        },
    });
}
function tu(t) {
    let e,
        a,
        s,
        i,
        r,
        d,
        o,
        m,
        x,
        h,
        g,
        j,
        b,
        v,
        p,
        {
            projectId: y,
            restoreDisabled: C,
            onRestoreVersion: w,
            initialTab: k = "versions",
            transitionState: S,
            onClose: N,
        } = t,
        [P, T] = n.useState(k),
        {
            sharedDatabase: M,
            versions: D,
            databases: L,
            previewBackups: R,
            previewBackupsLoading: A,
            refreshAllBackups: V,
            versionTitles: q,
        } = ((e = I(y)),
        (s = (a = n.useMemo(() => (e ? ["stable", "preview"] : ["stable"]), [e])).includes("preview")),
        (i = $(n.useCallback(() => (0, H.Du)(y), [y]))),
        (r = $(
            n.useCallback(() => {
                var t;
                return (
                    (t = "stable"),
                    Promise.all([(0, H.DM)(y, t), (0, H.ms)(y, t)]).then((t) => {
                        let [e, a] = t;
                        return { points: e, window: a };
                    })
                );
            }, [y]),
        )),
        (d = $(n.useCallback(() => (s ? (0, H.DM)(y, "preview") : Promise.resolve(O)), [y, s]))),
        (o = $(n.useCallback(() => (s ? (0, H.ms)(y, "preview") : Promise.resolve(null)), [y, s]))),
        (m = r.refresh),
        (x = d.refresh),
        (h = o.refresh),
        (g = n.useCallback(() => {
            (m(), x(), h());
        }, [m, x, h])),
        (j = a.map((t) => {
            var e, a;
            let l, n;
            return {
                environment: t,
                backups:
                    "preview" === t
                        ? ((e = d),
                          (a = o),
                          (l = e.state),
                          (n = a.state),
                          {
                              state:
                                  "failed" === l.status || "failed" === n.status
                                      ? { status: "failed" }
                                      : "loading" === l.status || "loading" === n.status
                                        ? { status: "loading" }
                                        : null == n.data
                                          ? { status: "failed" }
                                          : {
                                                status: "loaded",
                                                data: { points: l.data, window: n.data },
                                                nowMs: l.nowMs,
                                            },
                              retry: function () {
                                  (e.retry(), a.retry());
                              },
                              refresh: function () {
                                  (e.refresh(), a.refresh());
                              },
                          })
                        : r,
            };
        })),
        (b = i.state),
        (v = n.useMemo(() => {
            let t = new Map();
            if ("loaded" === b.status)
                for (let e of b.data.entries) {
                    let a = (0, B.ag)(e.subject);
                    null != a && t.set(e.sha, a);
                }
            return t;
        }, [b])),
        {
            sharedDatabase: !s,
            versions: i,
            databases: j,
            previewBackups: "loaded" === (p = d.state).status ? p.data : O,
            previewBackupsLoading: "loading" === p.status,
            refreshAllBackups: g,
            versionTitles: v,
        }),
        Y = (0, z.u)(y),
        Q = I(y),
        X = n.useCallback(
            (t, e) => {
                (N(), w(t, e));
            },
            [N, w],
        ),
        F = n.useCallback(
            (t, e) => {
                tn({
                    projectId: y,
                    environment: t.environment,
                    targetMs: e,
                    execute: () => (0, H.$D)(y, t.id),
                    onSettled: V,
                });
            },
            [y, V],
        );
    return (0, l.jsxs)(u.a, {
        transitionState: S,
        onClose: N,
        size: "md",
        title: W.intl.string(G.default["3hIVou"]),
        actions: [],
        children: [
            (0, l.jsxs)(E.V, {
                type: "top",
                selectedItem: P,
                onItemSelect: T,
                "aria-label": W.intl.string(G.default["/2GnYy"]),
                children: [
                    (0, l.jsx)(E.V.Item, { id: "versions", children: W.intl.string(G.default.aEg2bh) }),
                    (0, l.jsx)(E.V.Item, { id: "database", children: W.intl.string(G.default["GSu/n6"]) }),
                    (0, l.jsx)(E.V.Item, { id: "publishes", children: W.intl.string(G.default["656Avb"]) }),
                ],
            }),
            (0, l.jsx)(E.V.Panel, {
                id: P,
                className: J.nd,
                children:
                    "versions" === P
                        ? (0, l.jsx)(tl, {
                              versions: D.state,
                              previewBackups: R,
                              restoreDisabled: C || A || Y,
                              showsPublishState: Q,
                              onRetry: D.retry,
                              onRestore: X,
                          })
                        : "publishes" === P
                          ? (0, l.jsx)(K, { projectId: y }, y)
                          : (0, l.jsxs)(c.B, {
                                gap: 16,
                                children: [
                                    (0, l.jsx)(f.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: W.intl.formatToPlainString(G.default.ptsHZu, { days: 30 }),
                                    }),
                                    L.map((t) =>
                                        (0, l.jsx)(
                                            td,
                                            {
                                                projectId: y,
                                                database: t,
                                                sharedDatabase: M,
                                                versionTitles: q,
                                                busy: Y,
                                                onRestoreBackup: F,
                                                onSettled: V,
                                            },
                                            t.environment,
                                        ),
                                    ),
                                ],
                            }),
            }),
        ],
    });
}
