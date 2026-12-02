l.d(e, { A: () => L });
var n = l(477900),
    i = l(582128),
    a = l(331322),
    r = l(404778),
    s = l(834730),
    o = l(821609),
    d = l(668639),
    c = l(416052);
function u(t, e) {
    let l,
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        i = `https://${window.GLOBAL_ENV.RELEASE_CHANNEL.startsWith("staging") ? "conjure.town" : "conjure.city"}/${t}/${
            "" ===
            (l = e
                .normalize("NFKD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .slice(0, 48)
                .replace(/^-+|-+$/g, ""))
                ? "app"
                : l
        }`;
    return null == n ? i : `${i}/${n}`;
}
var h = l(314116),
    x = l(858899),
    g = l(534514),
    m = l(691885),
    j = l(95477),
    f = l(957565),
    p = l(233470),
    b = l(792996);
let v = [1800, 3600, 21600, 43200, 86400, 604800];
var C = l(620632),
    k = l(652215),
    y = l(258576);
function E(t) {
    let { project: e, isOwner: l, disabled: r = !1 } = t,
        [d, c] = i.useState(604800),
        [E, w] = i.useState(null),
        [B, S] = i.useState(!1),
        [P, _] = i.useState(!1),
        z = i.useMemo(
            () =>
                v.map((t) => ({
                    id: String(t),
                    label:
                        t < 3600
                            ? b.intl.formatToPlainString(b.t.iXLF9W, { minutes: t / 60 })
                            : t < 86400
                              ? b.intl.formatToPlainString(b.t.xCjYxK, { hours: t / 3600 })
                              : b.intl.formatToPlainString(b.t["k2UNz+"], { days: t / 86400 }),
                    value: t,
                })),
            [],
        ),
        I = i.useCallback(async () => {
            (S(!0), _(!1));
            try {
                let t = await (async function (t, e) {
                    let { body: l } = await C.Bo.post({
                        url: k.Rsh.CONJURE_PROJECT_REMIX_TICKET(t),
                        body: { share_max_age: e },
                        rejectWithError: !0,
                    });
                    return l.ticket;
                })(e.id, d);
                w(u(e.application_id, e.name, t));
            } catch {
                _(!0);
            }
            S(!1);
        }, [e.id, e.application_id, e.name, d]),
        L = i.useCallback(async () => {
            S(!0);
            try {
                (await (0, p.CW)(e.id, { reset_share_links: !0 }),
                    w(null),
                    _(!1),
                    (0, x.P0)({ text: b.intl.string(y.default.w9w1Zh), variant: "success" }));
            } catch {
                (0, x.P0)({ text: b.intl.string(y.default["5lL390"]), variant: "critical" });
            }
            S(!1);
        }, [e.id]),
        N = i.useCallback(() => {
            (0, h.A)({
                title: b.intl.string(y.default.LQawVH),
                subtitle: b.intl.string(y.default.xBBqXx),
                confirmText: b.intl.string(y.default.oq0hBy),
                variant: "critical",
                onConfirm: L,
            });
        }, [L]),
        $ = i.useCallback(() => {
            null != E &&
                (0, f.C)(
                    E,
                    () => (0, x.P0)({ text: b.intl.string(b.t["L/PwZf"]), variant: "success" }),
                    () => (0, x.P0)({ text: b.intl.string(y.default["8m6QAX"]), variant: "critical" }),
                );
        }, [E]);
    return (0, n.jsxs)(a.B, {
        gap: 12,
        children: [
            (0, n.jsxs)(a.B, {
                gap: 4,
                children: [
                    (0, n.jsx)(g.D, { variant: "heading-md/semibold", children: b.intl.string(y.default["/lZVfj"]) }),
                    (0, n.jsx)(s.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children: b.intl.string(y.default.wp7r6t),
                    }),
                ],
            }),
            (0, n.jsxs)(a.B, {
                direction: "horizontal",
                gap: 8,
                align: "end",
                children: [
                    (0, n.jsx)(m.l, {
                        selectionMode: "single",
                        label: b.intl.string(y.default.eMlOXz),
                        options: z,
                        value: d,
                        onSelectionChange: (t) => c(t),
                        disabled: r,
                        fullWidth: !0,
                    }),
                    (0, n.jsx)(o.$, {
                        variant: "primary",
                        text: b.intl.string(y.default.wELODD),
                        loading: B,
                        disabled: r,
                        onClick: I,
                    }),
                ],
            }),
            P
                ? (0, n.jsx)(s.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      children: b.intl.string(y.default.KIrnzC),
                  })
                : null,
            null != E
                ? (0, n.jsxs)(a.B, {
                      direction: "horizontal",
                      gap: 8,
                      align: "end",
                      children: [
                          (0, n.jsx)(j.k, {
                              label: b.intl.string(y.default.IPmhvk),
                              value: E,
                              readOnly: !0,
                              fullWidth: !0,
                          }),
                          (0, n.jsx)(o.$, { variant: "secondary", text: b.intl.string(b.t.OpuAlK), onClick: $ }),
                      ],
                  })
                : null,
            l
                ? (0, n.jsx)(a.B, {
                      direction: "horizontal",
                      justify: "start",
                      children: (0, n.jsx)(o.$, {
                          variant: "critical-secondary",
                          size: "sm",
                          text: b.intl.string(y.default.oq0hBy),
                          disabled: B || r,
                          onClick: N,
                      }),
                  })
                : null,
        ],
    });
}
var w = l(265872),
    B = l(165862),
    S = l(477782),
    P = l(559106),
    _ = l(847374),
    z = l(883282);
function I(t) {
    let { sharing: e } = t,
        { isOwner: l, options: r, mode: o, canChange: d, changing: c, changeMode: u } = e,
        [h, x] = i.useState(!1),
        g = i.useCallback(() => x(!1), []),
        m = i.useCallback(() => x((t) => !t), []),
        j = i.useRef(null),
        f = i.useId(),
        p = b.intl.string(y.default.jDBYrs),
        v = r.find((t) => t.value === o),
        C = !d || c;
    return (0, n.jsxs)("div", {
        className: z.n,
        children: [
            (0, n.jsxs)(a.B, {
                gap: 4,
                children: [
                    (0, n.jsx)(s.E, { id: f, variant: "body-md/medium", color: "text-strong", children: p }),
                    l
                        ? null
                        : (0, n.jsx)(s.E, {
                              variant: "body-sm/normal",
                              color: "text-subtle",
                              children: b.intl.string(y.default.WLBlI4),
                          }),
                ],
            }),
            (0, n.jsx)(w.Y, {
                targetElementRef: j,
                shouldShow: h && !C,
                onRequestClose: g,
                position: "bottom",
                align: "right",
                animation: w.Y.Animation.NONE,
                renderPopout: (t) => {
                    let { closePopout: e } = t;
                    return (0, n.jsx)(B.W, {
                        navId: "conjure-sharing-mode",
                        "aria-label": p,
                        onClose: e,
                        onSelect: e,
                        children: r.map((t) =>
                            (0, n.jsx)(
                                S.iD,
                                {
                                    id: `conjure-sharing-mode-${t.value}`,
                                    group: "conjure-sharing-mode",
                                    label: t.label,
                                    checked: t.value === o,
                                    action: () => {
                                        (g(), t.value !== o && u(t.value));
                                    },
                                },
                                t.value,
                            ),
                        ),
                    });
                },
                children: (t, e) => {
                    let { onClick: l, ...i } = t,
                        { isShown: a } = e;
                    return (0, n.jsx)(P.vN, {
                        children: (0, n.jsxs)("button", {
                            ...i,
                            ref: j,
                            type: "button",
                            className: z.h,
                            "aria-labelledby": f,
                            "aria-haspopup": "menu",
                            "aria-expanded": a,
                            disabled: C,
                            onClick: m,
                            children: [
                                (0, n.jsx)(s.E, {
                                    tag: "span",
                                    variant: "body-md/medium",
                                    color: "none",
                                    children: v?.label,
                                }),
                                (0, n.jsx)(_.ChevronSmallDownIcon, { size: "sm", color: "currentColor" }),
                            ],
                        }),
                    });
                },
            }),
        ],
    });
}
function L(t) {
    let { project: e, sharing: l } = t,
        { isOwner: i, mode: d, changing: c, loadFailed: u } = l;
    return (0, n.jsxs)(a.B, {
        gap: 16,
        children: [
            "public" === d || "link" === d
                ? (0, n.jsxs)(n.Fragment, {
                      children: [
                          "public" === d
                              ? (0, n.jsx)(N, { project: e, disabled: c })
                              : (0, n.jsx)(E, { project: e, isOwner: i, disabled: c }),
                          (0, n.jsx)(r.c, {}),
                      ],
                  })
                : null,
            (0, n.jsx)(I, { sharing: l }),
            u && !c && "public" !== d
                ? (0, n.jsxs)(a.B, {
                      direction: "horizontal",
                      gap: 8,
                      align: "center",
                      children: [
                          (0, n.jsx)(s.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              children: b.intl.string(y.default["0e9nOP"]),
                          }),
                          (0, n.jsx)(o.$, {
                              variant: "secondary",
                              size: "sm",
                              text: b.intl.string(b.t["5911Lb"]),
                              onClick: l.reload,
                          }),
                      ],
                  })
                : null,
            l.saveFailed
                ? (0, n.jsx)(s.E, {
                      variant: "body-sm/normal",
                      color: "text-feedback-critical",
                      children: b.intl.string(y.default.wzqQPR),
                  })
                : null,
        ],
    });
}
function N(t) {
    let { project: e, disabled: l } = t,
        r = u(e.application_id, e.name),
        o = i.useId();
    return (0, n.jsxs)(a.B, {
        gap: 8,
        children: [
            (0, n.jsx)(s.E, {
                id: o,
                variant: "body-sm/medium",
                color: "text-default",
                children: b.intl.string(y.default.IPmhvk),
            }),
            (0, n.jsx)(d.hN, { titleId: o, children: (0, n.jsx)(c.A, { value: r, disabled: l }) }),
        ],
    });
}
