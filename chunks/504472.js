var n = r(477900);
r(582128);
var a = r(28863),
    i = r(834730),
    o = r(421682),
    l = r(319755);
function s(e) {
    "Enter" === e.key && (e.preventDefault(), e.currentTarget.click());
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let { number: t, url: r } = e;
            function c(e) {
                (e.stopPropagation(), (0, o.h)({ href: r }, e));
            }
            return (0, n.jsx)(a.Anchor, {
                className: l.ai,
                href: r,
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": `Open pull request #${t} on GitHub`,
                onClick: c,
                onKeyDown: s,
                onAuxClick: (e) => {
                    (e.stopPropagation(), 1 === e.button && c(e));
                },
                children: (0, n.jsxs)(i.E, {
                    tag: "span",
                    variant: "body-sm/semibold",
                    color: "text-link",
                    children: ["#", t],
                }),
            });
        },
        h: s,
    },
);
