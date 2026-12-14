(n.d(t, { A: () => eB }), n(321073), n(323874), n(14289), n(35956));
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(435558),
    o = n.n(a),
    u = n(607399),
    c = n(465532),
    d = n(608299),
    h = n(16407),
    f = n(155718),
    m = n(861382),
    p = n(94221),
    g = n(626584),
    x = n(274652),
    S = n(522602),
    E = n(234320),
    y = n(453771),
    A = n(741394),
    C = n(355622),
    I = n(408018),
    b = n(579940),
    v = n(734057),
    N = n(217366),
    k = n(531685),
    T = n(365971);
function j(e) {
    let t = N.Ay.getChannelIdsForWindowId(e)[0];
    return null == t ? null : (v.A.getChannel(t) ?? null);
}
var _ = n(826745),
    R = n(442433),
    P = n(721768),
    O = n(555424),
    w = n(723702),
    L = n(677134),
    D = n(652215),
    M = n(650583);
let U = /(\t|\s)/;
class V extends i.PureComponent {
    _ref;
    state = { nextSelection: -1 };
    componentDidMount() {
        (Promise.resolve().then(() => {
            let { value: e } = this.props;
            this._ref?.setSelection(e.length, e.length);
        }),
            null != m.A.getActiveCommand(this.props.channel.id) &&
                P.Gf({ channelId: this.props.channel.id, command: null, section: null }));
    }
    componentDidUpdate(e, t) {
        this.state.nextSelection !== t.nextSelection &&
            null != this._ref &&
            this._ref.setSelection(this.state.nextSelection, this.state.nextSelection);
    }
    getCurrentWord() {
        let e = this._ref;
        if (null == e) return { word: null, fullWord: null, isAtStart: !1 };
        let { value: t } = this.props;
        if (0 === t.trim().length) return { word: null, fullWord: null, isAtStart: !1 };
        let n = e.selectionStart,
            l = e.selectionEnd;
        for (; n > 0 && !U.test(t[n - 1]);) n--;
        let i = e.selectionEnd;
        for (; i < t.length && !U.test(t[i]);) i++;
        let r = (0, O.h3)(t.slice(n, l), t.slice(n, i));
        return { word: r.word, fullWord: r.fullWord, isAtStart: 0 === n && !r.didTrimPrefix };
    }
    focus = () => {
        let { _ref: e } = this;
        null != e && e.focus();
    };
    blur() {
        let { _ref: e } = this;
        null != e && e.blur();
    }
    submit(e) {
        return (e?.preventDefault(), this.props.onSubmit(this.props.value));
    }
    insertAutocomplete(e, t) {
        let { addSpace: n = !0, replaceFullWord: l = !1 } =
                arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            { word: i, fullWord: r } = this.getCurrentWord();
        if (null == i) this.insertText(e, t, n);
        else {
            let t = this._ref;
            if (null == t) return;
            let s = t.value.slice(0, t.selectionStart - i.length),
                a = l && null != r ? r.length - i.length : 0,
                o = t.value.slice(t.selectionEnd + a);
            this._insertText(e, s, o, n);
        }
    }
    insertInlineAutocompleteInput(e) {}
    replaceInlineAutocompleteInput(e, t, n) {}
    insertText(e, t) {
        let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
            l = this._ref;
        if (null == l) return;
        let i = l.value.slice(0, l.selectionStart),
            r = l.value.slice(l.selectionEnd);
        this._insertText(e, i, r, n);
    }
    _insertText(e, t, n, l) {
        if (null == this._ref) return;
        l && (e += " ");
        let i = t + e + n,
            { onChange: r } = this.props;
        r?.(null, i, (0, I.x7)(i));
        let s = t.length + e.length;
        this.setState({ nextSelection: s }, () => {
            this.props.maybeShowAutocomplete();
        });
    }
    hasOpenCodeBlock() {
        let e = this._ref;
        if (null == e) return !1;
        let t = this.props.value.slice(0, e.selectionStart).match(/```/g);
        return null != t && t.length > 0 && t.length % 2 != 0;
    }
    render() {
        let {
            value: e,
            disabled: t,
            placeholder: n,
            required: i,
            onResize: r,
            className: a,
            id: o,
            submitting: u,
            textAreaPaddingClassName: c,
            spellcheckEnabled: d,
            "aria-controls": h,
            "aria-expanded": f,
            "aria-activedescendant": m,
        } = this.props;
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(E.EG, { event: D.jej.GLOBAL_CLIPBOARD_PASTE, handler: this.handleGlobalPaste }),
                (0, l.jsx)(_.y, {
                    ref: this.handleSetRef,
                    className: s()(a, c),
                    id: o,
                    rows: 1,
                    fontWidthEstimate: 6,
                    placeholder: n,
                    disabled: t || u,
                    required: i,
                    onChange: this.handleOnChange,
                    onResize: r,
                    onKeyPress: this.handleKeyPress,
                    onKeyDown: this.handleKeyDown,
                    onKeyUp: this.handleKeyUp,
                    onFocus: this.props.onFocus,
                    onBlur: this.props.onBlur,
                    onPaste: this.handlePaste,
                    onClick: this.handleClick,
                    onContextMenu: this.handleContextMenu,
                    value: t ? "" : e,
                    tabIndex: 0,
                    spellCheck: d,
                    "aria-controls": h,
                    "aria-expanded": f,
                    "aria-activedescendant": m,
                    "aria-haspopup": "listbox",
                    "aria-autocomplete": "list",
                    "aria-multiline": !0,
                }),
            ],
        });
    }
    handleSetRef = (e) => {
        this._ref = e;
    };
    handleKeyPress = (e) => {
        if (
            e.key === M.dh.ENTER &&
            !e.shiftKey &&
            !this.hasOpenCodeBlock() &&
            (!this.props.disableEnterToSubmit || e.ctrlKey)
        )
            return (e.preventDefault(), this.props.onSubmit(this.props.value));
    };
    handleKeyDown = (e) => {
        switch (e.which) {
            case D.Ks6.ARROW_DOWN:
                this.props.moveSelection(1) && e.preventDefault();
                break;
            case D.Ks6.N:
                e.ctrlKey && this.props.moveSelection(1) && e.preventDefault();
                break;
            case D.Ks6.ARROW_UP:
                this.props.moveSelection(-1) && e.preventDefault();
                break;
            case D.Ks6.P:
                e.ctrlKey && this.props.moveSelection(-1) && e.preventDefault();
                break;
            case D.Ks6.TAB:
            case D.Ks6.ENTER:
                this.handleTabOrEnterDown(e);
        }
        let { onKeyDown: t } = this.props;
        t?.(e);
    };
    handleTabOrEnterDown(e) {
        (e.key === M.dh.TAB && this.props.onTab()) || (e.key === M.dh.ENTER && this.props.onEnter(e))
            ? (e.preventDefault(), e.stopPropagation())
            : e.key === M.dh.ESCAPE
              ? (e.preventDefault(), e.stopPropagation(), this.props.hideAutocomplete())
              : e.key === M.dh.TAB &&
                this.hasOpenCodeBlock() &&
                (e.preventDefault(), e.stopPropagation(), this.insertText("	", void 0, !1));
    }
    handleKeyUp = (e) => {
        switch (e.key) {
            case M.dh.ARROW_RIGHT:
            case M.dh.ARROW_LEFT:
            case M.dh.HOME:
            case M.dh.END:
                this.props.maybeShowAutocomplete();
        }
        let { onKeyUp: t } = this.props;
        t?.(e);
    };
    handleGlobalPaste = (e) => {
        let { event: t } = e;
        this.handlePaste(t) || this.focus();
    };
    handlePaste = (e) => {
        let t = this.props.onPaste(e);
        return (t && e.preventDefault(), t);
    };
    handleClick = () => {
        this.props.maybeShowAutocomplete();
    };
    handleContextMenu = (e) => {
        w.isPlatformEmbedded &&
            (0, R.L3)(
                e,
                async () => {
                    let { default: e } = await Promise.all([n.e(431917), n.e(342312)]).then(n.bind(n, 216603));
                    return (t) => (0, l.jsx)(e, { ...t, text: (0, L.u)() });
                },
                { align: "bottom", enableSpellCheck: !0 },
            );
    };
    handleOnChange = (e) => {
        let { onChange: t, allowNewLines: n } = this.props,
            l = e.currentTarget.value,
            i = n ? l : l.replace("\n", "");
        t?.(e, i, (0, I.x7)(i));
    };
    insertEmoji(e) {
        let { emoji: t, addSpace: n = !1 } = e;
        this.insertText(`:${t.name}:`, void 0, n);
    }
    getFirstText() {
        return this.props.value;
    }
}
var W = n(149468),
    F = n(249431),
    B = n(854442),
    G = n(492428),
    K = n(973431),
    H = n(106972),
    z = n(146849),
    q = n(152959),
    Q = n(505668),
    $ = n(235599),
    Z = n(123292),
    X = n(238943),
    Y = n(883112),
    J = n(30488),
    ee = n(759537),
    et = n(146587),
    en = n(165648);
let el = i.createContext(!1);
function ei(e) {
    let t = i.useContext(el),
        n = (0, $.cQ)();
    return !t || n ? (0, X.A)(e, void 0, void 0, void 0) : (0, l.jsx)(er, { ...e });
}
function er(e) {
    let { editor: t, element: n, attributes: i, decorations: r, children: a } = e,
        o = (0, Y.A)(n.parsed),
        u = Object.entries(r?.[0] ?? {})
            .filter((e) => {
                let [t, n] = e;
                return !0 === n && t in F.Y;
            })
            .map((e) => {
                let [t] = e;
                return F.Y[t];
            });
    return (0, l.jsxs)("span", {
        ...i,
        className: s()(H.S0, H.Cj, u),
        contentEditable: !1,
        children: [
            (0, l.jsx)("span", {
                className: en.vE,
                children: (0, l.jsx)(Z.Q, {
                    text: o,
                    textVariant: "body-md/normal",
                    variant: "secondary",
                    "aria-label": et.intl.formatToPlainString(ee.default.YdICLA, { date: n.parsed.full }),
                    "aria-haspopup": "dialog",
                    onMouseDown: (e) => {
                        (e.preventDefault(), e.stopPropagation());
                    },
                    onKeyDown: (e) => {
                        ("Enter" === e.key || " " === e.key) && e.stopPropagation();
                    },
                    onKeyUp: (e) => e.stopPropagation(),
                    onClick: (e) => {
                        (e.stopPropagation(), (0, J.A)(t, $.rL.findPath(t, n), n.parsed));
                    },
                }),
            }),
            a,
        ],
    });
}
var es = n(203982),
    ea = n(317681),
    eo = n(186306),
    eu = n(140177),
    ec = n(323350),
    ed = n(35277),
    eh = n(339200),
    ef = n(741441);
let em = [];
var ep = n(702483),
    eg = n(490682),
    ex = n(818948);
let eS = [];
var eE = n(306749),
    ey = n(284009),
    eA = n.n(ey),
    eC = n(277683),
    eI = n(2368),
    eb = n(551483);
function ev(e, t) {
    let n = m.A.getActiveCommand(e.id),
        l = n?.options?.find((e) => e.name === t.optionName);
    return null != l && (l.type !== f.n4.STRING || l?.choices != null || l?.autocomplete);
}
function eN(e, t, n, l) {
    let i = eh.VW.areStylesDisabled(e) || null == n ? t : n;
    eo.o.withSingleEntry(e, () => {
        ed.b.insertText(e, l ? i + " " : i);
    });
}
var ek = n(113001),
    eT = n(770178),
    ej = n(856383);
let e_ = { enabled: !0, fireOnMount: !0, fireOnDepsChange: !0 };
function eR(e) {
    try {
        return eh.VW.toDOMNode(e, e);
    } catch (t) {
        let e = Error(`Unable to find Slate EditorDOMNode: ${t.message}`);
        return ((e.stack = t.stack), ej.A.captureException(e), null);
    }
}
var eP = n(870748),
    eO = n(855986),
    ew = n(31717);
let eL = (e) => {
    let t,
        { channelId: n, element: r, attributes: a, children: o } = e,
        u = (0, $.f7)(),
        c = (0, $.zL)(),
        d = (0, $.RV)(),
        { optionType: h, errored: p } = (0, eO.cf)(
            [m.A],
            () => ({
                optionType: m.A.getOption(n, r.optionName)?.type,
                errored: m.A.getOptionState(n, r.optionName)?.lastValidationResult?.success !== !0,
            }),
            [n, r.optionName],
        ),
        g = (0, eO.bG)([S.A], () => S.A.getUpload(n, r.optionName, ew.C.SlashCommand), [n, r.optionName]),
        x = s()(H.S0, H.xP, { [H.t$]: c && u, [H.$2]: (!c || !u) && p }),
        E = i.useCallback(() => {
            eh.VW.isVoid(d, r) || ed.b.selectCommandOption(d, r.optionName, !0);
        }, [d, r]);
    return (
        (t =
            h === f.n4.ATTACHMENT
                ? g?.filename != null
                    ? (0, l.jsxs)("span", {
                          className: s()(H._K, H.dU),
                          contentEditable: !1,
                          children: [g.filename, o],
                      })
                    : (0, l.jsxs)("span", {
                          className: s()(H._K, H.ZI),
                          contentEditable: !1,
                          children: [et.intl.string(et.t.GRdFni), o],
                      })
                : (0, l.jsx)("span", { className: H._K, children: o })),
        (0, l.jsxs)("span", {
            ...a,
            className: x,
            children: [
                (0, l.jsxs)("span", {
                    className: H.gA,
                    contentEditable: !1,
                    onClick: E,
                    children: [r.optionDisplayName, "\u200B"],
                }),
                t,
                (0, l.jsx)("span", { contentEditable: !1, children: "\u200B" }),
            ],
        })
    );
};
function eD(e) {
    let { element: t, attributes: n, children: i } = e,
        r = (0, $.f7)(),
        a = (0, $.zL)(),
        o = s()(H.S0, H.xP, H.Bz, { [H.t$]: a && r, [H.$2]: t.error }),
        u = (0, l.jsx)("span", { className: H._K, children: i });
    return (0, l.jsxs)("span", {
        ...n,
        className: o,
        children: [
            (0, l.jsxs)("span", { className: H.gA, contentEditable: !1, children: ["@game", "\u200B"] }),
            u,
            (0, l.jsx)("span", { contentEditable: !1, children: "\u200B" }),
        ],
    });
}
function eM(e) {
    let { element: t, attributes: n, children: i } = e,
        r = (0, $.f7)(),
        a = (0, $.zL)(),
        o = s()(H.S0, H.xP, H.Bz, { [H.t$]: a && r, [H.$2]: t.error }),
        u = t.children[t.children.length - 1],
        c = null != u && eh.l5.isText(u) && u.text.endsWith("\n"),
        d = (0, l.jsxs)("span", {
            className: H._K,
            children: [i, c ? (0, l.jsx)("span", { className: H.Nx, contentEditable: !1 }) : null],
        });
    return (0, l.jsxs)("span", {
        ...n,
        className: o,
        children: [
            (0, l.jsxs)("span", { className: H.gA, contentEditable: !1, children: ["@time", "\u200B"] }),
            d,
            (0, l.jsx)("span", { contentEditable: !1, children: "\u200B" }),
        ],
    });
}
var eU = n(183531);
function eV(e) {
    let t,
        n,
        r,
        a,
        o,
        u,
        { ref: c, ...d } = e,
        {
            value: h,
            type: p,
            channel: g,
            className: x,
            id: y,
            disabled: A,
            submitting: I,
            placeholder: b,
            required: v,
            textAreaPaddingClassName: N,
            onChange: k,
            onPaste: T,
            onResize: j,
            onFocus: _,
            onBlur: R,
            onKeyDown: P,
            onKeyUp: w,
            onTab: L,
            onEnter: U,
            onSpace: V,
            onSubmit: Z,
            onSubmitFailure: X,
            maybeShowAutocomplete: Y,
            hideAutocomplete: J,
            moveSelection: ee,
            spellcheckEnabled: en,
            canUseCommands: er,
            disableAutoFocus: ey,
            disableEnterToSubmit: ej,
            allowNewLines: eO,
            highlightOverflowAfter: ew,
            "aria-owns": eV,
            "aria-expanded": eW,
            "aria-haspopup": eF,
            "aria-activedescendant": eB,
            "aria-controls": eG,
            "aria-invalid": eK,
            "aria-describedby": eH,
            "aria-labelledby": ez,
            "aria-autocomplete": eq,
        } = d,
        eQ = i.useRef(null),
        e$ = i.useRef(null),
        eZ = i.useRef(!0),
        eX = i.useRef(!0),
        eY = A || I,
        eJ = Q.A.useConfig({ location: "SlateChannelTextArea" }).enabled,
        e0 = i.useCallback(
            (e, t, n) => {
                let { value: l, selection: i } = n,
                    r = eh.VW.richValue(e),
                    s = e.selection,
                    a = !1;
                if (void 0 !== l && l !== r) {
                    if (((e.children = l), "parent" === t && !e.previewMarkdown && e.chatInputType === C.oU.EDIT)) {
                        try {
                            ((e.previewMarkdown = !0), (0, eI.eF)(e, g.guild_id, g.id));
                        } finally {
                            e.previewMarkdown = !1;
                        }
                        ((0, eI.eF)(e, g.guild_id, g.id), (i = void 0));
                    }
                    ("undo" !== t && void 0 !== l && l !== r && eo.o.insertEntry(e, "other", !1, r, s), (a = !0));
                }
                if ((null == i || eh.Ot.isValid(e, i) || (i = void 0), (a || !eh.Ot.isValid(e, s)) && void 0 === i)) {
                    let t = eh.VW.end(e, []);
                    i = { anchor: t, focus: t };
                }
                let o = null != i && !eh.Ot.equals(i, s);
                if (null != i && o) {
                    e.selection = i;
                    let t = eo.o.currentEntry(e);
                    (null != t && (t.selection = i), (a = !0));
                }
                let u = ea.n$(e);
                if (
                    (null != u &&
                        u[0].command.id !== m.A.getActiveCommand(g.id)?.id &&
                        eo.o.withMergedEntry(e, () => {
                            (0, eP.t)(e, g.id, null, !0);
                        }),
                    a)
                )
                    if ("parent" === t)
                        try {
                            ((eX.current = !1), e.onChange());
                        } finally {
                            eX.current = !0;
                        }
                    else e.onChange();
            },
            [g.id, g.guild_id],
        ),
        e1 = i.useCallback(() => {
            eZ.current = !1;
        }, []),
        e2 = i.useCallback(() => {
            eZ.current = !0;
        }, []),
        e5 = (0, eE.A)({ channel: g, chatInputType: p, onChangeStart: e1, onChangeEnd: e2, updateState: e0 }),
        e8 = i.useCallback(
            (e, t) => {
                let n = ea.SQ(e5, e, g.id),
                    l = ea.cd(e, g.guild_id, g.id, n, t);
                return { values: n, results: l };
            },
            [g.guild_id, g.id, e5],
        ),
        e3 = i.useCallback(() => {
            let e,
                t = eh.VW.getNodesOfType(e5, ["gameMentionInput", "timestampMentionInput"]),
                n = null != t ? [...t] : null,
                l = er ? m.A.getActiveCommand(g.id) : null,
                i = !1;
            if (null != l && null != l.options) {
                let t = e8(l, !1);
                e = t.values;
                let n = ea
                    .O7(e5)
                    .filter((e) => !t.results[e].success)
                    .map((e) => (l.options ?? []).find((t) => t.name === e));
                for (let e of l.options)
                    !e.required || e.name in t.values || (ed.b.insertCommandOption(e5, e), n.push(e));
                if (n.length > 0) {
                    let e = n[0];
                    (ed.b.selectCommandOption(e5, e.name),
                        (i = !0),
                        (0, W.zV)(D.HAw.APPLICATION_COMMAND_VALIDATION_FAILED, {
                            application_id: l?.applicationId,
                            command_id: l?.rootCommand?.id,
                            argument_type: f.n4[e?.type ?? 3],
                            is_required: e?.required,
                        }));
                }
            }
            if (null != n)
                for (let [e, t] of n)
                    (ed.b.setNodes(e5, { error: !0 }, { at: t }), i || ed.b.select(e5, eh.VW.end(e5, t)), (i = !0));
            if (i) {
                (es._.dispatch(D.jej.SHAKE_APP, { duration: 200, intensity: 2 }), X?.());
                return;
            }
            Z?.((0, ec.WO)(eh.VW.richValue(e5), { mode: "raw", ignoreTrailingEmptyNodes: !0 }), l, e);
        }, [g.id, e5, Z, X, e8, er]);
    (i.useImperativeHandle(
        c,
        () => ({
            getSlateEditor: () => e5,
            submit(e) {
                (e?.preventDefault(), e3());
            },
            focus() {
                eh.VW.focus(e5);
            },
            blur() {
                $.rL.blur(e5);
            },
            getCurrentWord() {
                let e = e5.selection;
                if (null == e || !eh.Ot.isValid(e5, e) || eh.ZF.isExpanded(e) || (0, eC.Q9)(e5))
                    return { word: null, isAtStart: !1 };
                let [t, n] = eh.VW.node(e5, eh.PW.parent(e.anchor.path)),
                    [l, i] = eh.VW.node(e5, e.anchor.path),
                    r = e.anchor.offset;
                if (!eh.PW.hasPrevious(i) && eh.l5.isText(l)) {
                    let e = l.text.substring(0, r);
                    if (eh.AS.isType(t, "applicationCommand") && r < t.command.displayName.length + 2)
                        return { word: e, isAtStart: !0 };
                }
                let s = "",
                    a = !1;
                for (;;) {
                    if (--r < 0) {
                        if (!eh.PW.hasPrevious(i)) {
                            a = !0;
                            break;
                        }
                        [l, i] = eh.VW.node(e5, eh.PW.previous(i));
                    }
                    if (!eh.l5.isText(l)) break;
                    let e = l.text[r];
                    if (eb.ug.test(e)) break;
                    s = e + s;
                }
                let o = s,
                    u = e.anchor.offset,
                    [c] = eh.VW.node(e5, e.anchor.path);
                for (; eh.l5.isText(c) && !(u >= c.text.length);) {
                    let e = c.text[u];
                    if (eb.ug.test(e)) break;
                    ((o += e), u++);
                }
                let d = (0, O.h3)(s, o);
                return {
                    word: d.word,
                    fullWord: d.fullWord,
                    isAtStart: !d.didTrimPrefix && a && eh.PW.isFirstEditorBlock(n),
                };
            },
            getFirstText: () => eh.VW.getFirstText(e5)?.text ?? "",
            getCurrentCommandOption() {
                let e = ea.M3(e5);
                return null == e ? null : e[0].optionName;
            },
            getCurrentCommandOptionValue() {
                let e = ea.M3(e5);
                if (null == e) return [];
                let t = m.A.getActiveCommand(g.id),
                    n = t?.options?.find((t) => t.name === e[0].optionName);
                return null == n ? [] : ea.FV(e5, n, e[0], g.id);
            },
            getCommandOptionValues() {
                let e = m.A.getActiveCommand(g.id);
                return null == e ? {} : ea.SQ(e5, e, g.id);
            },
            insertText(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                    n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                eo.o.withSingleEntry(e5, () => {
                    let l = ea.M3(e5),
                        i = null != l && ev(g, l[0]);
                    if (
                        (null != t && i && (ed.b.removeInlineChildren(e5, l), (n = !1)),
                        eN(e5, e, t, n),
                        null != t && i)
                    ) {
                        let e = ea.n$(e5);
                        if (((l = eh.cv.updateElement(e5, l)), null != e)) {
                            let t = eh.cv.markdown(e[0], g.guild_id);
                            (0, eI.lE)(e5, l, g.id, t) && (l = eh.cv.updateElement(e5, l));
                        }
                        (ea.ke(e5, g.guild_id, g.id, eh.cv.updateElement(e5, l), !1), ed.b.selectNextCommandOption(e5));
                    }
                });
            },
            insertAutocomplete(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                    { addSpace: n = !0, replaceFullWord: l = !1 } =
                        arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                eo.o.withSingleEntry(e5, () => {
                    let i = ea.M3(e5),
                        r = null != i && ev(g, i[0]);
                    if (r) (ed.b.removeInlineChildren(e5, i), (n = !1));
                    else {
                        let { word: e, fullWord: t } = this.getCurrentWord();
                        (null != e &&
                            e.length > 0 &&
                            ed.b.delete(e5, { distance: e.length, unit: "character", reverse: !0 }),
                            l &&
                                null != e &&
                                null != t &&
                                t.length - e.length > 0 &&
                                ed.b.delete(e5, { distance: t.length - e.length, unit: "character" }));
                    }
                    (eN(e5, e, t, n), r && ed.b.selectNextCommandOption(e5));
                });
            },
            insertInlineAutocompleteInput(e) {
                eo.o.withSingleEntry(e5, () => {
                    let { word: t } = this.getCurrentWord();
                    (null != t &&
                        t.length > 0 &&
                        ed.b.delete(e5, { distance: t.length, unit: "character", reverse: !0 }),
                        ed.b.insertNodes(e5, [{ type: e, children: [{ text: "" }] }]));
                });
            },
            replaceInlineAutocompleteInput(e, t, n) {
                eo.o.withSingleEntry(e5, () => {
                    var t, l, i;
                    let r = eh.VW.getSelectedParentOfType(e5, [e]);
                    (eA()(null != r, `Cannot replace inline input of type ${e} when none is selected`),
                        ed.b.removeNodes(e5, { at: r[1] }),
                        (t = e5),
                        (l = n),
                        (i = !0),
                        eo.o.withSingleEntry(t, () => {
                            ed.b.insertText(t, i ? l + " " : l);
                        }));
                });
            },
            insertEmoji(e) {
                let { emoji: t, addSpace: n = !1 } = e;
                eo.o.withSingleEntry(e5, () => {
                    let e = t.animated ? "a" : "",
                        l = t.originalName ?? t.name ?? "";
                    eN(e5, `:${t.name}:`, null != t.id ? `<${e}:${l.replace(/:/g, "")}:${t.id}>` : null, n);
                });
            },
        }),
        [e5, g, e3],
    ),
        (t = i.useRef(null)),
        (n = i.useRef(null)),
        (r = i.useRef(null)),
        i.useLayoutEffect(() => {
            ((n.current = eR(e5)),
                null == n.current &&
                    null == r.current &&
                    (r.current = setTimeout(() => {
                        n.current = eR(e5);
                    }, 100)));
        }, [e5]),
        i.useEffect(() => {
            let e = r.current;
            return () => {
                null != e && clearTimeout(e);
            };
        }, []),
        (a = i.useCallback(() => {
            let e = n.current;
            if (null == e) return;
            let l = e.offsetHeight;
            t.current !== l && (null != eQ.current && (eQ.current.style.height = `${l}px`), (t.current = l), j?.(l));
        }, [eQ, j])),
        (0, eT.g)(n, a, [a, e5, j], e_),
        i.useLayoutEffect(() => {
            let e = $.rL.findDocumentOrShadowRoot(e5).defaultView;
            if (e?.ResizeObserver == null) return;
            let n = eR(e5);
            null != n && ((t.current = n.offsetHeight), j?.(t.current));
        }, [eQ, e5, j]));
    let { handleKeyDown: e6, handleKeyUp: e4 } = (function (e) {
            let {
                editor: t,
                channel: n,
                disableEnterToSubmit: l,
                onKeyDown: r,
                onKeyUp: s,
                onTab: a,
                onEnter: o,
                onSpace: u,
                allowNewLines: c,
                submit: d,
                hideAutocomplete: h,
                moveSelection: f,
            } = e;
            return {
                handleKeyDown: i.useCallback(
                    (e) => {
                        switch (e.which) {
                            case D.Ks6.ARROW_UP:
                                if (f(-1)) return void e.preventDefault();
                                break;
                            case D.Ks6.ARROW_DOWN:
                                if (f(1)) return void e.preventDefault();
                                break;
                            case D.Ks6.P:
                                if ((0, ek.j)(e, { ctrl: !0 }) && f(-1)) return void e.preventDefault();
                                break;
                            case D.Ks6.N:
                                if ((0, ek.j)(e, { ctrl: !0 }) && f(1)) return void e.preventDefault();
                                break;
                            case D.Ks6.ESCAPE:
                                h?.();
                                break;
                            case D.Ks6.TAB:
                                if ((0, ek.j)(e, {}) && a?.()) {
                                    (e.preventDefault(), e.stopPropagation());
                                    return;
                                }
                                if (null != m.A.getActiveCommand(n.id)) {
                                    (e.preventDefault(),
                                        e.stopPropagation(),
                                        e.shiftKey
                                            ? ed.b.selectPreviousCommandOption(t)
                                            : ed.b.selectNextCommandOption(t));
                                    return;
                                }
                                break;
                            case D.Ks6.ENTER:
                                if ((0, ek.j)(e, {}) && o?.(e)) {
                                    (e.preventDefault(), e.stopPropagation());
                                    return;
                                }
                                break;
                            case D.Ks6.SPACE:
                                if ((0, ek.j)(e, {}) && u?.()) {
                                    (e.preventDefault(), e.stopPropagation());
                                    return;
                                }
                        }
                        if (t.onKeyDown?.(e) === !0) {
                            (e.preventDefault(), e.stopPropagation());
                            return;
                        }
                        (e.key !== M.dh.ENTER ||
                            ((e.altKey || e.shiftKey || (l && !e.ctrlKey) || (0, eC.Q9)(t)) && c) ||
                            (e.preventDefault(), e.stopPropagation(), d()),
                            r?.(e));
                    },
                    [c, n.id, l, t, h, f, o, r, u, a, d],
                ),
                handleKeyUp: i.useCallback(
                    (e) => {
                        s?.(e);
                    },
                    [s],
                ),
            };
        })({
            editor: e5,
            channel: g,
            disableEnterToSubmit: ej,
            onKeyDown: P,
            onKeyUp: w,
            onTab: L,
            onEnter: U,
            onSpace: V,
            allowNewLines: eO,
            submit: e3,
            hideAutocomplete: J,
            moveSelection: ee,
        }),
        { handlePaste: e7, handleGlobalPaste: e9 } =
            ((o = i.useCallback(
                (e) => {
                    if (eY) return !0;
                    if (!0 === e.defaultPrevented) return !1;
                    let t = T(e);
                    return (t && (e.preventDefault(), e.stopPropagation()), t);
                },
                [eY, T],
            )),
            (u = i.useCallback(
                (e) => {
                    let { event: t } = e;
                    o(t) ||
                        (t.preventDefault(),
                        t.stopPropagation(),
                        null != t.clipboardData && (e5.insertData(t.clipboardData), eh.VW.focus(e5)));
                },
                [e5, o],
            )),
            { handlePaste: o, handleGlobalPaste: u }),
        te = i.useCallback(
            (e) => {
                Y?.();
            },
            [Y],
        ),
        tt = i.useCallback(
            (e) => {
                e !== e$.current ? eX.current && k?.(null, (0, ec.WO)(e, { mode: "raw" }), e) : eX.current && Y();
            },
            [Y, k],
        );
    (i.useLayoutEffect(() => {
        eZ.current && ((e$.current = h), e0(e5, "parent", { value: h }));
    }, [e5, h, e0]),
        i.useEffect(() => {
            function e() {
                let e = m.A.getActiveCommand(g.id) ?? null;
                null !== e && null != e.options && e8(e, !0);
            }
            return (S.A.addChangeListener(e), () => S.A.removeChangeListener(e));
        }, [g, e5, e8]));
    let tn = (0, z.I2)({ location: "SlateChannelTextArea" }).enabled,
        tl = (0, q.n9)(tn),
        ti = i.useRef(null),
        tr = i.useCallback(
            (e) => {
                let [, t] = e;
                if (null == t) return [];
                0 === t.length &&
                    (null == e5.composition || null == ew) &&
                    (ti.current =
                        (function (e, t, n) {
                            let [, l] = t;
                            if (null == n || 0 !== l.length) return em;
                            let i = (0, ef.W)(e, n);
                            return null == i ? em : [{ ...i, characterLimitOverflow: !0 }];
                        })(e5, e, ew)[0]?.anchor ?? null);
                let n = ti.current,
                    l =
                        0 === t.length && null != n && n.offset >= 0 && eh.Ot.isValid(e5, { anchor: n, focus: n })
                            ? [{ anchor: n, focus: eh.VW.end(e5, []), characterLimitOverflow: !0 }]
                            : [];
                return [
                    ...(tn
                        ? tl
                            ? ((function (e, t) {
                                  let n = (0, ex.p0)(e);
                                  if (null == n) return null;
                                  if (eh.VW.areStylesDisabled(e)) return eS;
                                  let [, l] = t,
                                      i = 1 === l.length ? n.blocks[l[0]] : null;
                                  return null == i ? eS : (0, eg.B)(e, l, i.serializedChildren, i.entries);
                              })(e5, e) ?? [])
                            : []
                        : (0, eg.A)(e5, e, g.guild_id)),
                    ...(0, ep.A)(e5, e),
                    ...(function (e, t) {
                        if (eh.VW.areStylesDisabled(e)) return [];
                        let [n, l] = t,
                            i = [];
                        if (!eh.l5.isText(n)) return i;
                        let [r] = eh.VW.node(e, eh.PW.parent(l));
                        return (
                            eh.AS.isType(r, "applicationCommand") &&
                                n === r.children[0] &&
                                i.push({
                                    anchor: { path: l, offset: 0 },
                                    focus: { path: l, offset: 0 + r.command.displayName.length + 1 },
                                    commandName: !0,
                                }),
                            i
                        );
                    })(e5, e),
                    ...l,
                ];
            },
            [e5, g, tn, tl, ew],
        ),
        ts = i.useCallback(
            (e) => {
                if ("timestamp" === e.element.type)
                    return (0, l.jsx)(ei, { ...e, element: e.element, editor: e5 }, g.id);
                let t = (function (e, t, n) {
                    let { attributes: i, children: r, element: s } = t;
                    switch (s.type) {
                        case "applicationCommand":
                            let a = m.A.getActiveCommand(n),
                                o = 0,
                                u = 0;
                            if (null != a && a.id === s.command.id) {
                                let t = ea.O7(e);
                                for (let e of a.options ?? []) t.includes(e.name) ? u++ : o++;
                            }
                            let c = {};
                            if (o > 0) {
                                let e;
                                ((e =
                                    u > 0
                                        ? et.intl.formatToPlainString(et.t.BP8N0K, { count: o })
                                        : et.intl.formatToPlainString(et.t.lziVC9, { count: o })),
                                    (c["data-trailing-placeholder"] = e));
                            }
                            return (0, l.jsx)("div", { className: H.uB, ...i, ...c, children: r });
                        case "applicationCommandOption":
                            return (0, l.jsx)(eL, { attributes: i, channelId: n, element: s, children: r });
                        default:
                            return null;
                    }
                })(e5, e, g.id);
                return (
                    null == t &&
                        (t = (function (e) {
                            let { attributes: t, children: n, element: i } = e;
                            return "gameMentionInput" === i.type
                                ? (0, l.jsx)(eD, { attributes: t, element: i, children: n })
                                : null;
                        })(e)),
                    null == t &&
                        (t = (function (e) {
                            let { attributes: t, children: n, element: i } = e;
                            return "timestampMentionInput" === i.type
                                ? (0, l.jsx)(eM, { attributes: t, element: i, children: n })
                                : null;
                        })(e)),
                    null == t &&
                        (t = (function (e, t) {
                            let { element: n, attributes: r, children: a, decorations: o } = e;
                            if (!(0, G.R)() || "hostInlineVoid" !== n.type || !0 !== n.atomic) return null;
                            let u = Object.entries(o?.[0] ?? {})
                                    .filter((e) => {
                                        let [t, n] = e;
                                        return "anchor" !== t && "focus" !== t && !0 === n && t in F.Y;
                                    })
                                    .map((e) => {
                                        let [t] = e;
                                        return F.Y[t];
                                    }),
                                c = (0, l.jsx)("span", { children: n.raw });
                            return (0, l.jsxs)("span", {
                                ...r,
                                className: s()(H.S0, H.Cj, K.P, u),
                                contentEditable: !1,
                                children: [
                                    (0, l.jsx)(i.Suspense, {
                                        fallback: c,
                                        children: (0, l.jsx)(B.zw, { content: n.raw, channelId: t, children: c }),
                                    }),
                                    a,
                                ],
                            });
                        })(e, g.id)),
                    t
                );
            },
            [g.id, e5],
        ),
        ta = i.useCallback(
            (e) =>
                (function (e) {
                    let { attributes: t, children: n, leaf: i, text: r } = e;
                    if (i.commandName) {
                        let e = s()(H.p6, { [H.BI]: "" === r.text });
                        return (0, l.jsx)("span", { ...t, className: e, spellCheck: !1, children: n });
                    }
                    return null;
                })(e),
            [],
        ),
        to = i.useRef(null);
    i.useEffect(
        () => () => {
            null != to.current && (clearTimeout(to.current), (to.current = null));
        },
        [e5],
    );
    let tu = i.useCallback(() => {
        (null != to.current && clearTimeout(to.current),
            (to.current = setTimeout(() => {
                ((to.current = null), null == e5.composition && e5.onChange());
            }, 0)));
    }, [e5]);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(E.EG, { event: D.jej.GLOBAL_CLIPBOARD_PASTE, handler: e9 }),
            (0, l.jsx)("div", {
                ref: eQ,
                className: s()(x, eU.pC),
                children: (0, l.jsx)(el.Provider, {
                    value: eJ,
                    children: (0, l.jsx)(eu.A, {
                        id: y,
                        editor: e5,
                        channelId: g.id,
                        guildId: g.guild_id,
                        className: s()(eU.gf, N),
                        placeholder: b,
                        readOnly: eY,
                        spellCheck: en,
                        autoFocus: !ey,
                        canFocus: !A,
                        onChange: tt,
                        onFocus: _,
                        onBlur: R,
                        onClick: te,
                        onPaste: e7,
                        onKeyDown: e6,
                        onKeyUp: e4,
                        onCompositionEnd: null != ew ? tu : void 0,
                        decorate: tr,
                        renderExtraElement: ts,
                        renderExtraLeaf: ta,
                        "aria-owns": eV,
                        "aria-haspopup": eF,
                        "aria-expanded": eW,
                        "aria-activedescendant": eB,
                        "aria-controls": eG,
                        "aria-labelledby": ez,
                        "aria-describedby": eH,
                        "aria-invalid": eK,
                        "aria-autocomplete": eq,
                        "aria-required": v,
                    }),
                }),
            }),
        ],
    });
}
var eW = n(495088);
new g.A("ChannelEditor.tsx");
let eF = function () {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
};
class eB extends i.Component {
    ref = i.createRef();
    _focusBlurQueue = Promise.resolve();
    _unsubscribe;
    _initTimeoutId = null;
    _cachedEditorWindow = null;
    _emptyRichValue = (0, I.x7)("");
    constructor(e) {
        (super(e),
            (this._unsubscribe = b.Y0.subscribe((e) => {
                requestAnimationFrame(() => {
                    this.setState({ popup: e });
                });
            })),
            (this.state = { focused: !1, submitting: !1, popup: b.Y0.getState() }));
    }
    _getEditorWindow() {
        let e = this.ref?.current?.getSlateEditor?.()?.windowContext?.renderWindow;
        if (null == this._cachedEditorWindow || this._cachedEditorWindow !== e) {
            if (null != this._cachedEditorWindow && null == e) return null;
            this._cachedEditorWindow = e ?? window;
        }
        return this._cachedEditorWindow;
    }
    componentDidMount() {
        (this.props.focused && requestAnimationFrame(() => this.focus()),
            document.addEventListener("selectionchange", this.handleSelectionChange),
            window.addEventListener("beforeunload", this.handleBeforeUnload),
            (this._initTimeoutId = setTimeout(() => {
                this._getEditorWindow();
            }, 1e3)));
    }
    componentDidUpdate(e) {
        if ((this.fixFocus(e), this.props.useSlate !== e.useSlate)) {
            let e;
            ((e = this.props.useSlate ? this.props.textValue : (0, ec.WO)(this.props.richValue, { mode: "plain" })),
                this.props.onChange?.(null, e, (0, I.x7)(e)));
        } else this.props.textValue !== e.textValue && this.saveCurrentTextThrottled();
    }
    componentWillUnmount() {
        (this.saveCurrentText(),
            this._unsubscribe?.(),
            window.removeEventListener("beforeunload", this.handleBeforeUnload),
            document.removeEventListener("selectionchange", this.handleSelectionChange),
            (this._focusBlurQueue = null),
            (this._unsubscribe = null),
            (this._cachedEditorWindow = null),
            null != this._initTimeoutId && clearTimeout(this._initTimeoutId));
    }
    handleSelectionChange = () => {
        this.props.focused && this.props.onSelectionChanged(document.getSelection?.()?.toString());
    };
    focus = (e) => {
        this._focusBlurQueue?.then(() => {
            this.setState({ focused: !0 }, () => {
                let t = this.ref.current;
                null != t && (t.focus(), e?.());
            });
        });
    };
    blur() {
        let e = this.ref.current;
        null != e && e.blur();
    }
    submit(e) {
        this.ref.current?.submit(e);
    }
    insertEmoji(e) {
        let { emoji: t, willClose: n } = e,
            l = this.ref.current;
        null != t && null != l && (l.insertEmoji({ emoji: t, addSpace: n }), n && this.focus());
    }
    insertGIF(e) {
        let { textValue: t } = this.props,
            n = this.ref.current;
        null != e && null != n && ("" === t || t.endsWith(" ") || n.insertText(" ", void 0, !1), n.insertText(e.url));
    }
    insertSound(e) {
        let { textValue: t } = this.props,
            n = this.ref.current;
        null != e &&
            null != n &&
            (t.endsWith(" ") || n.insertText(" ", void 0, !1),
            n.insertText(`<sound:${e.guildId}:${e.soundId}>`, void 0, !0));
    }
    handleOuterClick() {
        this.focus();
    }
    clearValue() {
        let { channel: e, type: t } = this.props;
        (this.setState({ focused: !0, submitting: !1 }), c.A.saveDraft(e.id, "", t.drafts.type));
    }
    getCurrentWord() {
        let e = this.ref.current;
        return e?.getCurrentWord() ?? { word: null, isAtStart: !1 };
    }
    insertAutocomplete(e, t, n) {
        let l = this.ref.current;
        return l?.insertAutocomplete(e, t, n);
    }
    insertInlineAutocompleteElement(e) {
        let t = this.ref.current;
        return t?.insertInlineAutocompleteInput(e);
    }
    replaceInlineAutocompleteInput(e, t, n) {
        let l = this.ref.current;
        return l?.replaceInlineAutocompleteInput(e, t, n);
    }
    getCurrentCommandOption() {
        let e = this.ref.current;
        return e?.getCurrentCommandOption?.() ?? null;
    }
    getCurrentCommandOptionValue() {
        let e = this.ref.current;
        return e?.getCurrentCommandOptionValue?.() ?? [];
    }
    getCommandOptionValues() {
        let e = this.ref.current;
        return e?.getCommandOptionValues?.() ?? {};
    }
    getFirstText() {
        let e = this.ref.current;
        return e?.getFirstText() ?? null;
    }
    getSlateEditor() {
        let e = this.ref.current;
        return e?.getSlateEditor?.() ?? null;
    }
    fixFocus(e) {
        e.focused && !this.props.focused ? this.blur() : !e.focused && this.props.focused && this.focus();
    }
    appendText(e, t) {
        let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
        this.ref.current?.insertText(e, t, n);
    }
    saveCurrentText = (() => {
        var e = this;
        return function () {
            let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                { type: n, channel: l } = e.props;
            n.drafts.autoSave && (t && e.saveCurrentTextThrottled.cancel(), e.handleSaveCurrentText(l.id));
        };
    })();
    handleBeforeUnload = () => this.saveCurrentText();
    saveCurrentTextThrottled = o().throttle(this.saveCurrentText.bind(this, !1), 500);
    getPlaceholder() {
        let { disabled: e, placeholder: t, isPreviewing: n, showValueWhenDisabled: l } = this.props;
        return e && !n ? (l ? "" : et.intl.string(et.t.IYKTTc)) : t;
    }
    handleEnter = (e) => this.props.onEnter?.(e);
    handleTab = () => this.props.onTab?.();
    handleSpace = () => this.props.onSpace?.();
    handleMoveSelection = (e) => this.props.onMoveSelection?.(e);
    maybeShowAutocomplete = () => this.props.onMaybeShowAutocomplete?.();
    hideAutocomplete = () => this.props.onHideAutocomplete?.();
    render() {
        let {
                textValue: e,
                richValue: t,
                disabled: n,
                onChange: i,
                onKeyDown: r,
                onResize: a,
                onSubmit: o,
                onSubmitFailure: c,
                channel: d,
                type: h,
                useSlate: f,
                spellcheckEnabled: m,
                useNewSlashCommands: p,
                canOnlyUseTextCommands: g,
                className: x,
                id: S,
                required: y,
                maxCharacterCount: A,
                highlightOverflowAfter: I,
                allowNewLines: b,
                "aria-describedby": v,
                "aria-labelledby": N,
                accessibilityLabel: k,
                showValueWhenDisabled: T,
            } = this.props,
            { submitting: j, popup: _ } = this.state,
            R = {
                channel: d,
                className: s()(x, eW.Tg, { [eW.w5]: f, [eW.Rr]: n || j }),
                id: S,
                placeholder: this.getPlaceholder(),
                required: y,
                accessibilityLabel: k,
                disabled: n || !1,
                submitting: j,
                isEdit: h === C.oU.EDIT,
                onFocus: this.handleFocus,
                onBlur: this.handleBlur,
                onPaste: this.handlePaste,
                onTab: this.handleTab,
                onEnter: this.handleEnter,
                onSpace: this.handleSpace,
                moveSelection: this.handleMoveSelection,
                maybeShowAutocomplete: this.maybeShowAutocomplete,
                hideAutocomplete: this.hideAutocomplete,
                allowNewLines: b,
                onChange: i,
                onResize: a,
                onKeyDown: r,
                onSubmit: o,
                textAreaPaddingClassName: s()({
                    [eW.H$]: h === C.oU.CREATE_FORUM_POST,
                    [eW.g_]: h === C.oU.CUSTOM_GIFT,
                    [eW.Yg]: h === C.oU.USER_PROFILE,
                    [eW.$$]: h === C.oU.OVERLAY_INLINE_REPLY,
                }),
                spellcheckEnabled: m,
                useNewSlashCommands: p,
                disableAutoFocus: u.Fr || (h.disableAutoFocus ?? !1),
                disableEnterToSubmit: h.submit?.disableEnterToSubmit ?? !1,
                "aria-controls": _.id ?? void 0,
                "aria-haspopup": "listbox",
                "aria-expanded": null !== _.id || void 0,
                "aria-activedescendant": _.activeDescendant ?? void 0,
                "aria-invalid": e.length > A,
                "aria-describedby": v,
                "aria-labelledby": N,
                "aria-autocomplete": "list",
            },
            P = f
                ? (0, l.jsx)(eV, {
                      ref: this.ref,
                      ...R,
                      type: h,
                      value: n && !T ? this._emptyRichValue : t,
                      canUseCommands: h.commands?.enabled,
                      canOnlyUseTextCommands: g,
                      highlightOverflowAfter: I,
                      onSubmitFailure: c,
                  })
                : (0, l.jsx)(V, { ref: this.ref, ...R, value: n && !T ? "" : e });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(E.EG, { event: D.jej.INSERT_TEXT, handler: this.handleInsertText }),
                (0, l.jsx)(E.EG, { event: D.jej.CLEAR_TEXT, handler: this.handleClearText }),
                P,
            ],
        });
    }
    handleSaveCurrentText = (e) => {
        let { textValue: t } = this.props,
            n = (0, p.I)(m.A.getActiveCommand(e), t);
        c.A.saveDraft(e, t, this.props.type.drafts.type, n);
    };
    handleClearText = () => {
        this.props.onChange?.(null, "", (0, I.x7)(""));
    };
    handleInsertText = (e) => {
        let { plainText: t, rawText: n, addSpace: l = !1 } = e;
        this.props.disabled || (this.appendText(t, n, l), this.focus());
    };
    handleFocus = (e) => {
        let { onFocus: t } = this.props,
            { focused: n } = this.state;
        (t?.(e), n || this.setState({ focused: !0 }));
    };
    handleBlur = (e) => {
        let { onBlur: t } = this.props,
            { focused: n } = this.state;
        (t?.(e), n && this.setState({ focused: !1 }));
    };
    handlePaste = (e) => {
        let t,
            n = e.target?.ownerDocument?.defaultView,
            {
                channel: l,
                canPasteFiles: i,
                uploadPromptCharacterCount: r,
                promptToUpload: s,
                maxCharacterCount: a,
                type: o,
            } = this.props,
            u =
                null != n
                    ? (function (e) {
                          if (null == e) return null;
                          let t = (0, T.Q2)(e);
                          return null == t ? null : j(t);
                      })(n)
                    : null,
            c = null == (t = k.A.getFocusedWindowId()) ? null : j(t),
            p = !(function (e, t) {
                if (null == e || null == t) return !1;
                let n = (0, T.Q2)(e);
                return n === (0, T.Q2)(t) && null != n;
            })(n, this._getEditorWindow())
                ? (u ?? c ?? l)
                : l;
        if (null == s || (!p.isPrivate() && !i) || (p.isPrivate() && p.isManaged())) return !1;
        let { files: g, errors: E } = (function (e, t) {
            let n = [],
                l = [],
                i = null,
                r = null,
                s = [];
            for (let t of e.items)
                if ("file" === t.kind) {
                    let e = t.webkitGetAsEntry?.() ?? t.getAsEntry?.() ?? null;
                    if (null != e && !1 === e.isFile) {
                        s.push({ item: t, error: "is_directory" });
                        continue;
                    }
                    let i = t.getAsFile();
                    if (null == i) continue;
                    null != i.path && i.path.length > 0 ? n.push(i) : l.push(i);
                } else
                    "string" === t.kind &&
                        ("text/plain" === t.type && null == i
                            ? (i = t)
                            : "text/html" === t.type && null == r && (r = t));
            if (n.length > 0) return { files: n, errors: s };
            if (l.length > 0) {
                if (1 === l.length && "image/png" === l[0].type && null != r) {
                    let t = l[0],
                        n =
                            (function (e) {
                                let t = new DOMParser().parseFromString(e, "text/html").querySelector("img");
                                if (null != t) {
                                    let e;
                                    try {
                                        let { pathname: n } = new URL(t.src);
                                        null != n && n.length > 0 && (e = (0, A.kh)(n));
                                    } catch {}
                                    if (null != e && e.length > 0) return `${e}.png`;
                                }
                            })(e.getData(r.type)) ?? t.name;
                    return { files: [(0, y.VE)(t, n, t.type)], errors: s };
                }
                return { files: l, errors: s };
            }
            if (null != i && null != t) {
                let n = e.getData(i.type);
                if (n.length > t) {
                    let e = new Blob([n], { type: "text/plain" });
                    return { files: [(0, y.VE)(e, "message.txt", "text/plain")], convertedStringToFile: !0, errors: s };
                }
            }
            return { files: [], errors: s };
        })(e.clipboardData, o.uploadLongMessages ? (r ?? a) : null);
        return (eF(
            "onPaste",
            [...e.clipboardData.items].map((e) => {
                if ("file" !== e.kind) return { kind: e.kind, type: e.type };
                {
                    let t = e.getAsFile();
                    return { kind: e.kind, type: e.type, name: t?.name, path: t?.path };
                }
            }),
        ),
        0 === g.length)
            ? (null != E &&
                  E.length > 0 &&
                  (0, h.openUploadError)({ title: et.intl.string(et.t.azO1Pe), help: et.intl.string(et.t["Koklr/"]) }),
              !1)
            : (e.preventDefault(),
              e.stopPropagation(),
              this.saveCurrentText(),
              !(function (e) {
                  if (null == s) return;
                  let t = m.A.getActiveCommand(p.id);
                  if (null == t) return s(e, p, o.drafts.type, { requireConfirm: !0, origin: "clipboard" });
                  let n = o.drafts.commandType ?? o.drafts.type,
                      l = null,
                      i = m.A.getActiveOption(p.id);
                  null !=
                      (l =
                          i?.type === f.n4.ATTACHMENT
                              ? i
                              : t.options?.find((e) => {
                                    if (e.type === f.n4.ATTACHMENT) return null == S.A.getUpload(p.id, e.name, n);
                                })) &&
                      d.A.setFile({
                          channelId: p.id,
                          id: l.name,
                          draftType: n,
                          file: { id: l.name, platform: x.x.WEB, file: e[0] },
                      });
              })(g),
              this.focus(),
              !0);
    };
}
