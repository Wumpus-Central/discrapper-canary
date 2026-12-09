n.d(t, { a: () => B, A: () => F });
var l = n(582128),
    i = n(143236),
    r = n(719442),
    s = n(264322),
    a = n(861382);
n(321073);
var o = n(263541),
    u = n(492428);
function c(e) {
    return r.Hg.isElement(e) && "hostInlineVoid" === e.type && null != (0, o.p)(e.raw);
}
var d = n(267102),
    h = n(997141),
    f = n(146849),
    m = n(152959),
    p = n(853145),
    g = n(253932),
    x = n(355622),
    S = n(408018),
    E = n(870748),
    y = n(186306),
    A = n(818948),
    C = n(35277),
    I = n(339200),
    b = n(277683);
let v = new Set(["line", "blockQuote"]);
var N = n(155718);
let k = ["applicationCommand"],
    T = ["gameMentionInput", "timestampMentionInput"];
function j(e) {
    let t = I.VW.getCurrentBlock(e),
        n = I.VW.getCurrentInline(e);
    return null != t && !k.includes(t[0].type) && !T.includes(n?.[0]?.type);
}
function _(e) {
    return null != e && "applicationCommandOption" === e.type && e.optionType === N.n4.STRING;
}
function R(e) {
    return _(I.VW.getCurrentInline(e)?.[0]);
}
function P(e, t, n) {
    let l,
        i,
        r,
        s = I.VW.getCurrentInline(e);
    (r = n
        ? (i = (l = I.VW.string(e, { anchor: I.Kh.start(s), focus: t })).lastIndexOf("\n")) < 0
            ? l.length
            : l.length - i - 1
        : (i = (l = I.VW.string(e, { anchor: t, focus: I.Kh.end(s) })).indexOf("\n")) < 0
          ? l.length
          : i) > 0 && C.b.delete(e, { distance: r, unit: "offset", reverse: n });
}
function O(e) {
    return { type: "other", mergeable: !1, createdAt: Date.now(), value: I.VW.richValue(e), selection: e.selection };
}
var w = n(113001),
    L = n(2368);
function M(e, t, n) {
    let l = I.VW.getCurrentInline(e);
    if ("block" === t) return !0;
    let i = I.VW.getCurrentText(e);
    if (null == i) return !0;
    let [r, s] = i,
        [a, o] = I.VW.edges(e, s),
        u = I.ZF.toPoint(e.selection);
    if (null == u) return !0;
    if (null != l) {
        let [t, n] = l;
        if (I.VW.isEmpty(e, t) || I.VW.isVoid(e, t)) return (C.b.removeInline(e, n), !0);
    }
    if ("line" === t)
        if (null == l) return !1;
        else {
            let [i, r] = I.VW.edges(e, l[1]);
            return (C.b.delete(e, { at: u, unit: t, reverse: n, select: !0, bounds: { anchor: i, focus: r } }), !0);
        }
    let c = I.VW.getParentBlock(e, u);
    if (null == c) return !0;
    let d = c[1],
        h = l;
    if (I.Kh.equals(u, n ? a : o))
        for (;;) {
            let t = (n ? I.VW.before : I.VW.after)(e, u);
            if (null == t) return !0;
            if (!I.PW.isDescendant(t.path, d)) break;
            if (((u = t), null != (h = I.VW.getParentInline(e, t)))) {
                let [t, n] = h;
                if (I.VW.isEmpty(e, t) || I.VW.isVoid(e, t)) {
                    let t = I.VW.before(e, n);
                    return (null != t && C.b.select(e, t), C.b.removeInline(e, n), !0);
                }
            }
            let l = I.VW.node(e, t.path);
            if (null == l || !I.l5.isText(l[0])) return !0;
            if ((([r, s] = l), 0 !== r.text.length)) {
                [a, o] = I.VW.edges(e, s);
                break;
            }
        }
    return (C.b.delete(e, { at: u, unit: t, reverse: n, select: !0 }), !0);
}
var D = n(694403),
    U = n(323350),
    V = n(235599),
    W = n(551483);
function F(e) {
    let t = l.useContext(d.Ay),
        n = g.SI.useSetting(),
        i = (0, f.I2)({ location: "useEditor" }).enabled,
        o = (0, h.j)(),
        u = i ? o : null,
        [c] = l.useState(() => {
            let l = (0, r.ie)();
            return (
                (l.children = (0, S.x7)("")),
                (l.selection = { anchor: W.K, focus: W.K }),
                B({ ...e, editor: l, windowContext: t, previewMarkdown: n }),
                (l.nativeMarkdownSyntax = u),
                l
            );
        });
    return (
        l.useEffect(() => {
            var e, t;
            if (
                ((e = c),
                (t = u),
                e.nativeMarkdownSyntax !== t && ((e.nativeMarkdownSyntax = t), e.onChange()),
                null == u || (0, m.YK)())
            )
                return;
            let n = (0, m.WS)(() => c.onChange());
            return ((0, m.initNativeMarkdown)(), n);
        }, [c, u]),
        l.useEffect(() => {
            function e() {
                return c.onChange();
            }
            return (
                a.A.addChangeListener(e),
                s.Ay.addChangeListener(e),
                p.A.addChangeListener(e),
                () => {
                    (a.A.removeChangeListener(e), s.Ay.removeChangeListener(e), p.A.removeChangeListener(e));
                }
            );
        }, [c]),
        l.useEffect(() => {
            c.previewMarkdown !== n && ((c.previewMarkdown = n), c.onChange());
        }, [c, n]),
        c
    );
}
function B(e) {
    var t;
    let {
            editor: n,
            chatInputType: l,
            channel: s,
            windowContext: a,
            previewMarkdown: d,
            forTests: h,
            onChangeStart: f,
            onChangeEnd: m,
            updateState: p,
        } = e,
        g = n,
        { onChange: S } = g;
    ((g.chatInputType = l),
        (g.windowContext = a),
        (g.previewMarkdown = d),
        (g.nativeMarkdownSyntax = null),
        (g.composition = null),
        (g.events = new i.EventEmitter()),
        (g.isMac = "MacIntel" === navigator.platform),
        (g.onChange = () => {
            (g.events.emit("onChange"), S());
        }),
        ((t = g =
            (function (e, t) {
                let {
                    addMark: n,
                    removeMark: l,
                    deleteBackward: i,
                    deleteForward: r,
                    setFragmentData: s,
                    insertData: a,
                    insertFragmentData: o,
                    insertTextData: u,
                } = e;
                return (
                    ((e = (0, V.o$)(e)).addMark = n),
                    (e.removeMark = l),
                    (e.setFragmentData = s),
                    (e.insertData = a),
                    (e.insertFragmentData = o),
                    (e.insertTextData = u),
                    (e.deleteBackward = (n) => {
                        if ("line" === n && !t) {
                            let t = I.ZF.toPoint(e.selection);
                            if (null != t) {
                                let l = I.VW.before(e, t, { unit: n });
                                if (null != l) {
                                    let n = I.e0.getLineStart(e, t, !1);
                                    null != n && I.Kh.isAfter(n, l)
                                        ? C.b.delete(e, { at: { anchor: n, focus: t } })
                                        : C.b.delete(e, { at: { anchor: l, focus: t } });
                                    return;
                                }
                            }
                        }
                        i(n);
                    }),
                    (e.deleteForward = (n) => {
                        if ("line" === n && !t) {
                            let t = I.ZF.toPoint(e.selection);
                            if (null != t) {
                                let l = I.VW.after(e, t, { unit: n });
                                if (null != l) {
                                    let n = I.e0.getLineEnd(e, t, !1);
                                    null != n && I.Kh.isBefore(n, l)
                                        ? C.b.delete(e, { at: { anchor: n, focus: t } })
                                        : C.b.delete(e, { at: { anchor: l, focus: t } });
                                    return;
                                }
                            }
                        }
                        r(n);
                    }),
                    e
                );
            })(g, !0 === h)).setFragmentData = (e) => {
            if (null != t.selection && !I.Kh.equals(t.selection.anchor, t.selection.focus)) {
                let n = (0, U.WO)(I.VW.richValue(t), { mode: "plain", range: t.selection, preventEmojiSurrogates: !0 });
                e.setData("text/plain", n);
            }
        }),
        (t.insertData = (e) => {
            t.insertTextData(e);
        }),
        (t.insertFragmentData = (e) => !1),
        (t.insertTextData = (e) => {
            let n = e.getData("text/plain");
            if (0 === n.length) return !1;
            if (null != t.selection && I.ZF.isExpanded(t.selection)) {
                let e = r.KE.string(t, t.selection),
                    l = (0, D.W1)(n),
                    i = (0, D.W1)(e);
                if (null != l && null == i) {
                    let [e, n] = I.ZF.edges(t.selection);
                    return (
                        I.VW.withoutNormalizing(t, () => {
                            (C.b.select(t, e),
                                t.insertText("["),
                                C.b.select(t, n),
                                0 === I.PW.compare(e.path, n.path) && C.b.move(t, { distance: 1 }),
                                t.insertText(`](${l.target})`));
                        }),
                        !0
                    );
                }
                if (null != l && null != i) return (C.b.delete(t, { at: t.selection }), t.insertText(l.target), !0);
                C.b.delete(t, { at: t.selection });
            }
            return (t.insertText(n), !0);
        }),
        (g = (function (e) {
            let { apply: t, deleteBackward: n, deleteForward: l, deleteFragment: i, insertText: r } = e;
            return (
                (e.apply = (n) => {
                    if (
                        "set_selection" === n.type &&
                        e.composition?.startedInsideInline &&
                        I.ZF.isRange(n.properties) &&
                        I.ZF.isRange(n.newProperties) &&
                        I.ZF.isCollapsed(n.newProperties)
                    ) {
                        let t = I.VW.getParentInline(e, n.properties),
                            l = I.VW.getParentInline(e, n.newProperties);
                        if (null != t && (null == l || !I.PW.equals(t[1], l[1]))) return;
                    }
                    t(n);
                }),
                (e.insertText = (t) => {
                    null != e.selection && null != I.VW.getCurrentInline(e) ? C.b.insertText(e, t) : r(t);
                }),
                (e.deleteBackward = (t) => {
                    M(e, t, !0) || n(t);
                }),
                (e.deleteForward = (t) => {
                    M(e, t, !1) || l(t);
                }),
                (e.deleteFragment = (t) => {
                    if (null != e.selection && I.ZF.isExpanded(e.selection)) {
                        let n = e.selection.anchor,
                            l = e.selection.focus,
                            r = I.VW.getParentInline(e, n),
                            s = I.VW.getParentInline(e, l);
                        if (null != r && null != s && I.PW.equals(r[1], s[1])) return void i(t);
                        let a = I.ZF.isForward(e.selection);
                        if (null != r) {
                            let [, t] = r,
                                [l, i] = I.VW.edges(e, t);
                            a && I.Kh.equals(n, l)
                                ? (n = I.VW.before(e, l) ?? I.VW.start(e, []))
                                : !a && I.Kh.equals(n, i) && (n = I.VW.after(e, i) ?? I.VW.end(e, []));
                        }
                        if (null != s) {
                            let [, t] = s,
                                [n, i] = I.VW.edges(e, t);
                            !a && I.Kh.equals(l, n)
                                ? (l = I.VW.before(e, n) ?? I.VW.start(e, []))
                                : a && I.Kh.equals(l, i) && (l = I.VW.after(e, i) ?? I.VW.end(e, []));
                        }
                        return void C.b.delete(e, {
                            at: { anchor: n, focus: l },
                            reverse: "backward" === t,
                            select: !0,
                        });
                    }
                    i(t);
                }),
                e
            );
        })((g = t))),
        l.commands?.enabled && (g = (0, E.A)(g, s)),
        (g = (0, L.Ay)(g, s.guild_id, s.id)),
        l.markdown?.disableBlockQuotes ||
            (g = (function (e) {
                let { deleteBackward: t, deleteFragment: n, insertBreak: l, onChange: i } = e;
                ((e.deleteBackward = (n) => {
                    let l = I.VW.getCurrentBlock(e);
                    if (l?.[0].type === "blockQuote") {
                        let t = I.ZF.toPoint(e.selection);
                        if (null != t && I.PW.isFirstChild(l[1], t.path) && 0 === t.offset)
                            return void C.b.setNodes(e, { type: "line" }, { at: l[1] });
                    }
                    t(n);
                }),
                    (e.deleteFragment = (t) => {
                        if (null != e.selection) {
                            let [l, i] = I.ZF.edges(e.selection),
                                r = [l.path[0]],
                                s = I.VW.node(e, r),
                                a = [i.path[0]],
                                o = I.PW.equals(r, a) ? null : I.VW.node(e, a);
                            y.o.withSingleEntry(e, () => {
                                (s?.[0].type === "blockQuote" &&
                                    I.Kh.isAtStart(l, s) &&
                                    C.b.setNodes(e, { type: "line" }, { at: r }),
                                    o?.[0].type === "blockQuote" &&
                                        I.Kh.isAtEnd(i, o) &&
                                        C.b.setNodes(e, { type: "line" }, { at: a }),
                                    n(t));
                            });
                            return;
                        }
                        n(t);
                    }),
                    (e.insertBreak = () => {
                        let t = I.VW.getCurrentBlock(e);
                        if (t?.[0].type === "blockQuote") {
                            let n = I.ZF.toPoint(e.selection);
                            if (null == n) return;
                            !(function (e, t, n) {
                                if (!I.VW.isEmpty(e, t[0])) return !1;
                                let l = I.VW.previous(e, { at: t[1] });
                                return (
                                    null != l &&
                                    !!I.AS.isType(l[0], "blockQuote") &&
                                    !!I.VW.isEmpty(e, l[0]) &&
                                    !!I.Kh.isAtStart(n, t) &&
                                    (C.b.setNodes(e, { type: "line" }, { at: t[1] }),
                                    C.b.removeNodes(e, { at: l[1] }),
                                    !0)
                                );
                            })(e, t, n) && C.b.splitNodes(e, { at: n, always: !0 });
                            return;
                        }
                        l();
                    }));
                let r = null,
                    s = !0;
                return (
                    (e.onChange = () => {
                        let t = I.VW.richValue(e);
                        ((t !== r || e.previewMarkdown !== s) &&
                            (y.o.withMergedEntry(e, () => {
                                I.VW.withoutNormalizing(e, () =>
                                    (function (e) {
                                        let t = !1;
                                        for (let n of I.VW.blocks(e)) {
                                            let [l, i] = n;
                                            if (!v.has(l.type)) continue;
                                            let r = { path: I.PW.child(i, 0), offset: 0 };
                                            if (
                                                (0, b.W)(e, r) ||
                                                (function (e, t) {
                                                    let n = (0, A.p0)(e);
                                                    return null != n && (0, A.JK)(n, t);
                                                })(e, r)
                                            ) {
                                                "blockQuote" === l.type &&
                                                    (C.b.setNodes(e, { type: "line" }, { at: i }),
                                                    C.b.insertText(e, "> ", { at: r }));
                                                continue;
                                            }
                                            if ("blockQuote" === l.type || I.VW.areStylesDisabled(e)) continue;
                                            let s = l.children[0];
                                            if (!I.l5.isText(s)) continue;
                                            let a = s.text.match(/^\s*>>> /),
                                                o = s.text.match(/^\s*> /);
                                            if (
                                                (null != o || null != a || t) &&
                                                (C.b.setNodes(e, { type: "blockQuote" }, { at: i }), !t)
                                            ) {
                                                let n = o?.[0].length ?? a?.[0].length ?? 0,
                                                    l = I.PW.child(i, 0);
                                                (C.b.delete(e, {
                                                    at: {
                                                        anchor: { path: l, offset: 0 },
                                                        focus: { path: l, offset: n },
                                                    },
                                                }),
                                                    (t = null != a));
                                            }
                                        }
                                    })(e),
                                );
                            }),
                            (r = t),
                            (s = e.previewMarkdown)),
                            i());
                    }),
                    e
                );
            })(g)),
        l.markdown?.disableCodeBlocks || (g = (0, b.Ay)(g)),
        (l === x.oU.NORMAL || l === x.oU.SIDEBAR) &&
            (g = (function (e) {
                if (!(0, u.R)()) return e;
                let { onChange: t } = e,
                    n = !1,
                    l = e.children;
                return (
                    (e.onChange = function () {
                        for (var i = arguments.length, s = Array(i), a = 0; a < i; a++) s[a] = arguments[a];
                        if (!n && e.children !== l) {
                            n = !0;
                            try {
                                let t;
                                function d() {
                                    return (t ??= (0, u.R)());
                                }
                                r.KE.withoutNormalizing(e, () => {
                                    for (let n = e.children.length - 1; n >= 0; n--) {
                                        let l = e.children[n];
                                        if (
                                            !r.Hg.isElement(l) ||
                                            "line" !== l.type ||
                                            !l.children.every(r.EY.isText) ||
                                            !/^```(?:capture)?$/.test(r.bP.string(l))
                                        )
                                            continue;
                                        if (!d()) return;
                                        let i = [r.bP.string(l)];
                                        for (let l = n + 1; l < Math.min(e.children.length, n + 32); l++) {
                                            let s = e.children[l];
                                            if (
                                                !r.Hg.isElement(s) ||
                                                "line" !== s.type ||
                                                !s.children.every(r.EY.isText)
                                            )
                                                break;
                                            if ((i.push(r.bP.string(s)), "```" !== r.bP.string(s))) continue;
                                            let a = (0, o.p)(i.join("\n"));
                                            if (null != a) {
                                                let i = n,
                                                    s = l;
                                                function t(t) {
                                                    let n = e.children[t];
                                                    return (
                                                        r.Hg.isElement(n) &&
                                                        "line" === n.type &&
                                                        n.children.every(r.EY.isText) &&
                                                        "" === r.bP.string(n)
                                                    );
                                                }
                                                for (; i > 0 && t(i - 1);) i--;
                                                for (; s + 1 < e.children.length && t(s + 1);) s++;
                                                let o =
                                                        null != e.selection &&
                                                        [e.selection.anchor, e.selection.focus].some(
                                                            (e) => e.path[0] >= i && e.path[0] <= s,
                                                        ),
                                                    u = [
                                                        { text: "" },
                                                        {
                                                            type: "hostInlineVoid",
                                                            raw: `
${a.raw}
`,
                                                            atomic: !0,
                                                            children: [{ text: "" }],
                                                        },
                                                        { text: "" },
                                                    ];
                                                for (let t = s; t >= i; t--) r.gB.removeNodes(e, { at: [t] });
                                                (r.gB.insertNodes(e, { type: "line", children: u }, { at: [i] }),
                                                    o && r.gB.select(e, { path: [i, u.length - 1], offset: 0 }));
                                            }
                                            break;
                                        }
                                    }
                                    for (let t = 1; t < e.children.length; t++) {
                                        let n = e.children[t],
                                            l = e.children[t - 1];
                                        if (
                                            !r.Hg.isElement(n) ||
                                            "line" !== n.type ||
                                            !n.children.some(c) ||
                                            !n.children.every((e) => (r.EY.isText(e) ? "" === e.text : c(e))) ||
                                            !r.Hg.isElement(l) ||
                                            "line" !== l.type ||
                                            "```" === r.bP.string(l)
                                        )
                                            continue;
                                        if (!d()) return;
                                        let i = [...l.children, ...n.children],
                                            s = e.selection?.anchor.path[0] === t;
                                        (r.gB.removeNodes(e, { at: [t] }),
                                            r.gB.removeNodes(e, { at: [t - 1] }),
                                            r.gB.insertNodes(e, { type: "line", children: i }, { at: [t - 1] }),
                                            s && r.gB.select(e, { path: [t - 1, i.length - 1], offset: 0 }),
                                            t--);
                                    }
                                });
                            } finally {
                                ((n = !1), (l = e.children));
                            }
                        }
                        t(...s);
                    }),
                    e
                );
            })(g)),
        h &&
            (g = (function (e) {
                let { isInline: t, isVoid: n } = e;
                return (
                    (e.isInline = (e) => "testInline" === e.type || "testInlineVoid" === e.type || t(e)),
                    (e.isVoid = (e) => "testInlineVoid" === e.type || n(e)),
                    e
                );
            })(g)),
        (g = (function (e, t) {
            let {
                apply: n,
                deleteBackward: l,
                deleteForward: i,
                deleteFragment: r,
                insertData: s,
                insertText: a,
                onChange: o,
            } = e;
            function u(n) {
                let l = y.o.currentEntry(e);
                if ((null != l && (l.mergeable = !1), n >= e.history.stack.length)) return;
                e.history.index = n;
                let i = y.o.currentEntry(e);
                t({ newValue: i.value, newSelection: i.selection });
            }
            ((e.history = { index: 0, stack: [] }),
                (e.onChange = () => {
                    let { history: t } = e;
                    (0 === t.stack.length && ((t.stack = [O(e)]), (t.index = 0)),
                        null != e.selection && (y.o.currentEntry(e).selection = e.selection),
                        (d = null),
                        o());
                }),
                (e.undo = () => {
                    e.history.index > 0 && u(e.history.index - 1);
                }),
                (e.redo = () => {
                    e.history.index < e.history.stack.length - 1 && u(e.history.index + 1);
                }));
            let c = null,
                d = null,
                h = null;
            return (
                (e.apply = (t) => {
                    let { history: l } = e;
                    n(t);
                    let i = I.VW.richValue(e);
                    i !== h &&
                        (0 === l.stack.length && ((l.stack = [O(e)]), (l.index = 0)),
                        y.o.isSaving(e) &&
                            ((function (e, t, n) {
                                var l, i;
                                let r,
                                    { selection: s } = e,
                                    a = y.o.currentEntry(e),
                                    o = !0,
                                    u = !0;
                                if (
                                    ("insert_text" === t.type && 1 === t.text.length
                                        ? ((r = "insert"),
                                          (u = !(
                                              ("" === t.text || t.text.endsWith(" ")) &&
                                              n?.type === "insert_text" &&
                                              !("" === n.text && n.text.endsWith(" "))
                                          )))
                                        : "split_node" === t.type
                                          ? (r = "insert")
                                          : "remove_text" === t.type && 1 === t.text.length
                                            ? (r = "delete")
                                            : ((r = "other"), (o = !1), (u = !1)),
                                    "set_selection" === t.type && null != a)
                                ) {
                                    a.selection = s;
                                    return;
                                }
                                o && ((l = a), (i = r), !(l?.type !== i || Date.now() - l.createdAt >= 4e3))
                                    ? y.o.insertOrMergeEntry(e, r, u)
                                    : y.o.insertEntry(e, r, u);
                            })(e, t, c),
                            (c = t)),
                        (d = t),
                        (h = i));
                }),
                (e.deleteBackward = (t) => {
                    y.o.withSingleEntry(e, () => l(t));
                }),
                (e.deleteForward = (t) => {
                    y.o.withSingleEntry(e, () => i(t));
                }),
                (e.deleteFragment = (t) => {
                    y.o.withSingleEntry(e, () => r(t));
                }),
                (e.insertText = (t) => {
                    1 === t.length && d?.type === "remove_text"
                        ? y.o.withMergedEntry(e, () => a(t))
                        : null != e.selection && I.ZF.isExpanded(e.selection)
                          ? y.o.withSingleEntry(e, () => a(t))
                          : a(t);
                }),
                (e.insertData = (t) => {
                    d?.type === "remove_text" ? y.o.withMergedEntry(e, () => s(t)) : y.o.withSingleEntry(e, () => s(t));
                }),
                e
            );
        })(
            (g = (function (e, t, n) {
                let { onChange: l } = e,
                    i = !1,
                    r = !1;
                return (
                    (e.onChange = () => {
                        if (i) {
                            r = !0;
                            return;
                        }
                        i = !0;
                        try {
                            let e = 0;
                            do {
                                if (((r = !1), e++ >= 5)) break;
                                t?.();
                                try {
                                    l();
                                } finally {
                                    n?.();
                                }
                            } while (r);
                        } finally {
                            i = !1;
                        }
                    }),
                    e
                );
            })(
                (g = (function (e) {
                    let { apply: t, onChange: n } = e;
                    return (
                        (e.apply = (n) => {
                            (t(n), I.Ot.isValid(e, e.selection) && (e.lastGoodSelection = e.selection));
                        }),
                        (e.onChange = () => {
                            if (
                                (I.Ot.isValid(e, e.selection) ||
                                    (e.selection = (function (e) {
                                        let t;
                                        if (I.Ot.isValid(e, e.lastGoodSelection)) t = e.lastGoodSelection;
                                        else {
                                            let n = I.VW.end(e, []);
                                            t = { anchor: n, focus: n };
                                        }
                                        return t;
                                    })(e)),
                                null != e.selection)
                            ) {
                                let t,
                                    n,
                                    [l, i] = I.ZF.edges(e.selection),
                                    r = !1;
                                for (
                                    ;
                                    null != l && null != (t = I.VW.getParentVoid(e, l)) && !W.XR.includes(t[0].type);
                                )
                                    ((l = I.VW.before(e, l, { unit: "offset" })), (r = !0));
                                for (
                                    ;
                                    null != i && null != (n = I.VW.getParentVoid(e, i)) && !W.XR.includes(n[0].type);
                                )
                                    ((i = I.VW.after(e, i, { unit: "offset" })), (r = !0));
                                r &&
                                    null != l &&
                                    null != i &&
                                    (I.ZF.isForward(e.selection)
                                        ? C.b.select(e, { anchor: l, focus: i })
                                        : C.b.select(e, { anchor: i, focus: l }));
                            }
                            n();
                        }),
                        e
                    );
                })(
                    (g = (function (e) {
                        let { deleteBackward: t, deleteForward: n, insertBreak: l, insertText: i } = e;
                        return (
                            (e.rendersTrailingNewline = _),
                            (e.insertBreak = () => {
                                R(e) ? i("\n") : j(e) && l();
                            }),
                            (e.insertSoftBreak = () => {
                                e.insertBreak();
                            }),
                            (e.deleteBackward = (n) => {
                                let l = I.ZF.toPoint(e.selection);
                                "line" === n && null != l && R(e) ? P(e, l, !0) : t(n);
                            }),
                            (e.deleteForward = (t) => {
                                let l = I.ZF.toPoint(e.selection);
                                "line" === t && null != l && R(e) ? P(e, l, !1) : n(t);
                            }),
                            (e.insertText = (t) => {
                                if (0 > t.indexOf("\r") && 0 > t.indexOf("\n")) return void i(t);
                                let n = t.split(/\r\n|\r|\n/);
                                R(e)
                                    ? i(n.join("\n"))
                                    : j(e)
                                      ? y.o.withSingleEntry(e, () => {
                                            let t = !1;
                                            for (let l of n) (t && C.b.splitNodes(e, { always: !0 }), i(l), (t = !0));
                                        })
                                      : i(n.join(" "));
                            }),
                            e
                        );
                    })((g = (0, w.A)(g)))),
                )),
                f,
                m,
            )),
            (e) => {
                let { newValue: t, newSelection: n } = e;
                return p(g, "undo", { value: t, selection: n });
            },
        )));
}
