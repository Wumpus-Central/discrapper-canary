t.d(l, { ConjurePerfTraceModalView: () => L, default: () => W });
var n = t(477900),
    a = t(582128),
    r = t(855986),
    s = t(683063),
    o = t(834730),
    i = t(320448),
    d = t(847374),
    c = t(939249),
    u = t(738188),
    x = t(430993),
    m = t(43990),
    h = t(364840),
    b = t(234103),
    j = t(20742),
    f = t(990779),
    y = t(41797),
    p = t(488412),
    v = t(204512),
    k = t(667931),
    g = t(311540),
    N = t(659813);
let $ = { collapsed: new Set(), revealed: new Set() };
var w = t(296032),
    E = t(258576),
    C = t(146587),
    S = t(872892);
function T(e) {
    return e.endMark ? S.xl : w.d[e.colorSlot];
}
function M(e) {
    return `conjure-perf-trace-${e}`;
}
function I(e) {
    return `${Math.round(10 * e) / 10}ms`;
}
function A(e) {
    return w.d[(0, y.bF)(v.s, e)];
}
function K(e, l, t, n) {
    let a = A(v.C.NETWORK);
    return [
        { label: "Connect", value: I(e.connectMs), color: a, details: t },
        { label: "Waiting for first byte", value: I(e.waitMs), color: A(l), details: n },
        { label: "Download", value: I(e.downloadMs), color: a },
    ];
}
function R(e) {
    let { start: l, end: t, extent: a, barClass: r, requestTiming: i, duration: d } = e,
        c = (l / a) * 100,
        u = ((t - l) / a) * 100,
        x = { "--custom-conjure-perf-trace-left": String(c), "--custom-conjure-perf-trace-width": String(u) },
        m = null == r ? null : (0, n.jsx)("div", { className: r });
    if (i?.phases != null && t > l) {
        let { connectMs: e, waitMs: a, downloadMs: r } = i.phases,
            o = (e) => `${(e / (t - l)) * 100}%`;
        ((x["--custom-conjure-perf-trace-connect"] = o(e)),
            (x["--custom-conjure-perf-trace-wait"] = o(a)),
            (x["--custom-conjure-perf-trace-download"] = o(r)));
        let d = K(i.phases, i.waitCategory),
            c = d
                .map((e) => {
                    let { label: l, value: t } = e;
                    return `${l} ${t}`.replaceAll(" ", "\xa0");
                })
                .join(" ");
        m = (0, n.jsx)(s.u, {
            body: c,
            children: (0, n.jsx)("div", {
                className: `${S.M0} ${S.Nd}`,
                children: d.map((e) => {
                    let { label: l, color: t } = e;
                    return (0, n.jsx)("span", { className: t }, l);
                }),
            }),
        });
    }
    return (0, n.jsxs)("div", {
        className: S.c1,
        style: x,
        children: [
            m,
            (0, n.jsx)(o.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                className: `${S.p0} ${c + u > 85 ? S.EU : S.jh}`,
                children: d,
            }),
        ],
    });
}
function F(e) {
    let { node: l, extent: t, collapsed: r, selected: s, onSelect: x, onToggle: m, onExpandSubtree: h } = e,
        b = l.children.length > 0,
        j = r ? i.ChevronSmallRightIcon : d.ChevronSmallDownIcon,
        f = a.useCallback(
            (e) => {
                (e.shiftKey && h(l.key), x(l.key));
            },
            [l.key, h, x],
        ),
        y = a.useCallback(
            (e) => {
                (e.stopPropagation(), e.shiftKey ? h(l.key) : m(l.key));
            },
            [l.key, h, m],
        );
    return (0, n.jsxs)(c.D, {
        tag: "div",
        role: "treeitem",
        id: M(l.key),
        tabIndex: -1,
        "aria-level": l.depth + 1,
        "aria-expanded": b ? !r : void 0,
        "aria-selected": s,
        className: `${S.$y} ${s ? S.wQ : ""}`,
        onClick: f,
        children: [
            (0, n.jsxs)("div", {
                className: S.So,
                style: { "--custom-conjure-perf-trace-depth": String(l.depth) },
                children: [
                    b
                        ? (0, n.jsx)(c.D, {
                              tag: "span",
                              "aria-hidden": !0,
                              tabIndex: -1,
                              className: S.ai,
                              onClick: y,
                              children: (0, n.jsx)(j, { size: "xs", color: "currentColor" }),
                          })
                        : (0, n.jsx)("span", { className: S.YJ }),
                    (0, n.jsx)(o.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        tabularNumbers: !0,
                        className: S.U9,
                        children: l.descendants > 0 ? l.descendants : "",
                    }),
                    (0, n.jsx)("span", { className: `${S.nf} ${T(l)}` }),
                    (0, n.jsx)(o.E, {
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: S.eu,
                        children: l.service,
                    }),
                    (0, n.jsx)(o.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: S.MQ,
                        children: l.operation,
                    }),
                    l.count > 1
                        ? (0, n.jsx)(o.E, {
                              variant: "body-xs/semibold",
                              color: "text-default",
                              className: S.qS,
                              children: `\xd7${l.count}`,
                          })
                        : null,
                    l.failed ? (0, n.jsx)(u.WarningIcon, { size: "xs", color: "currentColor", className: S.ik }) : null,
                ],
            }),
            (0, n.jsx)(R, {
                start: l.start,
                end: l.end,
                extent: t,
                barClass: (function (e) {
                    if (e.endMark) return null;
                    let l = e.marker ? `${S.M0} ${S.Mx}` : S.M0;
                    return e.failed ? `${l} ${S.Nh}` : e.running ? `${l} ${S.rF}` : `${l} ${w.d[e.colorSlot]}`;
                })(l),
                requestTiming: l.span.requestTiming,
                duration: (0, p.n2)(l),
            }),
        ],
    });
}
function Q(e) {
    let { row: l, extent: t, selected: a, onReveal: r } = e;
    return (0, n.jsxs)(c.D, {
        tag: "div",
        role: "treeitem",
        id: M(l.key),
        tabIndex: -1,
        "aria-level": l.depth + 1,
        "aria-expanded": !1,
        "aria-selected": a,
        className: `${S.$y} ${a ? S.wQ : ""}`,
        onClick: () => r(l.parentKey),
        children: [
            (0, n.jsxs)("div", {
                className: S.So,
                style: { "--custom-conjure-perf-trace-depth": String(l.depth) },
                children: [
                    (0, n.jsx)("span", {
                        className: S.ai,
                        children: (0, n.jsx)(i.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                    }),
                    (0, n.jsx)("span", { className: S.U9 }),
                    (0, n.jsx)("span", { className: `${S.nf} ${S.dL}` }),
                    (0, n.jsx)(o.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        className: S.MQ,
                        children: (0, p.oX)(l),
                    }),
                ],
            }),
            (0, n.jsx)(R, {
                start: l.start,
                end: l.end,
                extent: t,
                barClass: `${S.M0} ${S.ab} ${S.dL}`,
                duration: (0, p.Zy)(l.totalMs),
            }),
        ],
    });
}
function z(e) {
    let { timing: l, hasChildren: t } = e,
        { phases: r, waitCategory: s } = l,
        i =
            v.s.categories.find((e) => {
                let { id: l } = e;
                return l === s;
            })?.label ?? s;
    if (null == r)
        return (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(o.E, { variant: "body-xs/semibold", color: "text-muted", children: "Wait" }),
                (0, n.jsx)(o.E, {
                    variant: "body-xs/normal",
                    selectable: !0,
                    children: `Browser timing unavailable. The full request counts toward ${i}.`,
                }),
            ],
        });
    let d = t
            ? `Includes child calls. The remaining wait counts toward ${i}.`
            : s === v.C.NETWORK
              ? "The wait counts toward Network."
              : `No server breakdown. The wait counts toward ${i}.`,
        { queueMs: c, dnsMs: u, tcpMs: x, tlsMs: m } = r,
        h = `Queue ${I(c)} \xb7 DNS ${I(u)} \xb7 TCP ${I(x)} \xb7 TLS ${I(m)}`;
    return (0, n.jsx)(n.Fragment, {
        children: K(r, s, h, d).map((e) => {
            let { label: l, value: t, color: r, details: s } = e;
            return (0, n.jsxs)(
                a.Fragment,
                {
                    children: [
                        (0, n.jsxs)(o.E, {
                            variant: "body-xs/semibold",
                            color: "text-muted",
                            className: S.fI,
                            children: [(0, n.jsx)("span", { className: `${S.nf} ${r}` }), l],
                        }),
                        (0, n.jsxs)("div", {
                            children: [
                                (0, n.jsx)(o.E, {
                                    variant: "body-xs/normal",
                                    tabularNumbers: !0,
                                    selectable: !0,
                                    children: t,
                                }),
                                null != s
                                    ? (0, n.jsx)(o.E, {
                                          variant: "body-xs/normal",
                                          color: "text-subtle",
                                          tabularNumbers: !0,
                                          selectable: !0,
                                          children: s,
                                      })
                                    : null,
                            ],
                        }),
                    ],
                },
                l,
            );
        }),
    });
}
function D(e) {
    let { node: l } = e;
    return null == l
        ? (0, n.jsx)(o.E, {
              variant: "body-sm/normal",
              color: "text-muted",
              children: "Select a span to see its details.",
          })
        : (0, n.jsxs)("div", {
              className: S._0,
              children: [
                  (0, n.jsxs)("div", {
                      className: S.kc,
                      children: [
                          (0, n.jsx)("span", { className: `${S.nf} ${T(l)}` }),
                          (0, n.jsx)(o.E, { variant: "body-sm/semibold", color: "text-strong", children: l.service }),
                          (0, n.jsx)(o.E, { variant: "body-sm/normal", color: "text-default", children: l.operation }),
                      ],
                  }),
                  null == l.span.requestTiming
                      ? null
                      : (0, n.jsx)(z, { timing: l.span.requestTiming, hasChildren: l.children.length > 0 }),
                  (0, p.qL)(l).map((e) => {
                      let { title: l, rows: t } = e;
                      return (0, n.jsxs)(
                          a.Fragment,
                          {
                              children: [
                                  null == l
                                      ? null
                                      : (0, n.jsx)(o.E, {
                                            variant: "body-xs/semibold",
                                            color: "text-strong",
                                            className: S.xd,
                                            children: l,
                                        }),
                                  t.map((e) => {
                                      let { label: l, value: t, block: r } = e;
                                      return (0, n.jsxs)(
                                          a.Fragment,
                                          {
                                              children: [
                                                  (0, n.jsx)(o.E, {
                                                      variant: "body-xs/semibold",
                                                      color: "text-muted",
                                                      children: l,
                                                  }),
                                                  r
                                                      ? (0, n.jsx)(o.E, {
                                                            variant: "mono-md/bold",
                                                            color: "text-default",
                                                            selectable: !0,
                                                            className: S.vl,
                                                            children: t,
                                                        })
                                                      : (0, n.jsx)(o.E, {
                                                            variant: "body-xs/normal",
                                                            color: "text-default",
                                                            tabularNumbers: !0,
                                                            selectable: !0,
                                                            children: t,
                                                        }),
                                              ],
                                          },
                                          l,
                                      );
                                  }),
                              ],
                          },
                          l ?? "timing",
                      );
                  }),
              ],
          });
}
function _(e) {
    let { trace: l } = e,
        t = a.useMemo(() => (0, g.k)(l), [l]);
    return (0, n.jsx)(w.A, { stats: t });
}
function q(e) {
    let { trace: l } = e,
        t = (function (e) {
            let l = a.useMemo(() => (null == e ? null : (0, k.TK)(e, (0, N.p)(e))), [e]),
                [t, n] = a.useState(() => (null == l ? $ : (0, k.hB)(l))),
                [r, s] = a.useState(null),
                o = a.useRef(null == l ? new Set() : (0, k.x7)(l));
            a.useEffect(() => {
                if (null == l) return;
                let e = o.current;
                ((o.current = (0, k.x7)(l)), n((t) => (0, k._0)(t, l, e)));
            }, [l]);
            let i = a.useMemo(() => (null == l ? [] : (0, k.wu)(l, t)), [l, t]),
                d = a.useCallback(
                    (e) => {
                        let t = null == l ? null : (0, k.IE)(l, e);
                        null != t && n((e) => (0, k.TN)(e, t));
                    },
                    [l],
                ),
                c = a.useCallback((e) => {
                    n((l) => ({ ...l, revealed: new Set(l.revealed).add(e) }));
                }, []),
                u = a.useCallback(
                    (e) => {
                        let t = null == l ? null : (0, k.IE)(l, e);
                        null != t && n((e) => (0, k.H$)(e, t));
                    },
                    [l],
                ),
                x = a.useCallback(() => {
                    null != l && n((0, k.vH)(l));
                }, [l]),
                m = a.useCallback(() => {
                    null != l && n((0, k.rQ)(l));
                }, [l]),
                h = a.useCallback(() => {
                    null != l && n((0, k.hB)(l));
                }, [l]),
                b = i.find((e) => e.key === r);
            return {
                rows: i,
                collapsed: t.collapsed,
                selectedKey: r,
                selected: b?.kind === "node" ? b.node : null,
                toggle: d,
                reveal: c,
                expandSubtree: u,
                select: s,
                expandAll: x,
                collapseAll: m,
                reset: h,
            };
        })(l),
        { rows: r, collapsed: s, selected: i, selectedKey: d, select: c, toggle: u, reveal: b, expandSubtree: j } = t,
        f = (0, k.dj)(l),
        y = a.useMemo(() => (0, k.nF)(f), [f]),
        v = y.length > 1 ? ((y[1] - y[0]) / f) * 100 : 100,
        g = S.Zu,
        w = { "--custom-conjure-perf-trace-step": String(v) };
    if (null != l.ended_at) {
        let e = (l.ended_at / f) * 100;
        ((g = `${S.Zu} ${S.d3}`), (w["--custom-conjure-perf-trace-ended"] = String(e)));
    }
    let T = a.useCallback(
        (e) => {
            let l,
                t = r.findIndex((e) => e.key === d),
                n = r[t];
            if ("ArrowDown" === e.key) l = r[Math.min(r.length - 1, t + 1)];
            else if ("ArrowUp" === e.key) l = r[Math.max(0, t - 1)];
            else if (null == n) return;
            else if ("smaller" === n.kind && ("ArrowRight" === e.key || "Enter" === e.key)) b(n.parentKey);
            else if ("node" === n.kind && "ArrowRight" === e.key && e.shiftKey) j(n.key);
            else if ("node" === n.kind && "ArrowRight" === e.key && s.has(n.key)) u(n.key);
            else {
                if ("node" !== n.kind || "ArrowLeft" !== e.key || !(n.node.children.length > 0) || s.has(n.key)) return;
                u(n.key);
            }
            (e.preventDefault(),
                null != l && (c(l.key), document.getElementById(M(l.key))?.scrollIntoView({ block: "nearest" })));
        },
        [s, j, b, r, c, d, u],
    );
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(x.c, {
                children: [
                    (0, n.jsxs)("div", {
                        className: S.z,
                        children: [
                            (0, n.jsx)(o.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                tabularNumbers: !0,
                                children: (0, p.LK)(l),
                            }),
                            (0, n.jsx)(o.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, p.Tl)(l),
                            }),
                            null == l.launchInfo
                                ? null
                                : (0, n.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      selectable: !0,
                                      children: l.launchInfo,
                                  }),
                            null == l.started_by
                                ? null
                                : (0, n.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: C.intl.formatToPlainString(E.default.qrxxEn, {
                                          name: l.started_by.trace_name,
                                      }),
                                  }),
                            0 === l.dropped
                                ? null
                                : (0, n.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-feedback-warning",
                                      children: C.intl.formatToPlainString(E.default.k816xe, { count: l.dropped }),
                                  }),
                        ],
                    }),
                    (0, n.jsx)(_, { trace: l }),
                    (0, n.jsxs)("div", {
                        className: S.KE,
                        children: [
                            (0, n.jsx)(m.$, {
                                size: "sm",
                                variant: "secondary",
                                text: C.intl.string(E.default["lXKLs/"]),
                                onClick: t.reset,
                            }),
                            (0, n.jsx)(m.$, {
                                size: "sm",
                                variant: "secondary",
                                text: C.intl.string(E.default["TcW+PW"]),
                                onClick: t.expandAll,
                            }),
                            (0, n.jsx)(m.$, {
                                size: "sm",
                                variant: "secondary",
                                text: C.intl.string(E.default.gdNkw5),
                                onClick: t.collapseAll,
                            }),
                            (0, n.jsx)(o.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: C.intl.string(E.default.QUfY2T),
                            }),
                        ],
                    }),
                    (0, n.jsxs)("div", {
                        role: "tree",
                        tabIndex: 0,
                        "aria-label": "Spans",
                        "aria-multiselectable": !1,
                        "aria-activedescendant": null == d ? void 0 : M(d),
                        className: g,
                        style: w,
                        onKeyDown: T,
                        children: [
                            (0, n.jsxs)("div", {
                                className: S.t7,
                                "aria-hidden": !0,
                                children: [
                                    (0, n.jsx)("div", {
                                        className: S.So,
                                        children: (0, n.jsx)(o.E, {
                                            variant: "body-xs/semibold",
                                            color: "text-muted",
                                            children: "Span",
                                        }),
                                    }),
                                    (0, n.jsx)("div", {
                                        className: S.c1,
                                        children: y.map((e) =>
                                            (0, n.jsx)(
                                                o.E,
                                                {
                                                    variant: "body-xs/normal",
                                                    color: "text-muted",
                                                    tabularNumbers: !0,
                                                    className: `${S.io} ${(e / f) * 100 > 85 ? S.L5 : ""}`,
                                                    style: {
                                                        "--custom-conjure-perf-trace-left": String((e / f) * 100),
                                                    },
                                                    children: (0, p.$Q)(e),
                                                },
                                                e,
                                            ),
                                        ),
                                    }),
                                ],
                            }),
                            r.map((e) =>
                                "node" === e.kind
                                    ? (0, n.jsx)(
                                          F,
                                          {
                                              node: e.node,
                                              extent: f,
                                              collapsed: s.has(e.key),
                                              selected: e.key === d,
                                              onSelect: c,
                                              onToggle: u,
                                              onExpandSubtree: j,
                                          },
                                          e.key,
                                      )
                                    : (0, n.jsx)(Q, { row: e, extent: f, selected: e.key === d, onReveal: b }, e.key),
                            ),
                        ],
                    }),
                ],
            }),
            (0, n.jsx)(h.j, { children: (0, n.jsx)(D, { node: i }) }),
        ],
    });
}
function L(e) {
    let { transitionState: l, onClose: t, returnRef: a, trace: r, emptyMessage: s, headerAction: i } = e,
        d = r?.name ?? C.intl.string(E.default.X5yRea);
    return (0, n.jsxs)(b.d, {
        transitionState: l,
        onClose: t,
        returnRef: a,
        size: "xxl",
        maxHeight: "viewport",
        "aria-label": d,
        children: [
            (0, n.jsx)(j.rQ, { title: d, trailing: i }),
            null == r
                ? (0, n.jsx)(x.c, {
                      children: (0, n.jsx)(o.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          role: "status",
                          children: s ?? C.intl.string(E.default.nUFNQz),
                      }),
                  })
                : (0, n.jsx)(q, { trace: r }, r.id),
        ],
    });
}
function W(e) {
    let { projectId: l, traceId: t, ...a } = e,
        s = (0, r.bG)([f.A], () => f.A.getTimingTrace(l, t), [l, t]);
    return (0, n.jsx)(L, { ...a, trace: s });
}
