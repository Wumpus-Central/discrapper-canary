var i = n(855986),
    r = n(840387),
    l = n(260509),
    u = n(576705),
    a = n(612244),
    o = n(478835),
    d = n(171576),
    s = n(484051),
    f = n(926995),
    A = n(961943),
    c = n(652215),
    E = n(581694),
    _ = n(792996);
function k() {
    o.A.openUrl(A.ky);
}
function T() {
    o.A.showAgeVerificationGetStartedModal({ entryPoint: d.q1.NSFW_GUILD });
}
n.d(
    e,
    {},
    {
        Ie: function (t) {
            let e = (0, a.KX)();
            return (0, l.Ns)(t) && (0, s.x)(A.Mk)
                ? e === a.P2.ADULT
                    ? _.intl.format(E.default.OHS3mC, { handleOnSubmitTicketHook: k })
                    : _.intl.format(E.default.dA3UoS, { handleOnSubmitTicketHook: k, handleOnConfirmAgeHook: T })
                : null;
        },
        af: function (t) {
            let e = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                n = (0, a.KX)(),
                r = (0, i.bG)([u.A], () => null != t && u.A.can(c.xBc.MANAGE_GUILD, t));
            if (!e) return null;
            let l = (0, f.xG)({ guild: t, ageGroup: n, isAdmin: r });
            return null == l
                ? null
                : {
                      title: _.intl.string(E.default["Zu/c2d"]),
                      description: _.intl.string(l === a.P2.TEEN ? E.default.JtvMPB : E.default.F1bZkG),
                      agreement: _.intl.string(_.t.FDSSia),
                      disagreement: _.intl.string(E.default.UThTzx),
                      modalType: d.A5.GUILD_ADMIN_AGE_RESTRICTED,
                      onAgree: T,
                      onDisagree: k,
                  };
        },
        vk: function (t) {
            return !(0, r.Z)() || (!!(0, l.Ns)(t) && (0, s.x)(A.Mk));
        },
    },
);
