var i = n(477900);
n(582128);
var r = n(866665),
    a = n(408278);
function s(e) {
    e.stopPropagation();
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { label: t, icon: n, onClick: l, className: o } = e;
            return (0, i.jsx)("div", {
                className: o,
                children: (0, i.jsx)(r.m, {
                    text: t,
                    children: (0, i.jsx)(a.K, {
                        size: "sm",
                        variant: "overlay-secondary",
                        "aria-label": t,
                        icon: n,
                        onMouseDown: s,
                        onClick: (e) => {
                            (e.stopPropagation(), l());
                        },
                    }),
                }),
            });
        },
    },
);
