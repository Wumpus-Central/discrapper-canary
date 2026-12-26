var n = r(980807),
    l = r(534502),
    t = r(892730),
    o = r(652664),
    i = r(582128);
let s = (0, i.createContext)({}),
    u = (0, i.forwardRef)(function (e, a) {
        [e, a] = (0, n.JT)(e, a, s);
        let { toolbarProps: r } = (0, l.t)(e, a),
            u = (0, n.Sl)({
                ...e,
                values: { orientation: e.orientation || "horizontal" },
                defaultClassName: "react-aria-Toolbar",
            }),
            h = (0, t.$)(e, { global: !0 });
        return (
            delete h.id,
            i.createElement(
                n.tT.div,
                {
                    ...(0, o.v)(h, u, r),
                    ref: a,
                    slot: e.slot || void 0,
                    "data-orientation": e.orientation || "horizontal",
                },
                u.children,
            )
        );
    });
r.d(a, {}, { M: u });
