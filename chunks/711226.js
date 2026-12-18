r.d(t, { A: () => w });
var n = r(477900),
    a = r(582128),
    i = r(855986),
    o = r(404938),
    l = r(192308),
    s = r(385703),
    c = r(485389),
    d = r(834730),
    u = r(331322),
    p = r(534514),
    _ = r(123292),
    h = r(611677),
    m = r(103557),
    g = r(43990),
    f = r(192946),
    v = r(107687);
r(321073);
var x = r(34006),
    y = r(396055),
    b = r(649724),
    k = r(592281);
function C(e) {
    let { errors: t } = e;
    return t.length <= 1
        ? null
        : (0, n.jsx)("div", {
              role: "alert",
              children: (0, n.jsx)("ul", {
                  className: k.s,
                  children: t
                      .slice(1)
                      .map((e, t) =>
                          (0, n.jsx)(
                              "li",
                              {
                                  children: (0, n.jsxs)(d.E, {
                                      variant: "body-sm/normal",
                                      color: "text-feedback-critical",
                                      children: [e.path, ": ", e.message],
                                  }),
                              },
                              `${e.path}-${t}`,
                          ),
                      ),
              }),
          });
}
function A(e) {
    let { config: t, setup: r = !1, formId: i, onSaved: o, introduction: l = !0 } = e,
        {
            text: s,
            errors: c,
            saved: k,
            state: A,
            save: I,
            changeText: w,
        } = (function (e, t) {
            let [r, n] = a.useState(() => (null == e ? "" : JSON.stringify(e, null, 2))),
                [i, o] = a.useState([]),
                [l, s] = a.useState(!1);
            return {
                text: r,
                errors: i,
                saved: l,
                state: (0, x.qS)(e),
                save: async function () {
                    let e = (0, x.ex)(r),
                        n = e.errors;
                    if (
                        (null != e.config &&
                            "outdated" === (0, x.qS)(e.config) &&
                            n.push({ path: "version", message: "This build needs config v8 or newer." }),
                        o(n),
                        n.length > 0 || null == e.config)
                    )
                        return void s(!1);
                    if (((0, y.V7)(e.config), !(await b.A.flush()))) {
                        (o([
                            {
                                path: "storage",
                                message:
                                    "Your configuration could not be saved. Your pasted text is still here. Free Cap storage or retry after IndexedDB is available.",
                            },
                        ]),
                            s(!1));
                        return;
                    }
                    (s(!0), t?.());
                },
                changeText: function (e) {
                    (n(e), o([]), s(!1));
                },
            };
        })(t, o);
    return (0, n.jsxs)(u.B, {
        gap: 16,
        children: [
            l &&
                (0, n.jsxs)(n.Fragment, {
                    children: [
                        (0, n.jsx)(p.D, {
                            variant: r ? "heading-xl/semibold" : "heading-sm/semibold",
                            children:
                                "outdated" === A ? "Update your Cap config" : r ? "Set up Cap" : "Cap configuration",
                        }),
                        (0, n.jsx)(f.A, { config: t }),
                    ],
                }),
            (0, n.jsx)(d.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children:
                    "Paste the latest configuration from the setup doc. Your conversations, projects and channels stay saved.",
            }),
            (0, n.jsx)(_.Q, {
                text: "Open setup doc",
                onClick: () => window.open(v.r, "_blank", "noopener,noreferrer"),
            }),
            (0, n.jsxs)(h.l, {
                id: i,
                onSubmit: async (e) => {
                    (e.preventDefault(), await I());
                },
                children: [
                    (0, n.jsx)(m.f, {
                        label: "Configuration JSON",
                        value: s,
                        rows: 10,
                        spellCheck: !1,
                        error: null == c[0] ? void 0 : `${c[0].path}: ${c[0].message}`,
                        onChange: w,
                    }),
                    (0, n.jsx)(C, { errors: c }),
                    null == i && (0, n.jsx)(g.$, { text: "Save", type: "submit" }),
                    (0, n.jsx)("div", {
                        role: "status",
                        "aria-live": "polite",
                        children: (0, n.jsx)(d.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: k ? "Configuration saved." : "",
                        }),
                    }),
                ],
            }),
        ],
    });
}
function I(e) {
    let t = (0, i.bG)([s.A], () => s.A.getConfig()),
        r = a.useId();
    return (0, n.jsx)(o.a, {
        ...e,
        title: null == t ? "Set up Cap" : "Update Cap config",
        actions: [
            { text: "Cancel", variant: "secondary", onClick: e.onClose },
            { text: "Save", variant: "primary", type: "submit", form: r },
        ],
        children: (0, n.jsx)(A, { config: t, formId: r, onSaved: e.onClose, introduction: !1 }),
    });
}
function w() {
    (0, c.L)() && (0, l.qf)((e) => (0, n.jsx)(I, { ...e }), { modalKey: "cap-config-update" });
}
