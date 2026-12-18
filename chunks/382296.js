var i = n(477900);
n(582128);
var r = n(43105),
    a = n(127334),
    s = n(20619),
    l = n(652215),
    o = n(452512),
    d = n(146587),
    u = n(702727);
let c = { align: "start" },
    _ = { align: "end" };
function E(e) {
    ((0, a.Ly)(e), (0, s.Xu)(!1));
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { sessionId: t, targetElementRef: n, pipPosition: a, shouldShow: f } = e,
                A = a === l.CUs.TOP_LEFT || a === l.CUs.BOTTOM_LEFT,
                h = a === l.CUs.TOP_LEFT || a === l.CUs.TOP_RIGHT;
            return (0, i.jsx)(r.A, {
                targetElementRef: n,
                shouldShow: f,
                position: A ? "right" : "left",
                alignmentStrategy: "trigger-center",
                caretConfig: h ? c : _,
                title: d.intl.string(o.default.cUcSSk),
                body: d.intl.string(o.default.g61soK),
                graphic: { type: "image", src: u.A },
                actions: [
                    { text: d.intl.string(o.default.gP0QCb), variant: "secondary", onClick: () => E(t) },
                    { text: d.intl.string(o.default["T5z+t0"]), variant: "primary", onClick: () => (0, s.Xu)(!0) },
                ],
                onRequestClose: (e) => {
                    ("user:explicit" === e || "user:escape" === e) && E(t);
                },
            });
        },
    },
);
