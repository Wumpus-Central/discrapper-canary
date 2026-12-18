var n = r(477900);
r(582128);
var a = r(858899),
    i = r(165862),
    o = r(477782),
    l = r(173936),
    s = r(473935),
    c = r(442433),
    d = r(957565);
function u(e) {
    return (0, d.C)(
        e,
        () => (0, a.P0)({ text: "Copied to clipboard.", variant: "success" }),
        () => (0, a.P0)({ text: "Could not copy. Try again.", variant: "critical" }),
    );
}
function p(e) {
    let { pullRequest: t, onClose: r } = e;
    return (0, n.jsx)(i.W, {
        navId: "cap-pull-request-actions",
        "aria-label": `Pull request ${t.number} Actions`,
        onClose: r,
        onSelect: void 0,
        children: (0, n.jsxs)(o.rX, {
            children: [
                (0, n.jsx)(o.Dr, {
                    id: "cap-pr-copy-link",
                    label: "Copy link",
                    icon: l.LinkIcon,
                    leadingAccessory: { type: "icon", icon: l.LinkIcon },
                    action: () => u(t.url),
                }),
                null != t.branch &&
                    (0, n.jsx)(o.Dr, {
                        id: "cap-pr-copy-branch",
                        label: "Copy branch name",
                        icon: s.IdIcon,
                        leadingAccessory: { type: "icon", icon: s.IdIcon },
                        action: () => u(t.branch),
                    }),
            ],
        }),
    });
}
r.d(
    t,
    {},
    {
        mn: function (e, t) {
            (e.preventDefault(),
                e.stopPropagation(),
                (0, c.L3)(e, () => Promise.resolve(() => (0, n.jsx)(p, { pullRequest: t, onClose: c.Z_ }))));
        },
        xw: function (e) {
            return "ContextMenu" === e.key || ("F10" === e.key && e.shiftKey);
        },
    },
);
