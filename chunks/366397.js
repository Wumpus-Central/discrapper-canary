let s;
n.d(t, { default: () => eS });
var a = n(477900),
    l = n(582128),
    o = n(435558),
    i = n(855986),
    c = n(231723),
    r = n(861092),
    d = n(385703),
    u = n(485389),
    h = n(346029),
    p = n(427037),
    x = n(155536);
class g {
    groups = new Map();
    enabled = !0;
    get(e, t, n) {
        t !== this.enabled && (this.groups.clear(), (this.enabled = t));
        let s = this.groups.get(e);
        return (null == s && ((s = n()), this.groups.set(e, s)), s);
    }
    invalidate(e) {
        let t = new Set(e.map((e) => e.key));
        for (let n of this.groups.keys())
            (e.some((e) => "thread" === e.kind && e.threadId === n.thread.id) || n.items.some((e) => t.has(e.key))) &&
                this.groups.delete(n);
    }
    clear() {
        this.groups.clear();
    }
}
class m {
    source = x.do;
    enabled = !0;
    choices;
    snapshot;
    selectionCache = new g();
    listeners = new Set();
    constructor(e = {}, t = x.do, n = !0) {
        ((this.source = t),
            (this.enabled = n),
            (this.choices = e),
            (this.snapshot = (0, x.bm)(t, e, n, this.selectionCache)));
    }
    getSnapshot = () => this.snapshot;
    subscribe = (e) => (
        this.listeners.add(e),
        () => {
            this.listeners.delete(e);
        }
    );
    setSource(e) {
        e !== this.source && ((this.source = e), this.selectionCache.clear(), this.prepare());
    }
    change(e, t) {
        (this.selectionCache.invalidate(e), (this.choices = (0, x.tR)(this.choices, e, t)), this.prepare());
    }
    setEnabled(e) {
        e !== this.enabled && ((this.enabled = e), this.prepare());
    }
    reset(e) {
        (this.selectionCache.clear(), (this.choices = e), this.prepare());
    }
    prepare() {
        for (let e of ((this.snapshot = (0, x.bm)(this.source, this.choices, this.enabled, this.selectionCache)),
        this.listeners))
            e();
    }
}
let j = l.createContext(null);
function v() {
    let e = l.useContext(j);
    if (null == e) throw Error("Project settings require a settings provider");
    return e;
}
let b = l.createContext(null);
function C(e) {
    let { children: t } = e,
        { contextDraft: n, saving: s } = v(),
        o = l.useMemo(() => ({ contextDraft: n, saving: s }), [n, s]);
    return (0, a.jsx)(b.Provider, { value: o, children: t });
}
function k() {
    let e = l.useContext(b);
    if (null == e) throw Error("Automatic context requires a project context provider");
    return e;
}
function f(e) {
    let { contextDraft: t } = k();
    return l.useSyncExternalStore(t.subscribe, () => e(t.getSnapshot()));
}
var A = n(73153);
class S extends i.Ay.Store {
    static displayName = "CapProjectSettingsNoticeStore";
    dirty = !1;
    showNotice() {
        return this.dirty;
    }
    setDirty(e) {
        this.dirty !== e && ((this.dirty = e), this.emitChange());
    }
}
function y() {
    return (null == s && (s = new S(A.h)), s);
}
var I = n(625903),
    w = n(534890),
    _ = n(419954),
    E = n(331322),
    L = n(143129),
    N = n(834730),
    R = n(329418),
    D = n(487326),
    P = n(655130),
    T = n(241229),
    $ = n(847374),
    M = n(320448),
    q = n(123292),
    G = n(150934),
    B = n(240633);
function H(e) {
    let { check: t, saving: n, onChange: s, stackGlyph: l, title: o } = e;
    return (0, a.jsx)("span", {
        className: B.uU,
        "data-stack-glyph": l || void 0,
        "aria-disabled": null != t.disabledReason || void 0,
        children: (0, a.jsx)(G.S, {
            label: `Include ${o ?? t.reference.title}`,
            description: t.disabledReason,
            checked: t.checked,
            disabled: n || null != t.disabledReason,
            onChange: s,
        }),
    });
}
function Q(e) {
    let {
            title: t,
            icon: n,
            count: s,
            check: o,
            expanded: i,
            controls: c,
            saving: r,
            onSelect: d,
            onToggle: u,
            stackGlyph: h,
            kind: p,
        } = e,
        x = l.useId(),
        g = i ? $.ChevronSmallDownIcon : M.ChevronSmallRightIcon;
    return (0, a.jsxs)("div", {
        className: B.x_,
        "data-kind": p || void 0,
        "data-disabled": null != o.disabledReason || void 0,
        "data-excluded": !o.effective || void 0,
        children: [
            (0, a.jsx)(H, { title: t, check: o, saving: r, onChange: d, stackGlyph: h }),
            null != n && (0, a.jsx)("span", { className: B.$t, children: n }),
            (0, a.jsxs)("span", {
                className: B.SZ,
                children: [
                    (0, a.jsx)(q.Q, {
                        text: t,
                        textVariant: p ? "body-xs/semibold" : "body-sm/semibold",
                        variant: "secondary",
                        lineClamp: 1,
                        "aria-expanded": i,
                        "aria-controls": i ? c : void 0,
                        "aria-describedby": x,
                        onClick: u,
                    }),
                    (0, a.jsx)(g, { size: "xs", color: "currentColor" }),
                ],
            }),
            (0, a.jsxs)(N.E, {
                id: x,
                variant: "body-xs/normal",
                color: "text-muted",
                className: B.U9,
                children: [
                    s,
                    null != o.disabledReason &&
                        (0, a.jsxs)("span", { className: B.lV, children: [". ", o.disabledReason] }),
                ],
            }),
        ],
    });
}
var V = n(435271),
    Y = n(173936),
    U = n(866665),
    z = n(237528),
    F = n(675607),
    Z = n(174380),
    K = n(234627);
function J(e) {
    let { item: t } = e,
        { contextDraft: n, saving: s } = k(),
        l = f((e) => e.itemChecks.get((0, K.B9)(t.threadId, t.key)));
    if (null == l) return null;
    let o = "page" === t.kind ? V.BookIcon : Y.LinkIcon,
        i = null == t.pullRequest ? void 0 : (0, Z.a)(t.pullRequest.state);
    return (0, a.jsxs)("div", {
        className: B.AS,
        role: "group",
        "aria-label": t.title,
        "data-excluded": !l.effective || void 0,
        "data-disabled": null != l.disabledReason || void 0,
        "data-stack-join": !0,
        children: [
            (0, a.jsx)(H, { check: l, saving: s, onChange: (e) => n.change([t], e ? "included" : "excluded") }),
            null == t.pullRequest &&
                (0, a.jsx)("span", {
                    className: B.Fx,
                    "data-kind": t.kind,
                    children: (0, a.jsx)(o, { size: "xs", color: "currentColor" }),
                }),
            (0, a.jsx)(U.m, {
                text: t.tooltip ?? t.title,
                children: (0, a.jsx)(N.E, {
                    variant: "body-sm/normal",
                    className: B.Ly,
                    children: t.displayTitle ?? t.title,
                }),
            }),
            null != t.pullRequest && null != i
                ? (0, a.jsxs)("span", {
                      className: B.uS,
                      children: [
                          (0, a.jsx)(F.A, { state: t.pullRequest.state }),
                          (0, a.jsx)(z.v, { text: i.label, variant: i.chipVariant }),
                      ],
                  })
                : (0, a.jsx)(N.E, {
                      variant: "body-xs/normal",
                      color: "text-muted",
                      className: B.GC,
                      children: t.subtitle,
                  }),
        ],
    });
}
function O(e) {
    let { title: t, count: n, check: s, children: o, expanded: i, onToggle: c } = e,
        { contextDraft: r, saving: d } = k(),
        u = l.useId();
    return (0, a.jsxs)("section", {
        className: B.qv,
        "aria-label": t,
        "data-expanded": i,
        children: [
            (0, a.jsx)(Q, {
                kind: !0,
                title: t,
                count: n,
                check: s,
                expanded: i,
                controls: u,
                saving: d,
                onToggle: c,
                onSelect: (e) => r.change([s.reference], e ? "included" : "excluded"),
            }),
            i && (0, a.jsx)("div", { className: B.LQ, id: u, children: o }),
        ],
    });
}
var W = n(269082),
    X = n(46992),
    ee = n(914287);
function et(e) {
    let { stack: t, threadId: n, expandedSections: s, toggleSection: l } = e,
        { contextDraft: o, saving: i } = k(),
        c = f((e) => e.stackSelections.get(t));
    return null == c || 0 === c.items.length
        ? null
        : (0, a.jsx)(ee.A, {
              stack: t,
              threadId: n,
              selectionControls: {
                  isExpanded: (e) => s.has(`stack:${e.id}`),
                  toggle: (e) => l(`stack:${e.id}`),
                  renderHeader: (e, t) => {
                      let n = o.getSnapshot().stackSelections.get(e);
                      return null == n || 0 === n.items.length
                          ? null
                          : (0, a.jsx)(Q, {
                                stackGlyph: !0,
                                title: t.name ?? "Unnamed stack",
                                icon: (0, a.jsx)(X.z, {}),
                                count: `${n.included}/${n.items.length} PRs`,
                                check: n.check,
                                expanded: t.expanded,
                                controls: t.controls,
                                saving: i,
                                onToggle: t.toggle,
                                onSelect: (e) => o.change([n.check.reference], e ? "included" : "excluded"),
                            });
                  },
                  renderMember: (e) => {
                      let t = c.itemsByKey.get((0, W.So)(e.link));
                      return null == t ? null : (0, a.jsx)(J, { item: t });
                  },
              },
          });
}
function en(e) {
    let { thread: t } = e,
        n = (0, i.bG)([P.A], () => P.A.getThreadSignals(t.id), [t.id]),
        s = (0, R.l5)(n.status, null != t.archivedAt, n.hasMergedPullRequest);
    return (0, a.jsx)(T.A, {
        threadId: t.id,
        status: s,
        statusEmoji: n.statusEmoji,
        statusEmojiId: n.statusEmojiId,
        needsYou: n.needsYou,
    });
}
let es = l.memo(function (e) {
    let { group: t } = e,
        { contextDraft: n, saving: s } = k(),
        [o, i] = l.useState(!1),
        c = l.useId(),
        [r, d] = l.useState(new Set()),
        u = l.useCallback((e) => {
            d((t) => {
                let n = new Set(t);
                return (n.has(e) ? n.delete(e) : n.add(e), n);
            });
        }, []);
    return (0, a.jsxs)("section", {
        className: B.i,
        "aria-label": t.title,
        children: [
            (0, a.jsx)(Q, {
                title: t.title,
                icon: (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsx)(en, { thread: t.thread }),
                        (0, a.jsx)(D.A, { privateThread: !0 === t.thread.private }),
                    ],
                }),
                count: `${t.included}/${t.total} included`,
                check: t.check,
                expanded: o,
                controls: c,
                saving: s,
                onToggle: () => i(!o),
                onSelect: (e) => n.change([t.check.reference], e ? "included" : "excluded"),
            }),
            o &&
                (0, a.jsxs)("div", {
                    className: B.G8,
                    id: c,
                    children: [
                        t.stacks.length > 0 &&
                            (0, a.jsx)(O, {
                                expanded: r.has("stacks"),
                                onToggle: () => u("stacks"),
                                title: "PR Stacks",
                                check: t.stackCheck,
                                count: `${t.includedStacks}/${t.stacks.length} stacks \xb7 ${t.stackIncluded}/${t.stackTotal} PRs`,
                                children:
                                    r.has("stacks") &&
                                    t.stacks.map((e) =>
                                        (0, a.jsx)(
                                            et,
                                            { stack: e, threadId: t.thread.id, expandedSections: r, toggleSection: u },
                                            e.id,
                                        ),
                                    ),
                            }),
                        t.sections.map((e) =>
                            (0, a.jsx)(
                                O,
                                {
                                    expanded: r.has(e.kind),
                                    onToggle: () => u(e.kind),
                                    title: e.title,
                                    count: `${e.included}/${e.items.length}`,
                                    check: e.check,
                                    children: r.has(e.kind) && e.items.map((e) => (0, a.jsx)(J, { item: e }, e.key)),
                                },
                                e.kind,
                            ),
                        ),
                    ],
                }),
        ],
    });
});
function ea() {
    let { draft: e, update: t, selection: n, saving: s } = v();
    return (0, a.jsxs)(E.B, {
        gap: 16,
        children: [
            (0, a.jsxs)("div", {
                className: B.E8,
                children: [
                    (0, a.jsx)(L.d, {
                        label: "Include automatic context",
                        description: "Send selected context with new conversations.",
                        checked: e.includeAutoContext,
                        onChange: (e) => t({ includeAutoContext: e }),
                        disabled: s,
                    }),
                    (0, a.jsxs)(N.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        className: B.QQ,
                        children: [e.includeAutoContext ? n.included : 0, " of ", n.total, " included"],
                    }),
                ],
            }),
            (0, a.jsxs)("div", {
                role: "region",
                "aria-label": "Project context",
                className: B.AZ,
                children: [
                    n.groups.map((e) => (0, a.jsx)(es, { group: e }, e.thread.id)),
                    0 === n.groups.length &&
                        (0, a.jsx)(N.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children:
                                "Nothing found yet. PRs, Pages and links from this project's conversations will show up here.",
                        }),
                ],
            }),
        ],
    });
}
var el = n(95477),
    eo = n(691885),
    ei = n(771871),
    ec = n(103557),
    er = n(47167),
    ed = n(994500),
    eu = n(287809),
    eh = n(298178),
    ep = n(255006);
function ex() {
    let { draft: e, update: t } = v();
    return (0, a.jsx)(el.k, { label: "Project name", value: e.name, onChange: (e) => t({ name: e }), maxLength: 100 });
}
function eg() {
    let { draft: e, update: t } = v(),
        n = (0, eh.sK)(),
        s = (0, i.bG)([d.A], () => d.A.getConfig()?.commands?.privateThread),
        l = (0, i.bG)([d.A], () => d.A.getSendMode()),
        o = (0, ep.s4)(s);
    return (0, a.jsxs)(E.B, {
        gap: 24,
        children: [
            (0, a.jsx)(eo.l, {
                label: "Default Cap channel",
                description: "New conversations in this project use this Cap channel.",
                selectionMode: "single",
                value: e.channelValue,
                onSelectionChange: (e) => t({ channelValue: e }),
                options: [
                    { id: "last-used", value: "last-used", label: "Last used channel" },
                    ...n.map((e) => ({ id: e.id, value: e.id, label: `#${(0, er.m1)(e, eu.default, ed.A)}` })),
                ],
            }),
            (0, a.jsx)(ei.z, {
                label: "Start new conversations",
                description: "The Cap channel is chosen separately. The composer can change this for one message.",
                value: e.sendMode ?? "inherit",
                options: [
                    {
                        value: "inherit",
                        name: "Use global default",
                        desc: `Follow your Cap setting (currently: ${o
                            .find((e) => {
                                let { value: t } = e;
                                return t === l;
                            })
                            ?.name.toLowerCase()}).`,
                    },
                    ...o,
                ],
                onChange: (e) => t({ sendMode: "inherit" === e ? void 0 : e }),
            }),
        ],
    });
}
function em() {
    let { draft: e, update: t, focusContext: n } = v();
    return (0, a.jsx)(ec.f, {
        label: "Context for Cap",
        value: e.context,
        onChange: (e) => t({ context: e }),
        maxLength: 1e3,
        rows: 6,
        autoFocus: n,
    });
}
var ej = n(36525);
function ev() {
    let { draft: e, save: t, reset: n, saving: s, error: l, isNew: o } = v();
    return (0, a.jsx)(ej.A, {
        message: "Changes apply to future conversations.",
        onReset: n,
        onResetText: "Reset",
        onSave: t,
        onSaveText: o ? "Create project" : "Save changes",
        submitting: s,
        disabled: "" === e.name.trim() || s,
        errorMessage: null == l ? void 0 : (0, a.jsx)("span", { role: "alert", children: l }),
    });
}
function eb(e) {
    return `cap-project-settings-${e}`;
}
function eC(e, t, n, s, a) {
    return (0, _.i4)(eb(`${e}-nav`), {
        useTitle: () => t,
        icon: n,
        buildLayout: () => [
            (0, _.t_)(eb(e), { useTitle: () => t, notice: { stores: [a], element: ev }, buildLayout: () => s }),
        ],
    });
}
function ek(e, t, n, s) {
    let a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [];
    return (0, _.zZ)(eb(`${e}-category`), {
        useTitle: () => t,
        useSubnavLabel: () => t,
        useSubtitle: null == s ? void 0 : () => s,
        buildLayout: () => [(0, _.E2)(eb(`${e}-content`), { Component: n, useSearchTerms: () => [t, ...a] })],
    });
}
var ef = n(396055),
    eA = n(649724);
function eS(e) {
    let { options: t, ...n } = e,
        { onClose: s } = n,
        [x, g] = l.useState(""),
        v = l.useCallback(() => g(""), []),
        b = l.useMemo(
            () => ({
                query: x,
                setQuery: g,
                label: "Search project settings",
                emptyLabel: "No project settings found",
            }),
            [x],
        ),
        k = (0, i.bG)([d.A], () => (null == t.projectId ? void 0 : d.A.getProject(t.projectId)), [t.projectId]),
        f = (0, i.bG)([d.A], () => d.A.getProjectContextSource(t.projectId ?? null), [t.projectId]),
        [A, S] = l.useState(() => ({
            name: k?.name ?? t.initialName ?? "",
            sendMode: k?.sendMode,
            context: k?.context ?? "",
            channelValue: k?.channelId ?? "last-used",
            includeAutoContext: k?.includeAutoContext !== !1,
        })),
        [E] = l.useState(() => new m(k?.contextChoices, f, A.includeAutoContext)),
        L = l.useSyncExternalStore(E.subscribe, E.getSnapshot);
    (l.useLayoutEffect(() => E.setSource(f), [E, f]),
        l.useLayoutEffect(() => E.setEnabled(A.includeAutoContext), [E, A.includeAutoContext]),
        l.useEffect(() => d.A.requestProjectContextStacks(t.projectId), [t.projectId, f]));
    let [N, R] = l.useState(() => ({ draft: A, choices: k?.contextChoices ?? {} })),
        [D] = l.useState(y),
        P = null == t.projectId || !(0, o.isEqual)(A, N.draft) || !(0, o.isEqual)(L.choices, N.choices);
    (l.useLayoutEffect(() => {
        D.setDirty(P);
    }, [D, P]),
        l.useEffect(() => () => D.setDirty(!1), [D]));
    let [T, $] = l.useState(eb(!0 === t.focusContext ? "context" : "general")),
        M = l.useMemo(() => {
            var e;
            return (
                (e = k?.name ?? "Project settings"),
                (0, _.Hr)({
                    buildLayout: () => [
                        (0, _.WI)(eb("project"), {
                            useTitle: () => ("" === e.trim() ? "Project settings" : e),
                            buildLayout: () => [
                                eC(
                                    "general",
                                    "General",
                                    I.SettingsIcon,
                                    [
                                        ek("project", "Project", ex, void 0, ["Project name", "Rename"]),
                                        ek("conversations", "Conversations", eg, void 0, ["Default Cap channel"]),
                                    ],
                                    D,
                                ),
                                eC(
                                    "context",
                                    "Context",
                                    w.ChatIcon,
                                    [
                                        ek(
                                            "instructions",
                                            "Context",
                                            em,
                                            "Standing instructions included with project context.",
                                            ["Context for Cap", "Standing instructions"],
                                        ),
                                        ek(
                                            "automatic",
                                            "Automatic context",
                                            ea,
                                            "Choose which conversations and discovered items Cap receives in new conversations.",
                                            ["Include automatic context", "PRs", "Pull requests", "Pages", "Links"],
                                        ),
                                    ],
                                    D,
                                ),
                            ],
                        }),
                    ],
                })
            );
        }, [k?.name, D]),
        q = n.transitionState === c.ip.HIDDEN,
        G = (0, p.A)(q),
        B = l.useCallback((e) => {
            S((t) => ({ ...t, ...e }));
        }, []),
        {
            save: H,
            saving: Q,
            error: V,
            clearError: Y,
        } = (function (e) {
            let { draft: t, options: n, choices: s, hadChoices: a, onClose: o } = e,
                [i, c] = l.useState(!1),
                [r, d] = l.useState(null),
                h = l.useRef(void 0);
            return {
                save: l.useCallback(async () => {
                    if ("" !== t.name.trim() && (0, u.L)() && !i) {
                        (c(!0), d(null));
                        try {
                            let e = {
                                    sendMode: t.sendMode,
                                    context: t.context.trim(),
                                    channelId: "last-used" === t.channelValue ? null : t.channelValue,
                                    includeAutoContext: t.includeAutoContext,
                                    ...(Object.keys(s).length > 0 || a ? { contextChoices: s } : {}),
                                },
                                l = n.projectId ?? h.current;
                            if (
                                (null != l
                                    ? (0, ef.pc)(l, t.name, e)
                                    : (l =
                                          null != n.threadId
                                              ? (0, ef.YP)(n.threadId, t.name, e)
                                              : (0, ef.AH)(t.name, e)),
                                (h.current = l),
                                !(await eA.A.flush()))
                            )
                                return void d(
                                    "Could not save project settings. Try again; your choices are still here.",
                                );
                            (n.onConfirm?.(l), await o());
                        } catch {
                            d("Could not save project settings. Try again; your choices are still here.");
                        } finally {
                            c(!1);
                        }
                    }
                }, [t, n, a, o, i, s]),
                saving: i,
                error: r,
                clearError: l.useCallback(() => d(null), []),
            };
        })({
            draft: A,
            options: t,
            choices: L.choices,
            hadChoices: k?.contextChoices != null,
            onClose: () => {
                (R({ draft: A, choices: L.choices }), null == t.projectId && s());
            },
        }),
        U = l.useCallback(() => {
            (S(N.draft), E.reset(N.choices), Y());
        }, [N, E, Y]),
        z = l.useMemo(
            () => ({
                draft: A,
                update: B,
                selection: L,
                contextDraft: E,
                focusContext: !0 === t.focusContext,
                save: H,
                reset: U,
                saving: Q,
                error: V,
                isNew: null == t.projectId,
            }),
            [A, B, L, E, t.focusContext, t.projectId, H, U, Q, V],
        );
    return (0, u.L)() && !q && G
        ? (0, a.jsx)("div", {
              "data-cap-settings-modal": !0,
              "data-cap-project-settings-modal": !0,
              children: (0, a.jsx)(j.Provider, {
                  value: z,
                  children: (0, a.jsx)(C, {
                      children: (0, a.jsx)(h.rJ.Provider, {
                          value: b,
                          children: (0, a.jsx)(r.A, {
                              ...n,
                              "aria-label": null == k ? "New project" : "Project settings",
                              partialRoot: M,
                              searchBar: h.RB,
                              searchQuery: x,
                              clearSearchQuery: v,
                              emptyState: h.e4,
                              target: T,
                              defaultTarget: eb("general"),
                              onViewChange: $,
                          }),
                      }),
                  }),
              }),
          })
        : null;
}
