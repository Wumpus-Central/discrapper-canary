n.d(t, { A: () => A });
var l = n(858899),
    i = n(582128),
    u = n(738604),
    a = n(258576),
    r = n(792996),
    s = n(373540),
    o = n(477900),
    c = n(404938),
    d = n(771871),
    f = n(192308);
function p(e) {
    let { options: t, onDone: n, transitionState: l, onClose: u } = e,
        [s, f] = i.useState(t.selected_destination_id),
        p = r.intl.string(a.default.lJrOGW);
    return (0, o.jsx)(c.a, {
        transitionState: l,
        onClose: u,
        title: p,
        size: "sm",
        actions: [
            { text: r.intl.string(a.default.y83r6D), variant: "secondary", onClick: u },
            {
                text: r.intl.string(a.default.zh1Izp),
                variant: "primary",
                onClick: () => {
                    (n(s), u());
                },
            },
        ],
        children: (0, o.jsx)(d.z, {
            label: p,
            options: t.destinations.map((e) => {
                let { id: t, label: n } = e;
                return { name: n, value: t };
            }),
            value: s,
            onChange: f,
        }),
    });
}
var g = n(962998),
    v = n(855986),
    m = n(722701);
function h(e) {
    let { projectId: t, ...n } = e,
        l = (0, v.bG)([m.A], () => m.A.getSafetyRecheck(t), [t]),
        i = (function (e) {
            switch (e?.status) {
                case void 0:
                case "cleared":
                    return null;
                case "pending":
                    return { message: r.intl.string(a.default.HsOGKK), type: "info" };
                case "held":
                    return {
                        message: r.intl.formatToPlainString(a.default.t8GlRz, { reason: e.reason }),
                        type: "critical",
                    };
                case "limited":
                    return {
                        message: r.intl.string("daily" === e.limit ? a.default["TtE+rz"] : a.default.ikIoxj),
                        type: "warning",
                    };
                case "unavailable":
                    return { message: r.intl.string(a.default.FxilA2), type: "warning" };
            }
        })(l),
        u =
            l?.status === "cleared"
                ? { title: r.intl.string(a.default.vVnbEq), body: r.intl.string(a.default["qY/RLI"]) }
                : { title: r.intl.string(a.default.ebqlWe), body: r.intl.string(a.default.UOr0cK) },
        s = { text: r.intl.string(r.t.BddRzS), onClick: n.onClose };
    return (0, o.jsx)(c.a, {
        ...n,
        title: u.title,
        subtitle: u.body,
        notice:
            null == i ? void 0 : { message: i.message, type: i.type, role: "critical" === i.type ? "alert" : "status" },
        actions:
            l?.status === "cleared"
                ? [{ ...s, variant: "primary" }]
                : [
                      { ...s, variant: "secondary" },
                      {
                          text: r.intl.string(a.default["nmwy0/"]),
                          variant: "primary",
                          loading: l?.status === "pending",
                          onClick: () => (0, g.zu)(t),
                      },
                  ],
    });
}
let y = {
    showPublishBlocked: s.A,
    showSafetyHold: function (e) {
        ((0, g.$N)(e), (0, f.qf)((t) => (0, o.jsx)(h, { ...t, projectId: e })));
    },
    promptPublishDestination: function (e) {
        return new Promise((t) => {
            let n = null;
            (0, f.qf)(
                (t) =>
                    (0, o.jsx)(p, {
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
function A(e, t, n) {
    let l, s, o, c;
    return (
        (l = i.useMemo(() => ({ guildId: t, platform: y, busy: n }), [t, y, n])),
        (s = (0, u.Ay)(e, l)),
        (c = "up_to_date" === (o = s?.state ?? "hidden") || "auto_synced" === o),
        {
            publishOptions: l,
            publish: s,
            state: o,
            variant: c ? "secondary" : "primary",
            text: c ? r.intl.string(a.default.kAfbEN) : (s?.label ?? r.intl.string(a.default["120EFN"])),
            indicator: "publishing" === o ? "publishing" : "action_needed" === o ? "unpublished" : null,
            hint: s?.failure ?? ("auto_synced" === o ? r.intl.string(a.default.W4LzCY) : null),
            pendingChanges: null != s && (s.isUpdate || s.status?.publishState === "not_live"),
        }
    );
}
