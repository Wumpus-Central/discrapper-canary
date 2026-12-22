(r.r(t), r.d(t, { default: () => en }));
var a = r(477900),
    n = r(582128),
    o = r(385703),
    i = r(217366),
    s = r(293466),
    l = r(269082),
    c = r(913834),
    u = r(655130),
    d = r(604681),
    p = r(951001),
    h = r(976860),
    g = r(799704),
    m = r(734057),
    f = r(283997),
    b = r(17154),
    y = r(663789),
    v = r(117157),
    w = r(371311),
    x = r(400298);
r(886707);
var k = r(652215);
function j(e) {
    let t = Object.keys((0, w.G)()),
        r = null,
        a = -1;
    for (let n of t) {
        let t = m.A.getChannel(n);
        if (null == t || !t.isThread() || t.isArchivedThread() || i.Ay.hasUnread(t.id)) continue;
        let s = u.A.getThreadSignals(t.id),
            c = o.A.getThreadDetails(t.id),
            d =
                1e3 *
                    !!(function (e, t, r) {
                        switch (e) {
                            case "pr":
                                return t > 0;
                            case "task":
                                return (
                                    r?.links.some((e) => {
                                        let { kind: t } = e;
                                        return "task" === t || "page" === t;
                                    }) ?? !1
                                );
                            case "artifacts":
                                return (r?.artifactGroups?.length ?? 0) > 0;
                            case "earlier":
                                return r?.links.some((e) => (0, l.H1)(e, r.links, r, Date.now())) ?? !1;
                            default:
                                return !1;
                        }
                    })(e, s.pullRequests.length, c) +
                2 * s.pullRequests.length +
                (c?.links.filter((e) => {
                    let { kind: t } = e;
                    return "task" === t;
                }).length ?? 0);
        d > a && ((r = t.id), (a = d));
    }
    return r;
}
let S = {
    entry: '[data-cap-tour-target="entry"]',
    pin: 'button[aria-label="Pin Cap"], button[aria-label="Unpin Cap"]',
    channels: '[data-cap-tour-target="channels"]',
    "status-legend": '[data-cap-project-id="uncategorized"]',
    project: '[data-cap-project-id]:not([data-cap-project-id="uncategorized"])',
    "composer-empty": '[data-cap-tour-target="composer-empty"]',
    "ask-cap": '[data-cap-tour-target="composer-empty"]',
    "message-context": '[data-cap-tour-target="message-context"]',
    "project-context": '[data-cap-tour-target="project-context"]',
    pr: '[data-cap-tour-target="pr"]',
    task: '[data-cap-tour-target="task"], [data-cap-tour-target="page"]',
    earlier: '[data-cap-tour-target="earlier"]',
    artifacts: '[data-cap-tour-target="artifacts"], [aria-label="Cap artifacts"]',
    archive: '[data-cap-tour-target="thread-header"]',
    "history-filters": '[data-cap-tour-target="history-filters"]',
    board: '[data-cap-tour-target="board"]',
};
function A(e) {
    let t = document.querySelector(S[e]);
    if (
        (("project" === e || "status-legend" === e) &&
            (t = t?.querySelector('[data-cap-section-header] [role="button"]') ?? t),
        "entry" === e && (t = t?.querySelector('[role="treeitem"], button, [role="button"], a') ?? t),
        ("pr" === e || "task" === e) && (t = t?.closest("[data-cap-tour-section]") ?? t),
        null != t &&
            ("composer-empty" !== e || null != t.querySelector('textarea, [role="textbox"], [contenteditable="true"]')))
    )
        return { element: t, fallback: !1 };
    let r =
        "channels" === e
            ? '[data-cap-settings-modal] [data-mana-component="layer-modal"]'
            : ["pr", "task", "earlier", "artifacts"].includes(e)
              ? 'aside[aria-label="Details"]'
              : ["composer-empty", "ask-cap", "message-context", "project-context"].includes(e)
                ? '[data-cap-tour-target="composer-empty"], [data-cap-tour-target="home"]'
                : '[data-cap-tour-container="sidebar"]';
    return {
        element:
            document.querySelector(r) ??
            document.querySelector('[data-cap-tour-container="sidebar"]') ??
            document.querySelector("main"),
        fallback: !0,
    };
}
function C() {
    Promise.allSettled([
        Promise.all([
            r.e(790853),
            r.e(763618),
            r.e(614132),
            r.e(265446),
            r.e(249169),
            r.e(906725),
            r.e(827689),
            r.e(338601),
            r.e(841157),
            r.e(431692),
            r.e(871364),
            r.e(168446),
            r.e(768260),
            r.e(689782),
            r.e(739599),
            r.e(538440),
        ]).then(r.bind(r, 796475)),
        Promise.all([r.e(763618), r.e(614132), r.e(265446), r.e(168446), r.e(689782)]).then(r.bind(r, 227029)),
        Promise.all([
            r.e(503376),
            r.e(494822),
            r.e(390213),
            r.e(883952),
            r.e(610943),
            r.e(501962),
            r.e(256769),
            r.e(186799),
            r.e(261770),
            r.e(944602),
            r.e(421778),
            r.e(600827),
            r.e(784170),
            r.e(273084),
            r.e(535874),
            r.e(431692),
            r.e(303425),
            r.e(521001),
            r.e(544901),
            r.e(37821),
            r.e(35316),
            r.e(120239),
            r.e(518264),
            r.e(697555),
            r.e(955410),
            r.e(560250),
            r.e(561896),
            r.e(663763),
            r.e(842463),
        ]).then(r.bind(r, 565113)),
    ]);
}
var E = r(503698),
    R = r.n(E),
    P = r(834730),
    q = r(408278),
    D = r(789645),
    T = r(123292),
    I = r(43990),
    M = r(534514),
    F = r(954040),
    N = r(315710),
    $ = r(989518),
    O = r(675607),
    L = r(916630),
    W = r(227909),
    B = r(6e5);
function Y(e) {
    return /^(auto|scroll|overlay|hidden|clip)$/.test(e);
}
function z(e) {
    let t = e.ownerDocument.defaultView ?? window,
        r = { top: 0, right: t.innerWidth, bottom: t.innerHeight, left: 0 };
    for (let a = e.parentElement; null != a; a = a.parentElement) {
        if (a === e.ownerDocument.body || a === e.ownerDocument.documentElement) continue;
        let n = t.getComputedStyle(a),
            o = Y("" !== n.overflowX ? n.overflowX : n.overflow),
            i = Y("" !== n.overflowY ? n.overflowY : n.overflow);
        if (!o && !i) continue;
        let s = a.getBoundingClientRect();
        if (o) {
            let e = s.left + a.clientLeft;
            ((r.left = Math.max(r.left, e)), (r.right = Math.min(r.right, e + a.clientWidth)));
        }
        if (i) {
            let e = s.top + a.clientTop;
            ((r.top = Math.max(r.top, e)), (r.bottom = Math.min(r.bottom, e + a.clientHeight)));
        }
    }
    let a = e.ownerDocument.querySelector("[data-app-panels]");
    if (a?.parentElement?.contains(e) && !a.contains(e)) {
        let t = a.getBoundingClientRect(),
            n = e.getBoundingClientRect();
        t.height > 0 && t.left < n.right && t.right > n.left && (r.bottom = Math.min(r.bottom, t.top));
    }
    return r;
}
function Q(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8;
    if (!e.isConnected) return !1;
    let r = e.getBoundingClientRect(),
        a = z(e);
    return (
        r.width > 0 &&
        r.height > 0 &&
        r.top >= a.top + t &&
        r.bottom <= a.bottom - t &&
        r.left >= a.left &&
        r.right <= a.right
    );
}
function U(e, t) {
    return e.isConnected && t?.aborted !== !0;
}
var X = r(780995);
function G(e) {
    let { target: t, popoverRef: r, position: o, updatePosition: i } = e,
        s = n.useRef(null),
        [l, c] = n.useState(!1),
        u = n.useRef(i);
    return (n.useLayoutEffect(() => {
        u.current = i;
    }, [i]),
    n.useEffect(() => {
        if (("top" !== o && "bottom" !== o && "left" !== o && "right" !== o) || null == r.current) return;
        let e = r.current,
            a = 0,
            n = !1;
        function i() {
            var r, a;
            if (n || null == s.current) return;
            Q(t, 0) || (t.scrollIntoView?.({ block: "center", inline: "nearest", behavior: "instant" }), u.current());
            let i =
                ((r = t.getBoundingClientRect()),
                (a = e.getBoundingClientRect()),
                "left" === o || "right" === o ? r.top + r.height / 2 - a.top : r.left + r.width / 2 - a.left);
            ("left" === o || "right" === o
                ? ((s.current.style.left = ""), (s.current.style.top = `${i}px`))
                : ((s.current.style.top = ""), (s.current.style.left = `${i}px`)),
                c(!0));
        }
        function l() {
            n ||
                (u.current(),
                cancelAnimationFrame(a),
                (a = requestAnimationFrame(() => {
                    a = requestAnimationFrame(i);
                })));
        }
        let d = new ResizeObserver(l);
        for (let e = t; null != e; e = e.parentElement) d.observe(e);
        (d.observe(e),
            document.addEventListener("scroll", l, !0),
            document.addEventListener("transitionend", l, !0),
            document.addEventListener("animationend", l, !0),
            window.addEventListener("resize", l),
            l());
        let p = setTimeout(l, 250);
        return () => {
            ((n = !0),
                d.disconnect(),
                cancelAnimationFrame(a),
                clearTimeout(p),
                document.removeEventListener("scroll", l, !0),
                document.removeEventListener("transitionend", l, !0),
                document.removeEventListener("animationend", l, !0),
                window.removeEventListener("resize", l));
        };
    }, [t, r, o]),
    "top" !== o && "bottom" !== o && "left" !== o && "right" !== o)
        ? null
        : (0, a.jsx)("div", {
              ref: s,
              className: X.OW,
              "data-side": o,
              "data-cap-tour-arrow": !0,
              hidden: !l,
              "aria-hidden": !0,
              children: (0, a.jsx)(B.S, {}),
          });
}
var V = r(952604);
let H = [
    {
        chapter: "Make it yours",
        target: "entry",
        get title() {
            return "Everything Cap, one place";
        },
        get body() {
            return "Your conversations live here. Red badges mean real mentions that need you. When client tabs are enabled, Cap tabs use the same cleaned names and current status icons as the sidebar.";
        },
    },
    {
        chapter: "Make it yours",
        target: "pin",
        get title() {
            return "Pin Cap";
        },
        get body() {
            return "Use this pin button to keep Cap in your server list.";
        },
    },
    {
        chapter: "Make it yours",
        target: "channels",
        get title() {
            return "Choose your Cap channels";
        },
        get body() {
            return "Open Settings, then Cap channels to add destinations. Import archived threads from the same menu.";
        },
    },
    {
        chapter: "What needs you",
        target: "status-legend",
        get title() {
            return "Status at a glance";
        },
        get body() {
            return "Look for Your turn when Cap needs a review or decision.";
        },
    },
    {
        chapter: "What needs you",
        target: "project",
        get title() {
            return "Group related conversations";
        },
        get body() {
            return "Projects share instructions and roll up mentions and work in progress, even when collapsed. Open Project settings from a project\u2019s menu to manage General, Channels and Automatic context in one settings window.";
        },
    },
    {
        chapter: "Start with context",
        target: "composer-empty",
        get title() {
            return "Start a chat from anywhere";
        },
        get body() {
            return "Start with your own request. Pick a channel and, optionally, a project.";
        },
    },
    {
        chapter: "Start with context",
        target: "ask-cap",
        get title() {
            return "Bring a message along";
        },
        get body() {
            return "Right-click a message and choose Ask Cap. Your prompt stays yours to write.";
        },
    },
    {
        chapter: "Start with context",
        target: "message-context",
        get title() {
            return "Context without the clutter";
        },
        get body() {
            return "When you use Ask Cap, the original message appears in the composer as context. You can jump back to it or remove it before sending.";
        },
    },
    {
        chapter: "Start with context",
        target: "project-context",
        get title() {
            return "Share project instructions";
        },
        get body() {
            return "Select a project to include its instructions and chosen context. In Project settings \u2192 Automatic context, items are grouped by thread and PR stack. Uncheck to exclude, or remove an item until you restore it. Closed, unmerged PRs are skipped. Preview exactly what will be sent before starting a conversation.";
        },
    },
    {
        chapter: "Follow the work",
        target: "pr",
        get title() {
            return "Follow PR stacks and builds";
        },
        get body() {
            return "Related PRs form named stack trees in Details. Expand a stack to follow its branches and PRs. Each PR keeps its branch and build override together; a branch-tracking override follows that branch.";
        },
    },
    {
        chapter: "Follow the work",
        target: "task",
        get title() {
            return "Follow tasks and Pages";
        },
        get body() {
            return "When tasks or Pages appear in a conversation, their cards keep the work close. Click a card to jump to its message, or use its menu to open or copy its link.";
        },
    },
    {
        chapter: "Follow the work",
        target: "earlier",
        get title() {
            return "Keep earlier work nearby";
        },
        get body() {
            return "When older discoveries are grouped under Earlier, you can expand them without losing track of current work.";
        },
    },
    {
        chapter: "Follow the work",
        target: "artifacts",
        get title() {
            return "Find the outputs";
        },
        get body() {
            return "When Cap shares screenshots, previews or files, you can find them together in Artifacts.";
        },
    },
    {
        chapter: "Organize",
        target: "archive",
        get title() {
            return "Put finished work away";
        },
        get body() {
            return "Archive asks Cap to close a conversation. It stays available under archived conversations.";
        },
    },
    {
        chapter: "Organize",
        target: "history-filters",
        get title() {
            return "Find it again";
        },
        get body() {
            return "History brings your conversations together. Combine search and filters to narrow the list.";
        },
    },
    {
        chapter: "Organize",
        target: "board",
        get title() {
            return "See work move forward";
        },
        get body() {
            let e = "The board groups conversations by status. You are ready to try Cap with your own work.",
                t = (0, V.l3)()?.support;
            return null == t ? e : `${e} Get help in the header opens a DM with ${t.label} if something goes wrong.`;
        },
    },
];
var _ = r(489387);
let K = [
        [L.x.WORKING, "Working"],
        [L.x.NEEDS_REVIEW, "Your turn"],
        [L.x.WAITING_ON_CI, "Waiting on CI"],
        [L.x.DRAFT_PR, "Draft"],
        [L.x.MERGED, "Merged"],
        [L.x.ERROR, "Error"],
        [L.x.PAUSED, "Paused"],
    ],
    J = [
        ...new Set(
            H.map((e) => {
                let { chapter: t } = e;
                return t;
            }),
        ),
    ];
function Z(e) {
    let { target: t, title: r, pinned: n = !1 } = e,
        o = (function (e, t) {
            switch (e) {
                case "pin":
                    return { instruction: "Right-click the Cap icon", action: t ? "Unpin Cap" : "Pin Cap" };
                case "ask-cap":
                    return { instruction: "Right-click a message", action: "Ask Cap" };
                case "archive":
                    return { instruction: "Right-click a conversation", action: "Archive" };
                default:
                    return;
            }
        })(t, n);
    return (0, a.jsxs)("div", {
        className: X.bm,
        role: "img",
        "aria-label": `Illustration: ${r}`,
        children: [
            (0, a.jsx)(P.E, { variant: "body-xs/semibold", color: "text-muted", children: "Illustration" }),
            null != o
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(P.E, { variant: "body-sm/normal", color: "text-muted", children: o.instruction }),
                          (0, a.jsx)("div", {
                              className: X.di,
                              children: (0, a.jsx)(P.E, {
                                  variant: "body-sm/semibold",
                                  color: "archive" === t ? "text-feedback-critical" : "text-default",
                                  children: o.action,
                              }),
                          }),
                      ],
                  })
                : (0, a.jsxs)(a.Fragment, {
                      children: [
                          "pr" === t ? (0, a.jsx)(O.A, { state: "open" }) : (0, a.jsx)($.A, { "aria-hidden": !0 }),
                          (0, a.jsx)(P.E, {
                              variant: "body-sm/normal",
                              color: "text-muted",
                              children: (function (e) {
                                  switch (e) {
                                      case "entry":
                                          return "Conversations, projects and activity in one place";
                                      case "pin":
                                          return "Pin Cap in the servers sidebar";
                                      case "channels":
                                          return "Cap channels and archived thread import";
                                      case "status-legend":
                                          return "The same status icons appear throughout Cap";
                                      case "project":
                                          return "Projects connect shared instructions and conversations";
                                      case "composer-empty":
                                          return "Your request, with a channel and optional project";
                                      case "message-context":
                                          return "The original message stays separate from your request";
                                      case "project-context":
                                          return "Manual instructions and automatic project context";
                                      case "pr":
                                          return "Pull request, branch and build override";
                                      case "task":
                                          return "Task or Page, with a jump to the original message";
                                      case "earlier":
                                          return "Current discoveries and Earlier work";
                                      case "artifacts":
                                          return "Screenshots, previews and files from messages";
                                      case "history-filters":
                                          return "Search and filters across your conversations";
                                      case "board":
                                          return "Conversations grouped by status";
                                      default:
                                          return;
                                  }
                              })(t),
                          }),
                      ],
                  }),
        ],
    });
}
function ee(e) {
    let { index: t, step: r, onExit: n } = e;
    return (0, a.jsxs)("div", {
        className: X.wx,
        children: [
            (0, a.jsx)(P.E, {
                variant: "body-xs/semibold",
                color: "text-muted",
                lineClamp: 1,
                className: X.AI,
                children: `Chapter ${J.indexOf(r.chapter) + 1} \u00B7 ${(function (e) {
                    switch (e) {
                        case "Make it yours":
                            return "Make it yours";
                        case "What needs you":
                            return "What needs you";
                        case "Start with context":
                            return "Start with context";
                        case "Follow the work":
                            return "Follow the work";
                        case "Organize":
                            return "Organize";
                        default:
                            return e;
                    }
                })(r.chapter)}`,
            }),
            (0, a.jsx)(P.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                className: X.qB,
                role: "img",
                "aria-label": `Step ${t + 1} of ${H.length}`,
                children: `${t + 1}/${H.length}`,
            }),
            (0, a.jsx)("div", {
                className: X.VN,
                children: (0, a.jsx)(q.K, {
                    icon: D.XSmallIcon,
                    size: "sm",
                    variant: "icon-only",
                    "aria-label": "End tour",
                    onClick: () => n(!1),
                }),
            }),
        ],
    });
}
function et(e) {
    let { index: t, last: r, back: n, next: o, onExit: i, nextButtonRef: s } = e;
    return (0, a.jsxs)("div", {
        className: X.o1,
        children: [
            (0, a.jsx)("div", {
                className: X.yY,
                children: (0, a.jsx)(T.Q, {
                    text: "Skip tour",
                    textVariant: "body-xs/normal",
                    size: "sm",
                    variant: "secondary",
                    onClick: () => i(!1),
                }),
            }),
            (0, a.jsxs)("div", {
                className: X.YO,
                children: [
                    (0, a.jsx)(I.$, { text: "Back", size: "sm", variant: "secondary", disabled: 0 === t, onClick: n }),
                    (0, a.jsx)(I.$, {
                        text: r ? "Done" : "Next",
                        size: "sm",
                        variant: "primary",
                        buttonRef: s,
                        onClick: o,
                    }),
                ],
            }),
        ],
    });
}
function er(e) {
    let { index: t, step: r, pinned: n, illustration: o, last: i, back: s, next: l, onExit: c, nextButtonRef: u } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(ee, { index: t, step: r, onExit: c }),
            (0, a.jsx)(M.D, {
                id: "cap-tour-title",
                variant: "heading-md/semibold",
                children: "pin" === r.target && n ? "Cap is pinned" : r.title,
            }),
            (0, a.jsx)(P.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children:
                    "pin" === r.target && n
                        ? "Cap is pinned to your server list. Use this button to unpin it."
                        : r.body,
            }),
            "status-legend" === r.target &&
                (0, a.jsx)("div", {
                    className: X.XD,
                    "aria-label": "Status legend",
                    children: K.map((e) => {
                        let [t, r] = e;
                        return (0, a.jsxs)(
                            "div",
                            {
                                className: X.fI,
                                children: [
                                    (0, a.jsx)(W.am, { status: t }),
                                    (0, a.jsx)(P.E, { variant: "body-sm/normal", children: r }),
                                ],
                            },
                            t,
                        );
                    }),
                }),
            o &&
                (0, a.jsx)(Z, {
                    target: r.target,
                    title: "pin" === r.target && n ? "Cap is pinned" : r.title,
                    pinned: n,
                }),
            (0, a.jsx)(et, { index: t, last: i, back: s, next: l, onExit: c, nextButtonRef: u }),
        ],
    });
}
function ea(e) {
    var t;
    let {
            anchor: r,
            index: o,
            step: i,
            pinned: s,
            illustration: l,
            last: c,
            back: u,
            next: d,
            onExit: p,
            nextButtonRef: h,
            targetRef: g,
            popoverRef: m,
        } = e,
        f = n.useCallback(
            (e) => {
                m.current = e;
            },
            [m],
        );
    return (0, a.jsx)(
        F.Y,
        {
            targetElementRef: g,
            shouldShow: !0,
            position: o < 5 ? "right" : "top",
            align: "center",
            autoInvert: !0,
            nudgeAlignIntoViewport: !0,
            ignoreModalClicks: !0,
            onRequestClose: () => void 0,
            renderPopout: (e) => {
                let { position: t, updatePosition: n } = e;
                return (0, a.jsx)(N.Ok, {
                    containerRef: m,
                    disableReturn: !0,
                    children: (0, a.jsxs)("div", {
                        ref: f,
                        className: R()(_.popover, X.oO),
                        role: "dialog",
                        "aria-modal": "true",
                        "aria-labelledby": "cap-tour-title",
                        "data-cap-tour-popover": !0,
                        "data-cap-tour-fallback": r.fallback,
                        "data-cap-tour-step": o + 1,
                        children: [
                            !r.fallback &&
                                !r.pending &&
                                (0, a.jsx)(G, { target: r.element, popoverRef: m, position: t, updatePosition: n }),
                            (0, a.jsx)("div", {
                                className: X.Qs,
                                children: (0, a.jsx)(er, {
                                    index: o,
                                    step: i,
                                    pinned: s,
                                    illustration: l,
                                    last: c,
                                    back: u,
                                    next: d,
                                    onExit: p,
                                    nextButtonRef: h,
                                }),
                            }),
                        ],
                    }),
                });
            },
            children: () => null,
        },
        `${o}:${(t = r).pending ? "pending" : t.fallback ? "fallback" : "target"}`,
    );
}
function en(e) {
    let { onExit: t } = e,
        [r, m] = n.useState(0),
        w = n.useRef(null),
        S = n.useRef(null),
        [E] = n.useState(() => o.A.isPinned()),
        R = n.useRef(null),
        [P] = n.useState(j),
        [q] = n.useState(() => {
            let e, t, r, a, n;
            return (
                (e = `${window.location.pathname}${window.location.search}${window.location.hash}`),
                (t = { ...v.Ay.getState() }),
                (r = y.A.getState().query),
                (a = f.A.getState()),
                (n = g.Ay.getSection(P) === k.YvQ.MEMBERS),
                () => {
                    if (!window.location.pathname.startsWith("/channels/@cap")) return;
                    y.A.getState().query !== r && y.A.getState().setQuery(r);
                    let o = v.Ay.getState();
                    ((o.panel !== t.panel || o.open !== t.open) && v.Ay.setPanel(t.panel, t.open),
                        (g.Ay.getSection(P) === k.YvQ.MEMBERS) !== n && d.A.toggleMembersSection());
                    let i = f.A.getState();
                    ((i.panel !== a.panel ||
                        i.detailsTab !== a.detailsTab ||
                        i.detailsFocus?.channelId !== a.detailsFocus?.channelId ||
                        i.detailsFocus?.requestId !== a.detailsFocus?.requestId) &&
                        f.A.setState(a),
                        `${window.location.pathname}${window.location.search}${window.location.hash}` !== e &&
                            (0, h.pX)(e));
                }
            );
        }),
        D = H[r],
        T = r === H.length - 1,
        I = n.useCallback(() => {
            T ? t(!0) : m((e) => e + 1);
        }, [T, t]);
    (n.useEffect(() => q, [q]), n.useEffect(C, []));
    let M = (function (e, t, r) {
        let [a, d] = n.useState(null),
            m = H[e];
        return (
            n.useEffect(() => {
                var a;
                let n, w, S;
                return (
                    (a = (e) => {
                        ((r.current = e.element), d(e));
                    }),
                    (n = j(m.target) ?? t),
                    ((S = {
                        controller: (w = new AbortController()),
                        index: e,
                        step: m,
                        threadId: n,
                        possible: (function (e, t) {
                            if (
                                ["pr", "task", "earlier", "artifacts", "archive"].includes(e) &&
                                (null == t || i.Ay.hasUnread(t))
                            )
                                return !1;
                            if (!A(e).fallback) return !0;
                            switch (e) {
                                case "project":
                                    return o.A.getProjects().some((e) => null == e.archivedAt);
                                case "composer-empty":
                                    return o.A.getChannels().length > 0;
                                case "message-context":
                                    return null != c.A.getState().messageContext;
                                case "project-context":
                                    return null != c.A.getState().projectId;
                                case "pr":
                                    return null != t && u.A.getThreadSignals(t).pullRequests.length > 0;
                                case "task":
                                    return (
                                        null != t &&
                                        (o.A.getThreadDetails(t)?.links.some((e) => {
                                            let { kind: t } = e;
                                            return "task" === t || "page" === t;
                                        }) ??
                                            !1)
                                    );
                                case "earlier": {
                                    if (null == t) return !1;
                                    let e = o.A.getThreadDetails(t);
                                    return (
                                        e?.links.some(
                                            (t) =>
                                                e.dismissedUrls?.[t.url] == null &&
                                                (0, l.H1)(t, e.links, e, Date.now()),
                                        ) ?? !1
                                    );
                                }
                                case "artifacts":
                                    return null != t && s.A.getArtifactGroups(t).length > 0;
                                default:
                                    return !0;
                            }
                        })(m.target, n),
                        illustrated: "ask-cap" === m.target || "archive" === m.target,
                        deadline: performance.now() + 400,
                        timer: void 0,
                        highlighted: null,
                        cleanup: () => {},
                        show(t, r) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                            w.signal.aborted || a({ index: e, element: t, fallback: r, pending: n });
                        },
                    }).timer = setTimeout(
                        () =>
                            (async function (e) {
                                let { step: t, controller: r, possible: a, illustrated: n } = e,
                                    s = A(t.target),
                                    l =
                                        document.querySelector('[data-cap-tour-container="sidebar"]') ??
                                        document.querySelector("main") ??
                                        s.element;
                                if (null != l) {
                                    let t = n && !s.fallback && null != s.element && Q(s.element, 0) ? s.element : null;
                                    e.show(t ?? l, !a, a && null == t);
                                }
                                (await (async function (e) {
                                    for (; !e.aborted && null != document.querySelector("[data-cap-settings-modal]");)
                                        await new Promise((e) => requestAnimationFrame(() => e()));
                                })(r.signal),
                                    r.signal.aborted ||
                                        ((e.cleanup = (function (e, t) {
                                            if ("channels" === e) return ((0, x.Ay)("channels"), x.OU);
                                            if ("project" === e) {
                                                y.A.getState().setQuery("");
                                                let e = o.A.getProjects().find((e) => {
                                                    let { archivedAt: t } = e;
                                                    return null == t;
                                                });
                                                null != e && p.A.channelListScrollTo("@cap", e.id);
                                            }
                                            if (
                                                [
                                                    "composer-empty",
                                                    "ask-cap",
                                                    "message-context",
                                                    "project-context",
                                                ].includes(e)
                                            )
                                                (0, h.pX)((0, b.JQ)("home"));
                                            else if ("history-filters" === e) (0, h.pX)((0, b.JQ)("history"));
                                            else if ("board" === e) (0, h.pX)((0, b.JQ)("board"));
                                            else if (
                                                ["pr", "task", "earlier", "artifacts", "archive"].includes(e) &&
                                                null != t
                                            ) {
                                                if (i.Ay.hasUnread(t))
                                                    return ((0, h.pX)((0, b.JQ)("home")), () => void 0);
                                                ((0, h.pX)(k.BVt.CHANNEL("@cap", t)),
                                                    ("details" !== v.Ay.getState().panel ||
                                                        g.Ay.getSection(t) !== k.YvQ.MEMBERS) &&
                                                        (0, v.dv)(t, "details"),
                                                    f.A.setState({
                                                        detailsTab:
                                                            "artifacts" === e
                                                                ? "cap-details-artifacts"
                                                                : "cap-details-info",
                                                    }));
                                            }
                                            return () => void 0;
                                        })(t.target, e.threadId)),
                                        (e.deadline = performance.now() + 400),
                                        (async function e(t) {
                                            let { controller: r, step: a, possible: n, illustrated: o } = t;
                                            if (r.signal.aborted) return;
                                            let i = A(a.target);
                                            if (!n) {
                                                null != i.element && t.show(i.element, !0);
                                                return;
                                            }
                                            if (!i.fallback && null != i.element) {
                                                let e = await (async function (e) {
                                                    let t,
                                                        { signal: r, padding: a = 8 } =
                                                            arguments.length > 1 && void 0 !== arguments[1]
                                                                ? arguments[1]
                                                                : {};
                                                    if (!U(e, r)) return !1;
                                                    e.scrollIntoView?.({
                                                        block: "center",
                                                        inline: "nearest",
                                                        behavior: "instant",
                                                    });
                                                    let n = performance.now() + 300,
                                                        o = 0;
                                                    for (
                                                        ;
                                                        performance.now() < n &&
                                                        (await new Promise((e) => requestAnimationFrame(() => e())),
                                                        U(e, r));
                                                    ) {
                                                        let r = e.getBoundingClientRect(),
                                                            n = z(e),
                                                            i = [r.top, r.left, r.width, r.height, ...Object.values(n)]
                                                                .map((e) => Math.round(2 * e))
                                                                .join(":");
                                                        if (((o = i === t ? o + 1 : 0), (t = i), o >= 2))
                                                            return Q(e, a);
                                                    }
                                                    return !1;
                                                })(i.element, { signal: r.signal, padding: 0 });
                                                if (t.controller.signal.aborted) return;
                                                if (e) {
                                                    ((t.highlighted = i.element),
                                                        i.element.classList.add(X.Zt),
                                                        t.show(i.element, !1));
                                                    return;
                                                }
                                            }
                                            performance.now() < t.deadline && !o
                                                ? (t.timer = setTimeout(() => e(t), 16))
                                                : null != i.element && t.show(i.element, !0);
                                        })(e)));
                            })(S),
                        0,
                    )),
                    () => {
                        (w.abort(), clearTimeout(S.timer), S.highlighted?.classList.remove(X.Zt), S.cleanup());
                    }
                );
            }, [e, m, t, r]),
            a
        );
    })(r, P, w);
    return (n.useEffect(() => {
        let e;
        if (null == M) return;
        let t = Date.now() + 1500;
        return (
            (e = setTimeout(function r() {
                let a = R.current;
                if (null != a) {
                    a.hasAttribute("data-cap-tour-popover") || a.setAttribute("data-cap-tour-popover", "");
                    let e = S.current;
                    if (null != e && null == e.closest("[inert]") && (e.focus(), document.activeElement === e)) return;
                }
                Date.now() < t && (e = setTimeout(r, 50));
            }, 0)),
            () => clearTimeout(e)
        );
    }, [M, R, S]),
    n.useEffect(() => {
        function e(e) {
            if ("Escape" === e.key) (e.preventDefault(), e.stopPropagation(), t(!1));
            else if ("ArrowRight" === e.key) (e.preventDefault(), I());
            else if ("ArrowLeft" === e.key) (e.preventDefault(), m((e) => Math.max(0, e - 1)));
            else if ("Tab" === e.key) {
                let t = R.current?.querySelectorAll("button:not([disabled])");
                if (null == t || 0 === t.length) return;
                let r = t[0],
                    a = t[t.length - 1];
                e.shiftKey && document.activeElement === r
                    ? (e.preventDefault(), a.focus())
                    : e.shiftKey || document.activeElement !== a || (e.preventDefault(), r.focus());
            }
        }
        return (document.addEventListener("keydown", e, !0), () => document.removeEventListener("keydown", e, !0));
    }, [I, t, m, R]),
    null == M || M.index !== r)
        ? null
        : (0, a.jsx)(ea, {
              anchor: M,
              index: r,
              step: D,
              pinned: E,
              illustration: M.fallback || "ask-cap" === D.target || "archive" === D.target,
              last: T,
              back: () => m((e) => Math.max(0, e - 1)),
              next: I,
              onExit: t,
              nextButtonRef: S,
              targetRef: w,
              popoverRef: R,
          });
}
