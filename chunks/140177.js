var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(235599),
    o = n(442433),
    u = n(267102),
    c = n(676279),
    d = n(723702),
    h = n(856383),
    f = n(334604),
    m = n(253400),
    p = n(408018),
    g = n(186306),
    x = n(654821),
    S = n(35277),
    E = n(339200),
    y = n(238943),
    A = n(249431),
    C = n(652215),
    I = n(809067),
    b = n(165648);
class v extends i.PureComponent {
    containerRef = i.createRef();
    state;
    constructor(e) {
        (super(e),
            (this.renderElement = this.renderElement.bind(this)),
            (this.renderLeaf = this.renderLeaf.bind(this)),
            (this.handleOnChange = this.handleOnChange.bind(this)),
            (this.handleKeyDown = this.handleKeyDown.bind(this)),
            (this.handleKeyUp = this.handleKeyUp.bind(this)),
            (this.handleBeforeInput = this.handleBeforeInput.bind(this)),
            (this.handleCompositionStart = this.handleCompositionStart.bind(this)),
            (this.handleCompositionEnd = this.handleCompositionEnd.bind(this)),
            (this.handleFocusCapture = this.handleFocusCapture.bind(this)),
            (this.handleBlurCapture = this.handleBlurCapture.bind(this)),
            (this.handleContextMenu = this.handleContextMenu.bind(this)),
            (this.handlePasteCapture = this.handlePasteCapture.bind(this)),
            E.VW.isEditorEmpty(e.editor)
                ? (this.state = { initialValue: (0, p.N3)().richValue, showPlaceholder: !0 })
                : (this.state = { initialValue: E.VW.richValue(e.editor), showPlaceholder: !1 }));
    }
    componentDidMount() {
        this.props.editor.events.addListener("onChange", this.handleOnChange);
    }
    componentDidUpdate(e, t, n) {
        e.editor !== this.props.editor &&
            (e.editor.events.removeListener("onChange", this.handleOnChange),
            this.props.editor.events.addListener("onChange", this.handleOnChange));
    }
    componentWillUnmount() {
        this.props.editor.events.removeListener("onChange", this.handleOnChange);
    }
    componentDidCatch(e, t) {
        (h.A.captureException(e, { extra: t }), this.setState({ initialValue: [...this.props.editor.children] }));
    }
    renderElement(e) {
        let { guildId: t, channelId: n, renderExtraElement: i, spellCheck: r } = this.props,
            { attributes: s, children: a } = e;
        "rtl" === s.dir && (s.style = { ...s.style, textAlign: "right" });
        let o = i?.(e) ?? (0, y.A)(e, t, n, r);
        return null != o ? o : (0, l.jsx)("div", { ...s, children: a });
    }
    renderLeaf(e) {
        let { editor: t, renderExtraLeaf: n } = this.props,
            { attributes: i, children: r } = e,
            s = n?.(e) ?? (0, A.A)(t, e);
        return null != s ? s : (0, l.jsx)("span", { ...i, children: r });
    }
    handleOnChange() {
        let { editor: e } = this.props,
            t = E.VW.isEditorEmpty(e) && null == e.composition;
        if (
            (t !== this.state.showPlaceholder && this.setState({ showPlaceholder: t }),
            this.props.onChange?.(E.VW.richValue(e)),
            !1 === this.props.canFocus)
        ) {
            let t = a.rL.findDocumentOrShadowRoot(e).getSelection();
            null != t && this.isSelectionPartiallyInside(t) && t?.removeAllRanges();
        }
    }
    handleKeyDown(e) {
        if (null != this.props.editor.composition) {
            (e.preventDefault(), e.stopPropagation());
            return;
        }
        this.props.onKeyDown?.(e);
    }
    handleKeyUp(e) {
        if (null != this.props.editor.composition) {
            (e.preventDefault(), e.stopPropagation());
            return;
        }
        this.props.onKeyUp?.(e);
    }
    handleBeforeInput(e) {
        let { editor: t } = this.props,
            n = a.rL.findDocumentOrShadowRoot(t).getSelection(),
            l = null != n && n.rangeCount > 0 ? n.getRangeAt(0) : null,
            i = e.getTargetRanges()[0] ?? null;
        if (null == t.composition) {
            if (
                (0, c.gm)() &&
                ("insertText" === e.inputType || "insertReplacementText" === e.inputType) &&
                (null == i && (i = l), null != i)
            ) {
                let n = E.VW.toSlateRange(t, i, { exactMatch: !1, suppressThrow: !0 });
                null != n &&
                    null != e.data &&
                    (E.ZF.isExpanded(n)
                        ? g.o.withSingleEntry(t, () => {
                              ((t.selection = n), t.deleteFragment(), t.insertText(e.data), e.preventDefault());
                          })
                        : (t.insertText(e.data), e.preventDefault()));
            }
            if (e.inputType.startsWith("deleteContent") && null != l && !l.collapsed) {
                let n = E.VW.toSlateRange(t, l, { exactMatch: !0, suppressThrow: !0 });
                null != n &&
                    E.ZF.isExpanded(n) &&
                    ((t.selection = n),
                    t.deleteFragment(e.inputType.endsWith("Backward") ? "backward" : "forward"),
                    e.preventDefault());
            }
        }
    }
    handleCompositionStart() {
        let { editor: e } = this.props,
            t = { insertedPrefix: !1, startedInsideInline: !1 };
        this.state.showPlaceholder && this.setState({ showPlaceholder: !1 });
        let n = null != e.selection && E.ZF.isCollapsed(e.selection) ? E.VW.leaf(e, e.selection.anchor.path) : null;
        if (null == n) {
            e.composition = t;
            return;
        }
        if (
            (null !=
                (null != e.selection && E.ZF.isCollapsed(e.selection)
                    ? E.VW.above(e, { at: n[1], match: (t) => E.VW.isInline(e, t), mode: "lowest" })
                    : null) && (t.startedInsideInline = !0),
            E.VW.isEditorEmpty(e))
        ) {
            (S.b.insertNodes(e, { text: "\uFEFF" }, { select: !0 }), (t.insertedPrefix = !0), (e.composition = t));
            return;
        }
        let l = a.rL.findDocumentOrShadowRoot(this.props.editor).getSelection(),
            i = (l?.rangeCount ?? 0) > 0 ? l?.getRangeAt(0) : null;
        if (null == (null != i ? E.VW.toSlateRange(e, i, { exactMatch: !0, suppressThrow: !0 }) : null) && null != i) {
            let t = E.VW.toSlateRange(e, i, { exactMatch: !1, suppressThrow: !0 });
            ((e.selection = null), null != t ? S.b.select(e, t) : S.b.select(e, E.VW.end(e, [])));
        }
        e.composition = t;
    }
    handleCompositionEnd(e) {
        let { editor: t } = this.props;
        if (null == t.composition) return;
        let { insertedPrefix: n } = t.composition;
        if (n && null != t.selection && E.ZF.isCollapsed(t.selection)) {
            let e = t.selection.anchor.path,
                n = E.AS.leaf(t, e);
            E.VW.withoutNormalizing(t, () => {
                let e = n.text.replace(/^\uFEFF/, "");
                (S.b.delete(t, { unit: "offset", distance: n.text.length, reverse: !0 }), E.VW.insertText(t, e));
            });
        }
        ((t.composition = null), this.props.onCompositionEnd?.(e));
    }
    handleFocusCapture(e) {
        let { onFocus: t } = this.props;
        t?.(e);
    }
    handleBlurCapture(e) {
        let { editor: t, onBlur: n } = this.props,
            l = e.relatedTarget,
            i = a.rL.findDocumentOrShadowRoot(this.props.editor),
            r = i.getElementById("textarea-context"),
            s = i.getElementById("slate-toolbar");
        if (null != l && !(0, x.hasDomParent)(l, r) && !(0, x.hasDomParent)(l, s)) {
            let e = a.rL.findDocumentOrShadowRoot(t).getSelection();
            null != e && this.isSelectionEscaping(e) && e.removeAllRanges();
        }
        n?.(e);
    }
    isSelectionPartiallyInside(e) {
        let t = this.containerRef.current;
        if (null != e && null != t)
            for (let n = e.rangeCount - 1; n >= 0; n--) {
                let l = e.getRangeAt(n),
                    i = l.startContainer,
                    r = l.endContainer,
                    s = l.startOffset,
                    a = l.endOffset;
                if ((0, x.hasDomParent)(i, t) || (!(0, x.isDOMRangeCollapsed)(i, s, r, a) && (0, x.hasDomParent)(r, t)))
                    return !0;
            }
        return !1;
    }
    isSelectionEscaping(e) {
        let t = this.containerRef.current,
            n = !1,
            l = !1;
        if (null != e && null != t)
            for (let i = e.rangeCount - 1; i >= 0; i--) {
                let r = e.getRangeAt(i),
                    s = r.startContainer,
                    a = r.endContainer,
                    o = r.startOffset,
                    u = r.endOffset;
                if ((0, x.hasDomParent)(s, t)) {
                    if (l) return !0;
                    n = !0;
                } else {
                    if (n) return !0;
                    l = !0;
                }
                if (!(0, x.isDOMRangeCollapsed)(s, o, a, u))
                    if ((0, x.hasDomParent)(s, t)) {
                        if (l) return !0;
                        n = !0;
                    } else {
                        if (n) return !0;
                        l = !0;
                    }
            }
        return !1;
    }
    handleContextMenu(e) {
        let { editor: t } = this.props,
            i = e.pageY,
            r = window.innerHeight;
        if (d.isPlatformEmbedded) {
            let s = (0, u.zd)();
            (0, o.L3)(
                e,
                async () => {
                    let { default: e } = await Promise.all([
                            n.e(300867),
                            n.e(458273),
                            n.e(414591),
                            n.e(896804),
                            n.e(752516),
                            n.e(431917),
                            n.e(556025),
                        ]).then(n.bind(n, 194400)),
                        i = m.Ay.clipboardHasMixedContent();
                    return (n) =>
                        (0, l.jsx)(e, {
                            ...n,
                            editor: t,
                            text: E.VW.getSelectedText(t, !0),
                            clipboardHasMixedContent: i,
                        });
                },
                {
                    align: null != i && null != r && i < r / 2 ? "top" : "bottom",
                    enableSpellCheck: s === C.BRT.APP || (0, f.GG)(),
                    repositionOnContentChange: !0,
                },
            );
        } else blur();
    }
    handlePasteCapture(e) {
        let { editor: t, onPaste: n, readOnly: l } = this.props;
        (n?.(e),
            e.isDefaultPrevented() ||
                e.isPropagationStopped() ||
                l ||
                (t.insertData(e.clipboardData), e.preventDefault(), e.stopPropagation()));
    }
    render() {
        let {
            editor: e,
            className: t,
            containerClassName: n,
            canFocus: i,
            autoFocus: r,
            placeholder: o,
            decorate: u,
            "aria-multiline": c = !0,
            channelId: d,
            guildId: h,
            onChange: f,
            onFocus: m,
            onBlur: p,
            onKeyDown: g,
            onKeyUp: x,
            renderExtraElement: S,
            renderExtraLeaf: E,
            ...y
        } = this.props;
        return (0, l.jsxs)("div", {
            ref: this.containerRef,
            className: n,
            children: [
                this.state.showPlaceholder
                    ? (0, l.jsx)("div", {
                          className: s()(I.q, t),
                          "aria-hidden": !0,
                          "data-slate-placeholder": "true",
                          children: o,
                      })
                    : null,
                (0, l.jsx)(a.A, {
                    editor: e,
                    value: [...this.state.initialValue],
                    children: (0, l.jsx)(a.Fo, {
                        ...y,
                        className: s()(b.PT, I.E, t),
                        decorate: u,
                        renderElement: this.renderElement,
                        renderLeaf: this.renderLeaf,
                        onFocusCapture: this.handleFocusCapture,
                        onBlurCapture: this.handleBlurCapture,
                        onContextMenu: this.handleContextMenu,
                        onKeyDown: this.handleKeyDown,
                        onKeyUp: this.handleKeyUp,
                        onDOMBeforeInput: this.handleBeforeInput,
                        onCompositionStart: this.handleCompositionStart,
                        onCompositionEnd: this.handleCompositionEnd,
                        onPasteCapture: this.handlePasteCapture,
                        autoFocus: r && !1 !== i,
                        autoComplete: "off",
                        autoCorrect: "off",
                        "data-can-focus": !1 !== i,
                        "aria-label": o,
                        "aria-multiline": c,
                    }),
                }),
            ],
        });
    }
}
n.d(t, {}, { A: v });
