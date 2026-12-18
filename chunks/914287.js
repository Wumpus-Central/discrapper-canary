a.d(t, { A: () => R });
var n = a(477900),
    r = a(582128),
    s = a(38021),
    l = a(866665),
    i = a(834730),
    c = a(640302),
    o = a(881770),
    d = a(269082);
(a(321073), a(134528), a(947204));
var u = a(621466),
    h = a(56344),
    m = a(710253),
    p = a(675607),
    x = a(98012);
function g(e) {
    let { member: t, threadId: a } = e,
        r = {
            ...t.link,
            pullRequest: {
                ...t.link.pullRequest,
                cardChannelId: t.link.pullRequest?.cardChannelId ?? t.threadId ?? t.link.channelId,
            },
        };
    return (0, n.jsx)(m.A, {
        link: r,
        threadId: a,
        stackMember: !0,
        children: (0, n.jsx)(h.A, {
            pullRequest: t.link.pullRequest,
            muted: "merged" === (0, p._)(t.link.pullRequest),
        }),
    });
}
function k(e) {
    let { member: t, threadId: a, children: r, body: s, customBody: l = !1 } = e;
    if (l && null == s) return r;
    let i = null != t.threadId && t.threadId !== a;
    return (0, n.jsxs)("div", {
        className: x.Dc,
        "data-stack-member": !0,
        "data-cross-thread": i || void 0,
        children: [
            (0, n.jsx)("span", {
                className: x.e8,
                "data-stack-elbow": "main",
                "aria-hidden": !0,
                children: (0, n.jsx)(c.bl, { isLast: !0 }),
            }),
            l ? s : (s ?? (0, n.jsx)(g, { member: t, threadId: a })),
            r,
        ],
    });
}
function b(e, t) {
    return t.map((a, n) => {
        let r = a.box.top + a.box.height / 2;
        return {
            parentId: e,
            childId: a.id,
            join: r,
            offset: r - a.rowTop,
            kind: n === t.length - 1 ? "last" : "branch",
        };
    });
}
function f(e) {
    let { branches: t, threadId: a, renderStack: s, renderMember: l } = e,
        i = r.useRef(null);
    return (
        r.useLayoutEffect(() => {
            let e = i.current;
            if (null == e) return;
            let t = () => {
                let t = e.getBoundingClientRect(),
                    a = [];
                for (let t of Array.from(e.children)) {
                    if (!(0, u.vq)(t, HTMLElement)) continue;
                    let e = t.querySelector("[data-stack-header], [data-stack-join], [data-cap-pr-join]");
                    if (null == e) continue;
                    let n = e.getBoundingClientRect();
                    a.push({
                        row: t,
                        box: n,
                        rowTop: t.getBoundingClientRect().top,
                        id: t.querySelector("[data-cap-pr-join]")?.dataset.capPrJoin ?? e.textContent ?? "",
                    });
                }
                let n = b(e.parentElement?.querySelector("[data-cap-pr-join]")?.dataset.capPrJoin ?? "", a),
                    r = n.at(-1);
                for (let [s, l] of (null != r &&
                    e.style.setProperty("--custom-branch-rail-bottom", `${Math.max(0, t.bottom - r.join + 4)}px`),
                n.entries())) {
                    let e = a[s].row;
                    (e.style.setProperty("--custom-branch-join", `${l.offset}px`),
                        (e.dataset.stackJunction = l.kind),
                        (e.dataset.stackConnectsFrom = l.parentId),
                        (e.dataset.stackConnectsTo = l.childId));
                }
            };
            t();
            let a = new ResizeObserver(t);
            for (let t of (a.observe(e), e.children)) t.hasAttribute("data-stack-branch") && a.observe(t);
            return () => a.disconnect();
        }, [t]),
        (0, n.jsxs)("div", {
            ref: i,
            className: x.J0,
            "data-stack-branches": "fork",
            children: [
                t.length > 0 &&
                    (0, n.jsx)("div", {
                        className: x.rh,
                        "data-stack-rail": "branch",
                        "aria-hidden": !0,
                        children: (0, n.jsx)(c.qG, {}),
                    }),
                t.map((e) =>
                    (0, n.jsxs)(
                        "div",
                        {
                            className: x.tk,
                            "data-stack-branch": !0,
                            children: [
                                (0, n.jsx)("span", {
                                    className: x.Qd,
                                    "data-stack-elbow": "branch",
                                    "aria-hidden": !0,
                                    children: (0, n.jsx)(c.bl, { isLast: !0 }),
                                }),
                                (function (e) {
                                    if (null != e.stack) return s(e.stack);
                                    let t = (0, n.jsx)(g, { member: e.member, threadId: a });
                                    return null != l ? l(e.member, t) : t;
                                })(e),
                            ],
                        },
                        null != e.stack ? e.stack.id : e.member.link.url,
                    ),
                ),
            ],
        })
    );
}
var j = a(46992);
function v(e) {
    let t = parseFloat(e);
    return Number.isFinite(t) ? t : 0;
}
function y(e) {
    let t = e.getBoundingClientRect(),
        a = [...e.querySelectorAll("[data-stack-member]")]
            .filter((t) => t.closest("[data-cap-pr-stack]") === e)
            .flatMap((e) => {
                let t = e.querySelector("[data-stack-join], [data-cap-pr-join]");
                return null == t
                    ? []
                    : [{ row: e, target: t, box: t.getBoundingClientRect(), rowTop: e.getBoundingClientRect().top }];
            }),
        n = e.querySelector("[data-stack-glyph]")?.getBoundingClientRect();
    if (null == n) return;
    let r = getComputedStyle(e),
        s = (function (e) {
            let {
                    parentId: t,
                    container: a,
                    glyph: n,
                    children: r,
                    direction: s,
                    borderBlockStart: l,
                    borderInlineStart: i,
                    parentGap: c,
                } = e,
                o = b(t, r),
                d = n.bottom - a.top - l + c,
                u = n.left - a.left;
            "rtl" === s && (u = a.right - n.right);
            let h = u + n.width / 2 - i,
                m = o.at(-1),
                p = Math.max(0, (m?.join ?? a.top) - a.top - l - d - 4);
            return {
                parentId: t,
                center: h,
                start: d,
                length: p,
                junctions: o,
                segmentCount: o.length + Number(p > 0),
            };
        })({
            parentId: e.dataset.capPrStack ?? "",
            container: t,
            glyph: n,
            children: a.map((e) => {
                let { target: t, box: a, rowTop: n } = e;
                return {
                    id:
                        t.closest("[data-stack-member]")?.querySelector("[data-cap-pr-join]")?.dataset.capPrJoin ??
                        t.textContent ??
                        "",
                    box: a,
                    rowTop: n,
                };
            }),
            direction: "rtl" === r.direction ? "rtl" : "ltr",
            borderBlockStart: e.clientTop,
            borderInlineStart: v(r.borderInlineStartWidth),
            parentGap: v(r.getPropertyValue("--custom-stack-parent-gap")),
        });
    return {
        element: e,
        joins: s.junctions.map((e, t) => ({
            row: a[t].row,
            join: e.join,
            offset: e.offset,
            last: "last" === e.kind,
            childId: e.childId,
            parentId: e.parentId,
        })),
        center: s.center,
        start: s.start,
        length: s.length,
        segmentCount: s.segmentCount,
    };
}
function C(e, t, a) {
    let n = `${a}px`;
    e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n);
}
let I = new (class {
    platform;
    registrations = new Map();
    targets = new WeakMap();
    pending = new Set();
    observer;
    scheduled = !1;
    constructor(
        e = {
            schedule: (e) => queueMicrotask(e),
            createObserver: (e) => new ResizeObserver((t) => e(t.map((e) => e.target))),
        },
    ) {
        this.platform = e;
    }
    register(e) {
        let t = this.registrations.get(e);
        (null != t && this.release(t),
            null == this.observer && (this.observer = this.platform.createObserver((e) => this.resize(e))));
        let a = {
            element: e,
            targets: new Set([
                e,
                ...e.querySelectorAll(
                    "[data-cap-details-card], [data-stack-join], [data-cap-pr-join], [data-stack-glyph]",
                ),
            ]),
        };
        for (let t of (this.registrations.set(e, a), a.targets)) {
            let a = this.targets.get(t);
            (null == a && ((a = new Set()), this.targets.set(t, a), this.observer.observe(t)), a.add(e));
        }
        return (
            this.pending.add(e),
            this.scheduled ||
                ((this.scheduled = !0),
                this.platform.schedule(() => {
                    ((this.scheduled = !1), this.flush());
                })),
            () => this.release(a)
        );
    }
    resize(e) {
        for (let t of e) for (let e of this.targets.get(t) ?? []) this.pending.add(e);
        this.flush();
    }
    flush() {
        let e = [...this.pending].filter((e) => e.isConnected && this.registrations.has(e));
        for (let t of (this.pending.clear(), e.map(y)))
            null != t &&
                t.element.isConnected &&
                this.registrations.has(t.element) &&
                (function (e) {
                    let { element: t, joins: a, center: n, start: r, length: s, segmentCount: l } = e;
                    for (let e of a)
                        null != e &&
                            (C(e.row, "--custom-stack-join", e.offset),
                            (e.row.dataset.stackJunction = e.last ? "last" : "branch"),
                            (e.row.dataset.stackConnectsFrom = e.parentId),
                            (e.row.dataset.stackConnectsTo = e.childId),
                            e.row.hasAttribute("data-last") !== e.last && e.row.toggleAttribute("data-last", e.last));
                    ((t.dataset.stackRailSegments = String(l)),
                        C(t, "--custom-stack-icon-center", n),
                        C(t, "--custom-stack-rail-start", r),
                        C(t, "--custom-stack-rail-length", s));
                })(t);
    }
    release(e) {
        let { element: t, targets: a } = e;
        if (this.registrations.get(t) === e) {
            for (let e of (this.registrations.delete(t), this.pending.delete(t), a)) {
                let a = this.targets.get(e);
                (a?.delete(t), a?.size === 0 && (this.observer?.unobserve(e), this.targets.delete(e)));
            }
            0 === this.registrations.size && (this.observer?.disconnect(), (this.observer = void 0));
        }
    }
})();
var A = a(73082);
function R(e) {
    let { stack: t, selectionControls: a } = e;
    return null != a
        ? (0, n.jsx)(S, { ...e, expanded: a.isExpanded(t), toggle: () => a.toggle(t) })
        : (0, n.jsx)(N, { ...e });
}
function N(e) {
    let { stack: t, threadId: a } = e,
        [r, s] = (0, o.Yk)(a, `pr-stack:${t.id}`, "merged" !== t.bucket);
    return (0, n.jsx)(S, { ...e, expanded: r, toggle: () => s(!r) });
}
function S(e) {
    let { stack: t, threadId: a, selectionControls: o, expanded: u, toggle: h } = e,
        m = r.useRef(null),
        { density: p } = (0, s.wR)(),
        b = (0, A.A)(t),
        { placement: v } = b,
        y = r.useId(),
        C = t.chain ?? t.members;
    return (
        r.useLayoutEffect(() => {
            let e = m.current;
            if (null != e && u) return I.register(e);
        }, [u, t, p]),
        (0, n.jsxs)("div", {
            ref: m,
            className: x.t$,
            "data-selection": null != o || void 0,
            "data-cap-pr-stack": t.id,
            "data-expanded": u,
            "data-density": p,
            "data-placement": v,
            children: [
                null == o
                    ? (0, n.jsx)(j.A, { stack: t, presentation: b, expanded: u, controls: y, toggle: h })
                    : o.renderHeader(t, { expanded: u, controls: y, toggle: h, name: b.name }),
                u &&
                    (0, n.jsxs)(n.Fragment, {
                        children: [
                            (0, n.jsx)("div", {
                                className: x.H$,
                                "data-stack-rail": "main",
                                "aria-hidden": !0,
                                children: (0, n.jsx)(c.qG, {}),
                            }),
                            (0, n.jsxs)("div", {
                                id: y,
                                className: x.cy,
                                children: [
                                    t.unknownParent &&
                                        (0, n.jsxs)("div", {
                                            className: x.L5,
                                            "data-stack-member": !0,
                                            children: [
                                                (0, n.jsx)("span", {
                                                    className: x.e8,
                                                    "data-stack-elbow": "main",
                                                    "aria-hidden": !0,
                                                    children: (0, n.jsx)(c.bl, { isLast: !0 }),
                                                }),
                                                (0, n.jsx)(l.m, {
                                                    text: `Base branch: ${t.unknownBaseBranch ?? ""}`,
                                                    children: (0, n.jsx)(i.E, {
                                                        tag: "span",
                                                        variant: "body-xs/normal",
                                                        color: "text-muted",
                                                        "data-stack-join": !0,
                                                        children: "Stacked on a PR Cap hasn\u2019t seen",
                                                    }),
                                                }),
                                            ],
                                        }),
                                    C.map((e) =>
                                        (0, n.jsx)(
                                            k,
                                            {
                                                member: e,
                                                threadId: a,
                                                customBody: null != o,
                                                body: o?.renderMember(e, (0, n.jsx)(g, { member: e, threadId: a })),
                                                children:
                                                    (t.branches?.[(0, d.So)(e.link)]?.length ?? 0) > 0 &&
                                                    (0, n.jsx)(f, {
                                                        branches: t.branches?.[(0, d.So)(e.link)] ?? [],
                                                        threadId: a,
                                                        renderStack: (e) =>
                                                            (0, n.jsx)(R, {
                                                                stack: e,
                                                                threadId: a,
                                                                selectionControls: o,
                                                            }),
                                                        renderMember: o?.renderMember,
                                                    }),
                                            },
                                            e.link.url,
                                        ),
                                    ),
                                ],
                            }),
                        ],
                    }),
            ],
        })
    );
}
