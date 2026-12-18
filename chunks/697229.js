r.d(t, { CE: () => M, zt: () => R, $h: () => j });
var n = r(477900),
    a = r(582128),
    i = r(503698),
    o = r.n(i),
    l = r(28863),
    s = r(433949),
    c = r(269082),
    d = r(485483),
    u = r(399224),
    p = r(227909),
    _ = r(340724),
    h = r(834730),
    m = r(866665),
    g = r(319755),
    f = r(922957);
function v(e) {
    let { metadata: t, metadataTooltip: r, icon: a, time: i } = e,
        o =
            "" === t.trim()
                ? null
                : null != r
                  ? (0, n.jsx)(h.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: f.z,
                        children: t,
                    })
                  : (0, n.jsx)(s.A, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: f.z,
                        children: t,
                    });
    return null == a && null == o && null == i
        ? null
        : (0, n.jsxs)("div", {
              className: g.yu,
              children: [
                  a,
                  null == r ? o : (0, n.jsx)(m.m, { text: r, children: o }),
                  null != i &&
                      (0, n.jsx)(m.m, {
                          text: new Date(i.timestamp).toLocaleString(),
                          children: (0, n.jsx)(h.E, {
                              variant: "body-xs/normal",
                              color: "text-muted",
                              className: f.kB,
                              title: new Date(i.timestamp).toLocaleString(),
                              children: i.label,
                          }),
                      }),
              ],
          });
}
var x = r(165862),
    y = r(477782),
    b = r(173936),
    k = r(473935),
    C = r(442433),
    A = r(779516);
function I(e) {
    let { id: t, url: r, onClose: a } = e,
        i = r ?? (0, _.T7)(t);
    return (0, n.jsx)(x.W, {
        navId: "cap-task-actions",
        "aria-label": "Task actions",
        onClose: a,
        onSelect: void 0,
        children: (0, n.jsxs)(y.rX, {
            children: [
                null != i &&
                    (0, n.jsx)(y.Dr, {
                        id: "cap-task-copy-link",
                        label: "Copy link",
                        icon: b.LinkIcon,
                        leadingAccessory: { type: "icon", icon: b.LinkIcon },
                        action: () => (0, A.t)(i),
                    }),
                (0, n.jsx)(y.Dr, {
                    id: "cap-task-copy-id",
                    label: "Copy task ID",
                    icon: k.IdIcon,
                    leadingAccessory: { type: "icon", icon: k.IdIcon },
                    action: () => (0, A.t)(t),
                }),
            ],
        }),
    });
}
var w = r(378570);
function j(e, t) {
    let r = Math.max(0, Math.floor((t - e) / 6e4));
    if (r < 1) return "just now";
    if (r < 60) return `${r}m ago`;
    let n = Math.floor(r / 60);
    return n < 24 ? `${n}h ago` : `${Math.floor(n / 24)}d ago`;
}
function S(e) {
    let { link: t, now: r, muted: a } = e,
        i = t.task,
        o = i?.id ?? (0, _.RS)(t.url),
        l = (0, _.T7)(o) ?? t.url,
        s = (0, d.rv)(l),
        c = i?.title ?? `Task \u2026${o.slice(-6)}`,
        u = (0, _.c)(i, r),
        h = (function (e, t) {
            if (e) return "Status unknown (no update for over 2 hours)";
            if (null == t) return "Status unknown";
            switch (t) {
                case "running":
                    return "Running";
                case "waiting":
                    return "Waiting";
                case "completed":
                    return "Completed";
                case "failed":
                    return "Failed";
                case "interrupted":
                    return "Interrupted";
                case "paused":
                    return "Paused";
                case "idle":
                    return "Idle";
                default:
                    return _.mH[t];
            }
        })((0, _.Nv)(i, r), u),
        m = i?.cardUpdatedAt ?? i?.updatedAt ?? t.createdAt,
        g = i?.pullRequest == null ? i?.branch : `${i.pullRequest.repo}#${i.pullRequest.number}`,
        f = [h, i?.summary, g].filter(Boolean).join(" \xb7 "),
        v = m > 0 ? j(m, r) : void 0;
    return (0, n.jsx)(M, {
        link: { ...t, url: l },
        title: c,
        metadata: f,
        icon: (0, n.jsx)(p.am, { status: (0, p.ro)(u) }),
        muted: a || "completed" === u || "failed" === u || "interrupted" === u,
        unknownTitle: i?.title == null,
        status: u,
        onContextMenu: function (e) {
            return null != s
                ? s(e)
                : void (e.preventDefault(),
                  e.stopPropagation(),
                  (0, C.L3)(e, () => Promise.resolve(() => (0, n.jsx)(I, { id: o, url: void 0, onClose: C.Z_ }))));
        },
        time: null == v ? void 0 : { label: v, timestamp: m },
    });
}
function M(e) {
    let {
            link: t,
            title: r,
            metadata: a,
            metadataTooltip: i,
            icon: p,
            time: _,
            muted: h = !1,
            unknownTitle: m = !1,
            titleClassName: x,
            status: y,
            onContextMenu: b,
            onOpen: k,
            openHref: C,
            removed: A = !1,
        } = e,
        I = (function (e) {
            let { link: t, onOpen: r, openHref: n } = e,
                a = (0, d.Z9)(),
                i = t.channelId ?? a;
            return {
                href: n ?? (null == t.messageId || null == i ? t.url : `/channels/@cap/${i}/${t.messageId}`),
                target: null == i ? "_blank" : void 0,
                rel: null == i ? "noopener noreferrer" : void 0,
                onClick: function (e) {
                    if (null != r) {
                        if (0 !== e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                        (e.preventDefault(), r());
                        return;
                    }
                    null == t.messageId ||
                        null == i ||
                        0 !== e.button ||
                        e.metaKey ||
                        e.ctrlKey ||
                        e.shiftKey ||
                        e.altKey ||
                        (e.preventDefault(), (0, w.ci)(i, t.messageId));
                },
            };
        })({ link: t, onOpen: k, openHref: C }),
        j = (0, d.rv)(t.url, "scheduled_run" === t.kind ? (0, c.So)(t) : void 0),
        S = b ?? j;
    return (0, n.jsxs)("li", {
        className: o()(g.Nr, f.nM),
        "data-cap-details-card": !0,
        "data-cap-tour-target": "task" === t.kind ? "task" : void 0,
        "data-cap-scheduled-run": t.scheduledRun?.state,
        "data-status": y,
        onContextMenu: A ? void 0 : S,
        onKeyDown: (e) => {
            !A && ("ContextMenu" === e.key || ("F10" === e.key && e.shiftKey)) && S?.(e);
        },
        children: [
            (0, n.jsxs)(l.Anchor, {
                className: g.rf,
                ...I,
                useDefaultUnderlineStyles: !1,
                children: [
                    (0, n.jsx)(s.A, {
                        variant: "body-sm/semibold",
                        color: h || m ? "text-muted" : "text-strong",
                        lineClamp: 2,
                        className: o()(x, { [f.ZI]: m }),
                        children: r,
                    }),
                    (0, n.jsx)(v, { metadata: a, metadataTooltip: i, icon: p, time: _ }),
                ],
            }),
            (0, n.jsx)(u.W, {
                linkKey: "scheduled_run" === t.kind ? (0, c.So)(t) : void 0,
                url: t.url,
                label: `Actions for ${r}`,
                removed: A,
                onClick: S,
            }),
        ],
    });
}
function R(e) {
    let { links: t, now: r, earlier: i = !1 } = e,
        [o, l] = a.useState(Date.now);
    a.useEffect(() => {
        if (null != r) return;
        let e = setInterval(() => l(Date.now()), 6e4);
        return () => clearInterval(e);
    }, [r]);
    let s = (0, _.rH)(t).filter((e) => null != (0, _.T7)(e.task?.id ?? (0, _.RS)(e.url)));
    return (
        i && s.sort((e, t) => (t.task?.updatedAt ?? t.createdAt) - (e.task?.updatedAt ?? e.createdAt)),
        (0, n.jsx)("ul", {
            className: f.p_,
            children: s.map((e) => (0, n.jsx)(S, { link: e, now: r ?? o, muted: i }, e.task?.id ?? e.url)),
        })
    );
}
