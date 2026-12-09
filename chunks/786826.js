var t = l(477900),
    a = l(582128),
    r = l(503698),
    i = l.n(r),
    s = l(719442),
    u = l(235599),
    o = l(855986),
    d = l(821609),
    c = l(265872),
    g = l(15626),
    v = l(559106),
    f = l(452027),
    h = l(281595),
    p = l(355622),
    b = l(408018),
    m = l(186306),
    A = l(140177),
    I = l(323350),
    y = l(135261),
    C = l(35277),
    k = l(339200),
    x = l(702483),
    N = l(490682),
    j = l(306749),
    P = l(375499),
    E = l(298737),
    w = l(267102),
    R = l(413599),
    S = l(253932),
    D = l(95701),
    L = l(652215),
    M = l(551483),
    T = l(307731),
    G = l(569622),
    O = l(465410),
    B = l(736541);
let V = (0, D.createChannelRecord)({ id: "1", type: L.rbe.DM });
function _(e) {
    let { editor: n, pickerIntention: l } = e,
        r = (0, o.bG)([R.A], () => R.A.theme),
        i = a.useRef(null),
        s = a.useCallback(
            (e, l) => {
                let { emoji: t, willClose: a } = e;
                (null != t &&
                    (!(function (e, n) {
                        let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                            t = n.animated ? "a" : "",
                            a = n.originalName ?? n.name ?? "",
                            r = `:${n.name}:`,
                            i = null != n.id ? `<${t}:${a.replace(/:/g, "")}:${n.id}>` : null,
                            s = k.VW.areStylesDisabled(e) || null == i ? r : i;
                        m.o.withSingleEntry(e, () => {
                            C.b.insertText(e, s + (l ? " " : ""));
                        });
                    })(n, t, a),
                    k.VW.focus(n)),
                    a && l());
            },
            [n],
        ),
        u = a.useCallback(
            (e) => {
                let { closePopout: n } = e;
                return (0, t.jsx)(d.N, {
                    theme: r,
                    children: (e) =>
                        (0, t.jsx)("div", {
                            className: e,
                            children: (0, t.jsx)(E.A, {
                                location: "user_profile_rich_text_area",
                                persistSearch: !0,
                                closePopout: n,
                                onSelectEmoji: (e) => {
                                    let { emoji: l, willClose: t } = e;
                                    return s({ emoji: l, willClose: t }, n);
                                },
                                pickerIntention: l,
                            }),
                        }),
                });
            },
            [s, l, r],
        );
    return (0, t.jsx)("div", {
        className: G.S0,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, t.jsx)(c.Y, {
            targetElementRef: i,
            renderPopout: u,
            position: "top",
            animation: c.Y.Animation.NONE,
            align: "right",
            children: (e, n) => {
                let { isShown: l } = n;
                return (0, t.jsx)(P.A, { ...e, ref: i, active: l, tabIndex: 0, className: G.Z8 });
            },
        }),
    });
}
function z(e) {
    let {
            editor: n,
            placeholder: l,
            readOnly: r,
            autoFocus: s,
            required: o,
            pickerIntention: d,
            onChangeValue: c,
            onKeyDown: f,
            onFocus: h,
            onBlur: p,
            ariaLabelledByProp: b,
        } = e,
        m = a.useContext(g._),
        I = m?.errorMessageId != null,
        k = a.useRef(null),
        j = a.useRef(null),
        P = a.useCallback(() => n, [n]),
        E = a.useCallback((e) => [...(0, N.A)(n, e, void 0), ...(0, x.A)(n, e)], [n]);
    return (
        a.useEffect(() => {
            let e = j.current;
            if (null != e)
                return (
                    e.ownerDocument.addEventListener("scroll", n, { capture: !0 }),
                    () => e.ownerDocument.removeEventListener("scroll", n, { capture: !0 })
                );
            function n(n) {
                n.target.contains(e) && k.current?.hide();
            }
        }, []),
        (0, t.jsxs)(t.Fragment, {
            children: [
                (0, t.jsx)(y.A, { ref: k, getSlateEditor: P, containerRef: j }),
                (0, t.jsx)(v.vN, {
                    children: (0, t.jsxs)("div", {
                        className: i()(G.I6, B["body-sm/normal"]),
                        "data-error": I || void 0,
                        "data-disabled": r || void 0,
                        children: [
                            (0, t.jsx)("div", {
                                ref: j,
                                className: i()(G.XG, O.yL),
                                onMouseDown: (e) => {
                                    e.target === e.currentTarget &&
                                        (e.preventDefault(), C.b.resetSelectionToEditorEnd(n), u.rL.focus(n));
                                },
                                onScroll: () => k.current?.hide(),
                                children: (0, t.jsx)(A.A, {
                                    id: m?.controlId,
                                    containerClassName: G.RZ,
                                    className: G.EN,
                                    editor: n,
                                    placeholder: l,
                                    readOnly: r,
                                    canFocus: !r,
                                    autoFocus: s,
                                    decorate: E,
                                    onChange: c,
                                    onKeyDown: f,
                                    onFocus: h,
                                    onBlur: p,
                                    "aria-labelledby": b ?? m?.labelId,
                                    "aria-describedby": m?.describedById,
                                    "aria-errormessage": m?.errorMessageId,
                                    "aria-invalid": I || void 0,
                                    "aria-required": o || void 0,
                                }),
                            }),
                            !r && (0, t.jsx)(_, { editor: n, pickerIntention: d }),
                        ],
                    }),
                }),
            ],
        })
    );
}
l.d(
    n,
    {},
    {
        f: function (e) {
            let {
                    value: n,
                    placeholder: l,
                    minLength: r,
                    maxLength: i,
                    autoFocus: o = !1,
                    error: d,
                    emojiPickerIntention: c = T.EmojiIntention.CHAT,
                    editorRef: g,
                    onChange: v,
                    onKeyDown: m,
                    onFocus: A,
                    onBlur: y,
                    "aria-labelledby": k,
                    ...x
                } = e,
                N = (function (e) {
                    let n = a.useContext(w.Ay),
                        l = S.SI.useSetting(),
                        [t] = a.useState(() => {
                            let t = (0, s.ie)();
                            return (
                                (t.children = (0, b.x7)(e)),
                                (t.selection = { anchor: M.K, focus: M.K }),
                                (0, j.a)({
                                    editor: t,
                                    chatInputType: p.oU.GENERIC_RICH_TEXTAREA,
                                    channel: V,
                                    windowContext: n,
                                    previewMarkdown: l,
                                    updateState: (e, n, l) => {
                                        let { value: t, selection: a } = l;
                                        (void 0 !== t && (e.children = t),
                                            null != a && (e.selection = a),
                                            e.onChange());
                                    },
                                }),
                                t
                            );
                        });
                    return (
                        a.useLayoutEffect(() => {
                            t.onChange();
                        }, [t]),
                        a.useEffect(() => {
                            t.previewMarkdown !== l && ((t.previewMarkdown = l), t.onChange());
                        }, [t, l]),
                        t
                    );
                })(n),
                [P, E] = a.useState(n);
            a.useImperativeHandle(
                g,
                () => ({
                    focus(e) {
                        (C.b.resetSelectionToEditorEnd(N), u.rL.toDOMNode(N, N).focus(e));
                    },
                    blur() {
                        u.rL.toDOMNode(N, N).blur();
                    },
                }),
                [N],
            );
            let { fieldProps: R } = (0, f.n)(x),
                { disabled: D, required: L } = R,
                {
                    setShouldValidate: G,
                    errorMessage: O,
                    hasError: B,
                } = (0, h.Y)({ validateOn: "change", error: d, value: P, minLength: r, maxLength: i }),
                _ = a.useRef(P);
            _.current = P;
            let F = a.useCallback(
                (e) => {
                    let n = (0, I.WO)(e, { mode: "raw" });
                    n !== _.current && (E(n), G(!0), v?.(n));
                },
                [v, G],
            );
            return (
                a.useEffect(() => {
                    n !== _.current &&
                        ((N.children = (0, b.x7)(n)), (N.selection = { anchor: M.K, focus: M.K }), N.onChange(), E(n));
                }, [n, N]),
                (0, t.jsx)(f.D, {
                    ...R,
                    errorMessage: B ? O : void 0,
                    children: (0, t.jsx)(z, {
                        editor: N,
                        placeholder: l,
                        readOnly: D,
                        autoFocus: o,
                        required: L,
                        pickerIntention: c,
                        onChangeValue: F,
                        onKeyDown: m,
                        onFocus: A,
                        onBlur: y,
                        ariaLabelledByProp: k,
                    }),
                })
            );
        },
    },
);
