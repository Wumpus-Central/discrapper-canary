n.d(t, { A: () => w });
var l = n(858899),
    i = n(582128),
    a = n(738604),
    r = n(215380),
    u = n(146587),
    s = n(373540),
    o = n(477900),
    d = n(404938),
    c = n(331322),
    p = n(771871),
    f = n(95477),
    g = n(834730),
    m = n(192308);
function v(e) {
    let { options: t, onDone: n, transitionState: l, onClose: a } = e,
        [s, m] = i.useState(t.selected_destination_id),
        [v, h] = i.useState(""),
        y = u.intl.string(r.default.lJrOGW),
        A = t.destinations.find((e) => {
            let { id: t } = e;
            return t === s;
        }),
        _ = A?.needs_app_name === !0;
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
                disabled: _ && "" === v.trim(),
                onClick: () => {
                    (n(_ ? { destinationId: s, externalAppName: v.trim() } : { destinationId: s }), a());
                },
            },
        ],
        children: (0, o.jsxs)(c.B, {
            gap: 16,
            children: [
                (0, o.jsx)(p.z, {
                    label: y,
                    options: t.destinations.map((e) => {
                        let { id: t, label: n } = e;
                        return { name: n, value: t };
                    }),
                    value: s,
                    onChange: m,
                }),
                _
                    ? (0, o.jsxs)(c.B, {
                          gap: 8,
                          children: [
                              (0, o.jsx)(f.k, {
                                  label: A?.app_name_label ?? u.intl.string(r.default.tufeL9),
                                  value: v,
                                  onChange: h,
                                  placeholder: A?.app_name_placeholder ?? "my-app",
                                  maxLength: 343,
                                  autoFocus: !0,
                              }),
                              (0, o.jsx)(g.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: A?.app_name_hint ?? u.intl.string(r.default.sQiF4T),
                              }),
                          ],
                      })
                    : null,
            ],
        }),
    });
}
var h = n(962998),
    y = n(855986),
    A = n(722701);
function _(e) {
    let { projectId: t, ...n } = e,
        l = (0, y.bG)([A.A], () => A.A.getSafetyRecheck(t), [t]),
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
        s = { text: u.intl.string(u.t.BddRzS), onClick: n.onClose };
    return (0, o.jsx)(d.a, {
        ...n,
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
                          onClick: () => (0, h.zu)(t),
                      },
                  ],
    });
}
let C = {
    showPublishBlocked: s.A,
    showSafetyHold: function (e) {
        ((0, h.$N)(e), (0, m.qf)((t) => (0, o.jsx)(_, { ...t, projectId: e })));
    },
    promptPublishDestination: function (e) {
        return new Promise((t) => {
            let n = null;
            (0, m.qf)(
                (t) =>
                    (0, o.jsx)(v, {
                        ...t,
                        options: e,
                        onDone: (e) => {
                            n = e;
                        },
                    }),
                { onCloseCallback: () => t(n) },
            );
        });
    },
    showError: (e) => (0, l.P0)({ text: e, variant: "critical" }),
    showConfirmation: (e) => (0, l.P0)({ text: e, variant: "success" }),
};
function w(e, t, n) {
    let l, s, o, d, c;
    return (
        (l = i.useMemo(() => ({ guildId: t, platform: C, busy: n }), [t, C, n])),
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
