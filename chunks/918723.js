t.d(l, { P: () => A, default: () => T });
var n = t(477900),
    a = t(582128),
    r = t(855986),
    s = t(834730),
    o = t(320448),
    d = t(847374),
    i = t(939249),
    c = t(738188),
    u = t(430993),
    x = t(821609),
    m = t(364840),
    h = t(224640),
    j = t(20742),
    y = t(990779),
    b = t(488412),
    p = t(667931),
    k = t(311540);
let v = { collapsed: new Set(), revealed: new Set() };
var f = t(296032),
    g = t(872892);
function N(e) {
    return e.endMark ? g.xl : f.o[e.category];
}
function $(e) {
    return `conjure-perf-trace-${e}`;
}
function E(e) {
    let { start: l, end: t, extent: a, barClass: r, duration: o } = e,
        d = (l / a) * 100,
        i = ((t - l) / a) * 100;
    return (0, n.jsxs)("div", {
        className: g.c1,
        style: { "--custom-conjure-perf-trace-left": String(d), "--custom-conjure-perf-trace-width": String(i) },
        children: [
            null == r ? null : (0, n.jsx)("div", { className: r }),
            (0, n.jsx)(s.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                tabularNumbers: !0,
                className: `${g.p0} ${d + i > 85 ? g.EU : g.jh}`,
                children: o,
            }),
        ],
    });
}
function S(e) {
    let { node: l, extent: t, collapsed: r, selected: u, onSelect: x, onToggle: m, onExpandSubtree: h } = e,
        j = l.children.length > 0,
        y = r ? o.ChevronSmallRightIcon : d.ChevronSmallDownIcon,
        p = a.useCallback(
            (e) => {
                (e.shiftKey && h(l.key), x(l.key));
            },
            [l.key, h, x],
        ),
        k = a.useCallback(
            (e) => {
                (e.stopPropagation(), e.shiftKey ? h(l.key) : m(l.key));
            },
            [l.key, h, m],
        );
    return (0, n.jsxs)(i.D, {
        tag: "div",
        role: "treeitem",
        id: $(l.key),
        tabIndex: -1,
        "aria-level": l.depth + 1,
        "aria-expanded": j ? !r : void 0,
        "aria-selected": u,
        className: `${g.$y} ${u ? g.wQ : ""}`,
        onClick: p,
        children: [
            (0, n.jsxs)("div", {
                className: g.So,
                style: { "--custom-conjure-perf-trace-depth": String(l.depth) },
                children: [
                    j
                        ? (0, n.jsx)(i.D, {
                              tag: "span",
                              "aria-hidden": !0,
                              tabIndex: -1,
                              className: g.ai,
                              onClick: k,
                              children: (0, n.jsx)(y, { size: "xs", color: "currentColor" }),
                          })
                        : (0, n.jsx)("span", { className: g.YJ }),
                    (0, n.jsx)(s.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        tabularNumbers: !0,
                        className: g.U9,
                        children: l.descendants > 0 ? l.descendants : "",
                    }),
                    (0, n.jsx)("span", { className: `${g.nf} ${N(l)}` }),
                    (0, n.jsx)(s.E, {
                        variant: "body-sm/semibold",
                        color: "text-strong",
                        className: g.eu,
                        children: l.service,
                    }),
                    (0, n.jsx)(s.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        className: g.MQ,
                        children: l.operation,
                    }),
                    l.count > 1
                        ? (0, n.jsx)(s.E, {
                              variant: "body-xs/semibold",
                              color: "text-default",
                              className: g.qS,
                              children: `\xd7${l.count}`,
                          })
                        : null,
                    l.failed ? (0, n.jsx)(c.WarningIcon, { size: "xs", color: "currentColor", className: g.ik }) : null,
                ],
            }),
            (0, n.jsx)(E, {
                start: l.start,
                end: l.end,
                extent: t,
                barClass: (function (e) {
                    if (e.endMark) return null;
                    let l = e.marker ? `${g.M0} ${g.Mx}` : g.M0;
                    return e.failed ? `${l} ${g.Nh}` : e.running ? `${l} ${g.rF}` : `${l} ${f.o[e.category]}`;
                })(l),
                duration: (0, b.n2)(l),
            }),
        ],
    });
}
function C(e) {
    let { row: l, extent: t, selected: a, onReveal: r } = e;
    return (0, n.jsxs)(i.D, {
        tag: "div",
        role: "treeitem",
        id: $(l.key),
        tabIndex: -1,
        "aria-level": l.depth + 1,
        "aria-expanded": !1,
        "aria-selected": a,
        className: `${g.$y} ${a ? g.wQ : ""}`,
        onClick: () => r(l.parentKey),
        children: [
            (0, n.jsxs)("div", {
                className: g.So,
                style: { "--custom-conjure-perf-trace-depth": String(l.depth) },
                children: [
                    (0, n.jsx)("span", {
                        className: g.ai,
                        children: (0, n.jsx)(o.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                    }),
                    (0, n.jsx)("span", { className: g.U9 }),
                    (0, n.jsx)("span", { className: `${g.nf} ${g.dL}` }),
                    (0, n.jsx)(s.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        className: g.MQ,
                        children: (0, b.oX)(l),
                    }),
                ],
            }),
            (0, n.jsx)(E, {
                start: l.start,
                end: l.end,
                extent: t,
                barClass: `${g.M0} ${g.ab} ${g.dL}`,
                duration: (0, b.Zy)(l.totalMs),
            }),
        ],
    });
}
function w(e) {
    let { node: l } = e;
    return null == l
        ? (0, n.jsx)(s.E, {
              variant: "body-sm/normal",
              color: "text-muted",
              children: "Select a span to see its details.",
          })
        : (0, n.jsxs)("div", {
              className: g._0,
              children: [
                  (0, n.jsxs)("div", {
                      className: g.TQ,
                      children: [
                          (0, n.jsx)("span", { className: `${g.nf} ${N(l)}` }),
                          (0, n.jsx)(s.E, { variant: "body-sm/semibold", color: "text-strong", children: l.service }),
                          (0, n.jsx)(s.E, { variant: "body-sm/normal", color: "text-default", children: l.operation }),
                      ],
                  }),
                  (0, b.qL)(l).map((e) => {
                      let { title: l, rows: t } = e;
                      return (0, n.jsxs)(
                          a.Fragment,
                          {
                              children: [
                                  null == l
                                      ? null
                                      : (0, n.jsx)(s.E, {
                                            variant: "body-xs/semibold",
                                            color: "text-strong",
                                            className: g.xd,
                                            children: l,
                                        }),
                                  t.map((e) => {
                                      let { label: l, value: t, block: r } = e;
                                      return (0, n.jsxs)(
                                          a.Fragment,
                                          {
                                              children: [
                                                  (0, n.jsx)(s.E, {
                                                      variant: "body-xs/semibold",
                                                      color: "text-muted",
                                                      children: l,
                                                  }),
                                                  r
                                                      ? (0, n.jsx)(s.E, {
                                                            variant: "mono-md/bold",
                                                            color: "text-default",
                                                            selectable: !0,
                                                            className: g.vl,
                                                            children: t,
                                                        })
                                                      : (0, n.jsx)(s.E, {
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
function M(e) {
    let { trace: l } = e,
        t = a.useMemo(() => (0, k.k)(l), [l]);
    return (0, n.jsx)(f.A, { stats: t });
}
function I(e) {
    let { trace: l } = e,
        t = (function (e) {
            let l = a.useMemo(() => (null == e ? null : (0, p.TK)(e)), [e]),
                [t, n] = a.useState(() => (null == l ? v : (0, p.hB)(l))),
                [r, s] = a.useState(null),
                o = a.useRef(null == l ? new Set() : (0, p.x7)(l));
            a.useEffect(() => {
                if (null == l) return;
                let e = o.current;
                ((o.current = (0, p.x7)(l)), n((t) => (0, p._0)(t, l, e)));
            }, [l]);
            let d = a.useMemo(() => (null == l ? [] : (0, p.wu)(l, t)), [l, t]),
                i = a.useCallback(
                    (e) => {
                        let t = null == l ? null : (0, p.IE)(l, e);
                        null != t && n((e) => (0, p.TN)(e, t));
                    },
                    [l],
                ),
                c = a.useCallback((e) => {
                    n((l) => ({ ...l, revealed: new Set(l.revealed).add(e) }));
                }, []),
                u = a.useCallback(
                    (e) => {
                        let t = null == l ? null : (0, p.IE)(l, e);
                        null != t && n((e) => (0, p.H$)(e, t));
                    },
                    [l],
                ),
                x = a.useCallback(() => {
                    null != l && n((0, p.vH)(l));
                }, [l]),
                m = a.useCallback(() => {
                    null != l && n((0, p.rQ)(l));
                }, [l]),
                h = a.useCallback(() => {
                    null != l && n((0, p.hB)(l));
                }, [l]),
                j = d.find((e) => e.key === r);
            return {
                rows: d,
                collapsed: t.collapsed,
                selectedKey: r,
                selected: j?.kind === "node" ? j.node : null,
                toggle: i,
                reveal: c,
                expandSubtree: u,
                select: s,
                expandAll: x,
                collapseAll: m,
                reset: h,
            };
        })(l),
        { rows: r, collapsed: o, selected: d, selectedKey: i, select: c, toggle: h, reveal: j, expandSubtree: y } = t,
        k = (0, p.dj)(l),
        f = a.useMemo(() => (0, p.nF)(k), [k]),
        N = f.length > 1 ? ((f[1] - f[0]) / k) * 100 : 100,
        E = g.Zu,
        I = { "--custom-conjure-perf-trace-step": String(N) };
    if (null != l.ended_at) {
        let e = (l.ended_at / k) * 100;
        ((E = `${g.Zu} ${g.d3}`), (I["--custom-conjure-perf-trace-ended"] = String(e)));
    }
    let A = a.useCallback(
        (e) => {
            let l,
                t = r.findIndex((e) => e.key === i),
                n = r[t];
            if ("ArrowDown" === e.key) l = r[Math.min(r.length - 1, t + 1)];
            else if ("ArrowUp" === e.key) l = r[Math.max(0, t - 1)];
            else if (null == n) return;
            else if ("smaller" === n.kind && ("ArrowRight" === e.key || "Enter" === e.key)) j(n.parentKey);
            else if ("node" === n.kind && "ArrowRight" === e.key && e.shiftKey) y(n.key);
            else if ("node" === n.kind && "ArrowRight" === e.key && o.has(n.key)) h(n.key);
            else {
                if ("node" !== n.kind || "ArrowLeft" !== e.key || !(n.node.children.length > 0) || o.has(n.key)) return;
                h(n.key);
            }
            (e.preventDefault(),
                null != l && (c(l.key), document.getElementById($(l.key))?.scrollIntoView({ block: "nearest" })));
        },
        [o, y, j, r, c, i, h],
    );
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsxs)(u.c, {
                children: [
                    (0, n.jsxs)("div", {
                        className: g.z,
                        children: [
                            (0, n.jsx)(s.E, {
                                variant: "body-md/semibold",
                                color: "text-strong",
                                tabularNumbers: !0,
                                children: (0, b.LK)(l),
                            }),
                            (0, n.jsx)(s.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                tabularNumbers: !0,
                                children: (0, b.Tl)(l),
                            }),
                            null == l.started_by
                                ? null
                                : (0, n.jsx)(s.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      children: `Started by ${l.started_by.trace_name}`,
                                  }),
                            0 === l.dropped
                                ? null
                                : (0, n.jsx)(s.E, {
                                      variant: "body-sm/normal",
                                      color: "text-feedback-warning",
                                      children: `${(0, b.xo)(l.dropped)} not recorded`,
                                  }),
                        ],
                    }),
                    (0, n.jsx)(M, { trace: l }),
                    (0, n.jsxs)("div", {
                        className: g.KE,
                        children: [
                            (0, n.jsx)(x.$, { size: "sm", variant: "secondary", text: "Time sinks", onClick: t.reset }),
                            (0, n.jsx)(x.$, {
                                size: "sm",
                                variant: "secondary",
                                text: "Expand all",
                                onClick: t.expandAll,
                            }),
                            (0, n.jsx)(x.$, {
                                size: "sm",
                                variant: "secondary",
                                text: "Collapse all",
                                onClick: t.collapseAll,
                            }),
                            (0, n.jsx)(s.E, {
                                variant: "body-xs/normal",
                                color: "text-muted",
                                children: "Shift-click a span to expand everything under it.",
                            }),
                        ],
                    }),
                    (0, n.jsxs)("div", {
                        role: "tree",
                        tabIndex: 0,
                        "aria-label": "Spans",
                        "aria-activedescendant": null == i ? void 0 : $(i),
                        className: E,
                        style: I,
                        onKeyDown: A,
                        children: [
                            (0, n.jsxs)("div", {
                                className: g.t7,
                                "aria-hidden": !0,
                                children: [
                                    (0, n.jsx)("div", {
                                        className: g.So,
                                        children: (0, n.jsx)(s.E, {
                                            variant: "body-xs/semibold",
                                            color: "text-muted",
                                            children: "Span",
                                        }),
                                    }),
                                    (0, n.jsx)("div", {
                                        className: g.c1,
                                        children: f.map((e) =>
                                            (0, n.jsx)(
                                                s.E,
                                                {
                                                    variant: "body-xs/normal",
                                                    color: "text-muted",
                                                    tabularNumbers: !0,
                                                    className: `${g.io} ${(e / k) * 100 > 85 ? g.L5 : ""}`,
                                                    style: {
                                                        "--custom-conjure-perf-trace-left": String((e / k) * 100),
                                                    },
                                                    children: (0, b.$Q)(e),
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
                                          S,
                                          {
                                              node: e.node,
                                              extent: k,
                                              collapsed: o.has(e.key),
                                              selected: e.key === i,
                                              onSelect: c,
                                              onToggle: h,
                                              onExpandSubtree: y,
                                          },
                                          e.key,
                                      )
                                    : (0, n.jsx)(C, { row: e, extent: k, selected: e.key === i, onReveal: j }, e.key),
                            ),
                        ],
                    }),
                ],
            }),
            (0, n.jsx)(m.j, { children: (0, n.jsx)(w, { node: d }) }),
        ],
    });
}
function A(e) {
    let { transitionState: l, onClose: t, trace: a } = e,
        r = a?.name ?? "Perf Trace";
    return (0, n.jsxs)(h.d, {
        transitionState: l,
        onClose: t,
        size: "xxl",
        maxHeight: "viewport",
        "aria-label": r,
        children: [
            (0, n.jsx)(j.rQ, { title: r }),
            null == a
                ? (0, n.jsx)(u.c, {
                      children: (0, n.jsx)(s.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          children: "This trace is no longer available.",
                      }),
                  })
                : (0, n.jsx)(I, { trace: a }),
        ],
    });
}
function T(e) {
    let { projectId: l, traceId: t, ...a } = e,
        s = (0, r.bG)([y.A], () => y.A.getTimingTrace(l, t), [l, t]);
    return (0, n.jsx)(A, { ...a, trace: s });
}
