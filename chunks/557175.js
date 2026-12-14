n.d(t, { A: () => b });
var l = n(858899),
    i = n(582128),
    r = n(738604),
    a = n(258576),
    u = n(146587),
    o = n(373540),
    s = n(477900),
    d = n(404938),
    c = n(331322),
    p = n(771871),
    f = n(95477),
    v = n(834730),
    g = n(192308);
function m(e) {
    let { options: t, onDone: n, transitionState: l, onClose: r } = e,
        [o, g] = i.useState(t.selected_destination_id),
        [m, h] = i.useState(""),
        y = u.intl.string(a.default.lJrOGW),
        C = t.destinations.find((e) => {
            let { id: t } = e;
            return t === o;
        }),
        A = C?.needs_app_name === !0;
    return (0, s.jsx)(d.a, {
        transitionState: l,
        onClose: r,
        title: y,
        size: "sm",
        actions: [
            { text: u.intl.string(a.default.y83r6D), variant: "secondary", onClick: r },
            {
                text: u.intl.string(a.default.zh1Izp),
                variant: "primary",
                disabled: A && "" === m.trim(),
                onClick: () => {
                    (n(A ? { destinationId: o, externalAppName: m.trim() } : { destinationId: o }), r());
                },
            },
        ],
        children: (0, s.jsxs)(c.B, {
            gap: 16,
            children: [
                (0, s.jsx)(p.z, {
                    label: y,
                    options: t.destinations.map((e) => {
                        let { id: t, label: n } = e;
                        return { name: n, value: t };
                    }),
                    value: o,
                    onChange: g,
                }),
                A
                    ? (0, s.jsxs)(c.B, {
                          gap: 8,
                          children: [
                              (0, s.jsx)(f.k, {
                                  label: C?.app_name_label ?? u.intl.string(a.default.tufeL9),
                                  value: m,
                                  onChange: h,
                                  placeholder: C?.app_name_placeholder ?? "my-app",
                                  maxLength: 343,
                                  autoFocus: !0,
                              }),
                              (0, s.jsx)(v.E, {
                                  variant: "body-sm/normal",
                                  color: "text-muted",
                                  children: C?.app_name_hint ?? u.intl.string(a.default.sQiF4T),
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
    C = n(722701);
function A(e) {
    let { projectId: t, ...n } = e,
        l = (0, y.bG)([C.A], () => C.A.getSafetyRecheck(t), [t]),
        i = (function (e) {
            switch (e?.status) {
                case void 0:
                case "cleared":
                    return null;
                case "pending":
                    return { message: u.intl.string(a.default.HsOGKK), type: "info" };
                case "held":
                    return {
                        message: u.intl.formatToPlainString(a.default.t8GlRz, { reason: e.reason }),
                        type: "critical",
                    };
                case "limited":
                    return {
                        message: u.intl.string("daily" === e.limit ? a.default["TtE+rz"] : a.default.ikIoxj),
                        type: "warning",
                    };
                case "unavailable":
                    return { message: u.intl.string(a.default.FxilA2), type: "warning" };
            }
        })(l),
        r =
            l?.status === "cleared"
                ? { title: u.intl.string(a.default.vVnbEq), body: u.intl.string(a.default["qY/RLI"]) }
                : { title: u.intl.string(a.default.ebqlWe), body: u.intl.string(a.default.UOr0cK) },
        o = { text: u.intl.string(u.t.BddRzS), onClick: n.onClose };
    return (0, s.jsx)(d.a, {
        ...n,
        title: r.title,
        subtitle: r.body,
        notice:
            null == i ? void 0 : { message: i.message, type: i.type, role: "critical" === i.type ? "alert" : "status" },
        actions:
            l?.status === "cleared"
                ? [{ ...o, variant: "primary" }]
                : [
                      { ...o, variant: "secondary" },
                      {
                          text: u.intl.string(a.default["nmwy0/"]),
                          variant: "primary",
                          loading: l?.status === "pending",
                          onClick: () => (0, h.zu)(t),
                      },
                  ],
    });
}
let _ = {
    showPublishBlocked: o.A,
    showSafetyHold: function (e) {
        ((0, h.$N)(e), (0, g.qf)((t) => (0, s.jsx)(A, { ...t, projectId: e })));
    },
    promptPublishDestination: function (e) {
        return new Promise((t) => {
            let n = null;
            (0, g.qf)(
                (t) =>
                    (0, s.jsx)(m, {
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
function b(e, t, n) {
    let l, o, s, d;
    return (
        (l = i.useMemo(() => ({ guildId: t, platform: _, busy: n }), [t, _, n])),
        (o = (0, r.Ay)(e, l, !0)),
        (d = "up_to_date" === (s = o?.state ?? "hidden") || "auto_synced" === s),
        {
            publishOptions: l,
            publish: o,
            state: s,
            variant: d ? "secondary" : "primary",
            text: d ? u.intl.string(a.default.kAfbEN) : (o?.label ?? u.intl.string(a.default["120EFN"])),
            indicator: "publishing" === s ? "publishing" : "action_needed" === s ? "unpublished" : null,
            hint: o?.failure ?? ("auto_synced" === s ? u.intl.string(a.default.W4LzCY) : null),
            pendingChanges: null != o && (o.isUpdate || o.status?.publishState === "not_live"),
        }
    );
}
