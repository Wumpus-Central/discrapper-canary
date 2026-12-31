l.d(n, { A: () => _ });
var t = l(858899),
    i = l(582128),
    a = l(738604),
    r = l(215380),
    u = l(146587),
    s = l(373540),
    o = l(477900),
    d = l(404938),
    c = l(331322),
    p = l(771871),
    f = l(95477),
    m = l(834730),
    v = l(192308),
    h = l(693472);
function g(e) {
    let { options: n, onDone: l, transitionState: t, onClose: a } = e,
        [s, v] = i.useState(n.selected_destination_id),
        [g, A] = i.useState(""),
        y = u.intl.string(r.default.lJrOGW),
        C = n.destinations.find((e) => {
            let { id: n } = e;
            return n === s;
        }),
        w = C?.needs_app_name === !0;
    return (0, o.jsx)(d.a, {
        transitionState: t,
        onClose: a,
        title: y,
        size: "sm",
        actions: [
            { text: u.intl.string(r.default.y83r6D), variant: "secondary", onClick: a },
            {
                text: u.intl.string(r.default.zh1Izp),
                variant: "primary",
                disabled: w && "" === g.trim(),
                onClick: () => {
                    (l(w ? { destinationId: s, externalAppName: g.trim() } : { destinationId: s }), a());
                },
            },
        ],
        children: (0, o.jsxs)(c.B, {
            gap: 16,
            children: [
                (0, o.jsx)(p.z, {
                    label: y,
                    options: n.destinations.map((e) => {
                        let { id: n, label: l } = e;
                        return { name: l, value: n };
                    }),
                    value: s,
                    onChange: v,
                }),
                w
                    ? (0, o.jsxs)(c.B, {
                          gap: 8,
                          children: [
                              (0, o.jsx)(f.k, {
                                  label: C?.app_name_label ?? u.intl.string(r.default.tufeL9),
                                  value: g,
                                  onChange: A,
                                  placeholder: C?.app_name_placeholder ?? "my-app",
                                  maxLength: h.BX,
                                  autoFocus: !0,
                              }),
                              (0, o.jsx)(m.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: C?.app_name_hint ?? u.intl.string(r.default.sQiF4T),
                              }),
                          ],
                      })
                    : null,
            ],
        }),
    });
}
var A = l(962998),
    y = l(855986),
    C = l(722701);
function w(e) {
    let { projectId: n, ...l } = e,
        t = (0, y.bG)([C.A], () => C.A.getSafetyRecheck(n), [n]),
        i = (function (e) {
            switch (e?.status) {
                case void 0:
                case "cleared":
                    return null;
                case "pending":
                    return { message: u.intl.string(r.default.HsOGKK), type: "info" };
                case "held":
                    return {
                        message: u.intl.formatToPlainString(r.default.t8GlRz, { reason: e.reason }),
                        type: "critical",
                    };
                case "limited":
                    return {
                        message: u.intl.string("daily" === e.limit ? r.default["TtE+rz"] : r.default.ikIoxj),
                        type: "warning",
                    };
                case "unavailable":
                    return { message: u.intl.string(r.default.FxilA2), type: "warning" };
            }
        })(t),
        a =
            t?.status === "cleared"
                ? { title: u.intl.string(r.default.vVnbEq), body: u.intl.string(r.default["qY/RLI"]) }
                : { title: u.intl.string(r.default.ebqlWe), body: u.intl.string(r.default.UOr0cK) },
        s = { text: u.intl.string(u.t.BddRzS), onClick: l.onClose };
    return (0, o.jsx)(d.a, {
        ...l,
        title: a.title,
        subtitle: a.body,
        notice:
            null == i ? void 0 : { message: i.message, type: i.type, role: "critical" === i.type ? "alert" : "status" },
        actions:
            t?.status === "cleared"
                ? [{ ...s, variant: "primary" }]
                : [
                      { ...s, variant: "secondary" },
                      {
                          text: u.intl.string(r.default["nmwy0/"]),
                          variant: "primary",
                          loading: t?.status === "pending",
                          onClick: () => (0, A.zu)(n),
                      },
                  ],
    });
}
let b = {
    showPublishBlocked: s.A,
    showSafetyHold: function (e) {
        ((0, A.$N)(e), (0, v.qf)((n) => (0, o.jsx)(w, { ...n, projectId: e })));
    },
    promptPublishDestination: function (e) {
        return new Promise((n) => {
            let l = null;
            (0, v.qf)(
                (n) =>
                    (0, o.jsx)(g, {
                        ...n,
                        options: e,
                        onDone: (e) => {
                            l = e;
                        },
                    }),
                { onCloseCallback: () => n(l) },
            );
        });
    },
    showError: (e) => (0, t.P0)({ text: e, variant: "critical" }),
    showConfirmation: (e) => (0, t.P0)({ text: e, variant: "success" }),
};
function _(e, n, l) {
    let t, s, o, d, c;
    return (
        (t = i.useMemo(() => ({ guildId: n, platform: b, busy: l }), [n, b, l])),
        (s = (0, a.Ay)(e, t, !0)),
        (o = s?.state ?? "hidden"),
        (c = (d = s?.status?.safetyHold === !0) || "up_to_date" === o || "auto_synced" === o),
        {
            publishOptions: t,
            publish: s,
            state: o,
            variant: c ? "secondary" : "primary",
            text: c && !d ? u.intl.string(r.default.kAfbEN) : (s?.label ?? u.intl.string(r.default["120EFN"])),
            hint:
                s?.failure ??
                (d ? u.intl.string(r.default.ebqlWe) : "auto_synced" === o ? u.intl.string(r.default.W4LzCY) : null),
            pendingChanges: null != s && (s.isUpdate || s.status?.publishState === "not_live"),
        }
    );
}
