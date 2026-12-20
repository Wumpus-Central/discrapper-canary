t.d(n, { N: () => em, w: () => eu });
var i = t(477900),
    r = t(582128),
    a = t(906018),
    o = t(834730),
    s = t(911608),
    l = t(683071),
    d = t(43990),
    c = t(692768),
    u = t(771871),
    h = t(95477),
    m = t(890497),
    f = t(691885),
    k = t(150934),
    g = t(140735),
    p = t(843731),
    y = t(146587);
function w(e) {
    return `native-survey-question-${e}`;
}
let b = "native-survey-page-errors";
function x(e, n) {
    let { content: t } = n,
        i =
            "questions" === t.oneofKind
                ? t.questions.questions.find((n) => {
                      let { id: t } = n;
                      return t === e.questionId;
                  })?.kind
                : void 0;
    if ("conjoint" === t.oneofKind) return y.intl.string(p.default.BrvdvV);
    if ("maxdiff" === t.oneofKind) return y.intl.string(p.default.soVhAf);
    switch (e.code) {
        case a.u2.REQUIRED:
            if (0 !== e.choiceId) return y.intl.string(p.default.vYs6bp);
            return y.intl.string(0 !== e.rowId ? p.default.LkpNt8 : p.default.S0yew2);
        case a.u2.TOO_LONG:
            return y.intl.string(p.default.UvbGfF);
        case a.u2.TOO_FEW:
        case a.u2.TOO_MANY: {
            let n = e.code === a.u2.TOO_FEW;
            if (i?.oneofKind === "rank")
                return y.intl.formatToPlainString(p.default["3ncMZW"], {
                    count: i.rank.rankTop?.value ?? i.rank.choices.length,
                });
            if (i?.oneofKind === "multiChoice") {
                let e = n ? i.multiChoice.minSelected : i.multiChoice.maxSelected;
                if (null != e)
                    return y.intl.formatToPlainString(n ? p.default.BE1zNg : p.default.WapWNF, { count: e.value });
            }
            return y.intl.string(p.default["6vETgO"]);
        }
        default:
            return y.intl.string(p.default["6vETgO"]);
    }
}
var v = t(435558),
    T = t.n(v),
    $ = t(826059),
    O = t(605275),
    j = t(46054),
    B = t(551965),
    I = t(101278);
let R = ["escape", "text", "emoji", "strong", "em", "u", "s", "inlineCode"],
    _ = {
        react: (e, n, t) =>
            null == e.src || "" === e.src
                ? (0, i.jsx)("span", { children: e.surrogate }, t.key)
                : (0, i.jsx)("img", { className: "emoji", src: e.src, alt: e.surrogate, draggable: !1 }, t.key),
    },
    N = T().once(() =>
        T().pick(
            (0, B.A)([
                O.Ay.POLL_RULES,
                j.A.createReactRules({ ...j.A.defaultReactRuleOptions, enableEmojiClick: !1 }),
                { emoji: _ },
            ]),
            R,
        ),
    ),
    L = T().once(() => j.A.reactParserFor(N())),
    W = T().once(() => j.A.astParserFor(N()));
function U(e) {
    let { text: n } = e,
        t = r.useMemo(() => L()(n, !0), [n]);
    return (0, i.jsx)("span", { dir: "auto", className: I.E, children: t });
}
var D = t(752356);
function C(e) {
    let { question: n, hint: t, errors: r, page: a, labelId: s, errorId: l, children: d } = e,
        c = r.filter((e) => {
            let { rowId: n, choiceId: t } = e;
            return 0 === n && 0 === t;
        });
    return (0, i.jsxs)("div", {
        id: w(n.id),
        role: "group",
        className: D.b1,
        tabIndex: -1,
        "aria-labelledby": s,
        "aria-describedby": c.length > 0 ? l : void 0,
        "aria-invalid": r.length > 0 || void 0,
        children: [
            (0, i.jsxs)("div", {
                className: D.q,
                children: [
                    (0, i.jsxs)(o.E, {
                        id: s,
                        variant: "body-md/semibold",
                        color: "text-strong",
                        className: D.mD,
                        children: [
                            (0, i.jsx)(U, { text: n.text }),
                            n.required &&
                                (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)("span", { className: D.Zy, "aria-hidden": !0, children: "*" }),
                                        (0, i.jsx)(g.A, { children: y.intl.string(p.default["9bYdRi"]) }),
                                    ],
                                }),
                        ],
                    }),
                    null != t &&
                        "" !== t &&
                        (0, i.jsx)(o.E, { variant: "body-sm/normal", color: "text-muted", children: t }),
                ],
            }),
            d,
            c.length > 0 &&
                (0, i.jsx)(o.E, {
                    id: l,
                    variant: "body-sm/medium",
                    color: "text-feedback-critical",
                    children: c.map((e) => x(e, a)).join(" "),
                }),
        ],
    });
}
function E(e, n, t) {
    let i = e.find((e) => {
        let { rowId: n, choiceId: i } = e;
        return (null != t.rowId && n === t.rowId) || (null != t.choiceId && 0 === n && i === t.choiceId);
    });
    return null != i ? x(i, n) : null;
}
function F(e) {
    let { name: n, label: t, checked: r, onChange: a } = e;
    return (0, i.jsxs)("label", {
        className: D.rz,
        children: [
            (0, i.jsx)("input", { className: D.ln, type: "radio", name: n, checked: r, onChange: a }),
            (0, i.jsx)("span", { className: D.mr, children: (0, i.jsx)(u.T, { checked: r, disabled: !1 }) }),
            (0, i.jsx)("span", { dir: "auto", children: t }),
        ],
    });
}
function P(e) {
    let n,
        { question: t, body: a, answer: o, onChange: s, errors: l, page: d, labelId: c, variant: u } = e,
        g = o?.choiceIds ?? [],
        w = o?.textByChoiceId ?? {},
        b = r.useId();
    function x(e) {
        if (0 === e.length) return s(null);
        let n = {};
        for (let t of e) null != w[t] && (n[t] = w[t]);
        return s({ questionId: t.id, choiceIds: e, textByChoiceId: n });
    }
    function v(e, n) {
        return (0, i.jsx)(
            "div",
            {
                className: n ? D.WH : void 0,
                children: (0, i.jsx)(h.k, {
                    label: y.intl.formatToPlainString(p.default.Q2yZXD, { choice: e.text }),
                    hideLabel: n,
                    value: w[e.id] ?? "",
                    onChange: (n) => {
                        var i;
                        let r;
                        return (
                            (i = e.id),
                            (r = { ...w }),
                            "" === n ? delete r[i] : (r[i] = n),
                            s({ questionId: t.id, choiceIds: g, textByChoiceId: r })
                        );
                    },
                    maxLength: e.textMaxLength?.value,
                    showCharacterCount: null != e.textMaxLength,
                    error: E(l, d, { choiceId: e.id }),
                    dir: "auto",
                }),
            },
            `${e.id}-text`,
        );
    }
    let T =
        "dropdown" === u
            ? a.choices
                  .filter((e) => {
                      let { id: n, allowText: t } = e;
                      return t && g.includes(n);
                  })
                  .map((e) => v(e, !1))
            : null;
    if ("single" === u)
        n = (0, i.jsx)("div", {
            role: "radiogroup",
            "aria-labelledby": c,
            className: D.me,
            children: a.choices.map((e) => {
                let n = g[0] === e.id;
                return (0, i.jsxs)(
                    "div",
                    {
                        className: D.we,
                        children: [
                            (0, i.jsx)(F, { name: b, label: e.text, checked: n, onChange: () => x([e.id]) }),
                            e.allowText && n && v(e, !0),
                        ],
                    },
                    e.id,
                );
            }),
        });
    else if ("dropdown" === u) {
        var O;
        let e,
            r = {
                label:
                    ((O = t.text),
                    (e = W()(O, !0)),
                    (0, $.mm)(e, (e) => {
                        "emoji" === e.type && "string" == typeof e.surrogate && (e.content = e.surrogate);
                    }),
                    (0, $.$)(e).replace(/\s*\n\s*/g, " ")),
                hideLabel: !0,
                selectionMode: "single",
                placeholder: y.intl.string(p.default["1vr4Lp"]),
                options: a.choices.map((e) => ({ id: String(e.id), label: e.text, value: e.id })),
                value: g[0] ?? null,
                onSelectionChange: (e) => x(null != e ? [e] : []),
            };
        n = a.choices.length >= 15 ? (0, i.jsx)(m.Z, { ...r }) : (0, i.jsx)(f.l, { ...r });
    } else {
        let e = g.filter((e) => a.choices.find((n) => n.id === e)?.exclusive !== !0).length,
            t = null != a.maxSelected && e >= a.maxSelected.value;
        n = (0, i.jsx)("div", {
            className: D.mM,
            children: a.choices.map((e) => {
                let n = g.includes(e.id);
                return (0, i.jsxs)(
                    "div",
                    {
                        className: D.we,
                        children: [
                            (0, i.jsx)(k.S, {
                                label: e.text,
                                checked: n,
                                disabled: !n && t && !e.exclusive,
                                onChange: (n) =>
                                    x(
                                        (function (e, n, t, i) {
                                            if (!i) return n.filter((e) => e !== t.id);
                                            if (t.exclusive) return [t.id];
                                            let r = new Set(
                                                e.choices
                                                    .filter((e) => {
                                                        let { exclusive: n } = e;
                                                        return n;
                                                    })
                                                    .map((e) => {
                                                        let { id: n } = e;
                                                        return n;
                                                    }),
                                            );
                                            return [...n.filter((e) => !r.has(e)), t.id];
                                        })(a, g, e, n),
                                    ),
                            }),
                            e.allowText && n && v(e, !0),
                        ],
                    },
                    e.id,
                );
            }),
        });
    }
    return (0, i.jsxs)(C, {
        ...e,
        hint:
            "multi" === u
                ? (function (e) {
                      let { minSelected: n, maxSelected: t } = e,
                          i = n?.value,
                          r = t?.value;
                      return null != i && null != r
                          ? i === r
                              ? y.intl.formatToPlainString(p.default["i+lSRa"], { count: i })
                              : y.intl.formatToPlainString(p.default.C2Yx8b, { min: i, max: r })
                          : null != i
                            ? y.intl.formatToPlainString(p.default["i+lSRa"], { count: i })
                            : null != r
                              ? y.intl.formatToPlainString(p.default.CYgHSQ, { count: r })
                              : null;
                  })(a)
                : null,
        children: [n, T],
    });
}
function S(e) {
    let { feature: n, level: t } = e;
    return null == t
        ? null
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  "" !== t.imageUrl && (0, i.jsx)("img", { className: D.SV, src: t.imageUrl, alt: t.imageAltText }),
                  (0, i.jsx)("span", {
                      dir: "auto",
                      children:
                          null != t.price && "" !== n.priceCurrency
                              ? y.intl.data.formatNumber(t.price.value, {
                                    style: "currency",
                                    currency: n.priceCurrency,
                                })
                              : t.text,
                  }),
              ],
          });
}
function q(e) {
    let { pageId: n, conjoint: t, answer: a, onChange: s } = e,
        { features: l, tasks: d, includeNoneOption: c } = t,
        [u, h] = r.useState(() => d.map(() => null)),
        m =
            null != a
                ? d.map((e, n) => a.chosenConceptIndexes[n] ?? null)
                : u.every((e) => null != e)
                  ? d.map(() => null)
                  : u;
    function f(e, t) {
        let i = d.map((n, i) => (i === e ? t : (m[i] ?? null)));
        h(i);
        let r = i.filter((e) => null != e);
        s(r.length === d.length ? { pageId: n, chosenConceptIndexes: r } : null);
    }
    return (0, i.jsxs)("div", {
        className: D.Cz,
        children: [
            "" !== t.text &&
                (0, i.jsx)(o.E, {
                    variant: "body-md/semibold",
                    color: "text-strong",
                    className: D.mD,
                    children: (0, i.jsx)("span", { dir: "auto", children: t.text }),
                }),
            (0, i.jsx)("div", {
                className: D.vB,
                children: d.map((e, t) => {
                    let { concepts: r } = e,
                        a = `native-survey-conjoint-${n}-${t}`,
                        s = `${a}-heading`;
                    return (0, i.jsxs)(
                        "div",
                        {
                            className: D._W,
                            role: "radiogroup",
                            "aria-labelledby": s,
                            children: [
                                (0, i.jsx)(o.E, {
                                    id: s,
                                    variant: "body-sm/semibold",
                                    color: "text-muted",
                                    children: y.intl.formatToPlainString(p.default["2Nmx89"], {
                                        current: t + 1,
                                        total: d.length,
                                    }),
                                }),
                                (0, i.jsx)("div", {
                                    className: D.W,
                                    children: r.map((e, n) => {
                                        var r;
                                        return (0, i.jsxs)(
                                            "div",
                                            {
                                                className: D.N7,
                                                children: [
                                                    ((r = e.label),
                                                    (0, i.jsx)("input", {
                                                        id: `${a}-${n}`,
                                                        className: D.UU,
                                                        type: "radio",
                                                        name: a,
                                                        checked: m[t] === n,
                                                        "aria-label": y.intl.formatToPlainString(p.default.mRwiYF, {
                                                            label: r,
                                                        }),
                                                        onChange: () => f(t, n),
                                                    })),
                                                    (0, i.jsxs)("label", {
                                                        htmlFor: `${a}-${n}`,
                                                        className: D.RM,
                                                        children: [
                                                            (0, i.jsx)(o.E, {
                                                                variant: "body-md/semibold",
                                                                color: "text-strong",
                                                                children: (0, i.jsx)("span", {
                                                                    dir: "auto",
                                                                    children: e.label,
                                                                }),
                                                            }),
                                                            l.map((n, t) =>
                                                                (0, i.jsxs)(
                                                                    "div",
                                                                    {
                                                                        children: [
                                                                            (0, i.jsx)(o.E, {
                                                                                variant: "body-xs/normal",
                                                                                color: "text-muted",
                                                                                children: (0, i.jsx)("span", {
                                                                                    dir: "auto",
                                                                                    children: n.label,
                                                                                }),
                                                                            }),
                                                                            (0, i.jsx)(S, {
                                                                                feature: n,
                                                                                level: e.levels[t],
                                                                            }),
                                                                        ],
                                                                    },
                                                                    n.id,
                                                                ),
                                                            ),
                                                        ],
                                                    }),
                                                ],
                                            },
                                            n,
                                        );
                                    }),
                                }),
                                c &&
                                    (0, i.jsxs)("div", {
                                        className: `${D.Io} ${D.gI}`,
                                        children: [
                                            (0, i.jsx)("input", {
                                                id: `${a}-none`,
                                                className: D.UU,
                                                type: "radio",
                                                name: a,
                                                checked: -1 === m[t],
                                                onChange: () => f(t, -1),
                                            }),
                                            (0, i.jsx)("label", {
                                                htmlFor: `${a}-none`,
                                                className: D.W8,
                                                children: (0, i.jsx)(o.E, {
                                                    variant: "body-md/medium",
                                                    color: "currentColor",
                                                    children: y.intl.string(p.default.WwU3lH),
                                                }),
                                            }),
                                        ],
                                    }),
                            ],
                        },
                        t,
                    );
                }),
            }),
        ],
    });
}
var K = t(503698),
    V = t.n(K);
function G(e) {
    let { name: n, label: t, checked: r, onChange: a } = e;
    return (0, i.jsxs)("label", {
        className: D.wK,
        children: [
            (0, i.jsx)("input", { className: D.aF, type: "radio", name: n, checked: r, onChange: a }),
            (0, i.jsx)(u.T, { checked: r, disabled: !1 }),
            (0, i.jsx)(g.A, { children: t }),
        ],
    });
}
function Q(e) {
    let { question: n, body: t, answer: r, onChange: a, errors: s, page: l } = e,
        d = r?.rows ?? [];
    return (0, i.jsx)(C, {
        ...e,
        children: (0, i.jsx)("div", {
            className: D.wY,
            children: (0, i.jsxs)("table", {
                className: D.tp,
                children: [
                    (0, i.jsx)("thead", {
                        children: (0, i.jsxs)("tr", {
                            children: [
                                (0, i.jsx)("td", {}),
                                t.scale.map((e) =>
                                    (0, i.jsx)("th", { scope: "col", dir: "auto", children: e.text }, e.id),
                                ),
                            ],
                        }),
                    }),
                    (0, i.jsx)("tbody", {
                        children: t.rows.map((e) => {
                            let r = E(s, l, { rowId: e.id }),
                                c = `native-survey-matrix-${n.id}-row-${e.id}`,
                                u = `${c}-error`,
                                h = d.find((n) => {
                                    let { rowId: t } = n;
                                    return t === e.id;
                                })?.choiceId;
                            return (0, i.jsxs)(
                                "tr",
                                {
                                    className: V()({ [D.Xu]: null != r }),
                                    role: "radiogroup",
                                    "aria-labelledby": c,
                                    "aria-describedby": null != r ? u : void 0,
                                    children: [
                                        (0, i.jsxs)("th", {
                                            scope: "row",
                                            id: c,
                                            children: [
                                                (0, i.jsx)("span", { dir: "auto", children: e.text }),
                                                null != r &&
                                                    (0, i.jsx)(o.E, {
                                                        id: u,
                                                        variant: "body-xs/medium",
                                                        color: "text-feedback-critical",
                                                        children: r,
                                                    }),
                                            ],
                                        }),
                                        t.scale.map((r) =>
                                            (0, i.jsx)(
                                                "td",
                                                {
                                                    children: (0, i.jsx)(G, {
                                                        name: c,
                                                        checked: h === r.id,
                                                        label: y.intl.formatToPlainString(p.default.fwbD3G, {
                                                            row: e.text,
                                                            column: r.text,
                                                        }),
                                                        onChange: () => {
                                                            var i, o;
                                                            let s, l;
                                                            return (
                                                                (i = e.id),
                                                                (o = r.id),
                                                                (s = d.filter((e) => e.rowId !== i)),
                                                                (l = t.rows
                                                                    .map((e) => {
                                                                        let { id: n } = e;
                                                                        return n === i
                                                                            ? { rowId: i, choiceId: o }
                                                                            : s.find((e) => e.rowId === n);
                                                                    })
                                                                    .filter((e) => null != e)),
                                                                a({ questionId: n.id, rows: l })
                                                            );
                                                        },
                                                    }),
                                                },
                                                r.id,
                                            ),
                                        ),
                                    ],
                                },
                                e.id,
                            );
                        }),
                    }),
                ],
            }),
        }),
    });
}
let A = { mostItemId: 0, leastItemId: 0 };
function M(e) {
    let { pageId: n, maxdiff: t, answer: r, onChange: s } = e,
        { sets: l, mostLabel: d, leastLabel: c, anchorQuestionText: h } = t,
        m = l.map((e, n) => r?.picksPerSet[n] ?? A),
        f = r?.anchor ?? a.Pc.UNSPECIFIED,
        k = `native-survey-maxdiff-${n}-anchor`;
    return (0, i.jsxs)("div", {
        className: D.Cz,
        children: [
            "" !== t.text &&
                (0, i.jsx)(o.E, {
                    variant: "body-md/semibold",
                    color: "text-strong",
                    className: D.mD,
                    children: (0, i.jsx)("span", { dir: "auto", children: t.text }),
                }),
            (0, i.jsxs)("div", {
                className: D.vB,
                children: [
                    l.map((e, t) => {
                        let { items: r } = e,
                            a = m[t],
                            u = `native-survey-maxdiff-${n}-${t}`;
                        function h(e, i) {
                            return s({
                                pageId: n,
                                anchor: f,
                                picksPerSet: m.map((n, r) =>
                                    r === t
                                        ? "most" === e
                                            ? { mostItemId: i, leastItemId: a.leastItemId === i ? 0 : a.leastItemId }
                                            : { leastItemId: i, mostItemId: a.mostItemId === i ? 0 : a.mostItemId }
                                        : n,
                                ),
                            });
                        }
                        let k = y.intl.formatToPlainString(p.default.NcfvIH, { current: t + 1, total: l.length });
                        return (0, i.jsxs)(
                            "section",
                            {
                                className: D._W,
                                "aria-labelledby": `${u}-heading`,
                                children: [
                                    l.length > 1
                                        ? (0, i.jsx)(o.E, {
                                              id: `${u}-heading`,
                                              variant: "body-sm/semibold",
                                              color: "text-muted",
                                              children: k,
                                          })
                                        : (0, i.jsx)(g.A, { id: `${u}-heading`, children: k }),
                                    (0, i.jsx)("div", {
                                        className: D.wY,
                                        children: (0, i.jsxs)("table", {
                                            className: D.tp,
                                            children: [
                                                (0, i.jsx)("thead", {
                                                    children: (0, i.jsxs)("tr", {
                                                        children: [
                                                            (0, i.jsx)("th", {
                                                                scope: "col",
                                                                dir: "auto",
                                                                children: d,
                                                            }),
                                                            (0, i.jsx)("td", {}),
                                                            (0, i.jsx)("th", {
                                                                scope: "col",
                                                                dir: "auto",
                                                                children: c,
                                                            }),
                                                        ],
                                                    }),
                                                }),
                                                (0, i.jsx)("tbody", {
                                                    children: r.map((e) =>
                                                        (0, i.jsxs)(
                                                            "tr",
                                                            {
                                                                children: [
                                                                    (0, i.jsx)("td", {
                                                                        children: (0, i.jsx)(G, {
                                                                            name: `${u}-most`,
                                                                            checked: a.mostItemId === e.id,
                                                                            label: y.intl.formatToPlainString(
                                                                                p.default.udbN7p,
                                                                                { side: d, item: e.text },
                                                                            ),
                                                                            onChange: () => h("most", e.id),
                                                                        }),
                                                                    }),
                                                                    (0, i.jsx)("th", {
                                                                        scope: "row",
                                                                        dir: "auto",
                                                                        children: e.text,
                                                                    }),
                                                                    (0, i.jsx)("td", {
                                                                        children: (0, i.jsx)(G, {
                                                                            name: `${u}-least`,
                                                                            checked: a.leastItemId === e.id,
                                                                            label: y.intl.formatToPlainString(
                                                                                p.default.udbN7p,
                                                                                { side: c, item: e.text },
                                                                            ),
                                                                            onChange: () => h("least", e.id),
                                                                        }),
                                                                    }),
                                                                ],
                                                            },
                                                            e.id,
                                                        ),
                                                    ),
                                                }),
                                            ],
                                        }),
                                    }),
                                ],
                            },
                            t,
                        );
                    }),
                    "" !== h &&
                        (0, i.jsxs)("section", {
                            className: D._W,
                            children: [
                                (0, i.jsx)(o.E, {
                                    id: k,
                                    variant: "body-md/semibold",
                                    color: "text-strong",
                                    children: (0, i.jsx)("span", { dir: "auto", children: h }),
                                }),
                                (0, i.jsx)("div", {
                                    className: D.R$,
                                    children: (0, i.jsx)(u.z, {
                                        "aria-labelledby": k,
                                        value: f === a.Pc.UNSPECIFIED ? null : f,
                                        options: [
                                            { name: y.intl.string(p.default["3XYsdu"]), value: a.Pc.ALL },
                                            { name: y.intl.string(p.default.LRkHAo), value: a.Pc.SOME },
                                            { name: y.intl.string(p.default.EcbOOg), value: a.Pc.NONE },
                                        ],
                                        onChange: (e) => s({ pageId: n, picksPerSet: m, anchor: e }),
                                    }),
                                }),
                            ],
                        }),
                ],
            }),
        ],
    });
}
var X = t(126600),
    Z = t(840508),
    z = t(866665),
    Y = t(408278),
    H = t(772838),
    J = t(872351),
    ee = t(708988),
    en = t(789645);
function et(e, n, t) {
    let i = e.filter((e) => e !== n.choiceId),
        r = null == t ? i.length : Math.min(t, i.length);
    return [...i.slice(0, r), n.choiceId, ...i.slice(r)];
}
function ei(e) {
    let { icon: n, label: t, disabled: r, onClick: a } = e;
    return (0, i.jsx)(z.m, {
        text: t,
        children: (0, i.jsx)(Y.K, {
            size: "sm",
            variant: "secondary",
            icon: n,
            "aria-label": t,
            disabled: r,
            onClick: a,
        }),
    });
}
function er(e) {
    let { drag: n, text: t, hintId: r } = e;
    return (0, i.jsx)("div", {
        ref: (e) => {
            n(e);
        },
        className: D.b3,
        tabIndex: 0,
        role: "button",
        "aria-roledescription": y.intl.string(p.default.jruV65),
        "aria-label": y.intl.formatToPlainString(p.default["ZEO+L0"], { choice: t }),
        "aria-describedby": r,
        children: (0, i.jsx)(H.DragIcon, { size: "xs", color: "currentColor", "aria-hidden": !0 }),
    });
}
function ea(e) {
    let { dragType: n, choice: t, index: r, count: a, full: s, hintId: l, onDrop: d, onMove: c, onRemove: u } = e,
        [{ isDragging: h }, m, f] = (0, X.i)({
            type: n,
            item: () => ({ choiceId: t.id, rankedIndex: r }),
            collect: (e) => ({ isDragging: e.isDragging() }),
        }),
        [{ dropSide: k }, g] = (0, Z.H)({
            accept: n,
            canDrop: (e) => null != e.rankedIndex || !s,
            drop: (e) => d(e, r),
            collect: (e) => {
                let n = e.getItem();
                return null != n && e.isOver({ shallow: !0 }) && e.canDrop() && n.choiceId !== t.id
                    ? { dropSide: null != n.rankedIndex && n.rankedIndex < r ? "after" : "before" }
                    : { dropSide: null };
            },
        });
    return (0, i.jsxs)("li", {
        ref: (e) => {
            (g(e), f(e));
        },
        className: V()(D.IL, { [D.ho]: h, [D.ne]: "before" === k, [D.O3]: "after" === k }),
        children: [
            (0, i.jsx)(er, { drag: m, text: t.text, hintId: l }),
            (0, i.jsx)(o.E, {
                variant: "body-md/semibold",
                color: "text-strong",
                className: D.mW,
                "aria-hidden": !0,
                children: r + 1,
            }),
            (0, i.jsx)("span", { className: D.n4, dir: "auto", children: t.text }),
            (0, i.jsx)(ei, {
                icon: J.ArrowSmallUpIcon,
                label: y.intl.formatToPlainString(p.default.hTrL89, { choice: t.text }),
                disabled: 0 === r,
                onClick: () => c(r - 1),
            }),
            (0, i.jsx)(ei, {
                icon: ee.ArrowSmallDownIcon,
                label: y.intl.formatToPlainString(p.default.y6C60S, { choice: t.text }),
                disabled: r === a - 1,
                onClick: () => c(r + 1),
            }),
            (0, i.jsx)(ei, {
                icon: en.XSmallIcon,
                label: y.intl.formatToPlainString(p.default["69lK34"], { choice: t.text }),
                onClick: u,
            }),
        ],
    });
}
function eo(e) {
    let { dragType: n, choice: t, full: r, hintId: a, onAdd: o } = e,
        [{ isDragging: s }, l, c] = (0, X.i)({
            type: n,
            item: () => ({ choiceId: t.id, rankedIndex: null }),
            collect: (e) => ({ isDragging: e.isDragging() }),
        });
    return (0, i.jsxs)("li", {
        ref: (e) => {
            c(e);
        },
        className: V()(D.IL, { [D.ho]: s }),
        children: [
            (0, i.jsx)(er, { drag: l, text: t.text, hintId: a }),
            (0, i.jsx)("span", { className: D.n4, dir: "auto", children: t.text }),
            (0, i.jsx)(d.$, {
                size: "sm",
                variant: "primary",
                text: y.intl.string(p.default.ShDjDb),
                "aria-label": y.intl.formatToPlainString(p.default.mDRZoH, { choice: t.text }),
                disabled: r,
                onClick: o,
            }),
        ],
    });
}
function es(e) {
    let { question: n, body: t, answer: r, onChange: a } = e,
        s = r?.rankedChoiceIds ?? [],
        l = t.rankTop?.value ?? t.choices.length,
        d = s.length >= l,
        c = new Map(t.choices.map((e) => [e.id, e])),
        u = t.choices.filter((e) => {
            let { id: n } = e;
            return !s.includes(n);
        }),
        h = `native-survey-rank-${n.id}`,
        m = `native-survey-rank-${n.id}-drag-hint`;
    function f(e) {
        return a(e.length > 0 ? { questionId: n.id, rankedChoiceIds: e } : null);
    }
    let [k, w] = (0, Z.H)({
            accept: h,
            canDrop: (e) => null != e.rankedIndex || !d,
            drop: (e, n) => {
                n.didDrop() || f(et(s, e, null));
            },
            collect: (e) => {
                let n = e.getItem(),
                    t = null != n && null == n.rankedIndex;
                return { active: t && !d, refused: t && d && e.isOver() };
            },
        }),
        [b, x] = (0, Z.H)({
            accept: h,
            canDrop: (e) => null != e.rankedIndex,
            drop: (e) => f(s.filter((n) => n !== e.choiceId)),
            collect: (e) => ({ active: e.getItem()?.rankedIndex != null }),
        }),
        v =
            null != t.rankTop
                ? y.intl.formatToPlainString(p.default.h9Bg0P, { count: l })
                : y.intl.string(p.default["PmTEw/"]);
    return (0, i.jsxs)(C, {
        ...e,
        hint: v,
        children: [
            (0, i.jsx)(g.A, { id: m, children: y.intl.string(p.default.hARiEJ) }),
            (0, i.jsxs)("div", {
                className: D.Tm,
                children: [
                    (0, i.jsxs)("div", {
                        ref: (e) => {
                            w(e);
                        },
                        className: V()(D.QY, D.KQ, { [D.yz]: k.active, [D.eE]: k.refused }),
                        children: [
                            (0, i.jsx)(o.E, {
                                variant: "body-sm/semibold",
                                color: "text-default",
                                children: y.intl.string(p.default["kS/htE"]),
                            }),
                            0 === s.length
                                ? (0, i.jsx)(o.E, {
                                      variant: "body-sm/normal",
                                      color: "text-muted",
                                      className: D.IF,
                                      children: y.intl.string(p.default["4VVMQ4"]),
                                  })
                                : (0, i.jsx)("ol", {
                                      className: D.HY,
                                      children: s.map((e, n) => {
                                          let t = c.get(e);
                                          return null == t
                                              ? null
                                              : (0, i.jsx)(
                                                    ea,
                                                    {
                                                        dragType: h,
                                                        choice: t,
                                                        index: n,
                                                        count: s.length,
                                                        full: d,
                                                        hintId: m,
                                                        onDrop: (e, n) => f(et(s, e, n)),
                                                        onMove: (e) =>
                                                            f(
                                                                (function (e, n, t) {
                                                                    let i = [...e],
                                                                        [r] = i.splice(n, 1);
                                                                    return (i.splice(t, 0, r), i);
                                                                })(s, n, e),
                                                            ),
                                                        onRemove: () => f(s.filter((n) => n !== e)),
                                                    },
                                                    e,
                                                );
                                      }),
                                  }),
                            k.refused &&
                                (0, i.jsx)(o.E, {
                                    variant: "body-sm/medium",
                                    color: "text-feedback-critical",
                                    role: "status",
                                    children: y.intl.string(p.default.ZlHvgh),
                                }),
                        ],
                    }),
                    (u.length > 0 || b.active) &&
                        (0, i.jsxs)("div", {
                            ref: (e) => {
                                x(e);
                            },
                            className: V()(D.QY, D.KQ, { [D.yz]: b.active }),
                            children: [
                                (0, i.jsx)(o.E, {
                                    variant: "body-sm/semibold",
                                    color: "text-default",
                                    children: y.intl.string(p.default["+WjZ1W"]),
                                }),
                                0 === u.length
                                    ? (0, i.jsx)(o.E, {
                                          variant: "body-sm/normal",
                                          color: "text-muted",
                                          className: D.IF,
                                          children: y.intl.string(p.default.fD9jT0),
                                      })
                                    : null,
                                u.length > 0 &&
                                    (0, i.jsx)("ul", {
                                        className: D.HY,
                                        children: u.map((e) =>
                                            (0, i.jsx)(
                                                eo,
                                                {
                                                    dragType: h,
                                                    choice: e,
                                                    full: d,
                                                    hintId: m,
                                                    onAdd: () => f([...s, e.id]),
                                                },
                                                e.id,
                                            ),
                                        ),
                                    }),
                            ],
                        }),
                ],
            }),
        ],
    });
}
function el(e) {
    let { question: n, body: t, answer: r, onChange: a, labelId: s } = e,
        l = [];
    for (let e = t.minValue; e <= t.maxValue; e++) l.push(e);
    let d = `native-survey-scale-${n.id}`,
        c = `${d}-min`,
        u = `${d}-max`;
    return (0, i.jsx)(C, {
        ...e,
        children: (0, i.jsx)("div", {
            className: D.UD,
            children: (0, i.jsxs)("div", {
                className: D.hs,
                children: [
                    (0, i.jsx)("div", {
                        className: D.up,
                        role: "radiogroup",
                        "aria-labelledby": s,
                        children: l.map((e, s) => {
                            let h =
                                    0 === s && "" !== t.minLabel
                                        ? c
                                        : s === l.length - 1 && "" !== t.maxLabel
                                          ? u
                                          : void 0,
                                m = `${d}-${e}`;
                            return (0, i.jsxs)(
                                "div",
                                {
                                    className: D.Io,
                                    children: [
                                        (0, i.jsx)("input", {
                                            id: m,
                                            className: D.UU,
                                            type: "radio",
                                            name: d,
                                            value: e,
                                            checked: r?.value === e,
                                            "aria-describedby": h,
                                            onChange: () => a({ questionId: n.id, value: e }),
                                        }),
                                        (0, i.jsx)("label", {
                                            htmlFor: m,
                                            className: D.W8,
                                            children: (0, i.jsx)(o.E, {
                                                variant: "body-md/medium",
                                                color: "currentColor",
                                                children: e,
                                            }),
                                        }),
                                    ],
                                },
                                e,
                            );
                        }),
                    }),
                    ("" !== t.minLabel || "" !== t.maxLabel) &&
                        (0, i.jsxs)("div", {
                            className: D.YK,
                            children: [
                                (0, i.jsx)(o.E, {
                                    id: c,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    children: (0, i.jsx)("span", { dir: "auto", children: t.minLabel }),
                                }),
                                (0, i.jsx)(o.E, {
                                    id: u,
                                    variant: "body-xs/normal",
                                    color: "text-muted",
                                    children: (0, i.jsx)("span", { dir: "auto", children: t.maxLabel }),
                                }),
                            ],
                        }),
                ],
            }),
        }),
    });
}
t(321073);
var ed = t(103557);
function ec(e) {
    let { question: n, body: t, answer: a, onChange: o, labelId: s } = e,
        l = a?.text ?? "",
        d = t.maxLength?.value,
        c = r.useRef(null);
    function u(e) {
        return o("" !== e ? { questionId: n.id, text: e } : null);
    }
    return (
        r.useLayoutEffect(() => {
            c.current?.setAttribute("dir", "auto");
        }, [t.multiline]),
        (0, i.jsx)(C, {
            ...e,
            children: t.multiline
                ? (0, i.jsx)(ed.f, {
                      "aria-labelledby": s,
                      value: l,
                      onChange: u,
                      maxLength: d,
                      showCharacterCount: null != d,
                      autosize: !0,
                      rows: 4,
                      inputRef: c,
                  })
                : (0, i.jsx)(h.k, {
                      "aria-labelledby": s,
                      value: l,
                      onChange: u,
                      maxLength: d,
                      showCharacterCount: null != d,
                      dir: "auto",
                  }),
        })
    );
}
function eu(e) {
    let { progress: n } = e;
    return null == n || n.pageIndex + 1 >= n.estimatedPageCount;
}
function eh(e) {
    let { question: n, answer: t, onChange: r, errors: a, page: o } = e,
        s = { question: n, errors: a, page: o, labelId: `${w(n.id)}-label`, errorId: `${w(n.id)}-error` },
        l = t?.kind,
        { kind: d } = n;
    switch (d.oneofKind) {
        case "singleChoice":
        case "dropdown":
        case "multiChoice": {
            let e =
                "singleChoice" === d.oneofKind
                    ? d.singleChoice
                    : "dropdown" === d.oneofKind
                      ? d.dropdown
                      : d.multiChoice;
            return (0, i.jsx)(P, {
                ...s,
                variant: "singleChoice" === d.oneofKind ? "single" : "dropdown" === d.oneofKind ? "dropdown" : "multi",
                body: e,
                answer: l?.oneofKind === "choices" ? l.choices : void 0,
                onChange: (e) => r(null != e ? { kind: { oneofKind: "choices", choices: e } } : null),
            });
        }
        case "rank":
            return (0, i.jsx)(es, {
                ...s,
                body: d.rank,
                answer: l?.oneofKind === "ranked" ? l.ranked : void 0,
                onChange: (e) => r(null != e ? { kind: { oneofKind: "ranked", ranked: e } } : null),
            });
        case "freeText":
            return (0, i.jsx)(ec, {
                ...s,
                body: d.freeText,
                answer: l?.oneofKind === "text" ? l.text : void 0,
                onChange: (e) => r(null != e ? { kind: { oneofKind: "text", text: e } } : null),
            });
        case "scale":
            return (0, i.jsx)(el, {
                ...s,
                body: d.scale,
                answer: l?.oneofKind === "number" ? l.number : void 0,
                onChange: (e) => r(null != e ? { kind: { oneofKind: "number", number: e } } : null),
            });
        case "matrix":
            return (0, i.jsx)(Q, {
                ...s,
                body: d.matrix,
                answer: l?.oneofKind === "matrix" ? l.matrix : void 0,
                onChange: (e) => r(null != e ? { kind: { oneofKind: "matrix", matrix: e } } : null),
            });
        case "info":
            return (0, i.jsx)(C, { ...s });
        case void 0:
            return null;
    }
}
function em(e) {
    let { page: n, request: t, onRequestChange: u, errors: h, onSubmit: m, submitting: f } = e,
        { content: k, pageId: g, progress: v } = n;
    if (
        (r.useEffect(() => {
            if (0 === h.length) return;
            let e = h.find((e) => {
                let { questionId: n } = e;
                return 0 !== n;
            });
            document.getElementById(null != e ? w(e.questionId) : b)?.focus();
        }, [h]),
        n.status === a.Ph.COMPLETE || n.status === a.Ph.ENDED)
    )
        return (0, i.jsx)("div", {
            className: D.MY,
            children: (0, i.jsx)(o.E, {
                variant: "body-md/normal",
                color: "text-default",
                children: (0, i.jsx)("span", { dir: "auto", children: n.endMessage }),
            }),
        });
    function T(e, n) {
        u((0, c.$s)(t, e, n));
    }
    let $ = h.find((e) => {
            let { questionId: n } = e;
            return 0 === n;
        }),
        O = (0, c.uO)(t, g)?.kind,
        j = (v?.pageIndex ?? 0) + 1,
        B = Math.max(v?.estimatedPageCount ?? 1, j),
        I = y.intl.formatToPlainString(p.default.onSd4S, { current: j, total: B });
    return (0, i.jsxs)("div", {
        className: D.MY,
        children: [
            B > 1 &&
                (0, i.jsx)(s.z, { value: j, minValue: 0, maxValue: B, size: "sm", "aria-label": I, valueLabel: I }),
            h.length > 0 &&
                (0, i.jsx)("div", {
                    id: b,
                    tabIndex: -1,
                    children: (0, i.jsx)(l.w, {
                        type: "critical",
                        role: "alert",
                        message:
                            null != $
                                ? "" !== $.message
                                    ? $.message
                                    : x($, n)
                                : y.intl.formatToPlainString(p.default.HwqwCr, { count: h.length }),
                    }),
                }),
            "questions" === k.oneofKind &&
                k.questions.questions.map((e) =>
                    (0, i.jsx)(
                        eh,
                        {
                            question: e,
                            answer: (0, c.uO)(t, e.id),
                            errors: h.filter((n) => {
                                let { questionId: t } = n;
                                return t === e.id;
                            }),
                            page: n,
                            onChange: (n) => T(e.id, n),
                        },
                        e.id,
                    ),
                ),
            "conjoint" === k.oneofKind &&
                (0, i.jsx)(
                    q,
                    {
                        pageId: g,
                        conjoint: k.conjoint,
                        answer: O?.oneofKind === "conjoint" ? O.conjoint : void 0,
                        onChange: (e) => T(g, null != e ? { kind: { oneofKind: "conjoint", conjoint: e } } : null),
                    },
                    `${g}-${n.revision}`,
                ),
            "maxdiff" === k.oneofKind &&
                (0, i.jsx)(M, {
                    pageId: g,
                    maxdiff: k.maxdiff,
                    answer: O?.oneofKind === "maxdiff" ? O.maxdiff : void 0,
                    onChange: (e) => T(g, { kind: { oneofKind: "maxdiff", maxdiff: e } }),
                }),
            null != m &&
                (0, i.jsx)("div", {
                    className: D.qr,
                    children: (0, i.jsx)(d.$, {
                        variant: "primary",
                        text: y.intl.string(eu(n) ? p.default.GyKIes : p.default["LH/X6e"]),
                        loading: f,
                        onClick: m,
                    }),
                }),
        ],
    });
}
