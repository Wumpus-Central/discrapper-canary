l.d(t, { default: () => C });
var a = l(477900),
    s = l(582128),
    n = l(855986),
    i = l(404938),
    r = l(858899),
    d = l(834730),
    u = l(534514),
    o = l(43990),
    c = l(957565),
    m = l(596556),
    f = l(442331),
    h = l(44252),
    x = l(383668),
    b = l(688954);
class v extends Error {}
var p = l(347941),
    g = l(225446),
    j = l(258576),
    y = l(146587),
    k = l(622344);
function C(e) {
    let { projectId: t, request: l, transitionState: C, onClose: w } = e,
        [E, S] = s.useState({}),
        [q, N] = s.useState({}),
        [A, _] = s.useState(!1),
        [T, I] = s.useState(!1),
        [M, P] = s.useState(null),
        B = s.useCallback((e) => {
            (0, c.C)(e, () => P(e));
        }, []),
        U = s.useId(),
        V = s.useId(),
        $ = (0, n.bG)([f.A], () => f.A.getSettings(t));
    function z(e) {
        return $?.secrets.some((t) => t.name === e && t.set) === !0;
    }
    let D = s.useCallback((e, t) => {
            (I(!1), S((l) => ({ ...l, [e]: t })));
        }, []),
        G = l.fields.map((e) => e.name).filter((e) => "" !== (E[e] ?? "").trim()),
        O = G.length > 0,
        J = (0, h.eX)(l.fields.filter((e) => !G.includes(e.name) && !z(e.name)).map((e) => e.label)),
        K = "" !== J,
        Q = l.fields.filter((e) => G.includes(e.name) || z(e.name)).length,
        Z = s.useCallback(
            async (e) => {
                if ((e.preventDefault(), O && !A)) {
                    (_(!0), I(!1));
                    try {
                        (await (async function (e, t) {
                            let l = await (0, b.h)(e, "/agent/secrets", { method: "PUT", json: t });
                            if (410 === l.status) throw new v("secret request expired");
                            if (!l.ok) throw Error(`secret submission failed (${l.status})`);
                        })(t, {
                            secrets: Object.fromEntries(G.map((e) => [e, E[e].trim()])),
                            ...(null != l.request_id ? { request_id: l.request_id } : {}),
                        }),
                            S({}),
                            N({}),
                            (0, m.dv)(t, y.intl.string(K ? j.default.sMQt5O : j.default.UGqnoV), void 0, {
                                queueBehindTurn: !0,
                            }),
                            K &&
                                (0, r.P0)({
                                    text: y.intl.formatToPlainString(j.default["xfz7+k"], { items: J }),
                                    variant: "success",
                                }),
                            await w());
                    } catch (e) {
                        if (e instanceof v) {
                            ((0, m.dv)(t, y.intl.string(j.default.KVBvVy), void 0, { queueBehindTurn: !0 }), await w());
                            return;
                        }
                        I(!0);
                    } finally {
                        _(!1);
                    }
                }
            },
            [O, G, K, w, t, l.request_id, A, J, E],
        ),
        L = l.copy_values ?? [],
        R = l.fields.map((e) =>
            (0, a.jsx)(
                p.A,
                {
                    fieldId: `${U}-${e.name}`,
                    name: e.name,
                    label: e.label,
                    help: e.hint,
                    hosts: e.hosts,
                    stored: z(e.name),
                    replacing: !0 === q[e.name],
                    onReplace: () => N((t) => ({ ...t, [e.name]: !0 })),
                    value: E[e.name] ?? "",
                    onChange: (t) => D(e.name, t),
                    disabled: A,
                },
                e.name,
            ),
        ),
        X = (0, h.xM)(
            l.fields.map((e) => {
                let t = G.includes(e.name) || z(e.name);
                return { key: e.name, label: e.label, filled: t, needed: !t };
            }),
        );
    return (0, a.jsx)("form", {
        onSubmit: Z,
        children: (0, a.jsx)(i.a, {
            transitionState: C,
            onClose: w,
            title: y.intl.string(j.default.TuMGZp),
            subtitle: y.intl.formatToPlainString(j.default.hoevP8, { filled: Q, total: l.fields.length }),
            size: "md",
            actionBarInput: (0, a.jsx)(d.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                role: "status",
                lineClamp: 2,
                children: X,
            }),
            actions: [
                { text: y.intl.string(y.t["ETE/oC"]), variant: "secondary", onClick: w, disabled: A },
                { text: y.intl.string(j.default.DUdtms), variant: "primary", type: "submit", loading: A, disabled: !O },
            ],
            children: (0, a.jsxs)("div", {
                className: k._I,
                children: [
                    null != l.note && "" !== l.note
                        ? (0, a.jsx)(x.A, {
                              text: l.note,
                              variant: "body-sm/normal",
                              color: "text-default",
                              shortLinks: !0,
                          })
                        : null,
                    L.length > 0
                        ? (0, a.jsxs)("section", {
                              className: k.Ci,
                              "aria-labelledby": V,
                              children: [
                                  (0, a.jsxs)("div", {
                                      className: k.xA,
                                      children: [
                                          (0, a.jsx)(u.D, {
                                              variant: "heading-sm/semibold",
                                              id: V,
                                              children: y.intl.string(j.default["6sN6pA"]),
                                          }),
                                          (0, a.jsx)(d.E, {
                                              variant: "body-xs/normal",
                                              color: "text-muted",
                                              selectable: !0,
                                              children: y.intl.string(j.default.u0vpJw),
                                          }),
                                      ],
                                  }),
                                  (0, a.jsx)("ul", {
                                      className: k.vU,
                                      children: L.map((e) =>
                                          (0, a.jsxs)(
                                              "li",
                                              {
                                                  className: k.Jq,
                                                  children: [
                                                      (0, a.jsxs)("div", {
                                                          className: k.ll,
                                                          children: [
                                                              (0, a.jsx)(d.E, {
                                                                  variant: "body-xs/semibold",
                                                                  color: "text-muted",
                                                                  tag: "span",
                                                                  children: e.label,
                                                              }),
                                                              (0, a.jsx)("span", {
                                                                  className: k.Ml,
                                                                  children: (0, a.jsx)(d.E, {
                                                                      variant: "body-xs/normal",
                                                                      color: "text-default",
                                                                      selectable: !0,
                                                                      children: e.value,
                                                                  }),
                                                              }),
                                                          ],
                                                      }),
                                                      (0, a.jsx)(o.$, {
                                                          variant: "secondary",
                                                          size: "sm",
                                                          text: y.intl.string(M === e.value ? y.t.t5VZ88 : y.t.OpuAlK),
                                                          onClick: () => B(e.value),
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
                    (0, a.jsx)(g.A, {
                        title: y.intl.string(L.length > 0 ? j.default.ekefN9 : j.default["xEfQj/"]),
                        children: R,
                    }),
                    T
                        ? (0, a.jsx)(d.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: y.intl.string(j.default.IrMuew),
                          })
                        : null,
                ],
            }),
        }),
    });
}
