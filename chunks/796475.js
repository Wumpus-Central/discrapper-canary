(s.r(t), s.d(t, { default: () => sE }));
var r = s(477900),
    n = s(582128),
    l = s(28863),
    i = s(834730),
    a = s(866665),
    o = s(408278),
    d = s(811893),
    c = s(534514),
    u = s(761508),
    h = s(950980),
    p = s(283997),
    m = s(396055),
    f = s(117157),
    x = s(433949),
    v = s(227029),
    g = s(820390),
    j = s(503698),
    k = s.n(j),
    b = s(514042),
    y = s(881770),
    w = s(611496),
    I = s(485483),
    A = s(245748),
    N = s(564228),
    C = s(505277);
function R(e) {
    let {
            label: t,
            children: s,
            sectionRef: l,
            highlight: i,
            expanded: a,
            onToggle: o,
            className: d,
            headerActions: u,
            ...h
        } = e,
        p = n.useId(),
        m = n.useId();
    return (0, r.jsxs)("section", {
        ...h,
        className: k()(C.uW, d),
        "aria-labelledby": null == h["aria-label"] ? p : void 0,
        ref: l,
        tabIndex: -1,
        "data-cap-tour-section": t,
        children: [
            null != i && (0, r.jsx)(A.A, { flashKey: i, className: C.jl, children: null }, i),
            (0, r.jsxs)("div", {
                className: k()(C.wx, null != u && C.jq),
                "data-cap-details-header": !0,
                children: [
                    (0, r.jsx)("div", {
                        className: k()(C.R_, null != u && C.IX),
                        children: (0, r.jsx)(c.D, {
                            id: p,
                            variant: "heading-sm/semibold",
                            children:
                                null == o
                                    ? t
                                    : (0, r.jsx)(N.Y, {
                                          label: t,
                                          expanded: !0 === a,
                                          onToggle: o,
                                          kind: "section",
                                          controls: a ? m : void 0,
                                      }),
                        }),
                    }),
                    null != u && !1 !== a && (0, r.jsx)("div", { className: C.$s, children: u }),
                ],
            }),
            (null == a || a) && (0, r.jsx)("div", { id: m, className: C.Qs, children: s }),
        ],
    });
}
function S(e) {
    let { threadId: t, sectionKey: s, revealKey: l, ...i } = e,
        [a, o] = (0, y.Yk)(t, s, !0),
        d = n.useRef(void 0);
    return (
        n.useEffect(() => {
            null != l && d.current !== l && ((d.current = l), o(!0));
        }, [l, o]),
        (0, r.jsx)(R, { ...i, "data-cap-info-section": s, expanded: a, onToggle: () => o(!a) })
    );
}
var E = s(137193),
    $ = s(399224),
    L = s(572683);
function M(e) {
    let {
            label: t,
            count: s,
            groupKey: l,
            threadId: i,
            children: a,
            earlier: o,
            earlierCount: d = 0,
            earlierSection: c,
        } = e,
        [u, h] = (0, y.Yk)(i, l, !0),
        [p, m] = (0, y.Yk)(i, `${l}:earlier`, !1),
        f = n.useId(),
        x = n.useId();
    return (0, r.jsx)("div", {
        className: L.O,
        "data-cap-details-project": t,
        children: (0, r.jsx)(N.Y, {
            label: t,
            count: s,
            kind: "header",
            expanded: u,
            controls: f,
            onToggle: () => h(!u),
            children: (0, r.jsxs)("div", {
                className: L.r,
                children: [
                    a,
                    d > 0 &&
                        (0, r.jsx)(N.Y, {
                            label: `${d} earlier`,
                            ariaLabel: `${t}: ${d} earlier`,
                            expanded: p,
                            controls: x,
                            earlierSection: c,
                            onToggle: () => m(!p),
                            children: o,
                        }),
                ],
            }),
        }),
    });
}
s(321073);
var T = s(855986),
    _ = s(47167),
    q = s(734057),
    D = s(994500),
    P = s(287809),
    U = s(110349),
    K = s(986188);
function V(e) {
    let { items: t, threadId: s, section: l, renderItems: i } = e,
        [a, o] = (0, y.Yk)(s, l),
        d = n.useId();
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)("div", { id: d, children: i(a ? t : t.slice(0, 3)) }),
            t.length > 3 &&
                (0, r.jsx)(N.Y, {
                    kind: "more",
                    label: a ? "Show less" : `Show ${t.length - 3} more`,
                    expanded: a,
                    controls: d,
                    onToggle: () => o(!a),
                }),
        ],
    });
}
var z = s(683063),
    O = s(173936);
function G(e) {
    return e
        .replace(/!?\[([^\]]+)\]\((?:[^()]|\([^()]*\))*\)/g, "$1")
        .replace(/<https?:\/\/[^>]+>|(?:https?:\/\/|www\.)[^\s<>]+/gi, "")
        .replace(/^\s*(?:-# |[-*+] |\d+[.)] |#{1,6} |> )+/gm, "")
        .replace(/<a?:([^:>]+):\d+>/g, ":$1:")
        .replace(/[*_~`]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}
function Y(e) {
    let { text: t, children: s } = e;
    return (0, r.jsx)(z.u, {
        position: "bottom",
        asset: (0, r.jsx)(O.LinkIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
        assetSize: 16,
        asContainer: !0,
        body: G(t),
        lineClamp: 3,
        children: s,
    });
}
var W = s(149432),
    F = s(710253),
    H = s(504472),
    B = s(675607),
    Z = s(905438),
    J = s(346384),
    X = s(319755);
function Q(e) {
    let { link: t, removed: s = !1 } = e,
        n = (0, Z.A)(t.pullRequest, t),
        i =
            null == n.presentationTooltip
                ? (n.title ?? t.title ?? t.context?.embedTitle)
                : n.presentationReferenceTitle,
        a = `#${n.number}${null == i ? "" : ` ${i}`}`,
        o = (0, I.rv)(t.url),
        d = (0, I.sM)(t.url);
    return (0, r.jsxs)("div", {
        className: k()(X.Nr, J.nM),
        "data-cap-details-card": !0,
        "data-cap-pr-reference": !0,
        onContextMenu: o,
        onKeyDown: (e) => {
            (0, I.Rr)(e) && o?.(e);
        },
        children: [
            (0, r.jsxs)("div", {
                className: X.rf,
                children: [
                    (0, r.jsx)(l.Anchor, {
                        className: X.nN,
                        onKeyDown: H.h,
                        href: d?.href,
                        onClick: d?.onClick,
                        "aria-label": a,
                        useDefaultUnderlineStyles: !1,
                        children: (0, r.jsx)("span", { "aria-hidden": !0 }),
                    }),
                    (0, r.jsxs)("div", {
                        className: J.wx,
                        children: [
                            (0, r.jsx)(B.A, { state: (0, B._)(n) }),
                            (0, r.jsx)(H.A, { number: n.number, url: n.url }),
                            (0, r.jsx)(x.A, {
                                variant: "body-sm/semibold",
                                color: "text-strong",
                                lineClamp: 1,
                                className: J.Pf,
                                children: i ?? "",
                            }),
                        ],
                    }),
                ],
            }),
            (0, r.jsx)($.W, { url: t.url, label: `Actions for ${a}`, onClick: o, removed: s }),
        ],
    });
}
function ee(e) {
    let t,
        s,
        { link: i, muted: a = !1, compact: o } = e,
        d =
            ((t = n.useMemo(() => [i], [i])),
            (0, W.c)(t),
            (s = (0, K.U3)(i)),
            (0, T.bG)(
                [q.A, D.A, P.default],
                () => {
                    let e = s?.discordChannelId;
                    if (null == s || null == e) return s?.label ?? i.title ?? i.context?.label ?? i.url;
                    let t = i.context?.markdownText ?? i.context?.embedTitle ?? i.title;
                    if (null != t) return t;
                    let r = q.A.getChannel(e);
                    if (null == r) return s.label;
                    let n = (0, _.m1)(r, P.default, D.A);
                    if ("discord_channel" === s.classified.kind) return `#${n}`;
                    let l = i.context?.authorName;
                    return `#${n} \xb7 message${null == l ? "" : ` from ${l}`}`;
                },
                [i, s],
            )),
        c = o?.label ?? d,
        u = (0, I.rv)(i.url),
        h = (0, I.sM)(i.url),
        p = (0, K.U3)(i)?.classified ?? i.context,
        m = null != o || "pull_request" === i.kind ? void 0 : (i.context?.embedDescription ?? i.context?.snippet),
        f = (0, r.jsxs)("div", {
            className: J.wx,
            children: [
                o?.icon,
                (0, r.jsx)(x.A, {
                    variant: "body-sm/semibold",
                    color: a ? "text-muted" : "text-strong",
                    lineClamp: 1,
                    className: J.Pf,
                    children: c,
                }),
                null == o &&
                    (0, r.jsx)(x.A, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        lineClamp: 1,
                        className: J.Hc,
                        children: p?.domain ?? "",
                    }),
            ],
        });
    return (0, r.jsxs)("li", {
        className: k()(X.Nr, J.nM),
        "data-cap-details-card": !0,
        "data-cap-other-link": i.url,
        onContextMenu: u,
        onKeyDown: (e) => {
            (0, I.Rr)(e) && u?.(e);
        },
        children: [
            (0, r.jsxs)(l.Anchor, {
                className: J.rf,
                href: null == h ? i.url : h.href,
                onClick: h?.onClick,
                target: null == h ? "_blank" : void 0,
                rel: null == h ? "noopener noreferrer" : void 0,
                useDefaultUnderlineStyles: !1,
                children: [
                    o?.tooltip == null || "pull_request" === i.kind
                        ? f
                        : (0, r.jsx)(Y, { text: o.tooltip, children: f }),
                    null != m &&
                        "" !== G(m) &&
                        m !== c &&
                        (0, r.jsx)(Y, {
                            text: m,
                            children: (0, r.jsx)(U.A, {
                                content: m,
                                channelId: i.channelId,
                                lines: 2,
                                variant: "body-xs/normal",
                            }),
                        }),
                ],
            }),
            (0, r.jsx)($.W, { url: i.url, label: `Actions for ${c}`, onClick: u }),
        ],
    });
}
function et(e) {
    let { link: t, threadId: s } = e,
        a = n.useMemo(() => [t], [t]);
    (0, W.c)(a);
    let o = (0, K.U3)(t),
        d = "scheduled_run" === t.kind ? o?.key : void 0,
        c = (0, I.rv)(t.url, d),
        u = (0, I.sM)(t.url, d),
        h =
            (0, K.U3)(t)?.code?.filename ??
            t.scheduledRun?.name ??
            t.page?.title ??
            t.task?.title ??
            t.pullRequest?.title ??
            o?.label ??
            t.title ??
            t.url;
    return "pull_request" === t.kind && null != t.pullRequest
        ? (0, r.jsx)("li", {
              children: (0, r.jsx)(F.A, { link: t, threadId: s, children: (0, r.jsx)(Q, { link: t, removed: !0 }) }),
          })
        : (0, r.jsxs)("li", {
              className: k()(X.Nr, J.bZ),
              "data-cap-details-card": !0,
              onContextMenu: c,
              children: [
                  (0, r.jsx)(l.Anchor, {
                      href: u?.href,
                      onClick: u?.onClick,
                      useDefaultUnderlineStyles: !1,
                      children: (0, r.jsx)(i.E, {
                          variant: "body-sm/normal",
                          color: "text-muted",
                          lineClamp: 1,
                          children: h,
                      }),
                  }),
                  (0, r.jsx)($.W, { url: t.url, linkKey: d, label: `Actions for ${h}`, onClick: c, removed: !0 }),
              ],
          });
}
function es(e) {
    let { links: t, dismissedUrls: s, threadId: l, now: i } = e,
        [a, o] = (0, y.Yk)(l, "removed:other"),
        d = n.useId(),
        c = (0, W.c)(t),
        u = [],
        h = [];
    for (let e of c.other) {
        let t = (0, K.U3)(e)?.normalized;
        null != t && s?.[t] != null && u.push(e);
    }
    for (let e of c.otherNewest) {
        let t = (0, K.U3)(e)?.normalized;
        (null == t || s?.[t] == null) && h.push(e);
    }
    return 0 === h.length && 0 === u.length
        ? null
        : (0, r.jsxs)(S, {
              threadId: l,
              sectionKey: "info:other",
              label: "Other links",
              "data-cap-other-links": !0,
              children: [
                  (0, r.jsx)(N.A, {
                      links: h,
                      threadId: l,
                      section: "other",
                      label: "Other links",
                      now: i,
                      renderItems: (e, t) => {
                          let s = (e) =>
                              (0, r.jsx)("ul", {
                                  className: J.p_,
                                  children: e.map((e) => (0, r.jsx)(ee, { link: e, now: i, muted: t }, e.url)),
                              });
                          return t ? s(e) : (0, r.jsx)(V, { items: e, threadId: l, section: "other", renderItems: s });
                      },
                  }),
                  u.length > 0 &&
                      (0, r.jsx)(N.Y, {
                          label: `Removed (${u.length})`,
                          expanded: a,
                          controls: d,
                          onToggle: () => o(!a),
                          children:
                              a &&
                              u.length > 0 &&
                              (0, r.jsx)("ul", {
                                  className: J.p_,
                                  "aria-label": "Removed links",
                                  children: u.map((e) => (0, r.jsx)(et, { link: e, threadId: l }, e.url)),
                              }),
                      }),
              ],
          });
}
var er = s(954040),
    en = s(165862),
    el = s(477782),
    ei = s(939249),
    ea = s(847374),
    eo = s(385703),
    ed = s(802654);
let ec = [
    { value: "grouped", label: "Grouped" },
    { value: "newest", label: "Newest first" },
    { value: "oldest", label: "Oldest first" },
];
function eu() {
    let e = (0, T.bG)([eo.A], () => eo.A.getCodeReferenceSort()),
        t = n.useRef(null);
    return (0, r.jsx)(er.Y, {
        targetElementRef: t,
        position: "bottom",
        align: "right",
        renderPopout: (t) => {
            let { closePopout: s } = t;
            return (0, r.jsx)(en.W, {
                navId: "cap-code-sort",
                "aria-label": "Sort code references",
                onClose: s,
                onSelect: void 0,
                children: ec.map((t) =>
                    (0, r.jsx)(
                        el.iD,
                        {
                            id: t.value,
                            group: "code-sort",
                            label: t.label,
                            checked: e === t.value,
                            action: () => {
                                ((0, m.VI)(t.value), s());
                            },
                        },
                        t.value,
                    ),
                ),
            });
        },
        children: (s, n) => {
            let { onClick: l } = s,
                { isShown: a } = n;
            return (0, r.jsx)("div", {
                ref: t,
                className: ed.A4,
                children: (0, r.jsxs)(ei.D, {
                    className: ed.hZ,
                    "aria-label": "Sort code references",
                    "aria-haspopup": "menu",
                    "aria-expanded": a,
                    onClick: l,
                    children: [
                        (0, r.jsx)(i.E, {
                            tag: "span",
                            variant: "body-xs/normal",
                            color: "none",
                            className: ed.Uq,
                            children: ec.find((t) => t.value === e).label,
                        }),
                        (0, r.jsx)(ea.ChevronSmallDownIcon, {
                            size: "custom",
                            width: 12,
                            height: 12,
                            color: "currentColor",
                        }),
                    ],
                }),
            });
        },
    });
}
var eh = s(46653),
    ep = s(73153),
    em = s(626584),
    ef = s(343446),
    ex = s(598476),
    ev = s(952604),
    eg = s(610708),
    ej = s(485389),
    ek = s(269082),
    eb = s(522847),
    ey = s(665043);
class ew {
    parseReference;
    config;
    links = new WeakMap();
    constructor(e = eb.p6) {
        this.parseReference = e;
    }
    configure(e) {
        e !== this.config && ((this.config = e), (this.links = new WeakMap()));
    }
    prepare(e) {
        let t = this.links.get(e);
        if (null == t) {
            let s = this.parseReference(e);
            ((t = { reference: s, dismissKey: (0, ey.Jr)(e.url), why: null == s ? void 0 : (0, eb.Th)(e, s) }),
                this.links.set(e, t));
        }
        return t;
    }
    get(e) {
        return this.links.get(e);
    }
}
let eI = { projects: [], removed: [] };
function eA(e, t) {
    return e.length === t.length && e.every((e, s) => e === t[s]);
}
class eN {
    metadata;
    input;
    activeLinks = [];
    removedLinks = [];
    groups = [];
    removed = eI.removed;
    projectSource;
    projectConfig;
    projectGroups = [];
    preparedGroups = new WeakMap();
    snapshot = eI;
    constructor(e = eb.p6) {
        this.metadata = new ew(e);
    }
    prepareReference(e) {
        return this.metadata.prepare(e);
    }
    prepareGroup(e, t) {
        let s = this.preparedGroups.get(e);
        null == s && ((s = new Map()), this.preparedGroups.set(e, s));
        let r = s.get(t);
        return (
            null == r &&
                ((r = {
                    ...e,
                    identity: (0, eb.fi)(e, t),
                    why: new Map(
                        e.references.map((e) => {
                            let { link: t } = e;
                            return [t, this.prepareReference(t).why];
                        }),
                    ),
                }),
                s.set(t, r)),
            r
        );
    }
    prepareProjects(e, t) {
        (this.projectSource !== e || this.projectConfig !== t.config) &&
            ((this.projectGroups = (0, eb.KP)(e, t.config?.links?.buildOverrideRepositories).flatMap((e) => {
                let { repository: t, areas: s } = e;
                return s.map((e) => {
                    let { area: s, groups: r } = e;
                    return { repository: t, area: s, groups: r };
                });
            })),
            (this.projectSource = e),
            (this.projectConfig = t.config));
        let s = [...this.projectGroups];
        if ("grouped" !== t.sort) {
            let e = new Map(
                s.map((e) => [
                    e,
                    ("oldest" === t.sort ? Math.min : Math.max)(...e.groups.map((e) => (0, eb.KQ)(e, t.sort))),
                ]),
            );
            s.sort((s, r) => {
                let n = ("oldest" === t.sort ? 1 : -1) * ((e.get(s) ?? 0) - (e.get(r) ?? 0));
                if (0 !== n) return n;
                let l = s.repository.localeCompare(r.repository);
                return 0 !== l ? l : s.area.localeCompare(r.area);
            });
        }
        let r = new Map(
                e.map((e) => [
                    e.key,
                    e.references.reduce((e, t) => {
                        let { link: s } = t;
                        return (s.context?.updatedAt ?? s.createdAt) > (e.context?.updatedAt ?? e.createdAt) ? s : e;
                    }, e.link),
                ]),
            ),
            n = [...r.values()];
        return s.map((e) => {
            let { repository: s, area: l, groups: i } = e,
                a = [],
                o = [];
            for (let e of (0, eb.lf)(i, t.sort)) {
                let s = r.get(e.key) ?? e.link,
                    i = this.prepareGroup(e, l);
                "grouped" === t.sort && (0, ek.H1)(s, n, t.record, t.now) ? o.push(i) : a.push(i);
            }
            return { repository: s, area: l, count: i.length, active: a, earlier: o };
        });
    }
    update(e) {
        var t;
        if (
            ((t = this.input),
            t?.links === e.links &&
                t.dismissedUrls === e.dismissedUrls &&
                t.record?.linkMetadata === e.record?.linkMetadata &&
                t.record?.earlierChoices === e.record?.earlierChoices &&
                t.record?.trackedPullRequests === e.record?.trackedPullRequests &&
                t.sort === e.sort &&
                t.config === e.config &&
                t.now === e.now)
        )
            return !1;
        this.metadata.configure(e.config);
        let s = [],
            r = [];
        for (let t of e.links) {
            let n = this.prepareReference(t);
            null != n.reference && (e.dismissedUrls?.[n.dismissKey] != null ? r.push(t) : s.push(t));
        }
        let n = (e) => this.prepareReference(e).reference;
        ((eA(this.activeLinks, s) && this.input?.config === e.config) ||
            ((this.groups = (0, eb.vu)(s, n)), (this.activeLinks = s)),
            (eA(this.removedLinks, r) && this.input?.config === e.config) ||
                ((this.removed = (0, eb.vu)(r, n)), (this.removedLinks = r)));
        let l = this.prepareProjects(this.groups, e).map((e) => {
                let t = this.snapshot.projects.find((t) => t.repository === e.repository && t.area === e.area);
                return null != t && t.count === e.count && eA(t.active, e.active) && eA(t.earlier, e.earlier) ? t : e;
            }),
            i = !eA(this.snapshot.projects, l) || this.snapshot.removed !== this.removed;
        return (i && (this.snapshot = { projects: l, removed: this.removed }), (this.input = e), i);
    }
    get() {
        return this.snapshot;
    }
}
var eC = s(793765),
    eR = s(655130),
    eS = s(92414);
(s(323874), s(14289), s(35956), s(134528), s(947204));
var eE = s(100392),
    e$ = s(637065),
    eL = s(714176),
    eM = s(353671);
let eT = [
        { kind: "preview", label: "Live previews" },
        { kind: "experiment", label: "Experiments" },
        { kind: "page", label: "Pages" },
        { kind: "task", label: "Tasks" },
        { kind: "subconversation", label: eM.cp },
        { kind: "scheduled_run", label: "Scheduled runs" },
    ],
    e_ = [],
    eq = [],
    eD = {
        now: 0,
        sections: [],
        menuLinks: [],
        pullRequests: [],
        mentionedPullRequests: [],
        standaloneOverrides: [],
        parent: void 0,
        signalLinks: [],
        otherLinks: [],
        dismissedUrls: void 0,
        showPullRequests: !1,
        empty: !0,
        deadline: 1 / 0,
        labels: new Map(),
    };
class eP {
    attachExperiments;
    input;
    metadata = [];
    normalized = new WeakMap();
    preparedLinks = e_;
    snapshot = eD;
    removedStack = !1;
    scheduledRuns = e_;
    standaloneOverrides = [];
    showPullRequests = !1;
    menuLinks = e_;
    otherLinks = e_;
    labels = new Map();
    constructor(e = eL.Ul) {
        this.attachExperiments = e;
    }
    dismissKey(e) {
        let t = this.normalized.get(e);
        return (null == t && ((t = (0, ey.Jr)(e.url)), this.normalized.set(e, t)), t);
    }
    prepareLinks(e) {
        let t = this.input?.config !== e.config;
        (this.input?.links !== e.links || t) &&
            ((this.preparedLinks = this.attachExperiments(e.links)),
            (0, K.L_)(this.preparedLinks),
            (this.labels = new Map()),
            (this.metadata = this.preparedLinks.map((e) => {
                let t = (function (e) {
                    if ("compare" === e.kind && null != e.repository && null != e.comparison)
                        return `${e.repository.owner}/${e.repository.repo} \u00B7 ${e.comparison.base}\u{2026}${e.comparison.head}`;
                    if ("repository" === e.kind && null != e.repository)
                        return `${e.repository.owner}/${e.repository.repo}`;
                    try {
                        let t = new URL(e.url),
                            s = t.pathname.split("/").filter(Boolean);
                        return `${t.host}${0 === s.length ? "" : `${s.length > 1 ? "/\u2026/" : "/"}${s.at(-1)}`}`;
                    } catch {
                        return e.url;
                    }
                })(e);
                return (
                    this.labels.set(e.url, t),
                    {
                        link: e,
                        label: t,
                        dismissKey: this.dismissKey(e),
                        expiry: e.expiresAt ?? e.createdAt + 36e5,
                        experimentId: "experiment" === e.kind ? ((0, eE.OL)(e.url) ?? void 0) : void 0,
                    }
                );
            })));
    }
    prepareRecords(e) {
        let t = this.input,
            s = e.pullRequests?.detailsPullRequests ?? eq;
        (t?.details !== e.details || t?.pullRequests !== e.pullRequests || t?.config !== e.config) &&
            ((this.scheduledRuns =
                e.config?.links?.scheduledRuns != null && e.config?.cardMarkers?.configNotice != null
                    ? (e.details?.links ?? []).filter((e) => "scheduled_run" === e.kind && null != e.scheduledRun)
                    : e_),
            (this.standaloneOverrides = (e.details?.buildOverrides ?? []).filter(
                (e) => !s.some((t) => (0, e$.hs)(t) && t.branch === e.branch),
            )));
        let r = e.pullRequests?.mentioned ?? e_;
        ((this.showPullRequests =
            this.removedStack ||
            s.length > 0 ||
            this.standaloneOverrides.length > 0 ||
            r.length > 0 ||
            (e.details?.links.some(
                (t) => null != t.pullRequest && e.details?.dismissedUrls?.[this.dismissKey(t)] != null,
            ) ??
                !1)),
            (t?.links !== e.links ||
                t?.details !== e.details ||
                t?.pullRequests !== e.pullRequests ||
                t?.subconversations !== e.subconversations ||
                t?.config !== e.config) &&
                ((this.menuLinks = [
                    ...e.links.filter((e) => "pull_request" !== e.kind),
                    ...(e.pullRequests?.detailsLinks ?? e_),
                    ...r,
                    ...this.scheduledRuns,
                    ...e.subconversations.children,
                    ...(null == e.subconversations.parent ? [] : [e.subconversations.parent]),
                ]),
                (this.otherLinks = e.links.filter(
                    (t) =>
                        !e.details?.buildOverrides?.some((e) => {
                            let { url: s } = e;
                            return s === t.url;
                        }),
                ))));
    }
    prepareSections(e, t, s) {
        return eT
            .map((r) => {
                let { kind: n, label: l } = r,
                    i = t.filter((e) => e.kind === n),
                    a = s.filter((e) => e.kind === n);
                return (
                    "subconversation" === n
                        ? ((i = e.subconversations.children), (a = e_))
                        : "scheduled_run" === n && ((i = this.scheduledRuns), (a = e_)),
                    { kind: n, label: l, links: i, removed: a }
                );
            })
            .filter((e) => {
                let { links: t, removed: s } = e;
                return t.length > 0 || s.length > 0;
            });
    }
    update(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
            s = this.input,
            r = !1;
        if (s?.stacks !== e.stacks || s?.threadId !== e.threadId) {
            let t = e.stacks.stacks.some(
                (t) =>
                    t.members.some((t) => t.threadId === e.threadId) &&
                    t.members.some((t) => {
                        let { link: s } = t;
                        return null != s.pullRequest && "removed" === e.stacks.visibility.get((0, ek.So)(s));
                    }),
            );
            ((r = t !== this.removedStack), (this.removedStack = t));
        }
        let n =
            r ||
            null == s ||
            s?.threadId !== e.threadId ||
            s?.links !== e.links ||
            s?.details !== e.details ||
            s?.pullRequests !== e.pullRequests ||
            s?.subconversations !== e.subconversations ||
            s?.config !== e.config ||
            s?.experimentVersion !== e.experimentVersion;
        return !n && t < this.snapshot.deadline
            ? ((this.input = e), !1)
            : (n && (this.prepareLinks(e), this.prepareRecords(e), (this.input = e)), this.prepareSnapshot(e, t), !0);
    }
    prepareSnapshot(e, t) {
        let s = this.metadata.filter((s) => {
                let { link: r, experimentId: n, expiry: l } = s;
                return (
                    !!(function (e, t) {
                        let s = t?.links;
                        switch (e.kind) {
                            case "task":
                                return s?.tasks != null;
                            case "page":
                                return s?.pages != null;
                            case "build_override":
                                return s?.buildOverride != null;
                            case "preview":
                                return (s?.tunnels?.length ?? 0) > 0;
                            case "experiment":
                                return s?.experimentOverride != null;
                            default:
                                return !0;
                        }
                    })(r, e.config) &&
                    ("preview" === r.kind ? l > t : "experiment" !== r.kind || (null != n && e.experimentExists(n)))
                );
            }),
            r = [],
            n = [],
            l = 1 / 0;
        for (let t of s)
            (e.details?.dismissedUrls?.[t.dismissKey] == null ? r.push(t.link) : n.push(t.link),
                "preview" === t.link.kind && (l = Math.min(l, t.expiry)));
        (s.length > 0 || e.subconversations.children.length > 0 || null != e.subconversations.parent) &&
            (l = Math.min(l, t + 3e4));
        let i = this.prepareSections(e, r, n);
        ((0, K.L_)(this.menuLinks),
            (0, K.L_)(this.otherLinks),
            e.details?.links != null && (0, K.L_)(e.details.links),
            (this.snapshot = {
                now: t,
                sections: i,
                menuLinks: this.menuLinks,
                pullRequests: e.pullRequests?.detailsPullRequests ?? eq,
                mentionedPullRequests: e.pullRequests?.mentioned ?? e_,
                standaloneOverrides: this.standaloneOverrides,
                parent: e.subconversations.parent,
                signalLinks: e.links,
                otherLinks: this.otherLinks,
                dismissedUrls: e.details?.dismissedUrls,
                showPullRequests: this.showPullRequests,
                labels: this.labels,
                deadline: l,
                empty:
                    0 === r.length &&
                    (e.pullRequests?.detailsPullRequests.length ?? 0) === 0 &&
                    (e.pullRequests?.mentioned.length ?? 0) === 0 &&
                    0 === this.scheduledRuns.length &&
                    0 === e.subconversations.children.length &&
                    null == e.subconversations.parent,
            }));
    }
    get() {
        return this.snapshot;
    }
}
let eU = new em.A("CapInfoPresentationStore");
function eK() {
    return eh.default.getId() ?? P.default.getCurrentUser()?.id;
}
class eV extends T.Ay.Store {
    static displayName = "CapInfoPresentationStore";
    initialize() {
        (this.clock?.clear(),
            (this.views = new Map()),
            (this.codeViews = new Map()),
            (this.clock = new eS.b(() => {
                this.prepare() && this.emitChange();
            })),
            (this.accountId = void 0),
            (this.access = void 0),
            (this.metadata = void 0),
            (this.registered = void 0),
            (this.legacy = void 0),
            (this.experimentIds = new Set()),
            (this.experimentVersion = 0),
            this.waitFor(eh.default, P.default, eo.A, eR.A, eC.A, ex.A, ef.A),
            this.syncWith(
                [eh.default, P.default],
                (0, eg.N_)("CapInfoPresentationStore", () => this.prepare("account")),
            ),
            this.syncWith(
                [eo.A, eR.A, eC.A, ex.A, ef.A],
                (0, eg.N_)("CapInfoPresentationStore", () => this.prepare()),
            ),
            this.prepare());
    }
    prepareExperiments() {
        let e = ex.A.getExperimentsMetadata(),
            t = ex.A.getRegisteredExperiments(),
            s = ef.A.getRegisteredExperiments();
        (e !== this.metadata || t !== this.registered || s !== this.legacy) &&
            ((this.metadata = e),
            (this.registered = t),
            (this.legacy = s),
            (this.experimentIds = new Set([...Object.keys(e), ...Object.keys(t), ...Object.keys(s)])),
            this.experimentVersion++);
    }
    prepare() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "inputs";
        try {
            let t = eK(),
                s = (0, ej.L)();
            if ("account" === e && t === this.accountId && s === this.access) return !1;
            let r = !1;
            if (
                ((t === this.accountId && s) ||
                    ((r = this.views.size > 0 || this.codeViews.size > 0),
                    this.views.clear(),
                    this.codeViews.clear(),
                    this.clock.clear(),
                    (this.metadata = void 0),
                    (this.registered = void 0),
                    (this.legacy = void 0),
                    this.experimentIds.clear()),
                (this.accountId = t),
                (this.access = s),
                !s || (0 === this.views.size && 0 === this.codeViews.size))
            )
                return r;
            this.views.size > 0 && this.prepareExperiments();
            let n = this.prepareThreads(Date.now()),
                l = this.prepareCodes();
            return r || n || l;
        } catch (e) {
            for (let t of (eU.error("Unable to prepare thread information", e), this.views.values()))
                t.model = new eP();
            for (let e of this.codeViews.values()) e.model = new eN();
            return (this.clock.clear(), !0);
        }
    }
    prepareThreads(e) {
        let t = !1,
            s = [];
        for (let r of this.views.values())
            (r.model.update(
                {
                    threadId: r.threadId,
                    links: eR.A.getThreadSignals(r.threadId).links,
                    details: eo.A.getThreadDetails(r.threadId),
                    stacks: eo.A.getStackPresentations(),
                    pullRequests: eo.A.getPreparedThreadPullRequests(r.threadId),
                    subconversations: eC.A.getLinks(r.threadId),
                    config: (0, ev.l3)(),
                    experimentExists: (e) => this.experimentIds.has(e),
                    experimentVersion: this.experimentVersion,
                },
                e,
            ) && (t = !0),
                s.push(r.model.get().deadline));
        return (this.clock.schedule(s), t);
    }
    prepareCodes() {
        if (0 === this.codeViews.size) return !1;
        let e = (0, ev.l3)(),
            t = eo.A.getCodeReferenceSort(),
            s = !1;
        for (let r of this.codeViews.values()) {
            let n = eo.A.getThreadDetails(r.threadId),
                l = "thread" === r.mode ? eR.A.getThreadSignals(r.threadId).links : r.links,
                i = r.now;
            ("thread" === r.mode && (i = this.views.get(r.threadId)?.model.get().now ?? i),
                r.model.update({
                    links: l,
                    dismissedUrls: "thread" === r.mode ? n?.dismissedUrls : r.dismissedUrls,
                    now: i,
                    record: n,
                    config: e,
                    sort: t,
                }) && (s = !0));
        }
        return s;
    }
    requestCode(e, t) {
        this.prepare();
        let s = eK(),
            r = this.codeViews.get(e);
        if (
            null != r &&
            r.ownerId === s &&
            r.threadId === t.threadId &&
            r.links === t.links &&
            r.dismissedUrls === t.dismissedUrls &&
            r.now === t.now &&
            r.mode === t.mode
        )
            return;
        let n = new eN();
        (null != r && r.ownerId === s && r.threadId === t.threadId && (n = r.model),
            this.codeViews.set(e, { ...t, ownerId: s, model: n }),
            this.prepare() && this.emitChange());
    }
    releaseCode(e, t) {
        this.codeViews.get(e)?.ownerId === t && this.codeViews.delete(e);
    }
    getCode(e) {
        let t = this.codeViews.get(e);
        return (0, ej.L)() && t?.ownerId === eK() ? (t?.model.get() ?? eI) : eI;
    }
    request(e) {
        this.prepare();
        let t = eK(),
            s = this.views.get(e);
        ((null == s || s.ownerId !== t) &&
            ((s = { threadId: e, ownerId: t, users: 0, model: new eP() }), this.views.set(e, s)),
            s.users++,
            this.prepare() && this.emitChange());
        let r = s;
        return () => {
            this.views.get(e) === r &&
                (r.users--,
                0 === r.users &&
                    (this.views.delete(e),
                    this.clock.schedule(
                        [...this.views.values()].map((e) => {
                            let { model: t } = e;
                            return t.get().deadline;
                        }),
                    )));
        };
    }
    get(e) {
        let t = this.views.get(e);
        return (0, ej.L)() && t?.ownerId === eK() ? (t?.model.get() ?? eD) : eD;
    }
}
let ez = new eV(ep.h);
var eO = s(594116);
function eG(e) {
    let { reference: t, range: s = !1 } = e,
        { link: n, location: o, path: d } = t;
    return (0, r.jsx)("div", {
        className: eO.C5,
        onClickCapture: (e) => {
            (e.preventDefault(), e.stopPropagation(), (0, E.$)(n, n.url));
        },
        children: (0, r.jsx)(a.m, {
            text: `${t.repository}/${d}:${o}`,
            position: "bottom",
            align: s ? "left" : "right",
            children: (0, r.jsx)(l.Anchor, {
                href: n.url,
                target: "_blank",
                rel: "noopener noreferrer",
                className: eO.jw,
                useDefaultUnderlineStyles: !1,
                "aria-label": o,
                children: (0, r.jsx)(i.E, { tag: "span", variant: "footnote/normal", color: "none", children: o }),
            }),
        }),
    });
}
function eY(e) {
    let { range: t = !1, jump: s, why: n } = e;
    if (null == n || 0 === n.length) return null;
    let a = t ? eO.Mb : eO.d8,
        o = (0, r.jsx)(i.E, {
            tag: "span",
            variant: "body-xs/normal",
            color: "none",
            className: s?.href == null ? a : void 0,
            children: n,
        });
    return s?.href == null
        ? o
        : (0, r.jsx)(l.Anchor, {
              href: s.href,
              onClick: s.onClick,
              className: a,
              useDefaultUnderlineStyles: !1,
              children: o,
          });
}
function eW(e) {
    let { reference: t, why: s } = e,
        n = (0, I.rv)(t.link.url),
        l = (0, I.sM)(t.link.url);
    return (0, r.jsxs)("li", {
        className: k()(X.Nr, eO.YK),
        "data-cap-details-card": !0,
        "data-cap-code-range": !0,
        onContextMenu: n,
        onKeyDown: (e) => {
            (0, I.Rr)(e) && n?.(e);
        },
        children: [
            (0, r.jsx)(eG, { reference: t, range: !0 }),
            (0, r.jsx)(eY, { range: !0, jump: l, why: s }),
            (0, r.jsx)($.W, { url: t.link.url, label: `Actions for ${t.filename} ${t.location}`, onClick: n }),
        ],
    });
}
function eF(e) {
    let { group: t, jump: s, multiple: n, expanded: a } = e,
        o = t.identity,
        d = t.references;
    return (0, r.jsxs)("div", {
        className: k()(eO.NJ, n && eO.s3),
        children: [
            (0, r.jsx)(b.FileIcon, { size: "sm", color: "currentColor", className: eO.Yg, "aria-hidden": !0 }),
            (0, r.jsxs)(l.Anchor, {
                href: null == s ? t.link.url : s.href,
                onClick: s?.onClick,
                target: null == s ? "_blank" : void 0,
                rel: null == s ? "noopener noreferrer" : void 0,
                className: eO.D_,
                useDefaultUnderlineStyles: !1,
                children: [
                    (0, r.jsx)(i.E, {
                        tag: "span",
                        variant: "body-xs/semibold",
                        color: "none",
                        className: eO.Pf,
                        children: o.label,
                    }),
                    null != o.staticFilename &&
                        (0, r.jsx)(i.E, {
                            tag: "span",
                            variant: "body-xs/normal",
                            color: "none",
                            className: eO.Qj,
                            children: o.staticFilename,
                        }),
                ],
            }),
            (0, r.jsx)(i.E, {
                tag: "span",
                variant: "body-xs/normal",
                color: "none",
                className: eO.Ae,
                children: (0, r.jsx)("span", { dir: "ltr", children: o.path }),
            }),
            n
                ? (0, r.jsxs)("span", {
                      className: eO.Ic,
                      "data-expanded": a,
                      children: [
                          (0, r.jsx)(i.E, {
                              tag: "span",
                              variant: "footnote/normal",
                              color: "text-muted",
                              children: (function (e) {
                                  let { count: t } = e;
                                  return 1 === Math.abs(t)
                                      ? `${t.toLocaleString("en-US")} range`
                                      : `${t.toLocaleString("en-US")} ranges`;
                              })({ count: d.length }),
                          }),
                          (0, r.jsx)(w.A, { expanded: a, placement: "trailing" }),
                      ],
                  })
                : (0, r.jsx)(eG, { reference: d[0] }),
        ],
    });
}
function eH(e) {
    let { group: t, jump: s, openMenu: n, multiple: l, expanded: i } = e,
        a = t.references;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(eF, { group: t, jump: s, multiple: l, expanded: i }),
            !l && (0, r.jsx)(eY, { jump: s, why: t.why.get(a[0].link) }),
            (0, r.jsx)($.W, { url: t.link.url, label: `Actions for ${t.filename}`, codeFileSummary: l, onClick: n }),
        ],
    });
}
function eB(e) {
    let { group: t, threadId: s } = e,
        l = (0, I.rv)(t.link.url),
        i = (0, I.sM)(t.link.url),
        a = t.references,
        o = a.length > 1,
        [d, , c] = (function (e, t, s) {
            let [r, n] = (0, y.Yk)(e, t, s);
            return [r, () => n(!r), n];
        })(s, `code:file:${t.key}`, !1),
        u = n.useId(),
        h = (0, r.jsx)(eH, { group: t, jump: i, openMenu: l, multiple: o, expanded: d }),
        p = {
            className: k()(X.Nr, eO.nM),
            "data-cap-details-card": !0,
            onContextMenu: l,
            onKeyDown: (e) => {
                (0, I.Rr)(e) && l?.(e);
            },
        };
    return (0, r.jsx)("li", {
        className: eO.A2,
        "data-cap-code-file": t.key,
        children: o
            ? (0, r.jsxs)("details", {
                  open: d,
                  onToggle: (e) => {
                      e.currentTarget.open !== d && c(e.currentTarget.open);
                  },
                  children: [
                      (0, r.jsx)("summary", {
                          ...p,
                          role: "button",
                          onKeyDown: (e) => {
                              (p.onKeyDown(e),
                                  e.target === e.currentTarget &&
                                      ("Enter" === e.key || " " === e.key) &&
                                      e.stopPropagation());
                          },
                          "aria-label": (function (e) {
                              let { filename: t, count: s } = e;
                              return 1 === Math.abs(s)
                                  ? `${t}: ${s.toLocaleString("en-US")} range`
                                  : `${t}: ${s.toLocaleString("en-US")} ranges`;
                          })({ filename: t.filename, count: a.length }),
                          "aria-expanded": d,
                          "aria-controls": u,
                          children: h,
                      }),
                      d &&
                          (0, r.jsx)("ul", {
                              id: u,
                              className: eO.Vr,
                              children: a.map((e) =>
                                  (0, r.jsx)(eW, { reference: e, why: t.why.get(e.link) }, e.location),
                              ),
                          }),
                  ],
              })
            : (0, r.jsx)("div", { ...p, children: h }),
    });
}
function eZ(e) {
    let { projects: t, threadId: s } = e;
    return (0, r.jsx)("div", {
        className: eO.bN,
        children: t.map((e) => {
            let { repository: t, area: n, count: l, active: i, earlier: a } = e;
            function o(e) {
                return (0, r.jsx)("ul", {
                    className: k()(J.p_, eO.aq),
                    children: e.map((e) => (0, r.jsx)(eB, { group: e, threadId: s }, e.key)),
                });
            }
            return (0, r.jsx)(
                "div",
                {
                    className: eO.Jk,
                    "data-cap-code-repository": t,
                    "data-cap-code-area": "" === n ? void 0 : n,
                    children: (0, r.jsx)(M, {
                        label: "" === n ? t : n,
                        count: l,
                        threadId: s,
                        groupKey: "" === n ? `code:repo:${t}` : `code:area:${t}:${n}`,
                        earlierCount: a.length,
                        earlier: o(a),
                        earlierSection: "code",
                        children: i.length > 0 && o(i),
                    }),
                },
                `${t}:${n}`,
            );
        }),
    });
}
function eJ(e) {
    let { links: t, dismissedUrls: s, threadId: l, now: i, mode: a = "snapshot" } = e,
        { projects: o, removed: d } = (function (e, t, s, r) {
            let l = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "snapshot",
                [i] = n.useState(() => Symbol("codeReferences")),
                a = (0, T.bG)([eh.default, P.default], () => eh.default.getId() ?? P.default.getCurrentUser()?.id),
                o = (0, T.bG)([ez], () => ez.getCode(i), [i]);
            return (
                n.useLayoutEffect(() => {
                    ez.requestCode(i, { threadId: e, links: t, dismissedUrls: s, now: r, mode: l });
                }, [i, a, e, t, s, r, l]),
                n.useLayoutEffect(() => () => ez.releaseCode(i, a), [i, a]),
                o
            );
        })(l, t, s, i, a),
        [c, u] = (0, y.Yk)(l, "removed:code"),
        h = n.useId();
    return 0 === o.length && 0 === d.length
        ? null
        : (0, r.jsxs)(S, {
              threadId: l,
              sectionKey: "code",
              label: "Code references",
              "aria-label": "Code references",
              "data-cap-code-references": !0,
              className: eO.MT,
              headerActions: (0, r.jsx)(eu, {}),
              children: [
                  (0, r.jsx)(eZ, { projects: o, threadId: l }),
                  d.length > 0 &&
                      (0, r.jsx)(N.Y, {
                          label: `Removed (${d.length})`,
                          expanded: c,
                          controls: h,
                          onToggle: () => u(!c),
                          children:
                              c &&
                              (0, r.jsx)("ul", {
                                  className: J.p_,
                                  "aria-label": "Removed code references",
                                  children: d.map((e) => (0, r.jsx)(et, { link: e.link, threadId: l }, e.key)),
                              }),
                      }),
              ],
          });
}
var eX = s(625903),
    eQ = s(372819);
function e0(e) {
    let { threadId: t } = e,
        s = (0, T.bG)([eo.A], () => eo.A.getThreadDetails(t), [t]),
        n = (0, eQ.Ad)(s?.threadLinks, s?.controlPanelLinks);
    return (0, r.jsx)(r.Fragment, {
        children: ["transcript", "settings"].map((e) => {
            let t = n?.[e];
            if (null == t || (0, eQ.Tc)(t.url) !== e) return null;
            let s = "settings" === e ? "Cap thread settings" : "Session transcript";
            return (0, r.jsx)(
                a.m,
                {
                    text: s,
                    children: (0, r.jsx)(o.K, {
                        icon: "settings" === e ? eX.SettingsIcon : b.FileIcon,
                        size: "sm",
                        variant: "icon-only",
                        "aria-label": s,
                        onClick: () => window.open(t.url, "_blank", "noopener,noreferrer"),
                    }),
                },
                e,
            );
        }),
    });
}
var e1 = s(539233),
    e3 = s(227909),
    e6 = s(656435),
    e4 = s(697229),
    e5 = s(922957);
function e2(e) {
    let { link: t, now: s, muted: n = !1, removed: l = !1 } = e,
        i = t.subconversation.threadId,
        a = (0, e1.Gw)(i),
        o = (0, T.bG)([eR.A], () => eR.A.getThreadSignals(i), [i]),
        d = (0, T.bG)([eC.A], () => eC.A.getActivityAt(i) ?? t.createdAt, [i, t.createdAt]),
        c = o.statusDetail ?? (0, e3.DK)(o.status, o.statusEmoji);
    return (
        t.subconversation?.left ? (c = "Left conversation") : t.subconversation?.archived && (c = "Archived"),
        (0, r.jsx)(e4.CE, {
            link: t,
            removed: l,
            title: t.title ?? "Conversation",
            titleClassName: a,
            metadata: c,
            status: o.status,
            icon: (0, r.jsx)(e6.A, {
                threadId: i,
                status: o.status,
                statusEmoji: o.statusEmoji,
                archived: t.subconversation?.archived,
                muted: n || o.muted,
                compact: !0,
            }),
            muted: n || t.subconversation?.archived || t.subconversation?.left,
            time: d > 0 ? { label: (0, e4.$h)(d, s), timestamp: d } : void 0,
        })
    );
}
function e9(e) {
    let { links: t, threadId: s, now: l } = e,
        i = (0, T.bG)([eo.A], () => eo.A.getThreadDetails(s), [s]),
        [a, o] = (0, y.Yk)(s, "removed:subconversation"),
        d = n.useId(),
        c = t.filter((e) => i?.dismissedUrls?.[(0, ek.SB)(e)] != null),
        u = t.filter((e) => i?.dismissedUrls?.[(0, ek.SB)(e)] == null);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(N.A, {
                links: u,
                threadId: s,
                section: "subconversation",
                label: eM.cp,
                now: l,
                renderItems: (e, t) =>
                    (0, r.jsx)("ul", {
                        className: e5.p_,
                        children: e.map((e) => (0, r.jsx)(e2, { link: e, now: l, muted: t }, (0, ek.So)(e))),
                    }),
            }),
            c.length > 0 &&
                (0, r.jsx)(N.Y, {
                    label: `Removed (${c.length})`,
                    expanded: a,
                    controls: d,
                    ariaLabel: `${eM.cp}: Removed (${c.length})`,
                    onToggle: () => o(!a),
                    children:
                        a &&
                        c.length > 0 &&
                        (0, r.jsx)("ul", {
                            id: d,
                            className: e5.p_,
                            "aria-label": `Removed ${eM.cp.toLowerCase()}`,
                            children: c.map((e) =>
                                (0, r.jsx)(e2, { link: e, now: l, muted: !0, removed: !0 }, (0, ek.So)(e)),
                            ),
                        }),
                }),
        ],
    });
}
var e7 = s(858899),
    e8 = s(442433),
    te = s(378570),
    tt = s(957565),
    ts = s(332766),
    tr = s(535047),
    tn = s(620632);
let tl = 0,
    ti = !1;
function ta() {
    if (!ti)
        for (let e of ((ti = !0),
        [
            "CAP_THREAD_DETAILS_CLEAR",
            "CAP_THREAD_REMOVE",
            "MESSAGE_DELETE",
            "MESSAGE_DELETE_BULK",
            "CHANNEL_DELETE",
            "CAP_CONFIG_SET",
            "LOGOUT",
        ]))
            ep.h.subscribe(e, () => {
                tl++;
            });
    return tl;
}
var to = s(355112),
    td = s(652215);
let tc = new Map(),
    tu = new Set(),
    th = Promise.resolve();
var tp = s(93688),
    tm = s(435271),
    tf = s(31300),
    tx = s(22231),
    tv = s(916630),
    tg = s(566168),
    tj = s(635481);
function tk(e) {
    let { type: t } = e,
        s = {
            size: "xs",
            className: tj.Kk,
            role: "img",
            "aria-label": (function (e) {
                switch (e) {
                    case "HTML":
                        return "HTML page";
                    case "Markdown":
                        return "Doc page";
                    case "Marp":
                        return "Slides page";
                    default:
                        return `${String(tg.mx[e])} page`;
                }
            })(t),
        };
    switch (t) {
        case "HTML":
            return (0, r.jsx)(tp.BrowserIcon, { ...s });
        case "Markdown":
            return (0, r.jsx)(tm.BookIcon, { ...s });
        case "Marp":
            return (0, r.jsx)(tf.ScreenIcon, { ...s });
        default:
            return (0, r.jsx)(b.FileIcon, { ...s });
    }
}
function tb(e) {
    let { review: t } = e;
    if ("Changes requested" === t.label)
        return (0, r.jsx)(tx.PencilIcon, { size: "xs", color: "currentColor", className: tj.dF, "aria-hidden": !0 });
    if (null == t.label) return null;
    let s = "closed";
    return (
        "Cap working" === t.label
            ? (s = tv.x.WORKING)
            : "Approved" === t.label
              ? (s = tv.x.MERGE_READY)
              : t.needsReview && (s = tv.x.NEEDS_REVIEW),
        (0, r.jsx)(e3.am, { status: s, muted: "Cap working" === t.label })
    );
}
function ty(e) {
    let { review: t } = e,
        s = "text-muted";
    return (
        t.needsReview ? (s = "text-brand") : "Approved" === t.label && (s = "text-feedback-positive"),
        (0, r.jsxs)(i.E, {
            tag: "span",
            variant: "body-xs/normal",
            color: s,
            className: tj.h5,
            children: [
                (0, r.jsx)(tb, { review: t }),
                (0, r.jsx)("span", {
                    className: tj.Rh,
                    children: (function (e) {
                        switch (e) {
                            case "Needs review":
                                return "Needs review";
                            case "Cap working":
                                return "Cap working";
                            case "Approved":
                                return "Approved";
                            case "Changes requested":
                                return "Changes requested";
                            case "No open review":
                                return "No open review";
                            case "In trash":
                                return "In trash";
                            case "Reviewed":
                                return "Reviewed";
                            default:
                                return e;
                        }
                    })(t.label),
                }),
            ],
        })
    );
}
function tw(e) {
    let { page: t, metadata: s, review: n } = e;
    return (0, r.jsxs)("div", {
        className: X.yu,
        children: [
            (0, r.jsx)(ty, { review: n }),
            ("" !== s || null != t.type) &&
                (0, r.jsxs)(i.E, {
                    tag: "span",
                    variant: "body-xs/normal",
                    color: "text-muted",
                    className: tj.kB,
                    title: t.updatedAt > 0 ? new Date(t.updatedAt).toLocaleString() : void 0,
                    children: [null != t.type && (0, r.jsx)(tk, { type: t.type }), s],
                }),
        ],
    });
}
function tI(e) {
    let { url: t, onClose: s } = e;
    return (0, r.jsx)(en.W, {
        navId: "cap-page-actions",
        "aria-label": "Page Actions",
        onClose: s,
        onSelect: void 0,
        children: (0, r.jsx)(el.rX, {
            children: (0, r.jsx)(el.Dr, {
                id: "cap-page-copy-link",
                label: "Copy link",
                icon: O.LinkIcon,
                leadingAccessory: { type: "icon", icon: O.LinkIcon },
                action: () =>
                    (0, tt.C)(
                        t,
                        () => (0, e7.P0)({ text: "Copied to clipboard.", variant: "success" }),
                        () => (0, e7.P0)({ text: "Could not copy. Try again.", variant: "critical" }),
                    ),
            }),
        }),
    });
}
function tA(e) {
    let { link: t, now: s, muted: n } = e,
        i = (0, I.Z9)(),
        a = t.channelId ?? i,
        o = t.page,
        d = (0, ts.Yj)(t),
        c = (0, I.rv)(t.url);
    function u(e) {
        var s;
        return null != c
            ? c(e)
            : ((s = t.url),
              void (e.preventDefault(),
              e.stopPropagation(),
              (0, e8.L3)(e, () => Promise.resolve(() => (0, r.jsx)(tI, { url: s, onClose: e8.Z_ })))));
    }
    let h = o.title ?? t.title ?? `Page \u2026${o.slug.slice(-6)}`,
        p = [o.revision, o.updatedAt > 0 ? (0, e4.$h)(o.updatedAt, s) : void 0].filter(Boolean).join(" \xb7 "),
        m = (0, tr.s)(o, void 0, s);
    return (0, r.jsxs)("li", {
        className: X.Nr,
        "data-cap-details-card": !0,
        "data-cap-tour-target": "page",
        "data-cap-page": o.slug,
        onContextMenu: u,
        onKeyDown: (e) => {
            ("ContextMenu" === e.key || ("F10" === e.key && e.shiftKey)) && u(e);
        },
        children: [
            (0, r.jsxs)(l.Anchor, {
                className: X.rf,
                href: null == a || null == d ? t.url : `/channels/@cap/${a}/${d}`,
                onClick: (e) => {
                    null == a ||
                        null == d ||
                        0 !== e.button ||
                        e.metaKey ||
                        e.ctrlKey ||
                        e.shiftKey ||
                        e.altKey ||
                        (e.preventDefault(), (0, te.ci)(a, d));
                },
                useDefaultUnderlineStyles: !1,
                children: [
                    (0, r.jsx)(x.A, {
                        variant: "body-sm/semibold",
                        color: n ? "text-muted" : "text-strong",
                        lineClamp: 2,
                        children: h,
                    }),
                    ("" !== p || null != m.label || null != o.type) &&
                        (0, r.jsx)(tw, { page: o, metadata: p, review: m }),
                ],
            }),
            (0, r.jsx)($.W, { url: t.url, label: `Actions for ${h}`, onClick: u }),
        ],
    });
}
function tN(e) {
    let { links: t, now: s, muted: l = !1 } = e,
        i = (0, I.Z9)();
    return (
        n.useEffect(() => {
            null != i &&
                (function (e, t) {
                    let s = P.default.getCurrentUser()?.id;
                    if (null != s && (0, ej.L)())
                        for (let r of t) {
                            if (null == r.page) continue;
                            let t = r.page.cardMessageId ?? r.messageId,
                                n = r.channelId ?? e,
                                l = `${s}:${n}:${t}`,
                                i = Date.now();
                            if (null == t || tu.has(l) || i - (tc.get(l) ?? -1 / 0) < 3e5) continue;
                            (tu.add(l), tc.delete(l), tc.set(l, i), tc.size > 500 && tc.delete(tc.keys().next().value));
                            let a = ta(),
                                o = () => P.default.getCurrentUser()?.id === s && (0, ej.L)() && ta() === a,
                                d = th;
                            th = (async () => {
                                await d;
                                try {
                                    if (!o()) return;
                                    let s = Date.now(),
                                        r = await tn.Bo.get({
                                            url: td.Rsh.MESSAGE(n, t),
                                            rejectWithError: (0, tn.fT)(),
                                        });
                                    if (!o()) return;
                                    let l = { ...r.body, observedUpdateAt: s };
                                    (0, m.Vw)(e, (0, to.Ip)(l, { threadId: e }));
                                } catch {
                                } finally {
                                    tu.delete(l);
                                }
                            })();
                        }
                })(i, t);
        }, [i, t, s]),
        (0, r.jsx)("ul", {
            className: tj.p_,
            children: t
                .filter((e) => "page" === e.kind && null != e.page)
                .sort((e, t) => t.page.updatedAt - e.page.updatedAt)
                .map((e) => (0, r.jsx)(tA, { link: e, now: s, muted: l }, e.page.slug)),
        })
    );
}
var tC = s(261986),
    tR = s(468164);
function tS(e) {
    let { links: t } = e,
        s = (0, I.Z9)();
    return (0, r.jsx)("ul", {
        className: J.p_,
        "aria-label": "Mentioned pull requests",
        children: t.map((e) =>
            (0, r.jsx)(
                "li",
                {
                    children: (0, r.jsx)(F.A, {
                        link: e,
                        threadId: s ?? e.channelId,
                        children: (0, r.jsx)(Q, { link: e }),
                    }),
                },
                e.url,
            ),
        ),
    });
}
function tE(e) {
    let { links: t, threadId: s } = e,
        l = (0, T.bG)([eo.A], () => eo.A.getThreadDetails(s), [s]),
        i = (0, tR.Zw)(t, l),
        [a, o] = (0, y.Yk)(s, "pr:mentioned"),
        d = n.useId();
    return 0 === i.length
        ? null
        : (0, r.jsx)(N.Y, {
              label: `Mentioned PRs (${i.length})`,
              expanded: a,
              controls: d,
              onToggle: () => o(!a),
              children: (0, r.jsx)(tS, { links: i }),
          });
}
var t$ = s(56344),
    tL = s(914287),
    tM = s(200897),
    tT = s(98012);
function t_(e) {
    let { items: t, threadId: s, muted: n = !1 } = e;
    return (0, r.jsx)("ul", {
        className: tM.yJ,
        children: t.map((e) =>
            (0, r.jsx)(
                "li",
                {
                    children: (0, r.jsx)(F.A, {
                        link: e,
                        threadId: s,
                        children: (0, r.jsx)(t$.A, { pullRequest: e.pullRequest, muted: n }),
                    }),
                },
                e.url,
            ),
        ),
    });
}
function tq(e) {
    let { threadId: t, children: s } = e,
        l = (0, T.bG)([tC.A], () => tC.A.getAccountId());
    n.useLayoutEffect(() => tC.A.requestThread(t), [t, l]);
    let {
            stackBuckets: i,
            buckets: a,
            removed: o,
            activeMentioned: d,
            earlierMentioned: c,
            earlierCount: u,
        } = (0, T.bG)([tC.A], () => tC.A.getView(t), [t]),
        h = n.useCallback(() => tC.A.getGroups(t).actionLinks, [t]),
        [p, m] = (0, y.nX)(t, "merged_pull_request"),
        [f, x] = (0, y.nX)(t, "pull_request"),
        [v, g] = (0, y.Yk)(t, "pr:removed"),
        j = n.useId(),
        k = n.useId(),
        b = n.useId();
    return (0, r.jsxs)(I.df, {
        threadId: t,
        getLinks: h,
        children: [
            i.active.map((e) => (0, r.jsx)(tL.A, { stack: e, threadId: t }, e.id)),
            a.active.length > 0 && (0, r.jsx)(t_, { items: a.active, threadId: t }),
            s,
            (a.merged.length > 0 || i.merged.length > 0) &&
                (0, r.jsxs)(N.Y, {
                    label: `Merged (${a.merged.length + i.merged.length})`,
                    expanded: p,
                    controls: j,
                    onToggle: () => m(!p),
                    children: [
                        i.merged.length > 0 &&
                            (0, r.jsx)("div", {
                                className: tT.so,
                                children: i.merged.map((e) => (0, r.jsx)(tL.A, { stack: e, threadId: t }, e.id)),
                            }),
                        a.merged.length > 0 && (0, r.jsx)(t_, { items: a.merged, threadId: t, muted: !0 }),
                    ],
                }),
            (0, r.jsx)(tE, { links: d, threadId: t }),
            u > 0 &&
                (0, r.jsxs)(N.Y, {
                    label: `Earlier (${u})`,
                    ariaLabel: `Pull requests: Earlier (${u})`,
                    expanded: f,
                    controls: k,
                    earlierSection: "pull_request",
                    onToggle: () => x(!f),
                    children: [
                        i.earlier.map((e) => (0, r.jsx)(tL.A, { stack: e, threadId: t }, e.id)),
                        a.earlier.length > 0 && (0, r.jsx)(t_, { items: a.earlier, threadId: t, muted: !0 }),
                        c.length > 0 && (0, r.jsx)(tS, { links: c }),
                    ],
                }),
            (o.length > 0 || i.removed.length > 0) &&
                (0, r.jsxs)(N.Y, {
                    label: `Removed (${o.length + i.removed.length})`,
                    expanded: v,
                    controls: b,
                    onToggle: () => g(!v),
                    children: [
                        i.removed.map((e) => (0, r.jsx)(tL.A, { stack: e, threadId: t }, e.id)),
                        (0, r.jsx)("ul", {
                            className: tM.yJ,
                            children: o.map((e) => (0, r.jsx)(et, { link: e, threadId: t }, e.url)),
                        }),
                    ],
                }),
        ],
    });
}
var tD = s(42409),
    tP = s(361936);
let tU = new Map(),
    tK = { active: "Active", paused: "Paused", deleted: "Deleted" };
function tV(e) {
    let { link: t, now: s, muted: n } = e,
        l = t.scheduledRun,
        i = "active" === l.state ? tv.x.WAITING_ON_CAP : "paused" === l.state ? tv.x.PAUSED : tv.x.RESOLVED,
        a = (function (e, t) {
            if ("active" === e.state && (null == e.nextRunState || "scheduled" === e.nextRunState))
                return null != e.nextRunAt
                    ? e.nextRunAt
                    : null == e.schedule
                      ? void 0
                      : (function (e, t, s) {
                            let r,
                                n = `${e}:${t}`,
                                l = tU.get(n);
                            if (null != l && s >= l.after && s < (l.next ?? l.after + 6e4)) return l.next;
                            try {
                                if (5 !== e.trim().split(/\s+/).length) return;
                                r = new tP.l4(e, { timezone: t }).nextRun(new Date(s))?.getTime();
                            } catch {
                                return;
                            }
                            return (
                                tU.size >= 200 && tU.delete(tU.keys().next().value), tU.set(n, { after: s, next: r }), r
                            );
                        })(e.schedule.cron, e.schedule.timezone, t);
        })(l, s),
        o =
            "no_further_runs" === l.nextRunState
                ? "No further runs"
                : null != a
                  ? a <= s
                      ? "Overdue"
                      : `Next ${(function (e, t) {
                            let s = Math.max(1, Math.ceil((e - t) / 6e4));
                            if (s < 60) return `in ${s}m`;
                            let r = Math.floor(s / 60);
                            return r < 24 ? `in ${r}h` : `in ${Math.floor(r / 24)}d`;
                        })(a, s)}`
                  : tK[l.state],
        d = [l.cadence, null == a ? void 0 : new Date(a).toLocaleString()].filter(Boolean).join(" \xb7 ");
    return (0, r.jsx)(e4.CE, {
        link: t,
        title: l.name,
        status: l.state,
        muted: n || "deleted" === l.state,
        icon: (0, r.jsx)(e3.am, { status: i }),
        metadata: o,
        metadataTooltip: "" === d ? void 0 : d,
        time: null == l.lastStartedAt ? void 0 : { label: (0, e4.$h)(l.lastStartedAt, s), timestamp: l.lastStartedAt },
    });
}
function tz(e) {
    let { links: t, threadId: s, now: l } = e,
        i = (0, T.bG)([eo.A], () => eo.A.getThreadDetails(s), [s]),
        [a, o] = (0, y.Yk)(s, "removed:scheduled_run"),
        d = n.useId(),
        c = t.filter((e) => "scheduled_run" === e.kind && null != e.scheduledRun),
        u = c.filter((e) => i?.dismissedUrls?.[(0, ek.SB)(e)] != null),
        h = c.filter((e) => i?.dismissedUrls?.[(0, ek.SB)(e)] == null);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(N.A, {
                links: h,
                threadId: s,
                section: "scheduled_run",
                label: "Scheduled runs",
                now: l,
                renderItems: (e, t) =>
                    (0, r.jsx)("ul", {
                        className: e5.p_,
                        children: e.map((e) => (0, r.jsx)(tV, { link: e, now: l, muted: t }, (0, ek.So)(e))),
                    }),
            }),
            u.length > 0 &&
                (0, r.jsx)(N.Y, {
                    label: `Removed (${u.length})`,
                    expanded: a,
                    controls: d,
                    ariaLabel: `Scheduled runs: Removed (${u.length})`,
                    onToggle: () => o(!a),
                    children:
                        a &&
                        u.length > 0 &&
                        (0, r.jsx)("ul", {
                            className: e5.p_,
                            "aria-label": "Removed scheduled runs",
                            children: u.map((e) => (0, r.jsx)(et, { link: e, threadId: s }, (0, ek.So)(e))),
                        }),
                }),
        ],
    });
}
var tO = s(320448),
    tG = s(99677),
    tY = s(629584),
    tW = s(194085),
    tF = s(219087),
    tH = s(456460),
    tB = s(773669),
    tZ = s(253932),
    tJ = s(617617),
    tX = s(696451),
    tQ = s(562153),
    t0 = s(5377),
    t1 = s(243281),
    t3 = s(276921);
let t6 = {
    preferences: { view: "summary", categories: ["prs", "pages", "schedules"] },
    events: {},
    days: [],
    timeSample: "",
    selectedCount: 0,
    allCategoriesSelected: !1,
};
function t4(e) {
    let t = new Date(e);
    return {
        dateTime: t.toISOString(),
        label: (0, t0.i$)(t, "LT"),
        title: (0, t0.i$)(t, "LLLL"),
        day: (0, t0.i$)(t, "LL"),
    };
}
class t5 {
    formatTime;
    inputs;
    model = t6;
    semantics = new WeakMap();
    times = new Map();
    periods = [];
    timeline = [];
    states = new Map();
    sources = new Map();
    constructor(e = t4) {
        this.formatTime = e;
    }
    prepareSemantics(e) {
        let t = this.semantics.get(e);
        if (null != t) return t;
        let s = (0, t3.m)(e),
            r = {
                icon:
                    "prs" === e.category
                        ? "pull_request"
                        : "page_changes_requested" === e.kind
                          ? "pencil"
                          : "schedules" === e.category
                            ? "calendar"
                            : "tasks" === e.category
                              ? "task"
                              : "file",
                reviewPencil: "pr_changes_requested" === e.kind,
                result: (0, tH.Kf)(e, s),
                transition: (0, tH.o0)(e, s),
                actorName: e.actor?.name == null ? void 0 : (0, t1.xJ)(e.actor.name)?.name,
            };
        return (this.semantics.set(e, r), r);
    }
    update(e) {
        var t, s;
        let r = this.inputs;
        if (
            null != r &&
            e.events === r.events &&
            e.cursors === r.cursors &&
            e.preferences === r.preferences &&
            e.actorNames === r.actorNames &&
            e.formatVersion === r.formatVersion
        )
            return this.model;
        let n = Object.values(e.events ?? {}),
            l = null != r && e.preferences === r.preferences ? this.model.preferences : (0, tH.A4)(e.preferences),
            i = null == r || e.events !== r.events,
            a =
                i ||
                ((t = l.categories),
                (s = this.model.preferences.categories),
                !(t.length === s.length && t.every((e, t) => e === s[t]))),
            o = null == r || e.formatVersion !== r.formatVersion,
            d = (e) => this.prepareSemantics(e).transition;
        if (i || e.cursors !== r?.cursors) {
            let t = Object.fromEntries(
                Object.entries(e.cursors ?? {}).map((e) => {
                    let [t, s] = e;
                    return [t, s.status];
                }),
            );
            this.states = (0, tH.VF)(n, t, d);
        }
        let c = this.model.selectedCount;
        if (a) {
            let e = n.filter((e) => l.categories.includes(e.category));
            ((c = e.length),
                (this.periods = (0, tH.PB)(e, d)),
                (this.timeline = (0, tH.RZ)(
                    this.periods.flatMap((e) => {
                        let { rows: t } = e;
                        return t.flatMap((e) => ("tasks" === e.latest.category ? [e.latest] : e.events));
                    }),
                )));
        }
        let u = new Map(),
            h = (e) => {
                let t = u.get(e) ?? (o ? void 0 : this.times.get(e));
                return (null == t && (t = this.formatTime(e)), u.set(e, t), t);
            },
            p = this.prepareEvents(n, e.actorNames, h),
            m = a || o || l.view !== this.model.preferences.view,
            f = m ? this.prepareDays(l, h) : this.model.days;
        if (!m) for (let e of this.periods) (h(e.at), h(e.at + 36e5));
        return (
            (this.model = {
                preferences: l,
                events: p,
                days: f,
                timeSample:
                    i || o
                        ? n
                              .map((e) => p[e.id].presentation.time.label)
                              .reduce((e, t) => (t.length > e.length ? t : e), "")
                        : this.model.timeSample,
                selectedCount: c,
                allCategoriesSelected: tH.kD.every((e) => {
                    let { id: t } = e;
                    return l.categories.includes(t);
                }),
            }),
            (this.times = u),
            (this.sources = new Map(n.map((e) => [e.id, e]))),
            (this.inputs = e),
            this.model
        );
    }
    prepareEvents(e, t, s) {
        return Object.fromEntries(
            e.map((e) => {
                var r;
                let n = this.prepareSemantics(e),
                    l = n.actorName;
                e.actor?.name == null && e.actor?.userId != null && (l = t?.get(e.actor.userId));
                let i = this.states.get(e.id) ?? n.transition,
                    a = [
                        null == (r = l) ? void 0 : `by ${r}`,
                        null == e.commentCount ? void 0 : `${e.commentCount} comment${1 === e.commentCount ? "" : "s"}`,
                        e.detail ?? ("page_review_requested" === e.kind ? "Review requested" : void 0),
                    ]
                        .filter((e) => null != e && "" !== e)
                        .join(" \xb7 "),
                    o = s(e.at),
                    d = this.model.events[e.id];
                return this.sources.get(e.id) === e &&
                    null != d &&
                    d.presentation.state === i &&
                    d.presentation.detail === a &&
                    d.presentation.time === o
                    ? [e.id, d]
                    : [
                          e.id,
                          {
                              ...e,
                              presentation: {
                                  result: n.result,
                                  state: i,
                                  icon: n.icon,
                                  reviewPencil: n.reviewPencil,
                                  detail: a,
                                  time: o,
                              },
                          },
                      ];
            }),
        );
    }
    prepareDays(e, t) {
        let s =
                "summary" === e.view
                    ? this.periods.flatMap((e) => {
                          let { rows: t } = e;
                          return t.map((e) => {
                              let { latest: t } = e;
                              return t;
                          });
                      })
                    : this.timeline,
            r = new Map();
        for (let e of (0, tH.RZ)(s)) {
            let s = t(e.at).day,
                n = r.get(s);
            (null == n && ((n = { label: s, timelineIds: [], periods: [] }), r.set(s, n)), n.timelineIds.push(e.id));
        }
        for (let e of this.periods) {
            let s = t(e.at);
            r.get(s.day)?.periods.push({
                at: e.at,
                label: `${s.label} \u{2013} ${t(e.at + 36e5).label}`,
                rows: e.rows.map((e) => ({
                    id: e.id,
                    latestId: e.latest.id,
                    resultId: e.result.id,
                    eventIds: e.events.map((e) => e.id),
                })),
            });
        }
        return [...r.values()];
    }
    get() {
        return this.model;
    }
}
let t2 = new em.A("CapHistoryPresentationStore");
function t9(e, t) {
    if (0 === t.actorIds.size && 0 === t.actorNames.size) return !1;
    let s = q.A.getChannel(e),
        r = s?.getGuildId(),
        n = new Map(),
        l = t.actorNames.size !== t.actorIds.size;
    for (let i of t.actorIds) {
        let a = {
                user: P.default.getUser(i),
                member: null == r ? null : tX.Ay.getMember(r, i),
                nickname: D.A.getNickname(i),
                guildId: r,
                privateChannel: s?.isPrivate() ?? !1,
            },
            o = t.actorInputs.get(i),
            d = t.actorNames.get(i);
        ((null == o ||
            o.user !== a.user ||
            o.member !== a.member ||
            o.nickname !== a.nickname ||
            o.guildId !== a.guildId ||
            o.privateChannel !== a.privateChannel) &&
            ((d = null == a.user ? void 0 : tQ.Ay.getName(r, e, a.user)),
            t.actorInputs.set(i, a),
            (l = l || !t.actorNames.has(i) || t.actorNames.get(i) !== d)),
            n.set(i, d));
    }
    return (l && (t.actorNames = n), l);
}
class t7 extends T.Ay.Store {
    static displayName = "CapHistoryPresentationStore";
    initialize() {
        ((this.accountId = void 0),
            (this.threads = new Map()),
            (this.actorThreads = new Set()),
            (this.requestedThreads = new Set()),
            (this.empty = new t5()),
            (this.records = void 0),
            (this.preferences = void 0),
            (this.formatVersion = void 0),
            this.waitFor(eh.default, eo.A, q.A, tX.Ay, tB.default, D.A, tJ.A, P.default),
            this.syncWith(
                [eo.A, eh.default, tB.default, tJ.A],
                (0, eg.N_)("CapHistoryPresentationStore", () => this.prepareSafely()),
            ),
            this.syncWith(
                [q.A, P.default, tX.Ay, D.A],
                (0, eg.N_)("CapHistoryPresentationStore", () => this.prepareSafely({ actorsOnly: !0 })),
            ),
            this.prepareSafely());
    }
    prepareSafely() {
        let { actorsOnly: e = !1, force: t = !1 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        try {
            return e ? this.prepareActorChanges() : this.prepare(t);
        } catch (e) {
            return (
                this.threads.clear(),
                this.actorThreads.clear(),
                (this.empty = new t5()),
                (this.records = void 0),
                (this.preferences = void 0),
                (this.formatVersion = void 0),
                t2.error("Could not prepare Cap history", e),
                !0
            );
        }
    }
    prepare() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            t = eh.default.getId(),
            s = !1;
        if (
            (this.accountId !== t &&
                ((this.accountId = t),
                this.requestedThreads.clear(),
                this.threads.clear(),
                this.actorThreads.clear(),
                (this.empty = new t5()),
                (this.records = void 0),
                (this.preferences = void 0),
                (this.formatVersion = void 0),
                (s = !0)),
            !(0, ej.L)())
        )
            return (
                (s = this.threads.size > 0 || s),
                this.threads.clear(),
                this.actorThreads.clear(),
                (this.records = void 0),
                s
            );
        let r = null == t ? void 0 : eo.A.getUserAgnosticState().users[t],
            n = r?.threadDetails ?? {},
            l = r?.detailsHistoryPreferences,
            i = `${tB.default.locale}:${tZ.PZ.getSetting()}`,
            a = l !== this.preferences || i !== this.formatVersion;
        if (!e && !a && n === this.records) return s;
        if (a || null == this.records) {
            let e = this.empty.get();
            (this.empty.update({ events: void 0, preferences: l, formatVersion: i }),
                (s = s || e !== this.empty.get()));
        }
        for (let e of this.threads.keys())
            null == n[e] && (this.threads.delete(e), this.actorThreads.delete(e), (s = !0));
        for (let e of this.requestedThreads) {
            let t = n[e];
            if (null == t) continue;
            let r = this.threads.get(e);
            if (
                (null == r &&
                    ((r = {
                        projection: new t5(),
                        events: void 0,
                        cursors: void 0,
                        actorIds: new Set(),
                        actorInputs: new Map(),
                        actorNames: new Map(),
                        version: 0,
                    }),
                    this.threads.set(e, r)),
                r.events !== t.historyEvents || r.cursors !== t.historyCursors || a || !(r.version > 0))
            ) {
                for (let s of (r.events !== t.historyEvents &&
                    ((r.events = t.historyEvents),
                    (r.actorIds = new Set(
                        Object.values(t.historyEvents ?? {}).flatMap((e) =>
                            e.actor?.name == null && e.actor?.userId != null ? [e.actor.userId] : [],
                        ),
                    ))),
                r.actorIds.size > 0 ? this.actorThreads.add(e) : this.actorThreads.delete(e),
                (r.cursors = t.historyCursors),
                r.actorInputs.keys()))
                    r.actorIds.has(s) || r.actorInputs.delete(s);
                (t9(e, r),
                    r.projection.get() !==
                        r.projection.update({
                            events: t.historyEvents,
                            cursors: t.historyCursors,
                            preferences: l,
                            actorNames: r.actorNames,
                            formatVersion: i,
                        }) && (r.version++, (s = !0)));
            }
        }
        return ((this.records = n), (this.preferences = l), (this.formatVersion = i), s);
    }
    prepareActorChanges() {
        if (eh.default.getId() !== this.accountId || !(0, ej.L)()) return this.prepare();
        let e = !1;
        for (let t of this.actorThreads) {
            let s = this.threads.get(t);
            if (null != s && t9(t, s))
                s.projection.get() !==
                    s.projection.update({
                        events: s.events,
                        cursors: s.cursors,
                        preferences: this.preferences,
                        actorNames: s.actorNames,
                        formatVersion: this.formatVersion,
                    }) && (s.version++, (e = !0));
        }
        return e;
    }
    requestHistory(e) {
        this._isInitialized &&
            (0, ej.L)() &&
            (eh.default.getId() !== this.accountId && this.prepareSafely(),
            !this.requestedThreads.has(e) &&
                (this.requestedThreads.add(e), this.prepareSafely({ force: !0 }) && this.emitChange()));
    }
    getHistory(e) {
        return this._isInitialized && eh.default.getId() === this.accountId && (0, ej.L)()
            ? (this.threads.get(e)?.projection.get() ?? this.empty.get())
            : t6;
    }
    getVersion(e) {
        return this._isInitialized && eh.default.getId() === this.accountId && (0, ej.L)()
            ? (this.threads.get(e)?.version ?? 0)
            : 0;
    }
}
let t8 = new t7(ep.h);
var se = s(771780);
function st(e) {
    let { event: t, render: s } = e,
        n = t.presentation.detail;
    return null != s
        ? s(n)
        : "" === n
          ? null
          : (0, r.jsx)(x.A, {
                variant: "body-xs/normal",
                color: "text-muted",
                className: se._0,
                lineClamp: 1,
                children: n,
            });
}
var ss = s(81466),
    sr = s(662546),
    sn = s(785967);
function sl(e) {
    let { event: t } = e,
        { label: s, tone: n } = t.presentation.result;
    return (0, r.jsxs)(i.E, {
        tag: "span",
        variant: "footnote/medium",
        color: "none",
        className: k()(se.jw, { [sn.Zu]: "merged" === n }),
        "data-history-tone": n,
        children: [
            t.presentation.reviewPencil &&
                (0, r.jsx)(tx.PencilIcon, { size: "xxs", color: "currentColor", "aria-hidden": !0, className: se.mD }),
            (0, r.jsx)("span", { className: se.Zl, children: s }),
        ],
    });
}
let si = { pencil: tx.PencilIcon, calendar: ss.CalendarIcon, task: sr.ClipboardCheckIcon, file: b.FileIcon };
function sa(e) {
    let { event: t } = e;
    if ("pull_request" === t.presentation.icon) return (0, r.jsx)(B.A, { state: t.presentation.state ?? "unknown" });
    let s = si[t.presentation.icon];
    return (0, r.jsx)(s, { size: "xs", color: "currentColor" });
}
function so(e) {
    let { time: t } = e;
    return (0, r.jsx)(i.E, {
        tag: "span",
        variant: "footnote/normal",
        color: "text-muted",
        className: se.kB,
        children: (0, r.jsx)("time", { dateTime: t.dateTime, title: t.title, children: t.label }),
    });
}
function sd(e) {
    let { summary: t } = e,
        s = n.useRef(null),
        [l, a] = n.useState(!1);
    return (
        n.useEffect(() => {
            let e = s.current,
                t = e?.closest("[data-history-scroll]");
            if (null == e || null == t) return;
            let r = () => {
                let s = t.getBoundingClientRect().top + parseFloat(getComputedStyle(e).top);
                a(t.scrollTop > 0 && e.getBoundingClientRect().top <= s + 1);
            };
            t.addEventListener("scroll", r, { passive: !0 });
            let n = "u" < typeof ResizeObserver ? void 0 : new ResizeObserver(r);
            return (
                n?.observe(e),
                r(),
                () => {
                    (t.removeEventListener("scroll", r), n?.disconnect());
                }
            );
        }, []),
        (0, r.jsxs)("div", {
            ref: s,
            className: k()(t ? se.zZ : se.w3, t ? se.K5 : se.fJ),
            "data-history-columns": !0,
            "data-raised": l,
            children: [
                (0, r.jsx)(i.E, {
                    variant: "footnote/semibold",
                    color: "text-muted",
                    className: se.kB,
                    children: t ? "Latest" : "Time",
                }),
                (0, r.jsx)(i.E, {
                    variant: "footnote/semibold",
                    color: "text-muted",
                    className: se.XF,
                    children: "Artifact",
                }),
                (0, r.jsx)(i.E, {
                    variant: "footnote/semibold",
                    color: "text-muted",
                    className: se.S8,
                    children: t ? "Final state" : "Event",
                }),
                t &&
                    (0, r.jsx)(i.E, {
                        variant: "footnote/semibold",
                        color: "text-muted",
                        className: se.y$,
                        children: "#",
                    }),
            ],
        })
    );
}
function sc(e) {
    let { event: t, threadId: s, children: n, className: i, tooltip: o } = e,
        d = (0, r.jsx)(l.Anchor, {
            className: i,
            "data-history-event": t.id,
            useDefaultUnderlineStyles: !1,
            href: `/channels/@cap/${s}/${t.messageId}`,
            onClick: (e) => {
                0 !== e.button ||
                    e.metaKey ||
                    e.ctrlKey ||
                    e.shiftKey ||
                    e.altKey ||
                    (e.preventDefault(), (0, te.ci)(s, t.messageId));
            },
            children: n,
        });
    return null == o ? d : (0, r.jsx)(a.m, { text: o, children: d });
}
function su(e) {
    let { event: t, result: s = t, titleTooltip: n = !0 } = e,
        l = n ? x.A : i.E;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(so, { time: t.presentation.time }),
            (0, r.jsx)("span", {
                className: se.Kk,
                "data-history-tone": "prs" === t.category ? void 0 : t.presentation.result.tone,
                "aria-hidden": "prs" !== t.category || void 0,
                children: (0, r.jsx)(sa, { event: t }),
            }),
            (0, r.jsx)("span", {
                className: se.eq,
                children: (0, r.jsx)(l, {
                    variant: "body-xs/medium",
                    color: "text-default",
                    className: se.UU,
                    lineClamp: 1,
                    children: t.title,
                }),
            }),
            (0, r.jsx)(sl, { event: s }),
        ],
    });
}
function sh(e) {
    let { event: t, threadId: s } = e;
    return (0, r.jsx)(st, {
        event: t,
        render: (e) =>
            (0, r.jsx)(sc, {
                event: t,
                threadId: s,
                className: k()(se.Oz, se.fJ),
                tooltip:
                    "" === e
                        ? void 0
                        : `${t.title}
${e}`,
                children: (0, r.jsx)(su, { event: t, titleTooltip: "" === e }),
            }),
    });
}
function sp(e) {
    let { row: t, events: s, threadId: l } = e,
        a = (0, tF.A)(),
        [o, d] = n.useState(!1),
        c = n.useId(),
        u = s[t.latestId];
    return (0, r.jsxs)("div", {
        className: k()(se.dj, se.K5),
        "data-history-artifact": u.artifact,
        children: [
            (0, r.jsxs)("div", {
                ref: a,
                className: se.lW,
                children: [
                    (0, r.jsxs)("button", {
                        type: "button",
                        className: se.dt,
                        "aria-label": `${t.eventIds.length} event${1 === t.eventIds.length ? "" : "s"} for ${u.title}`,
                        "aria-expanded": o,
                        "aria-controls": c,
                        onClick: () => d(!o),
                        children: [
                            (0, r.jsx)(su, { event: u, result: s[t.resultId] }),
                            (0, r.jsxs)("span", {
                                className: se.U9,
                                children: [
                                    (0, r.jsx)(i.E, {
                                        tag: "span",
                                        variant: "footnote/normal",
                                        color: "none",
                                        children: t.eventIds.length,
                                    }),
                                    (0, r.jsx)(tO.ChevronSmallRightIcon, {
                                        size: "xxs",
                                        color: "currentColor",
                                        className: o ? se.sz : void 0,
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, r.jsx)("div", {
                        className: se.o1,
                        children: (0, r.jsx)(tW.Ay, {
                            children: (0, r.jsx)(tW.qv, {
                                label: "Jump to message",
                                icon: tG.ChatArrowRightIcon,
                                onClick: () => (0, te.ci)(l, u.messageId),
                            }),
                        }),
                    }),
                ],
            }),
            o &&
                (0, r.jsx)("div", {
                    id: c,
                    className: se.w$,
                    "aria-label": `Events for ${u.title}`,
                    children: t.eventIds.map((e) => {
                        let t = s[e];
                        return (0, r.jsxs)(
                            sc,
                            {
                                event: t,
                                threadId: l,
                                className: se.BT,
                                children: [
                                    (0, r.jsx)(so, { time: t.presentation.time }),
                                    (0, r.jsx)("span", { className: se.qw, children: (0, r.jsx)(st, { event: t }) }),
                                    (0, r.jsx)(sl, { event: t }),
                                ],
                            },
                            t.id,
                        );
                    }),
                }),
        ],
    });
}
function sm(e) {
    let { model: t, contentId: s, onPreferencesChange: n } = e,
        l = t.preferences,
        a = t.allCategoriesSelected;
    return (0, r.jsxs)("div", {
        className: se.ne,
        children: [
            (0, r.jsx)("div", {
                className: se.KE,
                role: "group",
                "aria-label": "History view",
                children: (0, r.jsx)(tY.I, {
                    look: "pill",
                    role: "tablist",
                    value: l.view,
                    options: [
                        { name: "Summary", value: "summary", "aria-controls": s },
                        { name: "Timeline", value: "timeline", "aria-controls": s },
                    ],
                    onChange: (e) => {
                        let { value: t } = e;
                        return n({ ...l, view: t });
                    },
                }),
            }),
            (0, r.jsxs)("div", {
                className: se.uW,
                role: "group",
                "aria-label": "Filter conversation history",
                children: [
                    (0, r.jsx)("button", {
                        type: "button",
                        "aria-pressed": a,
                        onClick: () =>
                            n({
                                ...l,
                                categories: tH.kD.map((e) => {
                                    let { id: t } = e;
                                    return t;
                                }),
                            }),
                        children: (0, r.jsx)(i.E, { variant: "body-xs/normal", color: "none", children: "All" }),
                    }),
                    tH.kD.map((e) => {
                        let { id: t, label: s } = e;
                        return (0, r.jsx)(
                            "button",
                            {
                                type: "button",
                                "aria-pressed": l.categories.includes(t),
                                onClick: () =>
                                    n({
                                        ...l,
                                        categories: tH.kD
                                            .filter((e) =>
                                                e.id === t ? !l.categories.includes(t) : l.categories.includes(e.id),
                                            )
                                            .map((e) => e.id),
                                    }),
                                children: (0, r.jsx)(i.E, { variant: "body-xs/normal", color: "none", children: s }),
                            },
                            t,
                        );
                    }),
                ],
            }),
        ],
    });
}
function sf(e) {
    let {
        day: { label: t, timelineIds: s, periods: n },
        view: l,
        events: a,
        threadId: o,
    } = e;
    return (0, r.jsxs)("section", {
        "aria-label": t,
        children: [
            (0, r.jsxs)("div", {
                className: se.E$,
                children: [
                    (0, r.jsx)(i.E, { variant: "body-sm/semibold", color: "text-strong", children: t }),
                    (0, r.jsx)(i.E, {
                        variant: "footnote/normal",
                        color: "text-muted",
                        children: "summary" === l ? "Newest period first" : "Newest first",
                    }),
                ],
            }),
            "timeline" === l && (0, r.jsx)(sd, { summary: !1 }),
            "timeline" === l
                ? s.map((e) => (0, r.jsx)(sh, { event: a[e], threadId: o }, e))
                : n.map((e) =>
                      (0, r.jsxs)(
                          "div",
                          {
                              className: se.iE,
                              children: [
                                  (0, r.jsx)(i.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-strong",
                                      className: se.gi,
                                      children: e.label,
                                  }),
                                  (0, r.jsx)(sd, { summary: !0 }),
                                  e.rows.map((e) => (0, r.jsx)(sp, { row: e, events: a, threadId: o }, e.id)),
                              ],
                          },
                          e.at,
                      ),
                  ),
        ],
    });
}
function sx(e) {
    let { model: t, threadId: s, onPreferencesChange: l } = e,
        a = t.preferences,
        o = n.useRef(null),
        d = n.useRef(null),
        c = t.timeSample;
    n.useLayoutEffect(() => {
        let e = d.current;
        if (null == e) return;
        let t = () => {
            let t = Math.ceil(e.getBoundingClientRect().width);
            t > 0 && o.current?.style.setProperty("--custom-history-time-width", `${t}px`);
        };
        t();
        let s = new ResizeObserver(t);
        return (s.observe(e), () => s.disconnect());
    }, [c]);
    let u = n.useId();
    return (0, r.jsxs)("div", {
        ref: o,
        className: se.b6,
        children: [
            (0, r.jsx)(i.E, {
                tag: "span",
                ref: d,
                variant: "footnote/normal",
                color: "none",
                className: se.oP,
                "aria-hidden": !0,
                children: c,
            }),
            (0, r.jsx)(sm, { model: t, contentId: u, onPreferencesChange: l }),
            (0, r.jsx)("div", {
                id: u,
                className: se.rf,
                "data-history-scroll": !0,
                children:
                    0 === t.selectedCount
                        ? (0, r.jsx)(i.E, {
                              variant: "body-xs/normal",
                              color: "text-muted",
                              children:
                                  0 === a.categories.length
                                      ? "No event types selected."
                                      : "No events yet. Artifact changes appear here as Cap cards arrive or you re-scan the conversation.",
                          })
                        : t.days.map((e) =>
                              (0, r.jsx)(sf, { day: e, view: a.view, events: t.events, threadId: s }, e.label),
                          ),
            }),
        ],
    });
}
function sv(e) {
    let { threadId: t } = e;
    n.useEffect(() => {
        t8.requestHistory(t);
    }, [t]);
    let s = (0, T.bG)([t8], () => t8.getHistory(t), [t]);
    return (0, r.jsx)("div", {
        className: se.nd,
        children: (0, r.jsx)(sx, { threadId: t, model: s, onPreferencesChange: m.rA }, t),
    });
}
var sg = s(365199),
    sj = s(400298);
function sk() {
    let e = n.useRef(null);
    return (0, r.jsx)(er.Y, {
        position: "bottom",
        align: "right",
        targetElementRef: e,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, r.jsx)(sb, { onClose: t });
        },
        children: (t) =>
            (0, r.jsx)(o.K, {
                ...t,
                buttonRef: e,
                icon: sg.MoreHorizontalIcon,
                size: "sm",
                variant: "icon-only",
                "aria-label": "History options",
                "aria-haspopup": "menu",
            }),
    });
}
function sb(e) {
    let { onClose: t } = e;
    return (0, r.jsx)(en.W, {
        navId: "cap-history-options",
        "aria-label": "History options",
        onClose: t,
        onSelect: void 0,
        children: (0, r.jsx)(el.Dr, {
            id: "history-settings",
            label: "History settings",
            icon: eX.SettingsIcon,
            action: () => {
                (t(), (0, sj.Ay)("history"));
            },
        }),
    });
}
function sy(e) {
    let { links: t, threadId: s, label: l } = e,
        [i, a] = (0, y.Yk)(s, `removed:${l}`),
        o = n.useId();
    return 0 === t.length
        ? null
        : (0, r.jsx)(N.Y, {
              label: `Removed (${t.length})`,
              ariaLabel: `${l}: Removed (${t.length})`,
              expanded: i,
              controls: o,
              onToggle: () => a(!i),
              children: (0, r.jsx)("ul", {
                  className: tM.yJ,
                  "aria-label": `Removed ${l.toLowerCase()}`,
                  children: t.map((e) => (0, r.jsx)(et, { link: e, threadId: s }, e.url)),
              }),
          });
}
var sw = s(637450),
    sI = s(620233);
function sA(e) {
    var t;
    let { link: s, now: n, label: a } = e,
        o = (0, I.rv)(s.url),
        d = (0, I.sM)(s.url);
    return (0, r.jsxs)("li", {
        className: tM.nM,
        "data-cap-details-card": !0,
        onContextMenu: o,
        onKeyDown: (e) => {
            (0, I.Rr)(e) && o?.(e);
        },
        children: [
            (0, r.jsxs)(l.Anchor, {
                "aria-label": a,
                className: tM.rf,
                href: null == d ? s.url : d.href,
                onClick: d?.onClick,
                target: null == d ? "_blank" : void 0,
                rel: null == d ? "noopener noreferrer" : void 0,
                useDefaultUnderlineStyles: !1,
                children: [
                    (0, r.jsx)("div", {
                        className: tM.OZ,
                        children: (0, r.jsx)(x.A, {
                            tag: "span",
                            variant: "body-sm/medium",
                            color: "text-muted",
                            lineClamp: 1,
                            className: tM.yX,
                            children: a,
                        }),
                    }),
                    "preview" === s.kind &&
                        (0, r.jsx)(i.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children:
                                ((t = s.expiresAt ?? s.createdAt + 36e5),
                                null == t
                                    ? "Temporary preview"
                                    : t <= n
                                      ? "Expired"
                                      : `Expires in ${Math.ceil((t - n) / 6e4)}m`),
                        }),
                ],
            }),
            (0, r.jsx)($.W, { url: s.url, label: `Actions for ${a}`, onClick: o }),
        ],
    });
}
function sN(e) {
    let { link: t } = e,
        s = (0, I.rv)(t.url);
    return (0, r.jsxs)("li", {
        className: tM.HL,
        "data-cap-details-card": !0,
        onContextMenu: s,
        onKeyDown: (e) => {
            (0, I.Rr)(e) && s?.(e);
        },
        children: [
            (0, r.jsx)(h.ExperimentEmbed, {
                url: t.url,
                stackedHeader: !0,
                actions: Object.entries(t.experimentLinks ?? {}).map((e) => {
                    let [t, s] = e,
                        n = "admin" === t ? "Open in Admin" : "Open in dashboard";
                    return (0, r.jsx)(
                        a.m,
                        {
                            text: n,
                            children: (0, r.jsx)(o.K, {
                                icon: d.WindowLaunchIcon,
                                size: "sm",
                                variant: "icon-only",
                                "aria-label": n,
                                onClick: () => window.open(s, "_blank", "noopener,noreferrer"),
                            }),
                        },
                        t,
                    );
                }),
            }),
            (0, r.jsx)($.W, { url: t.url, label: "Experiment actions", onClick: s }),
        ],
    });
}
function sC(e) {
    let { links: t, now: s, labels: n } = e;
    return (0, r.jsx)("ul", {
        className: tM.yJ,
        children: t.map((e) => (0, r.jsx)(sA, { link: e, now: s, label: n.get(e.url) ?? e.url }, e.url)),
    });
}
function sR(e) {
    let { section: t, threadId: s, now: n, labels: l } = e,
        { kind: i, links: a } = t;
    if (0 === a.length) return null;
    switch (i) {
        case "subconversation":
            return (0, r.jsx)(e9, { links: a, threadId: s, now: n });
        case "scheduled_run":
            return (0, r.jsx)(tz, { links: a, threadId: s, now: n });
        case "task":
            return (0, r.jsx)(N.A, {
                links: a,
                threadId: s,
                section: "task",
                label: "Tasks",
                now: n,
                renderItems: (e, t) => (0, r.jsx)(e4.zt, { links: e, now: n, earlier: t }),
            });
        case "page":
            return (0, r.jsx)(N.A, {
                links: a,
                threadId: s,
                section: "page",
                label: "Pages",
                now: n,
                renderItems: (e, t) => (0, r.jsx)(tN, { links: e, now: n, muted: t }),
            });
        case "preview":
            return (0, r.jsx)(N.A, {
                links: a,
                threadId: s,
                section: "preview",
                label: "Live previews",
                now: n,
                renderItems: (e) => (0, r.jsx)(sC, { links: e, now: n, labels: l }),
            });
        case "experiment":
            return (0, r.jsx)(N.A, {
                links: a,
                threadId: s,
                section: "experiment",
                label: "Experiments",
                now: n,
                renderItems: (e) =>
                    (0, r.jsx)("ul", { className: tM.yJ, children: e.map((e) => (0, r.jsx)(sN, { link: e }, e.url)) }),
            });
        default:
            return (0, r.jsx)(sC, { links: a, now: n, labels: l });
    }
}
function sS(e) {
    var t;
    let s,
        l,
        { channel: a } = e,
        o =
            ((t = a.id),
            (s = (0, T.bG)([eh.default, P.default], () => eh.default.getId() ?? P.default.getCurrentUser()?.id)),
            (l = (0, T.bG)([ez], () => ez.get(t), [t])),
            n.useLayoutEffect(() => ez.request(t), [t, s]),
            n.useEffect(() => {
                (0, sI.s)(sw.Um.APP);
            }, []),
            l),
        { now: d, sections: c, menuLinks: u, pullRequests: h, standaloneOverrides: f, parent: x, dismissedUrls: v } = o;
    n.useEffect(() => (0, m.uD)(a.id), [a.id]);
    let j = (0, p.A)((e) => e.detailsFocus),
        k = n.useRef(null);
    return (
        n.useEffect(() => {
            let e = k.current;
            if (j?.channelId !== a.id || null == e) return;
            (e.scrollIntoView({ block: "nearest" }), e.focus({ preventScroll: !0 }));
            let t = window.setTimeout(() => {
                p.A.getState().detailsFocus === j && p.A.setState({ detailsFocus: null });
            }, 2e3);
            return () => window.clearTimeout(t);
        }, [a.id, j, h.length]),
        (0, r.jsx)(
            I.df,
            {
                threadId: a.id,
                links: u,
                children: (0, r.jsxs)("div", {
                    className: `${tM.pq} ${C.V0}`,
                    "data-cap-details-surface": !0,
                    children: [
                        o.showPullRequests &&
                            (0, r.jsx)(S, {
                                threadId: a.id,
                                sectionKey: "info:pull_request",
                                revealKey: j?.channelId === a.id ? j.requestId : void 0,
                                label: "Pull requests",
                                sectionRef: k,
                                highlight: j?.channelId === a.id ? j.requestId : void 0,
                                children: (0, r.jsx)(tq, {
                                    threadId: a.id,
                                    children:
                                        f.length > 0 &&
                                        (0, r.jsx)("ul", {
                                            className: tM.yJ,
                                            children: f.map((e) =>
                                                (0, r.jsx)(
                                                    "li",
                                                    { children: (0, r.jsx)(g.A, { override: e }) },
                                                    e.branch,
                                                ),
                                            ),
                                        }),
                                }),
                            }),
                        null != x &&
                            (0, r.jsx)(S, {
                                threadId: a.id,
                                sectionKey: "info:parent",
                                label: "Parent conversation",
                                children: (0, r.jsx)("ul", {
                                    className: tM.yJ,
                                    children: (0, r.jsx)(e2, { link: x, now: d }),
                                }),
                            }),
                        c.map((e) =>
                            (0, r.jsxs)(
                                S,
                                {
                                    threadId: a.id,
                                    sectionKey: `info:${e.kind}`,
                                    label: e.label,
                                    children: [
                                        (0, r.jsx)(sR, { section: e, threadId: a.id, now: d, labels: o.labels }),
                                        (0, r.jsx)(sy, { links: e.removed, threadId: a.id, label: e.label }),
                                    ],
                                },
                                e.kind,
                            ),
                        ),
                        (0, r.jsx)(
                            eJ,
                            { mode: "thread", links: o.signalLinks, dismissedUrls: v, threadId: a.id, now: d },
                            `code:${a.id}`,
                        ),
                        (0, r.jsx)(es, { links: o.otherLinks, dismissedUrls: v, threadId: a.id, now: d }, a.id),
                        o.empty &&
                            (0, r.jsx)(i.E, {
                                variant: "body-sm/normal",
                                color: "text-muted",
                                children: "Links from Cap appear here as messages arrive or you open the conversation.",
                            }),
                    ],
                }),
            },
            a.id,
        )
    );
}
function sE(e) {
    let { channel: t } = e,
        s = (0, p.A)((e) => e.detailsTab);
    return (0, r.jsxs)("aside", {
        className: `${tM.nd} ${C.LU}`,
        "aria-label": "Details",
        children: [
            (0, r.jsx)("div", {
                className: tM.wx,
                children: (0, r.jsxs)("div", {
                    className: tM.U1,
                    children: [
                        (0, r.jsx)(c.D, { variant: "heading-sm/semibold", children: "Details" }),
                        (0, r.jsxs)("div", {
                            className: tM.$s,
                            children: [
                                "cap-details-history" === s && (0, r.jsx)(sk, {}),
                                (0, r.jsx)(tD.BV, { threadId: t.id }),
                                (0, r.jsx)(e0, { threadId: t.id }),
                            ],
                        }),
                    ],
                }),
            }),
            (0, r.jsxs)(u.V, {
                type: "top",
                selectedItem: s,
                onItemSelect: (e) => (0, f.K_)(t.id, e),
                "aria-label": "Details sections",
                className: tM.vR,
                children: [
                    (0, r.jsx)(u.V.Item, { id: "cap-details-info", children: "Info" }),
                    (0, r.jsx)(u.V.Item, { id: "cap-details-artifacts", children: "Artifacts" }),
                    (0, r.jsx)(u.V.Item, { id: "cap-details-history", children: "History" }),
                ],
            }),
            (0, r.jsx)(u.V.Panel, {
                id: s,
                className: tM.Qs,
                children:
                    "cap-details-info" === s
                        ? (0, r.jsx)(sS, { channel: t })
                        : "cap-details-history" === s
                          ? (0, r.jsx)(sv, { threadId: t.id })
                          : (0, r.jsx)(v.default, { channel: t }),
            }),
        ],
    });
}
