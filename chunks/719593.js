t.d(n, { A: () => y });
var l = t(858899),
    i = t(582128),
    u = t(738604),
    a = t(258576),
    r = t(792996),
    s = t(373540),
    c = t(477900),
    o = t(404938),
    d = t(771871),
    f = t(192308);
function p(e) {
    let { options: n, onDone: t, transitionState: l, onClose: u } = e,
        [s, f] = i.useState(n.selected_destination_id),
        p = r.intl.string(a.default.lJrOGW);
    return (0, c.jsx)(o.a, {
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
                    (t(s), u());
                },
            },
        ],
        children: (0, c.jsx)(d.z, {
            label: p,
            options: n.destinations.map((e) => {
                let { id: n, label: t } = e;
                return { name: t, value: n };
            }),
            value: s,
            onChange: f,
        }),
    });
}
var h = t(962998),
    g = t(855986),
    v = t(722701);
function m(e) {
    let { projectId: n, ...t } = e,
        l = (0, g.bG)([v.A], () => v.A.getSafetyRecheck(n), [n]),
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
        s = { text: r.intl.string(r.t.BddRzS), onClick: t.onClose };
    return (0, c.jsx)(o.a, {
        ...t,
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
                          onClick: () => (0, h.zu)(n),
                      },
                  ],
    });
}
let C = {
    showPublishBlocked: s.A,
    showSafetyHold: function (e) {
        ((0, h.$N)(e), (0, f.qf)((n) => (0, c.jsx)(m, { ...n, projectId: e })));
    },
    promptPublishDestination: function (e) {
        return new Promise((n) => {
            let t = null;
            (0, f.qf)(
                (n) =>
                    (0, c.jsx)(p, {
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
function y(e, n, t) {
    let l, s, c, o;
    return (
        (l = i.useMemo(() => ({ guildId: n, platform: C, busy: t }), [n, C, t])),
        (s = (0, u.Ay)(e, l)),
        (o = "up_to_date" === (c = s?.state ?? "hidden") || "auto_synced" === c),
        {
            publishOptions: l,
            publish: s,
            state: c,
            variant: o ? "secondary" : "primary",
            text: o ? r.intl.string(a.default.kAfbEN) : (s?.label ?? r.intl.string(a.default["120EFN"])),
            indicator: "publishing" === c ? "publishing" : "action_needed" === c ? "unpublished" : null,
            hint: s?.failure ?? ("auto_synced" === c ? r.intl.string(a.default.W4LzCY) : null),
            pendingChanges: null != s && (s.isUpdate || s.status?.publishState === "not_live"),
        }
    );
}
