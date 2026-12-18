var n = r(477900),
    a = r(582128),
    i = r(855986),
    o = r(646514),
    l = r(477782),
    s = r(583650),
    c = r(702860),
    d = r(678708),
    u = r(307301),
    p = r(385703),
    _ = r(165815);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { value: t, onChange: r, onClose: h, threadId: m } = e,
                g = (0, i.bG)([p.A], () => p.A.getProjects()),
                [f, v] = a.useState("");
            return [
                (0, n.jsx)(
                    l.aK,
                    {
                        id: "cap-project-search",
                        control: (e, t) =>
                            (0, n.jsx)(s.V, {
                                ...e,
                                ref: t,
                                query: f,
                                onChange: v,
                                placeholder: "Search projects",
                                "aria-label": "Search projects",
                            }),
                    },
                    "search",
                ),
                (0, n.jsx)(
                    l.rX,
                    {
                        children: (0, n.jsx)(l.Dr, {
                            id: "cap-project-uncategorized",
                            label: "No project",
                            iconLeft: c.CircleMinusIcon,
                            iconProps: { color: o.A.colors.TEXT_MUTED, "aria-hidden": !0 },
                            leadingAccessory: { type: "icon", icon: c.CircleMinusIcon, color: o.A.colors.TEXT_MUTED },
                            disabled: null == t,
                            action: () => void (r(null), h?.()),
                        }),
                    },
                    "uncategorized",
                ),
                (0, n.jsx)(
                    l.rX,
                    {
                        children: g
                            .filter((e) => {
                                let { name: t, archivedAt: r } = e;
                                return null == r && t.toLowerCase().includes(f.toLowerCase());
                            })
                            .map((e) => {
                                let { id: a, name: i } = e;
                                return (0, n.jsx)(
                                    l.Dr,
                                    {
                                        id: `cap-project-${a}`,
                                        label: i,
                                        iconLeft: d.FolderIcon,
                                        iconProps: { "aria-hidden": !0 },
                                        leadingAccessory: { type: "icon", icon: d.FolderIcon },
                                        disabled: t === a,
                                        action: () => {
                                            (r(a), h?.());
                                        },
                                    },
                                    a,
                                );
                            }),
                    },
                    "projects",
                ),
                (0, n.jsx)(
                    l.rX,
                    {
                        children: (0, n.jsx)(l.Dr, {
                            id: "cap-project-add",
                            label: "Add project",
                            iconLeft: u.PlusSmallIcon,
                            iconProps: { "aria-hidden": !0 },
                            leadingAccessory: { type: "icon", icon: u.PlusSmallIcon },
                            action: () => {
                                (h?.(), (0, _.A)({ threadId: m, initialName: f, onConfirm: null == m ? r : void 0 }));
                            },
                        }),
                    },
                    "create",
                ),
            ];
        },
    },
);
