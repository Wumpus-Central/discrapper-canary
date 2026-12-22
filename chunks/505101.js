n.r(t);
var r = n(477900),
    o = n(582128),
    a = n(534514),
    i = n(812771),
    l = n(268218),
    s = n(283997),
    _ = n(200897),
    c = n(586263);
function d() {
    return (0, r.jsx)("aside", {
        className: _.nd,
        "aria-label": "Details",
        "aria-busy": !0,
        children: (0, r.jsx)("div", {
            className: _.wx,
            children: (0, r.jsx)(a.D, { variant: "heading-sm/semibold", children: "Details" }),
        }),
    });
}
let p = (0, l.Fe)({
    createPromise: () =>
        Promise.all([
            n.e(827689),
            n.e(338601),
            n.e(841157),
            n.e(431692),
            n.e(871364),
            n.e(168446),
            n.e(768260),
            n.e(689782),
            n.e(763618),
            n.e(739599),
            n.e(614132),
            n.e(538440),
            n.e(265446),
            n.e(906725),
            n.e(643239),
            n.e(249169),
            n.e(186346),
        ]).then(n.bind(n, 796475)),
    webpackId: 796475,
    name: "CapDetailsPanel",
    renderLoader: () => (0, r.jsx)(d, {}),
});
function u(e) {
    let { channel: t } = e,
        n = o.useRef(null),
        [a, l] = o.useState(!1);
    o.useEffect(() => {
        let e = requestAnimationFrame(() => {
            e = requestAnimationFrame(() => l(!0));
        });
        return () => cancelAnimationFrame(e);
    }, []);
    let [s, _] = o.useState(0);
    return (
        o.useLayoutEffect(() => {
            let e = n.current?.parentElement;
            if (null == e) return;
            let t = () => _(e.getBoundingClientRect().width);
            t();
            let r = new ResizeObserver(t);
            return (r.observe(e), () => r.disconnect());
        }, []),
        (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)("div", { ref: n, className: c.Y }),
                s > 0 &&
                    (0, r.jsx)(i.A, {
                        sidebarType: i.X.CapDetailsSidebar,
                        persistOnResizeOnly: !0,
                        defaultWidth: 280,
                        minWidth: 240,
                        maxWidth: Math.max(240, Math.min(480, s - 450)),
                        children: (0, r.jsx)("div", {
                            id: `cap-thread-sidebar-${t.id}`,
                            className: c.n,
                            children: a ? (0, r.jsx)(p, { channel: t }) : (0, r.jsx)(d, {}),
                        }),
                    }),
            ],
        })
    );
}
n.d(
    t,
    {},
    {
        default: function (e) {
            let { channel: t, children: n } = e;
            return (0, s.A)((e) => "details" === e.panel) ? (0, r.jsx)(u, { channel: t }) : n;
        },
    },
);
