var n = t(477900),
    s = t(403581),
    r = t(939249),
    a = t(320448),
    i = t(288106),
    o = t(906383),
    c = t(421108),
    u = t(59835),
    d = t(910200),
    m = t(873417);
t.d(
    l,
    {},
    {
        e: function (e) {
            let { promotion: l, reward: t, applicationId: x, analyticsLocations: h, onUpsellClick: p } = e,
                b = (0, o.Pc)(l),
                j = (0, c.tm)(l.endsAt),
                f = l.rewardStatus === i.GM.EARNED && null != t,
                _ = j && f ? null : l.endsAt,
                N = null != t ? null : s.NitroWheelIcon,
                v = (0, u.i)({
                    applicationId: x,
                    analyticsLocations: h,
                    rewardRequirements: l.rewardRequirements,
                    onClick: p,
                });
            return j && !f
                ? null
                : "nitro" !== l.flavor
                  ? (0, n.jsx)(d.O0, { className: m.l, Icon: l.Icon, text: l.text, endDatetime: _, tooltip: l.tooltip })
                  : (0, o.ad)(b)
                    ? (0, n.jsx)(r.D, {
                          className: m.U,
                          onClick: v,
                          children: (0, n.jsx)(d.Ay, {
                              className: m.l,
                              gradientColor: "nitro-pink",
                              Icon: N,
                              text: l.text,
                              tooltip: l.tooltip,
                              trailing: (0, n.jsx)(a.ChevronSmallRightIcon, { size: "xs", color: "currentColor" }),
                          }),
                      })
                    : (0, n.jsx)(d.O0, {
                          className: m.l,
                          gradientColor: "nitro-pink",
                          Icon: N,
                          text: l.text,
                          endDatetime: _,
                          tooltip: l.tooltip,
                      });
        },
    },
);
