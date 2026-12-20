l.d(t, { default: () => E });
var a = l(477900),
    s = l(582128),
    n = l(855986),
    i = l(404938),
    r = l(858899),
    d = l(834730),
    u = l(534514),
    c = l(43990),
    o = l(957565),
    m = l(596556),
    f = l(442331),
    h = l(44252),
    x = l(383668),
    b = l(688954),
    p = l(334414),
    v = l(146587);
let g = /^secret "([A-Z][A-Z0-9_]{0,63})" /;
class j extends Error {}
class y extends Error {
    status;
    detail;
    constructor(e, t) {
        (super(`secret submission failed (${e})`), (this.status = e), (this.detail = t));
    }
}
var k = l(347941),
    w = l(225446),
    C = l(622344);
function E(e) {
    let { projectId: t, request: l, transitionState: E, onClose: A } = e,
        [S, q] = s.useState({}),
        [N, _] = s.useState({}),
        [T, I] = s.useState(!1),
        [$, M] = s.useState(null),
        [P, B] = s.useState(null),
        U = s.useCallback((e) => {
            (0, o.C)(e, () => B(e));
        }, []),
        V = s.useId(),
        Z = s.useId(),
        z = (0, n.bG)([f.A], () => f.A.getSettings(t));
    function D(e) {
        return z?.secrets.some((t) => t.name === e && t.set) === !0;
    }
    let G = s.useCallback((e, t) => {
            (M(null), q((l) => ({ ...l, [e]: t })));
        }, []),
        O = l.fields.map((e) => e.name).filter((e) => "" !== (S[e] ?? "").trim()),
        J = O.length > 0,
        K = (0, h.eX)(l.fields.filter((e) => !O.includes(e.name) && !D(e.name)).map((e) => e.label)),
        Q = "" !== K,
        L = l.fields.filter((e) => O.includes(e.name) || D(e.name)).length,
        R = s.useCallback(
            async (e) => {
                if ((e.preventDefault(), J && !T)) {
                    (I(!0), M(null));
                    try {
                        (await (async function (e, t) {
                            let l = await (0, b.h)(e, "/agent/secrets", { method: "PUT", json: t });
                            if (410 === l.status) throw new j("secret request expired");
                            if (!l.ok) {
                                let e = null;
                                if (400 === l.status || 409 === l.status)
                                    try {
                                        let t = (await l.text()).trim();
                                        "" !== t && t.length <= 300 && !t.startsWith("<") && (e = t);
                                    } catch {}
                                throw new y(l.status, e);
                            }
                        })(t, {
                            secrets: Object.fromEntries(O.map((e) => [e, S[e].trim()])),
                            ...(null != l.request_id ? { request_id: l.request_id } : {}),
                        }),
                            q({}),
                            _({}),
                            (0, m.dv)(t, v.intl.string(Q ? p.default.sMQt5O : p.default.UGqnoV), void 0, {
                                queueBehindTurn: !0,
                            }),
                            Q &&
                                (0, r.P0)({
                                    text: v.intl.formatToPlainString(p.default["xfz7+k"], { items: K }),
                                    variant: "success",
                                }),
                            await A());
                    } catch (e) {
                        if (e instanceof j) {
                            ((0, m.dv)(t, v.intl.string(p.default.KVBvVy), void 0, { queueBehindTurn: !0 }), await A());
                            return;
                        }
                        M(
                            (function (e, t) {
                                if (!(e instanceof y) || null == e.detail) return v.intl.string(p.default.IrMuew);
                                let l = g.exec(e.detail);
                                if (null != l && null != t) {
                                    let a = t.find((e) => e.name === l[1]);
                                    if (null != a) return `"${a.label}"${e.detail.slice(l[0].length - 1)}`;
                                }
                                return e.detail;
                            })(e, l.fields),
                        );
                    } finally {
                        I(!1);
                    }
                }
            },
            [J, O, Q, A, t, l.fields, l.request_id, T, K, S],
        ),
        W = l.copy_values ?? [],
        X = l.fields.map((e) =>
            (0, a.jsx)(
                k.A,
                {
                    fieldId: `${V}-${e.name}`,
                    name: e.name,
                    label: e.label,
                    help: e.hint,
                    hosts: e.hosts,
                    stored: D(e.name),
                    replacing: !0 === N[e.name],
                    onReplace: () => _((t) => ({ ...t, [e.name]: !0 })),
                    value: S[e.name] ?? "",
                    onChange: (t) => G(e.name, t),
                    disabled: T,
                },
                e.name,
            ),
        ),
        F = (0, h.xM)(
            l.fields.map((e) => {
                let t = O.includes(e.name) || D(e.name);
                return { key: e.name, label: e.label, filled: t, needed: !t };
            }),
        );
    return (0, a.jsx)("form", {
        onSubmit: R,
        children: (0, a.jsx)(i.a, {
            transitionState: E,
            onClose: A,
            title: v.intl.string(p.default.TuMGZp),
            subtitle: v.intl.formatToPlainString(p.default.hoevP8, { filled: L, total: l.fields.length }),
            size: "md",
            actionBarInput: (0, a.jsx)(d.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                role: "status",
                lineClamp: 2,
                children: F,
            }),
            actions: [
                { text: v.intl.string(v.t["ETE/oC"]), variant: "secondary", onClick: A, disabled: T },
                { text: v.intl.string(p.default.DUdtms), variant: "primary", type: "submit", loading: T, disabled: !J },
            ],
            children: (0, a.jsxs)("div", {
                className: C._I,
                children: [
                    null != l.note && "" !== l.note
                        ? (0, a.jsx)(x.A, {
                              text: l.note,
                              variant: "body-sm/normal",
                              color: "text-default",
                              shortLinks: !0,
                          })
                        : null,
                    W.length > 0
                        ? (0, a.jsxs)("section", {
                              className: C.Ci,
                              "aria-labelledby": Z,
                              children: [
                                  (0, a.jsxs)("div", {
                                      className: C.xA,
                                      children: [
                                          (0, a.jsx)(u.D, {
                                              variant: "heading-sm/semibold",
                                              id: Z,
                                              children: v.intl.string(p.default["6sN6pA"]),
                                          }),
                                          (0, a.jsx)(d.E, {
                                              variant: "body-xs/normal",
                                              color: "text-muted",
                                              selectable: !0,
                                              children: v.intl.string(p.default.u0vpJw),
                                          }),
                                      ],
                                  }),
                                  (0, a.jsx)("ul", {
                                      className: C.vU,
                                      children: W.map((e) =>
                                          (0, a.jsxs)(
                                              "li",
                                              {
                                                  className: C.Jq,
                                                  children: [
                                                      (0, a.jsxs)("div", {
                                                          className: C.ll,
                                                          children: [
                                                              (0, a.jsx)(d.E, {
                                                                  variant: "body-xs/semibold",
                                                                  color: "text-muted",
                                                                  tag: "span",
                                                                  children: e.label,
                                                              }),
                                                              (0, a.jsx)("span", {
                                                                  className: C.Ml,
                                                                  children: (0, a.jsx)(d.E, {
                                                                      variant: "body-xs/normal",
                                                                      color: "text-default",
                                                                      selectable: !0,
                                                                      children: e.value,
                                                                  }),
                                                              }),
                                                          ],
                                                      }),
                                                      (0, a.jsx)(c.$, {
                                                          variant: "secondary",
                                                          size: "sm",
                                                          text: v.intl.string(P === e.value ? v.t.t5VZ88 : v.t.OpuAlK),
                                                          onClick: () => U(e.value),
                                                      }),
                                                  ],
                                              },
                                              e.label,
                                          ),
                                      ),
                                  }),
                              ],
                          })
                        : null,
                    (0, a.jsx)(w.A, {
                        title: v.intl.string(W.length > 0 ? p.default.ekefN9 : p.default["xEfQj/"]),
                        children: X,
                    }),
                    null != $
                        ? (0, a.jsx)(d.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: $,
                          })
                        : null,
                ],
            }),
        }),
    });
}
