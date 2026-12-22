n(321073);
var i,
    r = n(620632),
    a = n(462887),
    s = n(736653),
    l = n(573648),
    o = n(643068),
    d = n(652215),
    u = n(146587);
let c = {};
function _(e, t) {
    return t.map((t) => e + t);
}
function E(e) {
    return e.split("-")[1];
}
function f(e, t) {
    e.forEach((e) => {
        c[e] = t;
    });
}
var A =
    (((i = {})[(i.UNSPECIFIED = 0)] = "UNSPECIFIED"),
    (i[(i.BOT = 1)] = "BOT"),
    (i[(i.INTEGRATION = 2)] = "INTEGRATION"),
    (i[(i.DISCOVERY = 3)] = "DISCOVERY"),
    (i[(i.HUB = 4)] = "HUB"),
    (i[(i.INVITE = 5)] = "INVITE"),
    (i[(i.VANITY_URL = 6)] = "VANITY_URL"),
    (i[(i.MANUAL_MEMBER_VERIFICATION = 7)] = "MANUAL_MEMBER_VERIFICATION"),
    (i[(i.SOCIAL_LAYER_INTEGRATION_LINKED_CHANNEL = 8)] = "SOCIAL_LAYER_INTEGRATION_LINKED_CHANNEL"),
    i);
function h(e) {
    return {
        userId: e.user_id,
        sourceInviteCode: e.source_invite_code,
        joinSourceType: e.join_source_type,
        inviterId: e.inviter_id,
        integrationType: e.integration_type,
    };
}
n.d(
    t,
    {},
    {
        CI: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            switch (e) {
                case 1:
                    return u.intl.string(u.t.HumZAi);
                case 2:
                    return u.intl.string(u.t.gmCUFw);
                case 3:
                    return u.intl.string(u.t["Ql/e9Y"]);
                case 4:
                    return u.intl.string(u.t.Op8B3O);
                case 5:
                    return u.intl.string(u.t["/3vIRd"]);
                case 6:
                    if (null != t && !n) return u.intl.formatToPlainString(u.t.EIUjRy, { vanityUrl: t });
                    return u.intl.string(u.t.dGiD1O);
                case 7:
                    return u.intl.string(u.t.vdu7oS);
                case 8:
                    return u.intl.string(u.t["9/ZreX"]);
                default:
                    return u.intl.string(u.t.DvMBkS);
            }
        },
        UP: A,
        eN: function (e) {
            let t = l.A.get((0, o.ML)(e)),
                n = (0, s.Ay)();
            return null != t && ["twitch", "youtube"].includes(e)
                ? `url('${(0, a.M)(n) ? t.icon.darkSVG : t.icon.lightSVG}')`
                : null;
        },
        uY: function (e, t) {
            t.forEach((t) => {
                c[e + t] = 3;
            });
        },
        v8: function (e) {
            switch (e) {
                case "twitch":
                    return u.intl.string(u.t.AVGAkw);
                case "youtube":
                    return u.intl.string(u.t.PHSAsn);
                default:
                    return u.intl.string(u.t.gmCUFw);
            }
        },
        vk: async function (e, t) {
            let n = _(e, t),
                i = n.filter((e) => c[e] <= 1).map(E);
            if (0 === i.length) return [];
            f(n, 2);
            try {
                let t = await r.Bo.post({
                    url: d.Rsh.MEMBER_SAFETY_SUPPLEMENTAL(e),
                    body: { user_ids: i },
                    rejectWithError: !0,
                });
                if (!Array.isArray(t.body)) return (f(n, 0), []);
                let a = t.body.map(h),
                    s = [];
                a.forEach((e) => {
                    let { userId: t } = e;
                    return s.push(t);
                });
                let l = _(e, s),
                    o = i.filter((e) => !s.includes(e)),
                    u = _(e, o);
                return (f(l, 3), f(u, 0), a);
            } catch (e) {
                f(n, 0);
            }
            return [];
        },
    },
);
