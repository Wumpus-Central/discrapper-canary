n.r(t);
var r = n(477900);
n(582128);
var o = n(855986),
    a = n(165862),
    i = n(396055),
    l = n(385703),
    s = n(844929);
n.d(
    t,
    {},
    {
        default: function (e) {
            let { channel: t, onClose: n } = e,
                _ = (0, o.bG)([l.A], () => l.A.getThreadProject(t.id), [t.id]);
            function c() {
                return n?.();
            }
            let d = (0, s.A)({ threadId: t.id, value: _, onChange: (e) => (0, i.c4)(t.id, e), onClose: c });
            return (0, r.jsx)(a.W, {
                navId: `cap-project-move-${t.id}`,
                "aria-label": "Move conversation to project",
                onClose: c,
                onSelect: void 0,
                children: d,
            });
        },
    },
);
