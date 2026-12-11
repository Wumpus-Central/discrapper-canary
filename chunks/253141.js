var i = n(627784),
    l = n(143133);
n(576705);
var s = n(652215),
    r = n(146587),
    a = n(290782);
n.d(
    t,
    {},
    {
        EY: function (e) {
            let {
                    guildProductListing: t,
                    name: n,
                    priceTier: i,
                    description: l,
                    image: s,
                    imageName: r,
                    isImageChanged: a,
                    newRoleParams: o,
                    hasUnsavedAttachmentChanges: d,
                } = e,
                c = {};
            (t?.name !== n && "" !== n.trim() && (c.name = n),
                (t?.description ?? "") !== l && (c.description = l),
                t?.price_tier !== i && null != i && (c.priceTier = i),
                null != o && "" !== o.name.trim() ? (c.createNewRole = !0) : null === o && (c.unlinkRole = !0),
                s.startsWith("data:") &&
                    (a || (null == t && (Object.keys(c).length > 0 || d))) &&
                    ((c.image = s), (c.imageName = r)));
            let u = Object.keys(c).length > 0 || d;
            return {
                changes: c,
                hasUnsavedChanges: u,
                canSaveForDraft: u,
                canSaveForPublished: u,
                canPublishOrUnpublish: !(null == t || u),
            };
        },
        KW: function (e, t) {
            return `${location.protocol}//${location.host}${s.BVt.GUILD_PRODUCT(e, t)}`;
        },
        ig: function (e) {
            let { newRoleParams: t } = e;
            if (null != t && "" === t.name.trim()) {
                var n;
                return (
                    (n = r.intl.string(r.t["V0B/k6"])),
                    new i.LG({
                        status: 400,
                        body: {
                            message: "Invalid form body",
                            errors: { _role: { _errors: [{ code: "", message: n }] } },
                        },
                    })
                );
            }
        },
        kt: function (e) {
            if (!(e >= 0))
                switch (-e) {
                    case s.t02.ENTITY_TOO_LARGE:
                        return r.intl.string(r.t.YbdEFK);
                    case s.t02.INVALID_SKU_ATTACHMENT_NO_ARCHIVES:
                        return r.intl.string(r.t.ZaXBoD);
                    case 1:
                        return r.intl.string((0, l.dU)(r.t.R0RpRX, a.default.cS8bw3));
                    default:
                        return r.intl.formatToPlainString(r.t.cYwlp9, { code: -e });
                }
        },
    },
);
