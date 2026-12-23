t.d(n, { A: () => P });
var l = t(858899),
    i = t(582128),
    a = t(738604),
    r = t(215380),
    u = t(146587),
    s = t(373540),
    o = t(477900),
    d = t(404938),
    c = t(331322),
    p = t(771871),
    f = t(95477),
    m = t(834730),
    g = t(192308),
    h = t(693472);
function v(e) {
    let { options: n, onDone: t, transitionState: l, onClose: a } = e,
        [s, g] = i.useState(n.selected_destination_id),
        [v, A] = i.useState(""),
        y = u.intl.string(r.default.lJrOGW),
        C = n.destinations.find((e) => {
            let { id: n } = e;
            return n === s;
        }),
        b = C?.needs_app_name === !0;
    return (0, o.jsx)(d.a, {
        transitionState: l,
        onClose: a,
        title: y,
        size: "sm",
        actions: [
            { text: u.intl.string(r.default.y83r6D), variant: "secondary", onClick: a },
            {
                text: u.intl.string(r.default.zh1Izp),
                variant: "primary",
                disabled: b && "" === v.trim(),
                onClick: () => {
                    (t(b ? { destinationId: s, externalAppName: v.trim() } : { destinationId: s }), a());
                },
            },
        ],
        children: (0, o.jsxs)(c.B, {
            gap: 16,
            children: [
                (0, o.jsx)(p.z, {
                    label: y,
                    options: n.destinations.map((e) => {
                        let { id: n, label: t } = e;
                        return { name: t, value: n };
                    }),
                    value: s,
                    onChange: g,
                }),
                b
                    ? (0, o.jsxs)(c.B, {
                          gap: 8,
                          children: [
                              (0, o.jsx)(f.k, {
                                  label: C?.app_name_label ?? u.intl.string(r.default.tufeL9),
                                  value: v,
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
var A = t(962998),
    y = t(855986),
    C = t(722701);
function b(e) {
    let { projectId: n, ...t } = e,
        l = (0, y.bG)([C.A], () => C.A.getSafetyRecheck(n), [n]),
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
        })(l),
        a =
            l?.status === "cleared"
                ? { title: u.intl.string(r.default.vVnbEq), body: u.intl.string(r.default["qY/RLI"]) }
                : { title: u.intl.string(r.default.ebqlWe), body: u.intl.string(r.default.UOr0cK) },
        s = { text: u.intl.string(u.t.BddRzS), onClick: t.onClose };
    return (0, o.jsx)(d.a, {
        ...t,
        title: a.title,
        subtitle: a.body,
        notice:
            null == i ? void 0 : { message: i.message, type: i.type, role: "critical" === i.type ? "alert" : "status" },
        actions:
            l?.status === "cleared"
                ? [{ ...s, variant: "primary" }]
                : [
                      { ...s, variant: "secondary" },
                      {
                          text: u.intl.string(r.default["nmwy0/"]),
                          variant: "primary",
                          loading: l?.status === "pending",
                          onClick: () => (0, A.zu)(n),
                      },
                  ],
    });
}
let w = {
    showPublishBlocked: s.A,
    showSafetyHold: function (e) {
        ((0, A.$N)(e), (0, g.qf)((n) => (0, o.jsx)(b, { ...n, projectId: e })));
    },
    promptPublishDestination: function (e) {
        return new Promise((n) => {
            let t = null;
            (0, g.qf)(
                (n) =>
                    (0, o.jsx)(v, {
                        ...n,
                        options: e,
                        onDone: (e) => {
                            t = e;
                        },
                    }),
                { onCloseCallback: () => n(t) },
            );
        });
    },
    showError: (e) => (0, l.P0)({ text: e, variant: "critical" }),
    showConfirmation: (e) => (0, l.P0)({ text: e, variant: "success" }),
};
function P(e, n, t) {
    let l, s, o, d, c;
    return (
        (l = i.useMemo(() => ({ guildId: n, platform: w, busy: t }), [n, w, t])),
        (s = (0, a.Ay)(e, l, !0)),
        (o = s?.state ?? "hidden"),
        (c = (d = s?.status?.safetyHold === !0) || "up_to_date" === o || "auto_synced" === o),
        {
            publishOptions: l,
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
