var t = l(477900),
    i = l(582128),
    r = l(503698),
    a = l.n(r),
    s = l(719442),
    u = l(235599),
    o = l(855986),
    d = l(821609),
    c = l(265872),
    g = l(15626),
    v = l(559106),
    f = l(452027),
    p = l(281595),
    h = l(355622),
    b = l(408018),
    m = l(186306),
    A = l(140177),
    I = l(323350),
    y = l(135261),
    C = l(35277),
    k = l(339200),
    x = l(702483),
    j = l(490682),
    N = l(306749),
    P = l(375499),
    E = l(298737),
    S = l(267102),
    R = l(413599),
    w = l(253932),
    D = l(95701),
    L = l(652215),
    G = l(551483),
    T = l(307731),
    M = l(569622),
    H = l(465410),
    V = l(736541);
let O = (0, D.createChannelRecord)({ id: "1", type: L.rbe.DM });
function B(e) {
    let { editor: n, pickerIntention: l } = e,
        r = (0, o.bG)([R.A], () => R.A.theme),
        a = i.useRef(null),
        s = i.useCallback(
            (e, l) => {
                let { emoji: t, willClose: i } = e;
                (null != t &&
                    (!(function (e, n) {
                        let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                            t = n.animated ? "a" : "",
                            i = n.originalName ?? n.name ?? "",
                            r = `:${n.name}:`,
                            a = null != n.id ? `<${t}:${i.replace(/:/g, "")}:${n.id}>` : null,
                            s = k.VW.areStylesDisabled(e) || null == a ? r : a;
                        m.o.withSingleEntry(e, () => {
                            C.b.insertText(e, s + (l ? " " : ""));
                        });
                    })(n, t, i),
                    k.VW.focus(n)),
                    i && l());
            },
            [n],
        ),
        u = i.useCallback(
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
        className: M.S0,
        onMouseDown: (e) => e.preventDefault(),
        children: (0, t.jsx)(c.Y, {
            targetElementRef: a,
            renderPopout: u,
            position: "top",
            animation: c.Y.Animation.NONE,
            align: "right",
            children: (e, n) => {
                let { isShown: l } = n;
                return (0, t.jsx)(P.A, { ...e, ref: a, active: l, tabIndex: 0, className: M.Z8 });
            },
        }),
    });
}
function _(e) {
    let {
            editor: n,
            placeholder: l,
            readOnly: r,
            autoFocus: s,
            required: o,
            pickerIntention: d,
            onChangeValue: c,
            onKeyDown: f,
            onFocus: p,
            onBlur: h,
            ariaLabelledByProp: b,
        } = e,
        m = i.useContext(g._),
        I = m?.errorMessageId != null,
        k = i.useRef(null),
        N = i.useRef(null),
        P = i.useCallback(() => n, [n]),
        E = i.useCallback((e) => [...(0, j.A)(n, e, void 0), ...(0, x.A)(n, e)], [n]);
    return (
        i.useEffect(() => {
            let e = N.current;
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
                (0, t.jsx)(y.A, { ref: k, getSlateEditor: P, containerRef: N }),
                (0, t.jsx)(v.vN, {
                    children: (0, t.jsxs)("div", {
                        className: a()(M.I6, V["body-sm/normal"]),
                        "data-error": I || void 0,
                        "data-disabled": r || void 0,
                        children: [
                            (0, t.jsx)("div", {
                                ref: N,
                                className: a()(M.XG, H.yL),
                                onMouseDown: (e) => {
                                    e.target === e.currentTarget &&
                                        (e.preventDefault(), C.b.resetSelectionToEditorEnd(n), u.rL.focus(n));
                                },
                                onScroll: () => k.current?.hide(),
                                children: (0, t.jsx)(A.A, {
                                    id: m?.controlId,
                                    containerClassName: M.RZ,
                                    className: M.EN,
                                    editor: n,
                                    placeholder: l,
                                    readOnly: r,
                                    canFocus: !r,
                                    autoFocus: s,
                                    decorate: E,
                                    onChange: c,
                                    onKeyDown: f,
                                    onFocus: p,
                                    onBlur: h,
                                    "aria-labelledby": b ?? m?.labelId,
                                    "aria-describedby": m?.describedById,
                                    "aria-errormessage": m?.errorMessageId,
                                    "aria-invalid": I || void 0,
                                    "aria-required": o || void 0,
                                }),
                            }),
                            !r && (0, t.jsx)(B, { editor: n, pickerIntention: d }),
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
                    maxLength: a,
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
                j = (function (e) {
                    let n = i.useContext(S.Ay),
                        l = w.SI.useSetting(),
                        [t] = i.useState(() => {
                            let t = (0, s.ie)();
                            return (
                                (t.children = (0, b.x7)(e)),
                                (t.selection = { anchor: G.K, focus: G.K }),
                                (0, N.a)({
                                    editor: t,
                                    chatInputType: h.oU.GENERIC_RICH_TEXTAREA,
                                    channel: O,
                                    windowContext: n,
                                    previewMarkdown: l,
                                    updateState: (e, n, l) => {
                                        let { value: t, selection: i } = l;
                                        (void 0 !== t && (e.children = t),
                                            null != i && (e.selection = i),
                                            e.onChange());
                                    },
                                }),
                                t
                            );
                        });
                    return (
                        i.useLayoutEffect(() => {
                            t.onChange();
                        }, [t]),
                        i.useEffect(() => {
                            t.previewMarkdown !== l && ((t.previewMarkdown = l), t.onChange());
                        }, [t, l]),
                        t
                    );
                })(n),
                [P, E] = i.useState(n);
            i.useImperativeHandle(
                g,
                () => ({
                    focus(e) {
                        (C.b.resetSelectionToEditorEnd(j), u.rL.toDOMNode(j, j).focus(e));
                    },
                    blur() {
                        u.rL.toDOMNode(j, j).blur();
                    },
                }),
                [j],
            );
            let { fieldProps: R } = (0, f.n)(x),
                { disabled: D, required: L } = R,
                {
                    setShouldValidate: M,
                    errorMessage: H,
                    hasError: V,
                } = (0, p.Y)({ validateOn: "change", error: d, value: P, minLength: r, maxLength: a }),
                B = i.useRef(P);
            B.current = P;
            let z = i.useCallback(
                (e) => {
                    let n = (0, I.WO)(e, { mode: "raw" });
                    n !== B.current && (E(n), M(!0), v?.(n));
                },
                [v, M],
            );
            return (
                i.useEffect(() => {
                    n !== B.current &&
                        ((j.children = (0, b.x7)(n)), (j.selection = { anchor: G.K, focus: G.K }), j.onChange(), E(n));
                }, [n, j]),
                (0, t.jsx)(f.D, {
                    ...R,
                    errorMessage: V ? H : void 0,
                    children: (0, t.jsx)(_, {
                        editor: j,
                        placeholder: l,
                        readOnly: D,
                        autoFocus: o,
                        required: L,
                        pickerIntention: c,
                        onChangeValue: z,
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
