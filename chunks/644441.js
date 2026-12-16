l.d(t, { default: () => C });
var a = l(477900),
    s = l(582128),
    n = l(855986),
    i = l(404938),
    r = l(858899),
    d = l(834730),
    o = l(534514),
    u = l(43990),
    c = l(957565),
    m = l(596556),
    f = l(442331),
    h = l(44252),
    x = l(383668),
    b = l(564963),
    v = l(688954);
class p extends Error {}
var g = l(347941),
    j = l(225446),
    y = l(258576),
    k = l(146587),
    _ = l(622344);
function C(e) {
    let { projectId: t, request: l, transitionState: C, onClose: q } = e,
        [w, E] = s.useState({}),
        [S, N] = s.useState({}),
        [A, T] = s.useState(!1),
        [I, M] = s.useState(!1),
        [P, $] = s.useState(null),
        B = s.useCallback((e) => {
            (0, c.C)(e, () => $(e));
        }, []),
        U = s.useId(),
        V = s.useId(),
        z = (0, n.bG)([f.A], () => f.A.getSettings(t));
    function D(e) {
        return z?.secrets.some((t) => t.name === e && t.set) === !0;
    }
    let G = s.useCallback((e, t) => {
            (M(!1), E((l) => ({ ...l, [e]: t })));
        }, []),
        O = l.fields.map((e) => e.name).filter((e) => "" !== (w[e] ?? "").trim()),
        J = O.length > 0,
        K = (0, h.eX)(l.fields.filter((e) => !O.includes(e.name) && !D(e.name)).map((e) => e.label)),
        Q = "" !== K,
        Z = l.fields.filter((e) => O.includes(e.name) || D(e.name)).length,
        F = s.useCallback(
            async (e) => {
                if ((e.preventDefault(), J && !A)) {
                    (T(!0), M(!1), !0 === l.over_mcp && (0, b.oF)(l.request_id));
                    try {
                        (await (async function (e, t) {
                            let l = await (0, v.h)(e, "/agent/secrets", { method: "PUT", json: t });
                            if (410 === l.status) throw new p("secret request expired");
                            if (!l.ok) throw Error(`secret submission failed (${l.status})`);
                        })(t, {
                            secrets: Object.fromEntries(O.map((e) => [e, w[e].trim()])),
                            ...(null != l.request_id ? { request_id: l.request_id } : {}),
                        }),
                            E({}),
                            N({}),
                            !0 !== l.over_mcp &&
                                (0, m.dv)(t, k.intl.string(Q ? y.default.sMQt5O : y.default.UGqnoV), void 0, {
                                    queueBehindTurn: !0,
                                }),
                            Q &&
                                (0, r.P0)({
                                    text: k.intl.formatToPlainString(y.default["xfz7+k"], { items: K }),
                                    variant: "success",
                                }),
                            await q());
                    } catch (e) {
                        if (((0, b.j$)(l.request_id), e instanceof p)) {
                            (!0 !== l.over_mcp &&
                                (0, m.dv)(t, k.intl.string(y.default.KVBvVy), void 0, { queueBehindTurn: !0 }),
                                await q());
                            return;
                        }
                        M(!0);
                    } finally {
                        T(!1);
                    }
                }
            },
            [J, O, Q, q, t, l.over_mcp, l.request_id, A, K, w],
        ),
        L = l.copy_values ?? [],
        R = l.fields.map((e) =>
            (0, a.jsx)(
                g.A,
                {
                    fieldId: `${U}-${e.name}`,
                    name: e.name,
                    label: e.label,
                    help: e.hint,
                    hosts: e.hosts,
                    stored: D(e.name),
                    replacing: !0 === S[e.name],
                    onReplace: () => N((t) => ({ ...t, [e.name]: !0 })),
                    value: w[e.name] ?? "",
                    onChange: (t) => G(e.name, t),
                    disabled: A,
                },
                e.name,
            ),
        ),
        X = (0, h.xM)(
            l.fields.map((e) => {
                let t = O.includes(e.name) || D(e.name);
                return { key: e.name, label: e.label, filled: t, needed: !t };
            }),
        );
    return (0, a.jsx)("form", {
        onSubmit: F,
        children: (0, a.jsx)(i.a, {
            transitionState: C,
            onClose: q,
            title: k.intl.string(y.default.TuMGZp),
            subtitle: k.intl.formatToPlainString(y.default.hoevP8, { filled: Z, total: l.fields.length }),
            size: "md",
            actionBarInput: (0, a.jsx)(d.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                role: "status",
                lineClamp: 2,
                children: X,
            }),
            actions: [
                { text: k.intl.string(k.t["ETE/oC"]), variant: "secondary", onClick: q, disabled: A },
                { text: k.intl.string(y.default.DUdtms), variant: "primary", type: "submit", loading: A, disabled: !J },
            ],
            children: (0, a.jsxs)("div", {
                className: _._I,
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
                              className: _.Ci,
                              "aria-labelledby": V,
                              children: [
                                  (0, a.jsxs)("div", {
                                      className: _.xA,
                                      children: [
                                          (0, a.jsx)(o.D, {
                                              variant: "heading-sm/semibold",
                                              id: V,
                                              children: k.intl.string(y.default["6sN6pA"]),
                                          }),
                                          (0, a.jsx)(d.E, {
                                              variant: "body-xs/normal",
                                              color: "text-muted",
                                              selectable: !0,
                                              children: k.intl.string(y.default.u0vpJw),
                                          }),
                                      ],
                                  }),
                                  (0, a.jsx)("ul", {
                                      className: _.vU,
                                      children: L.map((e) =>
                                          (0, a.jsxs)(
                                              "li",
                                              {
                                                  className: _.Jq,
                                                  children: [
                                                      (0, a.jsxs)("div", {
                                                          className: _.ll,
                                                          children: [
                                                              (0, a.jsx)(d.E, {
                                                                  variant: "body-xs/semibold",
                                                                  color: "text-muted",
                                                                  tag: "span",
                                                                  children: e.label,
                                                              }),
                                                              (0, a.jsx)("span", {
                                                                  className: _.Ml,
                                                                  children: (0, a.jsx)(d.E, {
                                                                      variant: "body-xs/normal",
                                                                      color: "text-default",
                                                                      selectable: !0,
                                                                      children: e.value,
                                                                  }),
                                                              }),
                                                          ],
                                                      }),
                                                      (0, a.jsx)(u.$, {
                                                          variant: "secondary",
                                                          size: "sm",
                                                          text: k.intl.string(P === e.value ? k.t.t5VZ88 : k.t.OpuAlK),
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
                    (0, a.jsx)(j.A, {
                        title: k.intl.string(L.length > 0 ? y.default.ekefN9 : y.default["xEfQj/"]),
                        children: R,
                    }),
                    I
                        ? (0, a.jsx)(d.E, {
                              variant: "body-xs/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: k.intl.string(y.default.IrMuew),
                          })
                        : null,
                ],
            }),
        }),
    });
}
