a.d(e, { default: () => ti });
var n = a(477900),
    r = a(582128),
    s = a(594247),
    l = a(70254),
    i = a(314116),
    o = a(404938),
    d = a(331322),
    u = a(534514),
    c = a(834730),
    f = a(43990),
    h = a(289873),
    m = a(866665),
    x = a(237528),
    g = a(858899),
    j = a(95477),
    b = a(441349),
    p = a(192308),
    v = a(123292),
    y = a(265872),
    w = a(165862),
    k = a(477782),
    C = a(408278),
    S = a(365199),
    P = a(761508),
    E = a(855986),
    T = a(260498),
    D = a(951178);
function N(t) {
    return (0, E.bG)([T.Ay], () => {
        let e = T.Ay.getProject(t);
        return null == e || (0, D._7)(e);
    });
}
var M = a(128761),
    $ = a(395592),
    I = a(517222),
    B = a(967008);
function z(t) {
    let [e, a] = r.useState(0),
        [n, s] = r.useState(null);
    r.useEffect(() => {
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
    let l = r.useCallback(() => {
            (s(null), a((t) => t + 1));
        }, []),
        i = r.useCallback(() => a((t) => t + 1), []);
    return { state: null != n && n.load === t ? n.state : { status: "loading" }, retry: l, refresh: i };
}
let L = [];
var A = a(642789);
(a(134528), a(947204));
var O = a(536637),
    H = a.n(O),
    R = a(688954),
    q = a(258576),
    V = a(146587),
    G = a(131270),
    K = a(165648);
function Q(t) {
    let e,
        a,
        s,
        { projectId: l, id: i, notesCache: o } = t,
        { state: u, retry: h } =
            ((e = `${l}/${i}`),
            (a = z(
                r.useCallback(() => {
                    let t = o.get(e);
                    if (t?.status === "loaded") return Promise.resolve(t.data);
                    if (t?.status === "loading") return t.promise;
                    let a = (async function (t, e) {
                        let a = await (0, R.h)(t, `/agent/publish-history/${encodeURIComponent(e)}/notes`, {
                            method: "POST",
                        });
                        if (!a.ok) throw Error(`publish history notes failed (${a.status})`);
                        return (await a.json()).notes;
                    })(l, i).then(
                        (t) => (o.set(e, { status: "loaded", data: t, nowMs: Date.now() }), t),
                        (t) => {
                            throw (o.delete(e), t);
                        },
                    );
                    return (o.set(e, { status: "loading", promise: a }), a);
                }, [l, i, o, e]),
            )),
            (s = o.get(e)),
            { ...a, state: s?.status === "loaded" ? s : a.state });
    if ("failed" === u.status)
        return (0, n.jsxs)(d.B, {
            gap: 8,
            children: [
                (0, n.jsx)(c.E, {
                    variant: "body-sm/normal",
                    color: "text-muted",
                    children: V.intl.string(q.default.cBIaeW),
                }),
                (0, n.jsx)(f.$, {
                    variant: "secondary",
                    size: "sm",
                    text: V.intl.string(q.default.HOuQ9H),
                    onClick: h,
                }),
            ],
        });
    let m = "loaded" === u.status ? u.data : null;
    return (0, n.jsx)("div", {
        role: "status",
        className: G.Q2,
        children: (0, n.jsx)(c.E, {
            variant: "body-sm/normal",
            className: K.PT,
            children:
                "loading" === u.status
                    ? V.intl.string(q.default["LmWLc+"])
                    : null == m
                      ? V.intl.string(q.default.hcrQOo)
                      : "" === m
                        ? V.intl.string(q.default["0bDcBs"])
                        : (0, A.U)(m, !0, { allowList: !0, allowHeading: !0, allowLinks: !1 }),
        }),
    });
}
let W = r.memo(function (t) {
    var e;
    let { projectId: a, entry: s, notesCache: l } = t,
        [i, o] = r.useState(!1),
        u = r.useId(),
        h = ((e = s.publishedAt), V.intl.formatToPlainString(q.default["/spQzC"], { date: H()(e).format("LLL") }));
    return (0, n.jsx)("li", {
        className: G.f_,
        children: (0, n.jsxs)(d.B, {
            gap: 12,
            children: [
                (0, n.jsx)(c.E, { variant: "body-md/medium", children: h }),
                (0, n.jsx)(f.$, {
                    variant: "secondary",
                    size: "sm",
                    text: V.intl.string(i ? q.default["Qro2x/"] : q.default.ufHcsq),
                    "aria-label": V.intl.formatToPlainString(q.default["M9L+3I"], { title: h }),
                    "aria-expanded": i,
                    "aria-controls": u,
                    onClick: () => o((t) => !t),
                }),
                (0, n.jsx)("div", {
                    id: u,
                    hidden: !i,
                    children: i ? (0, n.jsx)(Q, { projectId: a, id: s.id, notesCache: l }) : null,
                }),
            ],
        }),
    });
});
function X(t) {
    let { projectId: e } = t,
        a = (function (t) {
            let e = r.useMemo(() => new Map(), []),
                [a, n] = r.useState([null]),
                s = a.at(-1) ?? null,
                l = z(
                    r.useCallback(
                        () =>
                            (async function (t, e) {
                                let a = await (0, R.h)(t, "/agent/publish-history", {
                                    query: null == e ? void 0 : { before: e },
                                });
                                if (!a.ok) throw Error(`publish history failed (${a.status})`);
                                return await a.json();
                            })(t, s),
                        [t, s],
                    ),
                ),
                i = "loaded" === l.state.status ? l.state.data.nextCursor : null;
            return {
                state: l.state,
                notesCache: e,
                page: a.length,
                hasPrevious: a.length > 1,
                hasNext: null != i,
                previous: () => n((t) => (t.length > 1 ? t.slice(0, -1) : t)),
                next: () => {
                    null != i && n((t) => [...t, i]);
                },
                retry: () => {
                    (n([null]), l.retry());
                },
            };
        })(e),
        { state: s } = a;
    return "loading" === s.status
        ? (0, n.jsx)(c.E, { variant: "body-sm/normal", children: V.intl.string(q.default["d/Wf8N"]) })
        : "failed" === s.status
          ? (0, n.jsxs)(d.B, {
                gap: 12,
                children: [
                    (0, n.jsx)(c.E, { variant: "body-sm/normal", children: V.intl.string(q.default.TzCJWI) }),
                    (0, n.jsx)(f.$, { variant: "secondary", text: V.intl.string(q.default.HOuQ9H), onClick: a.retry }),
                ],
            })
          : 0 === s.data.entries.length
            ? (0, n.jsx)(c.E, {
                  variant: "body-sm/normal",
                  color: "text-muted",
                  children: V.intl.string(q.default["19L92G"]),
              })
            : (0, n.jsxs)(d.B, {
                  gap: 16,
                  children: [
                      (0, n.jsx)(c.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: V.intl.string(q.default.Kzt1rI),
                      }),
                      (0, n.jsx)("ul", {
                          className: G.jO,
                          children: s.data.entries.map((t) =>
                              (0, n.jsx)(W, { projectId: e, entry: t, notesCache: a.notesCache }, t.id),
                          ),
                      }),
                      (0, n.jsxs)("nav", {
                          className: G.X$,
                          "aria-label": V.intl.string(q.default.uMdX5T),
                          children: [
                              (0, n.jsx)(f.$, {
                                  variant: "secondary",
                                  size: "sm",
                                  text: V.intl.string(q.default["4un98A"]),
                                  disabled: !a.hasPrevious,
                                  onClick: a.previous,
                              }),
                              (0, n.jsx)(c.E, {
                                  variant: "body-sm/normal",
                                  children: V.intl.formatToPlainString(q.default["54samz"], { page: a.page }),
                              }),
                              (0, n.jsx)(f.$, {
                                  variant: "secondary",
                                  size: "sm",
                                  text: V.intl.string(q.default.HqheLL),
                                  disabled: !a.hasNext,
                                  onClick: a.next,
                              }),
                          ],
                      }),
                  ],
              });
}
var Y = a(155899),
    F = a(796734);
function _(t) {
    let { title: e, body: a, onRetry: r } = t;
    return (0, n.jsx)("div", {
        className: F.wk,
        role: null != r ? "alert" : void 0,
        children: (0, n.jsxs)(d.B, {
            gap: 8,
            align: "center",
            children: [
                (0, n.jsx)(u.D, { variant: "heading-sm/semibold", children: e }),
                (0, n.jsx)(c.E, { variant: "body-sm/normal", color: "text-muted", children: a }),
                null != r
                    ? (0, n.jsx)(f.$, {
                          variant: "secondary",
                          size: "sm",
                          text: V.intl.string(q.default.HOuQ9H),
                          onClick: r,
                      })
                    : null,
            ],
        }),
    });
}
function U() {
    return (0, n.jsx)("div", { className: F.wk, children: (0, n.jsx)(h.y, {}) });
}
function J(t) {
    let { items: e, getMs: a, nowMs: r, renderItem: s } = t;
    return (0, n.jsx)(d.B, {
        gap: 16,
        children: (0, M.v9)(e, a, r).map((t) =>
            (0, n.jsxs)(
                "section",
                {
                    "aria-label": t.label ?? void 0,
                    children: [
                        null != t.label
                            ? (0, n.jsx)(c.E, {
                                  variant: "body-xs/semibold",
                                  color: "text-muted",
                                  className: F.$l,
                                  children: t.label,
                              })
                            : null,
                        (0, n.jsx)("ul", { className: F.Ge, children: t.items.map(s) }),
                    ],
                },
                t.key,
            ),
        ),
    });
}
function Z(t) {
    let { title: e, fullTitle: a, muted: r = !1, meta: s, trailing: l } = t;
    return (0, n.jsxs)("li", {
        className: F.nM,
        children: [
            (0, n.jsx)("div", {
                className: F.qg,
                children: (0, n.jsxs)(d.B, {
                    gap: 4,
                    children: [
                        (0, n.jsx)(m.m, {
                            text: null != a && a !== e ? a : null,
                            children: (0, n.jsx)(c.E, {
                                variant: "body-md/medium",
                                color: r ? "text-muted" : "text-default",
                                children: e,
                            }),
                        }),
                        (0, n.jsx)(d.B, { direction: "horizontal", gap: 8, align: "center", children: s }),
                    ],
                }),
            }),
            l,
        ],
    });
}
function tt(t) {
    let { versions: e, previewBackups: a, restoreDisabled: r, showsPublishState: s, onRetry: l, onRestore: i } = t;
    if ("loading" === e.status) return (0, n.jsx)(U, {});
    if ("failed" === e.status)
        return (0, n.jsx)(_, {
            title: V.intl.string(q.default.Xduqn2),
            body: V.intl.string(q.default.TOFCh3),
            onRetry: l,
        });
    let { entries: o, publishedSha: d } = e.data,
        u = (0, M.FA)(e.data);
    return 0 === o.length
        ? (0, n.jsx)(_, { title: V.intl.string(q.default.MczNnb), body: V.intl.string(q.default["8L/U2T"]) })
        : (0, n.jsx)(J, {
              items: o,
              getMs: (t) => (0, M.YD)(t.authoredAt),
              nowMs: e.nowMs,
              renderItem: (t) => {
                  let e = (0, M.T4)(t.subject, !0 === t.restored),
                      l = (0, M.YD)(t.authoredAt),
                      o = t.sha === u;
                  return (0, n.jsx)(
                      Z,
                      {
                          title: e.short,
                          fullTitle: e.full,
                          meta: (0, n.jsxs)(n.Fragment, {
                              children: [
                                  null != l
                                      ? (0, n.jsx)(c.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children: (0, M.nY)(l),
                                        })
                                      : null,
                                  s && o
                                      ? (0, n.jsx)(x.v, {
                                            text: V.intl.string(q.default.KVnLPd),
                                            variant: "blurpleLight",
                                        })
                                      : null,
                                  s && t.sha === d
                                      ? (0, n.jsx)(x.v, {
                                            text: V.intl.string(q.default.qulPhb),
                                            variant: "greenLight",
                                        })
                                      : null,
                              ],
                          }),
                          trailing:
                              o || !1 === t.restorable
                                  ? null
                                  : (0, n.jsx)(f.$, {
                                        variant: "secondary",
                                        size: "sm",
                                        text: V.intl.string(q.default["1NAPyC"]),
                                        "aria-label": V.intl.formatToPlainString(q.default["2KgEnm"], {
                                            title: e.short,
                                        }),
                                        disabled: r,
                                        onClick: () =>
                                            (0, Y.F)({ matchingBackup: (0, M.y0)(t, a), onConfirm: (e) => i(t, e) }),
                                    }),
                      },
                      t.sha,
                  );
              },
          });
}
function te(t) {
    let { projectId: e, environment: a, targetMs: n, execute: r, onSettled: s } = t,
        l = (0, M.Nc)(a, n);
    (0, i.A)({
        title: l.title,
        subtitle: l.body,
        confirmText: l.confirmText,
        variant: l.critical ? "critical" : "primary",
        onConfirm: async (t) => {
            let a = await (0, B.b)(e, r);
            if (a.ok) {
                ((0, g.P0)({ text: V.intl.string(q.default.yHchfE), variant: "success" }), s());
                return;
            }
            if ("unconfirmed" === a.code) {
                ((0, g.P0)({ text: V.intl.string(q.default.iqN7YA), variant: "critical" }), s());
                return;
            }
            throw (
                "expired" === a.code && s(),
                t(V.intl.string("expired" === a.code ? q.default.a5pfx4 : q.default.uyjFNZ)),
                Error(`data rewind ${a.code}`)
            );
        },
    });
}
function ta(t) {
    let { projectId: e, environment: a, onSaved: s, transitionState: l, onClose: i } = t,
        [d, u] = r.useState(""),
        [c, f] = r.useState(!1),
        [h, m] = r.useState(!1);
    return (0, n.jsx)(o.a, {
        transitionState: l,
        onClose: i,
        title: V.intl.string(q.default.qywOto),
        subtitle: V.intl.formatToPlainString(q.default.sXGNm5, { environment: (0, M.K1)(a) }),
        notice: h ? { message: V.intl.string(q.default.TOxYEF), type: "critical", role: "alert" } : void 0,
        actions: [
            { text: V.intl.string(V.t["ETE/oC"]), variant: "secondary", onClick: i },
            {
                text: V.intl.string(q.default["5/xCdF"]),
                variant: "primary",
                loading: c,
                onClick: function () {
                    (f(!0),
                        m(!1),
                        (0, $.x)(e, () => (0, I._m)(e, a, d))
                            .then((t) => {
                                if (null == t) throw Error("database busy");
                            })
                            .then(
                                () => {
                                    ((0, g.P0)({ text: V.intl.string(q.default.OoHJfv), variant: "success" }),
                                        s(),
                                        i());
                                },
                                () => {
                                    (f(!1), m(!0));
                                },
                            ));
                },
            },
        ],
        children: (0, n.jsx)(j.k, {
            label: V.intl.string(q.default.WKmhsD),
            value: d,
            onChange: u,
            maxLength: 200,
            disabled: c,
        }),
    });
}
function tn(t) {
    return (0, s.tR)((0, s.Bq)(new Date(t), (0, l.Xj)()));
}
function tr(t) {
    let { projectId: e, environment: a, restoreWindow: i, onSettled: d, transitionState: u, onClose: c } = t,
        [f] = r.useState(() => Date.now()),
        [h, m] = r.useState(null),
        x = i.earliestRestoreTimestampMs,
        g = null != h ? h.toDate((0, l.Xj)()).getTime() : null,
        j = null != g && g >= x && g <= f;
    return (0, n.jsx)(o.a, {
        transitionState: u,
        onClose: c,
        title: V.intl.string(q.default.L2iFYN),
        subtitle: V.intl.formatToPlainString(q.default.MbjMdo, { days: 30 }),
        actions: [
            { text: V.intl.string(V.t["ETE/oC"]), variant: "secondary", onClick: c },
            {
                text: V.intl.string(q.default.vzbISt),
                variant: "critical-primary",
                disabled: !j,
                onClick: () => {
                    null != g &&
                        j &&
                        (c(),
                        te({
                            projectId: e,
                            environment: a,
                            targetMs: g,
                            execute: () => (0, I.dz)(e, a, g),
                            onSettled: d,
                        }));
                },
            },
        ],
        children: (0, n.jsx)(b.l, {
            label: V.intl.string(q.default["8lOVBi"]),
            granularity: "minute",
            value: h,
            onChange: (t) => m(null == t ? null : (0, s.tR)(t)),
            minValue: tn(x),
            maxValue: tn(f),
            errorMessage: null == g || j ? void 0 : V.intl.formatToPlainString(q.default["E+5VOP"], { days: 30 }),
        }),
    });
}
function ts(t) {
    let e,
        {
            projectId: a,
            database: s,
            sharedDatabase: l,
            versionTitles: i,
            busy: o,
            onRestoreBackup: h,
            onSettled: m,
        } = t,
        [x, g] = r.useState(!1),
        j = r.useId(),
        { environment: b, backups: y } = s,
        w = (0, M.u4)(b, l),
        k = "loaded" === y.state.status ? y.state.data.window : null,
        C = y.state;
    if ("loading" === C.status) e = (0, n.jsx)(U, {});
    else if ("failed" === C.status)
        e = (0, n.jsx)(_, {
            title: V.intl.string(q.default.Xduqn2),
            body: V.intl.string(q.default["VGh9H+"]),
            onRetry: y.retry,
        });
    else if (0 === C.data.points.length)
        e = (0, n.jsx)(c.E, {
            variant: "body-sm/normal",
            color: "text-muted",
            children: V.intl.string(q.default.G2DTWl),
        });
    else {
        let { shown: t, collapsible: a } = (0, M.KA)(C.data.points, x);
        e = (0, n.jsxs)(d.B, {
            gap: 4,
            children: [
                (0, n.jsx)("ul", {
                    className: F.Ge,
                    children: t.map((t) => {
                        let e = (0, M.fd)(t, i),
                            { restoreToMs: a } = e;
                        return (0, n.jsx)(
                            Z,
                            {
                                title: e.title,
                                muted: null == a,
                                meta: (0, n.jsx)(c.E, {
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    children: e.detail,
                                }),
                                trailing:
                                    null == a
                                        ? (0, n.jsx)(c.E, {
                                              variant: "body-sm/normal",
                                              color: "text-muted",
                                              children: V.intl.string(q.default.zPhIa9),
                                          })
                                        : (0, n.jsx)(f.$, {
                                              variant: "secondary",
                                              size: "sm",
                                              text: V.intl.string(q.default.K3Q49G),
                                              "aria-label": V.intl.formatToPlainString(q.default["hXP0m/"], {
                                                  title: e.title,
                                              }),
                                              disabled: o,
                                              onClick: () => h(t, a),
                                          }),
                            },
                            t.id,
                        );
                    }),
                }),
                a
                    ? (0, n.jsx)(d.B, {
                          align: "start",
                          children: (0, n.jsx)(v.Q, {
                              text: V.intl.string(x ? q.default.GgleNC : q.default.qCWKAE),
                              onClick: () => g((t) => !t),
                          }),
                      })
                    : null,
            ],
        });
    }
    return (0, n.jsx)("section", {
        "aria-labelledby": j,
        className: F.$H,
        children: (0, n.jsxs)(d.B, {
            gap: 12,
            children: [
                (0, n.jsxs)(d.B, {
                    direction: "horizontal",
                    justify: "space-between",
                    align: "center",
                    gap: 12,
                    children: [
                        (0, n.jsx)(u.D, { variant: "heading-lg/semibold", id: j, children: w }),
                        (0, n.jsx)(tl, {
                            label: V.intl.formatToPlainString(q.default.tmSDLN, { database: w }),
                            saveDisabled: "failed" === C.status || o,
                            restoreDisabled: null == k || o,
                            onSaveBackup: function () {
                                return (0, p.mM)(() =>
                                    Promise.resolve((t) =>
                                        (0, n.jsx)(ta, { ...t, projectId: a, environment: b, onSaved: m }),
                                    ),
                                );
                            },
                            onRestoreToTime: function () {
                                null != k &&
                                    (0, p.mM)(() =>
                                        Promise.resolve((t) =>
                                            (0, n.jsx)(tr, {
                                                ...t,
                                                projectId: a,
                                                environment: b,
                                                restoreWindow: k,
                                                onSettled: m,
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
function tl(t) {
    let { label: e, saveDisabled: a, restoreDisabled: s, onSaveBackup: l, onRestoreToTime: i } = t,
        o = r.useRef(null);
    return (0, n.jsx)(y.Y, {
        targetElementRef: o,
        position: "bottom",
        align: "right",
        animation: y.Y.Animation.NONE,
        renderPopout: (t) => {
            let { closePopout: r } = t;
            return (0, n.jsxs)(w.W, {
                navId: "conjure-history-database-options",
                "aria-label": e,
                onClose: r,
                onSelect: r,
                children: [
                    (0, n.jsx)(k.Dr, {
                        id: "back-up-now",
                        label: V.intl.string(q.default.uNd2Je),
                        disabled: a,
                        action: l,
                    }),
                    (0, n.jsx)(k.Dr, {
                        id: "restore-to-time",
                        label: V.intl.string(q.default.Xi6pDt),
                        disabled: s,
                        action: i,
                    }),
                ],
            });
        },
        children: (t, a) => {
            let { onClick: r } = t,
                { isShown: s } = a;
            return (0, n.jsx)("div", {
                ref: o,
                children: (0, n.jsx)(m.m, {
                    text: e,
                    children: (0, n.jsx)(C.K, {
                        icon: S.MoreHorizontalIcon,
                        variant: "secondary",
                        size: "sm",
                        "aria-label": e,
                        "aria-haspopup": "menu",
                        "aria-expanded": s,
                        onClick: r,
                    }),
                }),
            });
        },
    });
}
function ti(t) {
    let e,
        a,
        s,
        l,
        i,
        u,
        f,
        h,
        m,
        x,
        g,
        j,
        b,
        p,
        v,
        {
            projectId: y,
            restoreDisabled: w,
            onRestoreVersion: k,
            initialTab: C = "versions",
            transitionState: S,
            onClose: E,
        } = t,
        [T, D] = r.useState(C),
        {
            sharedDatabase: B,
            versions: A,
            databases: O,
            previewBackups: H,
            previewBackupsLoading: R,
            refreshAllBackups: G,
            versionTitles: K,
        } = ((e = N(y)),
        (s = (a = r.useMemo(() => (e ? ["stable", "preview"] : ["stable"]), [e])).includes("preview")),
        (l = z(r.useCallback(() => (0, I.Du)(y), [y]))),
        (i = z(
            r.useCallback(() => {
                var t;
                return (
                    (t = "stable"),
                    Promise.all([(0, I.DM)(y, t), (0, I.ms)(y, t)]).then((t) => {
                        let [e, a] = t;
                        return { points: e, window: a };
                    })
                );
            }, [y]),
        )),
        (u = z(r.useCallback(() => (s ? (0, I.DM)(y, "preview") : Promise.resolve(L)), [y, s]))),
        (f = z(r.useCallback(() => (s ? (0, I.ms)(y, "preview") : Promise.resolve(null)), [y, s]))),
        (h = i.refresh),
        (m = u.refresh),
        (x = f.refresh),
        (g = r.useCallback(() => {
            (h(), m(), x());
        }, [h, m, x])),
        (j = a.map((t) => {
            var e, a;
            let n, r;
            return {
                environment: t,
                backups:
                    "preview" === t
                        ? ((e = u),
                          (a = f),
                          (n = e.state),
                          (r = a.state),
                          {
                              state:
                                  "failed" === n.status || "failed" === r.status
                                      ? { status: "failed" }
                                      : "loading" === n.status || "loading" === r.status
                                        ? { status: "loading" }
                                        : null == r.data
                                          ? { status: "failed" }
                                          : {
                                                status: "loaded",
                                                data: { points: n.data, window: r.data },
                                                nowMs: n.nowMs,
                                            },
                              retry: function () {
                                  (e.retry(), a.retry());
                              },
                              refresh: function () {
                                  (e.refresh(), a.refresh());
                              },
                          })
                        : i,
            };
        })),
        (b = l.state),
        (p = r.useMemo(() => {
            let t = new Map();
            if ("loaded" === b.status) for (let e of b.data.entries) t.set(e.sha, (0, M.T4)(e.subject).short);
            return t;
        }, [b])),
        {
            sharedDatabase: !s,
            versions: l,
            databases: j,
            previewBackups: "loaded" === (v = u.state).status ? v.data : L,
            previewBackupsLoading: "loading" === v.status,
            refreshAllBackups: g,
            versionTitles: p,
        }),
        Q = (0, $.u)(y),
        W = N(y),
        Y = r.useCallback(
            (t, e) => {
                (E(), k(t, e));
            },
            [E, k],
        ),
        _ = r.useCallback(
            (t, e) => {
                te({
                    projectId: y,
                    environment: t.environment,
                    targetMs: e,
                    execute: () => (0, I.$D)(y, t.id),
                    onSettled: G,
                });
            },
            [y, G],
        );
    return (0, n.jsxs)(o.a, {
        transitionState: S,
        onClose: E,
        size: "md",
        title: V.intl.string(q.default["3hIVou"]),
        actions: [],
        children: [
            (0, n.jsxs)(P.V, {
                type: "top",
                selectedItem: T,
                onItemSelect: D,
                "aria-label": V.intl.string(q.default["/2GnYy"]),
                children: [
                    (0, n.jsx)(P.V.Item, { id: "versions", children: V.intl.string(q.default.aEg2bh) }),
                    (0, n.jsx)(P.V.Item, { id: "database", children: V.intl.string(q.default["GSu/n6"]) }),
                    (0, n.jsx)(P.V.Item, { id: "publishes", children: V.intl.string(q.default["656Avb"]) }),
                ],
            }),
            (0, n.jsx)(P.V.Panel, {
                id: T,
                className: F.nd,
                children:
                    "versions" === T
                        ? (0, n.jsx)(tt, {
                              versions: A.state,
                              previewBackups: H,
                              restoreDisabled: w || R || Q,
                              showsPublishState: W,
                              onRetry: A.retry,
                              onRestore: Y,
                          })
                        : "publishes" === T
                          ? (0, n.jsx)(X, { projectId: y }, y)
                          : (0, n.jsxs)(d.B, {
                                gap: 24,
                                children: [
                                    (0, n.jsx)(c.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: V.intl.formatToPlainString(q.default.ptsHZu, { days: 30 }),
                                    }),
                                    O.map((t) =>
                                        (0, n.jsx)(
                                            ts,
                                            {
                                                projectId: y,
                                                database: t,
                                                sharedDatabase: B,
                                                versionTitles: K,
                                                busy: Q,
                                                onRestoreBackup: _,
                                                onSettled: G,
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
