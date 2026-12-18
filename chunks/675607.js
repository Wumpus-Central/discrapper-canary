var n = r(477900);
r(582128);
var a = r(174380),
    i = r(785967);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { state: t } = e,
                { Icon: r, color: o, label: l } = (0, a.a)(t);
            return (0, n.jsx)("span", {
                className: i.Kk,
                "data-cap-pr-state": t,
                "data-cap-status-color": o,
                role: "img",
                "aria-label": `${l} pull request`,
                children: (0, n.jsx)(r, {}),
            });
        },
        _: function (e) {
            if (null != e.state && "unknown" !== e.state) return e.state;
            switch (e.status) {
                case "draft":
                case "merged":
                case "closed":
                    return e.status;
                case "open":
                case "merge_ready":
                case "merge_queue":
                case "ci_failed":
                    return "open";
                default:
                    return "unknown";
            }
        },
    },
);
