(n.d(t, { A: () => eD }), n(321073), n(323874), n(14289), n(35956));
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(435558),
    o = n.n(a),
    u = n(607399),
    c = n(465532),
    d = n(608299),
    h = n(23658),
    m = n(155718),
    f = n(861382),
    p = n(94221),
    g = n(626584),
    x = n(274652),
    S = n(522602),
    E = n(234320),
    y = n(453771),
    C = n(741394),
    A = n(355622),
    I = n(408018),
    b = n(579940),
    v = n(734057),
    N = n(218461),
    k = n(531685),
    T = n(365971);
function j(e) {
    let t = N.Ay.getChannelIdsForWindowId(e)[0];
    return null == t ? null : (v.A.getChannel(t) ?? null);
}
var _ = n(826745),
    R = n(442433),
    w = n(721768),
    O = n(555424),
    P = n(723702),
    M = n(677134),
    L = n(652215),
    D = n(650583);
let U = /(\t|\s)/;
class V extends i.PureComponent {
    _ref;
    state = { nextSelection: -1 };
    componentDidMount() {
        (Promise.resolve().then(() => {
            let { value: e } = this.props;
            this._ref?.setSelection(e.length, e.length);
        }),
            null != f.A.getActiveCommand(this.props.channel.id) &&
                w.Gf({ channelId: this.props.channel.id, command: null, section: null }));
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
            "aria-expanded": m,
            "aria-activedescendant": f,
        } = this.props;
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(E.EG, { event: L.jej.GLOBAL_CLIPBOARD_PASTE, handler: this.handleGlobalPaste }),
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
                    "aria-expanded": m,
                    "aria-activedescendant": f,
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
            e.key === D.dh.ENTER &&
            !e.shiftKey &&
            !this.hasOpenCodeBlock() &&
            (!this.props.disableEnterToSubmit || e.ctrlKey)
        )
            return (e.preventDefault(), this.props.onSubmit(this.props.value));
    };
    handleKeyDown = (e) => {
        switch (e.which) {
            case L.Ks6.ARROW_DOWN:
                this.props.moveSelection(1) && e.preventDefault();
                break;
            case L.Ks6.N:
                e.ctrlKey && this.props.moveSelection(1) && e.preventDefault();
                break;
            case L.Ks6.ARROW_UP:
                this.props.moveSelection(-1) && e.preventDefault();
                break;
            case L.Ks6.P:
                e.ctrlKey && this.props.moveSelection(-1) && e.preventDefault();
                break;
            case L.Ks6.TAB:
            case L.Ks6.ENTER:
                this.handleTabOrEnterDown(e);
        }
        let { onKeyDown: t } = this.props;
        t?.(e);
    };
    handleTabOrEnterDown(e) {
        (e.key === D.dh.TAB && this.props.onTab()) || (e.key === D.dh.ENTER && this.props.onEnter(e))
            ? (e.preventDefault(), e.stopPropagation())
            : e.key === D.dh.ESCAPE
              ? (e.preventDefault(), e.stopPropagation(), this.props.hideAutocomplete())
              : e.key === D.dh.TAB &&
                this.hasOpenCodeBlock() &&
                (e.preventDefault(), e.stopPropagation(), this.insertText("	", void 0, !1));
    }
    handleKeyUp = (e) => {
        switch (e.key) {
            case D.dh.ARROW_RIGHT:
            case D.dh.ARROW_LEFT:
            case D.dh.HOME:
            case D.dh.END:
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
        P.isPlatformEmbedded &&
            (0, R.L3)(
                e,
                async () => {
                    let { default: e } = await Promise.all([n.e(431917), n.e(342312)]).then(n.bind(n, 216603));
                    return (t) => (0, l.jsx)(e, { ...t, text: (0, M.u)() });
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
    F = n(146849),
    B = n(152959),
    G = n(505668),
    K = n(235599),
    H = n(123292),
    z = n(238943),
    q = n(249431),
    Q = n(883112),
    $ = n(30488),
    Z = n(759537),
    Y = n(792996),
    X = n(106972),
    J = n(165648);
let ee = i.createContext(!1);
function et(e) {
    let t = i.useContext(ee),
        n = (0, K.cQ)();
    return !t || n ? (0, z.A)(e, void 0, void 0, void 0) : (0, l.jsx)(en, { ...e });
}
function en(e) {
    let { editor: t, element: n, attributes: i, decorations: r, children: a } = e,
        o = (0, Q.A)(n.parsed),
        u = Object.entries(r?.[0] ?? {})
            .filter((e) => {
                let [t, n] = e;
                return !0 === n && t in q.Y;
            })
            .map((e) => {
                let [t] = e;
                return q.Y[t];
            });
    return (0, l.jsxs)("span", {
        ...i,
        className: s()(X.S0, X.Cj, u),
        contentEditable: !1,
        children: [
            (0, l.jsx)("span", {
                className: J.vE,
                children: (0, l.jsx)(H.Q, {
                    text: o,
                    textVariant: "body-md/normal",
                    variant: "secondary",
                    "aria-label": Y.intl.formatToPlainString(Z.default.YdICLA, { date: n.parsed.full }),
                    "aria-haspopup": "dialog",
                    onMouseDown: (e) => {
                        (e.preventDefault(), e.stopPropagation());
                    },
                    onKeyDown: (e) => {
                        ("Enter" === e.key || " " === e.key) && e.stopPropagation();
                    },
                    onKeyUp: (e) => e.stopPropagation(),
                    onClick: (e) => {
                        (e.stopPropagation(), (0, $.A)(t, K.rL.findPath(t, n), n.parsed));
                    },
                }),
            }),
            a,
        ],
    });
}
var el = n(188567),
    ei = n(317681),
    er = n(186306),
    es = n(140177),
    ea = n(323350),
    eo = n(35277),
    eu = n(339200),
    ec = n(702483),
    ed = n(490682),
    eh = n(818948);
let em = [];
var ef = n(68059),
    ep = n(284009),
    eg = n.n(ep),
    ex = n(277683),
    eS = n(2368),
    eE = n(551483);
function ey(e, t) {
    let n = f.A.getActiveCommand(e.id),
        l = n?.options?.find((e) => e.name === t.optionName);
    return null != l && (l.type !== m.n4.STRING || l?.choices != null || l?.autocomplete);
}
function eC(e, t, n, l) {
    let i = eu.VW.areStylesDisabled(e) || null == n ? t : n;
    er.o.withSingleEntry(e, () => {
        eo.b.insertText(e, l ? i + " " : i);
    });
}
var eA = n(113001),
    eI = n(770178),
    eb = n(856383);
let ev = { enabled: !0, fireOnMount: !0, fireOnDepsChange: !0 };
function eN(e) {
    try {
        return eu.VW.toDOMNode(e, e);
    } catch (t) {
        let e = Error(`Unable to find Slate EditorDOMNode: ${t.message}`);
        return ((e.stack = t.stack), eb.A.captureException(e), null);
    }
}
var ek = n(870748),
    eT = n(855986),
    ej = n(31717);
let e_ = (e) => {
    let t,
        { channelId: n, element: r, attributes: a, children: o } = e,
        u = (0, K.f7)(),
        c = (0, K.zL)(),
        d = (0, K.RV)(),
        { optionType: h, errored: p } = (0, eT.cf)(
            [f.A],
            () => ({
                optionType: f.A.getOption(n, r.optionName)?.type,
                errored: f.A.getOptionState(n, r.optionName)?.lastValidationResult?.success !== !0,
            }),
            [n, r.optionName],
        ),
        g = (0, eT.bG)([S.A], () => S.A.getUpload(n, r.optionName, ej.C.SlashCommand), [n, r.optionName]),
        x = s()(X.S0, X.xP, { [X.t$]: c && u, [X.$2]: (!c || !u) && p }),
        E = i.useCallback(() => {
            eu.VW.isVoid(d, r) || eo.b.selectCommandOption(d, r.optionName, !0);
        }, [d, r]);
    return (
        (t =
            h === m.n4.ATTACHMENT
                ? g?.filename != null
                    ? (0, l.jsxs)("span", {
                          className: s()(X._K, X.dU),
                          contentEditable: !1,
                          children: [g.filename, o],
                      })
                    : (0, l.jsxs)("span", {
                          className: s()(X._K, X.ZI),
                          contentEditable: !1,
                          children: [Y.intl.string(Y.t.GRdFni), o],
                      })
                : (0, l.jsx)("span", { className: X._K, children: o })),
        (0, l.jsxs)("span", {
            ...a,
            className: x,
            children: [
                (0, l.jsxs)("span", {
                    className: X.gA,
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
function eR(e) {
    let { element: t, attributes: n, children: i } = e,
        r = (0, K.f7)(),
        a = (0, K.zL)(),
        o = s()(X.S0, X.xP, X.Bz, { [X.t$]: a && r, [X.$2]: t.error }),
        u = (0, l.jsx)("span", { className: X._K, children: i });
    return (0, l.jsxs)("span", {
        ...n,
        className: o,
        children: [
            (0, l.jsxs)("span", { className: X.gA, contentEditable: !1, children: ["@game", "\u200B"] }),
            u,
            (0, l.jsx)("span", { contentEditable: !1, children: "\u200B" }),
        ],
    });
}
function ew(e) {
    let { element: t, attributes: n, children: i } = e,
        r = (0, K.f7)(),
        a = (0, K.zL)(),
        o = s()(X.S0, X.xP, X.Bz, { [X.t$]: a && r, [X.$2]: t.error }),
        u = t.children[t.children.length - 1],
        c = null != u && eu.l5.isText(u) && u.text.endsWith("\n"),
        d = (0, l.jsxs)("span", {
            className: X._K,
            children: [i, c ? (0, l.jsx)("span", { className: X.Nx, contentEditable: !1 }) : null],
        });
    return (0, l.jsxs)("span", {
        ...n,
        className: o,
        children: [
            (0, l.jsxs)("span", { className: X.gA, contentEditable: !1, children: ["@time", "\u200B"] }),
            d,
            (0, l.jsx)("span", { contentEditable: !1, children: "\u200B" }),
        ],
    });
}
var eO = n(183531);
function eP(e) {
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
            disabled: C,
            submitting: I,
            placeholder: b,
            required: v,
            textAreaPaddingClassName: N,
            onChange: k,
            onPaste: T,
            onResize: j,
            onFocus: _,
            onBlur: R,
            onKeyDown: w,
            onKeyUp: P,
            onTab: M,
            onEnter: U,
            onSpace: V,
            onSubmit: H,
            onSubmitFailure: z,
            maybeShowAutocomplete: q,
            hideAutocomplete: Q,
            moveSelection: $,
            spellcheckEnabled: Z,
            canUseCommands: J,
            disableAutoFocus: en,
            disableEnterToSubmit: ep,
            allowNewLines: eb,
            "aria-owns": eT,
            "aria-expanded": ej,
            "aria-haspopup": eP,
            "aria-activedescendant": eM,
            "aria-controls": eL,
            "aria-invalid": eD,
            "aria-describedby": eU,
            "aria-labelledby": eV,
            "aria-autocomplete": eW,
        } = d,
        eF = i.useRef(null),
        eB = i.useRef(null),
        eG = i.useRef(!0),
        eK = i.useRef(!0),
        eH = C || I,
        ez = G.A.useConfig({ location: "SlateChannelTextArea" }).enabled,
        eq = i.useCallback(
            (e, t, n) => {
                let { value: l, selection: i } = n,
                    r = eu.VW.richValue(e),
                    s = e.selection,
                    a = !1;
                if (void 0 !== l && l !== r) {
                    if (((e.children = l), "parent" === t && !e.previewMarkdown && e.chatInputType === A.oU.EDIT)) {
                        try {
                            ((e.previewMarkdown = !0), (0, eS.eF)(e, g.guild_id, g.id));
                        } finally {
                            e.previewMarkdown = !1;
                        }
                        ((0, eS.eF)(e, g.guild_id, g.id), (i = void 0));
                    }
                    ("undo" !== t && void 0 !== l && l !== r && er.o.insertEntry(e, "other", !1, r, s), (a = !0));
                }
                if ((null == i || eu.Ot.isValid(e, i) || (i = void 0), (a || !eu.Ot.isValid(e, s)) && void 0 === i)) {
                    let t = eu.VW.end(e, []);
                    i = { anchor: t, focus: t };
                }
                let o = null != i && !eu.Ot.equals(i, s);
                if (null != i && o) {
                    e.selection = i;
                    let t = er.o.currentEntry(e);
                    (null != t && (t.selection = i), (a = !0));
                }
                let u = ei.n$(e);
                if (
                    (null != u &&
                        u[0].command.id !== f.A.getActiveCommand(g.id)?.id &&
                        er.o.withMergedEntry(e, () => {
                            (0, ek.t)(e, g.id, null, !0);
                        }),
                    a)
                )
                    if ("parent" === t)
                        try {
                            ((eK.current = !1), e.onChange());
                        } finally {
                            eK.current = !0;
                        }
                    else e.onChange();
            },
            [g.id, g.guild_id],
        ),
        eQ = i.useCallback(() => {
            eG.current = !1;
        }, []),
        e$ = i.useCallback(() => {
            eG.current = !0;
        }, []),
        eZ = (0, ef.A)({ channel: g, chatInputType: p, onChangeStart: eQ, onChangeEnd: e$, updateState: eq }),
        eY = i.useCallback(
            (e, t) => {
                let n = ei.SQ(eZ, e, g.id),
                    l = ei.cd(e, g.guild_id, g.id, n, t);
                return { values: n, results: l };
            },
            [g.guild_id, g.id, eZ],
        ),
        eX = i.useCallback(() => {
            let e,
                t = eu.VW.getNodesOfType(eZ, ["gameMentionInput", "timestampMentionInput"]),
                n = null != t ? [...t] : null,
                l = J ? f.A.getActiveCommand(g.id) : null,
                i = !1;
            if (null != l && null != l.options) {
                let t = eY(l, !1);
                e = t.values;
                let n = ei
                    .O7(eZ)
                    .filter((e) => !t.results[e].success)
                    .map((e) => (l.options ?? []).find((t) => t.name === e));
                for (let e of l.options)
                    !e.required || e.name in t.values || (eo.b.insertCommandOption(eZ, e), n.push(e));
                if (n.length > 0) {
                    let e = n[0];
                    (eo.b.selectCommandOption(eZ, e.name),
                        (i = !0),
                        (0, W.zV)(L.HAw.APPLICATION_COMMAND_VALIDATION_FAILED, {
                            application_id: l?.applicationId,
                            command_id: l?.rootCommand?.id,
                            argument_type: m.n4[e?.type ?? 3],
                            is_required: e?.required,
                        }));
                }
            }
            if (null != n)
                for (let [e, t] of n)
                    (eo.b.setNodes(eZ, { error: !0 }, { at: t }), i || eo.b.select(eZ, eu.VW.end(eZ, t)), (i = !0));
            if (i) {
                (el._.dispatch(L.jej.SHAKE_APP, { duration: 200, intensity: 2 }), z?.());
                return;
            }
            H?.((0, ea.WO)(eu.VW.richValue(eZ), { mode: "raw", ignoreTrailingEmptyNodes: !0 }), l, e);
        }, [g.id, eZ, H, z, eY, J]);
    (i.useImperativeHandle(
        c,
        () => ({
            getSlateEditor: () => eZ,
            submit(e) {
                (e?.preventDefault(), eX());
            },
            focus() {
                eu.VW.focus(eZ);
            },
            blur() {
                K.rL.blur(eZ);
            },
            getCurrentWord() {
                let e = eZ.selection;
                if (null == e || !eu.Ot.isValid(eZ, e) || eu.ZF.isExpanded(e) || (0, ex.Q9)(eZ))
                    return { word: null, isAtStart: !1 };
                let [t, n] = eu.VW.node(eZ, eu.PW.parent(e.anchor.path)),
                    [l, i] = eu.VW.node(eZ, e.anchor.path),
                    r = e.anchor.offset;
                if (!eu.PW.hasPrevious(i) && eu.l5.isText(l)) {
                    let e = l.text.substring(0, r);
                    if (eu.AS.isType(t, "applicationCommand") && r < t.command.displayName.length + 2)
                        return { word: e, isAtStart: !0 };
                }
                let s = "",
                    a = !1;
                for (;;) {
                    if (--r < 0) {
                        if (!eu.PW.hasPrevious(i)) {
                            a = !0;
                            break;
                        }
                        [l, i] = eu.VW.node(eZ, eu.PW.previous(i));
                    }
                    if (!eu.l5.isText(l)) break;
                    let e = l.text[r];
                    if (eE.ug.test(e)) break;
                    s = e + s;
                }
                let o = s,
                    u = e.anchor.offset,
                    [c] = eu.VW.node(eZ, e.anchor.path);
                for (; eu.l5.isText(c) && !(u >= c.text.length);) {
                    let e = c.text[u];
                    if (eE.ug.test(e)) break;
                    ((o += e), u++);
                }
                let d = (0, O.h3)(s, o);
                return {
                    word: d.word,
                    fullWord: d.fullWord,
                    isAtStart: !d.didTrimPrefix && a && eu.PW.isFirstEditorBlock(n),
                };
            },
            getFirstText: () => eu.VW.getFirstText(eZ)?.text ?? "",
            getCurrentCommandOption() {
                let e = ei.M3(eZ);
                return null == e ? null : e[0].optionName;
            },
            getCurrentCommandOptionValue() {
                let e = ei.M3(eZ);
                if (null == e) return [];
                let t = f.A.getActiveCommand(g.id),
                    n = t?.options?.find((t) => t.name === e[0].optionName);
                return null == n ? [] : ei.FV(eZ, n, e[0], g.id);
            },
            getCommandOptionValues() {
                let e = f.A.getActiveCommand(g.id);
                return null == e ? {} : ei.SQ(eZ, e, g.id);
            },
            insertText(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                    n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                er.o.withSingleEntry(eZ, () => {
                    let l = ei.M3(eZ),
                        i = null != l && ey(g, l[0]);
                    if (
                        (null != t && i && (eo.b.removeInlineChildren(eZ, l), (n = !1)),
                        eC(eZ, e, t, n),
                        null != t && i)
                    ) {
                        let e = ei.n$(eZ);
                        if (((l = eu.cv.updateElement(eZ, l)), null != e)) {
                            let t = eu.cv.markdown(e[0], g.guild_id);
                            (0, eS.lE)(eZ, l, g.id, t) && (l = eu.cv.updateElement(eZ, l));
                        }
                        (ei.ke(eZ, g.guild_id, g.id, eu.cv.updateElement(eZ, l), !1), eo.b.selectNextCommandOption(eZ));
                    }
                });
            },
            insertAutocomplete(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                    { addSpace: n = !0, replaceFullWord: l = !1 } =
                        arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                er.o.withSingleEntry(eZ, () => {
                    let i = ei.M3(eZ),
                        r = null != i && ey(g, i[0]);
                    if (r) (eo.b.removeInlineChildren(eZ, i), (n = !1));
                    else {
                        let { word: e, fullWord: t } = this.getCurrentWord();
                        (null != e &&
                            e.length > 0 &&
                            eo.b.delete(eZ, { distance: e.length, unit: "character", reverse: !0 }),
                            l &&
                                null != e &&
                                null != t &&
                                t.length - e.length > 0 &&
                                eo.b.delete(eZ, { distance: t.length - e.length, unit: "character" }));
                    }
                    (eC(eZ, e, t, n), r && eo.b.selectNextCommandOption(eZ));
                });
            },
            insertInlineAutocompleteInput(e) {
                er.o.withSingleEntry(eZ, () => {
                    let { word: t } = this.getCurrentWord();
                    (null != t &&
                        t.length > 0 &&
                        eo.b.delete(eZ, { distance: t.length, unit: "character", reverse: !0 }),
                        eo.b.insertNodes(eZ, [{ type: e, children: [{ text: "" }] }]));
                });
            },
            replaceInlineAutocompleteInput(e, t, n) {
                er.o.withSingleEntry(eZ, () => {
                    var t, l, i;
                    let r = eu.VW.getSelectedParentOfType(eZ, [e]);
                    (eg()(null != r, `Cannot replace inline input of type ${e} when none is selected`),
                        eo.b.removeNodes(eZ, { at: r[1] }),
                        (t = eZ),
                        (l = n),
                        (i = !0),
                        er.o.withSingleEntry(t, () => {
                            eo.b.insertText(t, i ? l + " " : l);
                        }));
                });
            },
            insertEmoji(e) {
                let { emoji: t, addSpace: n = !1 } = e;
                er.o.withSingleEntry(eZ, () => {
                    let e = t.animated ? "a" : "",
                        l = t.originalName ?? t.name ?? "";
                    eC(eZ, `:${t.name}:`, null != t.id ? `<${e}:${l.replace(/:/g, "")}:${t.id}>` : null, n);
                });
            },
        }),
        [eZ, g, eX],
    ),
        (t = i.useRef(null)),
        (n = i.useRef(null)),
        (r = i.useRef(null)),
        i.useLayoutEffect(() => {
            ((n.current = eN(eZ)),
                null == n.current &&
                    null == r.current &&
                    (r.current = setTimeout(() => {
                        n.current = eN(eZ);
                    }, 100)));
        }, [eZ]),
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
            t.current !== l && (null != eF.current && (eF.current.style.height = `${l}px`), (t.current = l), j?.(l));
        }, [eF, j])),
        (0, eI.g)(n, a, [a, eZ, j], ev),
        i.useLayoutEffect(() => {
            let e = K.rL.findDocumentOrShadowRoot(eZ).defaultView;
            if (e?.ResizeObserver == null) return;
            let n = eN(eZ);
            null != n && ((t.current = n.offsetHeight), j?.(t.current));
        }, [eF, eZ, j]));
    let { handleKeyDown: eJ, handleKeyUp: e0 } = (function (e) {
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
                moveSelection: m,
            } = e;
            return {
                handleKeyDown: i.useCallback(
                    (e) => {
                        switch (e.which) {
                            case L.Ks6.ARROW_UP:
                                if (m(-1)) return void e.preventDefault();
                                break;
                            case L.Ks6.ARROW_DOWN:
                                if (m(1)) return void e.preventDefault();
                                break;
                            case L.Ks6.P:
                                if ((0, eA.j)(e, { ctrl: !0 }) && m(-1)) return void e.preventDefault();
                                break;
                            case L.Ks6.N:
                                if ((0, eA.j)(e, { ctrl: !0 }) && m(1)) return void e.preventDefault();
                                break;
                            case L.Ks6.ESCAPE:
                                h?.();
                                break;
                            case L.Ks6.TAB:
                                if ((0, eA.j)(e, {}) && a?.()) {
                                    (e.preventDefault(), e.stopPropagation());
                                    return;
                                }
                                if (null != f.A.getActiveCommand(n.id)) {
                                    (e.preventDefault(),
                                        e.stopPropagation(),
                                        e.shiftKey
                                            ? eo.b.selectPreviousCommandOption(t)
                                            : eo.b.selectNextCommandOption(t));
                                    return;
                                }
                                break;
                            case L.Ks6.ENTER:
                                if ((0, eA.j)(e, {}) && o?.(e)) {
                                    (e.preventDefault(), e.stopPropagation());
                                    return;
                                }
                                break;
                            case L.Ks6.SPACE:
                                if ((0, eA.j)(e, {}) && u?.()) {
                                    (e.preventDefault(), e.stopPropagation());
                                    return;
                                }
                        }
                        if (t.onKeyDown?.(e) === !0) {
                            (e.preventDefault(), e.stopPropagation());
                            return;
                        }
                        (e.key !== D.dh.ENTER ||
                            ((e.altKey || e.shiftKey || (l && !e.ctrlKey) || (0, ex.Q9)(t)) && c) ||
                            (e.preventDefault(), e.stopPropagation(), d()),
                            r?.(e));
                    },
                    [c, n.id, l, t, h, m, o, r, u, a, d],
                ),
                handleKeyUp: i.useCallback(
                    (e) => {
                        s?.(e);
                    },
                    [s],
                ),
            };
        })({
            editor: eZ,
            channel: g,
            disableEnterToSubmit: ep,
            onKeyDown: w,
            onKeyUp: P,
            onTab: M,
            onEnter: U,
            onSpace: V,
            allowNewLines: eb,
            submit: eX,
            hideAutocomplete: Q,
            moveSelection: $,
        }),
        { handlePaste: e1, handleGlobalPaste: e2 } =
            ((o = i.useCallback(
                (e) => {
                    if (eH) return !0;
                    if (!0 === e.defaultPrevented) return !1;
                    let t = T(e);
                    return (t && (e.preventDefault(), e.stopPropagation()), t);
                },
                [eH, T],
            )),
            (u = i.useCallback(
                (e) => {
                    let { event: t } = e;
                    o(t) ||
                        (t.preventDefault(),
                        t.stopPropagation(),
                        null != t.clipboardData && (eZ.insertData(t.clipboardData), eu.VW.focus(eZ)));
                },
                [eZ, o],
            )),
            { handlePaste: o, handleGlobalPaste: u }),
        e5 = i.useCallback(
            (e) => {
                q?.();
            },
            [q],
        ),
        e3 = i.useCallback(
            (e) => {
                e !== eB.current ? eK.current && k?.(null, (0, ea.WO)(e, { mode: "raw" }), e) : eK.current && q();
            },
            [q, k],
        );
    (i.useLayoutEffect(() => {
        eG.current && ((eB.current = h), eq(eZ, "parent", { value: h }));
    }, [eZ, h, eq]),
        i.useEffect(() => {
            function e() {
                let e = f.A.getActiveCommand(g.id) ?? null;
                null !== e && null != e.options && eY(e, !0);
            }
            return (S.A.addChangeListener(e), () => S.A.removeChangeListener(e));
        }, [g, eZ, eY]));
    let e6 = (0, F.I2)({ location: "SlateChannelTextArea" }).enabled,
        e8 = (0, B.n9)(e6),
        e7 = i.useCallback(
            (e) => [
                ...(e6
                    ? e8
                        ? ((function (e, t) {
                              let n = (0, eh.p0)(e);
                              if (null == n) return null;
                              if (eu.VW.areStylesDisabled(e)) return em;
                              let [, l] = t,
                                  i = 1 === l.length ? n.blocks[l[0]] : null;
                              return null == i ? em : (0, ed.B)(e, l, i.serializedChildren, i.entries);
                          })(eZ, e) ?? [])
                        : []
                    : (0, ed.A)(eZ, e, g.guild_id)),
                ...(0, ec.A)(eZ, e),
                ...(function (e, t) {
                    if (eu.VW.areStylesDisabled(e)) return [];
                    let [n, l] = t,
                        i = [];
                    if (!eu.l5.isText(n)) return i;
                    let [r] = eu.VW.node(e, eu.PW.parent(l));
                    return (
                        eu.AS.isType(r, "applicationCommand") &&
                            n === r.children[0] &&
                            i.push({
                                anchor: { path: l, offset: 0 },
                                focus: { path: l, offset: 0 + r.command.displayName.length + 1 },
                                commandName: !0,
                            }),
                        i
                    );
                })(eZ, e),
            ],
            [eZ, g, e6, e8],
        ),
        e4 = i.useCallback(
            (e) => {
                if ("timestamp" === e.element.type)
                    return (0, l.jsx)(et, { ...e, element: e.element, editor: eZ }, g.id);
                let t = (function (e, t, n) {
                    let { attributes: i, children: r, element: s } = t;
                    switch (s.type) {
                        case "applicationCommand":
                            let a = f.A.getActiveCommand(n),
                                o = 0,
                                u = 0;
                            if (null != a && a.id === s.command.id) {
                                let t = ei.O7(e);
                                for (let e of a.options ?? []) t.includes(e.name) ? u++ : o++;
                            }
                            let c = {};
                            if (o > 0) {
                                let e;
                                ((e =
                                    u > 0
                                        ? Y.intl.formatToPlainString(Y.t.BP8N0K, { count: o })
                                        : Y.intl.formatToPlainString(Y.t.lziVC9, { count: o })),
                                    (c["data-trailing-placeholder"] = e));
                            }
                            return (0, l.jsx)("div", { className: X.uB, ...i, ...c, children: r });
                        case "applicationCommandOption":
                            return (0, l.jsx)(e_, { attributes: i, channelId: n, element: s, children: r });
                        default:
                            return null;
                    }
                })(eZ, e, g.id);
                return (
                    null == t &&
                        (t = (function (e) {
                            let { attributes: t, children: n, element: i } = e;
                            return "gameMentionInput" === i.type
                                ? (0, l.jsx)(eR, { attributes: t, element: i, children: n })
                                : null;
                        })(e)),
                    null == t &&
                        (t = (function (e) {
                            let { attributes: t, children: n, element: i } = e;
                            return "timestampMentionInput" === i.type
                                ? (0, l.jsx)(ew, { attributes: t, element: i, children: n })
                                : null;
                        })(e)),
                    t
                );
            },
            [g.id, eZ],
        ),
        e9 = i.useCallback(
            (e) =>
                (function (e) {
                    let { attributes: t, children: n, leaf: i, text: r } = e;
                    if (i.commandName) {
                        let e = s()(X.p6, { [X.BI]: "" === r.text });
                        return (0, l.jsx)("span", { ...t, className: e, spellCheck: !1, children: n });
                    }
                    return null;
                })(e),
            [],
        );
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(E.EG, { event: L.jej.GLOBAL_CLIPBOARD_PASTE, handler: e2 }),
            (0, l.jsx)("div", {
                ref: eF,
                className: s()(x, eO.pC),
                children: (0, l.jsx)(ee.Provider, {
                    value: ez,
                    children: (0, l.jsx)(es.A, {
                        id: y,
                        editor: eZ,
                        channelId: g.id,
                        guildId: g.guild_id,
                        className: s()(eO.gf, N),
                        placeholder: b,
                        readOnly: eH,
                        spellCheck: Z,
                        autoFocus: !en,
                        canFocus: !C,
                        onChange: e3,
                        onFocus: _,
                        onBlur: R,
                        onClick: e5,
                        onPaste: e1,
                        onKeyDown: eJ,
                        onKeyUp: e0,
                        decorate: e7,
                        renderExtraElement: e4,
                        renderExtraLeaf: e9,
                        "aria-owns": eT,
                        "aria-haspopup": eP,
                        "aria-expanded": ej,
                        "aria-activedescendant": eM,
                        "aria-controls": eL,
                        "aria-labelledby": eV,
                        "aria-describedby": eU,
                        "aria-invalid": eD,
                        "aria-autocomplete": eW,
                        "aria-required": v,
                    }),
                }),
            }),
        ],
    });
}
var eM = n(495088);
new g.A("ChannelEditor.tsx");
let eL = function () {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
};
class eD extends i.Component {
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
            ((e = this.props.useSlate ? this.props.textValue : (0, ea.WO)(this.props.richValue, { mode: "plain" })),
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
    focus = () => {
        this._focusBlurQueue?.then(() => {
            this.setState({ focused: !0 }, () => {
                let e = this.ref.current;
                null != e && e.focus();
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
        return e && !n ? (l ? "" : Y.intl.string(Y.t.IYKTTc)) : t;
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
                useSlate: m,
                spellcheckEnabled: f,
                useNewSlashCommands: p,
                canOnlyUseTextCommands: g,
                className: x,
                id: S,
                required: y,
                maxCharacterCount: C,
                allowNewLines: I,
                "aria-describedby": b,
                "aria-labelledby": v,
                accessibilityLabel: N,
                showValueWhenDisabled: k,
            } = this.props,
            { submitting: T, popup: j } = this.state,
            _ = {
                channel: d,
                className: s()(x, eM.Tg, { [eM.w5]: m, [eM.Rr]: n || T }),
                id: S,
                placeholder: this.getPlaceholder(),
                required: y,
                accessibilityLabel: N,
                disabled: n || !1,
                submitting: T,
                isEdit: h === A.oU.EDIT,
                onFocus: this.handleFocus,
                onBlur: this.handleBlur,
                onPaste: this.handlePaste,
                onTab: this.handleTab,
                onEnter: this.handleEnter,
                onSpace: this.handleSpace,
                moveSelection: this.handleMoveSelection,
                maybeShowAutocomplete: this.maybeShowAutocomplete,
                hideAutocomplete: this.hideAutocomplete,
                allowNewLines: I,
                onChange: i,
                onResize: a,
                onKeyDown: r,
                onSubmit: o,
                textAreaPaddingClassName: s()({
                    [eM.H$]: h === A.oU.CREATE_FORUM_POST,
                    [eM.g_]: h === A.oU.CUSTOM_GIFT,
                    [eM.Yg]: h === A.oU.USER_PROFILE,
                    [eM.$$]: h === A.oU.OVERLAY_INLINE_REPLY,
                }),
                spellcheckEnabled: f,
                useNewSlashCommands: p,
                disableAutoFocus: u.Fr || (h.disableAutoFocus ?? !1),
                disableEnterToSubmit: h.submit?.disableEnterToSubmit ?? !1,
                "aria-controls": j.id ?? void 0,
                "aria-haspopup": "listbox",
                "aria-expanded": null !== j.id || void 0,
                "aria-activedescendant": j.activeDescendant ?? void 0,
                "aria-invalid": e.length > C,
                "aria-describedby": b,
                "aria-labelledby": v,
                "aria-autocomplete": "list",
            },
            R = m
                ? (0, l.jsx)(eP, {
                      ref: this.ref,
                      ..._,
                      type: h,
                      value: n && !k ? this._emptyRichValue : t,
                      canUseCommands: h.commands?.enabled,
                      canOnlyUseTextCommands: g,
                      onSubmitFailure: c,
                  })
                : (0, l.jsx)(V, { ref: this.ref, ..._, value: n && !k ? "" : e });
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(E.EG, { event: L.jej.INSERT_TEXT, handler: this.handleInsertText }),
                (0, l.jsx)(E.EG, { event: L.jej.CLEAR_TEXT, handler: this.handleClearText }),
                R,
            ],
        });
    }
    handleSaveCurrentText = (e) => {
        let { textValue: t } = this.props,
            n = (0, p.I)(f.A.getActiveCommand(e), t);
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
                                        null != n && n.length > 0 && (e = (0, C.kh)(n));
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
        return (eL(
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
                  (0, h.openUploadError)({ title: Y.intl.string(Y.t.azO1Pe), help: Y.intl.string(Y.t["Koklr/"]) }),
              !1)
            : (e.preventDefault(),
              e.stopPropagation(),
              this.saveCurrentText(),
              !(function (e) {
                  if (null == s) return;
                  let t = f.A.getActiveCommand(p.id);
                  if (null == t) return s(e, p, o.drafts.type, { requireConfirm: !0, origin: "clipboard" });
                  let n = o.drafts.commandType ?? o.drafts.type,
                      l = null,
                      i = f.A.getActiveOption(p.id);
                  null !=
                      (l =
                          i?.type === m.n4.ATTACHMENT
                              ? i
                              : t.options?.find((e) => {
                                    if (e.type === m.n4.ATTACHMENT) return null == S.A.getUpload(p.id, e.name, n);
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
