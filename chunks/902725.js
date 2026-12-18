n.r(t);
var r = n(477900),
    o = n(582128),
    a = n(855986),
    i = n(165862),
    l = n(477782),
    s = n(704333),
    _ = n(32880),
    c = n(625903),
    d = n(443865),
    p = n(290136),
    u = n(866665),
    m = n(408278),
    g = n(366605),
    h = n(265872),
    x = n(365199),
    C = n(770178),
    f = n(976860),
    b = n(17154),
    v = n(396055),
    A = n(385703),
    I = n(772129),
    y = n(945070),
    k = n(400298),
    w = n(973297),
    S = n(162012),
    T = n(237688);
n.d(
    t,
    {},
    {
        default: function () {
            let e = (0, I.H)(),
                t = "board" === (0, b.Ay)(),
                [n, L] = o.useState(!1),
                j = o.useRef(null),
                D = o.useRef(null),
                [E, R] = o.useState(!1);
            o.useLayoutEffect(() => {
                D.current = j.current.parentElement;
            }, []);
            let N = o.useCallback((e) => {
                let { contentRect: t } = e;
                R(t.width < 256);
            }, []);
            (0, C.g)(D, N, [], { fireOnMount: !0 });
            let B = (0, a.bG)([A.A], () => A.A.isPinned()),
                W = (0, a.bG)([A.A], () => "ready" === A.A.getConfigState());
            return (0, r.jsxs)("div", {
                role: "group",
                "aria-label": "Cap actions",
                className: T.$s,
                ref: j,
                children: [
                    W &&
                        !E &&
                        (0, r.jsx)(u.m, {
                            text: "Board view",
                            children: (0, r.jsx)(m.K, {
                                icon: s.ServerGridIcon,
                                size: "sm",
                                variant: "icon-only",
                                "aria-label": "Board view",
                                "aria-pressed": t,
                                "data-cap-header-action": !0,
                                onClick: () => (0, f.pX)((0, b.JQ)(t ? "home" : "board")),
                            }),
                        }),
                    (0, r.jsx)(u.m, {
                        text: B ? "Unpin Cap" : "Pin Cap",
                        children: (0, r.jsx)(m.K, {
                            icon: g.PinIcon,
                            size: "sm",
                            variant: "icon-only",
                            "aria-label": B ? "Unpin Cap" : "Pin Cap",
                            "aria-pressed": B,
                            "data-cap-header-action": !0,
                            onClick: () => (0, v.zW)(!B),
                        }),
                    }),
                    !E && (0, r.jsx)(I.A, { appearance: "icon" }),
                    (0, r.jsx)(h.Y, {
                        targetElementRef: j,
                        shouldShow: n,
                        position: "bottom",
                        align: "right",
                        animation: h.Y.Animation.NONE,
                        onRequestClose: () => L(!1),
                        renderPopout: (n) => {
                            let { closePopout: o } = n;
                            return (0, r.jsxs)(i.W, {
                                navId: "cap-settings",
                                "aria-label": "Cap",
                                onClose: o,
                                onSelect: o,
                                children: [
                                    W &&
                                        E &&
                                        (0, r.jsx)(l.rX, {
                                            children: (0, r.jsx)(l.Dr, {
                                                id: "cap-board-view",
                                                label: t ? "Back to chats" : "Board view",
                                                icon: s.ServerGridIcon,
                                                leadingAccessory: { type: "icon", icon: s.ServerGridIcon },
                                                action: () => (0, f.pX)((0, b.JQ)(t ? "home" : "board")),
                                            }),
                                        }),
                                    W &&
                                        (0, r.jsx)(l.rX, {
                                            children: (0, r.jsx)(l.Dr, {
                                                id: "cap-import-archive",
                                                label: "Import archived threads\u2026",
                                                icon: _.DownloadIcon,
                                                leadingAccessory: { type: "icon", icon: _.DownloadIcon },
                                                action: () => (0, y.A)(),
                                            }),
                                        }),
                                    (0, r.jsx)(l.rX, {
                                        children: (0, r.jsx)(l.Dr, {
                                            id: "cap-settings",
                                            label: "Settings",
                                            icon: c.SettingsIcon,
                                            leadingAccessory: { type: "icon", icon: c.SettingsIcon },
                                            action: () => (0, k.Ay)(),
                                        }),
                                    }),
                                    W &&
                                        (0, r.jsx)(l.rX, {
                                            children: (0, r.jsx)(l.Dr, {
                                                id: "cap-tour",
                                                label: "Take the tour",
                                                icon: d.LightbulbIcon,
                                                leadingAccessory: { type: "icon", icon: d.LightbulbIcon },
                                                action: w.J,
                                            }),
                                        }),
                                    null != e &&
                                        (0, r.jsx)(l.rX, {
                                            children: (0, r.jsx)(l.Dr, {
                                                id: "cap-get-help",
                                                label: "Get help",
                                                subtext: `Message ${e.contact.label}`,
                                                icon: p.CircleQuestionIcon,
                                                leadingAccessory: { type: "icon", icon: p.CircleQuestionIcon },
                                                action: e.onClick,
                                            }),
                                        }),
                                ],
                            });
                        },
                        children: (e) =>
                            (0, r.jsx)(u.m, {
                                text: "Cap menu",
                                children: (0, r.jsx)(m.K, {
                                    ...e,
                                    icon: x.MoreHorizontalIcon,
                                    size: "sm",
                                    variant: "icon-only",
                                    id: S.W,
                                    "aria-label": "Cap menu",
                                    "aria-expanded": n,
                                    "data-cap-header-action": !0,
                                    onClick: () => L((e) => !e),
                                }),
                            }),
                    }),
                ],
            });
        },
    },
);
