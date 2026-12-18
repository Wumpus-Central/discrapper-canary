var t = a(477900),
    i = a(582128),
    o = a(404938),
    r = a(95477),
    s = a(435183),
    l = a(47167);
a.d(
    n,
    {},
    {
        default: function (e) {
            let { channel: n, ...a } = e,
                c = (0, l.Ay)(n),
                [u, d] = i.useState(c ?? ""),
                [h, v] = i.useState(!1),
                [C, y] = i.useState(!1);
            async function k() {
                if (0 !== u.trim().length && !h) {
                    (v(!0), y(!1));
                    try {
                        if (!(await s.Ay.saveChannel(n.id, { name: u.trim() })).ok) return void y(!0);
                        a.onClose();
                    } catch {
                        y(!0);
                    } finally {
                        v(!1);
                    }
                }
            }
            return (0, t.jsx)(o.a, {
                ...a,
                title: "Rename conversation",
                actions: [
                    { text: "Cancel", variant: "secondary", onClick: a.onClose },
                    { text: "Save", variant: "primary", disabled: 0 === u.trim().length, loading: h, onClick: k },
                ],
                children: (0, t.jsx)(r.k, {
                    label: "Conversation name",
                    value: u,
                    onChange: d,
                    maxLength: 100,
                    autoFocus: !0,
                    error: C ? "Could not rename this conversation. Try again." : null,
                    disabled: h,
                    onKeyDown: (e) => {
                        "Enter" === e.key && (e.preventDefault(), k());
                    },
                }),
            });
        },
    },
);
