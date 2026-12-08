(r(323874), r(14289), r(35956));
var t = r(582128);
if (221552 == r.j) var n = r(806163);
var s = r(506988),
    h = r(216934),
    u = r(976860),
    c = r(484063),
    o = r(324061);
let _ = "open_hexagon_perks_modal";
r.d(
    a,
    {},
    {
        Ay: function () {
            let e = (0, n.zy)(),
                a = (0, o.A)("useOpenHexagonCampaignPerksModalFromQuery");
            t.useEffect(() => {
                if (!a) return;
                let r = new URLSearchParams(e.search);
                if ("true" !== r.get(_)) return;
                ((0, c.A)({ sourceQuestContent: s.uF.NITRO_HOME_PERK_CARD }), r.delete(_));
                let t = r.toString();
                (0, u.bG)({ pathname: e.pathname, search: "" !== t ? `?${t}` : "", hash: e.hash });
            }, [a, e.pathname, e.search, e.hash]);
        },
        v6: function () {
            (0, h.m)({ fromContent: s.uF.NITRO_HOME_PERK_CARD, searchParams: { [_]: "true" } });
        },
    },
);
