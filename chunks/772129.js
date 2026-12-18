var n = r(477900),
    a = r(582128),
    i = r(855986),
    o = r(858899),
    l = r(866665),
    s = r(408278),
    c = r(290136),
    d = r(123292),
    u = r(43990),
    p = r(385703);
function _() {
    let e = (0, i.bG)([p.A], () => p.A.getConfig()?.support),
        t = a.useCallback(async () => {
            if (null != e)
                try {
                    let { default: t } = await Promise.resolve().then(r.bind(r, 308528));
                    await t.openPrivateChannel({ recipientIds: e.userId });
                } catch {
                    (0, o.P0)({ text: `Could not open a DM with ${e.label}. Try again.`, variant: "critical" });
                }
        }, [e]);
    return null == e ? null : { contact: e, onClick: t };
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let { appearance: t = "button" } = e,
                r = _();
            if (null == r) return null;
            if ("icon" === t) {
                let e = `Problems? DM ${r.contact.label}`;
                return (0, n.jsx)(l.m, {
                    text: e,
                    ariaHidden: !0,
                    children: (0, n.jsx)(s.K, {
                        icon: c.CircleQuestionIcon,
                        size: "sm",
                        variant: "icon-only",
                        "aria-label": `Get help: ${e}`,
                        "data-cap-header-action": !0,
                        onClick: r.onClick,
                    }),
                });
            }
            return "link" === t
                ? (0, n.jsx)(d.Q, { text: `Need help? Message ${r.contact.label}`, onClick: r.onClick })
                : (0, n.jsx)(u.$, { text: "Get help", size: "sm", variant: "secondary", onClick: r.onClick });
        },
        H: _,
    },
);
