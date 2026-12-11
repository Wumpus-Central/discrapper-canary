n.d(t, { A: () => C });
var l = n(858899),
    i = n(582128),
    r = n(738604),
    a = n(258576),
    u = n(146587),
    o = n(373540),
    s = n(477900),
    c = n(404938),
    d = n(771871),
    p = n(192308);
function f(e) {
    let { options: t, onDone: n, transitionState: l, onClose: r } = e,
        [o, p] = i.useState(t.selected_destination_id),
        f = u.intl.string(a.default.lJrOGW);
    return (0, s.jsx)(c.a, {
        transitionState: l,
        onClose: r,
        title: f,
        size: "sm",
        actions: [
            { text: u.intl.string(a.default.y83r6D), variant: "secondary", onClick: r },
            {
                text: u.intl.string(a.default.zh1Izp),
                variant: "primary",
                onClick: () => {
                    (n(o), r());
                },
            },
        ],
        children: (0, s.jsx)(d.z, {
            label: f,
            options: t.destinations.map((e) => {
                let { id: t, label: n } = e;
                return { name: n, value: t };
            }),
            value: o,
            onChange: p,
        }),
    });
}
var v = n(962998),
    g = n(855986),
    m = n(722701);
function h(e) {
    let { projectId: t, ...n } = e,
        l = (0, g.bG)([m.A], () => m.A.getSafetyRecheck(t), [t]),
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
    return (0, s.jsx)(c.a, {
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
                          onClick: () => (0, v.zu)(t),
                      },
                  ],
    });
}
let y = {
    showPublishBlocked: o.A,
    showSafetyHold: function (e) {
        ((0, v.$N)(e), (0, p.qf)((t) => (0, s.jsx)(h, { ...t, projectId: e })));
    },
    promptPublishDestination: function (e) {
        return new Promise((t) => {
            let n = null;
            (0, p.qf)(
                (t) =>
                    (0, s.jsx)(f, {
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
function C(e, t, n) {
    let l, o, s, c;
    return (
        (l = i.useMemo(() => ({ guildId: t, platform: y, busy: n }), [t, y, n])),
        (o = (0, r.Ay)(e, l)),
        (c = "up_to_date" === (s = o?.state ?? "hidden") || "auto_synced" === s),
        {
            publishOptions: l,
            publish: o,
            state: s,
            variant: c ? "secondary" : "primary",
            text: c ? u.intl.string(a.default.kAfbEN) : (o?.label ?? u.intl.string(a.default["120EFN"])),
            indicator: "publishing" === s ? "publishing" : "action_needed" === s ? "unpublished" : null,
            hint: o?.failure ?? ("auto_synced" === s ? u.intl.string(a.default.W4LzCY) : null),
            pendingChanges: null != o && (o.isUpdate || o.status?.publishState === "not_live"),
        }
    );
}
